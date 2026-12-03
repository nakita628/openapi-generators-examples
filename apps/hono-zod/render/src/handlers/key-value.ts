import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { RegionSchema, KeyValuePOSTInputSchema, KeyValuePATCHInputSchema } from '../components'

export const keyValueHandler = new Hono()
  .get(
    '/key-value',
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
  .post('/key-value', sValidator('json', KeyValuePOSTInputSchema), (c) => { throw new Error('Not implemented') })
  .get('/key-value/:redisId', sValidator('param', z.object({ redisId: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/key-value/:redisId', sValidator('param', z.object({ redisId: z.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/key-value/:redisId',
    sValidator('param', z.object({ redisId: z.string() })),
    sValidator('json', KeyValuePATCHInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/key-value/:redisId/connection-info',
    sValidator('param', z.object({ redisId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/key-value/:redisId/suspend',
    sValidator('param', z.object({ redisId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/key-value/:redisId/resume',
    sValidator('param', z.object({ redisId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
