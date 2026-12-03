import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const getHandler = defineHandler({
  response: { '~standard': type({ '[string]': 'unknown' })['~standard'] },
})

export const getApiHandler = defineHandler({
  response: { '~standard': type({ '[string]': 'unknown' })['~standard'] },
})

export const getHeartbeatHandler = defineHandler({
  response: { '~standard': type({ '[string]': 'unknown' })['~standard'] },
})

export const getLbheartbeatHandler = defineHandler({
  response: { '~standard': type({})['~standard'] },
})

export const getVersionHandler = defineHandler({
  response: { '~standard': type({ '[string]': 'unknown' })['~standard'] },
})

export const postBatchHandler = defineHandler({
  json: {
    '~standard': type({
      'defaults?': type({
        'body?': type({ '[string]': 'unknown' }),
        'headers?': type({ '[string]': 'unknown' }),
        'method?': "'GET' | 'HEAD' | 'DELETE' | 'TRACE' | 'POST' | 'PUT' | 'PATCH'",
        'path?': type('string').and(/^\//),
      }),
      requests: type(
        type({
          'body?': type({ '[string]': 'unknown' }),
          'headers?': type({ '[string]': 'unknown' }),
          'method?': "'GET' | 'HEAD' | 'DELETE' | 'TRACE' | 'POST' | 'PUT' | 'PATCH'",
          path: type('string').and(/^\//),
        }),
      ).array(),
    })['~standard'],
  },
  response: {
    '~standard': type({
      responses: type(
        type({
          'body?': type({ '[string]': 'unknown' }),
          'headers?': type({ '[string]': 'unknown' }),
          path: 'string',
          status: 'number.integer',
        }),
      ).array(),
    })['~standard'],
  },
})

export const getBucketsHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  header: {
    '~standard': type({
      'if-match?': type('string').and(/^"([0-9]+?)"$|\*/),
      'if-none-match?': type('string').and(/^"([0-9]+?)"$|\*/),
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const getBucketsMonitorCollectionsChangesRecordsHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  header: {
    '~standard': type({
      'if-match?': type('string').and(/^"([0-9]+?)"$|\*/),
      'if-none-match?': type('string').and(/^"([0-9]+?)"$|\*/),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(type({ bucket: 'string', collection: 'string', host: 'string' })).array(),
    })['~standard'],
  },
})

export const getBucketsBidCollectionsCidChangesetHandler = defineHandler({
  param: { '~standard': type({ bid: 'string', cid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '_since?': type('string').and(/^"([0-9]+?)"$/),
      _expected: 'string',
      '_limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'bucket?': 'string',
      'collection?': 'string',
    })['~standard'],
  },
})

export const getBucketsBucketIdCollectionsHandler = defineHandler({
  param: { '~standard': type({ bucket_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  header: {
    '~standard': type({
      'if-match?': type('string').and(/^"([0-9]+?)"$|\*/),
      'if-none-match?': type('string').and(/^"([0-9]+?)"$|\*/),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(
        type({
          'cache_expires?': 'number.integer',
          'schema?': type({ '[string]': 'unknown' }),
        }).narrow((data) =>
          Object.entries(data).every(
            ([key, value]) =>
              ['cache_expires', 'schema'].includes(key) || type('unknown').allows(value),
          ),
        ),
      ).array(),
    })['~standard'],
  },
})

export const getBucketsBucketIdCollectionsCollectionIdRecordsHandler = defineHandler({
  param: { '~standard': type({ bucket_id: 'string', collection_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  header: {
    '~standard': type({
      'if-match?': type('string').and(/^"([0-9]+?)"$|\*/),
      'if-none-match?': type('string').and(/^"([0-9]+?)"$|\*/),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type(type({ '[string]': 'unknown' })).array() })['~standard'],
  },
})

export const getBucketsBucketIdCollectionsCollectionIdRecordsIdHandler = defineHandler({
  param: {
    '~standard': type({ bucket_id: 'string', collection_id: 'string', id: 'string' })['~standard'],
  },
  query: {
    '~standard': type({
      '_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'if-match?': type('string').and(/^"([0-9]+?)"$|\*/),
      'if-none-match?': type('string').and(/^"([0-9]+?)"$|\*/),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type({ '[string]': 'unknown' }),
      'permissions?': type({ 'read?': 'string[]', 'write?': 'string[]' }),
    })['~standard'],
  },
})

export const postBucketsBucketIdCollectionsCollectionIdRecordsIdAttachmentHandler = defineHandler({
  param: {
    '~standard': type({ bucket_id: 'string', collection_id: 'string', id: 'string' })['~standard'],
  },
})

export const deleteBucketsBucketIdCollectionsCollectionIdRecordsIdAttachmentHandler = defineHandler(
  {
    param: {
      '~standard': type({ bucket_id: 'string', collection_id: 'string', id: 'string' })[
        '~standard'
      ],
    },
  },
)

export const getBucketsBucketIdCollectionsIdHandler = defineHandler({
  param: { '~standard': type({ bucket_id: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'if-match?': type('string').and(/^"([0-9]+?)"$|\*/),
      'if-none-match?': type('string').and(/^"([0-9]+?)"$|\*/),
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const getBucketsBucketIdGroupsHandler = defineHandler({
  param: { '~standard': type({ bucket_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  header: {
    '~standard': type({
      'if-match?': type('string').and(/^"([0-9]+?)"$|\*/),
      'if-none-match?': type('string').and(/^"([0-9]+?)"$|\*/),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(
        type({ 'members?': 'string[]' }).narrow((data) =>
          Object.entries(data).every(
            ([key, value]) => ['members'].includes(key) || type('unknown').allows(value),
          ),
        ),
      ).array(),
    })['~standard'],
  },
})

export const getBucketsBucketIdGroupsIdHandler = defineHandler({
  param: { '~standard': type({ bucket_id: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'if-match?': type('string').and(/^"([0-9]+?)"$|\*/),
      'if-none-match?': type('string').and(/^"([0-9]+?)"$|\*/),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type({ 'members?': 'string[]' }).narrow((data) =>
        Object.entries(data).every(
          ([key, value]) => ['members'].includes(key) || type('unknown').allows(value),
        ),
      ),
      'permissions?': type({ 'read?': 'string[]', 'write?': 'string[]' }),
    })['~standard'],
  },
})

export const getBucketsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'if-match?': type('string').and(/^"([0-9]+?)"$|\*/),
      'if-none-match?': type('string').and(/^"([0-9]+?)"$|\*/),
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const getContributeJsonHandler = defineHandler({
  response: { '~standard': type({ '[string]': 'unknown' })['~standard'] },
})
