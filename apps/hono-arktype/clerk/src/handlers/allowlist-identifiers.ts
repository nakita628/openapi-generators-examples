import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const allowlistIdentifiersHandler = new Hono()
  .get(
    '/allowlist_identifiers',
    sValidator(
      'query',
      type({
        'paginated?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/allowlist_identifiers',
    sValidator(
      'json',
      type({
        identifier: type('string').describe(
          'The identifier to be added in the allow-list.\nThis can be an email address, a phone number, or a web3 wallet.',
        ),
        'notify?': type('boolean').describe(
          'This flag denotes whether the given identifier will receive an invitation to join the application.\nNote that this only works for email address and phone number identifiers.',
        ),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/allowlist_identifiers/:identifier_id',
    sValidator('param', type({ identifier_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
