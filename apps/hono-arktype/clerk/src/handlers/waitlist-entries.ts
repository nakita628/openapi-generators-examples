import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const waitlistEntriesHandler = new Hono()
  .get(
    '/waitlist_entries',
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'query?': 'string',
        'status?': "'pending' | 'invited' | 'completed' | 'rejected'",
        'order_by?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/waitlist_entries',
    sValidator(
      'json',
      type({
        email_address: type('string').describe('The email address to add to the waitlist'),
        'notify?': type('boolean | null').describe(
          'Optional flag which denotes whether a confirmation email should be sent to the given email address.\nDefaults to `true`.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/waitlist_entries/:waitlist_entry_id',
    sValidator('param', type({ waitlist_entry_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/waitlist_entries/:waitlist_entry_id/invite',
    sValidator('param', type({ waitlist_entry_id: 'string' })),
    sValidator(
      'json',
      type({
        'ignore_existing?': type('boolean | null').describe(
          "Whether an invitation should be created if there is already an existing invitation for this email address, or it's claimed by another user.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/waitlist_entries/:waitlist_entry_id/reject',
    sValidator('param', type({ waitlist_entry_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
