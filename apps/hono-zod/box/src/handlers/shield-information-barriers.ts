import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { EnterpriseBaseSchema } from '../components'

export const shieldInformationBarriersHandler = new Hono()
  .get(
    '/shield_information_barriers/:shield_information_barrier_id',
    sValidator('param', z.object({ shield_information_barrier_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/shield_information_barriers/change_status',
    sValidator(
      'json',
      z.object({
        id: z
          .string()
          .meta({
            description: 'The ID of the shield information barrier.',
            examples: ['1910967'],
          }),
        status: z
          .enum(['pending', 'disabled'])
          .meta({
            description: 'The desired status for the shield information barrier.',
            examples: ['pending'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shield_information_barriers',
    sValidator(
      'query',
      z.object({
        marker: z.string().exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/shield_information_barriers',
    sValidator(
      'json',
      z.object({
        enterprise: EnterpriseBaseSchema.meta({
          description: 'The `type` and `id` of enterprise this barrier is under.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
