import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  ConsentArtefactResponseSchema,
  ConsentFetchRequestSchema,
  ConsentRequestSchema,
  ConsentRequestInitResponseSchema,
  ConsentRequestStatusRequestSchema,
  DataNotificationSchema,
  HIRequestSchema,
  HIUConsentNotificationEventSchema,
  HIUConsentNotificationResponseSchema,
  HIUConsentRequestStatusSchema,
  HIUHealthInformationRequestResponseSchema,
  HIUSubscriptionNotificationSchema,
  HIUSubscriptionNotificationAcknowledgmentSchema,
  HIUSubscriptionRequestNotificationAcknowledgementSchema,
  HIUSubscriptionRequestReceiptSchema,
  HealthInformationNotificationSchema,
  PatientAuthConfirmRequestSchema,
  PatientAuthConfirmResponseSchema,
  PatientAuthInitRequestSchema,
  PatientAuthInitResponseSchema,
  PatientAuthModeQueryRequestSchema,
  PatientAuthModeQueryResponseSchema,
  PatientAuthNotificationSchema,
  PatientAuthNotificationAcknowledgementSchema,
  PatientIdentificationRequestSchema,
  PatientIdentificationResponseSchema,
  SessionRequestSchema,
  SubscriptionApprovalNotificationSchema,
  SubscriptionRequestSchema,
} from '../components'

export const v05Handler = new Hono()
  .get('/v0.5/.well-known/openid-configuration', (c) => { throw new Error('Not implemented') })
  .get('/v0.5/certs', (c) => { throw new Error('Not implemented') })
  .post(
    '/v0.5/consent-requests/init',
    sValidator('header', z.object({ authorization: z.string(), 'x-cm-id': z.string() })),
    sValidator('json', ConsentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/consent-requests/on-init',
    sValidator('header', z.object({ authorization: z.string(), 'x-hiu-id': z.string() })),
    sValidator('json', ConsentRequestInitResponseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/consent-requests/on-status',
    sValidator('header', z.object({ authorization: z.string(), 'x-hiu-id': z.string() })),
    sValidator('json', HIUConsentRequestStatusSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/consent-requests/status',
    sValidator('header', z.object({ authorization: z.string(), 'x-cm-id': z.string() })),
    sValidator('json', ConsentRequestStatusRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/consents/fetch',
    sValidator('header', z.object({ authorization: z.string(), 'x-cm-id': z.string() })),
    sValidator('json', ConsentFetchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/consents/hiu/notify',
    sValidator('header', z.object({ authorization: z.string(), 'x-hiu-id': z.string() })),
    sValidator('json', HIUConsentNotificationEventSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/consents/hiu/on-notify',
    sValidator('header', z.object({ authorization: z.string(), 'x-cm-id': z.string() })),
    sValidator('json', HIUConsentNotificationResponseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/consents/on-fetch',
    sValidator('header', z.object({ authorization: z.string(), 'x-hiu-id': z.string() })),
    sValidator('json', ConsentArtefactResponseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/health-information/cm/request',
    sValidator('header', z.object({ authorization: z.string(), 'x-cm-id': z.string() })),
    sValidator('json', HIRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/health-information/hiu/on-request',
    sValidator('header', z.object({ authorization: z.string(), 'x-hiu-id': z.string() })),
    sValidator('json', HIUHealthInformationRequestResponseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/health-information/notify',
    sValidator('header', z.object({ authorization: z.string(), 'x-cm-id': z.string() })),
    sValidator('json', HealthInformationNotificationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/health-information/transfer',
    sValidator('header', z.object({ authorization: z.string() })),
    sValidator('json', DataNotificationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v0.5/heartbeat', (c) => { throw new Error('Not implemented') })
  .post(
    '/v0.5/patients/find',
    sValidator('header', z.object({ authorization: z.string(), 'x-cm-id': z.string() })),
    sValidator('json', PatientIdentificationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/patients/on-find',
    sValidator('header', z.object({ authorization: z.string() })),
    sValidator('json', PatientIdentificationResponseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v0.5/sessions', sValidator('json', SessionRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v0.5/subscription-requests/cm/init',
    sValidator('header', z.object({ authorization: z.string(), 'x-cm-id': z.string() })),
    sValidator('json', SubscriptionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/subscription-requests/hiu/notify',
    sValidator('header', z.object({ authorization: z.string(), 'x-hiu-id': z.string() })),
    sValidator('json', SubscriptionApprovalNotificationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/subscription-requests/hiu/on-init',
    sValidator('header', z.object({ authorization: z.string(), 'x-hiu-id': z.string() })),
    sValidator('json', HIUSubscriptionRequestReceiptSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/subscription-requests/hiu/on-notify',
    sValidator('header', z.object({ authorization: z.string(), 'x-cm-id': z.string() })),
    sValidator('json', HIUSubscriptionRequestNotificationAcknowledgementSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/subscriptions/hiu/notify',
    sValidator('header', z.object({ authorization: z.string(), 'x-hiu-id': z.string() })),
    sValidator('json', HIUSubscriptionNotificationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/subscriptions/hiu/on-notify',
    sValidator('header', z.object({ authorization: z.string(), 'x-cm-id': z.string() })),
    sValidator('json', HIUSubscriptionNotificationAcknowledgmentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/users/auth/confirm',
    sValidator('header', z.object({ authorization: z.string(), 'x-cm-id': z.string() })),
    sValidator('json', PatientAuthConfirmRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/users/auth/fetch-modes',
    sValidator('header', z.object({ authorization: z.string(), 'x-cm-id': z.string() })),
    sValidator('json', PatientAuthModeQueryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/users/auth/init',
    sValidator('header', z.object({ authorization: z.string(), 'x-cm-id': z.string() })),
    sValidator('json', PatientAuthInitRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/users/auth/notify',
    sValidator(
      'header',
      z.object({ authorization: z.string(), 'x-hip-id': z.string(), 'x-hiu-id': z.string() }),
    ),
    sValidator('json', PatientAuthNotificationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/users/auth/on-confirm',
    sValidator(
      'header',
      z.object({ authorization: z.string(), 'x-hip-id': z.string(), 'x-hiu-id': z.string() }),
    ),
    sValidator('json', PatientAuthConfirmResponseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/users/auth/on-fetch-modes',
    sValidator(
      'header',
      z.object({ authorization: z.string(), 'x-hip-id': z.string(), 'x-hiu-id': z.string() }),
    ),
    sValidator('json', PatientAuthModeQueryResponseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/users/auth/on-init',
    sValidator(
      'header',
      z.object({ authorization: z.string(), 'x-hip-id': z.string(), 'x-hiu-id': z.string() }),
    ),
    sValidator('json', PatientAuthInitResponseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/users/auth/on-notify',
    sValidator('header', z.object({ authorization: z.string(), 'x-cm-id': z.string() })),
    sValidator('json', PatientAuthNotificationAcknowledgementSchema),
    (c) => { throw new Error('Not implemented') },
  )
