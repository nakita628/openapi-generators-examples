import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ApiCoreDtoRetargetingRetargetingScriptSchema } from '../components'

export const retargetingHandler = new Hono()
  .get(
    '/retargeting',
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/retargeting',
    sValidator('json', ApiCoreDtoRetargetingRetargetingScriptSchema),
    sValidator(
      'form',
      z.object({
        id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        name: z.string().exactOptional(),
        script: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/retargeting/count', (c) => { throw new Error('Not implemented') })
  .get(
    '/retargeting/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/retargeting/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', ApiCoreDtoRetargetingRetargetingScriptSchema),
    sValidator(
      'form',
      z.object({
        id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        name: z.string().exactOptional(),
        script: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/retargeting/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/retargeting/:id/datapoints',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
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
        status: z.enum(['deleted', 'active', 'paused', 'spam']).exactOptional(),
        tags: z.string().exactOptional(),
        textSearch: z.string().exactOptional(),
        onlyFavorites: z.stringbool().exactOptional(),
        sortBy: z.string().exactOptional(),
        sortDirection: z.enum(['asc', 'desc']).exactOptional(),
        createdAfter: z.string().exactOptional(),
        createdBefore: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/retargeting/:id/datapoints/count',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'query',
      z.object({
        status: z.enum(['deleted', 'active', 'paused', 'spam']).exactOptional(),
        tags: z.string().exactOptional(),
        textSearch: z.string().exactOptional(),
        onlyFavorites: z.stringbool().exactOptional(),
        createdAfter: z.string().exactOptional(),
        createdBefore: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
