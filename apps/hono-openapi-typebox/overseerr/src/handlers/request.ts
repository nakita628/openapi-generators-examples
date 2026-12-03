import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { MediaRequestSchema, PageInfoSchema } from '../components'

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

export const requestHandler = new Hono()
  .get(
    '/request',
    describeRoute({
      summary: 'Get all requests',
      description:
        "Returns all requests if the user has the `ADMIN` or `MANAGE_REQUESTS` permissions. Otherwise, only the logged-in user's requests are returned.\n\nIf the `requestedBy` parameter is specified, only requests from that particular user ID will be returned.\n",
      tags: ['request'],
      responses: {
        '200': {
          description: 'Requests returned',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    pageInfo: Type.Optional(PageInfoSchema),
                    results: Type.Optional(Type.Array(MediaRequestSchema)),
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
          filter: Type.Optional(
            Type.Union([
              Type.Union([
                Type.Literal('all'),
                Type.Literal('approved'),
                Type.Literal('available'),
                Type.Literal('pending'),
                Type.Literal('processing'),
                Type.Literal('unavailable'),
                Type.Literal('failed'),
                Type.Literal('deleted'),
                Type.Literal('completed'),
              ]),
              Type.Null(),
            ]),
          ),
          sort: Type.Optional(
            Type.Union([Type.Literal('added'), Type.Literal('modified')], { default: 'added' }),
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
    '/request',
    describeRoute({
      summary: 'Create new request',
      description:
        'Creates a new request with the provided media ID and type. The `REQUEST` permission is required.\n\nIf the user has the `ADMIN` or `AUTO_APPROVE` permissions, their request will be auomatically approved.\n',
      tags: ['request'],
      responses: {
        '201': {
          description: 'Succesfully created the request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(MediaRequestSchema)) },
          },
        },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          mediaType: Type.Union([Type.Literal('movie'), Type.Literal('tv')], {
            examples: ['movie'],
          }),
          mediaId: Type.Number({ examples: [123] }),
          tvdbId: Type.Optional(Type.Number({ examples: [123] })),
          seasons: Type.Optional(
            Type.Union([Type.Array(Type.Number({ minimum: 0 })), Type.Literal('all')]),
          ),
          is4k: Type.Optional(Type.Boolean({ examples: [false] })),
          serverId: Type.Optional(Type.Number()),
          profileId: Type.Optional(Type.Number()),
          rootFolder: Type.Optional(Type.String()),
          languageProfileId: Type.Optional(Type.Number()),
          userId: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/request/count',
    describeRoute({
      summary: 'Gets request counts',
      description: 'Returns the number of pending and approved requests.\n',
      tags: ['request'],
      responses: {
        '200': {
          description: 'Request counts returned',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    total: Type.Optional(Type.Number()),
                    movie: Type.Optional(Type.Number()),
                    tv: Type.Optional(Type.Number()),
                    pending: Type.Optional(Type.Number()),
                    approved: Type.Optional(Type.Number()),
                    declined: Type.Optional(Type.Number()),
                    processing: Type.Optional(Type.Number()),
                    available: Type.Optional(Type.Number()),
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
    '/request/:requestId',
    describeRoute({
      summary: 'Get MediaRequest',
      description: 'Returns a specific MediaRequest in a JSON object.',
      tags: ['request'],
      responses: {
        '200': {
          description: 'Succesfully returns request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(MediaRequestSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ requestId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/request/:requestId',
    describeRoute({
      summary: 'Update MediaRequest',
      description:
        'Updates a specific media request and returns the request in a JSON object. Requires the `MANAGE_REQUESTS` permission.',
      tags: ['request'],
      responses: {
        '200': {
          description: 'Succesfully updated request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(MediaRequestSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ requestId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          mediaType: Type.Union([Type.Literal('movie'), Type.Literal('tv')]),
          seasons: Type.Optional(Type.Array(Type.Number({ minimum: 0 }))),
          is4k: Type.Optional(Type.Boolean({ examples: [false] })),
          serverId: Type.Optional(Type.Number()),
          profileId: Type.Optional(Type.Number()),
          rootFolder: Type.Optional(Type.String()),
          languageProfileId: Type.Optional(Type.Number()),
          userId: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/request/:requestId',
    describeRoute({
      summary: 'Delete request',
      description:
        'Removes a request. If the user has the `MANAGE_REQUESTS` permission, any request can be removed. Otherwise, only pending requests can be removed.',
      tags: ['request'],
      responses: { '204': { description: 'Succesfully removed request' } },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ requestId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/request/:requestId/retry',
    describeRoute({
      summary: 'Retry failed request',
      description:
        'Retries a request by resending requests to Sonarr or Radarr.\n\nRequires the `MANAGE_REQUESTS` permission or `ADMIN`.\n',
      tags: ['request'],
      responses: {
        '200': {
          description: 'Retry triggered',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(MediaRequestSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ requestId: Type.String({ examples: ['1'] }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/request/:requestId/:status',
    describeRoute({
      summary: "Update a request's status",
      description:
        "Updates a request's status to approved or declined. Also returns the request in a JSON object.\n\nRequires the `MANAGE_REQUESTS` permission or `ADMIN`.\n",
      tags: ['request'],
      responses: {
        '200': {
          description: 'Request status changed',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(MediaRequestSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          requestId: Type.String({ examples: ['1'] }),
          status: Type.Union([Type.Literal('approve'), Type.Literal('decline')]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
