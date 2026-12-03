import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const collaborationWhitelistExemptTargetsHandler = new Hono()
  .get(
    '/collaboration_whitelist_exempt_targets',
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
    '/collaboration_whitelist_exempt_targets',
    sValidator(
      'json',
      z.object({
        user: z
          .object({
            id: z
              .string()
              .meta({ description: 'The ID of the user to exempt.', examples: ['23522323'] }),
          })
          .meta({ description: 'The user to exempt.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collaboration_whitelist_exempt_targets/:collaboration_whitelist_exempt_target_id',
    sValidator('param', z.object({ collaboration_whitelist_exempt_target_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/collaboration_whitelist_exempt_targets/:collaboration_whitelist_exempt_target_id',
    sValidator('param', z.object({ collaboration_whitelist_exempt_target_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
