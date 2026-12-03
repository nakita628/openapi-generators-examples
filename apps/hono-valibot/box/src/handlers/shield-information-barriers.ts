import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { EnterpriseBaseSchema } from '../components'

export const shieldInformationBarriersHandler = new Hono()
  .get(
    '/shield_information_barriers/:shield_information_barrier_id',
    sValidator('param', v.object({ shield_information_barrier_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/shield_information_barriers/change_status',
    sValidator(
      'json',
      v.object({
        id: v.pipe(
          v.string(),
          v.description('The ID of the shield information barrier.'),
          v.metadata({ examples: ['1910967'] }),
        ),
        status: v.pipe(
          v.picklist(['pending', 'disabled']),
          v.description('The desired status for the shield information barrier.'),
          v.metadata({ examples: ['pending'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shield_information_barriers',
    sValidator(
      'query',
      v.partial(
        v.object({
          marker: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/shield_information_barriers',
    sValidator(
      'json',
      v.object({
        enterprise: v.pipe(
          EnterpriseBaseSchema,
          v.description('The `type` and `id` of enterprise this barrier is under.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
