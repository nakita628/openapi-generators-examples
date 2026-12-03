import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const storagePoliciesHandler = new Hono()
  .get(
    '/storage_policies',
    sValidator(
      'query',
      z.object({
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        marker: z.string().exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/storage_policies/:storage_policy_id',
    sValidator('param', z.object({ storage_policy_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
