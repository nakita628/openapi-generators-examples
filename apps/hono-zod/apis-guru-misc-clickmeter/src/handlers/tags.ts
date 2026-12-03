import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  ApiCoreDtoTagsTagSchema,
  ApiCoreRequestsGenericTextPatchSchema,
  ApiCoreRequestsPatchBodySchema,
} from '../components'

export const tagsHandler = new Hono()
  .get(
    '/tags',
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(20)
          .exactOptional(),
        name: z.string().exactOptional(),
        datapoints: z.string().exactOptional(),
        groups: z.string().exactOptional(),
        type: z.enum(['tp', 'tl', 'dp', 'gr']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tags',
    sValidator('json', ApiCoreDtoTagsTagSchema),
    sValidator(
      'form',
      z.object({
        datapoints: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.coerce.bigint().pipe(z.int64())),
          )
          .exactOptional(),
        groups: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.coerce.bigint().pipe(z.int64())),
          )
          .exactOptional(),
        id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        name: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tags/count',
    sValidator(
      'query',
      z.object({
        name: z.string().exactOptional(),
        datapoints: z.string().exactOptional(),
        groups: z.string().exactOptional(),
        type: z.enum(['tp', 'tl', 'dp', 'gr']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tags/:tagId',
    sValidator('param', z.object({ tagId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tags/:tagId',
    sValidator('param', z.object({ tagId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tags/:tagId/datapoints',
    sValidator('param', z.object({ tagId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(20)
          .exactOptional(),
        type: z.enum(['tp', 'tl']).exactOptional(),
        status: z.enum(['deleted', 'active', 'paused', 'spam']).exactOptional(),
        textSearch: z.string().exactOptional(),
        createdAfter: z.string().exactOptional(),
        createdBefore: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tags/:tagId/datapoints',
    sValidator('param', z.object({ tagId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tags/:tagId/datapoints/count',
    sValidator('param', z.object({ tagId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'query',
      z.object({
        type: z.enum(['tp', 'tl']).exactOptional(),
        status: z.enum(['deleted', 'active', 'paused', 'spam']).exactOptional(),
        textSearch: z.string().exactOptional(),
        createdAfter: z.string().exactOptional(),
        createdBefore: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tags/:tagId/datapoints/patch',
    sValidator('param', z.object({ tagId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', ApiCoreRequestsPatchBodySchema),
    sValidator(
      'form',
      z.object({
        Action: z.string().exactOptional(),
        Id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tags/:tagId/groups',
    sValidator('param', z.object({ tagId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(20)
          .exactOptional(),
        status: z.enum(['deleted', 'active']).exactOptional(),
        textSearch: z.string().exactOptional(),
        createdAfter: z.string().exactOptional(),
        createdBefore: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tags/:tagId/groups',
    sValidator('param', z.object({ tagId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tags/:tagId/groups/count',
    sValidator('param', z.object({ tagId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'query',
      z.object({
        status: z.enum(['deleted', 'active']).exactOptional(),
        textSearch: z.string().exactOptional(),
        createdAfter: z.string().exactOptional(),
        createdBefore: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tags/:tagId/groups/patch',
    sValidator('param', z.object({ tagId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', ApiCoreRequestsPatchBodySchema),
    sValidator(
      'form',
      z.object({
        Action: z.string().exactOptional(),
        Id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tags/:tagId/name',
    sValidator('param', z.object({ tagId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', ApiCoreRequestsGenericTextPatchSchema),
    sValidator('form', ApiCoreRequestsGenericTextPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
