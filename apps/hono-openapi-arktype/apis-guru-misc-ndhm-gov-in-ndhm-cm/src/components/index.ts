import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AuthConfirmIdentifierTypeSchema = type("'MOBILE'").configure({
  ref: 'AuthConfirmIdentifierType',
})

export type AuthConfirmIdentifierType = typeof AuthConfirmIdentifierTypeSchema.infer

export const AuthConfirmIdentifierSchema = type({
  type: AuthConfirmIdentifierTypeSchema,
  value: 'string',
}).configure({ ref: 'AuthConfirmIdentifier' })

export type AuthConfirmIdentifier = typeof AuthConfirmIdentifierSchema.infer

export const AuthenticationModeSchema = type(
  "'MOBILE_OTP' | 'DIRECT' | 'DEMOGRAPHICS' | 'AADHAAR_OTP'",
)
  .describe(
    'Subjected to CM specific capability\n 1. MOBILE_OTP - for SMS OTP\n 2. DIRECT - for authentication directly with the patient. e.g. Mobile App, SMS\n 3. AADHAAR_OTP - for auth using OTP sent to Aadhaar number\n 4. DEMOGRAPHICS - for auth using demographic verification.\n',
  )
  .configure({ ref: 'AuthenticationMode' })

export type AuthenticationMode = typeof AuthenticationModeSchema.infer

export const CareContextDefinitionSchema = type({
  careContextReference: 'string',
  patientReference: 'string',
}).configure({ ref: 'CareContextDefinition' })

export type CareContextDefinition = typeof CareContextDefinitionSchema.infer

export const CareContextRepresentationSchema = type({
  display: 'string',
  referenceNumber: 'string',
}).configure({ ref: 'CareContextRepresentation' })

export type CareContextRepresentation = typeof CareContextRepresentationSchema.infer

export const ConsentAcknowledgementSchema = type({
  consentId: 'string',
  status: "'OK' | 'UNKNOWN'",
}).configure({ ref: 'ConsentAcknowledgement' })

export type ConsentAcknowledgement = typeof ConsentAcknowledgementSchema.infer

export const TimestampSchemaSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)
  .describe('Date time format in UTC, includes miliseconds YYYY-MM-DDThh:mm:ss.vZ')
  .configure({ ref: 'TimestampSchema' })

export type TimestampSchema = typeof TimestampSchemaSchema.infer

export const ConsentFetchRequestSchema = type({
  consentId: 'string',
  requestId: type('string.uuid').describe('a nonce, unique for each HTTP request'),
  timestamp: TimestampSchemaSchema,
}).configure({ ref: 'ConsentFetchRequest' })

export type ConsentFetchRequest = typeof ConsentFetchRequestSchema.infer

export const ConsentManagerPatientIDSchema = type({ id: 'string' }).configure({
  ref: 'ConsentManagerPatientID',
})

export type ConsentManagerPatientID = typeof ConsentManagerPatientIDSchema.infer

export const HITypeEnumSchema = type(
  "'OPConsultation' | 'Prescription' | 'DischargeSummary' | 'DiagnosticReport'",
).configure({ ref: 'HITypeEnum' })

export type HITypeEnum = typeof HITypeEnumSchema.infer

export const OrganizationRepresentationSchema = type({ id: 'string' }).configure({
  ref: 'OrganizationRepresentation',
})

export type OrganizationRepresentation = typeof OrganizationRepresentationSchema.infer

export const PermissionSchema = type({
  accessMode: "'VIEW' | 'STORE' | 'QUERY' | 'STREAM'",
  dataEraseAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  dateRange: type({
    from: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    to: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  }),
  frequency: type({
    'repeats?': 'number.integer',
    'unit?': "'HOUR' | 'WEEK' | 'DAY' | 'MONTH' | 'YEAR'",
    'value?': 'number.integer',
  }),
}).configure({ ref: 'Permission' })

export type Permission = typeof PermissionSchema.infer

export const UsePurposeSchema = type({
  code: type('string').describe('From the fixed set, documented at refUri'),
  'refUri?': 'string.url',
  text: 'string',
}).configure({ ref: 'UsePurpose' })

export type UsePurpose = typeof UsePurposeSchema.infer

export const RequesterSchema = type({
  'identifier?': type({ 'system?': 'string', type: 'string', value: 'string' }),
  name: 'string',
}).configure({ ref: 'Requester' })

export type Requester = typeof RequesterSchema.infer

export const ConsentRequestSchema = type({
  consent: type({
    'careContexts?': type(CareContextDefinitionSchema).array(),
    hiTypes: type(HITypeEnumSchema).array(),
    'hip?': type(OrganizationRepresentationSchema).and('unknown'),
    hiu: type(OrganizationRepresentationSchema).and('unknown'),
    patient: type(ConsentManagerPatientIDSchema).and('unknown'),
    permission: PermissionSchema,
    purpose: UsePurposeSchema,
    requester: RequesterSchema,
    consentNotificationUrl: 'unknown',
  }),
  requestId: type('string.uuid').describe('a nonce, unique for each HTTP request.'),
  timestamp: TimestampSchemaSchema,
}).configure({ ref: 'ConsentRequest' })

export type ConsentRequest = typeof ConsentRequestSchema.infer

export const ConsentRequestStatusRequestSchema = type({
  consentRequestId: 'string',
  requestId: type('string.uuid').describe('a nonce, unique for each HTTP request'),
  timestamp: TimestampSchemaSchema,
}).configure({ ref: 'ConsentRequestStatusRequest' })

export type ConsentRequestStatusRequest = typeof ConsentRequestStatusRequestSchema.infer

export const DateRangeSchema = type({
  from: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  to: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).configure({ ref: 'DateRange' })

export type DateRange = typeof DateRangeSchema.infer

export const ErrorSchema = type({ code: '1000 | 10001', message: 'string' }).configure({
  ref: 'Error',
})

export type Error = typeof ErrorSchema.infer

export const ErrorResponseSchema = type({ 'error?': ErrorSchema }).configure({
  ref: 'ErrorResponse',
})

export type ErrorResponse = typeof ErrorResponseSchema.infer

export const RequestReferenceSchema = type({
  requestId: type('string.uuid').describe('the requestId that was passed'),
}).configure({ ref: 'RequestReference' })

export type RequestReference = typeof RequestReferenceSchema.infer

export const HIPConsentNotificationResponseSchema = type({
  'acknowledgement?': ConsentAcknowledgementSchema,
  'error?': ErrorSchema,
  requestId: type('string.uuid').describe('a nonce, unique for each HTTP request'),
  resp: RequestReferenceSchema,
  timestamp: TimestampSchemaSchema,
}).configure({ ref: 'HIPConsentNotificationResponse' })

export type HIPConsentNotificationResponse = typeof HIPConsentNotificationResponseSchema.infer

export const HIPHealthInformationRequestAcknowledgementSchema = type({
  'error?': ErrorSchema,
  'hiRequest?': type({ sessionStatus: "'ACKNOWLEDGED'", transactionId: 'string.uuid' }),
  requestId: type('string.uuid').describe('a nonce, unique for each HTTP request'),
  resp: RequestReferenceSchema,
  timestamp: TimestampSchemaSchema,
}).configure({ ref: 'HIPHealthInformationRequestAcknowledgement' })

export type HIPHealthInformationRequestAcknowledgement =
  typeof HIPHealthInformationRequestAcknowledgementSchema.infer

export const ConsentSchema = type({ id: 'string' }).configure({ ref: 'consent' })

export type Consent = typeof ConsentSchema.infer

export const KeyObjectSchema = type({
  expiry: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  keyValue: 'string',
  parameters: 'string',
}).configure({ ref: 'KeyObject' })

export type KeyObject = typeof KeyObjectSchema.infer

export const KeyMaterialSchema = type({
  cryptoAlg: 'string',
  curve: 'string',
  dhPublicKey: KeyObjectSchema,
  nonce: 'string',
}).configure({ ref: 'keyMaterial' })

export type KeyMaterial = typeof KeyMaterialSchema.infer

export const UuidSchemaSchema = type('string.uuid').configure({ ref: 'UuidSchema' })

export type UuidSchema = typeof UuidSchemaSchema.infer

export const HIRequestSchema = type({
  hiRequest: type({
    consent: ConsentSchema,
    dataPushUrl: 'string',
    dateRange: DateRangeSchema,
    keyMaterial: KeyMaterialSchema,
  }),
  requestId: UuidSchemaSchema,
  timestamp: TimestampSchemaSchema,
}).configure({ ref: 'HIRequest' })

export type HIRequest = typeof HIRequestSchema.infer

export const HIUConsentNotificationResponseSchema = type({
  'acknowledgement?': type(ConsentAcknowledgementSchema).array(),
  'error?': ErrorSchema,
  requestId: type('string.uuid').describe('a nonce, unique for each HTTP request'),
  resp: RequestReferenceSchema,
  timestamp: TimestampSchemaSchema,
}).configure({ ref: 'HIUConsentNotificationResponse' })

export type HIUConsentNotificationResponse = typeof HIUConsentNotificationResponseSchema.infer

export const HIUSubscriptionNotificationAcknowledgmentSchema = type({
  'acknowledgement?': type({ eventId: 'string', status: "'OK'" }),
  'error?': ErrorSchema,
  requestId: type('string.uuid').describe('a nonce, unique for each HTTP request'),
  resp: RequestReferenceSchema,
  timestamp: TimestampSchemaSchema,
}).configure({ ref: 'HIUSubscriptionNotificationAcknowledgment' })

export type HIUSubscriptionNotificationAcknowledgment =
  typeof HIUSubscriptionNotificationAcknowledgmentSchema.infer

export const HIUSubscriptionRequestNotificationAcknowledgementSchema = type({
  'acknowledgement?': type({ status: "'OK'", subscriptionRequestId: 'string' }),
  'error?': ErrorSchema,
  requestId: type('string.uuid').describe('a nonce, unique for each HTTP request'),
  resp: RequestReferenceSchema,
  timestamp: TimestampSchemaSchema,
}).configure({ ref: 'HIUSubscriptionRequestNotificationAcknowledgement' })

export type HIUSubscriptionRequestNotificationAcknowledgement =
  typeof HIUSubscriptionRequestNotificationAcknowledgementSchema.infer

export const HealthInformationNotificationSchema = type({
  notification: type({
    consentId: UuidSchemaSchema,
    doneAt: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    notifier: type({ id: 'string', type: "'HIU' | 'HIP'" }),
    statusNotification: type({
      hipId: 'string',
      sessionStatus: "'TRANSFERRED' | 'FAILED'",
      'statusResponses?': type(
        type({
          careContextReference: 'string',
          'description?': 'string',
          hiStatus: "'DELIVERED' | 'OK' | 'ERRORED'",
        }),
      ).array(),
    }),
    transactionId: UuidSchemaSchema,
  }),
  requestId: type('string.uuid').describe('a nonce, unique for each HTTP request.'),
  timestamp: TimestampSchemaSchema,
}).configure({ ref: 'HealthInformationNotification' })

export type HealthInformationNotification = typeof HealthInformationNotificationSchema.infer

export const HeartbeatResponseSchema = type({
  'error?': ErrorSchema,
  'status?': "'UP' | 'DOWN'",
  'timestamp?': TimestampSchemaSchema,
}).configure({ ref: 'HeartbeatResponse' })

export type HeartbeatResponse = typeof HeartbeatResponseSchema.infer

export const IdentifierTypeSchema = type("'MOBILE' | 'MR'").configure({ ref: 'IdentifierType' })

export type IdentifierType = typeof IdentifierTypeSchema.infer

export const IdentifierSchema = type({ type: IdentifierTypeSchema, value: 'string' }).configure({
  ref: 'Identifier',
})

export type Identifier = typeof IdentifierSchema.infer

export const MetaSchema = type({
  'communicationExpiry?': 'string',
  'communicationHint?': 'string',
  communicationMedium: "'MOBILE' | 'EMAIL'",
}).configure({ ref: 'Meta' })

export type Meta = typeof MetaSchema.infer

export const PatientGenderSchema = type("'M' | 'F' | 'O' | 'U'").configure({ ref: 'PatientGender' })

export type PatientGender = typeof PatientGenderSchema.infer

export const PatientDemographicSchema = type({
  dateOfBirth: type('string').describe('date of birth in YYYY-MM-DD format.'),
  gender: PatientGenderSchema,
  'identifier?': AuthConfirmIdentifierSchema,
  name: 'string',
})
  .describe('Demographic details must be same as registered')
  .configure({ ref: 'PatientDemographic' })

export type PatientDemographic = typeof PatientDemographicSchema.infer

export const PatientAuthConfirmRequestSchema = type({
  credential: type({ 'authCode?': 'string', 'demographic?': PatientDemographicSchema }).describe(
    'note, demographic details are only required for demographic verfication.',
  ),
  requestId: type('string.uuid').describe('a nonce, unique for each HTTP request'),
  timestamp: TimestampSchemaSchema,
  transactionId: 'string',
}).configure({ ref: 'PatientAuthConfirmRequest' })

export type PatientAuthConfirmRequest = typeof PatientAuthConfirmRequestSchema.infer

export const PatientAuthPurposeSchema = type("'LINK' | 'KYC' | 'KYC_AND_LINK'")
  .describe('what is the purpose of user auth')
  .configure({ ref: 'PatientAuthPurpose' })

export type PatientAuthPurpose = typeof PatientAuthPurposeSchema.infer

export const PatientAuthRequesterSchema = type({ id: 'string', type: "'HIP' | 'HIU'" })
  .describe('identification of requester')
  .configure({ ref: 'PatientAuthRequester' })

export type PatientAuthRequester = typeof PatientAuthRequesterSchema.infer

export const PatientAuthInitRequestSchema = type({
  query: type({
    'authMode?': AuthenticationModeSchema,
    id: type('string').describe('id  of the patient understood by the CM'),
    purpose: PatientAuthPurposeSchema,
    requester: PatientAuthRequesterSchema,
  }),
  requestId: type('string.uuid').describe('a nonce, unique for each HTTP request'),
  timestamp: TimestampSchemaSchema,
}).configure({ ref: 'PatientAuthInitRequest' })

export type PatientAuthInitRequest = typeof PatientAuthInitRequestSchema.infer

export const PatientAuthModeQueryRequestSchema = type({
  query: type({
    id: 'string',
    purpose: PatientAuthPurposeSchema,
    requester: type({ id: 'string', type: "'HIP' | 'HIU'" }),
  }),
  requestId: type('string.uuid').describe('a nonce, unique for each HTTP request'),
  timestamp: TimestampSchemaSchema,
}).configure({ ref: 'PatientAuthModeQueryRequest' })

export type PatientAuthModeQueryRequest = typeof PatientAuthModeQueryRequestSchema.infer

export const PatientAuthNotificationAcknowledgementSchema = type({
  'acknowledgement?': type({ status: "'OK'" }),
  'error?': ErrorSchema,
  requestId: type('string.uuid').describe('a nonce, unique for each HTTP request'),
  resp: RequestReferenceSchema,
  timestamp: TimestampSchemaSchema,
}).configure({ ref: 'PatientAuthNotificationAcknowledgement' })

export type PatientAuthNotificationAcknowledgement =
  typeof PatientAuthNotificationAcknowledgementSchema.infer

export const PatientCareContextLinkSchema = type({
  accessToken: type('string').describe(
    'AccessToken fetched in the user auth process for the purpose specified',
  ),
  patient: type({
    careContexts: type(CareContextRepresentationSchema).array(),
    display: 'string',
    referenceNumber: type('string').describe('patient reference id at HIP'),
  }),
}).configure({ ref: 'PatientCareContextLink' })

export type PatientCareContextLink = typeof PatientCareContextLinkSchema.infer

export const PatientCareContextLinkRequestSchema = type({
  link: PatientCareContextLinkSchema,
  requestId: type('string.uuid').describe('a nonce, unique for each HTTP request'),
  timestamp: TimestampSchemaSchema,
}).configure({ ref: 'PatientCareContextLinkRequest' })

export type PatientCareContextLinkRequest = typeof PatientCareContextLinkRequestSchema.infer

export const PatientRepresentationSchema = type({
  careContexts: type(CareContextRepresentationSchema).array(),
  display: 'string',
  'matchedBy?': type(IdentifierTypeSchema).array(),
  referenceNumber: 'string',
}).configure({ ref: 'PatientRepresentation' })

export type PatientRepresentation = typeof PatientRepresentationSchema.infer

export const PatientDiscoveryResultSchema = type({
  'error?': ErrorSchema,
  'patient?': PatientRepresentationSchema,
  requestId: type('string.uuid').describe('a nonce, unique for each HTTP request'),
  resp: RequestReferenceSchema,
  timestamp: TimestampSchemaSchema,
  transactionId: 'string.uuid',
}).configure({ ref: 'PatientDiscoveryResult' })

export type PatientDiscoveryResult = typeof PatientDiscoveryResultSchema.infer

export const PatientIdentificationRequestSchema = type({
  query: type({
    patient: type({ id: 'string' }),
    requester: type({ id: 'string', type: "'HIU' | 'HIP'" }),
  }),
  requestId: type('string.uuid').describe('a nonce, unique for each HTTP request'),
  timestamp: TimestampSchemaSchema,
}).configure({ ref: 'PatientIdentificationRequest' })

export type PatientIdentificationRequest = typeof PatientIdentificationRequestSchema.infer

export const PatientLinkReferenceResultSchema = type({
  'error?': ErrorSchema,
  'link?': type({
    authenticationType: "'DIRECT' | 'MEDIATED'",
    'meta?': MetaSchema,
    referenceNumber: 'string',
  }),
  requestId: type('string.uuid').describe('a nonce, unique for each HTTP request'),
  resp: RequestReferenceSchema,
  timestamp: TimestampSchemaSchema,
  transactionId: UuidSchemaSchema,
}).configure({ ref: 'PatientLinkReferenceResult' })

export type PatientLinkReferenceResult = typeof PatientLinkReferenceResultSchema.infer

export const PatientLinkResultSchema = type({
  'error?': ErrorSchema,
  'patient?': type({
    careContexts: type(CareContextRepresentationSchema).array(),
    display: 'string',
    referenceNumber: 'string',
  }),
  requestId: type('string.uuid').describe('a nonce, unique for each HTTP request'),
  resp: RequestReferenceSchema,
  timestamp: TimestampSchemaSchema,
}).configure({ ref: 'PatientLinkResult' })

export type PatientLinkResult = typeof PatientLinkResultSchema.infer

export const ShareProfileAcknowledgementSchema = type({
  healthId: 'string',
  status: "'SUCCESS' | 'FAILURE'",
}).configure({ ref: 'ShareProfileAcknowledgement' })

export type ShareProfileAcknowledgement = typeof ShareProfileAcknowledgementSchema.infer

export const ShareProfileResultSchema = type({
  acknowledgement: ShareProfileAcknowledgementSchema,
  'error?': ErrorSchema,
  requestId: type('string.uuid').describe('a nonce, unique for each HTTP request'),
  resp: RequestReferenceSchema,
  timestamp: TimestampSchemaSchema,
}).configure({ ref: 'ShareProfileResult' })

export type ShareProfileResult = typeof ShareProfileResultSchema.infer

export const SubscriptionCategorySchema = type("'LINK'").configure({ ref: 'SubscriptionCategory' })

export type SubscriptionCategory = typeof SubscriptionCategorySchema.infer

export const SubscriptionPeriodSchema = type({
  from: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  to: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).configure({ ref: 'SubscriptionPeriod' })

export type SubscriptionPeriod = typeof SubscriptionPeriodSchema.infer

export const SubscriptionRequestSchema = type({
  requestId: type('string.uuid').describe('a nonce, unique for each HTTP request.'),
  subscription: type({
    categories: type(SubscriptionCategorySchema).array(),
    'hips?': type(OrganizationRepresentationSchema).array(),
    hiu: OrganizationRepresentationSchema,
    patient: ConsentManagerPatientIDSchema,
    period: SubscriptionPeriodSchema,
    purpose: UsePurposeSchema,
  }),
  timestamp: TimestampSchemaSchema,
}).configure({ ref: 'SubscriptionRequest' })

export type SubscriptionRequest = typeof SubscriptionRequestSchema.infer

export const ConsentIdParamsSchema = resolver(type('string.uuid'))
export const ConsentRequestIdParamsSchema = resolver(type('string.uuid'))
export const LinkRefNumberParamsSchema = resolver(UuidSchemaSchema)
export const AuthorizationParamsSchema = resolver(type('string'))
