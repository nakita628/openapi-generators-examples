import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  ConsentArtefactResponseSchema,
  ConsentFetchRequestSchema,
  ConsentRequestSchema,
  ConsentRequestInitResponseSchema,
  ConsentRequestStatusRequestSchema,
  HIPConsentNotificationSchema,
  HIPConsentNotificationResponseSchema,
  HIPHIRequestSchema,
  HIPHealthInformationRequestAcknowledgementSchema,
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
  LinkConfirmationRequestSchema,
  PatientAuthConfirmRequestSchema,
  PatientAuthConfirmResponseSchema,
  PatientAuthInitRequestSchema,
  PatientAuthInitResponseSchema,
  PatientAuthModeQueryRequestSchema,
  PatientAuthModeQueryResponseSchema,
  PatientAuthNotificationSchema,
  PatientAuthNotificationAcknowledgementSchema,
  PatientCareContextLinkRequestSchema,
  PatientCareContextLinkResponseSchema,
  PatientDiscoveryRequestSchema,
  PatientDiscoveryResultSchema,
  PatientIdentificationRequestSchema,
  PatientIdentificationResponseSchema,
  PatientLinkReferenceRequestSchema,
  PatientLinkReferenceResultSchema,
  PatientLinkResultSchema,
  PatientSMSNotifcationRequestSchema,
  PatientSMSNotifcationResponseSchema,
  SessionRequestSchema,
  ShareProfileRequestSchema,
  ShareProfileResultSchema,
  SubscriptionApprovalNotificationSchema,
  SubscriptionRequestSchema,
} from '../components'

export const v05Handler = new Hono()
  .get('/v0.5/.well-known/openid-configuration', (c) => { throw new Error('Not implemented') })
  .post(
    '/v0.5/care-contexts/discover',
    tbValidator('header', Type.Object({ authorization: Type.String(), 'x-hip-id': Type.String() })),
    tbValidator('json', PatientDiscoveryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/care-contexts/on-discover',
    tbValidator('header', Type.Object({ authorization: Type.String(), 'x-cm-id': Type.String() })),
    tbValidator('json', PatientDiscoveryResultSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v0.5/certs', (c) => { throw new Error('Not implemented') })
  .post(
    '/v0.5/consent-requests/init',
    tbValidator('header', Type.Object({ authorization: Type.String(), 'x-cm-id': Type.String() })),
    tbValidator('json', ConsentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/consent-requests/on-init',
    tbValidator('header', Type.Object({ authorization: Type.String(), 'x-hiu-id': Type.String() })),
    tbValidator('json', ConsentRequestInitResponseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/consent-requests/on-status',
    tbValidator('header', Type.Object({ authorization: Type.String(), 'x-hiu-id': Type.String() })),
    tbValidator('json', HIUConsentRequestStatusSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/consent-requests/status',
    tbValidator('header', Type.Object({ authorization: Type.String(), 'x-cm-id': Type.String() })),
    tbValidator('json', ConsentRequestStatusRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/consents/fetch',
    tbValidator('header', Type.Object({ authorization: Type.String(), 'x-cm-id': Type.String() })),
    tbValidator('json', ConsentFetchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/consents/hip/notify',
    tbValidator('header', Type.Object({ authorization: Type.String(), 'x-hip-id': Type.String() })),
    tbValidator('json', HIPConsentNotificationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/consents/hip/on-notify',
    tbValidator('header', Type.Object({ authorization: Type.String(), 'x-cm-id': Type.String() })),
    tbValidator('json', HIPConsentNotificationResponseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/consents/hiu/notify',
    tbValidator('header', Type.Object({ authorization: Type.String(), 'x-hiu-id': Type.String() })),
    tbValidator('json', HIUConsentNotificationEventSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/consents/hiu/on-notify',
    tbValidator('header', Type.Object({ authorization: Type.String(), 'x-cm-id': Type.String() })),
    tbValidator('json', HIUConsentNotificationResponseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/consents/on-fetch',
    tbValidator('header', Type.Object({ authorization: Type.String(), 'x-hiu-id': Type.String() })),
    tbValidator('json', ConsentArtefactResponseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/health-information/cm/on-request',
    tbValidator('header', Type.Object({ authorization: Type.String(), 'x-hiu-id': Type.String() })),
    tbValidator('json', HIUHealthInformationRequestResponseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/health-information/cm/request',
    tbValidator('header', Type.Object({ authorization: Type.String(), 'x-cm-id': Type.String() })),
    tbValidator('json', HIRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/health-information/hip/on-request',
    tbValidator('header', Type.Object({ authorization: Type.String(), 'x-cm-id': Type.String() })),
    tbValidator('json', HIPHealthInformationRequestAcknowledgementSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/health-information/hip/request',
    tbValidator('header', Type.Object({ authorization: Type.String(), 'x-hip-id': Type.String() })),
    tbValidator('json', HIPHIRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/health-information/notify',
    tbValidator('header', Type.Object({ authorization: Type.String(), 'x-cm-id': Type.String() })),
    tbValidator('json', HealthInformationNotificationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v0.5/heartbeat', (c) => { throw new Error('Not implemented') })
  .get(
    '/v0.5/hi-services/:service-id',
    tbValidator('param', Type.Object({ 'service-id': Type.String() })),
    tbValidator('header', Type.Object({ authorization: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/links/link/add-contexts',
    tbValidator('header', Type.Object({ authorization: Type.String(), 'x-cm-id': Type.String() })),
    tbValidator('json', PatientCareContextLinkRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/links/link/confirm',
    tbValidator('header', Type.Object({ authorization: Type.String(), 'x-hip-id': Type.String() })),
    tbValidator('json', LinkConfirmationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/links/link/init',
    tbValidator('header', Type.Object({ authorization: Type.String(), 'x-hip-id': Type.String() })),
    tbValidator('json', PatientLinkReferenceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/links/link/on-add-contexts',
    tbValidator('header', Type.Object({ authorization: Type.String(), 'x-hip-id': Type.String() })),
    tbValidator('json', PatientCareContextLinkResponseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/links/link/on-confirm',
    tbValidator('header', Type.Object({ authorization: Type.String(), 'x-cm-id': Type.String() })),
    tbValidator('json', PatientLinkResultSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/links/link/on-init',
    tbValidator('header', Type.Object({ authorization: Type.String(), 'x-cm-id': Type.String() })),
    tbValidator('json', PatientLinkReferenceResultSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/patients/find',
    tbValidator('header', Type.Object({ authorization: Type.String(), 'x-cm-id': Type.String() })),
    tbValidator('json', PatientIdentificationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/patients/on-find',
    tbValidator('header', Type.Object({ authorization: Type.String() })),
    tbValidator('json', PatientIdentificationResponseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/patients/profile/on-share',
    tbValidator('header', Type.Object({ authorization: Type.String(), 'x-cm-id': Type.String() })),
    tbValidator('json', ShareProfileResultSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/patients/profile/share',
    tbValidator('header', Type.Object({ authorization: Type.String(), 'x-hip-id': Type.String() })),
    tbValidator('json', ShareProfileRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/patients/sms/notify',
    tbValidator('header', Type.Object({ authorization: Type.String(), 'x-cm-id': Type.String() })),
    tbValidator('json', PatientSMSNotifcationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/patients/sms/on-notify',
    tbValidator('header', Type.Object({ authorization: Type.String(), 'x-hip-id': Type.String() })),
    tbValidator('json', PatientSMSNotifcationResponseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v0.5/sessions', tbValidator('json', SessionRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v0.5/subscription-requests/cm/init',
    tbValidator('header', Type.Object({ authorization: Type.String(), 'x-cm-id': Type.String() })),
    tbValidator('json', SubscriptionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/subscription-requests/cm/on-init',
    tbValidator('header', Type.Object({ authorization: Type.String(), 'x-hiu-id': Type.String() })),
    tbValidator('json', HIUSubscriptionRequestReceiptSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/subscription-requests/hiu/notify',
    tbValidator('header', Type.Object({ authorization: Type.String(), 'x-hiu-id': Type.String() })),
    tbValidator('json', SubscriptionApprovalNotificationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/subscription-requests/hiu/on-notify',
    tbValidator('header', Type.Object({ authorization: Type.String(), 'x-cm-id': Type.String() })),
    tbValidator('json', HIUSubscriptionRequestNotificationAcknowledgementSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/subscriptions/hiu/notify',
    tbValidator('header', Type.Object({ authorization: Type.String(), 'x-hiu-id': Type.String() })),
    tbValidator('json', HIUSubscriptionNotificationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/subscriptions/hiu/on-notify',
    tbValidator('header', Type.Object({ authorization: Type.String(), 'x-cm-id': Type.String() })),
    tbValidator('json', HIUSubscriptionNotificationAcknowledgmentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/users/auth/confirm',
    tbValidator('header', Type.Object({ authorization: Type.String(), 'x-cm-id': Type.String() })),
    tbValidator('json', PatientAuthConfirmRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/users/auth/fetch-modes',
    tbValidator('header', Type.Object({ authorization: Type.String(), 'x-cm-id': Type.String() })),
    tbValidator('json', PatientAuthModeQueryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/users/auth/init',
    tbValidator('header', Type.Object({ authorization: Type.String(), 'x-cm-id': Type.String() })),
    tbValidator('json', PatientAuthInitRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/users/auth/notify',
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String(),
        'x-hip-id': Type.String(),
        'x-hiu-id': Type.String(),
      }),
    ),
    tbValidator('json', PatientAuthNotificationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/users/auth/on-confirm',
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String(),
        'x-hip-id': Type.String(),
        'x-hiu-id': Type.String(),
      }),
    ),
    tbValidator('json', PatientAuthConfirmResponseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/users/auth/on-fetch-modes',
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String(),
        'x-hip-id': Type.String(),
        'x-hiu-id': Type.String(),
      }),
    ),
    tbValidator('json', PatientAuthModeQueryResponseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/users/auth/on-init',
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String(),
        'x-hip-id': Type.String(),
        'x-hiu-id': Type.String(),
      }),
    ),
    tbValidator('json', PatientAuthInitResponseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/users/auth/on-notify',
    tbValidator('header', Type.Object({ authorization: Type.String(), 'x-cm-id': Type.String() })),
    tbValidator('json', PatientAuthNotificationAcknowledgementSchema),
    (c) => { throw new Error('Not implemented') },
  )
