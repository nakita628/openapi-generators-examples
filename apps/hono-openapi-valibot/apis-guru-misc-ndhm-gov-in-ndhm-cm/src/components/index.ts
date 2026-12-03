import { resolver } from 'hono-openapi'
import * as v from 'valibot'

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

export const ConsentAcknowledgementSchema = v.pipe(
  v.object({
    consentId: v.pipe(v.string(), v.metadata({ examples: ['<consent-artefact-id>'] })),
    status: v.picklist(['OK', 'UNKNOWN']),
  }),
  v.metadata({ ref: 'ConsentAcknowledgement' }),
)

export type ConsentAcknowledgement = v.InferOutput<typeof ConsentAcknowledgementSchema>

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

export const ConsentManagerPatientIDSchema = v.pipe(
  v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['hinapatel79@ndhm'] })) }),
  v.metadata({ ref: 'ConsentManagerPatientID' }),
)

export type ConsentManagerPatientID = v.InferOutput<typeof ConsentManagerPatientIDSchema>

export const HITypeEnumSchema = v.pipe(
  v.picklist(['OPConsultation', 'Prescription', 'DischargeSummary', 'DiagnosticReport']),
  v.metadata({ ref: 'HITypeEnum' }),
)

export type HITypeEnum = v.InferOutput<typeof HITypeEnumSchema>

export const OrganizationRepresentationSchema = v.pipe(
  v.object({ id: v.string() }),
  v.metadata({ ref: 'OrganizationRepresentation' }),
)

export type OrganizationRepresentation = v.InferOutput<typeof OrganizationRepresentationSchema>

export const PermissionSchema = v.pipe(
  v.object({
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
      v.object({
        system: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['https://www.mciindia.org'] })),
        ),
        type: v.pipe(v.string(), v.metadata({ examples: ['REGNO'] })),
        value: v.pipe(v.string(), v.metadata({ examples: ['MH1001'] })),
      }),
    ),
    name: v.pipe(v.string(), v.metadata({ examples: ['Dr. Manju'] })),
  }),
  v.metadata({ ref: 'Requester' }),
)

export type Requester = v.InferOutput<typeof RequesterSchema>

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
  v.metadata({ ref: 'DateRange' }),
)

export type DateRange = v.InferOutput<typeof DateRangeSchema>

export const ErrorSchema = v.pipe(
  v.object({ code: v.union([v.literal(1000), v.literal(10001)]), message: v.string() }),
  v.metadata({ ref: 'Error' }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const ErrorResponseSchema = v.pipe(
  v.partial(v.object({ error: ErrorSchema })),
  v.metadata({ ref: 'ErrorResponse' }),
)

export type ErrorResponse = v.InferOutput<typeof ErrorResponseSchema>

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

export const ConsentSchema = v.pipe(v.object({ id: v.string() }), v.metadata({ ref: 'consent' }))

export type Consent = v.InferOutput<typeof ConsentSchema>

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
  v.metadata({ ref: 'KeyObject' }),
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
        id: v.pipe(v.string(), v.metadata({ examples: [100005] })),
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
      timestamp: TimestampSchemaSchema,
    }),
  ),
  v.metadata({ ref: 'HeartbeatResponse' }),
)

export type HeartbeatResponse = v.InferOutput<typeof HeartbeatResponseSchema>

export const IdentifierTypeSchema = v.pipe(
  v.picklist(['MOBILE', 'MR']),
  v.metadata({ ref: 'IdentifierType' }),
)

export type IdentifierType = v.InferOutput<typeof IdentifierTypeSchema>

export const IdentifierSchema = v.pipe(
  v.object({
    type: IdentifierTypeSchema,
    value: v.pipe(v.string(), v.metadata({ examples: ['+919800083232'] })),
  }),
  v.metadata({ ref: 'Identifier' }),
)

export type Identifier = v.InferOutput<typeof IdentifierSchema>

export const MetaSchema = v.pipe(
  v.object({
    communicationExpiry: v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['2019-12-30T12:01:55Z'] })),
    ),
    communicationHint: v.optional(v.string()),
    communicationMedium: v.picklist(['MOBILE', 'EMAIL']),
  }),
  v.metadata({ ref: 'Meta' }),
)

export type Meta = v.InferOutput<typeof MetaSchema>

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
    v.description('Demographic details must be same as registered'),
  ),
  v.metadata({ ref: 'PatientDemographic' }),
)

export type PatientDemographic = v.InferOutput<typeof PatientDemographicSchema>

export const PatientAuthConfirmRequestSchema = v.pipe(
  v.object({
    credential: v.pipe(
      v.partial(v.object({ authCode: v.string(), demographic: PatientDemographicSchema })),
      v.description('note, demographic details are only required for demographic verfication.'),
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

export const PatientRepresentationSchema = v.pipe(
  v.object({
    careContexts: v.array(CareContextRepresentationSchema),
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
  }),
  v.metadata({ ref: 'PatientIdentificationRequest' }),
)

export type PatientIdentificationRequest = v.InferOutput<typeof PatientIdentificationRequestSchema>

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

export const ShareProfileAcknowledgementSchema = v.pipe(
  v.object({
    healthId: v.pipe(v.string(), v.metadata({ examples: ['<username>@<suffix>'] })),
    status: v.picklist(['SUCCESS', 'FAILURE']),
  }),
  v.metadata({ ref: 'ShareProfileAcknowledgement' }),
)

export type ShareProfileAcknowledgement = v.InferOutput<typeof ShareProfileAcknowledgementSchema>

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
export const AuthorizationParamsSchema = resolver(v.string())
