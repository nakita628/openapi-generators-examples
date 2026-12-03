import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const ObjectCoordinatesSchema = Schema.Struct({
  objectId: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The unique identifier for the object. It is an integer formatted as int64.',
      jsonSchemaExamples: [null],
    }),
  objectTypeId: Schema.String.annotate({
    description: 'The identifier for the type of object. It is a string.',
    jsonSchemaExamples: [null],
  }),
  portalId: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The unique identifier for the HubSpot portal. It is an integer.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type ObjectCoordinates = Schema.Schema.Type<typeof ObjectCoordinatesSchema>

export const CompanyCallerIdSchema = Schema.Struct({
  callerIdType: Schema.Literal('COMPANY')
    .pipe(Schema.withDecodingDefault(Effect.succeed('COMPANY')))
    .annotate({
      description:
        "A string representing the type of caller ID. The only valid value is 'COMPANY'.",
      jsonSchemaExamples: [null],
    }),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing the name associated with the company caller ID.',
      jsonSchemaExamples: [null],
    }),
  ),
  objectCoordinates: ObjectCoordinatesSchema,
}).annotate({ jsonSchemaExamples: [null] })

export type CompanyCallerId = Schema.Schema.Type<typeof CompanyCallerIdSchema>

export const FormattedPhoneNumberSchema = Schema.Struct({
  e164Number: Schema.String.annotate({
    description:
      'The phone number formatted in E.164 standard, which includes the country code and the subscriber number as a string.',
    jsonSchemaExamples: [null],
  }),
  extension: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An optional string representing the extension number associated with the phone number.',
      jsonSchemaExamples: [null],
    }),
  ),
  phoneNumberType: Schema.Literals([
    'FIXED_LINE',
    'FIXED_LINE_OR_MOBILE',
    'MOBILE',
    'PAGER',
    'PERSONAL_NUMBER',
    'PREMIUM_RATE',
    'SHARED_COST',
    'TOLL_FREE',
    'UAN',
    'UNKNOWN',
    'VOICEMAIL',
    'VOIP',
  ]).annotate({
    description:
      "The type of phone number, represented as a string. Valid values include 'FIXED_LINE', 'MOBILE', 'FIXED_LINE_OR_MOBILE', 'TOLL_FREE', 'PREMIUM_RATE', 'SHARED_COST', 'VOIP', 'PERSONAL_NUMBER', 'PAGER', 'UAN', 'VOICEMAIL', and 'UNKNOWN'.",
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type FormattedPhoneNumber = Schema.Schema.Type<typeof FormattedPhoneNumberSchema>

export const CompletedThirdPartyCallRequestSchema = Schema.Struct({
  callStartedTimestamp: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time when the call started, in ISO 8601 format.',
      jsonSchemaExamples: [null],
    }),
  ),
  createEngagement: Schema.Boolean.annotate({
    description: 'A boolean indicating whether an engagement should be created for this call.',
    jsonSchemaExamples: [null],
  }),
  durationSeconds: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The duration of the call in seconds, represented as an integer.',
      jsonSchemaExamples: [null],
    }),
  ),
  engagementProperties: Schema.Record(
    Schema.String,
    Schema.String.annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description:
      'A map of custom property names to their values, used to store additional information about the engagement.',
    jsonSchemaExamples: [null],
  }),
  externalCallId: Schema.String.annotate({
    description: 'A unique identifier for the call provided by the external system.',
    jsonSchemaExamples: [null],
  }),
  finalCallStatus: Schema.Literals([
    'BUSY',
    'CALLING_CRM_USER',
    'CANCELED',
    'COMPLETED',
    'CONNECTING',
    'FAILED',
    'HOLD',
    'IN_PROGRESS',
    'MISSED',
    'NO_ANSWER',
    'QUEUED',
    'RINGING',
    'UNKNOWN',
  ]).annotate({
    description:
      "The final status of the call. Valid values include 'QUEUED', 'RINGING', 'IN_PROGRESS', 'CANCELED', 'COMPLETED', 'BUSY', 'FAILED', 'NO_ANSWER', 'CONNECTING', 'CALLING_CRM_USER', 'MISSED', 'HOLD', and 'UNKNOWN'.",
    jsonSchemaExamples: [null],
  }),
  fromNumber: FormattedPhoneNumberSchema,
  potentialRecipientUserIds: Schema.Array(
    Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description:
      'An array of integers representing the user IDs of potential recipients of the call.',
    jsonSchemaExamples: [null],
  }),
  toNumber: FormattedPhoneNumberSchema,
  userId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The unique identifier of the user associated with the call. This is an integer.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type CompletedThirdPartyCallRequest = Schema.Schema.Type<
  typeof CompletedThirdPartyCallRequestSchema
>

export const ContactCallerIdSchema = Schema.Struct({
  callerIdType: Schema.Literal('CONTACT')
    .pipe(Schema.withDecodingDefault(Effect.succeed('CONTACT')))
    .annotate({
      description: "A string indicating the type of caller ID, which is 'CONTACT' by default.",
      jsonSchemaExamples: [null],
    }),
  email: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The email address of the contact, represented as a string.',
      jsonSchemaExamples: [null],
    }),
  ),
  firstName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The first name of the contact, represented as a string.',
      jsonSchemaExamples: [null],
    }),
  ),
  lastName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The last name of the contact, represented as a string.',
      jsonSchemaExamples: [null],
    }),
  ),
  objectCoordinates: ObjectCoordinatesSchema,
}).annotate({ jsonSchemaExamples: [null] })

export type ContactCallerId = Schema.Schema.Type<typeof ContactCallerIdSchema>

export const CompletedThirdPartyCallResponseSchema = Schema.Struct({
  callerIdMatches: Schema.Array(
    Schema.Union([ContactCallerIdSchema, CompanyCallerIdSchema]).annotate({
      jsonSchemaExamples: [null],
    }),
  ).annotate({
    description:
      'An array containing information about the caller ID matches. Each item in the array can be either a ContactCallerId or a CompanyCallerId object.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type CompletedThirdPartyCallResponse = Schema.Schema.Type<
  typeof CompletedThirdPartyCallResponseSchema
>

export const ErrorDetailSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status code associated with the error detail',
      jsonSchemaExamples: [null],
    }),
  ),
  context: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
        jsonSchemaExamples: [null],
      }),
    ).annotate({
      description: 'Context about the error condition',
      jsonSchemaExamples: ['{missingScopes=[scope1, scope2]}'],
    }),
  ),
  in: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the field or parameter in which the error was found.',
      jsonSchemaExamples: [null],
    }),
  ),
  message: Schema.String.annotate({
    description:
      'A human readable message describing the error along with remediation steps where appropriate',
    jsonSchemaExamples: [null],
  }),
  subCategory: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A specific category that contains more specific detail about the error',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description:
    'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
  jsonSchemaExamples: [null],
})

export type ErrorDetail = Schema.Schema.Type<typeof ErrorDetailSchema>

export const ErrorSchema = Schema.Struct({
  category: Schema.String.annotate({
    description: 'The error category',
    jsonSchemaExamples: [null],
  }),
  context: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
        jsonSchemaExamples: [null],
      }),
    ).annotate({
      description: 'Context about the error condition',
      jsonSchemaExamples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
    }),
  ),
  correlationId: Schema.String.check(Schema.isUUID()).annotate({
    description:
      'A unique identifier for the request. Include this value with any error reports or support tickets',
    jsonSchemaExamples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'],
  }),
  errors: Schema.optionalKey(
    Schema.Array(ErrorDetailSchema).annotate({
      description: 'further information about the error',
      jsonSchemaExamples: [null],
    }),
  ),
  links: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description:
        'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
      jsonSchemaExamples: [null],
    }),
  ),
  message: Schema.String.annotate({
    description:
      'A human readable message describing the error along with remediation steps where appropriate',
    jsonSchemaExamples: ['An error occurred'],
  }),
  subCategory: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A specific category that contains more specific detail about the error',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description:
    'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
  jsonSchemaExamples: [
    {
      message: 'Invalid input (details will vary based on the error)',
      correlationId: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
      category: 'VALIDATION_ERROR',
      links: { 'knowledge-base': 'https://www.hubspot.com/products/service/knowledge-base' },
    },
  ],
})

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const SpeakerSchema = Schema.Struct({
  email: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The email address of the speaker, represented as a string.',
      jsonSchemaExamples: [null],
    }),
  ),
  id: Schema.String.annotate({
    description: 'A unique identifier for the speaker, represented as a string.',
    jsonSchemaExamples: [null],
  }),
  name: Schema.String.annotate({
    description: 'The name of the speaker, represented as a string.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type Speaker = Schema.Schema.Type<typeof SpeakerSchema>

export const TranscriptCreateUtteranceSchema = Schema.Struct({
  endTimeMillis: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The end time of the utterance in milliseconds, represented as an integer.',
      jsonSchemaExamples: [null],
    }),
  languageCode: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The language code of the utterance, represented as a string.',
      jsonSchemaExamples: [null],
    }),
  ),
  speaker: SpeakerSchema,
  startTimeMillis: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The start time of the utterance in milliseconds, represented as an integer.',
      jsonSchemaExamples: [null],
    }),
  text: Schema.String.annotate({
    description: 'The content of the utterance as a string.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type TranscriptCreateUtterance = Schema.Schema.Type<typeof TranscriptCreateUtteranceSchema>

export const TranscriptCreateRequestSchema = Schema.Struct({
  engagementId: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'The unique identifier for the engagement associated with this transcript. It is an integer in int64 format.',
      jsonSchemaExamples: [null],
    }),
  transcriptCreateUtterances: Schema.Array(TranscriptCreateUtteranceSchema).annotate({
    description:
      'An array of utterances that make up the transcript. Each utterance is represented by a TranscriptCreateUtterance object.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type TranscriptCreateRequest = Schema.Schema.Type<typeof TranscriptCreateRequestSchema>

export const TranscriptCreateResponseSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The unique identifier for the created transcript, represented as a string.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type TranscriptCreateResponse = Schema.Schema.Type<typeof TranscriptCreateResponseSchema>

export const TranscriptUtteranceSchema = Schema.Struct({
  endTimeMillis: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'The end time of the utterance, given as a Unix timestamp in milliseconds. It marks when the utterance ended.',
      jsonSchemaExamples: [null],
    }),
  id: Schema.String.annotate({
    description: 'A unique identifier for the utterance, represented as a string.',
    jsonSchemaExamples: [null],
  }),
  languageCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The language code of the utterance, represented as a string. This indicates the language in which the text was spoken.',
      jsonSchemaExamples: [null],
    }),
  ),
  speaker: Schema.optionalKey(SpeakerSchema),
  startTimeMillis: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'The start time of the utterance, given as a Unix timestamp in milliseconds. It marks when the utterance began.',
      jsonSchemaExamples: [null],
    }),
  text: Schema.String.annotate({
    description:
      'The spoken text of the utterance. It is a string representing the actual words spoken.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type TranscriptUtterance = Schema.Schema.Type<typeof TranscriptUtteranceSchema>

export const TranscriptResponseSchema = Schema.Struct({
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The date and time when this transcript was created, in ISO 8601 date-time format.',
    jsonSchemaExamples: [null],
  }),
  engagementId: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'The unique identifier for the engagement associated with this transcript. It is an integer in int64 format.',
      jsonSchemaExamples: [null],
    }),
  id: Schema.String.annotate({
    description: 'The unique identifier for this transcript, represented as a string.',
    jsonSchemaExamples: [null],
  }),
  transcriptSource: Schema.Literals(['HUBSPOT_GENERATED', 'INTEGRATOR_GENERATED']).annotate({
    description:
      "Indicates the origin of the transcript, which can be either 'HUBSPOT_GENERATED' or 'INTEGRATOR_GENERATED'.",
    jsonSchemaExamples: [null],
  }),
  transcriptUtterances: Schema.Array(TranscriptUtteranceSchema).annotate({
    description:
      'An array of utterances that make up the transcript. Each utterance contains details such as text, timing, and speaker information.',
    jsonSchemaExamples: [null],
  }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The date and time when this transcript was last updated, in ISO 8601 date-time format.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type TranscriptResponse = Schema.Schema.Type<typeof TranscriptResponseSchema>

export const DeveloperHapikeySecurityScheme = { type: 'apiKey', name: 'hapikey', in: 'query' }
export const Oauth2SecurityScheme = {
  type: 'oauth2',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://app.hubspot.com/oauth/authorize',
      tokenUrl: 'https://api.hubapi.com/oauth/v1/token',
      scopes: {
        'crm.extensions_calling_transcripts.read': '',
        'crm.extensions_calling_transcripts.write': '',
        'crm.objects.contacts.highly_sensitive.read.v2': '',
        'crm.objects.contacts.highly_sensitive.write.v2': '',
        'crm.objects.contacts.read': '',
        'crm.objects.contacts.sensitive.read.v2': '',
        'crm.objects.contacts.sensitive.write.v2': '',
        'crm.objects.contacts.write': '',
        'crm.schemas.contacts.read': '',
        'crm.schemas.contacts.write': '',
      },
    },
  },
  'x-hubspot-app-availability': {
    'crm.extensions_calling_transcripts.read': { portal: ['public', 'private'], developer: false },
    'crm.extensions_calling_transcripts.write': { portal: ['public', 'private'], developer: false },
    'crm.objects.contacts.highly_sensitive.read.v2': { portal: ['private'], developer: false },
    'crm.objects.contacts.highly_sensitive.write.v2': { portal: ['private'], developer: false },
    'crm.objects.contacts.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: true,
    },
    'crm.objects.contacts.sensitive.read.v2': { portal: ['private'], developer: false },
    'crm.objects.contacts.sensitive.write.v2': { portal: ['private'], developer: false },
    'crm.objects.contacts.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.schemas.contacts.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: true,
    },
    'crm.schemas.contacts.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
  },
}

export const ErrorResponse = {
  description: 'An error occurred.',
  content: { '*/*': { schema: ErrorSchema, example: null } },
}

export const postCrmExtensionsCalling202609InboundCallHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CompletedThirdPartyCallRequestSchema),
  response: Schema.toStandardSchemaV1(CompletedThirdPartyCallResponseSchema),
})

export const postCrmExtensionsCalling202609TranscriptsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(TranscriptCreateRequestSchema),
  response: Schema.toStandardSchemaV1(TranscriptCreateResponseSchema),
})

export const getCrmExtensionsCalling202609TranscriptsTranscriptIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ transcriptId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  response: Schema.toStandardSchemaV1(TranscriptResponseSchema),
})

export const deleteCrmExtensionsCalling202609TranscriptsTranscriptIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ transcriptId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
})
