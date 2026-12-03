import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { OBReadConsent1Schema } from '../components'

export const accountAccessConsentsHandler = new Hono()
  .post(
    '/account-access-consents',
    tbValidator(
      'header',
      Type.Object({
        'x-fapi-auth-date': Type.Optional(Type.String()),
        'x-fapi-customer-ip-address': Type.Optional(Type.String()),
        'x-fapi-interaction-id': Type.Optional(Type.String()),
        'x-customer-user-agent': Type.Optional(Type.String()),
        'sandbox-id': Type.String(),
      }),
    ),
    tbValidator('json', OBReadConsent1Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account-access-consents/:consentId',
    tbValidator(
      'param',
      Type.Object({
        consentId: Type.Union([Type.String({ description: 'ConsentId' }), Type.Null()]),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-fapi-auth-date': Type.Optional(Type.String()),
        'x-fapi-customer-ip-address': Type.Optional(Type.String()),
        'x-fapi-interaction-id': Type.Optional(Type.String()),
        'x-customer-user-agent': Type.Optional(Type.String()),
        'sandbox-id': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account-access-consents/:consentId',
    tbValidator(
      'param',
      Type.Object({
        consentId: Type.Union([Type.String({ description: 'ConsentId' }), Type.Null()]),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-fapi-auth-date': Type.Optional(Type.String()),
        'x-fapi-customer-ip-address': Type.Optional(Type.String()),
        'x-fapi-interaction-id': Type.Optional(Type.String()),
        'x-customer-user-agent': Type.Optional(Type.String()),
        'sandbox-id': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
