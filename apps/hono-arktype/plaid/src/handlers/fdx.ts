import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  FDXConsentRevocationSchema,
  FDXConsentGrantStatusSchema,
  FDXNotificationSchema,
} from '../components'

export const fdxHandler = new Hono()
  .post('/fdx/notifications', sValidator('json', FDXNotificationSchema), (c) => { throw new Error('Not implemented') })
  .get('/fdx/recipients', (c) => { throw new Error('Not implemented') })
  .get(
    '/fdx/consents',
    sValidator('query', type({ customerId: 'string', 'status?': FDXConsentGrantStatusSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fdx/consents/:consentId/revocation',
    sValidator('param', type({ consentId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/fdx/consents/:consentId/revocation',
    sValidator('param', type({ consentId: 'string' })),
    sValidator('json', FDXConsentRevocationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/fdx/consents/:consentId', sValidator('param', type({ consentId: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/fdx/recipient/:recipientId',
    sValidator('param', type({ recipientId: 'string' })),
    sValidator('header', type({ 'oauth-state-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
