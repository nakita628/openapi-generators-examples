import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
    sValidator(
      'query',
      v.object({ customerId: v.string(), status: v.optional(FDXConsentGrantStatusSchema) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fdx/consents/:consentId/revocation',
    sValidator('param', v.object({ consentId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/fdx/consents/:consentId/revocation',
    sValidator('param', v.object({ consentId: v.string() })),
    sValidator('json', FDXConsentRevocationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fdx/consents/:consentId',
    sValidator('param', v.object({ consentId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fdx/recipient/:recipientId',
    sValidator('param', v.object({ recipientId: v.string() })),
    sValidator('header', v.partial(v.object({ 'oauth-state-id': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
