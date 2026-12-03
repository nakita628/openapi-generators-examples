import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const actionHandler = new Hono()
  .get('/action/:actionId', sValidator('param', type({ actionId: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/action/trigger',
    sValidator(
      'header',
      type({
        'connection-id': 'string',
        'provider-config-key': 'string',
        'x-async?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'x-max-retries?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 5'),
      }),
    ),
    sValidator(
      'json',
      type({
        action_name: type('string').describe('The name of the action to trigger.'),
        'input?': type({}).describe("The necessary input for your action's 'exec' function."),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
