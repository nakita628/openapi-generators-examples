import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const paymentmethodHandler = new Hono()
  .get('/paymentmethod', (c) => { throw new Error('Not implemented') })
  .get(
    '/paymentmethod/:paymentMethodNumber',
    sValidator('param', z.object({ paymentMethodNumber: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/paymentmethod/:paymentMethodNumber',
    sValidator('param', z.object({ paymentMethodNumber: z.string() })),
    sValidator(
      'form',
      z.object({
        active: z
          .stringbool()
          .meta({ description: "If set to 'false', the Payment Method is disabled." })
          .exactOptional(),
        'paypal.subject': z
          .string()
          .meta({
            description:
              'The e-mail address of the PayPal account for which you are making the API calls.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
