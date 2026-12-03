import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const machinesHandler = new Hono()
  .get(
    '/machines',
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
        'order_by?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/machines',
    sValidator(
      'json',
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The name of the machine'),
        'scoped_machines?': type('string[]')
          .and(type('unknown[] <= 150'))
          .describe(
            'Array of machine IDs that this machine will have access to. Maximum of 150 scopes per machine.',
          ),
        'default_token_ttl?': type('number.integer >= 1 & number.integer <= 315360000').describe(
          'The default time-to-live (TTL) in seconds for tokens created by this machine. Must be at least 1 second.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/machines/:machine_id', sValidator('param', type({ machine_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/machines/:machine_id', sValidator('param', type({ machine_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/machines/:machine_id',
    sValidator('param', type({ machine_id: 'string' })),
    sValidator(
      'json',
      type({
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The name of the machine'),
        'default_token_ttl?': type('number.integer >= 1 & number.integer <= 315360000').describe(
          'The default time-to-live (TTL) in seconds for tokens created by this machine. Must be at least 1 second.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/machines/:machine_id/secret_key',
    sValidator('param', type({ machine_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/machines/:machine_id/secret_key/rotate',
    sValidator('param', type({ machine_id: 'string' })),
    sValidator(
      'json',
      type({
        previous_token_ttl: type('number.integer >= 0 & number.integer <= 28800').describe(
          'The time in seconds that the previous secret key will remain valid after rotation.\nThis ensures a graceful transition period for updating applications with the new secret key.\nSet to 0 to immediately expire the previous key. Maximum value is 8 hours (28800 seconds).',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/machines/:machine_id/scopes',
    sValidator('param', type({ machine_id: 'string' })),
    sValidator(
      'json',
      type({
        to_machine_id: type('string').describe(
          'The ID of the machine that will be scoped to the current machine',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/machines/:machine_id/scopes/:other_machine_id',
    sValidator('param', type({ machine_id: 'string', other_machine_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
