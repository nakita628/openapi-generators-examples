import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const TimestampSchemaSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Date time format in UTC, includes miliseconds YYYY-MM-DDThh:mm:ss.vZ'),
  ),
  v.metadata({ ref: 'TimestampSchema' }),
)

export type TimestampSchema = v.InferOutput<typeof TimestampSchemaSchema>

export const PatientAuthPurposeSchema = v.pipe(
  v.pipe(
    v.picklist(['LINK', 'KYC', 'KYC_AND_LINK']),
    v.description('what is the purpose of user auth'),
  ),
  v.metadata({ ref: 'PatientAuthPurpose' }),
)

export type PatientAuthPurpose = v.InferOutput<typeof PatientAuthPurposeSchema>

export const PatientAuthRequesterSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(v.string(), v.metadata({ examples: [100005] })),
      type: v.picklist(['HIP', 'HIU']),
    }),
    v.description('identification of requester'),
  ),
  v.metadata({ ref: 'PatientAuthRequester' }),
)

export type PatientAuthRequester = v.InferOutput<typeof PatientAuthRequesterSchema>

export const AccessTokenValiditySchema = v.pipe(
  v.object({
    expiry: TimestampSchemaSchema,
    limit: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('number of times, the token can be used'),
      v.metadata({ examples: ['1'] }),
    ),
    purpose: PatientAuthPurposeSchema,
    requester: PatientAuthRequesterSchema,
  }),
  v.metadata({ ref: 'AccessTokenValidity' }),
)

export type AccessTokenValidity = v.InferOutput<typeof AccessTokenValiditySchema>

export const AuthConfirmIdentifierTypeSchema = v.pipe(
  v.literal('MOBILE'),
  v.metadata({ ref: 'AuthConfirmIdentifierType' }),
)

export type AuthConfirmIdentifierType = v.InferOutput<typeof AuthConfirmIdentifierTypeSchema>

export const AuthConfirmIdentifierSchema = v.pipe(
  v.object({
    type: AuthConfirmIdentifierTypeSchema,
    value: v.pipe(v.string(), v.metadata({ examples: ['+919800083232'] })),
  }),
  v.metadata({ ref: 'AuthConfirmIdentifier' }),
)

export type AuthConfirmIdentifier = v.InferOutput<typeof AuthConfirmIdentifierSchema>

export const AuthMetaSchema = v.pipe(
  v.partial(
    v.object({
      expiry: v.pipe(v.string(), v.metadata({ examples: ['2019-12-30T12:01:55Z'] })),
      hint: v.string(),
    }),
  ),
  v.metadata({ ref: 'AuthMeta' }),
)

export type AuthMeta = v.InferOutput<typeof AuthMetaSchema>

export const AuthenticationModeSchema = v.pipe(
  v.pipe(
    v.picklist(['MOBILE_OTP', 'DIRECT', 'DEMOGRAPHICS', 'AADHAAR_OTP']),
    v.description(
      'Subjected to CM specific capability\n 1. MOBILE_OTP - for SMS OTP\n 2. DIRECT - for authentication directly with the patient. e.g. Mobile App, SMS\n 3. AADHAAR_OTP - for auth using OTP sent to Aadhaar number\n 4. DEMOGRAPHICS - for auth using demographic verification.\n',
    ),
  ),
  v.metadata({ ref: 'AuthenticationMode' }),
)

export type AuthenticationMode = v.InferOutput<typeof AuthenticationModeSchema>

export const CareContextSchema = v.pipe(
  v.object({ referenceNumber: v.string() }),
  v.metadata({ ref: 'CareContext' }),
)

export type CareContext = v.InferOutput<typeof CareContextSchema>

export const CareContextDefinitionSchema = v.pipe(
  v.object({
    careContextReference: v.pipe(v.string(), v.metadata({ examples: ['Episode1'] })),
    patientReference: v.pipe(v.string(), v.metadata({ examples: ['batman@tmh'] })),
  }),
  v.metadata({ ref: 'CareContextDefinition' }),
)

export type CareContextDefinition = v.InferOutput<typeof CareContextDefinitionSchema>

export const CareContextRepresentationSchema = v.pipe(
  v.object({ display: v.string(), referenceNumber: v.string() }),
  v.metadata({ ref: 'CareContextRepresentation' }),
)

export type CareContextRepresentation = v.InferOutput<typeof CareContextRepresentationSchema>

export const CertificateOrKeyGetSchemaSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'CertificateOrKeyGetSchema' }),
)

export type CertificateOrKeyGetSchema = v.InferOutput<typeof CertificateOrKeyGetSchemaSchema>

export const CertsSchema = v.pipe(
  v.partial(v.object({ keys: v.array(CertificateOrKeyGetSchemaSchema) })),
  v.metadata({ ref: 'Certs' }),
)

export type Certs = v.InferOutput<typeof CertsSchema>

export const ConsentAcknowledgementSchema = v.pipe(
  v.object({
    consentId: v.pipe(v.string(), v.metadata({ examples: ['<consent-artefact-id>'] })),
    status: v.picklist(['OK', 'UNKNOWN']),
  }),
  v.metadata({ ref: 'ConsentAcknowledgement' }),
)

export type ConsentAcknowledgement = v.InferOutput<typeof ConsentAcknowledgementSchema>

export const ConsentArtefactReferenceSchema = v.pipe(
  v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['<consent-artefact-id>'] })) }),
  v.metadata({ ref: 'ConsentArtefactReference' }),
)

export type ConsentArtefactReference = v.InferOutput<typeof ConsentArtefactReferenceSchema>

export const OrganizationRepresentationSchema = v.pipe(
  v.object({ id: v.string() }),
  v.metadata({ ref: 'OrganizationRepresentation' }),
)

export type OrganizationRepresentation = v.InferOutput<typeof OrganizationRepresentationSchema>

export const HITypeEnumSchema = v.pipe(
  v.picklist(['OPConsultation', 'Prescription', 'DischargeSummary', 'DiagnosticReport']),
  v.metadata({ ref: 'HITypeEnum' }),
)

export type HITypeEnum = v.InferOutput<typeof HITypeEnumSchema>

export const ConsentManagerPatientIDSchema = v.pipe(
  v.partial(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['hinapatel79@ndhm'] })) })),
  v.metadata({ ref: 'ConsentManagerPatientID' }),
)

export type ConsentManagerPatientID = v.InferOutput<typeof ConsentManagerPatientIDSchema>

export const PermissionSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'Permission' }),
)

export type Permission = v.InferOutput<typeof PermissionSchema>

export const UsePurposeSchema = v.pipe(
  v.object({
    code: v.pipe(v.string(), v.description('From the fixed set, documented at refUri')),
    refUri: v.optional(v.pipe(v.string(), v.url())),
    text: v.string(),
  }),
  v.metadata({ ref: 'UsePurpose' }),
)

export type UsePurpose = v.InferOutput<typeof UsePurposeSchema>

export const RequesterSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'Requester' }),
)

export type Requester = v.InferOutput<typeof RequesterSchema>

export const ConsentStatusSchema = v.pipe(
  v.picklist(['GRANTED', 'EXPIRED', 'DENIED', 'REQUESTED', 'REVOKED']),
  v.metadata({ ref: 'ConsentStatus' }),
)

export type ConsentStatus = v.InferOutput<typeof ConsentStatusSchema>

export const ErrorSchema = v.pipe(
  v.partial(v.object({ code: v.union([v.literal(1000), v.literal(10001)]), message: v.string() })),
  v.metadata({ ref: 'Error' }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const RequestReferenceSchema = v.pipe(
  v.object({
    requestId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('the requestId that was passed'),
    ),
  }),
  v.metadata({ ref: 'RequestReference' }),
)

export type RequestReference = v.InferOutput<typeof RequestReferenceSchema>

export const ConsentArtefactResponseSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'ConsentArtefactResponse' }),
)

export type ConsentArtefactResponse = v.InferOutput<typeof ConsentArtefactResponseSchema>

export const ConsentFetchRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'ConsentFetchRequest' }),
)

export type ConsentFetchRequest = v.InferOutput<typeof ConsentFetchRequestSchema>

export const ConsentRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'ConsentRequest' }),
)

export type ConsentRequest = v.InferOutput<typeof ConsentRequestSchema>

export const ConsentRequestInitResponseSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'ConsentRequestInitResponse' }),
)

export type ConsentRequestInitResponse = v.InferOutput<typeof ConsentRequestInitResponseSchema>

export const ConsentRequestStatusRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'ConsentRequestStatusRequest' }),
)

export type ConsentRequestStatusRequest = v.InferOutput<typeof ConsentRequestStatusRequestSchema>

export const EndpointSchema = v.pipe(
  v.partial(v.object({ address: v.string(), connectionType: v.string(), use: v.string() })),
  v.metadata({ ref: 'Endpoint' }),
)

export type Endpoint = v.InferOutput<typeof EndpointSchema>

export const ErrorResponseSchema = v.pipe(
  v.partial(v.object({ error: ErrorSchema })),
  v.metadata({ ref: 'ErrorResponse' }),
)

export type ErrorResponse = v.InferOutput<typeof ErrorResponseSchema>

export const EventCategoryDetailSchema = v.pipe(
  v.object({ careContext: CareContextDefinitionSchema, hiTypes: v.array(HITypeEnumSchema) }),
  v.metadata({ ref: 'EventCategoryDetail' }),
)

export type EventCategoryDetail = v.InferOutput<typeof EventCategoryDetailSchema>

export const OrganizationReferenceSchema = v.pipe(
  v.object({ id: v.string() }),
  v.metadata({ ref: 'OrganizationReference' }),
)

export type OrganizationReference = v.InferOutput<typeof OrganizationReferenceSchema>

export const HIPConsentNotificationSchema = v.pipe(
  v.object({
    notification: v.object({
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
  }),
  v.metadata({ ref: 'HIPConsentNotification' }),
)

export type HIPConsentNotification = v.InferOutput<typeof HIPConsentNotificationSchema>

export const HIPConsentNotificationResponseSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'HIPConsentNotificationResponse' }),
)

export type HIPConsentNotificationResponse = v.InferOutput<
  typeof HIPConsentNotificationResponseSchema
>

export const ConsentSchema = v.pipe(v.object({ id: v.string() }), v.metadata({ ref: 'consent' }))

export type Consent = v.InferOutput<typeof ConsentSchema>

export const DateRangeSchema = v.pipe(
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
  v.metadata({ ref: 'dateRange' }),
)

export type DateRange = v.InferOutput<typeof DateRangeSchema>

export const KeyObjectSchema = v.pipe(
  v.object({
    expiry: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    keyValue: v.string(),
    parameters: v.pipe(v.string(), v.metadata({ examples: ['Curve25519/32byte random key'] })),
  }),
  v.metadata({ ref: 'keyObject' }),
)

export type KeyObject = v.InferOutput<typeof KeyObjectSchema>

export const KeyMaterialSchema = v.pipe(
  v.object({
    cryptoAlg: v.pipe(v.string(), v.metadata({ examples: ['ECDH'] })),
    curve: v.pipe(v.string(), v.metadata({ examples: ['Curve25519'] })),
    dhPublicKey: KeyObjectSchema,
    nonce: v.pipe(v.string(), v.metadata({ examples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'] })),
  }),
  v.metadata({ ref: 'keyMaterial' }),
)

export type KeyMaterial = v.InferOutput<typeof KeyMaterialSchema>

export const UuidSchemaSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.metadata({ examples: ['a1s2c932-2f70-3ds3-a3b5-2sfd46b12a18d'] }),
  ),
  v.metadata({ ref: 'UuidSchema' }),
)

export type UuidSchema = v.InferOutput<typeof UuidSchemaSchema>

export const HIPHIRequestSchema = v.pipe(
  v.object({
    hiRequest: v.object({
      consent: ConsentSchema,
      dataPushUrl: v.string(),
      dateRange: DateRangeSchema,
      keyMaterial: KeyMaterialSchema,
    }),
    requestId: UuidSchemaSchema,
    timestamp: TimestampSchemaSchema,
    transactionId: UuidSchemaSchema,
  }),
  v.metadata({ ref: 'HIPHIRequest' }),
)

export type HIPHIRequest = v.InferOutput<typeof HIPHIRequestSchema>

export const HIPHealthInformationRequestAcknowledgementSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'HIPHealthInformationRequestAcknowledgement' }),
)

export type HIPHealthInformationRequestAcknowledgement = v.InferOutput<
  typeof HIPHealthInformationRequestAcknowledgementSchema
>

export const HIRequestSchema = v.pipe(
  v.object({
    hiRequest: v.object({
      consent: ConsentSchema,
      dataPushUrl: v.string(),
      dateRange: DateRangeSchema,
      keyMaterial: KeyMaterialSchema,
    }),
    requestId: UuidSchemaSchema,
    timestamp: TimestampSchemaSchema,
  }),
  v.metadata({ ref: 'HIRequest' }),
)

export type HIRequest = v.InferOutput<typeof HIRequestSchema>

export const HIUConsentNotificationEventSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'HIUConsentNotificationEvent' }),
)

export type HIUConsentNotificationEvent = v.InferOutput<typeof HIUConsentNotificationEventSchema>

export const HIUConsentNotificationResponseSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'HIUConsentNotificationResponse' }),
)

export type HIUConsentNotificationResponse = v.InferOutput<
  typeof HIUConsentNotificationResponseSchema
>

export const HIUConsentRequestStatusSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'HIUConsentRequestStatus' }),
)

export type HIUConsentRequestStatus = v.InferOutput<typeof HIUConsentRequestStatusSchema>

export const HIUHealthInformationRequestResponseSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'HIUHealthInformationRequestResponse' }),
)

export type HIUHealthInformationRequestResponse = v.InferOutput<
  typeof HIUHealthInformationRequestResponseSchema
>

export const SubscriptionCategorySchema = v.pipe(
  v.literal('LINK'),
  v.metadata({ ref: 'SubscriptionCategory' }),
)

export type SubscriptionCategory = v.InferOutput<typeof SubscriptionCategorySchema>

export const SubscriptionPeriodSchema = v.pipe(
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
  v.metadata({ ref: 'SubscriptionPeriod' }),
)

export type SubscriptionPeriod = v.InferOutput<typeof SubscriptionPeriodSchema>

export const HIUSubscriptionContextSchema = v.pipe(
  v.object({
    categories: v.array(SubscriptionCategorySchema),
    hip: v.optional(OrganizationRepresentationSchema),
    period: SubscriptionPeriodSchema,
  }),
  v.metadata({ ref: 'HIUSubscriptionContext' }),
)

export type HIUSubscriptionContext = v.InferOutput<typeof HIUSubscriptionContextSchema>

export const HIUSubscriptionSchema = v.pipe(
  v.object({
    hiu: OrganizationRepresentationSchema,
    id: v.pipe(v.string(), v.metadata({ examples: ['subscription Id'] })),
    patient: ConsentManagerPatientIDSchema,
    sources: v.array(HIUSubscriptionContextSchema),
  }),
  v.metadata({ ref: 'HIUSubscription' }),
)

export type HIUSubscription = v.InferOutput<typeof HIUSubscriptionSchema>

export const HIUSubscriptionEventContentSchema = v.pipe(
  v.object({
    context: v.array(EventCategoryDetailSchema),
    hip: OrganizationRepresentationSchema,
    patient: ConsentManagerPatientIDSchema,
  }),
  v.metadata({ ref: 'HIUSubscriptionEventContent' }),
)

export type HIUSubscriptionEventContent = v.InferOutput<typeof HIUSubscriptionEventContentSchema>

export const HIUSubscriptionNotificationSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'HIUSubscriptionNotification' }),
)

export type HIUSubscriptionNotification = v.InferOutput<typeof HIUSubscriptionNotificationSchema>

export const HIUSubscriptionNotificationAcknowledgmentSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'HIUSubscriptionNotificationAcknowledgment' }),
)

export type HIUSubscriptionNotificationAcknowledgment = v.InferOutput<
  typeof HIUSubscriptionNotificationAcknowledgmentSchema
>

export const HIUSubscriptionRequestNotificationAcknowledgementSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'HIUSubscriptionRequestNotificationAcknowledgement' }),
)

export type HIUSubscriptionRequestNotificationAcknowledgement = v.InferOutput<
  typeof HIUSubscriptionRequestNotificationAcknowledgementSchema
>

export const HIUSubscriptionRequestReceiptSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'HIUSubscriptionRequestReceipt' }),
)

export type HIUSubscriptionRequestReceipt = v.InferOutput<
  typeof HIUSubscriptionRequestReceiptSchema
>

export const HealthInformationNotificationSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'HealthInformationNotification' }),
)

export type HealthInformationNotification = v.InferOutput<
  typeof HealthInformationNotificationSchema
>

export const HeartbeatResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'HeartbeatResponse' }),
)

export type HeartbeatResponse = v.InferOutput<typeof HeartbeatResponseSchema>

export const IdentifierTypeSchema = v.pipe(
  v.picklist(['MOBILE', 'MR', 'NDHM_HEALTH_NUMBER', 'HEALTH_ID']),
  v.metadata({ ref: 'IdentifierType' }),
)

export type IdentifierType = v.InferOutput<typeof IdentifierTypeSchema>

export const IdentifierSchema = v.pipe(
  v.partial(
    v.object({
      type: IdentifierTypeSchema,
      value: v.pipe(v.string(), v.metadata({ examples: ['+919800083232'] })),
    }),
  ),
  v.metadata({ ref: 'Identifier' }),
)

export type Identifier = v.InferOutput<typeof IdentifierSchema>

export const LinkConfirmationRequestSchema = v.pipe(
  v.object({
    confirmation: v.object({ linkRefNumber: v.string(), token: v.string() }),
    requestId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    timestamp: TimestampSchemaSchema,
  }),
  v.metadata({ ref: 'LinkConfirmationRequest' }),
)

export type LinkConfirmationRequest = v.InferOutput<typeof LinkConfirmationRequestSchema>

export const MetaSchema = v.pipe(
  v.pipe(
    v.looseObject({
      communicationExpiry: v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['2019-12-30T12:01:55Z'] })),
      ),
      communicationHint: v.optional(v.string()),
      communicationMedium: v.optional(v.picklist(['MOBILE', 'EMAIL'])),
    }),
    v.check((input) => ['mode', 'value'].every((key) => key in input)),
  ),
  v.metadata({ ref: 'Meta' }),
)

export type Meta = v.InferOutput<typeof MetaSchema>

export const OpenIdConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      jwks_uri: v.pipe(
        v.pipe(v.string(), v.url()),
        v.metadata({ examples: ['https://ndhm-gateway/certs'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'OpenIdConfiguration' }),
)

export type OpenIdConfiguration = v.InferOutput<typeof OpenIdConfigurationSchema>

export const PatientAddressSchema = v.pipe(
  v.partial(
    v.object({ district: v.string(), line: v.string(), pincode: v.string(), state: v.string() }),
  ),
  v.metadata({ ref: 'PatientAddress' }),
)

export type PatientAddress = v.InferOutput<typeof PatientAddressSchema>

export const PatientGenderSchema = v.pipe(
  v.picklist(['M', 'F', 'O', 'U']),
  v.metadata({ ref: 'PatientGender' }),
)

export type PatientGender = v.InferOutput<typeof PatientGenderSchema>

export const PatientDemographicSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'PatientDemographic' }),
)

export type PatientDemographic = v.InferOutput<typeof PatientDemographicSchema>

export const PatientAuthConfirmRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PatientAuthConfirmRequest' }),
)

export type PatientAuthConfirmRequest = v.InferOutput<typeof PatientAuthConfirmRequestSchema>

export const PatientDemographicResponseSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PatientDemographicResponse' }),
)

export type PatientDemographicResponse = v.InferOutput<typeof PatientDemographicResponseSchema>

export const PatientAuthConfirmResponseSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PatientAuthConfirmResponse' }),
)

export type PatientAuthConfirmResponse = v.InferOutput<typeof PatientAuthConfirmResponseSchema>

export const PatientAuthInitRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PatientAuthInitRequest' }),
)

export type PatientAuthInitRequest = v.InferOutput<typeof PatientAuthInitRequestSchema>

export const PatientAuthInitResponseSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PatientAuthInitResponse' }),
)

export type PatientAuthInitResponse = v.InferOutput<typeof PatientAuthInitResponseSchema>

export const PatientAuthModeQueryRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PatientAuthModeQueryRequest' }),
)

export type PatientAuthModeQueryRequest = v.InferOutput<typeof PatientAuthModeQueryRequestSchema>

export const PatientAuthModeQueryResponseSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PatientAuthModeQueryResponse' }),
)

export type PatientAuthModeQueryResponse = v.InferOutput<typeof PatientAuthModeQueryResponseSchema>

export const PatientAuthNotificationSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'PatientAuthNotification' }),
)

export type PatientAuthNotification = v.InferOutput<typeof PatientAuthNotificationSchema>

export const PatientAuthNotificationAcknowledgementSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PatientAuthNotificationAcknowledgement' }),
)

export type PatientAuthNotificationAcknowledgement = v.InferOutput<
  typeof PatientAuthNotificationAcknowledgementSchema
>

export const PatientCareContextLinkSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PatientCareContextLink' }),
)

export type PatientCareContextLink = v.InferOutput<typeof PatientCareContextLinkSchema>

export const PatientCareContextLinkRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PatientCareContextLinkRequest' }),
)

export type PatientCareContextLinkRequest = v.InferOutput<
  typeof PatientCareContextLinkRequestSchema
>

export const PatientCareContextLinkResponseSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PatientCareContextLinkResponse' }),
)

export type PatientCareContextLinkResponse = v.InferOutput<
  typeof PatientCareContextLinkResponseSchema
>

export const PatientDiscoveryRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PatientDiscoveryRequest' }),
)

export type PatientDiscoveryRequest = v.InferOutput<typeof PatientDiscoveryRequestSchema>

export const PatientRepresentationSchema = v.pipe(
  v.object({
    careContexts: v.optional(v.array(CareContextRepresentationSchema)),
    display: v.string(),
    matchedBy: v.optional(v.array(IdentifierTypeSchema)),
    referenceNumber: v.string(),
  }),
  v.metadata({ ref: 'PatientRepresentation' }),
)

export type PatientRepresentation = v.InferOutput<typeof PatientRepresentationSchema>

export const PatientDiscoveryResultSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PatientDiscoveryResult' }),
)

export type PatientDiscoveryResult = v.InferOutput<typeof PatientDiscoveryResultSchema>

export const PatientIdentificationRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PatientIdentificationRequest' }),
)

export type PatientIdentificationRequest = v.InferOutput<typeof PatientIdentificationRequestSchema>

export const PatientIdentificationResponseSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PatientIdentificationResponse' }),
)

export type PatientIdentificationResponse = v.InferOutput<
  typeof PatientIdentificationResponseSchema
>

export const PatientLinkReferenceRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PatientLinkReferenceRequest' }),
)

export type PatientLinkReferenceRequest = v.InferOutput<typeof PatientLinkReferenceRequestSchema>

export const PatientLinkReferenceResultSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PatientLinkReferenceResult' }),
)

export type PatientLinkReferenceResult = v.InferOutput<typeof PatientLinkReferenceResultSchema>

export const PatientLinkResultSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PatientLinkResult' }),
)

export type PatientLinkResult = v.InferOutput<typeof PatientLinkResultSchema>

export const PatientSMSNotifcationRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PatientSMSNotifcationRequest' }),
)

export type PatientSMSNotifcationRequest = v.InferOutput<typeof PatientSMSNotifcationRequestSchema>

export const PatientSMSNotifcationResponseSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PatientSMSNotifcationResponse' }),
)

export type PatientSMSNotifcationResponse = v.InferOutput<
  typeof PatientSMSNotifcationResponseSchema
>

export const ServiceRoleSchema = v.pipe(
  v.picklist(['HIP', 'HIU', 'HIP_AND_HIU', 'HEALTH_LOCKER']),
  v.metadata({ ref: 'ServiceRole' }),
)

export type ServiceRole = v.InferOutput<typeof ServiceRoleSchema>

export const ServiceProfileResponseSchema = v.pipe(
  v.partial(
    v.object({
      active: v.boolean(),
      endpoints: v.array(EndpointSchema),
      id: v.string(),
      name: v.string(),
      type: ServiceRoleSchema,
    }),
  ),
  v.metadata({ ref: 'ServiceProfileResponse' }),
)

export type ServiceProfileResponse = v.InferOutput<typeof ServiceProfileResponseSchema>

export const SessionRequestSchema = v.pipe(
  v.object({
    clientId: v.string(),
    clientSecret: v.string(),
    grantType: v.picklist(['client_credentials', 'refresh_token']),
    refreshToken: v.optional(v.string()),
  }),
  v.metadata({ ref: 'SessionRequest' }),
)

export type SessionRequest = v.InferOutput<typeof SessionRequestSchema>

export const SessionResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'SessionResponse' }),
)

export type SessionResponse = v.InferOutput<typeof SessionResponseSchema>

export const ShareProfileAcknowledgementSchema = v.pipe(
  v.object({
    healthId: v.pipe(v.string(), v.metadata({ examples: ['<username>@<suffix>'] })),
    status: v.picklist(['SUCCESS', 'FAILURE']),
  }),
  v.metadata({ ref: 'ShareProfileAcknowledgement' }),
)

export type ShareProfileAcknowledgement = v.InferOutput<typeof ShareProfileAcknowledgementSchema>

export const ShareProfileRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'ShareProfileRequest' }),
)

export type ShareProfileRequest = v.InferOutput<typeof ShareProfileRequestSchema>

export const ShareProfileResultSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'ShareProfileResult' }),
)

export type ShareProfileResult = v.InferOutput<typeof ShareProfileResultSchema>

export const SubscriptionStatusSchema = v.pipe(
  v.picklist(['GRANTED', 'DENIED']),
  v.metadata({ ref: 'SubscriptionStatus' }),
)

export type SubscriptionStatus = v.InferOutput<typeof SubscriptionStatusSchema>

export const SubscriptionApprovalNotificationSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'SubscriptionApprovalNotification' }),
)

export type SubscriptionApprovalNotification = v.InferOutput<
  typeof SubscriptionApprovalNotificationSchema
>

export const SubscriptionRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'SubscriptionRequest' }),
)

export type SubscriptionRequest = v.InferOutput<typeof SubscriptionRequestSchema>

export const ConsentIdParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
)
export const ConsentRequestIdParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
)
export const LinkRefNumberParamsSchema = resolver(UuidSchemaSchema)
export const XCMIDParamsSchema = resolver(v.string())
export const XHIPIDParamsSchema = resolver(v.string())
export const XHIUIDParamsSchema = resolver(v.string())
export const AuthorizationParamsSchema = resolver(v.string())
export const ServiceIdParamsSchema = resolver(v.string())
