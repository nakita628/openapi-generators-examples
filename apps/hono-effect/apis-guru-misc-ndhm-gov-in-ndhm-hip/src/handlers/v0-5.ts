import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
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
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ authorization: Schema.String, 'x-hip-id': Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PatientDiscoveryRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/care-contexts/on-discover',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ authorization: Schema.String, 'x-cm-id': Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PatientDiscoveryResultSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v0.5/certs', (c) => { throw new Error('Not implemented') })
  .post(
    '/v0.5/consents/hip/notify',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ authorization: Schema.String, 'x-hip-id': Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(HIPConsentNotificationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/consents/hip/on-notify',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ authorization: Schema.String, 'x-cm-id': Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(HIPConsentNotificationResponseSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/health-information/hip/on-request',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ authorization: Schema.String, 'x-cm-id': Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(HIPHealthInformationRequestAcknowledgementSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/health-information/hip/request',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ authorization: Schema.String, 'x-hip-id': Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(HIPHealthInformationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/health-information/notify',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ authorization: Schema.String, 'x-cm-id': Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(HealthInformationNotificationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/health-information/transfer',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DataNotificationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v0.5/heartbeat', (c) => { throw new Error('Not implemented') })
  .post(
    '/v0.5/links/link/add-contexts',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ authorization: Schema.String, 'x-cm-id': Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PatientCareContextLinkRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/links/link/confirm',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ authorization: Schema.String, 'x-hip-id': Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(LinkConfirmationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/links/link/init',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ authorization: Schema.String, 'x-hip-id': Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PatientLinkReferenceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/links/link/on-add-contexts',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ authorization: Schema.String, 'x-hip-id': Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PatientCareContextLinkResponseSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/links/link/on-confirm',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ authorization: Schema.String, 'x-cm-id': Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PatientLinkResultSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/links/link/on-init',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ authorization: Schema.String, 'x-cm-id': Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PatientLinkReferenceResultSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/patients/profile/on-share',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ authorization: Schema.String, 'x-cm-id': Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ShareProfileResultSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/patients/profile/share',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ authorization: Schema.String, 'x-hip-id': Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ShareProfileRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/patients/sms/notify',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ authorization: Schema.String, 'x-cm-id': Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PatientSMSNotifcationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/patients/sms/on-notify',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ authorization: Schema.String, 'x-hip-id': Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PatientSMSNotifcationResponseSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/sessions',
    sValidator('json', Schema.toStandardSchemaV1(SessionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/users/auth/confirm',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ authorization: Schema.String, 'x-cm-id': Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PatientAuthConfirmRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/users/auth/fetch-modes',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ authorization: Schema.String, 'x-cm-id': Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PatientAuthModeQueryRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/users/auth/init',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ authorization: Schema.String, 'x-cm-id': Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PatientAuthInitRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/users/auth/notify',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String,
          'x-hip-id': Schema.String,
          'x-hiu-id': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PatientAuthNotificationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/users/auth/on-confirm',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String,
          'x-hip-id': Schema.String,
          'x-hiu-id': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PatientAuthConfirmResponseSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/users/auth/on-fetch-modes',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String,
          'x-hip-id': Schema.String,
          'x-hiu-id': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PatientAuthModeQueryResponseSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/users/auth/on-init',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String,
          'x-hip-id': Schema.String,
          'x-hiu-id': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PatientAuthInitResponseSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/users/auth/on-notify',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ authorization: Schema.String, 'x-cm-id': Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PatientAuthNotificationAcknowledgementSchema)),
    (c) => { throw new Error('Not implemented') },
  )
