import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({ customerId: z.string(), status: FDXConsentGrantStatusSchema.exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fdx/consents/:consentId/revocation',
    sValidator('param', z.object({ consentId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/fdx/consents/:consentId/revocation',
    sValidator('param', z.object({ consentId: z.string() })),
    sValidator('json', FDXConsentRevocationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fdx/consents/:consentId',
    sValidator('param', z.object({ consentId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fdx/recipient/:recipientId',
    sValidator('param', z.object({ recipientId: z.string() })),
    sValidator('header', z.object({ 'oauth-state-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
