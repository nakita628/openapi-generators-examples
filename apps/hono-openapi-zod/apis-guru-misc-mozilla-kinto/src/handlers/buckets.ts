import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
                z.object({
                  data: z
                    .array(
                      z
                        .looseObject({
                          'collection:schema': z.record(z.string(), z.any()).exactOptional(),
                          'group:schema': z.record(z.string(), z.any()).exactOptional(),
                          'record:schema': z.record(z.string(), z.any()).exactOptional(),
                        })
                        .refine((val) =>
                          Object.entries(val).every(
                            ([key, value]) =>
                              ['collection:schema', 'group:schema', 'record:schema'].includes(
                                key,
                              ) || z.any().safeParse(value).success,
                          ),
                        ),
                    )
                    .default([])
                    .exactOptional(),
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
                z.object({
                  code: z.int(),
                  details: z.any().exactOptional(),
                  errno: z.int(),
                  error: z.string(),
                  info: z.string().exactOptional(),
                  message: z.string().exactOptional(),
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
                z.object({
                  code: z.int(),
                  details: z.any().exactOptional(),
                  errno: z.int(),
                  error: z.string(),
                  info: z.string().exactOptional(),
                  message: z.string().exactOptional(),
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
                z.object({
                  code: z.int(),
                  details: z.any().exactOptional(),
                  errno: z.int(),
                  error: z.string(),
                  info: z.string().exactOptional(),
                  message: z.string().exactOptional(),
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
                z.object({
                  code: z.int(),
                  details: z.any().exactOptional(),
                  errno: z.int(),
                  error: z.string(),
                  info: z.string().exactOptional(),
                  message: z.string().exactOptional(),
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
                z.object({
                  code: z.int(),
                  details: z.any().exactOptional(),
                  errno: z.int(),
                  error: z.string(),
                  info: z.string().exactOptional(),
                  message: z.string().exactOptional(),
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
                z.object({
                  code: z.int(),
                  details: z.any().exactOptional(),
                  errno: z.int(),
                  error: z.string(),
                  info: z.string().exactOptional(),
                  message: z.string().exactOptional(),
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
      z.object({
        _limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(9223372036854776000),
          )
          .exactOptional(),
        _sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        _token: z.string().exactOptional(),
        _since: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(9223372036854776000),
          )
          .exactOptional(),
        _to: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(9223372036854776000),
          )
          .exactOptional(),
        _before: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(9223372036854776000),
          )
          .exactOptional(),
        id: z.string().exactOptional(),
        last_modified: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(9223372036854776000),
          )
          .exactOptional(),
        _fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'if-match': z
          .string()
          .regex(/^"([0-9]+?)"$|\*/)
          .exactOptional(),
        'if-none-match': z
          .string()
          .regex(/^"([0-9]+?)"$|\*/)
          .exactOptional(),
      }),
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
                z.object({
                  data: z
                    .array(
                      z.object({ bucket: z.string(), collection: z.string(), host: z.string() }),
                    )
                    .default([])
                    .exactOptional(),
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
                z.object({
                  code: z.int(),
                  details: z.any().exactOptional(),
                  errno: z.int(),
                  error: z.string(),
                  info: z.string().exactOptional(),
                  message: z.string().exactOptional(),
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
                z.object({
                  code: z.int(),
                  details: z.any().exactOptional(),
                  errno: z.int(),
                  error: z.string(),
                  info: z.string().exactOptional(),
                  message: z.string().exactOptional(),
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
                z.object({
                  code: z.int(),
                  details: z.any().exactOptional(),
                  errno: z.int(),
                  error: z.string(),
                  info: z.string().exactOptional(),
                  message: z.string().exactOptional(),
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
                z.object({
                  code: z.int(),
                  details: z.any().exactOptional(),
                  errno: z.int(),
                  error: z.string(),
                  info: z.string().exactOptional(),
                  message: z.string().exactOptional(),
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
                z.object({
                  code: z.int(),
                  details: z.any().exactOptional(),
                  errno: z.int(),
                  error: z.string(),
                  info: z.string().exactOptional(),
                  message: z.string().exactOptional(),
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
                z.object({
                  code: z.int(),
                  details: z.any().exactOptional(),
                  errno: z.int(),
                  error: z.string(),
                  info: z.string().exactOptional(),
                  message: z.string().exactOptional(),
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
      z.object({
        _limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(9223372036854776000),
          )
          .exactOptional(),
        _sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        _token: z.string().exactOptional(),
        _since: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(9223372036854776000),
          )
          .exactOptional(),
        _to: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(9223372036854776000),
          )
          .exactOptional(),
        _before: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(9223372036854776000),
          )
          .exactOptional(),
        id: z.string().exactOptional(),
        last_modified: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(9223372036854776000),
          )
          .exactOptional(),
        _fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'if-match': z
          .string()
          .regex(/^"([0-9]+?)"$|\*/)
          .exactOptional(),
        'if-none-match': z
          .string()
          .regex(/^"([0-9]+?)"$|\*/)
          .exactOptional(),
      }),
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
    validator('param', z.object({ bid: z.string(), cid: z.string() })),
    validator(
      'query',
      z.object({
        _since: z
          .string()
          .regex(/^"([0-9]+?)"$/)
          .exactOptional(),
        _expected: z.string(),
        _limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        bucket: z.string().exactOptional(),
        collection: z.string().exactOptional(),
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
                z.object({
                  data: z
                    .array(
                      z
                        .looseObject({
                          cache_expires: z.int().exactOptional(),
                          schema: z.record(z.string(), z.any()).exactOptional(),
                        })
                        .refine((val) =>
                          Object.entries(val).every(
                            ([key, value]) =>
                              ['cache_expires', 'schema'].includes(key) ||
                              z.any().safeParse(value).success,
                          ),
                        ),
                    )
                    .default([])
                    .exactOptional(),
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
                z.object({
                  code: z.int(),
                  details: z.any().exactOptional(),
                  errno: z.int(),
                  error: z.string(),
                  info: z.string().exactOptional(),
                  message: z.string().exactOptional(),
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
                z.object({
                  code: z.int(),
                  details: z.any().exactOptional(),
                  errno: z.int(),
                  error: z.string(),
                  info: z.string().exactOptional(),
                  message: z.string().exactOptional(),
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
                z.object({
                  code: z.int(),
                  details: z.any().exactOptional(),
                  errno: z.int(),
                  error: z.string(),
                  info: z.string().exactOptional(),
                  message: z.string().exactOptional(),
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
                z.object({
                  code: z.int(),
                  details: z.any().exactOptional(),
                  errno: z.int(),
                  error: z.string(),
                  info: z.string().exactOptional(),
                  message: z.string().exactOptional(),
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
                z.object({
                  code: z.int(),
                  details: z.any().exactOptional(),
                  errno: z.int(),
                  error: z.string(),
                  info: z.string().exactOptional(),
                  message: z.string().exactOptional(),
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
                z.object({
                  code: z.int(),
                  details: z.any().exactOptional(),
                  errno: z.int(),
                  error: z.string(),
                  info: z.string().exactOptional(),
                  message: z.string().exactOptional(),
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
    validator('param', z.object({ bucket_id: z.string() })),
    validator(
      'query',
      z.object({
        _limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(9223372036854776000),
          )
          .exactOptional(),
        _sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        _token: z.string().exactOptional(),
        _since: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(9223372036854776000),
          )
          .exactOptional(),
        _to: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(9223372036854776000),
          )
          .exactOptional(),
        _before: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(9223372036854776000),
          )
          .exactOptional(),
        id: z.string().exactOptional(),
        last_modified: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(9223372036854776000),
          )
          .exactOptional(),
        _fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'if-match': z
          .string()
          .regex(/^"([0-9]+?)"$|\*/)
          .exactOptional(),
        'if-none-match': z
          .string()
          .regex(/^"([0-9]+?)"$|\*/)
          .exactOptional(),
      }),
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
                z.object({
                  data: z.array(z.record(z.string(), z.any())).default([]).exactOptional(),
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
                z.object({
                  code: z.int(),
                  details: z.any().exactOptional(),
                  errno: z.int(),
                  error: z.string(),
                  info: z.string().exactOptional(),
                  message: z.string().exactOptional(),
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
                z.object({
                  code: z.int(),
                  details: z.any().exactOptional(),
                  errno: z.int(),
                  error: z.string(),
                  info: z.string().exactOptional(),
                  message: z.string().exactOptional(),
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
                z.object({
                  code: z.int(),
                  details: z.any().exactOptional(),
                  errno: z.int(),
                  error: z.string(),
                  info: z.string().exactOptional(),
                  message: z.string().exactOptional(),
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
                z.object({
                  code: z.int(),
                  details: z.any().exactOptional(),
                  errno: z.int(),
                  error: z.string(),
                  info: z.string().exactOptional(),
                  message: z.string().exactOptional(),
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
                z.object({
                  code: z.int(),
                  details: z.any().exactOptional(),
                  errno: z.int(),
                  error: z.string(),
                  info: z.string().exactOptional(),
                  message: z.string().exactOptional(),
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
                z.object({
                  code: z.int(),
                  details: z.any().exactOptional(),
                  errno: z.int(),
                  error: z.string(),
                  info: z.string().exactOptional(),
                  message: z.string().exactOptional(),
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
    validator('param', z.object({ bucket_id: z.string(), collection_id: z.string() })),
    validator(
      'query',
      z.object({
        _limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(9223372036854776000),
          )
          .exactOptional(),
        _sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        _token: z.string().exactOptional(),
        _since: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(9223372036854776000),
          )
          .exactOptional(),
        _to: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(9223372036854776000),
          )
          .exactOptional(),
        _before: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(9223372036854776000),
          )
          .exactOptional(),
        id: z.string().exactOptional(),
        last_modified: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(9223372036854776000),
          )
          .exactOptional(),
        _fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'if-match': z
          .string()
          .regex(/^"([0-9]+?)"$|\*/)
          .exactOptional(),
        'if-none-match': z
          .string()
          .regex(/^"([0-9]+?)"$|\*/)
          .exactOptional(),
      }),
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
                z.object({
                  data: z.record(z.string(), z.any()).exactOptional(),
                  permissions: z
                    .object({
                      read: z.array(z.string()).exactOptional(),
                      write: z.array(z.string()).exactOptional(),
                    })
                    .exactOptional(),
                }),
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
                z.object({
                  code: z.int(),
                  details: z.any().exactOptional(),
                  errno: z.int(),
                  error: z.string(),
                  info: z.string().exactOptional(),
                  message: z.string().exactOptional(),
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
                z.object({
                  code: z.int(),
                  details: z.any().exactOptional(),
                  errno: z.int(),
                  error: z.string(),
                  info: z.string().exactOptional(),
                  message: z.string().exactOptional(),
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
                z.object({
                  code: z.int(),
                  details: z.any().exactOptional(),
                  errno: z.int(),
                  error: z.string(),
                  info: z.string().exactOptional(),
                  message: z.string().exactOptional(),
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
                z.object({
                  code: z.int(),
                  details: z.any().exactOptional(),
                  errno: z.int(),
                  error: z.string(),
                  info: z.string().exactOptional(),
                  message: z.string().exactOptional(),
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
                z.object({
                  code: z.int(),
                  details: z.any().exactOptional(),
                  errno: z.int(),
                  error: z.string(),
                  info: z.string().exactOptional(),
                  message: z.string().exactOptional(),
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
                z.object({
                  code: z.int(),
                  details: z.any().exactOptional(),
                  errno: z.int(),
                  error: z.string(),
                  info: z.string().exactOptional(),
                  message: z.string().exactOptional(),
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
                z.object({
                  code: z.int(),
                  details: z.any().exactOptional(),
                  errno: z.int(),
                  error: z.string(),
                  info: z.string().exactOptional(),
                  message: z.string().exactOptional(),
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
      z.object({ bucket_id: z.string(), collection_id: z.string(), id: z.string() }),
    ),
    validator(
      'query',
      z.object({
        _fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'if-match': z
          .string()
          .regex(/^"([0-9]+?)"$|\*/)
          .exactOptional(),
        'if-none-match': z
          .string()
          .regex(/^"([0-9]+?)"$|\*/)
          .exactOptional(),
      }),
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
      z.object({ bucket_id: z.string(), collection_id: z.string(), id: z.string() }),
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
      z.object({ bucket_id: z.string(), collection_id: z.string(), id: z.string() }),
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
                z.object({
                  data: z
                    .looseObject({
                      cache_expires: z.int().exactOptional(),
                      schema: z.record(z.string(), z.any()).exactOptional(),
                    })
                    .refine((val) =>
                      Object.entries(val).every(
                        ([key, value]) =>
                          ['cache_expires', 'schema'].includes(key) ||
                          z.any().safeParse(value).success,
                      ),
                    )
                    .exactOptional(),
                  permissions: z
                    .object({
                      read: z.array(z.string()).exactOptional(),
                      'record:create': z.array(z.string()).exactOptional(),
                      write: z.array(z.string()).exactOptional(),
                    })
                    .exactOptional(),
                }),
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
                z.object({
                  code: z.int(),
                  details: z.any().exactOptional(),
                  errno: z.int(),
                  error: z.string(),
                  info: z.string().exactOptional(),
                  message: z.string().exactOptional(),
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
                z.object({
                  code: z.int(),
                  details: z.any().exactOptional(),
                  errno: z.int(),
                  error: z.string(),
                  info: z.string().exactOptional(),
                  message: z.string().exactOptional(),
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
                z.object({
                  code: z.int(),
                  details: z.any().exactOptional(),
                  errno: z.int(),
                  error: z.string(),
                  info: z.string().exactOptional(),
                  message: z.string().exactOptional(),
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
                z.object({
                  code: z.int(),
                  details: z.any().exactOptional(),
                  errno: z.int(),
                  error: z.string(),
                  info: z.string().exactOptional(),
                  message: z.string().exactOptional(),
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
                z.object({
                  code: z.int(),
                  details: z.any().exactOptional(),
                  errno: z.int(),
                  error: z.string(),
                  info: z.string().exactOptional(),
                  message: z.string().exactOptional(),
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
                z.object({
                  code: z.int(),
                  details: z.any().exactOptional(),
                  errno: z.int(),
                  error: z.string(),
                  info: z.string().exactOptional(),
                  message: z.string().exactOptional(),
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
                z.object({
                  code: z.int(),
                  details: z.any().exactOptional(),
                  errno: z.int(),
                  error: z.string(),
                  info: z.string().exactOptional(),
                  message: z.string().exactOptional(),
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
    validator('param', z.object({ bucket_id: z.string(), id: z.string() })),
    validator(
      'query',
      z.object({
        _fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'if-match': z
          .string()
          .regex(/^"([0-9]+?)"$|\*/)
          .exactOptional(),
        'if-none-match': z
          .string()
          .regex(/^"([0-9]+?)"$|\*/)
          .exactOptional(),
      }),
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
                z.object({
                  data: z
                    .array(
                      z
                        .looseObject({ members: z.array(z.string()).default([]).exactOptional() })
                        .refine((val) =>
                          Object.entries(val).every(
                            ([key, value]) =>
                              ['members'].includes(key) || z.any().safeParse(value).success,
                          ),
                        ),
                    )
                    .default([])
                    .exactOptional(),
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
                z.object({
                  code: z.int(),
                  details: z.any().exactOptional(),
                  errno: z.int(),
                  error: z.string(),
                  info: z.string().exactOptional(),
                  message: z.string().exactOptional(),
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
                z.object({
                  code: z.int(),
                  details: z.any().exactOptional(),
                  errno: z.int(),
                  error: z.string(),
                  info: z.string().exactOptional(),
                  message: z.string().exactOptional(),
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
                z.object({
                  code: z.int(),
                  details: z.any().exactOptional(),
                  errno: z.int(),
                  error: z.string(),
                  info: z.string().exactOptional(),
                  message: z.string().exactOptional(),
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
                z.object({
                  code: z.int(),
                  details: z.any().exactOptional(),
                  errno: z.int(),
                  error: z.string(),
                  info: z.string().exactOptional(),
                  message: z.string().exactOptional(),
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
                z.object({
                  code: z.int(),
                  details: z.any().exactOptional(),
                  errno: z.int(),
                  error: z.string(),
                  info: z.string().exactOptional(),
                  message: z.string().exactOptional(),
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
                z.object({
                  code: z.int(),
                  details: z.any().exactOptional(),
                  errno: z.int(),
                  error: z.string(),
                  info: z.string().exactOptional(),
                  message: z.string().exactOptional(),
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
    validator('param', z.object({ bucket_id: z.string() })),
    validator(
      'query',
      z.object({
        _limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(9223372036854776000),
          )
          .exactOptional(),
        _sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        _token: z.string().exactOptional(),
        _since: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(9223372036854776000),
          )
          .exactOptional(),
        _to: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(9223372036854776000),
          )
          .exactOptional(),
        _before: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(9223372036854776000),
          )
          .exactOptional(),
        id: z.string().exactOptional(),
        last_modified: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(9223372036854776000),
          )
          .exactOptional(),
        _fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'if-match': z
          .string()
          .regex(/^"([0-9]+?)"$|\*/)
          .exactOptional(),
        'if-none-match': z
          .string()
          .regex(/^"([0-9]+?)"$|\*/)
          .exactOptional(),
      }),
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
                z.object({
                  data: z
                    .looseObject({ members: z.array(z.string()).default([]).exactOptional() })
                    .refine((val) =>
                      Object.entries(val).every(
                        ([key, value]) =>
                          ['members'].includes(key) || z.any().safeParse(value).success,
                      ),
                    )
                    .exactOptional(),
                  permissions: z
                    .object({
                      read: z.array(z.string()).exactOptional(),
                      write: z.array(z.string()).exactOptional(),
                    })
                    .exactOptional(),
                }),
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
                z.object({
                  code: z.int(),
                  details: z.any().exactOptional(),
                  errno: z.int(),
                  error: z.string(),
                  info: z.string().exactOptional(),
                  message: z.string().exactOptional(),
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
                z.object({
                  code: z.int(),
                  details: z.any().exactOptional(),
                  errno: z.int(),
                  error: z.string(),
                  info: z.string().exactOptional(),
                  message: z.string().exactOptional(),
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
                z.object({
                  code: z.int(),
                  details: z.any().exactOptional(),
                  errno: z.int(),
                  error: z.string(),
                  info: z.string().exactOptional(),
                  message: z.string().exactOptional(),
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
                z.object({
                  code: z.int(),
                  details: z.any().exactOptional(),
                  errno: z.int(),
                  error: z.string(),
                  info: z.string().exactOptional(),
                  message: z.string().exactOptional(),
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
                z.object({
                  code: z.int(),
                  details: z.any().exactOptional(),
                  errno: z.int(),
                  error: z.string(),
                  info: z.string().exactOptional(),
                  message: z.string().exactOptional(),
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
                z.object({
                  code: z.int(),
                  details: z.any().exactOptional(),
                  errno: z.int(),
                  error: z.string(),
                  info: z.string().exactOptional(),
                  message: z.string().exactOptional(),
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
                z.object({
                  code: z.int(),
                  details: z.any().exactOptional(),
                  errno: z.int(),
                  error: z.string(),
                  info: z.string().exactOptional(),
                  message: z.string().exactOptional(),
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
    validator('param', z.object({ bucket_id: z.string(), id: z.string() })),
    validator(
      'query',
      z.object({
        _fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'if-match': z
          .string()
          .regex(/^"([0-9]+?)"$|\*/)
          .exactOptional(),
        'if-none-match': z
          .string()
          .regex(/^"([0-9]+?)"$|\*/)
          .exactOptional(),
      }),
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
                z.object({
                  data: z
                    .looseObject({
                      'collection:schema': z.record(z.string(), z.any()).exactOptional(),
                      'group:schema': z.record(z.string(), z.any()).exactOptional(),
                      'record:schema': z.record(z.string(), z.any()).exactOptional(),
                    })
                    .refine((val) =>
                      Object.entries(val).every(
                        ([key, value]) =>
                          ['collection:schema', 'group:schema', 'record:schema'].includes(key) ||
                          z.any().safeParse(value).success,
                      ),
                    )
                    .exactOptional(),
                  permissions: z
                    .object({
                      'collection:create': z.array(z.string()).exactOptional(),
                      'group:create': z.array(z.string()).exactOptional(),
                      read: z.array(z.string()).exactOptional(),
                      write: z.array(z.string()).exactOptional(),
                    })
                    .exactOptional(),
                }),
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
                z.object({
                  code: z.int(),
                  details: z.any().exactOptional(),
                  errno: z.int(),
                  error: z.string(),
                  info: z.string().exactOptional(),
                  message: z.string().exactOptional(),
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
                z.object({
                  code: z.int(),
                  details: z.any().exactOptional(),
                  errno: z.int(),
                  error: z.string(),
                  info: z.string().exactOptional(),
                  message: z.string().exactOptional(),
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
                z.object({
                  code: z.int(),
                  details: z.any().exactOptional(),
                  errno: z.int(),
                  error: z.string(),
                  info: z.string().exactOptional(),
                  message: z.string().exactOptional(),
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
                z.object({
                  code: z.int(),
                  details: z.any().exactOptional(),
                  errno: z.int(),
                  error: z.string(),
                  info: z.string().exactOptional(),
                  message: z.string().exactOptional(),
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
                z.object({
                  code: z.int(),
                  details: z.any().exactOptional(),
                  errno: z.int(),
                  error: z.string(),
                  info: z.string().exactOptional(),
                  message: z.string().exactOptional(),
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
                z.object({
                  code: z.int(),
                  details: z.any().exactOptional(),
                  errno: z.int(),
                  error: z.string(),
                  info: z.string().exactOptional(),
                  message: z.string().exactOptional(),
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
                z.object({
                  code: z.int(),
                  details: z.any().exactOptional(),
                  errno: z.int(),
                  error: z.string(),
                  info: z.string().exactOptional(),
                  message: z.string().exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        _fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'if-match': z
          .string()
          .regex(/^"([0-9]+?)"$|\*/)
          .exactOptional(),
        'if-none-match': z
          .string()
          .regex(/^"([0-9]+?)"$|\*/)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
