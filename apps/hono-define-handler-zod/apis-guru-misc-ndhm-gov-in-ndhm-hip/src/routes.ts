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

export const CareContextSchema = z.object({ referenceNumber: z.string() })

export type CareContext = z.infer<typeof CareContextSchema>

export const CareContextRepresentationSchema = z.object({
  display: z.string(),
  referenceNumber: z.string(),
})

export type CareContextRepresentation = z.infer<typeof CareContextRepresentationSchema>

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

export const ConsentManagerPatientIDSchema = z.object({
  id: z.string().meta({ examples: ['hinapatel79@ndhm'] }),
})

export type ConsentManagerPatientID = z.infer<typeof ConsentManagerPatientIDSchema>

export const ConsentStatusSchema = z.enum(['GRANTED', 'EXPIRED', 'DENIED', 'REQUESTED', 'REVOKED'])

export type ConsentStatus = z.infer<typeof ConsentStatusSchema>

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

export const ErrorSchema = z.object({
  code: z.union([z.literal(1000), z.literal(10001)]),
  message: z.string(),
})

export type Error = z.infer<typeof ErrorSchema>

export const ErrorResponseSchema = z.object({ error: ErrorSchema.exactOptional() })

export type ErrorResponse = z.infer<typeof ErrorResponseSchema>

export const OrganizationReferenceSchema = z.object({ id: z.string() })

export type OrganizationReference = z.infer<typeof OrganizationReferenceSchema>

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

export const HIPConsentNotificationSchema = z.object({
  notification: z.object({
    consentDetail: z.object({
      careContexts: z.array(
        z.object({
          careContextReference: z.string().meta({ examples: ['Episode1'] }),
          patientReference: z.string().meta({ examples: ['hinapatel79@hospital'] }),
        }),
      ),
      consentId: z.uuid(),
      consentManager: z.intersection(OrganizationReferenceSchema, z.any()),
      createdAt: z.iso.datetime({ offset: true }),
      hiTypes: z.array(HITypeEnumSchema),
      hip: z.intersection(OrganizationRepresentationSchema, z.any()),
      patient: ConsentManagerPatientIDSchema,
      permission: PermissionSchema,
      purpose: UsePurposeSchema,
      schemaVersion: z.string().exactOptional(),
    }),
    consentId: z.uuid(),
    signature: z
      .string()
      .meta({ examples: ['Signature of CM as defined in W3C standards; Base64 encoded'] }),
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

export type HIPConsentNotification = z.infer<typeof HIPConsentNotificationSchema>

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

export const ConsentSchema = z.object({ id: z.string() })

export type Consent = z.infer<typeof ConsentSchema>

export const UuidSchemaSchema = z
  .uuid()
  .meta({ examples: ['a1s2c932-2f70-3ds3-a3b5-2sfd46b12a18d'] })

export type UuidSchema = z.infer<typeof UuidSchemaSchema>

export const HIPHealthInformationRequestSchema = z.object({
  hiRequest: z.object({
    consent: ConsentSchema,
    dataPushUrl: z.string(),
    dateRange: DateRangeSchema,
    keyMaterial: KeyMaterialSchema,
  }),
  requestId: UuidSchemaSchema,
  timestamp: TimestampSchemaSchema,
  transactionId: UuidSchemaSchema,
})

export type HIPHealthInformationRequest = z.infer<typeof HIPHealthInformationRequestSchema>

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

export const HealthInformationNotificationSchema = z.object({
  notification: z.object({
    consentId: UuidSchemaSchema,
    doneAt: z.iso.datetime({ offset: true }),
    notifier: z.object({
      id: z
        .string()
        .meta({ examples: ['tmh'] })
        .exactOptional(),
      type: z.enum(['HIU', 'HIP']).exactOptional(),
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
  type: IdentifierTypeSchema,
  value: z.string().meta({ examples: ['+919800083232'] }),
})

export type Identifier = z.infer<typeof IdentifierSchema>

export const LinkConfirmationRequestSchema = z.object({
  confirmation: z.object({ linkRefNumber: z.string(), token: z.string() }),
  requestId: z.uuid(),
  timestamp: TimestampSchemaSchema,
})

export type LinkConfirmationRequest = z.infer<typeof LinkConfirmationRequestSchema>

export const MetaSchema = z.object({
  communicationExpiry: z
    .string()
    .meta({ examples: ['2019-12-30T12:01:55Z'] })
    .exactOptional(),
  communicationHint: z.string().exactOptional(),
  communicationMedium: z.enum(['MOBILE', 'EMAIL']),
})

export type Meta = z.infer<typeof MetaSchema>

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
    name: z.string().meta({ examples: ['Janki Das'] }),
  })
  .meta({
    description:
      'demographic details are only required for demographic auth at this point, in which case identifier.Type must be AADHAAR.',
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

export const PatientCareContextLinkResponseSchema = z.object({
  acknowledgement: z.object({ status: z.literal('SUCCESS') }).exactOptional(),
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

export type PatientCareContextLinkResponse = z.infer<typeof PatientCareContextLinkResponseSchema>

export const PatientDiscoveryRequestSchema = z.object({
  patient: z.object({
    gender: z.enum(['M', 'F', 'O', 'U']),
    id: z
      .string()
      .meta({
        description: 'Identifier of patient at consent manager',
        examples: ['<patient-id>@<consent-manager-id>'],
      }),
    name: z.string().meta({ examples: ['chandler bing'] }),
    unverifiedIdentifiers: z.array(IdentifierSchema).exactOptional(),
    verifiedIdentifiers: z.array(IdentifierSchema),
    yearOfBirth: z.int().meta({ examples: [2000] }),
  }),
  requestId: z
    .uuid()
    .meta({
      description: 'a nonce, unique for each HTTP request.',
      examples: ['499a5a4a-7dda-4f20-9b67-e24589627061'],
    }),
  timestamp: TimestampSchemaSchema,
  transactionId: z
    .uuid()
    .meta({
      description: 'correlation-Id for patient discovery and subsequent care context linkage',
    }),
})

export type PatientDiscoveryRequest = z.infer<typeof PatientDiscoveryRequestSchema>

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

export const PatientLinkReferenceRequestSchema = z.object({
  patient: z.object({
    careContexts: z.array(CareContextSchema),
    id: z.string().meta({ examples: ['hinapatel79@ndhm'] }),
    referenceNumber: z.string().meta({ examples: ['TMH-PUID-001'] }),
  }),
  requestId: z.uuid(),
  timestamp: TimestampSchemaSchema,
  transactionId: z.uuid(),
})

export type PatientLinkReferenceRequest = z.infer<typeof PatientLinkReferenceRequestSchema>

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

export const PatientSMSNotifcationRequestSchema = z.object({
  notification: z.object({
    careContextInfo: z
      .string()
      .meta({
        description: 'Information about care context or visit for which the SMS is being sent.',
        examples: ['X-Ray on 22nd Dec'],
      }),
    deeplinkUrl: z
      .url()
      .meta({
        description:
          "A link pointing to digital health records of the patient. PHR App's deeplink will be sent in SMS if this field is not provided.",
        examples: ['https://link.to.health.records/ (Optional)'],
      })
      .exactOptional(),
    hip: z.object({
      id: z.string().meta({ description: 'Registered id of the HIP.', examples: ['HIP_001'] }),
      name: z
        .string()
        .meta({
          description:
            "Name of the HIP(Hospital). Hospital's name will be fetched from registry if not provided.",
          examples: ['Max Healthcare (Optional)'],
        })
        .exactOptional(),
    }),
    phoneNo: z
      .string()
      .meta({
        description: 'Phone number of the receiver with country code',
        examples: ['+91-9999999999'],
      }),
    receiverName: z
      .string()
      .meta({
        description:
          "Name of the reciever/patient. Receiver's name will not be sent if not provided.",
        examples: ['Ramesh Singh (Optional)'],
      })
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

export type PatientSMSNotifcationRequest = z.infer<typeof PatientSMSNotifcationRequestSchema>

export const PatientSMSNotifcationResponseSchema = z.object({
  error: ErrorSchema.exactOptional(),
  requestId: z
    .uuid()
    .meta({
      description: 'a nonce, unique for each HTTP request',
      examples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'],
    }),
  resp: RequestReferenceSchema,
  status: z.enum(['ACKNOWLEDGED', 'ERRORED']).exactOptional(),
  timestamp: TimestampSchemaSchema,
})

export type PatientSMSNotifcationResponse = z.infer<typeof PatientSMSNotifcationResponseSchema>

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

export const ShareProfileAcknowledgementSchema = z.object({
  healthId: z.string().meta({ examples: ['<username>@<suffix>'] }),
  status: z.enum(['SUCCESS', 'FAILURE']),
})

export type ShareProfileAcknowledgement = z.infer<typeof ShareProfileAcknowledgementSchema>

export const ShareProfileRequestSchema = z.object({
  patient: z.object({
    hipCode: z
      .string()
      .meta({
        description: 'additional details about HIP retrieved after scanning QR.',
        examples: ['12345 (CounterId)'],
      })
      .exactOptional(),
    userDemographics: z.object({
      address: PatientAddressSchema.exactOptional(),
      dayOfBirth: z.int().exactOptional(),
      gender: PatientGenderSchema,
      healthId: z.string().meta({ examples: ['<username>@<suffix>'] }),
      healthIdNumber: z.string().meta({ examples: ['1111-1111-1111-11'] }),
      identifiers: z.array(IdentifierSchema).exactOptional(),
      monthOfBirth: z.int().exactOptional(),
      name: z.string().meta({ examples: ['Jane Doe'] }),
      yearOfBirth: z.int().meta({ examples: [2000] }),
    }),
  }),
  requestId: z
    .uuid()
    .meta({
      description: 'a nonce, unique for each HTTP request.',
      examples: ['499a5a4a-7dda-4f20-9b67-e24589627061'],
    }),
  timestamp: TimestampSchemaSchema,
})

export type ShareProfileRequest = z.infer<typeof ShareProfileRequestSchema>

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

export const postV05CareContextsDiscoverHandler = defineHandler({
  header: z.object({ authorization: z.string(), 'x-hip-id': z.string() }),
  json: PatientDiscoveryRequestSchema,
})

export const postV05CareContextsOnDiscoverHandler = defineHandler({
  header: z.object({ authorization: z.string(), 'x-cm-id': z.string() }),
  json: PatientDiscoveryResultSchema,
})

export const getV05CertsHandler = defineHandler({ response: CertsSchema })

export const postV05ConsentsHipNotifyHandler = defineHandler({
  header: z.object({ authorization: z.string(), 'x-hip-id': z.string() }),
  json: HIPConsentNotificationSchema,
})

export const postV05ConsentsHipOnNotifyHandler = defineHandler({
  header: z.object({ authorization: z.string(), 'x-cm-id': z.string() }),
  json: HIPConsentNotificationResponseSchema,
})

export const postV05HealthInformationHipOnRequestHandler = defineHandler({
  header: z.object({ authorization: z.string(), 'x-cm-id': z.string() }),
  json: HIPHealthInformationRequestAcknowledgementSchema,
})

export const postV05HealthInformationHipRequestHandler = defineHandler({
  header: z.object({ authorization: z.string(), 'x-hip-id': z.string() }),
  json: HIPHealthInformationRequestSchema,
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

export const postV05LinksLinkAddContextsHandler = defineHandler({
  header: z.object({ authorization: z.string(), 'x-cm-id': z.string() }),
  json: PatientCareContextLinkRequestSchema,
})

export const postV05LinksLinkConfirmHandler = defineHandler({
  header: z.object({ authorization: z.string(), 'x-hip-id': z.string() }),
  json: LinkConfirmationRequestSchema,
})

export const postV05LinksLinkInitHandler = defineHandler({
  header: z.object({ authorization: z.string(), 'x-hip-id': z.string() }),
  json: PatientLinkReferenceRequestSchema,
})

export const postV05LinksLinkOnAddContextsHandler = defineHandler({
  header: z.object({ authorization: z.string(), 'x-hip-id': z.string() }),
  json: PatientCareContextLinkResponseSchema,
})

export const postV05LinksLinkOnConfirmHandler = defineHandler({
  header: z.object({ authorization: z.string(), 'x-cm-id': z.string() }),
  json: PatientLinkResultSchema,
})

export const postV05LinksLinkOnInitHandler = defineHandler({
  header: z.object({ authorization: z.string(), 'x-cm-id': z.string() }),
  json: PatientLinkReferenceResultSchema,
})

export const postV05PatientsProfileOnShareHandler = defineHandler({
  header: z.object({ authorization: z.string(), 'x-cm-id': z.string() }),
  json: ShareProfileResultSchema,
})

export const postV05PatientsProfileShareHandler = defineHandler({
  header: z.object({ authorization: z.string(), 'x-hip-id': z.string() }),
  json: ShareProfileRequestSchema,
})

export const postV05PatientsSmsNotifyHandler = defineHandler({
  header: z.object({ authorization: z.string(), 'x-cm-id': z.string() }),
  json: PatientSMSNotifcationRequestSchema,
})

export const postV05PatientsSmsOnNotifyHandler = defineHandler({
  header: z.object({ authorization: z.string(), 'x-hip-id': z.string() }),
  json: PatientSMSNotifcationResponseSchema,
})

export const postV05SessionsHandler = defineHandler({
  json: SessionRequestSchema,
  response: SessionResponseSchema,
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
