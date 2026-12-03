import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { PageInfoSchema, IssueSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const issueHandler = new Hono()
  .get(
    '/issue',
    describeRoute({
      summary: 'Get all issues',
      description: 'Returns a list of issues in JSON format.\n',
      tags: ['issue'],
      responses: {
        '200': {
          description: 'Issues returned',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    pageInfo: Type.Optional(PageInfoSchema),
                    results: Type.Optional(Type.Array(IssueSchema)),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          take: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
          skip: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
          sort: Type.Optional(
            Type.Union([Type.Literal('added'), Type.Literal('modified')], { default: 'added' }),
          ),
          filter: Type.Optional(
            Type.Union([Type.Literal('all'), Type.Literal('open'), Type.Literal('resolved')], {
              default: 'open',
            }),
          ),
          requestedBy: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/issue',
    describeRoute({
      summary: 'Create new issue',
      description: 'Creates a new issue\n',
      tags: ['issue'],
      responses: {
        '201': {
          description: 'Succesfully created the issue',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(IssueSchema)) } },
        },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          issueType: Type.Optional(Type.Number()),
          message: Type.Optional(Type.String()),
          mediaId: Type.Optional(Type.Number()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/issue/count',
    describeRoute({
      summary: 'Gets issue counts',
      description:
        'Returns the number of open and closed issues, as well as the number of issues of each type.\n',
      tags: ['issue'],
      responses: {
        '200': {
          description: 'Issue counts returned',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    total: Type.Optional(Type.Number()),
                    video: Type.Optional(Type.Number()),
                    audio: Type.Optional(Type.Number()),
                    subtitles: Type.Optional(Type.Number()),
                    others: Type.Optional(Type.Number()),
                    open: Type.Optional(Type.Number()),
                    closed: Type.Optional(Type.Number()),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/issue/:issueId',
    describeRoute({
      summary: 'Get issue',
      description: 'Returns a single issue in JSON format.\n',
      tags: ['issue'],
      responses: {
        '200': {
          description: 'Issues returned',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(IssueSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          issueId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/issue/:issueId',
    describeRoute({
      summary: 'Delete issue',
      description:
        'Removes an issue. If the user has the `MANAGE_ISSUES` permission, any issue can be removed. Otherwise, only a users own issues can be removed.',
      tags: ['issue'],
      responses: { '204': { description: 'Succesfully removed issue' } },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ issueId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/issue/:issueId/comment',
    describeRoute({
      summary: 'Create a comment',
      description: 'Creates a comment and returns associated issue in JSON format.\n',
      tags: ['issue'],
      responses: {
        '200': {
          description: 'Issue returned with new comment',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(IssueSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          issueId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(Type.Object({ message: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/issue/:issueId/:status',
    describeRoute({
      summary: "Update an issue's status",
      description:
        "Updates an issue's status to approved or declined. Also returns the issue in a JSON object.\n\nRequires the `MANAGE_ISSUES` permission or `ADMIN`.\n",
      tags: ['issue'],
      responses: {
        '200': {
          description: 'Issue status changed',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(IssueSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          issueId: Type.String({ examples: ['1'] }),
          status: Type.Union([Type.Literal('open'), Type.Literal('resolved')]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
