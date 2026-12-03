import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const TimestampSchemaSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.description('Date time format in UTC, includes miliseconds YYYY-MM-DDThh:mm:ss.vZ'),
)

export type TimestampSchema = v.InferOutput<typeof TimestampSchemaSchema>

export const PatientAuthPurposeSchema = v.pipe(
  v.picklist(['LINK', 'KYC', 'KYC_AND_LINK']),
  v.description('what is the purpose of user auth'),
)

export type PatientAuthPurpose = v.InferOutput<typeof PatientAuthPurposeSchema>

export const PatientAuthRequesterSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.metadata({ examples: [100005] })),
    type: v.picklist(['HIP', 'HIU']),
  }),
  v.description('identification of requester'),
)

export type PatientAuthRequester = v.InferOutput<typeof PatientAuthRequesterSchema>

export const AccessTokenValiditySchema = v.object({
  expiry: TimestampSchemaSchema,
  limit: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('number of times, the token can be used'),
    v.metadata({ examples: ['1'] }),
  ),
  purpose: PatientAuthPurposeSchema,
  requester: PatientAuthRequesterSchema,
})

export type AccessTokenValidity = v.InferOutput<typeof AccessTokenValiditySchema>

export const AuthConfirmIdentifierTypeSchema = v.literal('MOBILE')

export type AuthConfirmIdentifierType = v.InferOutput<typeof AuthConfirmIdentifierTypeSchema>

export const AuthConfirmIdentifierSchema = v.object({
  type: AuthConfirmIdentifierTypeSchema,
  value: v.pipe(v.string(), v.metadata({ examples: ['+919800083232'] })),
})

export type AuthConfirmIdentifier = v.InferOutput<typeof AuthConfirmIdentifierSchema>

export const AuthMetaSchema = v.partial(
  v.object({
    expiry: v.pipe(v.string(), v.metadata({ examples: ['2019-12-30T12:01:55Z'] })),
    hint: v.string(),
  }),
)

export type AuthMeta = v.InferOutput<typeof AuthMetaSchema>

export const AuthenticationModeSchema = v.pipe(
  v.picklist(['MOBILE_OTP', 'DIRECT', 'DEMOGRAPHICS', 'AADHAAR_OTP']),
  v.description(
    'Subjected to CM specific capability\n 1. MOBILE_OTP - for SMS OTP\n 2. DIRECT - for authentication directly with the patient. e.g. Mobile App, SMS\n 3. AADHAAR_OTP - for auth using OTP sent to Aadhaar number\n 4. DEMOGRAPHICS - for auth using demographic verification.\n',
  ),
)

export type AuthenticationMode = v.InferOutput<typeof AuthenticationModeSchema>

export const CareContextDefinitionSchema = v.object({
  careContextReference: v.pipe(v.string(), v.metadata({ examples: ['Episode1'] })),
  patientReference: v.pipe(v.string(), v.metadata({ examples: ['batman@tmh'] })),
})

export type CareContextDefinition = v.InferOutput<typeof CareContextDefinitionSchema>

export const CertificateOrKeyGetSchemaSchema = v.partial(
  v.object({
    alg: v.string(),
    e: v.string(),
    kid: v.string(),
    kty: v.string(),
    n: v.string(),
    use: v.string(),
    x5c: v.array(v.pipe(v.string(), v.description('A PKIX certificate [RFC5280]'))),
    x5t: v.string(),
    'x5t#S256': v.string(),
  }),
)

export type CertificateOrKeyGetSchema = v.InferOutput<typeof CertificateOrKeyGetSchemaSchema>

export const CertsSchema = v.partial(v.object({ keys: v.array(CertificateOrKeyGetSchemaSchema) }))

export type Certs = v.InferOutput<typeof CertsSchema>

export const ConsentAcknowledgementSchema = v.object({
  consentId: v.pipe(v.string(), v.metadata({ examples: ['<consent-artefact-id>'] })),
  status: v.picklist(['OK', 'UNKNOWN']),
})

export type ConsentAcknowledgement = v.InferOutput<typeof ConsentAcknowledgementSchema>

export const ConsentArtefactReferenceSchema = v.object({
  id: v.pipe(v.string(), v.metadata({ examples: ['<consent-artefact-id>'] })),
})

export type ConsentArtefactReference = v.InferOutput<typeof ConsentArtefactReferenceSchema>

export const OrganizationRepresentationSchema = v.object({ id: v.string() })

export type OrganizationRepresentation = v.InferOutput<typeof OrganizationRepresentationSchema>

export const HITypeEnumSchema = v.picklist([
  'OPConsultation',
  'Prescription',
  'DischargeSummary',
  'DiagnosticReport',
])

export type HITypeEnum = v.InferOutput<typeof HITypeEnumSchema>

export const ConsentManagerPatientIDSchema = v.object({
  id: v.pipe(v.string(), v.metadata({ examples: ['hinapatel@ndhm'] })),
})

export type ConsentManagerPatientID = v.InferOutput<typeof ConsentManagerPatientIDSchema>

export const PermissionSchema = v.object({
  accessMode: v.picklist(['VIEW', 'STORE', 'QUERY', 'STREAM']),
  dataEraseAt: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  dateRange: v.object({
    from: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    to: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  frequency: v.object({
    repeats: v.pipe(v.number(), v.integer()),
    unit: v.picklist(['HOUR', 'WEEK', 'DAY', 'MONTH', 'YEAR']),
    value: v.pipe(v.number(), v.integer()),
  }),
})

export type Permission = v.InferOutput<typeof PermissionSchema>

export const UsePurposeSchema = v.object({
  code: v.pipe(v.string(), v.description('From the fixed set, documented at refUri')),
  refUri: v.optional(v.pipe(v.string(), v.url())),
  text: v.string(),
})

export type UsePurpose = v.InferOutput<typeof UsePurposeSchema>

export const RequesterSchema = v.object({
  identifier: v.optional(
    v.object({
      system: v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['https://www.mciindia.org'] })),
      ),
      type: v.pipe(v.string(), v.metadata({ examples: ['REGNO'] })),
      value: v.pipe(v.string(), v.metadata({ examples: ['MH1001'] })),
    }),
  ),
  name: v.pipe(v.string(), v.metadata({ examples: ['Dr. Manju'] })),
})

export type Requester = v.InferOutput<typeof RequesterSchema>

export const ConsentStatusSchema = v.picklist([
  'GRANTED',
  'EXPIRED',
  'DENIED',
  'REQUESTED',
  'REVOKED',
])

export type ConsentStatus = v.InferOutput<typeof ConsentStatusSchema>

export const ErrorSchema = v.object({
  code: v.union([v.literal(1000), v.literal(10001)]),
  message: v.string(),
})

export type Error = v.InferOutput<typeof ErrorSchema>

export const RequestReferenceSchema = v.object({
  requestId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('the requestId that was passed'),
  ),
})

export type RequestReference = v.InferOutput<typeof RequestReferenceSchema>

export const ConsentArtefactResponseSchema = v.object({
  consent: v.optional(
    v.object({
      consentDetail: v.object({
        careContexts: v.array(
          v.object({
            careContextReference: v.pipe(v.string(), v.metadata({ examples: ['Episode1'] })),
            patientReference: v.pipe(
              v.string(),
              v.metadata({ examples: ['hinapatel79@hospital'] }),
            ),
          }),
        ),
        consentId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        consentManager: v.intersect([OrganizationRepresentationSchema, v.any()]),
        createdAt: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        hiTypes: v.array(HITypeEnumSchema),
        hip: v.intersect([OrganizationRepresentationSchema, v.any()]),
        hiu: v.intersect([OrganizationRepresentationSchema, v.any()]),
        patient: ConsentManagerPatientIDSchema,
        permission: PermissionSchema,
        purpose: UsePurposeSchema,
        requester: RequesterSchema,
        schemaVersion: v.optional(v.string()),
      }),
      signature: v.pipe(
        v.string(),
        v.metadata({ examples: ['Signature of CM as defined in W3C standards; Base64 encoded'] }),
      ),
      status: ConsentStatusSchema,
    }),
  ),
  error: v.optional(ErrorSchema),
  requestId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('a nonce, unique for each HTTP request'),
    v.metadata({ examples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'] }),
  ),
  resp: RequestReferenceSchema,
  timestamp: TimestampSchemaSchema,
})

export type ConsentArtefactResponse = v.InferOutput<typeof ConsentArtefactResponseSchema>

export const ConsentFetchRequestSchema = v.object({
  consentId: v.string(),
  requestId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('a nonce, unique for each HTTP request'),
    v.metadata({ examples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'] }),
  ),
  timestamp: TimestampSchemaSchema,
})

export type ConsentFetchRequest = v.InferOutput<typeof ConsentFetchRequestSchema>

export const ConsentRequestSchema = v.object({
  consent: v.pipe(
    v.looseObject({
      careContexts: v.optional(v.array(CareContextDefinitionSchema)),
      hiTypes: v.array(HITypeEnumSchema),
      hip: v.optional(v.intersect([OrganizationRepresentationSchema, v.any()])),
      hiu: v.intersect([OrganizationRepresentationSchema, v.any()]),
      patient: v.intersect([ConsentManagerPatientIDSchema, v.any()]),
      permission: PermissionSchema,
      purpose: UsePurposeSchema,
      requester: RequesterSchema,
    }),
    v.check((input) => ['consentNotificationUrl'].every((key) => key in input)),
  ),
  requestId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('a nonce, unique for each HTTP request.'),
    v.metadata({ examples: ['499a5a4a-7dda-4f20-9b67-e24589627061'] }),
  ),
  timestamp: TimestampSchemaSchema,
})

export type ConsentRequest = v.InferOutput<typeof ConsentRequestSchema>

export const ConsentRequestInitResponseSchema = v.object({
  consentRequest: v.optional(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('id of the consent-request created'),
        v.metadata({ examples: ['f29f0e59-8388-4698-9fe6-05db67aeac46'] }),
      ),
    }),
  ),
  error: v.optional(ErrorSchema),
  requestId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('a nonce, unique for each HTTP request'),
    v.metadata({ examples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'] }),
  ),
  resp: RequestReferenceSchema,
  timestamp: TimestampSchemaSchema,
})

export type ConsentRequestInitResponse = v.InferOutput<typeof ConsentRequestInitResponseSchema>

export const ConsentRequestStatusRequestSchema = v.object({
  consentRequestId: v.string(),
  requestId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('a nonce, unique for each HTTP request'),
    v.metadata({ examples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'] }),
  ),
  timestamp: TimestampSchemaSchema,
})

export type ConsentRequestStatusRequest = v.InferOutput<typeof ConsentRequestStatusRequestSchema>

export const EntryContentSchema = v.object({
  careContextReference: v.pipe(
    v.string(),
    v.description('care context reference number.'),
    v.metadata({ examples: ['RVH1008'] }),
  ),
  checksum: v.pipe(v.string(), v.description('Md5 checksum of the content before encryption')),
  content: v.pipe(
    v.string(),
    v.description('Encrypted content'),
    v.metadata({ examples: ['Encrypted content of data packaged in FHIR bundle'] }),
  ),
  media: v.pipe(v.literal('application/fhir+json'), v.description('mimetype of the content.')),
})

export type EntryContent = v.InferOutput<typeof EntryContentSchema>

export const EntryLinkSchema = v.object({
  careContextReference: v.pipe(
    v.string(),
    v.description('care context reference number.'),
    v.metadata({ examples: ['NCC1701'] }),
  ),
  checksum: v.pipe(v.string(), v.description('Md5 checksum of the content before encryption')),
  link: v.pipe(
    v.string(),
    v.description('Encrypted content'),
    v.metadata({ examples: ['https://data-from.net/sa2321afaf12e13'] }),
  ),
  media: v.pipe(v.literal('application/fhir+json'), v.description('mimetype of the content.')),
})

export type EntryLink = v.InferOutput<typeof EntryLinkSchema>

export const KeyObjectSchema = v.object({
  expiry: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  keyValue: v.string(),
  parameters: v.pipe(v.string(), v.metadata({ examples: ['Curve25519/32byte random key'] })),
})

export type KeyObject = v.InferOutput<typeof KeyObjectSchema>

export const KeyMaterialSchema = v.object({
  cryptoAlg: v.pipe(v.string(), v.metadata({ examples: ['ECDH'] })),
  curve: v.pipe(v.string(), v.metadata({ examples: ['Curve25519'] })),
  dhPublicKey: KeyObjectSchema,
  nonce: v.pipe(v.string(), v.metadata({ examples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'] })),
})

export type KeyMaterial = v.InferOutput<typeof KeyMaterialSchema>

export const DataNotificationSchema = v.object({
  entries: v.array(v.union([EntryContentSchema, EntryLinkSchema])),
  keyMaterial: KeyMaterialSchema,
  pageCount: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total number of pages.')),
  pageNumber: v.pipe(v.pipe(v.number(), v.integer()), v.description('Current page number.')),
  transactionId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Transaction Id issued when data requested.'),
  ),
})

export type DataNotification = v.InferOutput<typeof DataNotificationSchema>

export const DateRangeSchema = v.object({
  from: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  to: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
})

export type DateRange = v.InferOutput<typeof DateRangeSchema>

export const ErrorResponseSchema = v.partial(v.object({ error: ErrorSchema }))

export type ErrorResponse = v.InferOutput<typeof ErrorResponseSchema>

export const EventCategoryDetailSchema = v.object({
  careContext: CareContextDefinitionSchema,
  hiTypes: v.array(HITypeEnumSchema),
})

export type EventCategoryDetail = v.InferOutput<typeof EventCategoryDetailSchema>

export const ConsentSchema = v.object({ id: v.string() })

export type Consent = v.InferOutput<typeof ConsentSchema>

export const UuidSchemaSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  v.metadata({ examples: ['a1s2c932-2f70-3ds3-a3b5-2sfd46b12a18d'] }),
)

export type UuidSchema = v.InferOutput<typeof UuidSchemaSchema>

export const HIRequestSchema = v.object({
  hiRequest: v.object({
    consent: ConsentSchema,
    dataPushUrl: v.string(),
    dateRange: DateRangeSchema,
    keyMaterial: KeyMaterialSchema,
  }),
  requestId: UuidSchemaSchema,
  timestamp: TimestampSchemaSchema,
})

export type HIRequest = v.InferOutput<typeof HIRequestSchema>

export const HIUConsentNotificationEventSchema = v.object({
  notification: v.object({
    consentArtefacts: v.optional(
      v.pipe(
        v.array(ConsentArtefactReferenceSchema),
        v.description(
          'if the status is GRANTED or REVOKED, then the consentArtefact references (Ids) must be specified.',
        ),
      ),
    ),
    consentRequestId: v.pipe(v.string(), v.metadata({ examples: ['<consent-request-id>'] })),
    status: ConsentStatusSchema,
  }),
  requestId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('a nonce, unique for each HTTP request'),
    v.metadata({ examples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'] }),
  ),
  timestamp: TimestampSchemaSchema,
})

export type HIUConsentNotificationEvent = v.InferOutput<typeof HIUConsentNotificationEventSchema>

export const HIUConsentNotificationResponseSchema = v.object({
  acknowledgement: v.optional(v.array(ConsentAcknowledgementSchema)),
  error: v.optional(ErrorSchema),
  requestId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('a nonce, unique for each HTTP request'),
    v.metadata({ examples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'] }),
  ),
  resp: RequestReferenceSchema,
  timestamp: TimestampSchemaSchema,
})

export type HIUConsentNotificationResponse = v.InferOutput<
  typeof HIUConsentNotificationResponseSchema
>

export const HIUConsentRequestStatusSchema = v.object({
  consentRequest: v.optional(
    v.object({
      consentArtefacts: v.array(ConsentArtefactReferenceSchema),
      id: v.pipe(v.string(), v.metadata({ examples: ['<consent-request-id>'] })),
      status: ConsentStatusSchema,
    }),
  ),
  error: v.optional(ErrorSchema),
  requestId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('a nonce, unique for each HTTP request'),
    v.metadata({ examples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'] }),
  ),
  resp: RequestReferenceSchema,
  timestamp: TimestampSchemaSchema,
})

export type HIUConsentRequestStatus = v.InferOutput<typeof HIUConsentRequestStatusSchema>

export const HIUHealthInformationRequestResponseSchema = v.object({
  error: v.optional(ErrorSchema),
  hiRequest: v.optional(
    v.object({
      sessionStatus: v.picklist(['REQUESTED', 'ACKNOWLEDGED']),
      transactionId: UuidSchemaSchema,
    }),
  ),
  requestId: UuidSchemaSchema,
  resp: RequestReferenceSchema,
  timestamp: TimestampSchemaSchema,
})

export type HIUHealthInformationRequestResponse = v.InferOutput<
  typeof HIUHealthInformationRequestResponseSchema
>

export const SubscriptionCategorySchema = v.literal('LINK')

export type SubscriptionCategory = v.InferOutput<typeof SubscriptionCategorySchema>

export const SubscriptionPeriodSchema = v.object({
  from: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  to: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
})

export type SubscriptionPeriod = v.InferOutput<typeof SubscriptionPeriodSchema>

export const HIUSubscriptionContextSchema = v.object({
  categories: v.array(SubscriptionCategorySchema),
  hip: v.optional(OrganizationRepresentationSchema),
  period: SubscriptionPeriodSchema,
})

export type HIUSubscriptionContext = v.InferOutput<typeof HIUSubscriptionContextSchema>

export const HIUSubscriptionSchema = v.object({
  hiu: OrganizationRepresentationSchema,
  id: v.pipe(v.string(), v.metadata({ examples: ['subscription Id'] })),
  patient: ConsentManagerPatientIDSchema,
  sources: v.array(HIUSubscriptionContextSchema),
})

export type HIUSubscription = v.InferOutput<typeof HIUSubscriptionSchema>

export const HIUSubscriptionEventContentSchema = v.object({
  context: v.array(EventCategoryDetailSchema),
  hip: OrganizationRepresentationSchema,
  patient: ConsentManagerPatientIDSchema,
})

export type HIUSubscriptionEventContent = v.InferOutput<typeof HIUSubscriptionEventContentSchema>

export const HIUSubscriptionNotificationSchema = v.object({
  event: v.object({
    category: SubscriptionCategorySchema,
    content: HIUSubscriptionEventContentSchema,
    id: UuidSchemaSchema,
    published: TimestampSchemaSchema,
    subscriptionId: v.pipe(v.string(), v.metadata({ examples: ['subscription Id'] })),
  }),
  requestId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('a nonce, unique for each HTTP request'),
    v.metadata({ examples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'] }),
  ),
  timestamp: TimestampSchemaSchema,
})

export type HIUSubscriptionNotification = v.InferOutput<typeof HIUSubscriptionNotificationSchema>

export const HIUSubscriptionNotificationAcknowledgmentSchema = v.object({
  acknowledgement: v.optional(
    v.object({
      eventId: v.pipe(v.string(), v.metadata({ examples: ['subscription event Id'] })),
      status: v.literal('OK'),
    }),
  ),
  error: v.optional(ErrorSchema),
  requestId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('a nonce, unique for each HTTP request'),
    v.metadata({ examples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'] }),
  ),
  resp: RequestReferenceSchema,
  timestamp: TimestampSchemaSchema,
})

export type HIUSubscriptionNotificationAcknowledgment = v.InferOutput<
  typeof HIUSubscriptionNotificationAcknowledgmentSchema
>

export const HIUSubscriptionRequestNotificationAcknowledgementSchema = v.object({
  acknowledgement: v.optional(
    v.object({
      status: v.literal('OK'),
      subscriptionRequestId: v.pipe(v.string(), v.metadata({ examples: ['subscription Id'] })),
    }),
  ),
  error: v.optional(ErrorSchema),
  requestId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('a nonce, unique for each HTTP request'),
    v.metadata({ examples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'] }),
  ),
  resp: RequestReferenceSchema,
  timestamp: TimestampSchemaSchema,
})

export type HIUSubscriptionRequestNotificationAcknowledgement = v.InferOutput<
  typeof HIUSubscriptionRequestNotificationAcknowledgementSchema
>

export const HIUSubscriptionRequestReceiptSchema = v.object({
  error: v.optional(ErrorSchema),
  requestId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('a nonce, unique for each HTTP request'),
    v.metadata({ examples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'] }),
  ),
  resp: RequestReferenceSchema,
  subscriptionRequest: v.optional(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('id of the consent-request created'),
        v.metadata({ examples: ['f29f0e59-8388-4698-9fe6-05db67aeac46'] }),
      ),
    }),
  ),
  timestamp: TimestampSchemaSchema,
})

export type HIUSubscriptionRequestReceipt = v.InferOutput<
  typeof HIUSubscriptionRequestReceiptSchema
>

export const HealthInformationNotificationSchema = v.object({
  notification: v.object({
    consentId: UuidSchemaSchema,
    doneAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    notifier: v.object({
      id: v.pipe(v.string(), v.metadata({ examples: ['tmh'] })),
      type: v.picklist(['HIU', 'HIP']),
    }),
    statusNotification: v.object({
      hipId: v.pipe(v.string(), v.metadata({ examples: ['max'] })),
      sessionStatus: v.picklist(['TRANSFERRED', 'FAILED']),
      statusResponses: v.optional(
        v.array(
          v.object({
            careContextReference: v.string(),
            description: v.optional(v.string()),
            hiStatus: v.pipe(
              v.picklist(['DELIVERED', 'OK', 'ERRORED']),
              v.metadata({ examples: ['OK'] }),
            ),
          }),
        ),
      ),
    }),
    transactionId: UuidSchemaSchema,
  }),
  requestId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('a nonce, unique for each HTTP request.'),
    v.metadata({ examples: ['499a5a4a-7dda-4f20-9b67-e24589627061'] }),
  ),
  timestamp: TimestampSchemaSchema,
})

export type HealthInformationNotification = v.InferOutput<
  typeof HealthInformationNotificationSchema
>

export const HeartbeatResponseSchema = v.object({
  error: v.optional(ErrorSchema),
  status: v.picklist(['UP', 'DOWN']),
  timestamp: TimestampSchemaSchema,
})

export type HeartbeatResponse = v.InferOutput<typeof HeartbeatResponseSchema>

export const IdentifierTypeSchema = v.picklist(['MOBILE', 'MR', 'NDHM_HEALTH_NUMBER', 'HEALTH_ID'])

export type IdentifierType = v.InferOutput<typeof IdentifierTypeSchema>

export const IdentifierSchema = v.partial(
  v.object({
    type: IdentifierTypeSchema,
    value: v.pipe(v.string(), v.metadata({ examples: ['+919800083232'] })),
  }),
)

export type Identifier = v.InferOutput<typeof IdentifierSchema>

export const OpenIdConfigurationSchema = v.partial(
  v.object({
    jwks_uri: v.pipe(
      v.pipe(v.string(), v.url()),
      v.metadata({ examples: ['https://ncg-gateway/certs'] }),
    ),
  }),
)

export type OpenIdConfiguration = v.InferOutput<typeof OpenIdConfigurationSchema>

export const PatientAddressSchema = v.partial(
  v.object({ district: v.string(), line: v.string(), pincode: v.string(), state: v.string() }),
)

export type PatientAddress = v.InferOutput<typeof PatientAddressSchema>

export const PatientGenderSchema = v.picklist(['M', 'F', 'O', 'U'])

export type PatientGender = v.InferOutput<typeof PatientGenderSchema>

export const PatientDemographicSchema = v.pipe(
  v.object({
    dateOfBirth: v.pipe(
      v.string(),
      v.description('date of birth in YYYY-MM-DD format.'),
      v.metadata({ examples: ['1972-02-29'] }),
    ),
    gender: PatientGenderSchema,
    identifier: v.optional(AuthConfirmIdentifierSchema),
    name: v.pipe(v.string(), v.metadata({ examples: ['janki das'] })),
  }),
  v.description(
    'Demographic details are only required for demographic auth at this point. Demographic details must be same as registered',
  ),
)

export type PatientDemographic = v.InferOutput<typeof PatientDemographicSchema>

export const PatientAuthConfirmRequestSchema = v.object({
  credential: v.pipe(
    v.partial(v.object({ authCode: v.string(), demographic: PatientDemographicSchema })),
    v.description(
      'note, demographic details are only required for demographic auth at this point.',
    ),
  ),
  requestId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('a nonce, unique for each HTTP request'),
    v.metadata({ examples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'] }),
  ),
  timestamp: TimestampSchemaSchema,
  transactionId: v.string(),
})

export type PatientAuthConfirmRequest = v.InferOutput<typeof PatientAuthConfirmRequestSchema>

export const PatientDemographicResponseSchema = v.object({
  address: v.optional(PatientAddressSchema),
  gender: PatientGenderSchema,
  id: v.pipe(
    v.string(),
    v.description('PHR Identifier of patient at consent manager'),
    v.metadata({ examples: ['<patient-id>@<consent-manager-id>'] }),
  ),
  identifiers: v.optional(v.array(IdentifierSchema)),
  name: v.pipe(v.string(), v.metadata({ examples: ['Hina Patel'] })),
  yearOfBirth: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [2000] })),
})

export type PatientDemographicResponse = v.InferOutput<typeof PatientDemographicResponseSchema>

export const PatientAuthConfirmResponseSchema = v.object({
  auth: v.optional(
    v.pipe(
      v.partial(
        v.object({
          accessToken: v.pipe(
            v.string(),
            v.description('access token for initialization of subsequent action.'),
          ),
          patient: PatientDemographicResponseSchema,
          validity: AccessTokenValiditySchema,
        }),
      ),
      v.description(
        'depending on the purpose of auth, as specified in /auth/init, the response may include the following \n  1. LINK - only returns **accessToken**\n  2. KYC - only returns **patient**\n  3. KYC_AND_LINK - returns both **accessToken** and **patient**\n',
      ),
    ),
  ),
  error: v.optional(ErrorSchema),
  requestId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('a nonce, unique for each HTTP request'),
    v.metadata({ examples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'] }),
  ),
  resp: RequestReferenceSchema,
  timestamp: TimestampSchemaSchema,
})

export type PatientAuthConfirmResponse = v.InferOutput<typeof PatientAuthConfirmResponseSchema>

export const PatientAuthInitRequestSchema = v.object({
  query: v.object({
    authMode: v.optional(AuthenticationModeSchema),
    id: v.pipe(
      v.string(),
      v.description('id  of the patient understood by the CM'),
      v.metadata({ examples: ['hinapatel@ndhm'] }),
    ),
    purpose: PatientAuthPurposeSchema,
    requester: v.pipe(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: [100005] })),
        type: v.picklist(['HIP', 'HIU']),
      }),
      v.description('identification of requester'),
    ),
  }),
  requestId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('a nonce, unique for each HTTP request'),
    v.metadata({ examples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'] }),
  ),
  timestamp: TimestampSchemaSchema,
})

export type PatientAuthInitRequest = v.InferOutput<typeof PatientAuthInitRequestSchema>

export const PatientAuthInitResponseSchema = v.object({
  auth: v.optional(
    v.object({
      meta: v.optional(AuthMetaSchema),
      mode: AuthenticationModeSchema,
      transactionId: v.string(),
    }),
  ),
  error: v.optional(ErrorSchema),
  requestId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('a nonce, unique for each HTTP request'),
    v.metadata({ examples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'] }),
  ),
  resp: RequestReferenceSchema,
  timestamp: TimestampSchemaSchema,
})

export type PatientAuthInitResponse = v.InferOutput<typeof PatientAuthInitResponseSchema>

export const PatientAuthModeQueryRequestSchema = v.object({
  query: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['hinapatel79@ndhm'] })),
    purpose: PatientAuthPurposeSchema,
    requester: v.object({
      id: v.pipe(v.string(), v.metadata({ examples: ['100005'] })),
      type: v.picklist(['HIP', 'HIU']),
    }),
  }),
  requestId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('a nonce, unique for each HTTP request'),
    v.metadata({ examples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'] }),
  ),
  timestamp: TimestampSchemaSchema,
})

export type PatientAuthModeQueryRequest = v.InferOutput<typeof PatientAuthModeQueryRequestSchema>

export const PatientAuthModeQueryResponseSchema = v.object({
  auth: v.optional(
    v.object({ modes: v.array(AuthenticationModeSchema), purpose: PatientAuthPurposeSchema }),
  ),
  error: v.optional(ErrorSchema),
  requestId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('a nonce, unique for each HTTP request'),
    v.metadata({ examples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'] }),
  ),
  resp: RequestReferenceSchema,
  timestamp: TimestampSchemaSchema,
})

export type PatientAuthModeQueryResponse = v.InferOutput<typeof PatientAuthModeQueryResponseSchema>

export const PatientAuthNotificationSchema = v.pipe(
  v.looseObject({
    auth: v.optional(
      v.pipe(
        v.object({
          accessToken: v.optional(
            v.pipe(
              v.string(),
              v.description('access token for initialization of subsequent action.'),
            ),
          ),
          patient: v.optional(PatientDemographicResponseSchema),
          status: v.picklist(['GRANTED', 'DENIED']),
          transactionId: v.pipe(v.string(), v.description('transaction id for auth session')),
          validity: v.optional(AccessTokenValiditySchema),
        }),
        v.description(
          'depending on the purpose of auth, as specified in /auth/init, the response may include the following \n  1. LINK - only returns **accessToken**\n  2. KYC - only returns **patient**\n  3. KYC_AND_LINK - returns both **accessToken** and **patient**\n',
        ),
      ),
    ),
    requestId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('a nonce, unique for each HTTP request'),
      v.metadata({ examples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'] }),
    ),
    timestamp: TimestampSchemaSchema,
  }),
  v.check((input) => ['transactionId'].every((key) => key in input)),
)

export type PatientAuthNotification = v.InferOutput<typeof PatientAuthNotificationSchema>

export const PatientAuthNotificationAcknowledgementSchema = v.object({
  acknowledgement: v.optional(v.object({ status: v.literal('OK') })),
  error: v.optional(ErrorSchema),
  requestId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('a nonce, unique for each HTTP request'),
    v.metadata({ examples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'] }),
  ),
  resp: RequestReferenceSchema,
  timestamp: TimestampSchemaSchema,
})

export type PatientAuthNotificationAcknowledgement = v.InferOutput<
  typeof PatientAuthNotificationAcknowledgementSchema
>

export const PatientIdentificationRequestSchema = v.object({
  query: v.object({
    patient: v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['hinapatel79@ndhm'] })) }),
    requester: v.object({
      id: v.pipe(v.string(), v.metadata({ examples: [100005] })),
      type: v.picklist(['HIU', 'HIP']),
    }),
  }),
  requestId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('a nonce, unique for each HTTP request'),
    v.metadata({ examples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'] }),
  ),
  timestamp: TimestampSchemaSchema,
})

export type PatientIdentificationRequest = v.InferOutput<typeof PatientIdentificationRequestSchema>

export const PatientIdentificationResponseSchema = v.object({
  error: v.optional(ErrorSchema),
  patient: v.optional(
    v.object({
      id: v.pipe(v.string(), v.metadata({ examples: ['hinapatel79@ndhm'] })),
      name: v.pipe(v.string(), v.metadata({ examples: ['Hina Patel'] })),
    }),
  ),
  requestId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('a nonce, unique for each HTTP request'),
    v.metadata({ examples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'] }),
  ),
  resp: RequestReferenceSchema,
  timestamp: TimestampSchemaSchema,
})

export type PatientIdentificationResponse = v.InferOutput<
  typeof PatientIdentificationResponseSchema
>

export const SessionRequestSchema = v.object({ clientId: v.string(), clientSecret: v.string() })

export type SessionRequest = v.InferOutput<typeof SessionRequestSchema>

export const SessionResponseSchema = v.partial(
  v.object({
    accessToken: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'eyJhbGciOiJSUzI1Ni.IsInR5cCIgOiAiSldUIiwia2lkIiA6ICJrVVp.2MXJQMjRyYXN1UW9wU2lWbkdZQUZIVFowYVZGVWpYNXFLMnNibTk0In0',
        ],
      }),
    ),
    expiresIn: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('In Minutes'),
      v.metadata({ examples: [1800] }),
    ),
    refreshExpiresIn: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('In Minutes'),
      v.metadata({ examples: [1800] }),
    ),
    refreshToken: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'eyJhbGciOiJSUzI1Ni.IsInR5cCIgOiAiSldUIiwia2lkIiA6ICJrVVp.2MXJQMjRyYXN1UW9wU2lWbkdZQUZIVFowYVZGVWpYNXFLMnNibTk0In0',
        ],
      }),
    ),
    tokenType: v.pipe(v.string(), v.metadata({ examples: ['bearer'] })),
  }),
)

export type SessionResponse = v.InferOutput<typeof SessionResponseSchema>

export const SubscriptionStatusSchema = v.picklist(['GRANTED', 'DENIED'])

export type SubscriptionStatus = v.InferOutput<typeof SubscriptionStatusSchema>

export const SubscriptionApprovalNotificationSchema = v.object({
  notification: v.object({
    status: SubscriptionStatusSchema,
    subscription: v.optional(HIUSubscriptionSchema),
    subscriptionRequestId: v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['request id of the subscription'] })),
    ),
  }),
  requestId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('a nonce, unique for each HTTP request'),
    v.metadata({ examples: ['5f7a535d-a3fd-416b-b069-c97d021fbacd'] }),
  ),
  timestamp: TimestampSchemaSchema,
})

export type SubscriptionApprovalNotification = v.InferOutput<
  typeof SubscriptionApprovalNotificationSchema
>

export const SubscriptionRequestSchema = v.object({
  requestId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('a nonce, unique for each HTTP request.'),
    v.metadata({ examples: ['499a5a4a-7dda-4f20-9b67-e24589627061'] }),
  ),
  subscription: v.object({
    categories: v.array(SubscriptionCategorySchema),
    hips: v.optional(v.array(OrganizationRepresentationSchema)),
    hiu: OrganizationRepresentationSchema,
    patient: ConsentManagerPatientIDSchema,
    period: SubscriptionPeriodSchema,
    purpose: UsePurposeSchema,
  }),
  timestamp: TimestampSchemaSchema,
})

export type SubscriptionRequest = v.InferOutput<typeof SubscriptionRequestSchema>

export const ConsentIdParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)
export const ConsentRequestIdParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)
export const LinkRefNumberParamsSchema = UuidSchemaSchema
export const XCMIDParamsSchema = v.string()
export const XHIPIDParamsSchema = v.string()
export const XHIUIDParamsSchema = v.string()
export const XOriginIDParamsSchema = v.string()
export const AuthorizationParamsSchema = v.string()

export const getV05WellKnownOpenidConfigurationHandler = defineHandler({
  response: OpenIdConfigurationSchema,
})

export const getV05CertsHandler = defineHandler({ response: CertsSchema })

export const postV05ConsentRequestsInitHandler = defineHandler({
  header: v.object({ authorization: v.string(), 'x-cm-id': v.string() }),
  json: ConsentRequestSchema,
})

export const postV05ConsentRequestsOnInitHandler = defineHandler({
  header: v.object({ authorization: v.string(), 'x-hiu-id': v.string() }),
  json: ConsentRequestInitResponseSchema,
})

export const postV05ConsentRequestsOnStatusHandler = defineHandler({
  header: v.object({ authorization: v.string(), 'x-hiu-id': v.string() }),
  json: HIUConsentRequestStatusSchema,
})

export const postV05ConsentRequestsStatusHandler = defineHandler({
  header: v.object({ authorization: v.string(), 'x-cm-id': v.string() }),
  json: ConsentRequestStatusRequestSchema,
})

export const postV05ConsentsFetchHandler = defineHandler({
  header: v.object({ authorization: v.string(), 'x-cm-id': v.string() }),
  json: ConsentFetchRequestSchema,
})

export const postV05ConsentsHiuNotifyHandler = defineHandler({
  header: v.object({ authorization: v.string(), 'x-hiu-id': v.string() }),
  json: HIUConsentNotificationEventSchema,
})

export const postV05ConsentsHiuOnNotifyHandler = defineHandler({
  header: v.object({ authorization: v.string(), 'x-cm-id': v.string() }),
  json: HIUConsentNotificationResponseSchema,
})

export const postV05ConsentsOnFetchHandler = defineHandler({
  header: v.object({ authorization: v.string(), 'x-hiu-id': v.string() }),
  json: ConsentArtefactResponseSchema,
})

export const postV05HealthInformationCmRequestHandler = defineHandler({
  header: v.object({ authorization: v.string(), 'x-cm-id': v.string() }),
  json: HIRequestSchema,
})

export const postV05HealthInformationHiuOnRequestHandler = defineHandler({
  header: v.object({ authorization: v.string(), 'x-hiu-id': v.string() }),
  json: HIUHealthInformationRequestResponseSchema,
})

export const postV05HealthInformationNotifyHandler = defineHandler({
  header: v.object({ authorization: v.string(), 'x-cm-id': v.string() }),
  json: HealthInformationNotificationSchema,
})

export const postV05HealthInformationTransferHandler = defineHandler({
  header: v.object({ authorization: v.string() }),
  json: DataNotificationSchema,
})

export const getV05HeartbeatHandler = defineHandler({ response: HeartbeatResponseSchema })

export const postV05PatientsFindHandler = defineHandler({
  header: v.object({ authorization: v.string(), 'x-cm-id': v.string() }),
  json: PatientIdentificationRequestSchema,
})

export const postV05PatientsOnFindHandler = defineHandler({
  header: v.object({ authorization: v.string() }),
  json: PatientIdentificationResponseSchema,
})

export const postV05SessionsHandler = defineHandler({
  json: SessionRequestSchema,
  response: SessionResponseSchema,
})

export const postV05SubscriptionRequestsCmInitHandler = defineHandler({
  header: v.object({ authorization: v.string(), 'x-cm-id': v.string() }),
  json: SubscriptionRequestSchema,
})

export const postV05SubscriptionRequestsHiuNotifyHandler = defineHandler({
  header: v.object({ authorization: v.string(), 'x-hiu-id': v.string() }),
  json: SubscriptionApprovalNotificationSchema,
})

export const postV05SubscriptionRequestsHiuOnInitHandler = defineHandler({
  header: v.object({ authorization: v.string(), 'x-hiu-id': v.string() }),
  json: HIUSubscriptionRequestReceiptSchema,
})

export const postV05SubscriptionRequestsHiuOnNotifyHandler = defineHandler({
  header: v.object({ authorization: v.string(), 'x-cm-id': v.string() }),
  json: HIUSubscriptionRequestNotificationAcknowledgementSchema,
})

export const postV05SubscriptionsHiuNotifyHandler = defineHandler({
  header: v.object({ authorization: v.string(), 'x-hiu-id': v.string() }),
  json: HIUSubscriptionNotificationSchema,
})

export const postV05SubscriptionsHiuOnNotifyHandler = defineHandler({
  header: v.object({ authorization: v.string(), 'x-cm-id': v.string() }),
  json: HIUSubscriptionNotificationAcknowledgmentSchema,
})

export const postV05UsersAuthConfirmHandler = defineHandler({
  header: v.object({ authorization: v.string(), 'x-cm-id': v.string() }),
  json: PatientAuthConfirmRequestSchema,
})

export const postV05UsersAuthFetchModesHandler = defineHandler({
  header: v.object({ authorization: v.string(), 'x-cm-id': v.string() }),
  json: PatientAuthModeQueryRequestSchema,
})

export const postV05UsersAuthInitHandler = defineHandler({
  header: v.object({ authorization: v.string(), 'x-cm-id': v.string() }),
  json: PatientAuthInitRequestSchema,
})

export const postV05UsersAuthNotifyHandler = defineHandler({
  header: v.object({ authorization: v.string(), 'x-hip-id': v.string(), 'x-hiu-id': v.string() }),
  json: PatientAuthNotificationSchema,
})

export const postV05UsersAuthOnConfirmHandler = defineHandler({
  header: v.object({ authorization: v.string(), 'x-hip-id': v.string(), 'x-hiu-id': v.string() }),
  json: PatientAuthConfirmResponseSchema,
})

export const postV05UsersAuthOnFetchModesHandler = defineHandler({
  header: v.object({ authorization: v.string(), 'x-hip-id': v.string(), 'x-hiu-id': v.string() }),
  json: PatientAuthModeQueryResponseSchema,
})

export const postV05UsersAuthOnInitHandler = defineHandler({
  header: v.object({ authorization: v.string(), 'x-hip-id': v.string(), 'x-hiu-id': v.string() }),
  json: PatientAuthInitResponseSchema,
})

export const postV05UsersAuthOnNotifyHandler = defineHandler({
  header: v.object({ authorization: v.string(), 'x-cm-id': v.string() }),
  json: PatientAuthNotificationAcknowledgementSchema,
})
