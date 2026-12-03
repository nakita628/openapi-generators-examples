import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { CartSchema, ConfigurationSchema, NotificationSchema } from '../components'

export const paymentsHandler = new Hono()
  .post(
    '/payments/requests',
    tbValidator(
      'json',
      Type.Object({
        cart: CartSchema,
        configuration: Type.Optional(ConfigurationSchema),
        contactId: Type.Integer({
          description: 'Brevo ID of the contact requested to pay.\n',
          examples: [43],
        }),
        description: Type.Optional(
          Type.String({
            description: 'Description of payment request.\n',
            examples: ['Shipping Cost for sending bottles to NYC'],
          }),
        ),
        notification: Type.Optional(NotificationSchema),
        reference: Type.String({
          description: 'Reference of the payment request, it will appear on the payment page.\n',
          examples: ['Invoice #INV0001'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/payments/requests/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/payments/requests/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
