import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AuthConfirmIdentifierTypeSchema = z.literal('MOBILE')

export type AuthConfirmIdentifierType = z.infer<typeof AuthConfirmIdentifierTypeSchema>

export const AuthConfirmIdentifierSchema = z.object({
  type: AuthConfirmIdentifierTypeSchema,
  value: z.string().meta({ examples: ['+919800083232'] }),
})

export type AuthConfirmIdentifier = z.infer<typeof AuthConfirmIdentifierSchema>

export const AuthenticationModeSchema = z
  .enum(['MOBILE_OTP', 'DIRECT', 'DEMOGRAPHICS', 'AADHAAR_OTP'])
  .meta({
    description:
      'Subjected to CM specific capability\n 1. MOBILE_OTP - for SMS OTP\n 2. DIRECT - for authentication directly with the patient. e.g. Mobile App, SMS\n 3. AADHAAR_OTP - for auth using OTP sent to Aadhaar number\n 4. DEMOGRAPHICS - for auth using demographic verification.\n',
  })

export type AuthenticationMode = z.infer<typeof AuthenticationModeSchema>

export const CareContextDefinitionSchema = z.object({
  careContextReference: z.string().meta({ examples: ['Episode1'] }),
  patientReference: z.string().meta({ examples: ['batman@tmh'] }),
})

export type CareContextDefinition = z.infer<typeof CareContextDefinitionSchema>

export const CareContextRepresentationSchema = z.object({
  display: z.string(),
  referenceNumber: z.string(),
})

export type CareContextRepresentation = z.infer<typeof CareContextRepresentationSchema>

export const ConsentAcknowledgementSchema = z.object({
  consentId: z.string().meta({ examples: ['<consent-artefact-id>'] }),
  status: z.enum(['OK', 'UNKNOWN']),
})

export type ConsentAcknowledgement = z.infer<typeof ConsentAcknowledgementSchema>

export const TimestampSchemaSchema = z.iso
  .datetime({ offset: true })
  .meta({ description: 'Date time format in UTC, includes miliseconds YYYY-MM-DDThh:mm:ss.vZ' })

export type TimestampSchema = z.infer<typeof TimestampSchemaSchema>

export const ConsentFetchRequestSchema = z.object({
  consentId: z.string(),
  requestId: z
    .uuid()
    .meta({
      description: 'a nonce, unique for each HTTP request',
      examples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
    }),
  timestamp: TimestampSchemaSchema,
})

export type ConsentFetchRequest = z.infer<typeof ConsentFetchRequestSchema>

export const ConsentManagerPatientIDSchema = z.object({
  id: z.string().meta({ examples: ['hinapatel79@ndhm'] }),
})

export type ConsentManagerPatientID = z.infer<typeof ConsentManagerPatientIDSchema>

export const HITypeEnumSchema = z.enum([
  'OPConsultation',
  'Prescription',
  'DischargeSummary',
  'DiagnosticReport',
])

export type HITypeEnum = z.infer<typeof HITypeEnumSchema>

export const OrganizationRepresentationSchema = z.object({ id: z.string() })

export type OrganizationRepresentation = z.infer<typeof OrganizationRepresentationSchema>

export const PermissionSchema = z.object({
  accessMode: z.enum(['VIEW', 'STORE', 'QUERY', 'STREAM']),
  dataEraseAt: z.iso.datetime({ offset: true }),
  dateRange: z.object({
    from: z.iso.datetime({ offset: true }),
    to: z.iso.datetime({ offset: true }),
  }),
  frequency: z.object({
    repeats: z.int().exactOptional(),
    unit: z.enum(['HOUR', 'WEEK', 'DAY', 'MONTH', 'YEAR']).exactOptional(),
    value: z.int().exactOptional(),
  }),
})

export type Permission = z.infer<typeof PermissionSchema>

export const UsePurposeSchema = z.object({
  code: z.string().meta({ description: 'From the fixed set, documented at refUri' }),
  refUri: z.url().exactOptional(),
  text: z.string(),
})

export type UsePurpose = z.infer<typeof UsePurposeSchema>

export const RequesterSchema = z.object({
  identifier: z
    .object({
      system: z
        .string()
        .meta({ examples: ['https://www.mciindia.org'] })
        .exactOptional(),
      type: z.string().meta({ examples: ['REGNO'] }),
      value: z.string().meta({ examples: ['MH1001'] }),
    })
    .exactOptional(),
  name: z.string().meta({ examples: ['Dr. Manju'] }),
})

export type Requester = z.infer<typeof RequesterSchema>

export const ConsentRequestSchema = z.object({
  consent: z
    .looseObject({
      careContexts: z.array(CareContextDefinitionSchema).exactOptional(),
      hiTypes: z.array(HITypeEnumSchema),
      hip: z.intersection(OrganizationRepresentationSchema, z.any()).exactOptional(),
      hiu: z.intersection(OrganizationRepresentationSchema, z.any()),
      patient: z.intersection(ConsentManagerPatientIDSchema, z.any()),
      permission: PermissionSchema,
      purpose: UsePurposeSchema,
      requester: RequesterSchema,
    })
    .refine((val) => ['consentNotificationUrl'].every((key) => key in val)),
  requestId: z
    .uuid()
    .meta({
      description: 'a nonce, unique for each HTTP request.',
      examples: ['499a5a4a-7dda-4f20-9b67-e24589627061'],
    }),
  timestamp: TimestampSchemaSchema,
})

export type ConsentRequest = z.infer<typeof ConsentRequestSchema>

export const ConsentRequestStatusRequestSchema = z.object({
  consentRequestId: z.string(),
  requestId: z
    .uuid()
    .meta({
      description: 'a nonce, unique for each HTTP request',
      examples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
    }),
  timestamp: TimestampSchemaSchema,
})

export type ConsentRequestStatusRequest = z.infer<typeof ConsentRequestStatusRequestSchema>

export const DateRangeSchema = z.object({
  from: z.iso.datetime({ offset: true }),
  to: z.iso.datetime({ offset: true }),
})

export type DateRange = z.infer<typeof DateRangeSchema>

export const ErrorSchema = z.object({
  code: z.union([z.literal(1000), z.literal(10001)]),
  message: z.string(),
})

export type Error = z.infer<typeof ErrorSchema>

export const ErrorResponseSchema = z.object({ error: ErrorSchema.exactOptional() })

export type ErrorResponse = z.infer<typeof ErrorResponseSchema>

export const RequestReferenceSchema = z.object({
  requestId: z.uuid().meta({ description: 'the requestId that was passed' }),
})

export type RequestReference = z.infer<typeof RequestReferenceSchema>

export const HIPConsentNotificationResponseSchema = z.object({
  acknowledgement: ConsentAcknowledgementSchema.exactOptional(),
  error: ErrorSchema.exactOptional(),
  requestId: z
    .uuid()
    .meta({
      description: 'a nonce, unique for each HTTP request',
      examples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
    }),
  resp: RequestReferenceSchema,
  timestamp: TimestampSchemaSchema,
})

export type HIPConsentNotificationResponse = z.infer<typeof HIPConsentNotificationResponseSchema>

export const HIPHealthInformationRequestAcknowledgementSchema = z.object({
  error: ErrorSchema.exactOptional(),
  hiRequest: z
    .object({ sessionStatus: z.literal('ACKNOWLEDGED'), transactionId: z.uuid() })
    .exactOptional(),
  requestId: z
    .uuid()
    .meta({
      description: 'a nonce, unique for each HTTP request',
      examples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
    }),
  resp: RequestReferenceSchema,
  timestamp: TimestampSchemaSchema,
})

export type HIPHealthInformationRequestAcknowledgement = z.infer<
  typeof HIPHealthInformationRequestAcknowledgementSchema
>

export const ConsentSchema = z.object({ id: z.string() })

export type Consent = z.infer<typeof ConsentSchema>

export const KeyObjectSchema = z.object({
  expiry: z.iso.datetime({ offset: true }),
  keyValue: z.string(),
  parameters: z.string().meta({ examples: ['Curve25519/32byte random key'] }),
})

export type KeyObject = z.infer<typeof KeyObjectSchema>

export const KeyMaterialSchema = z.object({
  cryptoAlg: z.string().meta({ examples: ['ECDH'] }),
  curve: z.string().meta({ examples: ['Curve25519'] }),
  dhPublicKey: KeyObjectSchema,
  nonce: z.string().meta({ examples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'] }),
})

export type KeyMaterial = z.infer<typeof KeyMaterialSchema>

export const UuidSchemaSchema = z
  .uuid()
  .meta({ examples: ['a1s2c932-2f70-3ds3-a3b5-2sfd46b12a18d'] })

export type UuidSchema = z.infer<typeof UuidSchemaSchema>

export const HIRequestSchema = z.object({
  hiRequest: z.object({
    consent: ConsentSchema,
    dataPushUrl: z.string(),
    dateRange: DateRangeSchema,
    keyMaterial: KeyMaterialSchema,
  }),
  requestId: UuidSchemaSchema,
  timestamp: TimestampSchemaSchema,
})

export type HIRequest = z.infer<typeof HIRequestSchema>

export const HIUConsentNotificationResponseSchema = z.object({
  acknowledgement: z.array(ConsentAcknowledgementSchema).exactOptional(),
  error: ErrorSchema.exactOptional(),
  requestId: z
    .uuid()
    .meta({
      description: 'a nonce, unique for each HTTP request',
      examples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
    }),
  resp: RequestReferenceSchema,
  timestamp: TimestampSchemaSchema,
})

export type HIUConsentNotificationResponse = z.infer<typeof HIUConsentNotificationResponseSchema>

export const HIUSubscriptionNotificationAcknowledgmentSchema = z.object({
  acknowledgement: z
    .object({
      eventId: z.string().meta({ examples: ['subscription event Id'] }),
      status: z.literal('OK'),
    })
    .exactOptional(),
  error: ErrorSchema.exactOptional(),
  requestId: z
    .uuid()
    .meta({
      description: 'a nonce, unique for each HTTP request',
      examples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
    }),
  resp: RequestReferenceSchema,
  timestamp: TimestampSchemaSchema,
})

export type HIUSubscriptionNotificationAcknowledgment = z.infer<
  typeof HIUSubscriptionNotificationAcknowledgmentSchema
>

export const HIUSubscriptionRequestNotificationAcknowledgementSchema = z.object({
  acknowledgement: z
    .object({
      status: z.literal('OK'),
      subscriptionRequestId: z.string().meta({ examples: ['subscription Id'] }),
    })
    .exactOptional(),
  error: ErrorSchema.exactOptional(),
  requestId: z
    .uuid()
    .meta({
      description: 'a nonce, unique for each HTTP request',
      examples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
    }),
  resp: RequestReferenceSchema,
  timestamp: TimestampSchemaSchema,
})

export type HIUSubscriptionRequestNotificationAcknowledgement = z.infer<
  typeof HIUSubscriptionRequestNotificationAcknowledgementSchema
>

export const HealthInformationNotificationSchema = z.object({
  notification: z.object({
    consentId: UuidSchemaSchema,
    doneAt: z.iso.datetime({ offset: true }),
    notifier: z.object({
      id: z.string().meta({ examples: [100005] }),
      type: z.enum(['HIU', 'HIP']),
    }),
    statusNotification: z.object({
      hipId: z.string().meta({ examples: ['max'] }),
      sessionStatus: z.enum(['TRANSFERRED', 'FAILED']),
      statusResponses: z
        .array(
          z.object({
            careContextReference: z.string(),
            description: z.string().exactOptional(),
            hiStatus: z.enum(['DELIVERED', 'OK', 'ERRORED']).meta({ examples: ['OK'] }),
          }),
        )
        .exactOptional(),
    }),
    transactionId: UuidSchemaSchema,
  }),
  requestId: z
    .uuid()
    .meta({
      description: 'a nonce, unique for each HTTP request.',
      examples: ['499a5a4a-7dda-4f20-9b67-e24589627061'],
    }),
  timestamp: TimestampSchemaSchema,
})

export type HealthInformationNotification = z.infer<typeof HealthInformationNotificationSchema>

export const HeartbeatResponseSchema = z.object({
  error: ErrorSchema.exactOptional(),
  status: z.enum(['UP', 'DOWN']).exactOptional(),
  timestamp: TimestampSchemaSchema.exactOptional(),
})

export type HeartbeatResponse = z.infer<typeof HeartbeatResponseSchema>

export const IdentifierTypeSchema = z.enum(['MOBILE', 'MR'])

export type IdentifierType = z.infer<typeof IdentifierTypeSchema>

export const IdentifierSchema = z.object({
  type: IdentifierTypeSchema,
  value: z.string().meta({ examples: ['+919800083232'] }),
})

export type Identifier = z.infer<typeof IdentifierSchema>

export const MetaSchema = z.object({
  communicationExpiry: z
    .string()
    .meta({ examples: ['2019-12-30T12:01:55Z'] })
    .exactOptional(),
  communicationHint: z.string().exactOptional(),
  communicationMedium: z.enum(['MOBILE', 'EMAIL']),
})

export type Meta = z.infer<typeof MetaSchema>

export const PatientGenderSchema = z.enum(['M', 'F', 'O', 'U'])

export type PatientGender = z.infer<typeof PatientGenderSchema>

export const PatientDemographicSchema = z
  .object({
    dateOfBirth: z
      .string()
      .meta({ description: 'date of birth in YYYY-MM-DD format.', examples: ['1972-02-29'] }),
    gender: PatientGenderSchema,
    identifier: AuthConfirmIdentifierSchema.exactOptional(),
    name: z.string().meta({ examples: ['janki das'] }),
  })
  .meta({ description: 'Demographic details must be same as registered' })

export type PatientDemographic = z.infer<typeof PatientDemographicSchema>

export const PatientAuthConfirmRequestSchema = z.object({
  credential: z
    .object({
      authCode: z.string().exactOptional(),
      demographic: PatientDemographicSchema.exactOptional(),
    })
    .meta({
      description: 'note, demographic details are only required for demographic verfication.',
    }),
  requestId: z
    .uuid()
    .meta({
      description: 'a nonce, unique for each HTTP request',
      examples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
    }),
  timestamp: TimestampSchemaSchema,
  transactionId: z.string(),
})

export type PatientAuthConfirmRequest = z.infer<typeof PatientAuthConfirmRequestSchema>

export const PatientAuthPurposeSchema = z
  .enum(['LINK', 'KYC', 'KYC_AND_LINK'])
  .meta({ description: 'what is the purpose of user auth' })

export type PatientAuthPurpose = z.infer<typeof PatientAuthPurposeSchema>

export const PatientAuthRequesterSchema = z
  .object({ id: z.string().meta({ examples: [100005] }), type: z.enum(['HIP', 'HIU']) })
  .meta({ description: 'identification of requester' })

export type PatientAuthRequester = z.infer<typeof PatientAuthRequesterSchema>

export const PatientAuthInitRequestSchema = z.object({
  query: z.object({
    authMode: AuthenticationModeSchema.exactOptional(),
    id: z
      .string()
      .meta({
        description: 'id  of the patient understood by the CM',
        examples: ['hinapatel@ndhm'],
      }),
    purpose: PatientAuthPurposeSchema,
    requester: PatientAuthRequesterSchema,
  }),
  requestId: z
    .uuid()
    .meta({
      description: 'a nonce, unique for each HTTP request',
      examples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
    }),
  timestamp: TimestampSchemaSchema,
})

export type PatientAuthInitRequest = z.infer<typeof PatientAuthInitRequestSchema>

export const PatientAuthModeQueryRequestSchema = z.object({
  query: z.object({
    id: z.string().meta({ examples: ['hinapatel79@ndhm'] }),
    purpose: PatientAuthPurposeSchema,
    requester: z.object({
      id: z.string().meta({ examples: ['100005'] }),
      type: z.enum(['HIP', 'HIU']),
    }),
  }),
  requestId: z
    .uuid()
    .meta({
      description: 'a nonce, unique for each HTTP request',
      examples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
    }),
  timestamp: TimestampSchemaSchema,
})

export type PatientAuthModeQueryRequest = z.infer<typeof PatientAuthModeQueryRequestSchema>

export const PatientAuthNotificationAcknowledgementSchema = z.object({
  acknowledgement: z.object({ status: z.literal('OK') }).exactOptional(),
  error: ErrorSchema.exactOptional(),
  requestId: z
    .uuid()
    .meta({
      description: 'a nonce, unique for each HTTP request',
      examples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
    }),
  resp: RequestReferenceSchema,
  timestamp: TimestampSchemaSchema,
})

export type PatientAuthNotificationAcknowledgement = z.infer<
  typeof PatientAuthNotificationAcknowledgementSchema
>

export const PatientCareContextLinkSchema = z.object({
  accessToken: z
    .string()
    .meta({
      description: 'AccessToken fetched in the user auth process for the purpose specified',
    }),
  patient: z.object({
    careContexts: z.array(CareContextRepresentationSchema),
    display: z.string(),
    referenceNumber: z
      .string()
      .meta({ description: 'patient reference id at HIP', examples: ['TMH-PUID-001'] }),
  }),
})

export type PatientCareContextLink = z.infer<typeof PatientCareContextLinkSchema>

export const PatientCareContextLinkRequestSchema = z.object({
  link: PatientCareContextLinkSchema,
  requestId: z
    .uuid()
    .meta({
      description: 'a nonce, unique for each HTTP request',
      examples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
    }),
  timestamp: TimestampSchemaSchema,
})

export type PatientCareContextLinkRequest = z.infer<typeof PatientCareContextLinkRequestSchema>

export const PatientRepresentationSchema = z.object({
  careContexts: z.array(CareContextRepresentationSchema),
  display: z.string(),
  matchedBy: z.array(IdentifierTypeSchema).exactOptional(),
  referenceNumber: z.string(),
})

export type PatientRepresentation = z.infer<typeof PatientRepresentationSchema>

export const PatientDiscoveryResultSchema = z.object({
  error: ErrorSchema.exactOptional(),
  patient: PatientRepresentationSchema.exactOptional(),
  requestId: z
    .uuid()
    .meta({
      description: 'a nonce, unique for each HTTP request',
      examples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
    }),
  resp: RequestReferenceSchema,
  timestamp: TimestampSchemaSchema,
  transactionId: z.uuid(),
})

export type PatientDiscoveryResult = z.infer<typeof PatientDiscoveryResultSchema>

export const PatientIdentificationRequestSchema = z.object({
  query: z.object({
    patient: z.object({ id: z.string().meta({ examples: ['hinapatel79@ndhm'] }) }),
    requester: z.object({
      id: z.string().meta({ examples: [100005] }),
      type: z.enum(['HIU', 'HIP']),
    }),
  }),
  requestId: z
    .uuid()
    .meta({
      description: 'a nonce, unique for each HTTP request',
      examples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
    }),
  timestamp: TimestampSchemaSchema,
})

export type PatientIdentificationRequest = z.infer<typeof PatientIdentificationRequestSchema>

export const PatientLinkReferenceResultSchema = z.object({
  error: ErrorSchema.exactOptional(),
  link: z
    .object({
      authenticationType: z.enum(['DIRECT', 'MEDIATED']),
      meta: MetaSchema.exactOptional(),
      referenceNumber: z.string(),
    })
    .exactOptional(),
  requestId: z
    .uuid()
    .meta({
      description: 'a nonce, unique for each HTTP request',
      examples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
    }),
  resp: RequestReferenceSchema,
  timestamp: TimestampSchemaSchema,
  transactionId: UuidSchemaSchema,
})

export type PatientLinkReferenceResult = z.infer<typeof PatientLinkReferenceResultSchema>

export const PatientLinkResultSchema = z.object({
  error: ErrorSchema.exactOptional(),
  patient: z
    .object({
      careContexts: z.array(CareContextRepresentationSchema),
      display: z.string(),
      referenceNumber: z.string(),
    })
    .exactOptional(),
  requestId: z
    .uuid()
    .meta({
      description: 'a nonce, unique for each HTTP request',
      examples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
    }),
  resp: RequestReferenceSchema,
  timestamp: TimestampSchemaSchema,
})

export type PatientLinkResult = z.infer<typeof PatientLinkResultSchema>

export const ShareProfileAcknowledgementSchema = z.object({
  healthId: z.string().meta({ examples: ['<username>@<suffix>'] }),
  status: z.enum(['SUCCESS', 'FAILURE']),
})

export type ShareProfileAcknowledgement = z.infer<typeof ShareProfileAcknowledgementSchema>

export const ShareProfileResultSchema = z.object({
  acknowledgement: ShareProfileAcknowledgementSchema,
  error: ErrorSchema.exactOptional(),
  requestId: z
    .uuid()
    .meta({
      description: 'a nonce, unique for each HTTP request',
      examples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
    }),
  resp: RequestReferenceSchema,
  timestamp: TimestampSchemaSchema,
})

export type ShareProfileResult = z.infer<typeof ShareProfileResultSchema>

export const SubscriptionCategorySchema = z.literal('LINK')

export type SubscriptionCategory = z.infer<typeof SubscriptionCategorySchema>

export const SubscriptionPeriodSchema = z.object({
  from: z.iso.datetime({ offset: true }),
  to: z.iso.datetime({ offset: true }),
})

export type SubscriptionPeriod = z.infer<typeof SubscriptionPeriodSchema>

export const SubscriptionRequestSchema = z.object({
  requestId: z
    .uuid()
    .meta({
      description: 'a nonce, unique for each HTTP request.',
      examples: ['499a5a4a-7dda-4f20-9b67-e24589627061'],
    }),
  subscription: z.object({
    categories: z.array(SubscriptionCategorySchema),
    hips: z.array(OrganizationRepresentationSchema).exactOptional(),
    hiu: OrganizationRepresentationSchema,
    patient: ConsentManagerPatientIDSchema,
    period: SubscriptionPeriodSchema,
    purpose: UsePurposeSchema,
  }),
  timestamp: TimestampSchemaSchema,
})

export type SubscriptionRequest = z.infer<typeof SubscriptionRequestSchema>

export const ConsentIdParamsSchema = z.uuid()
export const ConsentRequestIdParamsSchema = z.uuid()
export const LinkRefNumberParamsSchema = UuidSchemaSchema
export const AuthorizationParamsSchema = z.string()

export const postV05CareContextsOnDiscoverHandler = defineHandler({
  header: z.object({ authorization: z.string() }),
  json: PatientDiscoveryResultSchema,
})

export const postV05ConsentRequestsInitHandler = defineHandler({
  header: z.object({ authorization: z.string() }),
  json: ConsentRequestSchema,
})

export const postV05ConsentRequestsStatusHandler = defineHandler({
  header: z.object({ authorization: z.string() }),
  json: ConsentRequestStatusRequestSchema,
})

export const postV05ConsentsFetchHandler = defineHandler({
  header: z.object({ authorization: z.string() }),
  json: ConsentFetchRequestSchema,
})

export const postV05ConsentsHipOnNotifyHandler = defineHandler({
  header: z.object({ authorization: z.string() }),
  json: HIPConsentNotificationResponseSchema,
})

export const postV05ConsentsHiuOnNotifyHandler = defineHandler({
  header: z.object({ authorization: z.string() }),
  json: HIUConsentNotificationResponseSchema,
})

export const postV05HealthInformationNotifyHandler = defineHandler({
  header: z.object({ authorization: z.string() }),
  json: HealthInformationNotificationSchema,
})

export const postV05HealthInformationOnRequestHandler = defineHandler({
  header: z.object({ authorization: z.string() }),
  json: HIPHealthInformationRequestAcknowledgementSchema,
})

export const postV05HealthInformationRequestHandler = defineHandler({
  header: z.object({ authorization: z.string() }),
  json: HIRequestSchema,
})

export const getV05HeartbeatHandler = defineHandler({ response: HeartbeatResponseSchema })

export const postV05LinksLinkAddContextsHandler = defineHandler({
  header: z.object({ authorization: z.string() }),
  json: PatientCareContextLinkRequestSchema,
})

export const postV05LinksLinkOnConfirmHandler = defineHandler({
  header: z.object({ authorization: z.string() }),
  json: PatientLinkResultSchema,
})

export const postV05LinksLinkOnInitHandler = defineHandler({
  header: z.object({ authorization: z.string() }),
  json: PatientLinkReferenceResultSchema,
})

export const postV05PatientsFindHandler = defineHandler({
  header: z.object({ authorization: z.string() }),
  json: PatientIdentificationRequestSchema,
})

export const postV05PatientsProfileOnShareHandler = defineHandler({
  header: z.object({ authorization: z.string() }),
  json: ShareProfileResultSchema,
})

export const postV05SubscriptionRequestsCmInitHandler = defineHandler({
  header: z.object({ authorization: z.string() }),
  json: SubscriptionRequestSchema,
})

export const postV05SubscriptionRequestsHiuOnNotifyHandler = defineHandler({
  header: z.object({ authorization: z.string() }),
  json: HIUSubscriptionRequestNotificationAcknowledgementSchema,
})

export const postV05SubscriptionsHiuOnNotifyHandler = defineHandler({
  header: z.object({ authorization: z.string() }),
  json: HIUSubscriptionNotificationAcknowledgmentSchema,
})

export const postV05UsersAuthConfirmHandler = defineHandler({
  header: z.object({ authorization: z.string() }),
  json: PatientAuthConfirmRequestSchema,
})

export const postV05UsersAuthFetchModesHandler = defineHandler({
  header: z.object({ authorization: z.string() }),
  json: PatientAuthModeQueryRequestSchema,
})

export const postV05UsersAuthInitHandler = defineHandler({
  header: z.object({ authorization: z.string() }),
  json: PatientAuthInitRequestSchema,
})

export const postV05UsersAuthOnNotifyHandler = defineHandler({
  header: z.object({ authorization: z.string() }),
  json: PatientAuthNotificationAcknowledgementSchema,
})
