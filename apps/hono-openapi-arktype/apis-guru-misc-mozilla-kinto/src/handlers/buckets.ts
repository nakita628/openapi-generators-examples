import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
                type({
                  'data?': type(
                    type({
                      'collection:schema?': type({ '[string]': 'unknown' }),
                      'group:schema?': type({ '[string]': 'unknown' }),
                      'record:schema?': type({ '[string]': 'unknown' }),
                    }).narrow((data) =>
                      Object.entries(data).every(
                        ([key, value]) =>
                          ['collection:schema', 'group:schema', 'record:schema'].includes(key) ||
                          type('unknown').allows(value),
                      ),
                    ),
                  ).array(),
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
                type({
                  code: 'number.integer',
                  'details?': 'unknown',
                  errno: 'number.integer',
                  error: 'string',
                  'info?': 'string',
                  'message?': 'string',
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
                type({
                  code: 'number.integer',
                  'details?': 'unknown',
                  errno: 'number.integer',
                  error: 'string',
                  'info?': 'string',
                  'message?': 'string',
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
                type({
                  code: 'number.integer',
                  'details?': 'unknown',
                  errno: 'number.integer',
                  error: 'string',
                  'info?': 'string',
                  'message?': 'string',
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
                type({
                  code: 'number.integer',
                  'details?': 'unknown',
                  errno: 'number.integer',
                  error: 'string',
                  'info?': 'string',
                  'message?': 'string',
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
                type({
                  code: 'number.integer',
                  'details?': 'unknown',
                  errno: 'number.integer',
                  error: 'string',
                  'info?': 'string',
                  'message?': 'string',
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
                type({
                  code: 'number.integer',
                  'details?': 'unknown',
                  errno: 'number.integer',
                  error: 'string',
                  'info?': 'string',
                  'message?': 'string',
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
      type({
        '_limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 9223372036854776000'),
        '_sort?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        '_token?': 'string',
        '_since?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 9223372036854776000'),
        '_to?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 9223372036854776000'),
        '_before?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 9223372036854776000'),
        'id?': 'string',
        'last_modified?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 9223372036854776000'),
        '_fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    validator(
      'header',
      type({
        'if-match?': type('string').and(/^"([0-9]+?)"$|\*/),
        'if-none-match?': type('string').and(/^"([0-9]+?)"$|\*/),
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
                type({
                  'data?': type(
                    type({ bucket: 'string', collection: 'string', host: 'string' }),
                  ).array(),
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
                type({
                  code: 'number.integer',
                  'details?': 'unknown',
                  errno: 'number.integer',
                  error: 'string',
                  'info?': 'string',
                  'message?': 'string',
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
                type({
                  code: 'number.integer',
                  'details?': 'unknown',
                  errno: 'number.integer',
                  error: 'string',
                  'info?': 'string',
                  'message?': 'string',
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
                type({
                  code: 'number.integer',
                  'details?': 'unknown',
                  errno: 'number.integer',
                  error: 'string',
                  'info?': 'string',
                  'message?': 'string',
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
                type({
                  code: 'number.integer',
                  'details?': 'unknown',
                  errno: 'number.integer',
                  error: 'string',
                  'info?': 'string',
                  'message?': 'string',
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
                type({
                  code: 'number.integer',
                  'details?': 'unknown',
                  errno: 'number.integer',
                  error: 'string',
                  'info?': 'string',
                  'message?': 'string',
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
                type({
                  code: 'number.integer',
                  'details?': 'unknown',
                  errno: 'number.integer',
                  error: 'string',
                  'info?': 'string',
                  'message?': 'string',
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
      type({
        '_limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 9223372036854776000'),
        '_sort?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        '_token?': 'string',
        '_since?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 9223372036854776000'),
        '_to?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 9223372036854776000'),
        '_before?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 9223372036854776000'),
        'id?': 'string',
        'last_modified?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 9223372036854776000'),
        '_fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    validator(
      'header',
      type({
        'if-match?': type('string').and(/^"([0-9]+?)"$|\*/),
        'if-none-match?': type('string').and(/^"([0-9]+?)"$|\*/),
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
    validator('param', type({ bid: 'string', cid: 'string' })),
    validator(
      'query',
      type({
        '_since?': type('string').and(/^"([0-9]+?)"$/),
        _expected: 'string',
        '_limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'bucket?': 'string',
        'collection?': 'string',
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
                type({
                  'data?': type(
                    type({
                      'cache_expires?': 'number.integer',
                      'schema?': type({ '[string]': 'unknown' }),
                    }).narrow((data) =>
                      Object.entries(data).every(
                        ([key, value]) =>
                          ['cache_expires', 'schema'].includes(key) ||
                          type('unknown').allows(value),
                      ),
                    ),
                  ).array(),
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
                type({
                  code: 'number.integer',
                  'details?': 'unknown',
                  errno: 'number.integer',
                  error: 'string',
                  'info?': 'string',
                  'message?': 'string',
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
                type({
                  code: 'number.integer',
                  'details?': 'unknown',
                  errno: 'number.integer',
                  error: 'string',
                  'info?': 'string',
                  'message?': 'string',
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
                type({
                  code: 'number.integer',
                  'details?': 'unknown',
                  errno: 'number.integer',
                  error: 'string',
                  'info?': 'string',
                  'message?': 'string',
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
                type({
                  code: 'number.integer',
                  'details?': 'unknown',
                  errno: 'number.integer',
                  error: 'string',
                  'info?': 'string',
                  'message?': 'string',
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
                type({
                  code: 'number.integer',
                  'details?': 'unknown',
                  errno: 'number.integer',
                  error: 'string',
                  'info?': 'string',
                  'message?': 'string',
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
                type({
                  code: 'number.integer',
                  'details?': 'unknown',
                  errno: 'number.integer',
                  error: 'string',
                  'info?': 'string',
                  'message?': 'string',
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
    validator('param', type({ bucket_id: 'string' })),
    validator(
      'query',
      type({
        '_limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 9223372036854776000'),
        '_sort?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        '_token?': 'string',
        '_since?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 9223372036854776000'),
        '_to?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 9223372036854776000'),
        '_before?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 9223372036854776000'),
        'id?': 'string',
        'last_modified?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 9223372036854776000'),
        '_fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    validator(
      'header',
      type({
        'if-match?': type('string').and(/^"([0-9]+?)"$|\*/),
        'if-none-match?': type('string').and(/^"([0-9]+?)"$|\*/),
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
              schema: resolver(type({ 'data?': type(type({ '[string]': 'unknown' })).array() })),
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
                type({
                  code: 'number.integer',
                  'details?': 'unknown',
                  errno: 'number.integer',
                  error: 'string',
                  'info?': 'string',
                  'message?': 'string',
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
                type({
                  code: 'number.integer',
                  'details?': 'unknown',
                  errno: 'number.integer',
                  error: 'string',
                  'info?': 'string',
                  'message?': 'string',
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
                type({
                  code: 'number.integer',
                  'details?': 'unknown',
                  errno: 'number.integer',
                  error: 'string',
                  'info?': 'string',
                  'message?': 'string',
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
                type({
                  code: 'number.integer',
                  'details?': 'unknown',
                  errno: 'number.integer',
                  error: 'string',
                  'info?': 'string',
                  'message?': 'string',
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
                type({
                  code: 'number.integer',
                  'details?': 'unknown',
                  errno: 'number.integer',
                  error: 'string',
                  'info?': 'string',
                  'message?': 'string',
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
                type({
                  code: 'number.integer',
                  'details?': 'unknown',
                  errno: 'number.integer',
                  error: 'string',
                  'info?': 'string',
                  'message?': 'string',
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
    validator('param', type({ bucket_id: 'string', collection_id: 'string' })),
    validator(
      'query',
      type({
        '_limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 9223372036854776000'),
        '_sort?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        '_token?': 'string',
        '_since?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 9223372036854776000'),
        '_to?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 9223372036854776000'),
        '_before?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 9223372036854776000'),
        'id?': 'string',
        'last_modified?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 9223372036854776000'),
        '_fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    validator(
      'header',
      type({
        'if-match?': type('string').and(/^"([0-9]+?)"$|\*/),
        'if-none-match?': type('string').and(/^"([0-9]+?)"$|\*/),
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
                type({
                  'data?': type({ '[string]': 'unknown' }),
                  'permissions?': type({ 'read?': 'string[]', 'write?': 'string[]' }),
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
                type({
                  code: 'number.integer',
                  'details?': 'unknown',
                  errno: 'number.integer',
                  error: 'string',
                  'info?': 'string',
                  'message?': 'string',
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
                type({
                  code: 'number.integer',
                  'details?': 'unknown',
                  errno: 'number.integer',
                  error: 'string',
                  'info?': 'string',
                  'message?': 'string',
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
                type({
                  code: 'number.integer',
                  'details?': 'unknown',
                  errno: 'number.integer',
                  error: 'string',
                  'info?': 'string',
                  'message?': 'string',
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
                type({
                  code: 'number.integer',
                  'details?': 'unknown',
                  errno: 'number.integer',
                  error: 'string',
                  'info?': 'string',
                  'message?': 'string',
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
                type({
                  code: 'number.integer',
                  'details?': 'unknown',
                  errno: 'number.integer',
                  error: 'string',
                  'info?': 'string',
                  'message?': 'string',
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
                type({
                  code: 'number.integer',
                  'details?': 'unknown',
                  errno: 'number.integer',
                  error: 'string',
                  'info?': 'string',
                  'message?': 'string',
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
                type({
                  code: 'number.integer',
                  'details?': 'unknown',
                  errno: 'number.integer',
                  error: 'string',
                  'info?': 'string',
                  'message?': 'string',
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
    validator('param', type({ bucket_id: 'string', collection_id: 'string', id: 'string' })),
    validator(
      'query',
      type({
        '_fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    validator(
      'header',
      type({
        'if-match?': type('string').and(/^"([0-9]+?)"$|\*/),
        'if-none-match?': type('string').and(/^"([0-9]+?)"$|\*/),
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
    validator('param', type({ bucket_id: 'string', collection_id: 'string', id: 'string' })),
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
    validator('param', type({ bucket_id: 'string', collection_id: 'string', id: 'string' })),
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
                type({
                  'data?': type({
                    'cache_expires?': 'number.integer',
                    'schema?': type({ '[string]': 'unknown' }),
                  }).narrow((data) =>
                    Object.entries(data).every(
                      ([key, value]) =>
                        ['cache_expires', 'schema'].includes(key) || type('unknown').allows(value),
                    ),
                  ),
                  'permissions?': type({
                    'read?': 'string[]',
                    'record:create?': 'string[]',
                    'write?': 'string[]',
                  }),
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
                type({
                  code: 'number.integer',
                  'details?': 'unknown',
                  errno: 'number.integer',
                  error: 'string',
                  'info?': 'string',
                  'message?': 'string',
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
                type({
                  code: 'number.integer',
                  'details?': 'unknown',
                  errno: 'number.integer',
                  error: 'string',
                  'info?': 'string',
                  'message?': 'string',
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
                type({
                  code: 'number.integer',
                  'details?': 'unknown',
                  errno: 'number.integer',
                  error: 'string',
                  'info?': 'string',
                  'message?': 'string',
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
                type({
                  code: 'number.integer',
                  'details?': 'unknown',
                  errno: 'number.integer',
                  error: 'string',
                  'info?': 'string',
                  'message?': 'string',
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
                type({
                  code: 'number.integer',
                  'details?': 'unknown',
                  errno: 'number.integer',
                  error: 'string',
                  'info?': 'string',
                  'message?': 'string',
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
                type({
                  code: 'number.integer',
                  'details?': 'unknown',
                  errno: 'number.integer',
                  error: 'string',
                  'info?': 'string',
                  'message?': 'string',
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
                type({
                  code: 'number.integer',
                  'details?': 'unknown',
                  errno: 'number.integer',
                  error: 'string',
                  'info?': 'string',
                  'message?': 'string',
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
    validator('param', type({ bucket_id: 'string', id: 'string' })),
    validator(
      'query',
      type({
        '_fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    validator(
      'header',
      type({
        'if-match?': type('string').and(/^"([0-9]+?)"$|\*/),
        'if-none-match?': type('string').and(/^"([0-9]+?)"$|\*/),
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
                type({
                  'data?': type(
                    type({ 'members?': 'string[]' }).narrow((data) =>
                      Object.entries(data).every(
                        ([key, value]) =>
                          ['members'].includes(key) || type('unknown').allows(value),
                      ),
                    ),
                  ).array(),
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
                type({
                  code: 'number.integer',
                  'details?': 'unknown',
                  errno: 'number.integer',
                  error: 'string',
                  'info?': 'string',
                  'message?': 'string',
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
                type({
                  code: 'number.integer',
                  'details?': 'unknown',
                  errno: 'number.integer',
                  error: 'string',
                  'info?': 'string',
                  'message?': 'string',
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
                type({
                  code: 'number.integer',
                  'details?': 'unknown',
                  errno: 'number.integer',
                  error: 'string',
                  'info?': 'string',
                  'message?': 'string',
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
                type({
                  code: 'number.integer',
                  'details?': 'unknown',
                  errno: 'number.integer',
                  error: 'string',
                  'info?': 'string',
                  'message?': 'string',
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
                type({
                  code: 'number.integer',
                  'details?': 'unknown',
                  errno: 'number.integer',
                  error: 'string',
                  'info?': 'string',
                  'message?': 'string',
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
                type({
                  code: 'number.integer',
                  'details?': 'unknown',
                  errno: 'number.integer',
                  error: 'string',
                  'info?': 'string',
                  'message?': 'string',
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
    validator('param', type({ bucket_id: 'string' })),
    validator(
      'query',
      type({
        '_limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 9223372036854776000'),
        '_sort?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        '_token?': 'string',
        '_since?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 9223372036854776000'),
        '_to?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 9223372036854776000'),
        '_before?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 9223372036854776000'),
        'id?': 'string',
        'last_modified?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 9223372036854776000'),
        '_fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    validator(
      'header',
      type({
        'if-match?': type('string').and(/^"([0-9]+?)"$|\*/),
        'if-none-match?': type('string').and(/^"([0-9]+?)"$|\*/),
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
                type({
                  'data?': type({ 'members?': 'string[]' }).narrow((data) =>
                    Object.entries(data).every(
                      ([key, value]) => ['members'].includes(key) || type('unknown').allows(value),
                    ),
                  ),
                  'permissions?': type({ 'read?': 'string[]', 'write?': 'string[]' }),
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
                type({
                  code: 'number.integer',
                  'details?': 'unknown',
                  errno: 'number.integer',
                  error: 'string',
                  'info?': 'string',
                  'message?': 'string',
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
                type({
                  code: 'number.integer',
                  'details?': 'unknown',
                  errno: 'number.integer',
                  error: 'string',
                  'info?': 'string',
                  'message?': 'string',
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
                type({
                  code: 'number.integer',
                  'details?': 'unknown',
                  errno: 'number.integer',
                  error: 'string',
                  'info?': 'string',
                  'message?': 'string',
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
                type({
                  code: 'number.integer',
                  'details?': 'unknown',
                  errno: 'number.integer',
                  error: 'string',
                  'info?': 'string',
                  'message?': 'string',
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
                type({
                  code: 'number.integer',
                  'details?': 'unknown',
                  errno: 'number.integer',
                  error: 'string',
                  'info?': 'string',
                  'message?': 'string',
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
                type({
                  code: 'number.integer',
                  'details?': 'unknown',
                  errno: 'number.integer',
                  error: 'string',
                  'info?': 'string',
                  'message?': 'string',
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
                type({
                  code: 'number.integer',
                  'details?': 'unknown',
                  errno: 'number.integer',
                  error: 'string',
                  'info?': 'string',
                  'message?': 'string',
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
    validator('param', type({ bucket_id: 'string', id: 'string' })),
    validator(
      'query',
      type({
        '_fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    validator(
      'header',
      type({
        'if-match?': type('string').and(/^"([0-9]+?)"$|\*/),
        'if-none-match?': type('string').and(/^"([0-9]+?)"$|\*/),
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
                type({
                  'data?': type({
                    'collection:schema?': type({ '[string]': 'unknown' }),
                    'group:schema?': type({ '[string]': 'unknown' }),
                    'record:schema?': type({ '[string]': 'unknown' }),
                  }).narrow((data) =>
                    Object.entries(data).every(
                      ([key, value]) =>
                        ['collection:schema', 'group:schema', 'record:schema'].includes(key) ||
                        type('unknown').allows(value),
                    ),
                  ),
                  'permissions?': type({
                    'collection:create?': 'string[]',
                    'group:create?': 'string[]',
                    'read?': 'string[]',
                    'write?': 'string[]',
                  }),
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
                type({
                  code: 'number.integer',
                  'details?': 'unknown',
                  errno: 'number.integer',
                  error: 'string',
                  'info?': 'string',
                  'message?': 'string',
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
                type({
                  code: 'number.integer',
                  'details?': 'unknown',
                  errno: 'number.integer',
                  error: 'string',
                  'info?': 'string',
                  'message?': 'string',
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
                type({
                  code: 'number.integer',
                  'details?': 'unknown',
                  errno: 'number.integer',
                  error: 'string',
                  'info?': 'string',
                  'message?': 'string',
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
                type({
                  code: 'number.integer',
                  'details?': 'unknown',
                  errno: 'number.integer',
                  error: 'string',
                  'info?': 'string',
                  'message?': 'string',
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
                type({
                  code: 'number.integer',
                  'details?': 'unknown',
                  errno: 'number.integer',
                  error: 'string',
                  'info?': 'string',
                  'message?': 'string',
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
                type({
                  code: 'number.integer',
                  'details?': 'unknown',
                  errno: 'number.integer',
                  error: 'string',
                  'info?': 'string',
                  'message?': 'string',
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
                type({
                  code: 'number.integer',
                  'details?': 'unknown',
                  errno: 'number.integer',
                  error: 'string',
                  'info?': 'string',
                  'message?': 'string',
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
    validator('param', type({ id: 'string' })),
    validator(
      'query',
      type({
        '_fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    validator(
      'header',
      type({
        'if-match?': type('string').and(/^"([0-9]+?)"$|\*/),
        'if-none-match?': type('string').and(/^"([0-9]+?)"$|\*/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
