import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { MediaRequestSchema, PageInfoSchema } from '../components'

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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    pageInfo: Schema.optionalKey(PageInfoSchema),
                    results: Schema.optionalKey(Schema.Array(MediaRequestSchema)),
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
          filter: Schema.optionalKey(
            Schema.NullOr(
              Schema.Literals([
                'all',
                'approved',
                'available',
                'pending',
                'processing',
                'unavailable',
                'failed',
                'deleted',
                'completed',
              ]),
            ),
          ),
          sort: Schema.Literals(['added', 'modified']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('added')),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(MediaRequestSchema)) },
          },
        },
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mediaType: Schema.Literals(['movie', 'tv']).annotate({ jsonSchemaExamples: ['movie'] }),
          mediaId: Schema.Number.annotate({ jsonSchemaExamples: [123] }),
          tvdbId: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [123] })),
          seasons: Schema.optionalKey(
            Schema.Union([
              Schema.Array(Schema.Number.check(Schema.isGreaterThanOrEqualTo(0))),
              Schema.Literal('all'),
            ]),
          ),
          is4k: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
          serverId: Schema.optionalKey(Schema.Number),
          profileId: Schema.optionalKey(Schema.Number),
          rootFolder: Schema.optionalKey(Schema.String),
          languageProfileId: Schema.optionalKey(Schema.Number),
          userId: Schema.optionalKey(Schema.NullOr(Schema.Number)),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    total: Schema.optionalKey(Schema.Number),
                    movie: Schema.optionalKey(Schema.Number),
                    tv: Schema.optionalKey(Schema.Number),
                    pending: Schema.optionalKey(Schema.Number),
                    approved: Schema.optionalKey(Schema.Number),
                    declined: Schema.optionalKey(Schema.Number),
                    processing: Schema.optionalKey(Schema.Number),
                    available: Schema.optionalKey(Schema.Number),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(MediaRequestSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ requestId: Schema.String }))),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(MediaRequestSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ requestId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mediaType: Schema.Literals(['movie', 'tv']),
          seasons: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isGreaterThanOrEqualTo(0))),
          ),
          is4k: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
          serverId: Schema.optionalKey(Schema.Number),
          profileId: Schema.optionalKey(Schema.Number),
          rootFolder: Schema.optionalKey(Schema.String),
          languageProfileId: Schema.optionalKey(Schema.Number),
          userId: Schema.optionalKey(Schema.NullOr(Schema.Number)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ requestId: Schema.String }))),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(MediaRequestSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ requestId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }) }),
      ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(MediaRequestSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          requestId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }),
          status: Schema.Literals(['approve', 'decline']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
