import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  ConsentFetchRequestSchema,
  ConsentRequestSchema,
  ConsentRequestStatusRequestSchema,
  HIPConsentNotificationResponseSchema,
  HIPHealthInformationRequestAcknowledgementSchema,
  HIRequestSchema,
  HIUConsentNotificationResponseSchema,
  HIUSubscriptionNotificationAcknowledgmentSchema,
  HIUSubscriptionRequestNotificationAcknowledgementSchema,
  HealthInformationNotificationSchema,
  PatientAuthConfirmRequestSchema,
  PatientAuthInitRequestSchema,
  PatientAuthModeQueryRequestSchema,
  PatientAuthNotificationAcknowledgementSchema,
  PatientCareContextLinkRequestSchema,
  PatientDiscoveryResultSchema,
  PatientIdentificationRequestSchema,
  PatientLinkReferenceResultSchema,
  PatientLinkResultSchema,
  ShareProfileResultSchema,
  SubscriptionRequestSchema,
} from '../components'

export const v05Handler = new Hono()
  .post(
    '/v0.5/care-contexts/on-discover',
    sValidator('header', type({ authorization: 'string' })),
    sValidator('json', PatientDiscoveryResultSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/consent-requests/init',
    sValidator('header', type({ authorization: 'string' })),
    sValidator('json', ConsentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/consent-requests/status',
    sValidator('header', type({ authorization: 'string' })),
    sValidator('json', ConsentRequestStatusRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/consents/fetch',
    sValidator('header', type({ authorization: 'string' })),
    sValidator('json', ConsentFetchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/consents/hip/on-notify',
    sValidator('header', type({ authorization: 'string' })),
    sValidator('json', HIPConsentNotificationResponseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/consents/hiu/on-notify',
    sValidator('header', type({ authorization: 'string' })),
    sValidator('json', HIUConsentNotificationResponseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/health-information/notify',
    sValidator('header', type({ authorization: 'string' })),
    sValidator('json', HealthInformationNotificationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/health-information/on-request',
    sValidator('header', type({ authorization: 'string' })),
    sValidator('json', HIPHealthInformationRequestAcknowledgementSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/health-information/request',
    sValidator('header', type({ authorization: 'string' })),
    sValidator('json', HIRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v0.5/heartbeat', (c) => { throw new Error('Not implemented') })
  .post(
    '/v0.5/links/link/add-contexts',
    sValidator('header', type({ authorization: 'string' })),
    sValidator('json', PatientCareContextLinkRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/links/link/on-confirm',
    sValidator('header', type({ authorization: 'string' })),
    sValidator('json', PatientLinkResultSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/links/link/on-init',
    sValidator('header', type({ authorization: 'string' })),
    sValidator('json', PatientLinkReferenceResultSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/patients/find',
    sValidator('header', type({ authorization: 'string' })),
    sValidator('json', PatientIdentificationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/patients/profile/on-share',
    sValidator('header', type({ authorization: 'string' })),
    sValidator('json', ShareProfileResultSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/subscription-requests/cm/init',
    sValidator('header', type({ authorization: 'string' })),
    sValidator('json', SubscriptionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/subscription-requests/hiu/on-notify',
    sValidator('header', type({ authorization: 'string' })),
    sValidator('json', HIUSubscriptionRequestNotificationAcknowledgementSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/subscriptions/hiu/on-notify',
    sValidator('header', type({ authorization: 'string' })),
    sValidator('json', HIUSubscriptionNotificationAcknowledgmentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/users/auth/confirm',
    sValidator('header', type({ authorization: 'string' })),
    sValidator('json', PatientAuthConfirmRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/users/auth/fetch-modes',
    sValidator('header', type({ authorization: 'string' })),
    sValidator('json', PatientAuthModeQueryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/users/auth/init',
    sValidator('header', type({ authorization: 'string' })),
    sValidator('json', PatientAuthInitRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/users/auth/on-notify',
    sValidator('header', type({ authorization: 'string' })),
    sValidator('json', PatientAuthNotificationAcknowledgementSchema),
    (c) => { throw new Error('Not implemented') },
  )
