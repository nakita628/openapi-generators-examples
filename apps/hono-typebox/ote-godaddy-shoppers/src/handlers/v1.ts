import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { SecretSchema, ShopperUpdateSchema, SubaccountCreateSchema } from '../components'

export const v1Handler = new Hono()
  .post('/v1/shoppers/subaccount', tbValidator('json', SubaccountCreateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/shoppers/:shopperId',
    tbValidator('param', Type.Object({ shopperId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ includes: Type.Optional(Type.Array(Type.Literal('customerId'))) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/shoppers/:shopperId',
    tbValidator('param', Type.Object({ shopperId: Type.String() })),
    tbValidator('json', ShopperUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/shoppers/:shopperId',
    tbValidator('param', Type.Object({ shopperId: Type.String({ maxLength: 10 }) })),
    tbValidator('query', Type.Object({ auditClientIp: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/shoppers/:shopperId/factors/password',
    tbValidator('param', Type.Object({ shopperId: Type.String() })),
    tbValidator('json', SecretSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/shoppers/:shopperId/status',
    tbValidator('param', Type.Object({ shopperId: Type.String({ maxLength: 10 }) })),
    tbValidator('query', Type.Object({ auditClientIp: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
