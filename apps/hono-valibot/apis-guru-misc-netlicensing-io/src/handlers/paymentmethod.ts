import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const paymentmethodHandler = new Hono()
  .get('/paymentmethod', (c) => { throw new Error('Not implemented') })
  .get(
    '/paymentmethod/:paymentMethodNumber',
    sValidator('param', v.object({ paymentMethodNumber: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/paymentmethod/:paymentMethodNumber',
    sValidator('param', v.object({ paymentMethodNumber: v.string() })),
    sValidator(
      'form',
      v.partial(
        v.object({
          active: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description("If set to 'false', the Payment Method is disabled."),
          ),
          'paypal.subject': v.pipe(
            v.string(),
            v.description(
              'The e-mail address of the PayPal account for which you are making the API calls.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
