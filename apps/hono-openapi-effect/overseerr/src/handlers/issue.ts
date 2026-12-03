import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { PageInfoSchema, IssueSchema } from '../components'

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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    pageInfo: Schema.optionalKey(PageInfoSchema),
                    results: Schema.optionalKey(Schema.Array(IssueSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          take: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  ).pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  ),
                ),
              ),
            ).annotate({ jsonSchemaExamples: [20] }),
          ),
          skip: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  ).pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  ),
                ),
              ),
            ).annotate({ jsonSchemaExamples: [0] }),
          ),
          sort: Schema.Literals(['added', 'modified']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('added')),
          ),
          filter: Schema.Literals(['all', 'open', 'resolved']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('open')),
          ),
          requestedBy: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  ).pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  ),
                ),
              ),
            ).annotate({ jsonSchemaExamples: [1] }),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(IssueSchema)) },
          },
        },
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issueType: Schema.optionalKey(Schema.Number),
          message: Schema.optionalKey(Schema.String),
          mediaId: Schema.optionalKey(Schema.Number),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    total: Schema.optionalKey(Schema.Number),
                    video: Schema.optionalKey(Schema.Number),
                    audio: Schema.optionalKey(Schema.Number),
                    subtitles: Schema.optionalKey(Schema.Number),
                    others: Schema.optionalKey(Schema.Number),
                    open: Schema.optionalKey(Schema.Number),
                    closed: Schema.optionalKey(Schema.Number),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(IssueSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issueId: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [1] }),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ issueId: Schema.String }))),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(IssueSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issueId: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [1] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.String }))),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(IssueSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issueId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }),
          status: Schema.Literals(['open', 'resolved']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
