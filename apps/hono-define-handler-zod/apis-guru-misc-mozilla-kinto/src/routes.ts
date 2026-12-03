import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const getHandler = defineHandler({ response: z.record(z.string(), z.any()) })

export const getApiHandler = defineHandler({ response: z.record(z.string(), z.any()) })

export const getHeartbeatHandler = defineHandler({ response: z.record(z.string(), z.any()) })

export const getLbheartbeatHandler = defineHandler({ response: z.object({}) })

export const getVersionHandler = defineHandler({ response: z.record(z.string(), z.any()) })

export const postBatchHandler = defineHandler({
  json: z.object({
    defaults: z
      .object({
        body: z.record(z.string(), z.any()).exactOptional(),
        headers: z.record(z.string(), z.any()).exactOptional(),
        method: z.enum(['GET', 'HEAD', 'DELETE', 'TRACE', 'POST', 'PUT', 'PATCH']).exactOptional(),
        path: z.string().regex(/^\//).exactOptional(),
      })
      .exactOptional(),
    requests: z.array(
      z.object({
        body: z.record(z.string(), z.any()).exactOptional(),
        headers: z.record(z.string(), z.any()).exactOptional(),
        method: z.enum(['GET', 'HEAD', 'DELETE', 'TRACE', 'POST', 'PUT', 'PATCH']).exactOptional(),
        path: z.string().regex(/^\//),
      }),
    ),
  }),
  response: z.object({
    responses: z.array(
      z.object({
        body: z.record(z.string(), z.any()).exactOptional(),
        headers: z.record(z.string(), z.any()).exactOptional(),
        path: z.string(),
        status: z.int(),
      }),
    ),
  }),
})

export const getBucketsHandler = defineHandler({
  query: z.object({
    _limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(9223372036854776000),
      )
      .exactOptional(),
    _to: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(9223372036854776000),
      )
      .exactOptional(),
    _before: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(9223372036854776000),
      )
      .exactOptional(),
    id: z.string().exactOptional(),
    last_modified: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  header: z.object({
    'if-match': z
      .string()
      .regex(/^"([0-9]+?)"$|\*/)
      .exactOptional(),
    'if-none-match': z
      .string()
      .regex(/^"([0-9]+?)"$|\*/)
      .exactOptional(),
  }),
  response: z.object({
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
                ['collection:schema', 'group:schema', 'record:schema'].includes(key) ||
                z.any().safeParse(value).success,
            ),
          ),
      )
      .default([])
      .exactOptional(),
  }),
})

export const getBucketsMonitorCollectionsChangesRecordsHandler = defineHandler({
  query: z.object({
    _limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(9223372036854776000),
      )
      .exactOptional(),
    _to: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(9223372036854776000),
      )
      .exactOptional(),
    _before: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(9223372036854776000),
      )
      .exactOptional(),
    id: z.string().exactOptional(),
    last_modified: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  header: z.object({
    'if-match': z
      .string()
      .regex(/^"([0-9]+?)"$|\*/)
      .exactOptional(),
    'if-none-match': z
      .string()
      .regex(/^"([0-9]+?)"$|\*/)
      .exactOptional(),
  }),
  response: z.object({
    data: z
      .array(z.object({ bucket: z.string(), collection: z.string(), host: z.string() }))
      .default([])
      .exactOptional(),
  }),
})

export const getBucketsBidCollectionsCidChangesetHandler = defineHandler({
  param: z.object({ bid: z.string(), cid: z.string() }),
  query: z.object({
    _since: z
      .string()
      .regex(/^"([0-9]+?)"$/)
      .exactOptional(),
    _expected: z.string(),
    _limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    bucket: z.string().exactOptional(),
    collection: z.string().exactOptional(),
  }),
})

export const getBucketsBucketIdCollectionsHandler = defineHandler({
  param: z.object({ bucket_id: z.string() }),
  query: z.object({
    _limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(9223372036854776000),
      )
      .exactOptional(),
    _to: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(9223372036854776000),
      )
      .exactOptional(),
    _before: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(9223372036854776000),
      )
      .exactOptional(),
    id: z.string().exactOptional(),
    last_modified: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  header: z.object({
    'if-match': z
      .string()
      .regex(/^"([0-9]+?)"$|\*/)
      .exactOptional(),
    'if-none-match': z
      .string()
      .regex(/^"([0-9]+?)"$|\*/)
      .exactOptional(),
  }),
  response: z.object({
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
                ['cache_expires', 'schema'].includes(key) || z.any().safeParse(value).success,
            ),
          ),
      )
      .default([])
      .exactOptional(),
  }),
})

export const getBucketsBucketIdCollectionsCollectionIdRecordsHandler = defineHandler({
  param: z.object({ bucket_id: z.string(), collection_id: z.string() }),
  query: z.object({
    _limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(9223372036854776000),
      )
      .exactOptional(),
    _to: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(9223372036854776000),
      )
      .exactOptional(),
    _before: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(9223372036854776000),
      )
      .exactOptional(),
    id: z.string().exactOptional(),
    last_modified: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  header: z.object({
    'if-match': z
      .string()
      .regex(/^"([0-9]+?)"$|\*/)
      .exactOptional(),
    'if-none-match': z
      .string()
      .regex(/^"([0-9]+?)"$|\*/)
      .exactOptional(),
  }),
  response: z.object({ data: z.array(z.record(z.string(), z.any())).default([]).exactOptional() }),
})

export const getBucketsBucketIdCollectionsCollectionIdRecordsIdHandler = defineHandler({
  param: z.object({ bucket_id: z.string(), collection_id: z.string(), id: z.string() }),
  query: z.object({
    _fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  header: z.object({
    'if-match': z
      .string()
      .regex(/^"([0-9]+?)"$|\*/)
      .exactOptional(),
    'if-none-match': z
      .string()
      .regex(/^"([0-9]+?)"$|\*/)
      .exactOptional(),
  }),
  response: z.object({
    data: z.record(z.string(), z.any()).exactOptional(),
    permissions: z
      .object({
        read: z.array(z.string()).exactOptional(),
        write: z.array(z.string()).exactOptional(),
      })
      .exactOptional(),
  }),
})

export const postBucketsBucketIdCollectionsCollectionIdRecordsIdAttachmentHandler = defineHandler({
  param: z.object({ bucket_id: z.string(), collection_id: z.string(), id: z.string() }),
})

export const deleteBucketsBucketIdCollectionsCollectionIdRecordsIdAttachmentHandler = defineHandler(
  { param: z.object({ bucket_id: z.string(), collection_id: z.string(), id: z.string() }) },
)

export const getBucketsBucketIdCollectionsIdHandler = defineHandler({
  param: z.object({ bucket_id: z.string(), id: z.string() }),
  query: z.object({
    _fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  header: z.object({
    'if-match': z
      .string()
      .regex(/^"([0-9]+?)"$|\*/)
      .exactOptional(),
    'if-none-match': z
      .string()
      .regex(/^"([0-9]+?)"$|\*/)
      .exactOptional(),
  }),
  response: z.object({
    data: z
      .looseObject({
        cache_expires: z.int().exactOptional(),
        schema: z.record(z.string(), z.any()).exactOptional(),
      })
      .refine((val) =>
        Object.entries(val).every(
          ([key, value]) =>
            ['cache_expires', 'schema'].includes(key) || z.any().safeParse(value).success,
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
})

export const getBucketsBucketIdGroupsHandler = defineHandler({
  param: z.object({ bucket_id: z.string() }),
  query: z.object({
    _limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(9223372036854776000),
      )
      .exactOptional(),
    _to: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(9223372036854776000),
      )
      .exactOptional(),
    _before: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(9223372036854776000),
      )
      .exactOptional(),
    id: z.string().exactOptional(),
    last_modified: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  header: z.object({
    'if-match': z
      .string()
      .regex(/^"([0-9]+?)"$|\*/)
      .exactOptional(),
    'if-none-match': z
      .string()
      .regex(/^"([0-9]+?)"$|\*/)
      .exactOptional(),
  }),
  response: z.object({
    data: z
      .array(
        z
          .looseObject({ members: z.array(z.string()).default([]).exactOptional() })
          .refine((val) =>
            Object.entries(val).every(
              ([key, value]) => ['members'].includes(key) || z.any().safeParse(value).success,
            ),
          ),
      )
      .default([])
      .exactOptional(),
  }),
})

export const getBucketsBucketIdGroupsIdHandler = defineHandler({
  param: z.object({ bucket_id: z.string(), id: z.string() }),
  query: z.object({
    _fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  header: z.object({
    'if-match': z
      .string()
      .regex(/^"([0-9]+?)"$|\*/)
      .exactOptional(),
    'if-none-match': z
      .string()
      .regex(/^"([0-9]+?)"$|\*/)
      .exactOptional(),
  }),
  response: z.object({
    data: z
      .looseObject({ members: z.array(z.string()).default([]).exactOptional() })
      .refine((val) =>
        Object.entries(val).every(
          ([key, value]) => ['members'].includes(key) || z.any().safeParse(value).success,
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
})

export const getBucketsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    _fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  header: z.object({
    'if-match': z
      .string()
      .regex(/^"([0-9]+?)"$|\*/)
      .exactOptional(),
    'if-none-match': z
      .string()
      .regex(/^"([0-9]+?)"$|\*/)
      .exactOptional(),
  }),
  response: z.object({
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
})

export const getContributeJsonHandler = defineHandler({ response: z.record(z.string(), z.any()) })
