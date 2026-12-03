import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  FDXConsentRevocationSchema,
  FDXConsentGrantStatusSchema,
  FDXNotificationSchema,
} from '../components'

export const fdxHandler = new Hono()
  .post('/fdx/notifications', tbValidator('json', FDXNotificationSchema), (c) => { throw new Error('Not implemented') })
  .get('/fdx/recipients', (c) => { throw new Error('Not implemented') })
  .get(
    '/fdx/consents',
    tbValidator(
      'query',
      Type.Object({
        customerId: Type.String(),
        status: Type.Optional(FDXConsentGrantStatusSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fdx/consents/:consentId/revocation',
    tbValidator('param', Type.Object({ consentId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/fdx/consents/:consentId/revocation',
    tbValidator('param', Type.Object({ consentId: Type.String() })),
    tbValidator('json', FDXConsentRevocationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fdx/consents/:consentId',
    tbValidator('param', Type.Object({ consentId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fdx/recipient/:recipientId',
    tbValidator('param', Type.Object({ recipientId: Type.String() })),
    tbValidator('header', Type.Object({ 'oauth-state-id': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
