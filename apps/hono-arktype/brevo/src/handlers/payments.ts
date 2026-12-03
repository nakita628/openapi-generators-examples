import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CartSchema, ConfigurationSchema, NotificationSchema } from '../components'

export const paymentsHandler = new Hono()
  .post(
    '/payments/requests',
    sValidator(
      'json',
      type({
        cart: CartSchema,
        'configuration?': ConfigurationSchema,
        contactId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Brevo ID of the contact requested to pay.\n'),
        'description?': type('string').describe('Description of payment request.\n'),
        'notification?': NotificationSchema,
        reference: type('string').describe(
          'Reference of the payment request, it will appear on the payment page.\n',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/payments/requests/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/payments/requests/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
