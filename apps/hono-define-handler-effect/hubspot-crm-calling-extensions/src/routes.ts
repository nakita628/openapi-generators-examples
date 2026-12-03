import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const ChannelConnectionSettingsPatchRequestSchema = Schema.Struct({
  isReady: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether the channel connection settings are ready.',
      jsonSchemaExamples: [null],
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL for the channel connection settings.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type ChannelConnectionSettingsPatchRequest = Schema.Schema.Type<
  typeof ChannelConnectionSettingsPatchRequestSchema
>

export const ChannelConnectionSettingsRequestSchema = Schema.Struct({
  isReady: Schema.Boolean.annotate({
    description: 'Indicates whether the channel connection settings are ready.',
    jsonSchemaExamples: [null],
  }),
  url: Schema.String.annotate({
    description: 'The URL associated with the channel connection settings.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type ChannelConnectionSettingsRequest = Schema.Schema.Type<
  typeof ChannelConnectionSettingsRequestSchema
>

export const ChannelConnectionSettingsResponseSchema = Schema.Struct({
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the channel connection settings were created.',
    jsonSchemaExamples: [null],
  }),
  isReady: Schema.Boolean.annotate({
    description: 'Indicates whether the channel connection settings are ready for use.',
    jsonSchemaExamples: [null],
  }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the channel connection settings were last updated.',
    jsonSchemaExamples: [null],
  }),
  url: Schema.String.annotate({
    description: 'The URL associated with the channel connection settings.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type ChannelConnectionSettingsResponse = Schema.Schema.Type<
  typeof ChannelConnectionSettingsResponseSchema
>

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
    .annotate({ description: 'The unique identifier for the object.', jsonSchemaExamples: [null] }),
  objectTypeId: Schema.String.annotate({
    description: 'The type identifier for the object.',
    jsonSchemaExamples: [null],
  }),
  portalId: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The unique identifier for the portal.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type ObjectCoordinates = Schema.Schema.Type<typeof ObjectCoordinatesSchema>

export const CompanyCallerIdSchema = Schema.Struct({
  callerIdType: Schema.Literal('COMPANY')
    .pipe(Schema.withDecodingDefault(Effect.succeed('COMPANY')))
    .annotate({
      description: "Specifies the type of caller ID, which is set to 'COMPANY' by default.",
      jsonSchemaExamples: [null],
    }),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name associated with the company caller ID.',
      jsonSchemaExamples: [null],
    }),
  ),
  objectCoordinates: ObjectCoordinatesSchema,
}).annotate({ jsonSchemaExamples: [null] })

export type CompanyCallerId = Schema.Schema.Type<typeof CompanyCallerIdSchema>

export const FormattedPhoneNumberSchema = Schema.Struct({
  e164Number: Schema.String.annotate({
    description: 'The phone number formatted in E.164 standard.',
    jsonSchemaExamples: [null],
  }),
  extension: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The extension number associated with the phone number.',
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
      'The type of phone number, with accepted values including FIXED_LINE, MOBILE, VOIP, and others.',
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
      description:
        'The timestamp indicating when the call started, formatted as a date-time string.',
      jsonSchemaExamples: [null],
    }),
  ),
  createEngagement: Schema.Boolean.annotate({
    description: 'Indicates whether an engagement should be created for the call.',
    jsonSchemaExamples: [null],
  }),
  durationSeconds: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The duration of the call in seconds.',
      jsonSchemaExamples: [null],
    }),
  ),
  engagementProperties: Schema.Record(
    Schema.String,
    Schema.String.annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description: 'Contains additional properties related to the engagement.',
    jsonSchemaExamples: [null],
  }),
  externalCallId: Schema.String.annotate({
    description: 'The unique identifier for the call from an external system.',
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
      'The final status of the call, with accepted values including: BUSY, CALLING_CRM_USER, CANCELED, COMPLETED, CONNECTING, FAILED, HOLD, IN_PROGRESS, MISSED, NO_ANSWER, QUEUED, RINGING, UNKNOWN.',
    jsonSchemaExamples: [null],
  }),
  fromNumber: FormattedPhoneNumberSchema,
  potentialRecipientUserIds: Schema.Array(
    Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
  ).annotate({ jsonSchemaExamples: [null] }),
  toNumber: FormattedPhoneNumberSchema,
  userId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The ID of the user associated with the call.',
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
      description: 'Specifies the type of caller ID, with the default value being CONTACT.',
      jsonSchemaExamples: [null],
    }),
  email: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The email address of the contact.',
      jsonSchemaExamples: [null],
    }),
  ),
  firstName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The first name of the contact.',
      jsonSchemaExamples: [null],
    }),
  ),
  lastName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The last name of the contact.',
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
  ).annotate({ jsonSchemaExamples: [null] }),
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

export const MarkRecordingAsReadyRequestSchema = Schema.Struct({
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
      description: 'The unique identifier for the engagement associated with the call recording.',
      jsonSchemaExamples: [null],
    }),
}).annotate({ jsonSchemaExamples: [null] })

export type MarkRecordingAsReadyRequest = Schema.Schema.Type<
  typeof MarkRecordingAsReadyRequestSchema
>

export const RecordingSettingsPatchRequestSchema = Schema.Struct({
  urlToRetrieveAuthedRecording: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL used to access authenticated call recordings.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type RecordingSettingsPatchRequest = Schema.Schema.Type<
  typeof RecordingSettingsPatchRequestSchema
>

export const RecordingSettingsRequestSchema = Schema.Struct({
  urlToRetrieveAuthedRecording: Schema.String.annotate({
    description: 'The URL used to access authenticated call recordings.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type RecordingSettingsRequest = Schema.Schema.Type<typeof RecordingSettingsRequestSchema>

export const RecordingSettingsResponseSchema = Schema.Struct({
  urlToRetrieveAuthedRecording: Schema.String.annotate({
    description: 'The URL used to retrieve authenticated call recordings.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type RecordingSettingsResponse = Schema.Schema.Type<typeof RecordingSettingsResponseSchema>

export const SettingsPatchRequestSchema = Schema.Struct({
  height: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The height setting for the calling extension interface.',
      jsonSchemaExamples: [null],
    }),
  ),
  isReady: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Specifies whether the calling extension is ready for use.',
      jsonSchemaExamples: [null],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the calling extension.',
      jsonSchemaExamples: [null],
    }),
  ),
  supportsCustomObjects: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if the calling extension supports custom objects.',
      jsonSchemaExamples: [null],
    }),
  ),
  supportsInboundCalling: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if the calling extension supports inbound calling.',
      jsonSchemaExamples: [null],
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL associated with the calling extension settings.',
      jsonSchemaExamples: [null],
    }),
  ),
  usesCallingWindow: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if the calling extension uses a calling window.',
      jsonSchemaExamples: [null],
    }),
  ),
  usesRemote: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if the calling extension uses a remote connection.',
      jsonSchemaExamples: [null],
    }),
  ),
  width: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The width setting for the calling extension interface.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type SettingsPatchRequest = Schema.Schema.Type<typeof SettingsPatchRequestSchema>

export const SettingsRequestSchema = Schema.Struct({
  height: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Specifies the height of the calling extension interface.',
    jsonSchemaExamples: [null],
  }),
  isReady: Schema.Boolean.annotate({
    description: 'Indicates if the calling extension is ready for use.',
    jsonSchemaExamples: [null],
  }),
  name: Schema.String.annotate({
    description: 'The name of the calling extension.',
    jsonSchemaExamples: [null],
  }),
  supportsCustomObjects: Schema.Boolean.annotate({
    description: 'Indicates if the calling extension supports custom objects.',
    jsonSchemaExamples: [null],
  }),
  supportsInboundCalling: Schema.Boolean.annotate({
    description: 'Indicates if the calling extension supports inbound calling.',
    jsonSchemaExamples: [null],
  }),
  url: Schema.String.annotate({
    description: 'The URL associated with the calling extension.',
    jsonSchemaExamples: [null],
  }),
  usesCallingWindow: Schema.Boolean.annotate({
    description: 'Indicates if the calling extension uses a separate calling window.',
    jsonSchemaExamples: [null],
  }),
  usesRemote: Schema.Boolean.annotate({
    description: 'Indicates if the calling extension uses remote services.',
    jsonSchemaExamples: [null],
  }),
  width: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Specifies the width of the calling extension interface.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type SettingsRequest = Schema.Schema.Type<typeof SettingsRequestSchema>

export const SettingsResponseSchema = Schema.Struct({
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the calling extension settings were created.',
    jsonSchemaExamples: [null],
  }),
  height: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The height of the calling extension interface.',
    jsonSchemaExamples: [null],
  }),
  isReady: Schema.Boolean.annotate({
    description: 'Specifies whether the calling extension settings are ready for use.',
    jsonSchemaExamples: [null],
  }),
  name: Schema.String.annotate({
    description: 'The name of the calling extension.',
    jsonSchemaExamples: [null],
  }),
  supportsCustomObjects: Schema.Boolean.annotate({
    description: 'Indicates if the calling extension supports custom objects.',
    jsonSchemaExamples: [null],
  }),
  supportsInboundCalling: Schema.Boolean.annotate({
    description: 'Indicates if the calling extension supports inbound calling.',
    jsonSchemaExamples: [null],
  }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the calling extension settings were last updated.',
    jsonSchemaExamples: [null],
  }),
  url: Schema.String.annotate({
    description: 'The URL associated with the calling extension.',
    jsonSchemaExamples: [null],
  }),
  usesCallingWindow: Schema.Boolean.annotate({
    description: 'Specifies if the calling extension uses a dedicated calling window.',
    jsonSchemaExamples: [null],
  }),
  usesRemote: Schema.Boolean.annotate({
    description: 'Indicates if the calling extension uses a remote service.',
    jsonSchemaExamples: [null],
  }),
  width: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The width of the calling extension interface.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type SettingsResponse = Schema.Schema.Type<typeof SettingsResponseSchema>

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

export const postCrmExtensionsCalling202609RecordingsReadyHandler = defineHandler({
  json: Schema.toStandardSchemaV1(MarkRecordingAsReadyRequestSchema),
})

export const getCrmExtensionsCalling202609AppIdSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      appId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(SettingsResponseSchema),
})

export const postCrmExtensionsCalling202609AppIdSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      appId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(SettingsRequestSchema),
  response: Schema.toStandardSchemaV1(SettingsResponseSchema),
})

export const deleteCrmExtensionsCalling202609AppIdSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      appId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
})

export const patchCrmExtensionsCalling202609AppIdSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      appId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(SettingsPatchRequestSchema),
  response: Schema.toStandardSchemaV1(SettingsResponseSchema),
})

export const getCrmExtensionsCalling202609AppIdSettingsChannelConnectionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      appId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(ChannelConnectionSettingsResponseSchema),
})

export const postCrmExtensionsCalling202609AppIdSettingsChannelConnectionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      appId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(ChannelConnectionSettingsRequestSchema),
  response: Schema.toStandardSchemaV1(ChannelConnectionSettingsResponseSchema),
})

export const deleteCrmExtensionsCalling202609AppIdSettingsChannelConnectionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      appId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
})

export const patchCrmExtensionsCalling202609AppIdSettingsChannelConnectionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      appId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(ChannelConnectionSettingsPatchRequestSchema),
  response: Schema.toStandardSchemaV1(ChannelConnectionSettingsResponseSchema),
})

export const getCrmExtensionsCalling202609AppIdSettingsRecordingHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      appId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(RecordingSettingsResponseSchema),
})

export const postCrmExtensionsCalling202609AppIdSettingsRecordingHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      appId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(RecordingSettingsRequestSchema),
  response: Schema.toStandardSchemaV1(RecordingSettingsResponseSchema),
})

export const patchCrmExtensionsCalling202609AppIdSettingsRecordingHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      appId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(RecordingSettingsPatchRequestSchema),
  response: Schema.toStandardSchemaV1(RecordingSettingsResponseSchema),
})
