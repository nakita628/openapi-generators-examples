import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  DataNotificationSchema,
  HIPConsentNotificationSchema,
  HIPConsentNotificationResponseSchema,
  HIPHealthInformationRequestSchema,
  HIPHealthInformationRequestAcknowledgementSchema,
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
  PatientLinkReferenceRequestSchema,
  PatientLinkReferenceResultSchema,
  PatientLinkResultSchema,
  PatientSMSNotifcationRequestSchema,
  PatientSMSNotifcationResponseSchema,
  SessionRequestSchema,
  ShareProfileRequestSchema,
  ShareProfileResultSchema,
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
    '/v0.5/health-information/hip/on-request',
    tbValidator('header', Type.Object({ authorization: Type.String(), 'x-cm-id': Type.String() })),
    tbValidator('json', HIPHealthInformationRequestAcknowledgementSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/health-information/hip/request',
    tbValidator('header', Type.Object({ authorization: Type.String(), 'x-hip-id': Type.String() })),
    tbValidator('json', HIPHealthInformationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/health-information/notify',
    tbValidator('header', Type.Object({ authorization: Type.String(), 'x-cm-id': Type.String() })),
    tbValidator('json', HealthInformationNotificationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/health-information/transfer',
    tbValidator('header', Type.Object({ authorization: Type.String() })),
    tbValidator('json', DataNotificationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v0.5/heartbeat', (c) => { throw new Error('Not implemented') })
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
