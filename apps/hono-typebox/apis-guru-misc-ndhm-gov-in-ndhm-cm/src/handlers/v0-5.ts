import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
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
    tbValidator('header', Type.Object({ authorization: Type.String() })),
    tbValidator('json', PatientDiscoveryResultSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/consent-requests/init',
    tbValidator('header', Type.Object({ authorization: Type.String() })),
    tbValidator('json', ConsentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/consent-requests/status',
    tbValidator('header', Type.Object({ authorization: Type.String() })),
    tbValidator('json', ConsentRequestStatusRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/consents/fetch',
    tbValidator('header', Type.Object({ authorization: Type.String() })),
    tbValidator('json', ConsentFetchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/consents/hip/on-notify',
    tbValidator('header', Type.Object({ authorization: Type.String() })),
    tbValidator('json', HIPConsentNotificationResponseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/consents/hiu/on-notify',
    tbValidator('header', Type.Object({ authorization: Type.String() })),
    tbValidator('json', HIUConsentNotificationResponseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/health-information/notify',
    tbValidator('header', Type.Object({ authorization: Type.String() })),
    tbValidator('json', HealthInformationNotificationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/health-information/on-request',
    tbValidator('header', Type.Object({ authorization: Type.String() })),
    tbValidator('json', HIPHealthInformationRequestAcknowledgementSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/health-information/request',
    tbValidator('header', Type.Object({ authorization: Type.String() })),
    tbValidator('json', HIRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v0.5/heartbeat', (c) => { throw new Error('Not implemented') })
  .post(
    '/v0.5/links/link/add-contexts',
    tbValidator('header', Type.Object({ authorization: Type.String() })),
    tbValidator('json', PatientCareContextLinkRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/links/link/on-confirm',
    tbValidator('header', Type.Object({ authorization: Type.String() })),
    tbValidator('json', PatientLinkResultSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/links/link/on-init',
    tbValidator('header', Type.Object({ authorization: Type.String() })),
    tbValidator('json', PatientLinkReferenceResultSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/patients/find',
    tbValidator('header', Type.Object({ authorization: Type.String() })),
    tbValidator('json', PatientIdentificationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/patients/profile/on-share',
    tbValidator('header', Type.Object({ authorization: Type.String() })),
    tbValidator('json', ShareProfileResultSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/subscription-requests/cm/init',
    tbValidator('header', Type.Object({ authorization: Type.String() })),
    tbValidator('json', SubscriptionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/subscription-requests/hiu/on-notify',
    tbValidator('header', Type.Object({ authorization: Type.String() })),
    tbValidator('json', HIUSubscriptionRequestNotificationAcknowledgementSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/subscriptions/hiu/on-notify',
    tbValidator('header', Type.Object({ authorization: Type.String() })),
    tbValidator('json', HIUSubscriptionNotificationAcknowledgmentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/users/auth/confirm',
    tbValidator('header', Type.Object({ authorization: Type.String() })),
    tbValidator('json', PatientAuthConfirmRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/users/auth/fetch-modes',
    tbValidator('header', Type.Object({ authorization: Type.String() })),
    tbValidator('json', PatientAuthModeQueryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/users/auth/init',
    tbValidator('header', Type.Object({ authorization: Type.String() })),
    tbValidator('json', PatientAuthInitRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/users/auth/on-notify',
    tbValidator('header', Type.Object({ authorization: Type.String() })),
    tbValidator('json', PatientAuthNotificationAcknowledgementSchema),
    (c) => { throw new Error('Not implemented') },
  )
