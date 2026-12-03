import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    sValidator('header', z.object({ authorization: z.string(), 'x-hip-id': z.string() })),
    sValidator('json', PatientDiscoveryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/care-contexts/on-discover',
    sValidator('header', z.object({ authorization: z.string(), 'x-cm-id': z.string() })),
    sValidator('json', PatientDiscoveryResultSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v0.5/certs', (c) => { throw new Error('Not implemented') })
  .post(
    '/v0.5/consents/hip/notify',
    sValidator('header', z.object({ authorization: z.string(), 'x-hip-id': z.string() })),
    sValidator('json', HIPConsentNotificationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/consents/hip/on-notify',
    sValidator('header', z.object({ authorization: z.string(), 'x-cm-id': z.string() })),
    sValidator('json', HIPConsentNotificationResponseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/health-information/hip/on-request',
    sValidator('header', z.object({ authorization: z.string(), 'x-cm-id': z.string() })),
    sValidator('json', HIPHealthInformationRequestAcknowledgementSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/health-information/hip/request',
    sValidator('header', z.object({ authorization: z.string(), 'x-hip-id': z.string() })),
    sValidator('json', HIPHealthInformationRequestSchema),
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
    '/v0.5/links/link/add-contexts',
    sValidator('header', z.object({ authorization: z.string(), 'x-cm-id': z.string() })),
    sValidator('json', PatientCareContextLinkRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/links/link/confirm',
    sValidator('header', z.object({ authorization: z.string(), 'x-hip-id': z.string() })),
    sValidator('json', LinkConfirmationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/links/link/init',
    sValidator('header', z.object({ authorization: z.string(), 'x-hip-id': z.string() })),
    sValidator('json', PatientLinkReferenceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/links/link/on-add-contexts',
    sValidator('header', z.object({ authorization: z.string(), 'x-hip-id': z.string() })),
    sValidator('json', PatientCareContextLinkResponseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/links/link/on-confirm',
    sValidator('header', z.object({ authorization: z.string(), 'x-cm-id': z.string() })),
    sValidator('json', PatientLinkResultSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/links/link/on-init',
    sValidator('header', z.object({ authorization: z.string(), 'x-cm-id': z.string() })),
    sValidator('json', PatientLinkReferenceResultSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/patients/profile/on-share',
    sValidator('header', z.object({ authorization: z.string(), 'x-cm-id': z.string() })),
    sValidator('json', ShareProfileResultSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/patients/profile/share',
    sValidator('header', z.object({ authorization: z.string(), 'x-hip-id': z.string() })),
    sValidator('json', ShareProfileRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/patients/sms/notify',
    sValidator('header', z.object({ authorization: z.string(), 'x-cm-id': z.string() })),
    sValidator('json', PatientSMSNotifcationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/patients/sms/on-notify',
    sValidator('header', z.object({ authorization: z.string(), 'x-hip-id': z.string() })),
    sValidator('json', PatientSMSNotifcationResponseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v0.5/sessions', sValidator('json', SessionRequestSchema), (c) => { throw new Error('Not implemented') })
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
