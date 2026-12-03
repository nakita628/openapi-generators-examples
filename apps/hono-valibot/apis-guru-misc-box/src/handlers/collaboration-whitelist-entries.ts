import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const collaborationWhitelistEntriesHandler = new Hono()
  .get(
    '/collaboration_whitelist_entries',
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
    '/collaboration_whitelist_entries',
    sValidator(
      'json',
      v.object({
        direction: v.pipe(
          v.picklist(['inbound', 'outbound', 'both']),
          v.description('The direction in which to allow collaborations.'),
          v.metadata({ examples: ['inbound'] }),
        ),
        domain: v.pipe(
          v.string(),
          v.description('The domain to add to the list of allowed domains.'),
          v.metadata({ examples: ['example.com'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collaboration_whitelist_entries/:collaboration_whitelist_entry_id',
    sValidator('param', v.object({ collaboration_whitelist_entry_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/collaboration_whitelist_entries/:collaboration_whitelist_entry_id',
    sValidator('param', v.object({ collaboration_whitelist_entry_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
