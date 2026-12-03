import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { RegionSchema, RedisPOSTInputSchema, RedisPATCHInputSchema } from '../components'

export const redisHandler = new Hono()
  .get(
    '/redis',
    sValidator(
      'query',
      z.object({
        name: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        region: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(RegionSchema),
          )
          .exactOptional(),
        createdBefore: z.iso.datetime({ offset: true }).exactOptional(),
        createdAfter: z.iso.datetime({ offset: true }).exactOptional(),
        updatedBefore: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAfter: z.iso.datetime({ offset: true }).exactOptional(),
        ownerId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        environmentId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/redis', sValidator('json', RedisPOSTInputSchema), (c) => { throw new Error('Not implemented') })
  .get('/redis/:redisId', sValidator('param', z.object({ redisId: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/redis/:redisId', sValidator('param', z.object({ redisId: z.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/redis/:redisId',
    sValidator('param', z.object({ redisId: z.string() })),
    sValidator('json', RedisPATCHInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/redis/:redisId/connection-info',
    sValidator('param', z.object({ redisId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/redis/:redisId/suspend',
    sValidator('param', z.object({ redisId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/redis/:redisId/resume', sValidator('param', z.object({ redisId: z.string() })), (c) => { throw new Error('Not implemented') })
