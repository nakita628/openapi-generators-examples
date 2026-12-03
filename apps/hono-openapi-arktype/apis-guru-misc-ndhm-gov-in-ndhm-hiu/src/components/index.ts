import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const TimestampSchemaSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)
  .describe('Date time format in UTC, includes miliseconds YYYY-MM-DDThh:mm:ss.vZ')
  .configure({ ref: 'TimestampSchema' })

export type TimestampSchema = typeof TimestampSchemaSchema.infer

export const PatientAuthPurposeSchema = type("'LINK' | 'KYC' | 'KYC_AND_LINK'")
  .describe('what is the purpose of user auth')
  .configure({ ref: 'PatientAuthPurpose' })

export type PatientAuthPurpose = typeof PatientAuthPurposeSchema.infer

export const PatientAuthRequesterSchema = type({ id: 'string', type: "'HIP' | 'HIU'" })
  .describe('identification of requester')
  .configure({ ref: 'PatientAuthRequester' })

export type PatientAuthRequester = typeof PatientAuthRequesterSchema.infer

export const AccessTokenValiditySchema = type({
  expiry: TimestampSchemaSchema,
  limit: type('number.integer').describe('number of times, the token can be used'),
  purpose: PatientAuthPurposeSchema,
  requester: PatientAuthRequesterSchema,
}).configure({ ref: 'AccessTokenValidity' })

export type AccessTokenValidity = typeof AccessTokenValiditySchema.infer

export const AuthConfirmIdentifierTypeSchema = type("'MOBILE'").configure({
  ref: 'AuthConfirmIdentifierType',
})

export type AuthConfirmIdentifierType = typeof AuthConfirmIdentifierTypeSchema.infer

export const AuthConfirmIdentifierSchema = type({
  type: AuthConfirmIdentifierTypeSchema,
  value: 'string',
}).configure({ ref: 'AuthConfirmIdentifier' })

export type AuthConfirmIdentifier = typeof AuthConfirmIdentifierSchema.infer

export const AuthMetaSchema = type({ 'expiry?': 'string', 'hint?': 'string' }).configure({
  ref: 'AuthMeta',
})

export type AuthMeta = typeof AuthMetaSchema.infer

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

export const CertificateOrKeyGetSchemaSchema = type({
  'alg?': 'string',
  'e?': 'string',
  'kid?': 'string',
  'kty?': 'string',
  'n?': 'string',
  'use?': 'string',
  'x5c?': type(type('string').describe('A PKIX certificate [RFC5280]')).array(),
  'x5t?': 'string',
  'x5t#S256?': 'string',
}).configure({ ref: 'CertificateOrKeyGetSchema' })

export type CertificateOrKeyGetSchema = typeof CertificateOrKeyGetSchemaSchema.infer

export const CertsSchema = type({
  'keys?': type(CertificateOrKeyGetSchemaSchema).array(),
}).configure({ ref: 'Certs' })

export type Certs = typeof CertsSchema.infer

export const ConsentAcknowledgementSchema = type({
  consentId: 'string',
  status: "'OK' | 'UNKNOWN'",
}).configure({ ref: 'ConsentAcknowledgement' })

export type ConsentAcknowledgement = typeof ConsentAcknowledgementSchema.infer

export const ConsentArtefactReferenceSchema = type({ id: 'string' }).configure({
  ref: 'ConsentArtefactReference',
})

export type ConsentArtefactReference = typeof ConsentArtefactReferenceSchema.infer

export const OrganizationRepresentationSchema = type({ id: 'string' }).configure({
  ref: 'OrganizationRepresentation',
})

export type OrganizationRepresentation = typeof OrganizationRepresentationSchema.infer

export const HITypeEnumSchema = type(
  "'OPConsultation' | 'Prescription' | 'DischargeSummary' | 'DiagnosticReport'",
).configure({ ref: 'HITypeEnum' })

export type HITypeEnum = typeof HITypeEnumSchema.infer

export const ConsentManagerPatientIDSchema = type({ id: 'string' }).configure({
  ref: 'ConsentManagerPatientID',
})

export type ConsentManagerPatientID = typeof ConsentManagerPatientIDSchema.infer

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
    repeats: 'number.integer',
    unit: "'HOUR' | 'WEEK' | 'DAY' | 'MONTH' | 'YEAR'",
    value: 'number.integer',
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

export const ConsentStatusSchema = type(
  "'GRANTED' | 'EXPIRED' | 'DENIED' | 'REQUESTED' | 'REVOKED'",
).configure({ ref: 'ConsentStatus' })

export type ConsentStatus = typeof ConsentStatusSchema.infer

export const ErrorSchema = type({ code: '1000 | 10001', message: 'string' }).configure({
  ref: 'Error',
})

export type Error = typeof ErrorSchema.infer

export const RequestReferenceSchema = type({
  requestId: type('string.uuid').describe('the requestId that was passed'),
}).configure({ ref: 'RequestReference' })

export type RequestReference = typeof RequestReferenceSchema.infer

export const ConsentArtefactResponseSchema = type({
  'consent?': type({
    consentDetail: type({
      careContexts: type(
        type({ careContextReference: 'string', patientReference: 'string' }),
      ).array(),
      consentId: 'string.uuid',
      consentManager: type(OrganizationRepresentationSchema).and('unknown'),
      createdAt: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      hiTypes: type(HITypeEnumSchema).array(),
      hip: type(OrganizationRepresentationSchema).and('unknown'),
      hiu: type(OrganizationRepresentationSchema).and('unknown'),
      patient: ConsentManagerPatientIDSchema,
      permission: PermissionSchema,
      purpose: UsePurposeSchema,
      requester: RequesterSchema,
      'schemaVersion?': 'string',
    }),
    signature: 'string',
    status: ConsentStatusSchema,
  }),
  'error?': ErrorSchema,
  requestId: type('string.uuid').describe('a nonce, unique for each HTTP request'),
  resp: RequestReferenceSchema,
  timestamp: TimestampSchemaSchema,
}).configure({ ref: 'ConsentArtefactResponse' })

export type ConsentArtefactResponse = typeof ConsentArtefactResponseSchema.infer

export const ConsentFetchRequestSchema = type({
  consentId: 'string',
  requestId: type('string.uuid').describe('a nonce, unique for each HTTP request'),
  timestamp: TimestampSchemaSchema,
}).configure({ ref: 'ConsentFetchRequest' })

export type ConsentFetchRequest = typeof ConsentFetchRequestSchema.infer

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

export const ConsentRequestInitResponseSchema = type({
  'consentRequest?': type({
    id: type('string.uuid').describe('id of the consent-request created'),
  }),
  'error?': ErrorSchema,
  requestId: type('string.uuid').describe('a nonce, unique for each HTTP request'),
  resp: RequestReferenceSchema,
  timestamp: TimestampSchemaSchema,
}).configure({ ref: 'ConsentRequestInitResponse' })

export type ConsentRequestInitResponse = typeof ConsentRequestInitResponseSchema.infer

export const ConsentRequestStatusRequestSchema = type({
  consentRequestId: 'string',
  requestId: type('string.uuid').describe('a nonce, unique for each HTTP request'),
  timestamp: TimestampSchemaSchema,
}).configure({ ref: 'ConsentRequestStatusRequest' })

export type ConsentRequestStatusRequest = typeof ConsentRequestStatusRequestSchema.infer

export const EntryContentSchema = type({
  careContextReference: type('string').describe('care context reference number.'),
  checksum: type('string').describe('Md5 checksum of the content before encryption'),
  content: type('string').describe('Encrypted content'),
  media: type("'application/fhir+json'").describe('mimetype of the content.'),
}).configure({ ref: 'EntryContent' })

export type EntryContent = typeof EntryContentSchema.infer

export const EntryLinkSchema = type({
  careContextReference: type('string').describe('care context reference number.'),
  checksum: type('string').describe('Md5 checksum of the content before encryption'),
  link: type('string').describe('Encrypted content'),
  media: type("'application/fhir+json'").describe('mimetype of the content.'),
}).configure({ ref: 'EntryLink' })

export type EntryLink = typeof EntryLinkSchema.infer

export const KeyObjectSchema = type({
  expiry: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  keyValue: 'string',
  parameters: 'string',
}).configure({ ref: 'keyObject' })

export type KeyObject = typeof KeyObjectSchema.infer

export const KeyMaterialSchema = type({
  cryptoAlg: 'string',
  curve: 'string',
  dhPublicKey: KeyObjectSchema,
  nonce: 'string',
}).configure({ ref: 'KeyMaterial' })

export type KeyMaterial = typeof KeyMaterialSchema.infer

export const DataNotificationSchema = type({
  entries: type(type(EntryContentSchema).or(EntryLinkSchema)).array(),
  keyMaterial: KeyMaterialSchema,
  pageCount: type('number.integer').describe('Total number of pages.'),
  pageNumber: type('number.integer').describe('Current page number.'),
  transactionId: type('string.uuid').describe('Transaction Id issued when data requested.'),
}).configure({ ref: 'DataNotification' })

export type DataNotification = typeof DataNotificationSchema.infer

export const DateRangeSchema = type({
  from: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  to: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).configure({ ref: 'DateRange' })

export type DateRange = typeof DateRangeSchema.infer

export const ErrorResponseSchema = type({ 'error?': ErrorSchema }).configure({
  ref: 'ErrorResponse',
})

export type ErrorResponse = typeof ErrorResponseSchema.infer

export const EventCategoryDetailSchema = type({
  careContext: CareContextDefinitionSchema,
  hiTypes: type(HITypeEnumSchema).array(),
}).configure({ ref: 'EventCategoryDetail' })

export type EventCategoryDetail = typeof EventCategoryDetailSchema.infer

export const ConsentSchema = type({ id: 'string' }).configure({ ref: 'consent' })

export type Consent = typeof ConsentSchema.infer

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

export const HIUConsentNotificationEventSchema = type({
  notification: type({
    'consentArtefacts?': type(ConsentArtefactReferenceSchema)
      .array()
      .describe(
        'if the status is GRANTED or REVOKED, then the consentArtefact references (Ids) must be specified.',
      ),
    consentRequestId: 'string',
    status: ConsentStatusSchema,
  }),
  requestId: type('string.uuid').describe('a nonce, unique for each HTTP request'),
  timestamp: TimestampSchemaSchema,
}).configure({ ref: 'HIUConsentNotificationEvent' })

export type HIUConsentNotificationEvent = typeof HIUConsentNotificationEventSchema.infer

export const HIUConsentNotificationResponseSchema = type({
  'acknowledgement?': type(ConsentAcknowledgementSchema).array(),
  'error?': ErrorSchema,
  requestId: type('string.uuid').describe('a nonce, unique for each HTTP request'),
  resp: RequestReferenceSchema,
  timestamp: TimestampSchemaSchema,
}).configure({ ref: 'HIUConsentNotificationResponse' })

export type HIUConsentNotificationResponse = typeof HIUConsentNotificationResponseSchema.infer

export const HIUConsentRequestStatusSchema = type({
  'consentRequest?': type({
    consentArtefacts: type(ConsentArtefactReferenceSchema).array(),
    id: 'string',
    status: ConsentStatusSchema,
  }),
  'error?': ErrorSchema,
  requestId: type('string.uuid').describe('a nonce, unique for each HTTP request'),
  resp: RequestReferenceSchema,
  timestamp: TimestampSchemaSchema,
}).configure({ ref: 'HIUConsentRequestStatus' })

export type HIUConsentRequestStatus = typeof HIUConsentRequestStatusSchema.infer

export const HIUHealthInformationRequestResponseSchema = type({
  'error?': ErrorSchema,
  'hiRequest?': type({
    sessionStatus: "'REQUESTED' | 'ACKNOWLEDGED'",
    transactionId: UuidSchemaSchema,
  }),
  requestId: UuidSchemaSchema,
  resp: RequestReferenceSchema,
  timestamp: TimestampSchemaSchema,
}).configure({ ref: 'HIUHealthInformationRequestResponse' })

export type HIUHealthInformationRequestResponse =
  typeof HIUHealthInformationRequestResponseSchema.infer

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

export const HIUSubscriptionContextSchema = type({
  categories: type(SubscriptionCategorySchema).array(),
  'hip?': OrganizationRepresentationSchema,
  period: SubscriptionPeriodSchema,
}).configure({ ref: 'HIUSubscriptionContext' })

export type HIUSubscriptionContext = typeof HIUSubscriptionContextSchema.infer

export const HIUSubscriptionSchema = type({
  hiu: OrganizationRepresentationSchema,
  id: 'string',
  patient: ConsentManagerPatientIDSchema,
  sources: type(HIUSubscriptionContextSchema).array(),
}).configure({ ref: 'HIUSubscription' })

export type HIUSubscription = typeof HIUSubscriptionSchema.infer

export const HIUSubscriptionEventContentSchema = type({
  context: type(EventCategoryDetailSchema).array(),
  hip: OrganizationRepresentationSchema,
  patient: ConsentManagerPatientIDSchema,
}).configure({ ref: 'HIUSubscriptionEventContent' })

export type HIUSubscriptionEventContent = typeof HIUSubscriptionEventContentSchema.infer

export const HIUSubscriptionNotificationSchema = type({
  event: type({
    category: SubscriptionCategorySchema,
    content: HIUSubscriptionEventContentSchema,
    id: UuidSchemaSchema,
    published: TimestampSchemaSchema,
    subscriptionId: 'string',
  }),
  requestId: type('string.uuid').describe('a nonce, unique for each HTTP request'),
  timestamp: TimestampSchemaSchema,
}).configure({ ref: 'HIUSubscriptionNotification' })

export type HIUSubscriptionNotification = typeof HIUSubscriptionNotificationSchema.infer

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

export const HIUSubscriptionRequestReceiptSchema = type({
  'error?': ErrorSchema,
  requestId: type('string.uuid').describe('a nonce, unique for each HTTP request'),
  resp: RequestReferenceSchema,
  'subscriptionRequest?': type({
    id: type('string.uuid').describe('id of the consent-request created'),
  }),
  timestamp: TimestampSchemaSchema,
}).configure({ ref: 'HIUSubscriptionRequestReceipt' })

export type HIUSubscriptionRequestReceipt = typeof HIUSubscriptionRequestReceiptSchema.infer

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
  status: "'UP' | 'DOWN'",
  timestamp: TimestampSchemaSchema,
}).configure({ ref: 'HeartbeatResponse' })

export type HeartbeatResponse = typeof HeartbeatResponseSchema.infer

export const IdentifierTypeSchema = type(
  "'MOBILE' | 'MR' | 'NDHM_HEALTH_NUMBER' | 'HEALTH_ID'",
).configure({ ref: 'IdentifierType' })

export type IdentifierType = typeof IdentifierTypeSchema.infer

export const IdentifierSchema = type({
  'type?': IdentifierTypeSchema,
  'value?': 'string',
}).configure({ ref: 'Identifier' })

export type Identifier = typeof IdentifierSchema.infer

export const OpenIdConfigurationSchema = type({ 'jwks_uri?': 'string.url' }).configure({
  ref: 'OpenIdConfiguration',
})

export type OpenIdConfiguration = typeof OpenIdConfigurationSchema.infer

export const PatientAddressSchema = type({
  'district?': 'string',
  'line?': 'string',
  'pincode?': 'string',
  'state?': 'string',
}).configure({ ref: 'PatientAddress' })

export type PatientAddress = typeof PatientAddressSchema.infer

export const PatientGenderSchema = type("'M' | 'F' | 'O' | 'U'").configure({ ref: 'PatientGender' })

export type PatientGender = typeof PatientGenderSchema.infer

export const PatientDemographicSchema = type({
  dateOfBirth: type('string').describe('date of birth in YYYY-MM-DD format.'),
  gender: PatientGenderSchema,
  'identifier?': AuthConfirmIdentifierSchema,
  name: 'string',
})
  .describe(
    'Demographic details are only required for demographic auth at this point. Demographic details must be same as registered',
  )
  .configure({ ref: 'PatientDemographic' })

export type PatientDemographic = typeof PatientDemographicSchema.infer

export const PatientAuthConfirmRequestSchema = type({
  credential: type({ 'authCode?': 'string', 'demographic?': PatientDemographicSchema }).describe(
    'note, demographic details are only required for demographic auth at this point.',
  ),
  requestId: type('string.uuid').describe('a nonce, unique for each HTTP request'),
  timestamp: TimestampSchemaSchema,
  transactionId: 'string',
}).configure({ ref: 'PatientAuthConfirmRequest' })

export type PatientAuthConfirmRequest = typeof PatientAuthConfirmRequestSchema.infer

export const PatientDemographicResponseSchema = type({
  'address?': PatientAddressSchema,
  gender: PatientGenderSchema,
  id: type('string').describe('PHR Identifier of patient at consent manager'),
  'identifiers?': type(IdentifierSchema).array(),
  name: 'string',
  yearOfBirth: 'number.integer',
}).configure({ ref: 'PatientDemographicResponse' })

export type PatientDemographicResponse = typeof PatientDemographicResponseSchema.infer

export const PatientAuthConfirmResponseSchema = type({
  'auth?': type({
    'accessToken?': type('string').describe(
      'access token for initialization of subsequent action.',
    ),
    'patient?': PatientDemographicResponseSchema,
    'validity?': AccessTokenValiditySchema,
  }).describe(
    'depending on the purpose of auth, as specified in /auth/init, the response may include the following \n  1. LINK - only returns **accessToken**\n  2. KYC - only returns **patient**\n  3. KYC_AND_LINK - returns both **accessToken** and **patient**\n',
  ),
  'error?': ErrorSchema,
  requestId: type('string.uuid').describe('a nonce, unique for each HTTP request'),
  resp: RequestReferenceSchema,
  timestamp: TimestampSchemaSchema,
}).configure({ ref: 'PatientAuthConfirmResponse' })

export type PatientAuthConfirmResponse = typeof PatientAuthConfirmResponseSchema.infer

export const PatientAuthInitRequestSchema = type({
  query: type({
    'authMode?': AuthenticationModeSchema,
    id: type('string').describe('id  of the patient understood by the CM'),
    purpose: PatientAuthPurposeSchema,
    requester: type({ id: 'string', type: "'HIP' | 'HIU'" }).describe(
      'identification of requester',
    ),
  }),
  requestId: type('string.uuid').describe('a nonce, unique for each HTTP request'),
  timestamp: TimestampSchemaSchema,
}).configure({ ref: 'PatientAuthInitRequest' })

export type PatientAuthInitRequest = typeof PatientAuthInitRequestSchema.infer

export const PatientAuthInitResponseSchema = type({
  'auth?': type({
    'meta?': AuthMetaSchema,
    mode: AuthenticationModeSchema,
    transactionId: 'string',
  }),
  'error?': ErrorSchema,
  requestId: type('string.uuid').describe('a nonce, unique for each HTTP request'),
  resp: RequestReferenceSchema,
  timestamp: TimestampSchemaSchema,
}).configure({ ref: 'PatientAuthInitResponse' })

export type PatientAuthInitResponse = typeof PatientAuthInitResponseSchema.infer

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

export const PatientAuthModeQueryResponseSchema = type({
  'auth?': type({
    modes: type(AuthenticationModeSchema).array(),
    purpose: PatientAuthPurposeSchema,
  }),
  'error?': ErrorSchema,
  requestId: type('string.uuid').describe('a nonce, unique for each HTTP request'),
  resp: RequestReferenceSchema,
  timestamp: TimestampSchemaSchema,
}).configure({ ref: 'PatientAuthModeQueryResponse' })

export type PatientAuthModeQueryResponse = typeof PatientAuthModeQueryResponseSchema.infer

export const PatientAuthNotificationSchema = type({
  'auth?': type({
    'accessToken?': type('string').describe(
      'access token for initialization of subsequent action.',
    ),
    'patient?': PatientDemographicResponseSchema,
    status: "'GRANTED' | 'DENIED'",
    transactionId: type('string').describe('transaction id for auth session'),
    'validity?': AccessTokenValiditySchema,
  }).describe(
    'depending on the purpose of auth, as specified in /auth/init, the response may include the following \n  1. LINK - only returns **accessToken**\n  2. KYC - only returns **patient**\n  3. KYC_AND_LINK - returns both **accessToken** and **patient**\n',
  ),
  requestId: type('string.uuid').describe('a nonce, unique for each HTTP request'),
  timestamp: TimestampSchemaSchema,
  transactionId: 'unknown',
}).configure({ ref: 'PatientAuthNotification' })

export type PatientAuthNotification = typeof PatientAuthNotificationSchema.infer

export const PatientAuthNotificationAcknowledgementSchema = type({
  'acknowledgement?': type({ status: "'OK'" }),
  'error?': ErrorSchema,
  requestId: type('string.uuid').describe('a nonce, unique for each HTTP request'),
  resp: RequestReferenceSchema,
  timestamp: TimestampSchemaSchema,
}).configure({ ref: 'PatientAuthNotificationAcknowledgement' })

export type PatientAuthNotificationAcknowledgement =
  typeof PatientAuthNotificationAcknowledgementSchema.infer

export const PatientIdentificationRequestSchema = type({
  query: type({
    patient: type({ id: 'string' }),
    requester: type({ id: 'string', type: "'HIU' | 'HIP'" }),
  }),
  requestId: type('string.uuid').describe('a nonce, unique for each HTTP request'),
  timestamp: TimestampSchemaSchema,
}).configure({ ref: 'PatientIdentificationRequest' })

export type PatientIdentificationRequest = typeof PatientIdentificationRequestSchema.infer

export const PatientIdentificationResponseSchema = type({
  'error?': ErrorSchema,
  'patient?': type({ id: 'string', name: 'string' }),
  requestId: type('string.uuid').describe('a nonce, unique for each HTTP request'),
  resp: RequestReferenceSchema,
  timestamp: TimestampSchemaSchema,
}).configure({ ref: 'PatientIdentificationResponse' })

export type PatientIdentificationResponse = typeof PatientIdentificationResponseSchema.infer

export const SessionRequestSchema = type({ clientId: 'string', clientSecret: 'string' }).configure({
  ref: 'SessionRequest',
})

export type SessionRequest = typeof SessionRequestSchema.infer

export const SessionResponseSchema = type({
  'accessToken?': 'string',
  'expiresIn?': type('number.integer').describe('In Minutes'),
  'refreshExpiresIn?': type('number.integer').describe('In Minutes'),
  'refreshToken?': 'string',
  'tokenType?': 'string',
}).configure({ ref: 'SessionResponse' })

export type SessionResponse = typeof SessionResponseSchema.infer

export const SubscriptionStatusSchema = type("'GRANTED' | 'DENIED'").configure({
  ref: 'SubscriptionStatus',
})

export type SubscriptionStatus = typeof SubscriptionStatusSchema.infer

export const SubscriptionApprovalNotificationSchema = type({
  notification: type({
    status: SubscriptionStatusSchema,
    'subscription?': HIUSubscriptionSchema,
    'subscriptionRequestId?': 'string',
  }),
  requestId: type('string.uuid').describe('a nonce, unique for each HTTP request'),
  timestamp: TimestampSchemaSchema,
}).configure({ ref: 'SubscriptionApprovalNotification' })

export type SubscriptionApprovalNotification = typeof SubscriptionApprovalNotificationSchema.infer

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
export const XCMIDParamsSchema = resolver(type('string'))
export const XHIPIDParamsSchema = resolver(type('string'))
export const XHIUIDParamsSchema = resolver(type('string'))
export const XOriginIDParamsSchema = resolver(type('string'))
export const AuthorizationParamsSchema = resolver(type('string'))
