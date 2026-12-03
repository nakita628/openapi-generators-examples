import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { AccountNameSchema } from '../components'

export const caHandler = new Hono().post(
  '/ca/:account/:service_id/sign',
  tbValidator(
    'param',
    Type.Object({
      account: AccountNameSchema,
      service_id: Type.String({ minLength: 1, examples: ['ca-service'] }),
    }),
  ),
  tbValidator(
    'header',
    Type.Object({
      'x-request-id': Type.Optional(Type.String({ pattern: '^[a-zA-Z\\d-]{1,255}$' })),
      accept: Type.Optional(Type.String({ minLength: 1, examples: ['application/x-pem-file'] })),
    }),
  ),
  tbValidator('form', Type.Object({ csr: Type.String(), ttl: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
