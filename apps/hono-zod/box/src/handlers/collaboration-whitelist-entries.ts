import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const collaborationWhitelistEntriesHandler = new Hono()
  .get(
    '/collaboration_whitelist_entries',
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
    '/collaboration_whitelist_entries',
    sValidator(
      'json',
      z.object({
        domain: z
          .string()
          .meta({
            description: 'The domain to add to the list of allowed domains.',
            examples: ['example.com'],
          }),
        direction: z
          .enum(['inbound', 'outbound', 'both'])
          .meta({
            description: 'The direction in which to allow collaborations.',
            examples: ['inbound'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collaboration_whitelist_entries/:collaboration_whitelist_entry_id',
    sValidator('param', z.object({ collaboration_whitelist_entry_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/collaboration_whitelist_entries/:collaboration_whitelist_entry_id',
    sValidator('param', z.object({ collaboration_whitelist_entry_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
