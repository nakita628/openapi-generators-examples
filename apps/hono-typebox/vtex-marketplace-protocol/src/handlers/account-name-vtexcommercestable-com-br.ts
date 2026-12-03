import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { EnqueueNewOrderRequestSchema, UpdateOrderStatusRequestSchema } from '../components'

export const accountNameVtexcommercestableComBrHandler = new Hono()
  .post(
    '/:accountName.vtexcommercestable.com.br/api/order-integration/orders',
    tbValidator(
      'param',
      Type.Object({ accountName: Type.Optional(Type.String({ default: 'apiexamples' })) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        an: Type.Optional(Type.String({ examples: ['apiexamples'] })),
        affiliateId: Type.String({ examples: ['MKP'] }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    tbValidator('json', EnqueueNewOrderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:accountName.vtexcommercestable.com.br/api/order-integration/orders/status',
    tbValidator(
      'param',
      Type.Object({ accountName: Type.Optional(Type.String({ default: 'apiexamples' })) }),
    ),
    tbValidator(
      'query',
      Type.Object({ an: Type.Optional(Type.String({ examples: ['apiexamples'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    tbValidator('json', UpdateOrderStatusRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
