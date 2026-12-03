import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const TimestampSchemaSchema = z.iso
  .datetime({ offset: true })
  .meta({ description: 'Date time format in UTC, includes miliseconds YYYY-MM-DDThh:mm:ss.vZ' })

export type TimestampSchema = z.infer<typeof TimestampSchemaSchema>

export const PatientAuthPurposeSchema = z
  .enum(['LINK', 'KYC', 'KYC_AND_LINK'])
  .meta({ description: 'what is the purpose of user auth' })

export type PatientAuthPurpose = z.infer<typeof PatientAuthPurposeSchema>

export const PatientAuthRequesterSchema = z
  .object({ id: z.string().meta({ examples: [100005] }), type: z.enum(['HIP', 'HIU']) })
  .meta({ description: 'identification of requester' })

export type PatientAuthRequester = z.infer<typeof PatientAuthRequesterSchema>

export const AccessTokenValiditySchema = z.object({
  expiry: TimestampSchemaSchema,
  limit: z.int().meta({ description: 'number of times, the token can be used', examples: ['1'] }),
  purpose: PatientAuthPurposeSchema,
  requester: PatientAuthRequesterSchema,
})

export type AccessTokenValidity = z.infer<typeof AccessTokenValiditySchema>

export const AuthConfirmIdentifierTypeSchema = z.literal('MOBILE')

export type AuthConfirmIdentifierType = z.infer<typeof AuthConfirmIdentifierTypeSchema>

export const AuthConfirmIdentifierSchema = z.object({
  type: AuthConfirmIdentifierTypeSchema,
  value: z.string().meta({ examples: ['+919800083232'] }),
})

export type AuthConfirmIdentifier = z.infer<typeof AuthConfirmIdentifierSchema>

export const AuthMetaSchema = z.object({
  expiry: z
    .string()
    .meta({ examples: ['2019-12-30T12:01:55Z'] })
    .exactOptional(),
  hint: z.string().exactOptional(),
})

export type AuthMeta = z.infer<typeof AuthMetaSchema>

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

export const CertificateOrKeyGetSchemaSchema = z.object({
  alg: z.string().exactOptional(),
  e: z.string().exactOptional(),
  kid: z.string().exactOptional(),
  kty: z.string().exactOptional(),
  n: z.string().exactOptional(),
  use: z.string().exactOptional(),
  x5c: z.array(z.string().meta({ description: 'A PKIX certificate [RFC5280]' })).exactOptional(),
  x5t: z.string().exactOptional(),
  'x5t#S256': z.string().exactOptional(),
})

export type CertificateOrKeyGetSchema = z.infer<typeof CertificateOrKeyGetSchemaSchema>

export const CertsSchema = z.object({
  keys: z.array(CertificateOrKeyGetSchemaSchema).exactOptional(),
})

export type Certs = z.infer<typeof CertsSchema>

export const ConsentAcknowledgementSchema = z.object({
  consentId: z.string().meta({ examples: ['<consent-artefact-id>'] }),
  status: z.enum(['OK', 'UNKNOWN']),
})

export type ConsentAcknowledgement = z.infer<typeof ConsentAcknowledgementSchema>

export const ConsentArtefactReferenceSchema = z.object({
  id: z.string().meta({ examples: ['<consent-artefact-id>'] }),
})

export type ConsentArtefactReference = z.infer<typeof ConsentArtefactReferenceSchema>

export const OrganizationRepresentationSchema = z.object({ id: z.string() })

export type OrganizationRepresentation = z.infer<typeof OrganizationRepresentationSchema>

export const HITypeEnumSchema = z.enum([
  'OPConsultation',
  'Prescription',
  'DischargeSummary',
  'DiagnosticReport',
])

export type HITypeEnum = z.infer<typeof HITypeEnumSchema>

export const ConsentManagerPatientIDSchema = z.object({
  id: z.string().meta({ examples: ['hinapatel@ndhm'] }),
})

export type ConsentManagerPatientID = z.infer<typeof ConsentManagerPatientIDSchema>

export const PermissionSchema = z.object({
  accessMode: z.enum(['VIEW', 'STORE', 'QUERY', 'STREAM']),
  dataEraseAt: z.iso.datetime({ offset: true }),
  dateRange: z.object({
    from: z.iso.datetime({ offset: true }),
    to: z.iso.datetime({ offset: true }),
  }),
  frequency: z.object({
    repeats: z.int(),
    unit: z.enum(['HOUR', 'WEEK', 'DAY', 'MONTH', 'YEAR']),
    value: z.int(),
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

export const ConsentStatusSchema = z.enum(['GRANTED', 'EXPIRED', 'DENIED', 'REQUESTED', 'REVOKED'])

export type ConsentStatus = z.infer<typeof ConsentStatusSchema>

export const ErrorSchema = z.object({
  code: z.union([z.literal(1000), z.literal(10001)]),
  message: z.string(),
})

export type Error = z.infer<typeof ErrorSchema>

export const RequestReferenceSchema = z.object({
  requestId: z.uuid().meta({ description: 'the requestId that was passed' }),
})

export type RequestReference = z.infer<typeof RequestReferenceSchema>

export const ConsentArtefactResponseSchema = z.object({
  consent: z
    .object({
      consentDetail: z.object({
        careContexts: z.array(
          z.object({
            careContextReference: z.string().meta({ examples: ['Episode1'] }),
            patientReference: z.string().meta({ examples: ['hinapatel79@hospital'] }),
          }),
        ),
        consentId: z.uuid(),
        consentManager: z.intersection(OrganizationRepresentationSchema, z.any()),
        createdAt: z.iso.datetime({ offset: true }),
        hiTypes: z.array(HITypeEnumSchema),
        hip: z.intersection(OrganizationRepresentationSchema, z.any()),
        hiu: z.intersection(OrganizationRepresentationSchema, z.any()),
        patient: ConsentManagerPatientIDSchema,
        permission: PermissionSchema,
        purpose: UsePurposeSchema,
        requester: RequesterSchema,
        schemaVersion: z.string().exactOptional(),
      }),
      signature: z
        .string()
        .meta({ examples: ['Signature of CM as defined in W3C standards; Base64 encoded'] }),
      status: ConsentStatusSchema,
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

export type ConsentArtefactResponse = z.infer<typeof ConsentArtefactResponseSchema>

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

export const ConsentRequestInitResponseSchema = z.object({
  consentRequest: z
    .object({
      id: z
        .uuid()
        .meta({
          description: 'id of the consent-request created',
          examples: ['f29f0e59-8388-4698-9fe6-05db67aeac46'],
        }),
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

export type ConsentRequestInitResponse = z.infer<typeof ConsentRequestInitResponseSchema>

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

export const EntryContentSchema = z.object({
  careContextReference: z
    .string()
    .meta({ description: 'care context reference number.', examples: ['RVH1008'] }),
  checksum: z.string().meta({ description: 'Md5 checksum of the content before encryption' }),
  content: z
    .string()
    .meta({
      description: 'Encrypted content',
      examples: ['Encrypted content of data packaged in FHIR bundle'],
    }),
  media: z.literal('application/fhir+json').meta({ description: 'mimetype of the content.' }),
})

export type EntryContent = z.infer<typeof EntryContentSchema>

export const EntryLinkSchema = z.object({
  careContextReference: z
    .string()
    .meta({ description: 'care context reference number.', examples: ['NCC1701'] }),
  checksum: z.string().meta({ description: 'Md5 checksum of the content before encryption' }),
  link: z
    .string()
    .meta({
      description: 'Encrypted content',
      examples: ['https://data-from.net/sa2321afaf12e13'],
    }),
  media: z.literal('application/fhir+json').meta({ description: 'mimetype of the content.' }),
})

export type EntryLink = z.infer<typeof EntryLinkSchema>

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

export const DataNotificationSchema = z.object({
  entries: z.array(z.union([EntryContentSchema, EntryLinkSchema])),
  keyMaterial: KeyMaterialSchema,
  pageCount: z.int().meta({ description: 'Total number of pages.' }),
  pageNumber: z.int().meta({ description: 'Current page number.' }),
  transactionId: z.uuid().meta({ description: 'Transaction Id issued when data requested.' }),
})

export type DataNotification = z.infer<typeof DataNotificationSchema>

export const DateRangeSchema = z.object({
  from: z.iso.datetime({ offset: true }),
  to: z.iso.datetime({ offset: true }),
})

export type DateRange = z.infer<typeof DateRangeSchema>

export const ErrorResponseSchema = z.object({ error: ErrorSchema.exactOptional() })

export type ErrorResponse = z.infer<typeof ErrorResponseSchema>

export const EventCategoryDetailSchema = z.object({
  careContext: CareContextDefinitionSchema,
  hiTypes: z.array(HITypeEnumSchema),
})

export type EventCategoryDetail = z.infer<typeof EventCategoryDetailSchema>

export const ConsentSchema = z.object({ id: z.string() })

export type Consent = z.infer<typeof ConsentSchema>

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

export const HIUConsentNotificationEventSchema = z.object({
  notification: z.object({
    consentArtefacts: z
      .array(ConsentArtefactReferenceSchema)
      .meta({
        description:
          'if the status is GRANTED or REVOKED, then the consentArtefact references (Ids) must be specified.',
      })
      .exactOptional(),
    consentRequestId: z.string().meta({ examples: ['<consent-request-id>'] }),
    status: ConsentStatusSchema,
  }),
  requestId: z
    .uuid()
    .meta({
      description: 'a nonce, unique for each HTTP request',
      examples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
    }),
  timestamp: TimestampSchemaSchema,
})

export type HIUConsentNotificationEvent = z.infer<typeof HIUConsentNotificationEventSchema>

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

export const HIUConsentRequestStatusSchema = z.object({
  consentRequest: z
    .object({
      consentArtefacts: z.array(ConsentArtefactReferenceSchema),
      id: z.string().meta({ examples: ['<consent-request-id>'] }),
      status: ConsentStatusSchema,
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

export type HIUConsentRequestStatus = z.infer<typeof HIUConsentRequestStatusSchema>

export const HIUHealthInformationRequestResponseSchema = z.object({
  error: ErrorSchema.exactOptional(),
  hiRequest: z
    .object({
      sessionStatus: z.enum(['REQUESTED', 'ACKNOWLEDGED']),
      transactionId: UuidSchemaSchema,
    })
    .exactOptional(),
  requestId: UuidSchemaSchema,
  resp: RequestReferenceSchema,
  timestamp: TimestampSchemaSchema,
})

export type HIUHealthInformationRequestResponse = z.infer<
  typeof HIUHealthInformationRequestResponseSchema
>

export const SubscriptionCategorySchema = z.literal('LINK')

export type SubscriptionCategory = z.infer<typeof SubscriptionCategorySchema>

export const SubscriptionPeriodSchema = z.object({
  from: z.iso.datetime({ offset: true }),
  to: z.iso.datetime({ offset: true }),
})

export type SubscriptionPeriod = z.infer<typeof SubscriptionPeriodSchema>

export const HIUSubscriptionContextSchema = z.object({
  categories: z.array(SubscriptionCategorySchema),
  hip: OrganizationRepresentationSchema.exactOptional(),
  period: SubscriptionPeriodSchema,
})

export type HIUSubscriptionContext = z.infer<typeof HIUSubscriptionContextSchema>

export const HIUSubscriptionSchema = z.object({
  hiu: OrganizationRepresentationSchema,
  id: z.string().meta({ examples: ['subscription Id'] }),
  patient: ConsentManagerPatientIDSchema,
  sources: z.array(HIUSubscriptionContextSchema),
})

export type HIUSubscription = z.infer<typeof HIUSubscriptionSchema>

export const HIUSubscriptionEventContentSchema = z.object({
  context: z.array(EventCategoryDetailSchema),
  hip: OrganizationRepresentationSchema,
  patient: ConsentManagerPatientIDSchema,
})

export type HIUSubscriptionEventContent = z.infer<typeof HIUSubscriptionEventContentSchema>

export const HIUSubscriptionNotificationSchema = z.object({
  event: z.object({
    category: SubscriptionCategorySchema,
    content: HIUSubscriptionEventContentSchema,
    id: UuidSchemaSchema,
    published: TimestampSchemaSchema,
    subscriptionId: z.string().meta({ examples: ['subscription Id'] }),
  }),
  requestId: z
    .uuid()
    .meta({
      description: 'a nonce, unique for each HTTP request',
      examples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
    }),
  timestamp: TimestampSchemaSchema,
})

export type HIUSubscriptionNotification = z.infer<typeof HIUSubscriptionNotificationSchema>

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

export const HIUSubscriptionRequestReceiptSchema = z.object({
  error: ErrorSchema.exactOptional(),
  requestId: z
    .uuid()
    .meta({
      description: 'a nonce, unique for each HTTP request',
      examples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
    }),
  resp: RequestReferenceSchema,
  subscriptionRequest: z
    .object({
      id: z
        .uuid()
        .meta({
          description: 'id of the consent-request created',
          examples: ['f29f0e59-8388-4698-9fe6-05db67aeac46'],
        }),
    })
    .exactOptional(),
  timestamp: TimestampSchemaSchema,
})

export type HIUSubscriptionRequestReceipt = z.infer<typeof HIUSubscriptionRequestReceiptSchema>

export const HealthInformationNotificationSchema = z.object({
  notification: z.object({
    consentId: UuidSchemaSchema,
    doneAt: z.iso.datetime({ offset: true }),
    notifier: z.object({
      id: z.string().meta({ examples: ['tmh'] }),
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
  status: z.enum(['UP', 'DOWN']),
  timestamp: TimestampSchemaSchema,
})

export type HeartbeatResponse = z.infer<typeof HeartbeatResponseSchema>

export const IdentifierTypeSchema = z.enum(['MOBILE', 'MR', 'NDHM_HEALTH_NUMBER', 'HEALTH_ID'])

export type IdentifierType = z.infer<typeof IdentifierTypeSchema>

export const IdentifierSchema = z.object({
  type: IdentifierTypeSchema.exactOptional(),
  value: z
    .string()
    .meta({ examples: ['+919800083232'] })
    .exactOptional(),
})

export type Identifier = z.infer<typeof IdentifierSchema>

export const OpenIdConfigurationSchema = z.object({
  jwks_uri: z
    .url()
    .meta({ examples: ['https://ncg-gateway/certs'] })
    .exactOptional(),
})

export type OpenIdConfiguration = z.infer<typeof OpenIdConfigurationSchema>

export const PatientAddressSchema = z.object({
  district: z.string().exactOptional(),
  line: z.string().exactOptional(),
  pincode: z.string().exactOptional(),
  state: z.string().exactOptional(),
})

export type PatientAddress = z.infer<typeof PatientAddressSchema>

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
  .meta({
    description:
      'Demographic details are only required for demographic auth at this point. Demographic details must be same as registered',
  })

export type PatientDemographic = z.infer<typeof PatientDemographicSchema>

export const PatientAuthConfirmRequestSchema = z.object({
  credential: z
    .object({
      authCode: z.string().exactOptional(),
      demographic: PatientDemographicSchema.exactOptional(),
    })
    .meta({
      description:
        'note, demographic details are only required for demographic auth at this point.',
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

export const PatientDemographicResponseSchema = z.object({
  address: PatientAddressSchema.exactOptional(),
  gender: PatientGenderSchema,
  id: z
    .string()
    .meta({
      description: 'PHR Identifier of patient at consent manager',
      examples: ['<patient-id>@<consent-manager-id>'],
    }),
  identifiers: z.array(IdentifierSchema).exactOptional(),
  name: z.string().meta({ examples: ['Hina Patel'] }),
  yearOfBirth: z.int().meta({ examples: [2000] }),
})

export type PatientDemographicResponse = z.infer<typeof PatientDemographicResponseSchema>

export const PatientAuthConfirmResponseSchema = z.object({
  auth: z
    .object({
      accessToken: z
        .string()
        .meta({ description: 'access token for initialization of subsequent action.' })
        .exactOptional(),
      patient: PatientDemographicResponseSchema.exactOptional(),
      validity: AccessTokenValiditySchema.exactOptional(),
    })
    .meta({
      description:
        'depending on the purpose of auth, as specified in /auth/init, the response may include the following \n  1. LINK - only returns **accessToken**\n  2. KYC - only returns **patient**\n  3. KYC_AND_LINK - returns both **accessToken** and **patient**\n',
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

export type PatientAuthConfirmResponse = z.infer<typeof PatientAuthConfirmResponseSchema>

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
    requester: z
      .object({ id: z.string().meta({ examples: [100005] }), type: z.enum(['HIP', 'HIU']) })
      .meta({ description: 'identification of requester' }),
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

export const PatientAuthInitResponseSchema = z.object({
  auth: z
    .object({
      meta: AuthMetaSchema.exactOptional(),
      mode: AuthenticationModeSchema,
      transactionId: z.string(),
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

export type PatientAuthInitResponse = z.infer<typeof PatientAuthInitResponseSchema>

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

export const PatientAuthModeQueryResponseSchema = z.object({
  auth: z
    .object({ modes: z.array(AuthenticationModeSchema), purpose: PatientAuthPurposeSchema })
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

export type PatientAuthModeQueryResponse = z.infer<typeof PatientAuthModeQueryResponseSchema>

export const PatientAuthNotificationSchema = z
  .looseObject({
    auth: z
      .object({
        accessToken: z
          .string()
          .meta({ description: 'access token for initialization of subsequent action.' })
          .exactOptional(),
        patient: PatientDemographicResponseSchema.exactOptional(),
        status: z.enum(['GRANTED', 'DENIED']),
        transactionId: z.string().meta({ description: 'transaction id for auth session' }),
        validity: AccessTokenValiditySchema.exactOptional(),
      })
      .meta({
        description:
          'depending on the purpose of auth, as specified in /auth/init, the response may include the following \n  1. LINK - only returns **accessToken**\n  2. KYC - only returns **patient**\n  3. KYC_AND_LINK - returns both **accessToken** and **patient**\n',
      })
      .exactOptional(),
    requestId: z
      .uuid()
      .meta({
        description: 'a nonce, unique for each HTTP request',
        examples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
      }),
    timestamp: TimestampSchemaSchema,
  })
  .refine((val) => ['transactionId'].every((key) => key in val))

export type PatientAuthNotification = z.infer<typeof PatientAuthNotificationSchema>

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

export const PatientIdentificationResponseSchema = z.object({
  error: ErrorSchema.exactOptional(),
  patient: z
    .object({
      id: z.string().meta({ examples: ['hinapatel79@ndhm'] }),
      name: z.string().meta({ examples: ['Hina Patel'] }),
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

export type PatientIdentificationResponse = z.infer<typeof PatientIdentificationResponseSchema>

export const SessionRequestSchema = z.object({ clientId: z.string(), clientSecret: z.string() })

export type SessionRequest = z.infer<typeof SessionRequestSchema>

export const SessionResponseSchema = z.object({
  accessToken: z
    .string()
    .meta({
      examples: [
        'eyJhbGciOiJSUzI1Ni.IsInR5cCIgOiAiSldUIiwia2lkIiA6ICJrVVp.2MXJQMjRyYXN1UW9wU2lWbkdZQUZIVFowYVZGVWpYNXFLMnNibTk0In0',
      ],
    })
    .exactOptional(),
  expiresIn: z
    .int()
    .meta({ description: 'In Minutes', examples: [1800] })
    .exactOptional(),
  refreshExpiresIn: z
    .int()
    .meta({ description: 'In Minutes', examples: [1800] })
    .exactOptional(),
  refreshToken: z
    .string()
    .meta({
      examples: [
        'eyJhbGciOiJSUzI1Ni.IsInR5cCIgOiAiSldUIiwia2lkIiA6ICJrVVp.2MXJQMjRyYXN1UW9wU2lWbkdZQUZIVFowYVZGVWpYNXFLMnNibTk0In0',
      ],
    })
    .exactOptional(),
  tokenType: z
    .string()
    .meta({ examples: ['bearer'] })
    .exactOptional(),
})

export type SessionResponse = z.infer<typeof SessionResponseSchema>

export const SubscriptionStatusSchema = z.enum(['GRANTED', 'DENIED'])

export type SubscriptionStatus = z.infer<typeof SubscriptionStatusSchema>

export const SubscriptionApprovalNotificationSchema = z.object({
  notification: z.object({
    status: SubscriptionStatusSchema,
    subscription: HIUSubscriptionSchema.exactOptional(),
    subscriptionRequestId: z
      .string()
      .meta({ examples: ['request id of the subscription'] })
      .exactOptional(),
  }),
  requestId: z
    .uuid()
    .meta({
      description: 'a nonce, unique for each HTTP request',
      examples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
    }),
  timestamp: TimestampSchemaSchema,
})

export type SubscriptionApprovalNotification = z.infer<
  typeof SubscriptionApprovalNotificationSchema
>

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
export const XCMIDParamsSchema = z.string()
export const XHIPIDParamsSchema = z.string()
export const XHIUIDParamsSchema = z.string()
export const XOriginIDParamsSchema = z.string()
export const AuthorizationParamsSchema = z.string()

export const getV05WellKnownOpenidConfigurationHandler = defineHandler({
  response: OpenIdConfigurationSchema,
})

export const getV05CertsHandler = defineHandler({ response: CertsSchema })

export const postV05ConsentRequestsInitHandler = defineHandler({
  header: z.object({ authorization: z.string(), 'x-cm-id': z.string() }),
  json: ConsentRequestSchema,
})

export const postV05ConsentRequestsOnInitHandler = defineHandler({
  header: z.object({ authorization: z.string(), 'x-hiu-id': z.string() }),
  json: ConsentRequestInitResponseSchema,
})

export const postV05ConsentRequestsOnStatusHandler = defineHandler({
  header: z.object({ authorization: z.string(), 'x-hiu-id': z.string() }),
  json: HIUConsentRequestStatusSchema,
})

export const postV05ConsentRequestsStatusHandler = defineHandler({
  header: z.object({ authorization: z.string(), 'x-cm-id': z.string() }),
  json: ConsentRequestStatusRequestSchema,
})

export const postV05ConsentsFetchHandler = defineHandler({
  header: z.object({ authorization: z.string(), 'x-cm-id': z.string() }),
  json: ConsentFetchRequestSchema,
})

export const postV05ConsentsHiuNotifyHandler = defineHandler({
  header: z.object({ authorization: z.string(), 'x-hiu-id': z.string() }),
  json: HIUConsentNotificationEventSchema,
})

export const postV05ConsentsHiuOnNotifyHandler = defineHandler({
  header: z.object({ authorization: z.string(), 'x-cm-id': z.string() }),
  json: HIUConsentNotificationResponseSchema,
})

export const postV05ConsentsOnFetchHandler = defineHandler({
  header: z.object({ authorization: z.string(), 'x-hiu-id': z.string() }),
  json: ConsentArtefactResponseSchema,
})

export const postV05HealthInformationCmRequestHandler = defineHandler({
  header: z.object({ authorization: z.string(), 'x-cm-id': z.string() }),
  json: HIRequestSchema,
})

export const postV05HealthInformationHiuOnRequestHandler = defineHandler({
  header: z.object({ authorization: z.string(), 'x-hiu-id': z.string() }),
  json: HIUHealthInformationRequestResponseSchema,
})

export const postV05HealthInformationNotifyHandler = defineHandler({
  header: z.object({ authorization: z.string(), 'x-cm-id': z.string() }),
  json: HealthInformationNotificationSchema,
})

export const postV05HealthInformationTransferHandler = defineHandler({
  header: z.object({ authorization: z.string() }),
  json: DataNotificationSchema,
})

export const getV05HeartbeatHandler = defineHandler({ response: HeartbeatResponseSchema })

export const postV05PatientsFindHandler = defineHandler({
  header: z.object({ authorization: z.string(), 'x-cm-id': z.string() }),
  json: PatientIdentificationRequestSchema,
})

export const postV05PatientsOnFindHandler = defineHandler({
  header: z.object({ authorization: z.string() }),
  json: PatientIdentificationResponseSchema,
})

export const postV05SessionsHandler = defineHandler({
  json: SessionRequestSchema,
  response: SessionResponseSchema,
})

export const postV05SubscriptionRequestsCmInitHandler = defineHandler({
  header: z.object({ authorization: z.string(), 'x-cm-id': z.string() }),
  json: SubscriptionRequestSchema,
})

export const postV05SubscriptionRequestsHiuNotifyHandler = defineHandler({
  header: z.object({ authorization: z.string(), 'x-hiu-id': z.string() }),
  json: SubscriptionApprovalNotificationSchema,
})

export const postV05SubscriptionRequestsHiuOnInitHandler = defineHandler({
  header: z.object({ authorization: z.string(), 'x-hiu-id': z.string() }),
  json: HIUSubscriptionRequestReceiptSchema,
})

export const postV05SubscriptionRequestsHiuOnNotifyHandler = defineHandler({
  header: z.object({ authorization: z.string(), 'x-cm-id': z.string() }),
  json: HIUSubscriptionRequestNotificationAcknowledgementSchema,
})

export const postV05SubscriptionsHiuNotifyHandler = defineHandler({
  header: z.object({ authorization: z.string(), 'x-hiu-id': z.string() }),
  json: HIUSubscriptionNotificationSchema,
})

export const postV05SubscriptionsHiuOnNotifyHandler = defineHandler({
  header: z.object({ authorization: z.string(), 'x-cm-id': z.string() }),
  json: HIUSubscriptionNotificationAcknowledgmentSchema,
})

export const postV05UsersAuthConfirmHandler = defineHandler({
  header: z.object({ authorization: z.string(), 'x-cm-id': z.string() }),
  json: PatientAuthConfirmRequestSchema,
})

export const postV05UsersAuthFetchModesHandler = defineHandler({
  header: z.object({ authorization: z.string(), 'x-cm-id': z.string() }),
  json: PatientAuthModeQueryRequestSchema,
})

export const postV05UsersAuthInitHandler = defineHandler({
  header: z.object({ authorization: z.string(), 'x-cm-id': z.string() }),
  json: PatientAuthInitRequestSchema,
})

export const postV05UsersAuthNotifyHandler = defineHandler({
  header: z.object({ authorization: z.string(), 'x-hip-id': z.string(), 'x-hiu-id': z.string() }),
  json: PatientAuthNotificationSchema,
})

export const postV05UsersAuthOnConfirmHandler = defineHandler({
  header: z.object({ authorization: z.string(), 'x-hip-id': z.string(), 'x-hiu-id': z.string() }),
  json: PatientAuthConfirmResponseSchema,
})

export const postV05UsersAuthOnFetchModesHandler = defineHandler({
  header: z.object({ authorization: z.string(), 'x-hip-id': z.string(), 'x-hiu-id': z.string() }),
  json: PatientAuthModeQueryResponseSchema,
})

export const postV05UsersAuthOnInitHandler = defineHandler({
  header: z.object({ authorization: z.string(), 'x-hip-id': z.string(), 'x-hiu-id': z.string() }),
  json: PatientAuthInitResponseSchema,
})

export const postV05UsersAuthOnNotifyHandler = defineHandler({
  header: z.object({ authorization: z.string(), 'x-cm-id': z.string() }),
  json: PatientAuthNotificationAcknowledgementSchema,
})
