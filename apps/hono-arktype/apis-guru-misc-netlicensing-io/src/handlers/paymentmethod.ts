import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const paymentmethodHandler = new Hono()
  .get('/paymentmethod', (c) => { throw new Error('Not implemented') })
  .get(
    '/paymentmethod/:paymentMethodNumber',
    sValidator('param', type({ paymentMethodNumber: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/paymentmethod/:paymentMethodNumber',
    sValidator('param', type({ paymentMethodNumber: 'string' })),
    sValidator(
      'form',
      type({
        'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe("If set to 'false', the Payment Method is disabled."),
        'paypal.subject?': type('string').describe(
          'The e-mail address of the PayPal account for which you are making the API calls.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
