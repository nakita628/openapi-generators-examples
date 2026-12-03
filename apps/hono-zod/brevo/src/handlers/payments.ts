import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CartSchema, ConfigurationSchema, NotificationSchema } from '../components'

export const paymentsHandler = new Hono()
  .post(
    '/payments/requests',
    sValidator(
      'json',
      z.object({
        cart: CartSchema,
        configuration: ConfigurationSchema.exactOptional(),
        contactId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Brevo ID of the contact requested to pay.\n', examples: [43] }),
        description: z
          .string()
          .meta({
            description: 'Description of payment request.\n',
            examples: ['Shipping Cost for sending bottles to NYC'],
          })
          .exactOptional(),
        notification: NotificationSchema.exactOptional(),
        reference: z
          .string()
          .meta({
            description: 'Reference of the payment request, it will appear on the payment page.\n',
            examples: ['Invoice #INV0001'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/payments/requests/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/payments/requests/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
