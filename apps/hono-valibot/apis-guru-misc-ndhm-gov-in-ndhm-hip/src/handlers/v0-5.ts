import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
    sValidator('header', v.object({ authorization: v.string(), 'x-hip-id': v.string() })),
    sValidator('json', PatientDiscoveryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/care-contexts/on-discover',
    sValidator('header', v.object({ authorization: v.string(), 'x-cm-id': v.string() })),
    sValidator('json', PatientDiscoveryResultSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v0.5/certs', (c) => { throw new Error('Not implemented') })
  .post(
    '/v0.5/consents/hip/notify',
    sValidator('header', v.object({ authorization: v.string(), 'x-hip-id': v.string() })),
    sValidator('json', HIPConsentNotificationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/consents/hip/on-notify',
    sValidator('header', v.object({ authorization: v.string(), 'x-cm-id': v.string() })),
    sValidator('json', HIPConsentNotificationResponseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/health-information/hip/on-request',
    sValidator('header', v.object({ authorization: v.string(), 'x-cm-id': v.string() })),
    sValidator('json', HIPHealthInformationRequestAcknowledgementSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/health-information/hip/request',
    sValidator('header', v.object({ authorization: v.string(), 'x-hip-id': v.string() })),
    sValidator('json', HIPHealthInformationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/health-information/notify',
    sValidator('header', v.object({ authorization: v.string(), 'x-cm-id': v.string() })),
    sValidator('json', HealthInformationNotificationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/health-information/transfer',
    sValidator('header', v.object({ authorization: v.string() })),
    sValidator('json', DataNotificationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v0.5/heartbeat', (c) => { throw new Error('Not implemented') })
  .post(
    '/v0.5/links/link/add-contexts',
    sValidator('header', v.object({ authorization: v.string(), 'x-cm-id': v.string() })),
    sValidator('json', PatientCareContextLinkRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/links/link/confirm',
    sValidator('header', v.object({ authorization: v.string(), 'x-hip-id': v.string() })),
    sValidator('json', LinkConfirmationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/links/link/init',
    sValidator('header', v.object({ authorization: v.string(), 'x-hip-id': v.string() })),
    sValidator('json', PatientLinkReferenceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/links/link/on-add-contexts',
    sValidator('header', v.object({ authorization: v.string(), 'x-hip-id': v.string() })),
    sValidator('json', PatientCareContextLinkResponseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/links/link/on-confirm',
    sValidator('header', v.object({ authorization: v.string(), 'x-cm-id': v.string() })),
    sValidator('json', PatientLinkResultSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/links/link/on-init',
    sValidator('header', v.object({ authorization: v.string(), 'x-cm-id': v.string() })),
    sValidator('json', PatientLinkReferenceResultSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/patients/profile/on-share',
    sValidator('header', v.object({ authorization: v.string(), 'x-cm-id': v.string() })),
    sValidator('json', ShareProfileResultSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/patients/profile/share',
    sValidator('header', v.object({ authorization: v.string(), 'x-hip-id': v.string() })),
    sValidator('json', ShareProfileRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/patients/sms/notify',
    sValidator('header', v.object({ authorization: v.string(), 'x-cm-id': v.string() })),
    sValidator('json', PatientSMSNotifcationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/patients/sms/on-notify',
    sValidator('header', v.object({ authorization: v.string(), 'x-hip-id': v.string() })),
    sValidator('json', PatientSMSNotifcationResponseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v0.5/sessions', sValidator('json', SessionRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v0.5/users/auth/confirm',
    sValidator('header', v.object({ authorization: v.string(), 'x-cm-id': v.string() })),
    sValidator('json', PatientAuthConfirmRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/users/auth/fetch-modes',
    sValidator('header', v.object({ authorization: v.string(), 'x-cm-id': v.string() })),
    sValidator('json', PatientAuthModeQueryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/users/auth/init',
    sValidator('header', v.object({ authorization: v.string(), 'x-cm-id': v.string() })),
    sValidator('json', PatientAuthInitRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/users/auth/notify',
    sValidator(
      'header',
      v.object({ authorization: v.string(), 'x-hip-id': v.string(), 'x-hiu-id': v.string() }),
    ),
    sValidator('json', PatientAuthNotificationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/users/auth/on-confirm',
    sValidator(
      'header',
      v.object({ authorization: v.string(), 'x-hip-id': v.string(), 'x-hiu-id': v.string() }),
    ),
    sValidator('json', PatientAuthConfirmResponseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/users/auth/on-fetch-modes',
    sValidator(
      'header',
      v.object({ authorization: v.string(), 'x-hip-id': v.string(), 'x-hiu-id': v.string() }),
    ),
    sValidator('json', PatientAuthModeQueryResponseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/users/auth/on-init',
    sValidator(
      'header',
      v.object({ authorization: v.string(), 'x-hip-id': v.string(), 'x-hiu-id': v.string() }),
    ),
    sValidator('json', PatientAuthInitResponseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/users/auth/on-notify',
    sValidator('header', v.object({ authorization: v.string(), 'x-cm-id': v.string() })),
    sValidator('json', PatientAuthNotificationAcknowledgementSchema),
    (c) => { throw new Error('Not implemented') },
  )
