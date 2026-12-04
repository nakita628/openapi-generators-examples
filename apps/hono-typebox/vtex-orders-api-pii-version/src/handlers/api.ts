import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { InvoiceNotificationRequestSchema } from '../components'

export const apiHandler = new Hono()
  .post(
    '/api/orders/extendsearch/orders',
    tbValidator(
      'query',
      Type.Object({
        f_hasInputInvoice: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.String({ examples: ['application/json'] }),
        accept: Type.String({ examples: ['application/json'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        f_creationDate: Type.String({
          description:
            'Concatened value sufix {{creationDate}} and range date in Timestamp format.',
          examples: ['creationDate:[2021-11-01T00:00:00.000Z TO 2022-11-10T02:00:00.000Z]'],
        }),
        page: Type.Integer({ description: 'Number of the page to be retrieved.', examples: [1] }),
        per_page: Type.Integer({ description: 'Number of orders per page.', examples: [15] }),
        q: Type.Optional(
          Type.String({
            description: 'Full-text search for the orders.',
            examples: ['Postman Test'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/orders/pvt/document/:orderId',
    tbValidator('param', Type.Object({ orderId: Type.String({ examples: ['70caf3941s6df1'] }) })),
    tbValidator(
      'query',
      Type.Object({ reason: Type.Optional(Type.String({ examples: ['data-validation'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.String({ examples: ['application/json'] }),
        accept: Type.String({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/orders/pvt/document/:orderId/actions/start-handling',
    tbValidator('param', Type.Object({ orderId: Type.String({ examples: ['70caf3941s6df1'] }) })),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.String({ examples: ['application/json'] }),
        accept: Type.String({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/orders/pvt/document/:orderId/cancel',
    tbValidator('param', Type.Object({ orderId: Type.String({ examples: ['70caf3941s6df1'] }) })),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.String({ examples: ['application/json'] }),
        accept: Type.String({ examples: ['application/json'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        reason: Type.Optional(
          Type.String({
            description: 'Reason for cancelling the order.',
            examples: ['Unexpected stock shortage'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/orders/pvt/document/:orderId/invoices',
    tbValidator('param', Type.Object({ orderId: Type.String({ examples: ['70caf3941s6df1'] }) })),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.String({ examples: ['application/json'] }),
        accept: Type.String({ examples: ['application/json'] }),
      }),
    ),
    tbValidator('json', InvoiceNotificationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/orders/pvt/document/:orderId/payment/:paymentId/notify-payment',
    tbValidator(
      'param',
      Type.Object({
        orderId: Type.String({ examples: ['70caf3941s6df1'] }),
        paymentId: Type.String({ examples: ['45hsfg5jkyu1384jdsfgh654sfgj1'] }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.String({ examples: ['application/json'] }),
        accept: Type.String({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
