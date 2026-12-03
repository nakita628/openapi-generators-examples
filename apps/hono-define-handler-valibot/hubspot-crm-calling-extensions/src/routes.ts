import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ChannelConnectionSettingsPatchRequestSchema = v.pipe(
  v.partial(
    v.object({
      isReady: v.pipe(
        v.boolean(),
        v.description('Indicates whether the channel connection settings are ready.'),
        v.metadata({ examples: [null] }),
      ),
      url: v.pipe(
        v.string(),
        v.description('The URL for the channel connection settings.'),
        v.metadata({ examples: [null] }),
      ),
    }),
  ),
  v.metadata({ examples: [null] }),
)

export type ChannelConnectionSettingsPatchRequest = v.InferOutput<
  typeof ChannelConnectionSettingsPatchRequestSchema
>

export const ChannelConnectionSettingsRequestSchema = v.pipe(
  v.object({
    isReady: v.pipe(
      v.boolean(),
      v.description('Indicates whether the channel connection settings are ready.'),
      v.metadata({ examples: [null] }),
    ),
    url: v.pipe(
      v.string(),
      v.description('The URL associated with the channel connection settings.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type ChannelConnectionSettingsRequest = v.InferOutput<
  typeof ChannelConnectionSettingsRequestSchema
>

export const ChannelConnectionSettingsResponseSchema = v.pipe(
  v.object({
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time when the channel connection settings were created.'),
      v.metadata({ examples: [null] }),
    ),
    isReady: v.pipe(
      v.boolean(),
      v.description('Indicates whether the channel connection settings are ready for use.'),
      v.metadata({ examples: [null] }),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time when the channel connection settings were last updated.'),
      v.metadata({ examples: [null] }),
    ),
    url: v.pipe(
      v.string(),
      v.description('The URL associated with the channel connection settings.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type ChannelConnectionSettingsResponse = v.InferOutput<
  typeof ChannelConnectionSettingsResponseSchema
>

export const ObjectCoordinatesSchema = v.pipe(
  v.object({
    objectId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The unique identifier for the object.'),
      v.metadata({ examples: [null] }),
    ),
    objectTypeId: v.pipe(
      v.string(),
      v.description('The type identifier for the object.'),
      v.metadata({ examples: [null] }),
    ),
    portalId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The unique identifier for the portal.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type ObjectCoordinates = v.InferOutput<typeof ObjectCoordinatesSchema>

export const CompanyCallerIdSchema = v.pipe(
  v.object({
    callerIdType: v.pipe(
      v.optional(v.literal('COMPANY'), 'COMPANY'),
      v.description("Specifies the type of caller ID, which is set to 'COMPANY' by default."),
      v.metadata({ examples: [null] }),
    ),
    name: v.optional(
      v.pipe(
        v.string(),
        v.description('The name associated with the company caller ID.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    objectCoordinates: ObjectCoordinatesSchema,
  }),
  v.metadata({ examples: [null] }),
)

export type CompanyCallerId = v.InferOutput<typeof CompanyCallerIdSchema>

export const FormattedPhoneNumberSchema = v.pipe(
  v.object({
    e164Number: v.pipe(
      v.string(),
      v.description('The phone number formatted in E.164 standard.'),
      v.metadata({ examples: [null] }),
    ),
    extension: v.optional(
      v.pipe(
        v.string(),
        v.description('The extension number associated with the phone number.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    phoneNumberType: v.pipe(
      v.picklist([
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
      ]),
      v.description(
        'The type of phone number, with accepted values including FIXED_LINE, MOBILE, VOIP, and others.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type FormattedPhoneNumber = v.InferOutput<typeof FormattedPhoneNumberSchema>

export const CompletedThirdPartyCallRequestSchema = v.pipe(
  v.object({
    callStartedTimestamp: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The timestamp indicating when the call started, formatted as a date-time string.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    createEngagement: v.pipe(
      v.boolean(),
      v.description('Indicates whether an engagement should be created for the call.'),
      v.metadata({ examples: [null] }),
    ),
    durationSeconds: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The duration of the call in seconds.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    engagementProperties: v.pipe(
      v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description('Contains additional properties related to the engagement.'),
      v.metadata({ examples: [null] }),
    ),
    externalCallId: v.pipe(
      v.string(),
      v.description('The unique identifier for the call from an external system.'),
      v.metadata({ examples: [null] }),
    ),
    finalCallStatus: v.pipe(
      v.picklist([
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
      ]),
      v.description(
        'The final status of the call, with accepted values including: BUSY, CALLING_CRM_USER, CANCELED, COMPLETED, CONNECTING, FAILED, HOLD, IN_PROGRESS, MISSED, NO_ANSWER, QUEUED, RINGING, UNKNOWN.',
      ),
      v.metadata({ examples: [null] }),
    ),
    fromNumber: FormattedPhoneNumberSchema,
    potentialRecipientUserIds: v.pipe(
      v.array(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [null] }),
        ),
      ),
      v.metadata({ examples: [null] }),
    ),
    toNumber: FormattedPhoneNumberSchema,
    userId: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The ID of the user associated with the call.'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type CompletedThirdPartyCallRequest = v.InferOutput<
  typeof CompletedThirdPartyCallRequestSchema
>

export const ContactCallerIdSchema = v.pipe(
  v.object({
    callerIdType: v.pipe(
      v.optional(v.literal('CONTACT'), 'CONTACT'),
      v.description('Specifies the type of caller ID, with the default value being CONTACT.'),
      v.metadata({ examples: [null] }),
    ),
    email: v.optional(
      v.pipe(
        v.string(),
        v.description('The email address of the contact.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    firstName: v.optional(
      v.pipe(
        v.string(),
        v.description('The first name of the contact.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    lastName: v.optional(
      v.pipe(
        v.string(),
        v.description('The last name of the contact.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    objectCoordinates: ObjectCoordinatesSchema,
  }),
  v.metadata({ examples: [null] }),
)

export type ContactCallerId = v.InferOutput<typeof ContactCallerIdSchema>

export const CompletedThirdPartyCallResponseSchema = v.pipe(
  v.object({
    callerIdMatches: v.pipe(
      v.array(
        v.pipe(
          v.union([ContactCallerIdSchema, CompanyCallerIdSchema]),
          v.metadata({ examples: [null] }),
        ),
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type CompletedThirdPartyCallResponse = v.InferOutput<
  typeof CompletedThirdPartyCallResponseSchema
>

export const ErrorDetailSchema = v.pipe(
  v.object({
    code: v.optional(
      v.pipe(
        v.string(),
        v.description('The status code associated with the error detail'),
        v.metadata({ examples: [null] }),
      ),
    ),
    context: v.optional(
      v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            v.metadata({ examples: [null] }),
          ),
        ),
        v.description('Context about the error condition'),
        v.metadata({ examples: ['{missingScopes=[scope1, scope2]}'] }),
      ),
    ),
    in: v.optional(
      v.pipe(
        v.string(),
        v.description('The name of the field or parameter in which the error was found.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    message: v.pipe(
      v.string(),
      v.description(
        'A human readable message describing the error along with remediation steps where appropriate',
      ),
      v.metadata({ examples: [null] }),
    ),
    subCategory: v.optional(
      v.pipe(
        v.string(),
        v.description('A specific category that contains more specific detail about the error'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.description(
    'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
  ),
  v.metadata({ examples: [null] }),
)

export type ErrorDetail = v.InferOutput<typeof ErrorDetailSchema>

export const ErrorSchema = v.pipe(
  v.object({
    category: v.pipe(
      v.string(),
      v.description('The error category'),
      v.metadata({ examples: [null] }),
    ),
    context: v.optional(
      v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            v.metadata({ examples: [null] }),
          ),
        ),
        v.description('Context about the error condition'),
        v.metadata({
          examples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
        }),
      ),
    ),
    correlationId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'A unique identifier for the request. Include this value with any error reports or support tickets',
      ),
      v.metadata({ examples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'] }),
    ),
    errors: v.optional(
      v.pipe(
        v.array(ErrorDetailSchema),
        v.description('further information about the error'),
        v.metadata({ examples: [null] }),
      ),
    ),
    links: v.optional(
      v.pipe(
        v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    message: v.pipe(
      v.string(),
      v.description(
        'A human readable message describing the error along with remediation steps where appropriate',
      ),
      v.metadata({ examples: ['An error occurred'] }),
    ),
    subCategory: v.optional(
      v.pipe(
        v.string(),
        v.description('A specific category that contains more specific detail about the error'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.description(
    'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
  ),
  v.metadata({
    examples: [
      {
        message: 'Invalid input (details will vary based on the error)',
        correlationId: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
        category: 'VALIDATION_ERROR',
        links: { 'knowledge-base': 'https://www.hubspot.com/products/service/knowledge-base' },
      },
    ],
  }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const MarkRecordingAsReadyRequestSchema = v.pipe(
  v.object({
    engagementId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The unique identifier for the engagement associated with the call recording.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type MarkRecordingAsReadyRequest = v.InferOutput<typeof MarkRecordingAsReadyRequestSchema>

export const RecordingSettingsPatchRequestSchema = v.pipe(
  v.partial(
    v.object({
      urlToRetrieveAuthedRecording: v.pipe(
        v.string(),
        v.description('The URL used to access authenticated call recordings.'),
        v.metadata({ examples: [null] }),
      ),
    }),
  ),
  v.metadata({ examples: [null] }),
)

export type RecordingSettingsPatchRequest = v.InferOutput<
  typeof RecordingSettingsPatchRequestSchema
>

export const RecordingSettingsRequestSchema = v.pipe(
  v.object({
    urlToRetrieveAuthedRecording: v.pipe(
      v.string(),
      v.description('The URL used to access authenticated call recordings.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type RecordingSettingsRequest = v.InferOutput<typeof RecordingSettingsRequestSchema>

export const RecordingSettingsResponseSchema = v.pipe(
  v.object({
    urlToRetrieveAuthedRecording: v.pipe(
      v.string(),
      v.description('The URL used to retrieve authenticated call recordings.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type RecordingSettingsResponse = v.InferOutput<typeof RecordingSettingsResponseSchema>

export const SettingsPatchRequestSchema = v.pipe(
  v.partial(
    v.object({
      height: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The height setting for the calling extension interface.'),
        v.metadata({ examples: [null] }),
      ),
      isReady: v.pipe(
        v.boolean(),
        v.description('Specifies whether the calling extension is ready for use.'),
        v.metadata({ examples: [null] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the calling extension.'),
        v.metadata({ examples: [null] }),
      ),
      supportsCustomObjects: v.pipe(
        v.boolean(),
        v.description('Indicates if the calling extension supports custom objects.'),
        v.metadata({ examples: [null] }),
      ),
      supportsInboundCalling: v.pipe(
        v.boolean(),
        v.description('Indicates if the calling extension supports inbound calling.'),
        v.metadata({ examples: [null] }),
      ),
      url: v.pipe(
        v.string(),
        v.description('The URL associated with the calling extension settings.'),
        v.metadata({ examples: [null] }),
      ),
      usesCallingWindow: v.pipe(
        v.boolean(),
        v.description('Indicates if the calling extension uses a calling window.'),
        v.metadata({ examples: [null] }),
      ),
      usesRemote: v.pipe(
        v.boolean(),
        v.description('Indicates if the calling extension uses a remote connection.'),
        v.metadata({ examples: [null] }),
      ),
      width: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The width setting for the calling extension interface.'),
        v.metadata({ examples: [null] }),
      ),
    }),
  ),
  v.metadata({ examples: [null] }),
)

export type SettingsPatchRequest = v.InferOutput<typeof SettingsPatchRequestSchema>

export const SettingsRequestSchema = v.pipe(
  v.object({
    height: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Specifies the height of the calling extension interface.'),
      v.metadata({ examples: [null] }),
    ),
    isReady: v.pipe(
      v.boolean(),
      v.description('Indicates if the calling extension is ready for use.'),
      v.metadata({ examples: [null] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the calling extension.'),
      v.metadata({ examples: [null] }),
    ),
    supportsCustomObjects: v.pipe(
      v.boolean(),
      v.description('Indicates if the calling extension supports custom objects.'),
      v.metadata({ examples: [null] }),
    ),
    supportsInboundCalling: v.pipe(
      v.boolean(),
      v.description('Indicates if the calling extension supports inbound calling.'),
      v.metadata({ examples: [null] }),
    ),
    url: v.pipe(
      v.string(),
      v.description('The URL associated with the calling extension.'),
      v.metadata({ examples: [null] }),
    ),
    usesCallingWindow: v.pipe(
      v.boolean(),
      v.description('Indicates if the calling extension uses a separate calling window.'),
      v.metadata({ examples: [null] }),
    ),
    usesRemote: v.pipe(
      v.boolean(),
      v.description('Indicates if the calling extension uses remote services.'),
      v.metadata({ examples: [null] }),
    ),
    width: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Specifies the width of the calling extension interface.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type SettingsRequest = v.InferOutput<typeof SettingsRequestSchema>

export const SettingsResponseSchema = v.pipe(
  v.object({
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time when the calling extension settings were created.'),
      v.metadata({ examples: [null] }),
    ),
    height: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The height of the calling extension interface.'),
      v.metadata({ examples: [null] }),
    ),
    isReady: v.pipe(
      v.boolean(),
      v.description('Specifies whether the calling extension settings are ready for use.'),
      v.metadata({ examples: [null] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the calling extension.'),
      v.metadata({ examples: [null] }),
    ),
    supportsCustomObjects: v.pipe(
      v.boolean(),
      v.description('Indicates if the calling extension supports custom objects.'),
      v.metadata({ examples: [null] }),
    ),
    supportsInboundCalling: v.pipe(
      v.boolean(),
      v.description('Indicates if the calling extension supports inbound calling.'),
      v.metadata({ examples: [null] }),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time when the calling extension settings were last updated.'),
      v.metadata({ examples: [null] }),
    ),
    url: v.pipe(
      v.string(),
      v.description('The URL associated with the calling extension.'),
      v.metadata({ examples: [null] }),
    ),
    usesCallingWindow: v.pipe(
      v.boolean(),
      v.description('Specifies if the calling extension uses a dedicated calling window.'),
      v.metadata({ examples: [null] }),
    ),
    usesRemote: v.pipe(
      v.boolean(),
      v.description('Indicates if the calling extension uses a remote service.'),
      v.metadata({ examples: [null] }),
    ),
    width: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The width of the calling extension interface.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type SettingsResponse = v.InferOutput<typeof SettingsResponseSchema>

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
  json: CompletedThirdPartyCallRequestSchema,
  response: CompletedThirdPartyCallResponseSchema,
})

export const postCrmExtensionsCalling202609RecordingsReadyHandler = defineHandler({
  json: MarkRecordingAsReadyRequestSchema,
})

export const getCrmExtensionsCalling202609AppIdSettingsHandler = defineHandler({
  param: v.object({
    appId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  response: SettingsResponseSchema,
})

export const postCrmExtensionsCalling202609AppIdSettingsHandler = defineHandler({
  param: v.object({
    appId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  json: SettingsRequestSchema,
  response: SettingsResponseSchema,
})

export const deleteCrmExtensionsCalling202609AppIdSettingsHandler = defineHandler({
  param: v.object({
    appId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
})

export const patchCrmExtensionsCalling202609AppIdSettingsHandler = defineHandler({
  param: v.object({
    appId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  json: SettingsPatchRequestSchema,
  response: SettingsResponseSchema,
})

export const getCrmExtensionsCalling202609AppIdSettingsChannelConnectionHandler = defineHandler({
  param: v.object({
    appId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  response: ChannelConnectionSettingsResponseSchema,
})

export const postCrmExtensionsCalling202609AppIdSettingsChannelConnectionHandler = defineHandler({
  param: v.object({
    appId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  json: ChannelConnectionSettingsRequestSchema,
  response: ChannelConnectionSettingsResponseSchema,
})

export const deleteCrmExtensionsCalling202609AppIdSettingsChannelConnectionHandler = defineHandler({
  param: v.object({
    appId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
})

export const patchCrmExtensionsCalling202609AppIdSettingsChannelConnectionHandler = defineHandler({
  param: v.object({
    appId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  json: ChannelConnectionSettingsPatchRequestSchema,
  response: ChannelConnectionSettingsResponseSchema,
})

export const getCrmExtensionsCalling202609AppIdSettingsRecordingHandler = defineHandler({
  param: v.object({
    appId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  response: RecordingSettingsResponseSchema,
})

export const postCrmExtensionsCalling202609AppIdSettingsRecordingHandler = defineHandler({
  param: v.object({
    appId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  json: RecordingSettingsRequestSchema,
  response: RecordingSettingsResponseSchema,
})

export const patchCrmExtensionsCalling202609AppIdSettingsRecordingHandler = defineHandler({
  param: v.object({
    appId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  json: RecordingSettingsPatchRequestSchema,
  response: RecordingSettingsResponseSchema,
})
