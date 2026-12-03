import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const getHandler = defineHandler({ response: v.record(v.string(), v.any()) })

export const getApiHandler = defineHandler({ response: v.record(v.string(), v.any()) })

export const getHeartbeatHandler = defineHandler({ response: v.record(v.string(), v.any()) })

export const getLbheartbeatHandler = defineHandler({ response: v.object({}) })

export const getVersionHandler = defineHandler({ response: v.record(v.string(), v.any()) })

export const postBatchHandler = defineHandler({
  json: v.object({
    defaults: v.optional(
      v.partial(
        v.object({
          body: v.record(v.string(), v.any()),
          headers: v.record(v.string(), v.any()),
          method: v.picklist(['GET', 'HEAD', 'DELETE', 'TRACE', 'POST', 'PUT', 'PATCH']),
          path: v.pipe(v.string(), v.regex(/^\//)),
        }),
      ),
    ),
    requests: v.array(
      v.object({
        body: v.optional(v.record(v.string(), v.any())),
        headers: v.optional(v.record(v.string(), v.any())),
        method: v.optional(v.picklist(['GET', 'HEAD', 'DELETE', 'TRACE', 'POST', 'PUT', 'PATCH'])),
        path: v.pipe(v.string(), v.regex(/^\//)),
      }),
    ),
  }),
  response: v.object({
    responses: v.array(
      v.object({
        body: v.optional(v.record(v.string(), v.any())),
        headers: v.optional(v.record(v.string(), v.any())),
        path: v.string(),
        status: v.pipe(v.number(), v.integer()),
      }),
    ),
  }),
})

export const getBucketsHandler = defineHandler({
  query: v.partial(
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
  header: v.partial(
    v.object({
      'if-match': v.pipe(v.string(), v.regex(/^"([0-9]+?)"$|\*/)),
      'if-none-match': v.pipe(v.string(), v.regex(/^"([0-9]+?)"$|\*/)),
    }),
  ),
  response: v.object({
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
                ['collection:schema', 'group:schema', 'record:schema'].includes(key) ||
                v.safeParse(v.any(), value).success,
            ),
          ),
        ),
      ),
      [],
    ),
  }),
})

export const getBucketsMonitorCollectionsChangesRecordsHandler = defineHandler({
  query: v.partial(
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
  header: v.partial(
    v.object({
      'if-match': v.pipe(v.string(), v.regex(/^"([0-9]+?)"$|\*/)),
      'if-none-match': v.pipe(v.string(), v.regex(/^"([0-9]+?)"$|\*/)),
    }),
  ),
  response: v.object({
    data: v.optional(
      v.array(v.object({ bucket: v.string(), collection: v.string(), host: v.string() })),
      [],
    ),
  }),
})

export const getBucketsBidCollectionsCidChangesetHandler = defineHandler({
  param: v.object({ bid: v.string(), cid: v.string() }),
  query: v.object({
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
})

export const getBucketsBucketIdCollectionsHandler = defineHandler({
  param: v.object({ bucket_id: v.string() }),
  query: v.partial(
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
  header: v.partial(
    v.object({
      'if-match': v.pipe(v.string(), v.regex(/^"([0-9]+?)"$|\*/)),
      'if-none-match': v.pipe(v.string(), v.regex(/^"([0-9]+?)"$|\*/)),
    }),
  ),
  response: v.object({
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
                ['cache_expires', 'schema'].includes(key) || v.safeParse(v.any(), value).success,
            ),
          ),
        ),
      ),
      [],
    ),
  }),
})

export const getBucketsBucketIdCollectionsCollectionIdRecordsHandler = defineHandler({
  param: v.object({ bucket_id: v.string(), collection_id: v.string() }),
  query: v.partial(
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
  header: v.partial(
    v.object({
      'if-match': v.pipe(v.string(), v.regex(/^"([0-9]+?)"$|\*/)),
      'if-none-match': v.pipe(v.string(), v.regex(/^"([0-9]+?)"$|\*/)),
    }),
  ),
  response: v.object({ data: v.optional(v.array(v.record(v.string(), v.any())), []) }),
})

export const getBucketsBucketIdCollectionsCollectionIdRecordsIdHandler = defineHandler({
  param: v.object({ bucket_id: v.string(), collection_id: v.string(), id: v.string() }),
  query: v.partial(
    v.object({
      _fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'if-match': v.pipe(v.string(), v.regex(/^"([0-9]+?)"$|\*/)),
      'if-none-match': v.pipe(v.string(), v.regex(/^"([0-9]+?)"$|\*/)),
    }),
  ),
  response: v.partial(
    v.object({
      data: v.record(v.string(), v.any()),
      permissions: v.partial(v.object({ read: v.array(v.string()), write: v.array(v.string()) })),
    }),
  ),
})

export const postBucketsBucketIdCollectionsCollectionIdRecordsIdAttachmentHandler = defineHandler({
  param: v.object({ bucket_id: v.string(), collection_id: v.string(), id: v.string() }),
})

export const deleteBucketsBucketIdCollectionsCollectionIdRecordsIdAttachmentHandler = defineHandler(
  { param: v.object({ bucket_id: v.string(), collection_id: v.string(), id: v.string() }) },
)

export const getBucketsBucketIdCollectionsIdHandler = defineHandler({
  param: v.object({ bucket_id: v.string(), id: v.string() }),
  query: v.partial(
    v.object({
      _fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'if-match': v.pipe(v.string(), v.regex(/^"([0-9]+?)"$|\*/)),
      'if-none-match': v.pipe(v.string(), v.regex(/^"([0-9]+?)"$|\*/)),
    }),
  ),
  response: v.partial(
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
              ['cache_expires', 'schema'].includes(key) || v.safeParse(v.any(), value).success,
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
})

export const getBucketsBucketIdGroupsHandler = defineHandler({
  param: v.object({ bucket_id: v.string() }),
  query: v.partial(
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
  header: v.partial(
    v.object({
      'if-match': v.pipe(v.string(), v.regex(/^"([0-9]+?)"$|\*/)),
      'if-none-match': v.pipe(v.string(), v.regex(/^"([0-9]+?)"$|\*/)),
    }),
  ),
  response: v.object({
    data: v.optional(
      v.array(
        v.pipe(
          v.looseObject({ members: v.optional(v.array(v.string()), []) }),
          v.check((input) =>
            Object.entries(input).every(
              ([key, value]) => ['members'].includes(key) || v.safeParse(v.any(), value).success,
            ),
          ),
        ),
      ),
      [],
    ),
  }),
})

export const getBucketsBucketIdGroupsIdHandler = defineHandler({
  param: v.object({ bucket_id: v.string(), id: v.string() }),
  query: v.partial(
    v.object({
      _fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'if-match': v.pipe(v.string(), v.regex(/^"([0-9]+?)"$|\*/)),
      'if-none-match': v.pipe(v.string(), v.regex(/^"([0-9]+?)"$|\*/)),
    }),
  ),
  response: v.partial(
    v.object({
      data: v.pipe(
        v.looseObject({ members: v.optional(v.array(v.string()), []) }),
        v.check((input) =>
          Object.entries(input).every(
            ([key, value]) => ['members'].includes(key) || v.safeParse(v.any(), value).success,
          ),
        ),
      ),
      permissions: v.partial(v.object({ read: v.array(v.string()), write: v.array(v.string()) })),
    }),
  ),
})

export const getBucketsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      _fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'if-match': v.pipe(v.string(), v.regex(/^"([0-9]+?)"$|\*/)),
      'if-none-match': v.pipe(v.string(), v.regex(/^"([0-9]+?)"$|\*/)),
    }),
  ),
  response: v.partial(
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
})

export const getContributeJsonHandler = defineHandler({ response: v.record(v.string(), v.any()) })
