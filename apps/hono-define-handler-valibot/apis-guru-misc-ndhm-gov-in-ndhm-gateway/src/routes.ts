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

export const CareContextSchema = v.object({ referenceNumber: v.string() })

export type CareContext = v.InferOutput<typeof CareContextSchema>

export const CareContextDefinitionSchema = v.object({
  careContextReference: v.pipe(v.string(), v.metadata({ examples: ['Episode1'] })),
  patientReference: v.pipe(v.string(), v.metadata({ examples: ['batman@tmh'] })),
})

export type CareContextDefinition = v.InferOutput<typeof CareContextDefinitionSchema>

export const CareContextRepresentationSchema = v.object({
  display: v.string(),
  referenceNumber: v.string(),
})

export type CareContextRepresentation = v.InferOutput<typeof CareContextRepresentationSchema>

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

export const ConsentManagerPatientIDSchema = v.partial(
  v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['hinapatel79@ndhm'] })) }),
)

export type ConsentManagerPatientID = v.InferOutput<typeof ConsentManagerPatientIDSchema>

export const PermissionSchema = v.object({
  accessMode: v.picklist(['VIEW', 'STORE', 'QUERY', 'STREAM']),
  dataEraseAt: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  dateRange: v.partial(
    v.object({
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
  ),
  frequency: v.partial(
    v.object({
      repeats: v.pipe(v.number(), v.integer()),
      unit: v.picklist(['HOUR', 'WEEK', 'DAY', 'MONTH', 'YEAR']),
      value: v.pipe(v.number(), v.integer()),
    }),
  ),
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
    v.partial(
      v.object({
        system: v.pipe(v.string(), v.metadata({ examples: ['https://www.mciindia.org'] })),
        type: v.pipe(v.string(), v.metadata({ examples: ['REGNO'] })),
        value: v.pipe(v.string(), v.metadata({ examples: ['MH1001'] })),
      }),
    ),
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

export const ErrorSchema = v.partial(
  v.object({ code: v.union([v.literal(1000), v.literal(10001)]), message: v.string() }),
)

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
        requester: v.optional(RequesterSchema),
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

export const EndpointSchema = v.partial(
  v.object({ address: v.string(), connectionType: v.string(), use: v.string() }),
)

export type Endpoint = v.InferOutput<typeof EndpointSchema>

export const ErrorResponseSchema = v.partial(v.object({ error: ErrorSchema }))

export type ErrorResponse = v.InferOutput<typeof ErrorResponseSchema>

export const EventCategoryDetailSchema = v.object({
  careContext: CareContextDefinitionSchema,
  hiTypes: v.array(HITypeEnumSchema),
})

export type EventCategoryDetail = v.InferOutput<typeof EventCategoryDetailSchema>

export const OrganizationReferenceSchema = v.object({ id: v.string() })

export type OrganizationReference = v.InferOutput<typeof OrganizationReferenceSchema>

export const HIPConsentNotificationSchema = v.object({
  notification: v.object({
    consentDetail: v.object({
      careContexts: v.array(
        v.object({
          careContextReference: v.pipe(v.string(), v.metadata({ examples: ['Episode1'] })),
          patientReference: v.pipe(v.string(), v.metadata({ examples: ['hinapatel79@hospital'] })),
        }),
      ),
      consentId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      consentManager: v.intersect([OrganizationReferenceSchema, v.any()]),
      createdAt: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      hiTypes: v.array(HITypeEnumSchema),
      hip: v.intersect([OrganizationRepresentationSchema, v.any()]),
      patient: ConsentManagerPatientIDSchema,
      permission: PermissionSchema,
      purpose: UsePurposeSchema,
      schemaVersion: v.optional(v.string()),
    }),
    consentId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    signature: v.pipe(
      v.string(),
      v.metadata({ examples: ['Signature of CM as defined in W3C standards; Base64 encoded'] }),
    ),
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

export type HIPConsentNotification = v.InferOutput<typeof HIPConsentNotificationSchema>

export const HIPConsentNotificationResponseSchema = v.object({
  acknowledgement: v.optional(ConsentAcknowledgementSchema),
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

export type HIPConsentNotificationResponse = v.InferOutput<
  typeof HIPConsentNotificationResponseSchema
>

export const ConsentSchema = v.object({ id: v.string() })

export type Consent = v.InferOutput<typeof ConsentSchema>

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

export const HIPHIRequestSchema = v.object({
  hiRequest: v.object({
    consent: ConsentSchema,
    dataPushUrl: v.string(),
    dateRange: DateRangeSchema,
    keyMaterial: KeyMaterialSchema,
  }),
  requestId: UuidSchemaSchema,
  timestamp: TimestampSchemaSchema,
  transactionId: UuidSchemaSchema,
})

export type HIPHIRequest = v.InferOutput<typeof HIPHIRequestSchema>

export const HIPHealthInformationRequestAcknowledgementSchema = v.object({
  error: v.optional(ErrorSchema),
  hiRequest: v.optional(
    v.object({
      sessionStatus: v.literal('ACKNOWLEDGED'),
      transactionId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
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

export type HIPHealthInformationRequestAcknowledgement = v.InferOutput<
  typeof HIPHealthInformationRequestAcknowledgementSchema
>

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
      consentArtefacts: v.optional(v.array(ConsentArtefactReferenceSchema)),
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

export const HeartbeatResponseSchema = v.partial(
  v.object({
    error: ErrorSchema,
    status: v.picklist(['UP', 'DOWN']),
    timestamp: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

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

export const LinkConfirmationRequestSchema = v.object({
  confirmation: v.object({ linkRefNumber: v.string(), token: v.string() }),
  requestId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  timestamp: TimestampSchemaSchema,
})

export type LinkConfirmationRequest = v.InferOutput<typeof LinkConfirmationRequestSchema>

export const MetaSchema = v.pipe(
  v.looseObject({
    communicationExpiry: v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['2019-12-30T12:01:55Z'] })),
    ),
    communicationHint: v.optional(v.string()),
    communicationMedium: v.optional(v.picklist(['MOBILE', 'EMAIL'])),
  }),
  v.check((input) => ['mode', 'value'].every((key) => key in input)),
)

export type Meta = v.InferOutput<typeof MetaSchema>

export const OpenIdConfigurationSchema = v.partial(
  v.object({
    jwks_uri: v.pipe(
      v.pipe(v.string(), v.url()),
      v.metadata({ examples: ['https://ndhm-gateway/certs'] }),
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
    requester: PatientAuthRequesterSchema,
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

export const PatientCareContextLinkSchema = v.object({
  accessToken: v.pipe(
    v.string(),
    v.description('AccessToken fetched in the user auth process for the purpose specified'),
  ),
  patient: v.object({
    careContexts: v.array(CareContextRepresentationSchema),
    display: v.string(),
    referenceNumber: v.pipe(
      v.string(),
      v.description('patient reference id at HIP'),
      v.metadata({ examples: ['TMH-PUID-001'] }),
    ),
  }),
})

export type PatientCareContextLink = v.InferOutput<typeof PatientCareContextLinkSchema>

export const PatientCareContextLinkRequestSchema = v.object({
  link: PatientCareContextLinkSchema,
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

export type PatientCareContextLinkRequest = v.InferOutput<
  typeof PatientCareContextLinkRequestSchema
>

export const PatientCareContextLinkResponseSchema = v.object({
  acknowledgement: v.optional(v.object({ status: v.literal('SUCCESS') })),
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

export type PatientCareContextLinkResponse = v.InferOutput<
  typeof PatientCareContextLinkResponseSchema
>

export const PatientDiscoveryRequestSchema = v.object({
  patient: v.object({
    gender: PatientGenderSchema,
    id: v.pipe(
      v.string(),
      v.description('Identifier of patient at consent manager'),
      v.metadata({ examples: ['<patient-id>@<consent-manager-id>'] }),
    ),
    name: v.pipe(v.string(), v.metadata({ examples: ['chandler bing'] })),
    unverifiedIdentifiers: v.optional(v.array(IdentifierSchema)),
    verifiedIdentifiers: v.array(IdentifierSchema),
    yearOfBirth: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [2000] })),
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
  transactionId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('correlation-Id for patient discovery and subsequent care context linkage'),
  ),
})

export type PatientDiscoveryRequest = v.InferOutput<typeof PatientDiscoveryRequestSchema>

export const PatientRepresentationSchema = v.object({
  careContexts: v.optional(v.array(CareContextRepresentationSchema)),
  display: v.string(),
  matchedBy: v.optional(v.array(IdentifierTypeSchema)),
  referenceNumber: v.string(),
})

export type PatientRepresentation = v.InferOutput<typeof PatientRepresentationSchema>

export const PatientDiscoveryResultSchema = v.object({
  error: v.optional(ErrorSchema),
  patient: v.optional(PatientRepresentationSchema),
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
  transactionId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
})

export type PatientDiscoveryResult = v.InferOutput<typeof PatientDiscoveryResultSchema>

export const PatientIdentificationRequestSchema = v.object({
  query: v.object({
    patient: v.partial(
      v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['hinapatel79@ndhm'] })) }),
    ),
    requester: v.partial(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: [100005] })),
        type: v.picklist(['HIU', 'HIP']),
      }),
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

export const PatientLinkReferenceRequestSchema = v.object({
  patient: v.object({
    careContexts: v.array(CareContextSchema),
    id: v.pipe(
      v.string(),
      v.description('Identifier of patient at consent manager'),
      v.metadata({ examples: ['hinapatel79@ndhm'] }),
    ),
    referenceNumber: v.pipe(v.string(), v.metadata({ examples: ['TMH-PUID-001'] })),
  }),
  requestId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  timestamp: TimestampSchemaSchema,
  transactionId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
})

export type PatientLinkReferenceRequest = v.InferOutput<typeof PatientLinkReferenceRequestSchema>

export const PatientLinkReferenceResultSchema = v.object({
  error: v.optional(ErrorSchema),
  link: v.optional(
    v.object({
      authenticationType: v.picklist(['DIRECT', 'MEDIATED']),
      meta: v.optional(MetaSchema),
      referenceNumber: v.string(),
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
  transactionId: UuidSchemaSchema,
})

export type PatientLinkReferenceResult = v.InferOutput<typeof PatientLinkReferenceResultSchema>

export const PatientLinkResultSchema = v.object({
  error: v.optional(ErrorSchema),
  patient: v.optional(
    v.object({
      careContexts: v.array(CareContextRepresentationSchema),
      display: v.string(),
      referenceNumber: v.string(),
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

export type PatientLinkResult = v.InferOutput<typeof PatientLinkResultSchema>

export const PatientSMSNotifcationRequestSchema = v.object({
  notification: v.object({
    careContextInfo: v.pipe(
      v.string(),
      v.description('Information about care context or visit for which the SMS is being sent.'),
      v.metadata({ examples: ['X-Ray on 22nd Dec'] }),
    ),
    deeplinkUrl: v.optional(
      v.pipe(
        v.pipe(v.string(), v.url()),
        v.description(
          "A link pointing to digital health records of the patient. PHR App's deeplink will be sent in SMS if this field is not provided.",
        ),
        v.metadata({ examples: ['https://link.to.health.records/ (Optional)'] }),
      ),
    ),
    hip: v.object({
      id: v.pipe(
        v.string(),
        v.description('Registered id of the HIP.'),
        v.metadata({ examples: ['HIP_001'] }),
      ),
      name: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "Name of the HIP(Hospital). Hospital's name will be fetched from registry if not provided.",
          ),
          v.metadata({ examples: ['Max Healthcare (Optional)'] }),
        ),
      ),
    }),
    phoneNo: v.pipe(
      v.string(),
      v.description('Phone number of the receiver with country code'),
      v.metadata({ examples: ['+91-9999999999'] }),
    ),
    receiverName: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Name of the reciever/patient. Receiver's name will not be sent if not provided.",
        ),
        v.metadata({ examples: ['Ramesh Singh (Optional)'] }),
      ),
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

export type PatientSMSNotifcationRequest = v.InferOutput<typeof PatientSMSNotifcationRequestSchema>

export const PatientSMSNotifcationResponseSchema = v.object({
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
  status: v.optional(v.picklist(['ACKNOWLEDGED', 'ERRORED'])),
  timestamp: TimestampSchemaSchema,
})

export type PatientSMSNotifcationResponse = v.InferOutput<
  typeof PatientSMSNotifcationResponseSchema
>

export const ServiceRoleSchema = v.picklist(['HIP', 'HIU', 'HIP_AND_HIU', 'HEALTH_LOCKER'])

export type ServiceRole = v.InferOutput<typeof ServiceRoleSchema>

export const ServiceProfileResponseSchema = v.partial(
  v.object({
    active: v.boolean(),
    endpoints: v.array(EndpointSchema),
    id: v.string(),
    name: v.string(),
    type: ServiceRoleSchema,
  }),
)

export type ServiceProfileResponse = v.InferOutput<typeof ServiceProfileResponseSchema>

export const SessionRequestSchema = v.object({
  clientId: v.string(),
  clientSecret: v.string(),
  grantType: v.picklist(['client_credentials', 'refresh_token']),
  refreshToken: v.optional(v.string()),
})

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

export const ShareProfileAcknowledgementSchema = v.object({
  healthId: v.pipe(v.string(), v.metadata({ examples: ['<username>@<suffix>'] })),
  status: v.picklist(['SUCCESS', 'FAILURE']),
})

export type ShareProfileAcknowledgement = v.InferOutput<typeof ShareProfileAcknowledgementSchema>

export const ShareProfileRequestSchema = v.object({
  patient: v.object({
    hipCode: v.optional(
      v.pipe(
        v.string(),
        v.description('additional details about HIP retrieved after scanning QR.'),
        v.metadata({ examples: ['12345 (CounterId)'] }),
      ),
    ),
    userDemographics: v.object({
      address: v.optional(PatientAddressSchema),
      dayOfBirth: v.optional(v.pipe(v.number(), v.integer())),
      gender: PatientGenderSchema,
      healthId: v.pipe(v.string(), v.metadata({ examples: ['<username>@<suffix>'] })),
      healthIdNumber: v.pipe(v.string(), v.metadata({ examples: ['1111-1111-1111-11'] })),
      identifiers: v.optional(v.array(IdentifierSchema)),
      monthOfBirth: v.optional(v.pipe(v.number(), v.integer())),
      name: v.pipe(v.string(), v.metadata({ examples: ['Jane Doe'] })),
      yearOfBirth: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [2000] })),
    }),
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

export type ShareProfileRequest = v.InferOutput<typeof ShareProfileRequestSchema>

export const ShareProfileResultSchema = v.object({
  acknowledgement: ShareProfileAcknowledgementSchema,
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

export type ShareProfileResult = v.InferOutput<typeof ShareProfileResultSchema>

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
export const AuthorizationParamsSchema = v.string()
export const ServiceIdParamsSchema = v.string()

export const getV05WellKnownOpenidConfigurationHandler = defineHandler({
  response: OpenIdConfigurationSchema,
})

export const postV05CareContextsDiscoverHandler = defineHandler({
  header: v.object({ authorization: v.string(), 'x-hip-id': v.string() }),
  json: PatientDiscoveryRequestSchema,
})

export const postV05CareContextsOnDiscoverHandler = defineHandler({
  header: v.object({ authorization: v.string(), 'x-cm-id': v.string() }),
  json: PatientDiscoveryResultSchema,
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

export const postV05ConsentsHipNotifyHandler = defineHandler({
  header: v.object({ authorization: v.string(), 'x-hip-id': v.string() }),
  json: HIPConsentNotificationSchema,
})

export const postV05ConsentsHipOnNotifyHandler = defineHandler({
  header: v.object({ authorization: v.string(), 'x-cm-id': v.string() }),
  json: HIPConsentNotificationResponseSchema,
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

export const postV05HealthInformationCmOnRequestHandler = defineHandler({
  header: v.object({ authorization: v.string(), 'x-hiu-id': v.string() }),
  json: HIUHealthInformationRequestResponseSchema,
})

export const postV05HealthInformationCmRequestHandler = defineHandler({
  header: v.object({ authorization: v.string(), 'x-cm-id': v.string() }),
  json: HIRequestSchema,
})

export const postV05HealthInformationHipOnRequestHandler = defineHandler({
  header: v.object({ authorization: v.string(), 'x-cm-id': v.string() }),
  json: HIPHealthInformationRequestAcknowledgementSchema,
})

export const postV05HealthInformationHipRequestHandler = defineHandler({
  header: v.object({ authorization: v.string(), 'x-hip-id': v.string() }),
  json: HIPHIRequestSchema,
})

export const postV05HealthInformationNotifyHandler = defineHandler({
  header: v.object({ authorization: v.string(), 'x-cm-id': v.string() }),
  json: HealthInformationNotificationSchema,
})

export const getV05HeartbeatHandler = defineHandler({ response: HeartbeatResponseSchema })

export const getV05HiServicesServiceIdHandler = defineHandler({
  param: v.object({ 'service-id': v.string() }),
  header: v.object({ authorization: v.string() }),
  response: ServiceProfileResponseSchema,
})

export const postV05LinksLinkAddContextsHandler = defineHandler({
  header: v.object({ authorization: v.string(), 'x-cm-id': v.string() }),
  json: PatientCareContextLinkRequestSchema,
})

export const postV05LinksLinkConfirmHandler = defineHandler({
  header: v.object({ authorization: v.string(), 'x-hip-id': v.string() }),
  json: LinkConfirmationRequestSchema,
})

export const postV05LinksLinkInitHandler = defineHandler({
  header: v.object({ authorization: v.string(), 'x-hip-id': v.string() }),
  json: PatientLinkReferenceRequestSchema,
})

export const postV05LinksLinkOnAddContextsHandler = defineHandler({
  header: v.object({ authorization: v.string(), 'x-hip-id': v.string() }),
  json: PatientCareContextLinkResponseSchema,
})

export const postV05LinksLinkOnConfirmHandler = defineHandler({
  header: v.object({ authorization: v.string(), 'x-cm-id': v.string() }),
  json: PatientLinkResultSchema,
})

export const postV05LinksLinkOnInitHandler = defineHandler({
  header: v.object({ authorization: v.string(), 'x-cm-id': v.string() }),
  json: PatientLinkReferenceResultSchema,
})

export const postV05PatientsFindHandler = defineHandler({
  header: v.object({ authorization: v.string(), 'x-cm-id': v.string() }),
  json: PatientIdentificationRequestSchema,
})

export const postV05PatientsOnFindHandler = defineHandler({
  header: v.object({ authorization: v.string() }),
  json: PatientIdentificationResponseSchema,
})

export const postV05PatientsProfileOnShareHandler = defineHandler({
  header: v.object({ authorization: v.string(), 'x-cm-id': v.string() }),
  json: ShareProfileResultSchema,
})

export const postV05PatientsProfileShareHandler = defineHandler({
  header: v.object({ authorization: v.string(), 'x-hip-id': v.string() }),
  json: ShareProfileRequestSchema,
})

export const postV05PatientsSmsNotifyHandler = defineHandler({
  header: v.object({ authorization: v.string(), 'x-cm-id': v.string() }),
  json: PatientSMSNotifcationRequestSchema,
})

export const postV05PatientsSmsOnNotifyHandler = defineHandler({
  header: v.object({ authorization: v.string(), 'x-hip-id': v.string() }),
  json: PatientSMSNotifcationResponseSchema,
})

export const postV05SessionsHandler = defineHandler({
  json: SessionRequestSchema,
  response: SessionResponseSchema,
})

export const postV05SubscriptionRequestsCmInitHandler = defineHandler({
  header: v.object({ authorization: v.string(), 'x-cm-id': v.string() }),
  json: SubscriptionRequestSchema,
})

export const postV05SubscriptionRequestsCmOnInitHandler = defineHandler({
  header: v.object({ authorization: v.string(), 'x-hiu-id': v.string() }),
  json: HIUSubscriptionRequestReceiptSchema,
})

export const postV05SubscriptionRequestsHiuNotifyHandler = defineHandler({
  header: v.object({ authorization: v.string(), 'x-hiu-id': v.string() }),
  json: SubscriptionApprovalNotificationSchema,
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
