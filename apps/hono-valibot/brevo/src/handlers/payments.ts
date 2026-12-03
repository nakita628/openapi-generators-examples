import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CartSchema, ConfigurationSchema, NotificationSchema } from '../components'

export const paymentsHandler = new Hono()
  .post(
    '/payments/requests',
    sValidator(
      'json',
      v.object({
        cart: CartSchema,
        configuration: v.optional(ConfigurationSchema),
        contactId: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Brevo ID of the contact requested to pay.\n'),
          v.metadata({ examples: [43] }),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('Description of payment request.\n'),
            v.metadata({ examples: ['Shipping Cost for sending bottles to NYC'] }),
          ),
        ),
        notification: v.optional(NotificationSchema),
        reference: v.pipe(
          v.string(),
          v.description('Reference of the payment request, it will appear on the payment page.\n'),
          v.metadata({ examples: ['Invoice #INV0001'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/payments/requests/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/payments/requests/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
