import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const collaborationWhitelistEntriesHandler = new Hono()
  .get(
    '/collaboration_whitelist_entries',
    sValidator(
      'query',
      type({
        'marker?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collaboration_whitelist_entries',
    sValidator(
      'json',
      type({
        direction: type("'inbound' | 'outbound' | 'both'").describe(
          'The direction in which to allow collaborations.',
        ),
        domain: type('string').describe('The domain to add to the list of allowed domains.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collaboration_whitelist_entries/:collaboration_whitelist_entry_id',
    sValidator('param', type({ collaboration_whitelist_entry_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/collaboration_whitelist_entries/:collaboration_whitelist_entry_id',
    sValidator('param', type({ collaboration_whitelist_entry_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
