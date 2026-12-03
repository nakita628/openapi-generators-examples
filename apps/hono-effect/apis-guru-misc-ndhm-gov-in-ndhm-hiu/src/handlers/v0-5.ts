import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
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
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ authorization: Schema.String, 'x-cm-id': Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ConsentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/consent-requests/on-init',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ authorization: Schema.String, 'x-hiu-id': Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ConsentRequestInitResponseSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/consent-requests/on-status',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ authorization: Schema.String, 'x-hiu-id': Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(HIUConsentRequestStatusSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/consent-requests/status',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ authorization: Schema.String, 'x-cm-id': Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ConsentRequestStatusRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/consents/fetch',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ authorization: Schema.String, 'x-cm-id': Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ConsentFetchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/consents/hiu/notify',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ authorization: Schema.String, 'x-hiu-id': Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(HIUConsentNotificationEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/consents/hiu/on-notify',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ authorization: Schema.String, 'x-cm-id': Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(HIUConsentNotificationResponseSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/consents/on-fetch',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ authorization: Schema.String, 'x-hiu-id': Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ConsentArtefactResponseSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/health-information/cm/request',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ authorization: Schema.String, 'x-cm-id': Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(HIRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/health-information/hiu/on-request',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ authorization: Schema.String, 'x-hiu-id': Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(HIUHealthInformationRequestResponseSchema)),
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
    '/v0.5/patients/find',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ authorization: Schema.String, 'x-cm-id': Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PatientIdentificationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/patients/on-find',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PatientIdentificationResponseSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/sessions',
    sValidator('json', Schema.toStandardSchemaV1(SessionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/subscription-requests/cm/init',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ authorization: Schema.String, 'x-cm-id': Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SubscriptionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/subscription-requests/hiu/notify',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ authorization: Schema.String, 'x-hiu-id': Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SubscriptionApprovalNotificationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/subscription-requests/hiu/on-init',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ authorization: Schema.String, 'x-hiu-id': Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(HIUSubscriptionRequestReceiptSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/subscription-requests/hiu/on-notify',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ authorization: Schema.String, 'x-cm-id': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(HIUSubscriptionRequestNotificationAcknowledgementSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/subscriptions/hiu/notify',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ authorization: Schema.String, 'x-hiu-id': Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(HIUSubscriptionNotificationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0.5/subscriptions/hiu/on-notify',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ authorization: Schema.String, 'x-cm-id': Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(HIUSubscriptionNotificationAcknowledgmentSchema)),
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
