import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const bucketsHandler = new Hono()
  .get(
    '/buckets',
    describeRoute({
      operationId: 'get_buckets',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  data: v.optional(
                    v.array(
                      v.pipe(
                        v.partial(
                          v.looseObject({
                            'collection:schema': v.record(v.string(), v.any()),
                            'group:schema': v.record(v.string(), v.any()),
                            'record:schema': v.record(v.string(), v.any()),
                          }),
                        ),
                        v.check((input) =>
                          Object.entries(input).every(
                            ([key, value]) =>
                              ['collection:schema', 'group:schema', 'record:schema'].includes(
                                key,
                              ) || v.safeParse(v.any(), value).success,
                          ),
                        ),
                      ),
                    ),
                    [],
                  ),
                }),
              ),
            },
          },
          description: 'Return a list of matching objects.',
          headers: {
            Etag: { schema: { pattern: '^"([0-9]+?)"$|\\*', type: 'string' } },
            'Last-Modified': { schema: { type: 'string' } },
          },
        },
        '304': {
          description: 'Reponse has not changed since value in If-None-Match header',
          headers: {
            Etag: { schema: { pattern: '^"([0-9]+?)"$|\\*', type: 'string' } },
            'Last-Modified': { schema: { type: 'string' } },
          },
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  code: v.pipe(v.number(), v.integer()),
                  details: v.optional(v.any()),
                  errno: v.pipe(v.number(), v.integer()),
                  error: v.string(),
                  info: v.optional(v.string()),
                  message: v.optional(v.string()),
                }),
              ),
            },
          },
          description: 'The request is invalid.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  code: v.pipe(v.number(), v.integer()),
                  details: v.optional(v.any()),
                  errno: v.pipe(v.number(), v.integer()),
                  error: v.string(),
                  info: v.optional(v.string()),
                  message: v.optional(v.string()),
                }),
              ),
            },
          },
          description: 'The request is missing authentication headers.',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  code: v.pipe(v.number(), v.integer()),
                  details: v.optional(v.any()),
                  errno: v.pipe(v.number(), v.integer()),
                  error: v.string(),
                  info: v.optional(v.string()),
                  message: v.optional(v.string()),
                }),
              ),
            },
          },
          description:
            'The user is not allowed to perform the operation, or the resource is not accessible.',
        },
        '406': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  code: v.pipe(v.number(), v.integer()),
                  details: v.optional(v.any()),
                  errno: v.pipe(v.number(), v.integer()),
                  error: v.string(),
                  info: v.optional(v.string()),
                  message: v.optional(v.string()),
                }),
              ),
            },
          },
          description: "The client doesn't accept supported responses Content-Type.",
        },
        '412': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  code: v.pipe(v.number(), v.integer()),
                  details: v.optional(v.any()),
                  errno: v.pipe(v.number(), v.integer()),
                  error: v.string(),
                  info: v.optional(v.string()),
                  message: v.optional(v.string()),
                }),
              ),
            },
          },
          description: 'Object was changed or deleted since value in `If-Match` header.',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  code: v.pipe(v.number(), v.integer()),
                  details: v.optional(v.any()),
                  errno: v.pipe(v.number(), v.integer()),
                  error: v.string(),
                  info: v.optional(v.string()),
                  message: v.optional(v.string()),
                }),
              ),
            },
          },
          description: 'Unexpected error.',
        },
      },
      security: [],
      tags: ['Buckets'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          _limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 9223372036854776000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(9223372036854776000),
          ),
          _sort: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          _token: v.string(),
          _since: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 9223372036854776000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(9223372036854776000),
          ),
          _to: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 9223372036854776000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(9223372036854776000),
          ),
          _before: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 9223372036854776000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(9223372036854776000),
          ),
          id: v.string(),
          last_modified: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 9223372036854776000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(9223372036854776000),
          ),
          _fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'if-match': v.pipe(v.string(), v.regex(/^"([0-9]+?)"$|\*/)),
          'if-none-match': v.pipe(v.string(), v.regex(/^"([0-9]+?)"$|\*/)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/buckets/monitor/collections/changes/records',
    describeRoute({
      operationId: 'get_changess',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  data: v.optional(
                    v.array(
                      v.object({ bucket: v.string(), collection: v.string(), host: v.string() }),
                    ),
                    [],
                  ),
                }),
              ),
            },
          },
          description: 'Return a list of matching objects.',
          headers: {
            Etag: { schema: { pattern: '^"([0-9]+?)"$|\\*', type: 'string' } },
            'Last-Modified': { schema: { type: 'string' } },
          },
        },
        '304': {
          description: 'Reponse has not changed since value in If-None-Match header',
          headers: {
            Etag: { schema: { pattern: '^"([0-9]+?)"$|\\*', type: 'string' } },
            'Last-Modified': { schema: { type: 'string' } },
          },
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  code: v.pipe(v.number(), v.integer()),
                  details: v.optional(v.any()),
                  errno: v.pipe(v.number(), v.integer()),
                  error: v.string(),
                  info: v.optional(v.string()),
                  message: v.optional(v.string()),
                }),
              ),
            },
          },
          description: 'The request is invalid.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  code: v.pipe(v.number(), v.integer()),
                  details: v.optional(v.any()),
                  errno: v.pipe(v.number(), v.integer()),
                  error: v.string(),
                  info: v.optional(v.string()),
                  message: v.optional(v.string()),
                }),
              ),
            },
          },
          description: 'The request is missing authentication headers.',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  code: v.pipe(v.number(), v.integer()),
                  details: v.optional(v.any()),
                  errno: v.pipe(v.number(), v.integer()),
                  error: v.string(),
                  info: v.optional(v.string()),
                  message: v.optional(v.string()),
                }),
              ),
            },
          },
          description:
            'The user is not allowed to perform the operation, or the resource is not accessible.',
        },
        '406': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  code: v.pipe(v.number(), v.integer()),
                  details: v.optional(v.any()),
                  errno: v.pipe(v.number(), v.integer()),
                  error: v.string(),
                  info: v.optional(v.string()),
                  message: v.optional(v.string()),
                }),
              ),
            },
          },
          description: "The client doesn't accept supported responses Content-Type.",
        },
        '412': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  code: v.pipe(v.number(), v.integer()),
                  details: v.optional(v.any()),
                  errno: v.pipe(v.number(), v.integer()),
                  error: v.string(),
                  info: v.optional(v.string()),
                  message: v.optional(v.string()),
                }),
              ),
            },
          },
          description: 'Object was changed or deleted since value in `If-Match` header.',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  code: v.pipe(v.number(), v.integer()),
                  details: v.optional(v.any()),
                  errno: v.pipe(v.number(), v.integer()),
                  error: v.string(),
                  info: v.optional(v.string()),
                  message: v.optional(v.string()),
                }),
              ),
            },
          },
          description: 'Unexpected error.',
        },
      },
      security: [],
      tags: ['Changess'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          _limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 9223372036854776000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(9223372036854776000),
          ),
          _sort: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          _token: v.string(),
          _since: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 9223372036854776000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(9223372036854776000),
          ),
          _to: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 9223372036854776000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(9223372036854776000),
          ),
          _before: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 9223372036854776000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(9223372036854776000),
          ),
          id: v.string(),
          last_modified: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 9223372036854776000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(9223372036854776000),
          ),
          _fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'if-match': v.pipe(v.string(), v.regex(/^"([0-9]+?)"$|\*/)),
          'if-none-match': v.pipe(v.string(), v.regex(/^"([0-9]+?)"$|\*/)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/buckets/:bid/collections/:cid/changeset',
    describeRoute({
      operationId: 'get_collection-changeset',
      responses: { default: { description: 'UNDOCUMENTED RESPONSE' } },
      security: [],
      tags: ['Collection-changeset'],
    }),
    validator('param', v.object({ bid: v.string(), cid: v.string() })),
    validator(
      'query',
      v.object({
        _since: v.optional(v.pipe(v.string(), v.regex(/^"([0-9]+?)"$/))),
        _expected: v.string(),
        _limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        bucket: v.optional(v.string()),
        collection: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/buckets/:bucket_id/collections',
    describeRoute({
      operationId: 'get_collections',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  data: v.optional(
                    v.array(
                      v.pipe(
                        v.partial(
                          v.looseObject({
                            cache_expires: v.pipe(v.number(), v.integer()),
                            schema: v.record(v.string(), v.any()),
                          }),
                        ),
                        v.check((input) =>
                          Object.entries(input).every(
                            ([key, value]) =>
                              ['cache_expires', 'schema'].includes(key) ||
                              v.safeParse(v.any(), value).success,
                          ),
                        ),
                      ),
                    ),
                    [],
                  ),
                }),
              ),
            },
          },
          description: 'Return a list of matching objects.',
          headers: {
            Etag: { schema: { pattern: '^"([0-9]+?)"$|\\*', type: 'string' } },
            'Last-Modified': { schema: { type: 'string' } },
          },
        },
        '304': {
          description: 'Reponse has not changed since value in If-None-Match header',
          headers: {
            Etag: { schema: { pattern: '^"([0-9]+?)"$|\\*', type: 'string' } },
            'Last-Modified': { schema: { type: 'string' } },
          },
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  code: v.pipe(v.number(), v.integer()),
                  details: v.optional(v.any()),
                  errno: v.pipe(v.number(), v.integer()),
                  error: v.string(),
                  info: v.optional(v.string()),
                  message: v.optional(v.string()),
                }),
              ),
            },
          },
          description: 'The request is invalid.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  code: v.pipe(v.number(), v.integer()),
                  details: v.optional(v.any()),
                  errno: v.pipe(v.number(), v.integer()),
                  error: v.string(),
                  info: v.optional(v.string()),
                  message: v.optional(v.string()),
                }),
              ),
            },
          },
          description: 'The request is missing authentication headers.',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  code: v.pipe(v.number(), v.integer()),
                  details: v.optional(v.any()),
                  errno: v.pipe(v.number(), v.integer()),
                  error: v.string(),
                  info: v.optional(v.string()),
                  message: v.optional(v.string()),
                }),
              ),
            },
          },
          description:
            'The user is not allowed to perform the operation, or the resource is not accessible.',
        },
        '406': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  code: v.pipe(v.number(), v.integer()),
                  details: v.optional(v.any()),
                  errno: v.pipe(v.number(), v.integer()),
                  error: v.string(),
                  info: v.optional(v.string()),
                  message: v.optional(v.string()),
                }),
              ),
            },
          },
          description: "The client doesn't accept supported responses Content-Type.",
        },
        '412': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  code: v.pipe(v.number(), v.integer()),
                  details: v.optional(v.any()),
                  errno: v.pipe(v.number(), v.integer()),
                  error: v.string(),
                  info: v.optional(v.string()),
                  message: v.optional(v.string()),
                }),
              ),
            },
          },
          description: 'Object was changed or deleted since value in `If-Match` header.',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  code: v.pipe(v.number(), v.integer()),
                  details: v.optional(v.any()),
                  errno: v.pipe(v.number(), v.integer()),
                  error: v.string(),
                  info: v.optional(v.string()),
                  message: v.optional(v.string()),
                }),
              ),
            },
          },
          description: 'Unexpected error.',
        },
      },
      security: [],
      tags: ['Collections'],
    }),
    validator('param', v.object({ bucket_id: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          _limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 9223372036854776000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(9223372036854776000),
          ),
          _sort: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          _token: v.string(),
          _since: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 9223372036854776000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(9223372036854776000),
          ),
          _to: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 9223372036854776000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(9223372036854776000),
          ),
          _before: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 9223372036854776000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(9223372036854776000),
          ),
          id: v.string(),
          last_modified: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 9223372036854776000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(9223372036854776000),
          ),
          _fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'if-match': v.pipe(v.string(), v.regex(/^"([0-9]+?)"$|\*/)),
          'if-none-match': v.pipe(v.string(), v.regex(/^"([0-9]+?)"$|\*/)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/buckets/:bucket_id/collections/:collection_id/records',
    describeRoute({
      operationId: 'get_records',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({ data: v.optional(v.array(v.record(v.string(), v.any())), []) }),
              ),
            },
          },
          description: 'Return a list of matching objects.',
          headers: {
            Etag: { schema: { pattern: '^"([0-9]+?)"$|\\*', type: 'string' } },
            'Last-Modified': { schema: { type: 'string' } },
          },
        },
        '304': {
          description: 'Reponse has not changed since value in If-None-Match header',
          headers: {
            Etag: { schema: { pattern: '^"([0-9]+?)"$|\\*', type: 'string' } },
            'Last-Modified': { schema: { type: 'string' } },
          },
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  code: v.pipe(v.number(), v.integer()),
                  details: v.optional(v.any()),
                  errno: v.pipe(v.number(), v.integer()),
                  error: v.string(),
                  info: v.optional(v.string()),
                  message: v.optional(v.string()),
                }),
              ),
            },
          },
          description: 'The request is invalid.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  code: v.pipe(v.number(), v.integer()),
                  details: v.optional(v.any()),
                  errno: v.pipe(v.number(), v.integer()),
                  error: v.string(),
                  info: v.optional(v.string()),
                  message: v.optional(v.string()),
                }),
              ),
            },
          },
          description: 'The request is missing authentication headers.',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  code: v.pipe(v.number(), v.integer()),
                  details: v.optional(v.any()),
                  errno: v.pipe(v.number(), v.integer()),
                  error: v.string(),
                  info: v.optional(v.string()),
                  message: v.optional(v.string()),
                }),
              ),
            },
          },
          description:
            'The user is not allowed to perform the operation, or the resource is not accessible.',
        },
        '406': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  code: v.pipe(v.number(), v.integer()),
                  details: v.optional(v.any()),
                  errno: v.pipe(v.number(), v.integer()),
                  error: v.string(),
                  info: v.optional(v.string()),
                  message: v.optional(v.string()),
                }),
              ),
            },
          },
          description: "The client doesn't accept supported responses Content-Type.",
        },
        '412': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  code: v.pipe(v.number(), v.integer()),
                  details: v.optional(v.any()),
                  errno: v.pipe(v.number(), v.integer()),
                  error: v.string(),
                  info: v.optional(v.string()),
                  message: v.optional(v.string()),
                }),
              ),
            },
          },
          description: 'Object was changed or deleted since value in `If-Match` header.',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  code: v.pipe(v.number(), v.integer()),
                  details: v.optional(v.any()),
                  errno: v.pipe(v.number(), v.integer()),
                  error: v.string(),
                  info: v.optional(v.string()),
                  message: v.optional(v.string()),
                }),
              ),
            },
          },
          description: 'Unexpected error.',
        },
      },
      security: [],
      tags: ['Records'],
    }),
    validator('param', v.object({ bucket_id: v.string(), collection_id: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          _limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 9223372036854776000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(9223372036854776000),
          ),
          _sort: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          _token: v.string(),
          _since: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 9223372036854776000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(9223372036854776000),
          ),
          _to: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 9223372036854776000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(9223372036854776000),
          ),
          _before: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 9223372036854776000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(9223372036854776000),
          ),
          id: v.string(),
          last_modified: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 9223372036854776000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(9223372036854776000),
          ),
          _fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'if-match': v.pipe(v.string(), v.regex(/^"([0-9]+?)"$|\*/)),
          'if-none-match': v.pipe(v.string(), v.regex(/^"([0-9]+?)"$|\*/)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/buckets/:bucket_id/collections/:collection_id/records/:id',
    describeRoute({
      operationId: 'get_record',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    data: v.record(v.string(), v.any()),
                    permissions: v.partial(
                      v.object({ read: v.array(v.string()), write: v.array(v.string()) }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Return the target object.',
          headers: {
            Etag: { schema: { pattern: '^"([0-9]+?)"$|\\*', type: 'string' } },
            'Last-Modified': { schema: { type: 'string' } },
          },
        },
        '304': {
          description: 'Reponse has not changed since value in If-None-Match header',
          headers: {
            Etag: { schema: { pattern: '^"([0-9]+?)"$|\\*', type: 'string' } },
            'Last-Modified': { schema: { type: 'string' } },
          },
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  code: v.pipe(v.number(), v.integer()),
                  details: v.optional(v.any()),
                  errno: v.pipe(v.number(), v.integer()),
                  error: v.string(),
                  info: v.optional(v.string()),
                  message: v.optional(v.string()),
                }),
              ),
            },
          },
          description: 'The request is invalid.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  code: v.pipe(v.number(), v.integer()),
                  details: v.optional(v.any()),
                  errno: v.pipe(v.number(), v.integer()),
                  error: v.string(),
                  info: v.optional(v.string()),
                  message: v.optional(v.string()),
                }),
              ),
            },
          },
          description: 'The request is missing authentication headers.',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  code: v.pipe(v.number(), v.integer()),
                  details: v.optional(v.any()),
                  errno: v.pipe(v.number(), v.integer()),
                  error: v.string(),
                  info: v.optional(v.string()),
                  message: v.optional(v.string()),
                }),
              ),
            },
          },
          description:
            'The user is not allowed to perform the operation, or the resource is not accessible.',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  code: v.pipe(v.number(), v.integer()),
                  details: v.optional(v.any()),
                  errno: v.pipe(v.number(), v.integer()),
                  error: v.string(),
                  info: v.optional(v.string()),
                  message: v.optional(v.string()),
                }),
              ),
            },
          },
          description: 'The object does not exist or was deleted.',
        },
        '406': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  code: v.pipe(v.number(), v.integer()),
                  details: v.optional(v.any()),
                  errno: v.pipe(v.number(), v.integer()),
                  error: v.string(),
                  info: v.optional(v.string()),
                  message: v.optional(v.string()),
                }),
              ),
            },
          },
          description: "The client doesn't accept supported responses Content-Type.",
        },
        '412': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  code: v.pipe(v.number(), v.integer()),
                  details: v.optional(v.any()),
                  errno: v.pipe(v.number(), v.integer()),
                  error: v.string(),
                  info: v.optional(v.string()),
                  message: v.optional(v.string()),
                }),
              ),
            },
          },
          description: 'Object was changed or deleted since value in `If-Match` header.',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  code: v.pipe(v.number(), v.integer()),
                  details: v.optional(v.any()),
                  errno: v.pipe(v.number(), v.integer()),
                  error: v.string(),
                  info: v.optional(v.string()),
                  message: v.optional(v.string()),
                }),
              ),
            },
          },
          description: 'Unexpected error.',
        },
      },
      security: [],
      tags: ['Records'],
    }),
    validator(
      'param',
      v.object({ bucket_id: v.string(), collection_id: v.string(), id: v.string() }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          _fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'if-match': v.pipe(v.string(), v.regex(/^"([0-9]+?)"$|\*/)),
          'if-none-match': v.pipe(v.string(), v.regex(/^"([0-9]+?)"$|\*/)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/buckets/:bucket_id/collections/:collection_id/records/:id/attachment',
    describeRoute({
      operationId: 'create_attachment',
      responses: { default: { description: 'UNDOCUMENTED RESPONSE' } },
      security: [],
      tags: ['Attachment'],
    }),
    validator(
      'param',
      v.object({ bucket_id: v.string(), collection_id: v.string(), id: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/buckets/:bucket_id/collections/:collection_id/records/:id/attachment',
    describeRoute({
      operationId: 'delete_attachment',
      responses: { default: { description: 'UNDOCUMENTED RESPONSE' } },
      security: [],
      tags: ['Attachment'],
    }),
    validator(
      'param',
      v.object({ bucket_id: v.string(), collection_id: v.string(), id: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/buckets/:bucket_id/collections/:id',
    describeRoute({
      operationId: 'get_collection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    data: v.pipe(
                      v.partial(
                        v.looseObject({
                          cache_expires: v.pipe(v.number(), v.integer()),
                          schema: v.record(v.string(), v.any()),
                        }),
                      ),
                      v.check((input) =>
                        Object.entries(input).every(
                          ([key, value]) =>
                            ['cache_expires', 'schema'].includes(key) ||
                            v.safeParse(v.any(), value).success,
                        ),
                      ),
                    ),
                    permissions: v.partial(
                      v.object({
                        read: v.array(v.string()),
                        'record:create': v.array(v.string()),
                        write: v.array(v.string()),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Return the target object.',
          headers: {
            Etag: { schema: { pattern: '^"([0-9]+?)"$|\\*', type: 'string' } },
            'Last-Modified': { schema: { type: 'string' } },
          },
        },
        '304': {
          description: 'Reponse has not changed since value in If-None-Match header',
          headers: {
            Etag: { schema: { pattern: '^"([0-9]+?)"$|\\*', type: 'string' } },
            'Last-Modified': { schema: { type: 'string' } },
          },
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  code: v.pipe(v.number(), v.integer()),
                  details: v.optional(v.any()),
                  errno: v.pipe(v.number(), v.integer()),
                  error: v.string(),
                  info: v.optional(v.string()),
                  message: v.optional(v.string()),
                }),
              ),
            },
          },
          description: 'The request is invalid.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  code: v.pipe(v.number(), v.integer()),
                  details: v.optional(v.any()),
                  errno: v.pipe(v.number(), v.integer()),
                  error: v.string(),
                  info: v.optional(v.string()),
                  message: v.optional(v.string()),
                }),
              ),
            },
          },
          description: 'The request is missing authentication headers.',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  code: v.pipe(v.number(), v.integer()),
                  details: v.optional(v.any()),
                  errno: v.pipe(v.number(), v.integer()),
                  error: v.string(),
                  info: v.optional(v.string()),
                  message: v.optional(v.string()),
                }),
              ),
            },
          },
          description:
            'The user is not allowed to perform the operation, or the resource is not accessible.',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  code: v.pipe(v.number(), v.integer()),
                  details: v.optional(v.any()),
                  errno: v.pipe(v.number(), v.integer()),
                  error: v.string(),
                  info: v.optional(v.string()),
                  message: v.optional(v.string()),
                }),
              ),
            },
          },
          description: 'The object does not exist or was deleted.',
        },
        '406': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  code: v.pipe(v.number(), v.integer()),
                  details: v.optional(v.any()),
                  errno: v.pipe(v.number(), v.integer()),
                  error: v.string(),
                  info: v.optional(v.string()),
                  message: v.optional(v.string()),
                }),
              ),
            },
          },
          description: "The client doesn't accept supported responses Content-Type.",
        },
        '412': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  code: v.pipe(v.number(), v.integer()),
                  details: v.optional(v.any()),
                  errno: v.pipe(v.number(), v.integer()),
                  error: v.string(),
                  info: v.optional(v.string()),
                  message: v.optional(v.string()),
                }),
              ),
            },
          },
          description: 'Object was changed or deleted since value in `If-Match` header.',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  code: v.pipe(v.number(), v.integer()),
                  details: v.optional(v.any()),
                  errno: v.pipe(v.number(), v.integer()),
                  error: v.string(),
                  info: v.optional(v.string()),
                  message: v.optional(v.string()),
                }),
              ),
            },
          },
          description: 'Unexpected error.',
        },
      },
      security: [],
      tags: ['Collections'],
    }),
    validator('param', v.object({ bucket_id: v.string(), id: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          _fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'if-match': v.pipe(v.string(), v.regex(/^"([0-9]+?)"$|\*/)),
          'if-none-match': v.pipe(v.string(), v.regex(/^"([0-9]+?)"$|\*/)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/buckets/:bucket_id/groups',
    describeRoute({
      operationId: 'get_groups',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  data: v.optional(
                    v.array(
                      v.pipe(
                        v.looseObject({ members: v.optional(v.array(v.string()), []) }),
                        v.check((input) =>
                          Object.entries(input).every(
                            ([key, value]) =>
                              ['members'].includes(key) || v.safeParse(v.any(), value).success,
                          ),
                        ),
                      ),
                    ),
                    [],
                  ),
                }),
              ),
            },
          },
          description: 'Return a list of matching objects.',
          headers: {
            Etag: { schema: { pattern: '^"([0-9]+?)"$|\\*', type: 'string' } },
            'Last-Modified': { schema: { type: 'string' } },
          },
        },
        '304': {
          description: 'Reponse has not changed since value in If-None-Match header',
          headers: {
            Etag: { schema: { pattern: '^"([0-9]+?)"$|\\*', type: 'string' } },
            'Last-Modified': { schema: { type: 'string' } },
          },
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  code: v.pipe(v.number(), v.integer()),
                  details: v.optional(v.any()),
                  errno: v.pipe(v.number(), v.integer()),
                  error: v.string(),
                  info: v.optional(v.string()),
                  message: v.optional(v.string()),
                }),
              ),
            },
          },
          description: 'The request is invalid.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  code: v.pipe(v.number(), v.integer()),
                  details: v.optional(v.any()),
                  errno: v.pipe(v.number(), v.integer()),
                  error: v.string(),
                  info: v.optional(v.string()),
                  message: v.optional(v.string()),
                }),
              ),
            },
          },
          description: 'The request is missing authentication headers.',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  code: v.pipe(v.number(), v.integer()),
                  details: v.optional(v.any()),
                  errno: v.pipe(v.number(), v.integer()),
                  error: v.string(),
                  info: v.optional(v.string()),
                  message: v.optional(v.string()),
                }),
              ),
            },
          },
          description:
            'The user is not allowed to perform the operation, or the resource is not accessible.',
        },
        '406': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  code: v.pipe(v.number(), v.integer()),
                  details: v.optional(v.any()),
                  errno: v.pipe(v.number(), v.integer()),
                  error: v.string(),
                  info: v.optional(v.string()),
                  message: v.optional(v.string()),
                }),
              ),
            },
          },
          description: "The client doesn't accept supported responses Content-Type.",
        },
        '412': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  code: v.pipe(v.number(), v.integer()),
                  details: v.optional(v.any()),
                  errno: v.pipe(v.number(), v.integer()),
                  error: v.string(),
                  info: v.optional(v.string()),
                  message: v.optional(v.string()),
                }),
              ),
            },
          },
          description: 'Object was changed or deleted since value in `If-Match` header.',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  code: v.pipe(v.number(), v.integer()),
                  details: v.optional(v.any()),
                  errno: v.pipe(v.number(), v.integer()),
                  error: v.string(),
                  info: v.optional(v.string()),
                  message: v.optional(v.string()),
                }),
              ),
            },
          },
          description: 'Unexpected error.',
        },
      },
      security: [],
      tags: ['Groups'],
    }),
    validator('param', v.object({ bucket_id: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          _limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 9223372036854776000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(9223372036854776000),
          ),
          _sort: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          _token: v.string(),
          _since: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 9223372036854776000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(9223372036854776000),
          ),
          _to: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 9223372036854776000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(9223372036854776000),
          ),
          _before: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 9223372036854776000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(9223372036854776000),
          ),
          id: v.string(),
          last_modified: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 9223372036854776000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(9223372036854776000),
          ),
          _fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'if-match': v.pipe(v.string(), v.regex(/^"([0-9]+?)"$|\*/)),
          'if-none-match': v.pipe(v.string(), v.regex(/^"([0-9]+?)"$|\*/)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/buckets/:bucket_id/groups/:id',
    describeRoute({
      operationId: 'get_group',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    data: v.pipe(
                      v.looseObject({ members: v.optional(v.array(v.string()), []) }),
                      v.check((input) =>
                        Object.entries(input).every(
                          ([key, value]) =>
                            ['members'].includes(key) || v.safeParse(v.any(), value).success,
                        ),
                      ),
                    ),
                    permissions: v.partial(
                      v.object({ read: v.array(v.string()), write: v.array(v.string()) }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Return the target object.',
          headers: {
            Etag: { schema: { pattern: '^"([0-9]+?)"$|\\*', type: 'string' } },
            'Last-Modified': { schema: { type: 'string' } },
          },
        },
        '304': {
          description: 'Reponse has not changed since value in If-None-Match header',
          headers: {
            Etag: { schema: { pattern: '^"([0-9]+?)"$|\\*', type: 'string' } },
            'Last-Modified': { schema: { type: 'string' } },
          },
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  code: v.pipe(v.number(), v.integer()),
                  details: v.optional(v.any()),
                  errno: v.pipe(v.number(), v.integer()),
                  error: v.string(),
                  info: v.optional(v.string()),
                  message: v.optional(v.string()),
                }),
              ),
            },
          },
          description: 'The request is invalid.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  code: v.pipe(v.number(), v.integer()),
                  details: v.optional(v.any()),
                  errno: v.pipe(v.number(), v.integer()),
                  error: v.string(),
                  info: v.optional(v.string()),
                  message: v.optional(v.string()),
                }),
              ),
            },
          },
          description: 'The request is missing authentication headers.',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  code: v.pipe(v.number(), v.integer()),
                  details: v.optional(v.any()),
                  errno: v.pipe(v.number(), v.integer()),
                  error: v.string(),
                  info: v.optional(v.string()),
                  message: v.optional(v.string()),
                }),
              ),
            },
          },
          description:
            'The user is not allowed to perform the operation, or the resource is not accessible.',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  code: v.pipe(v.number(), v.integer()),
                  details: v.optional(v.any()),
                  errno: v.pipe(v.number(), v.integer()),
                  error: v.string(),
                  info: v.optional(v.string()),
                  message: v.optional(v.string()),
                }),
              ),
            },
          },
          description: 'The object does not exist or was deleted.',
        },
        '406': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  code: v.pipe(v.number(), v.integer()),
                  details: v.optional(v.any()),
                  errno: v.pipe(v.number(), v.integer()),
                  error: v.string(),
                  info: v.optional(v.string()),
                  message: v.optional(v.string()),
                }),
              ),
            },
          },
          description: "The client doesn't accept supported responses Content-Type.",
        },
        '412': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  code: v.pipe(v.number(), v.integer()),
                  details: v.optional(v.any()),
                  errno: v.pipe(v.number(), v.integer()),
                  error: v.string(),
                  info: v.optional(v.string()),
                  message: v.optional(v.string()),
                }),
              ),
            },
          },
          description: 'Object was changed or deleted since value in `If-Match` header.',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  code: v.pipe(v.number(), v.integer()),
                  details: v.optional(v.any()),
                  errno: v.pipe(v.number(), v.integer()),
                  error: v.string(),
                  info: v.optional(v.string()),
                  message: v.optional(v.string()),
                }),
              ),
            },
          },
          description: 'Unexpected error.',
        },
      },
      security: [],
      tags: ['Groups'],
    }),
    validator('param', v.object({ bucket_id: v.string(), id: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          _fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'if-match': v.pipe(v.string(), v.regex(/^"([0-9]+?)"$|\*/)),
          'if-none-match': v.pipe(v.string(), v.regex(/^"([0-9]+?)"$|\*/)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/buckets/:id',
    describeRoute({
      operationId: 'get_bucket',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    data: v.pipe(
                      v.partial(
                        v.looseObject({
                          'collection:schema': v.record(v.string(), v.any()),
                          'group:schema': v.record(v.string(), v.any()),
                          'record:schema': v.record(v.string(), v.any()),
                        }),
                      ),
                      v.check((input) =>
                        Object.entries(input).every(
                          ([key, value]) =>
                            ['collection:schema', 'group:schema', 'record:schema'].includes(key) ||
                            v.safeParse(v.any(), value).success,
                        ),
                      ),
                    ),
                    permissions: v.partial(
                      v.object({
                        'collection:create': v.array(v.string()),
                        'group:create': v.array(v.string()),
                        read: v.array(v.string()),
                        write: v.array(v.string()),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Return the target object.',
          headers: {
            Etag: { schema: { pattern: '^"([0-9]+?)"$|\\*', type: 'string' } },
            'Last-Modified': { schema: { type: 'string' } },
          },
        },
        '304': {
          description: 'Reponse has not changed since value in If-None-Match header',
          headers: {
            Etag: { schema: { pattern: '^"([0-9]+?)"$|\\*', type: 'string' } },
            'Last-Modified': { schema: { type: 'string' } },
          },
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  code: v.pipe(v.number(), v.integer()),
                  details: v.optional(v.any()),
                  errno: v.pipe(v.number(), v.integer()),
                  error: v.string(),
                  info: v.optional(v.string()),
                  message: v.optional(v.string()),
                }),
              ),
            },
          },
          description: 'The request is invalid.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  code: v.pipe(v.number(), v.integer()),
                  details: v.optional(v.any()),
                  errno: v.pipe(v.number(), v.integer()),
                  error: v.string(),
                  info: v.optional(v.string()),
                  message: v.optional(v.string()),
                }),
              ),
            },
          },
          description: 'The request is missing authentication headers.',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  code: v.pipe(v.number(), v.integer()),
                  details: v.optional(v.any()),
                  errno: v.pipe(v.number(), v.integer()),
                  error: v.string(),
                  info: v.optional(v.string()),
                  message: v.optional(v.string()),
                }),
              ),
            },
          },
          description:
            'The user is not allowed to perform the operation, or the resource is not accessible.',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  code: v.pipe(v.number(), v.integer()),
                  details: v.optional(v.any()),
                  errno: v.pipe(v.number(), v.integer()),
                  error: v.string(),
                  info: v.optional(v.string()),
                  message: v.optional(v.string()),
                }),
              ),
            },
          },
          description: 'The object does not exist or was deleted.',
        },
        '406': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  code: v.pipe(v.number(), v.integer()),
                  details: v.optional(v.any()),
                  errno: v.pipe(v.number(), v.integer()),
                  error: v.string(),
                  info: v.optional(v.string()),
                  message: v.optional(v.string()),
                }),
              ),
            },
          },
          description: "The client doesn't accept supported responses Content-Type.",
        },
        '412': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  code: v.pipe(v.number(), v.integer()),
                  details: v.optional(v.any()),
                  errno: v.pipe(v.number(), v.integer()),
                  error: v.string(),
                  info: v.optional(v.string()),
                  message: v.optional(v.string()),
                }),
              ),
            },
          },
          description: 'Object was changed or deleted since value in `If-Match` header.',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  code: v.pipe(v.number(), v.integer()),
                  details: v.optional(v.any()),
                  errno: v.pipe(v.number(), v.integer()),
                  error: v.string(),
                  info: v.optional(v.string()),
                  message: v.optional(v.string()),
                }),
              ),
            },
          },
          description: 'Unexpected error.',
        },
      },
      security: [],
      tags: ['Buckets'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          _fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'if-match': v.pipe(v.string(), v.regex(/^"([0-9]+?)"$|\*/)),
          'if-none-match': v.pipe(v.string(), v.regex(/^"([0-9]+?)"$|\*/)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
