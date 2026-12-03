import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const ChannelConnectionSettingsPatchRequestSchema = type({
  'isReady?': type('boolean').describe(
    'Indicates whether the channel connection settings are ready.',
  ),
  'url?': type('string').describe('The URL for the channel connection settings.'),
}).configure({ ref: 'ChannelConnectionSettingsPatchRequest' })

export type ChannelConnectionSettingsPatchRequest =
  typeof ChannelConnectionSettingsPatchRequestSchema.infer

export const ChannelConnectionSettingsRequestSchema = type({
  isReady: type('boolean').describe('Indicates whether the channel connection settings are ready.'),
  url: type('string').describe('The URL associated with the channel connection settings.'),
}).configure({ ref: 'ChannelConnectionSettingsRequest' })

export type ChannelConnectionSettingsRequest = typeof ChannelConnectionSettingsRequestSchema.infer

export const ChannelConnectionSettingsResponseSchema = type({
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the channel connection settings were created.'),
  isReady: type('boolean').describe(
    'Indicates whether the channel connection settings are ready for use.',
  ),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the channel connection settings were last updated.'),
  url: type('string').describe('The URL associated with the channel connection settings.'),
}).configure({ ref: 'ChannelConnectionSettingsResponse' })

export type ChannelConnectionSettingsResponse = typeof ChannelConnectionSettingsResponseSchema.infer

export const ObjectCoordinatesSchema = type({
  objectId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The unique identifier for the object.'),
  objectTypeId: type('string').describe('The type identifier for the object.'),
  portalId: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The unique identifier for the portal.',
  ),
}).configure({ ref: 'ObjectCoordinates' })

export type ObjectCoordinates = typeof ObjectCoordinatesSchema.infer

export const CompanyCallerIdSchema = type({
  callerIdType: type("'COMPANY'").describe(
    "Specifies the type of caller ID, which is set to 'COMPANY' by default.",
  ),
  'name?': type('string').describe('The name associated with the company caller ID.'),
  objectCoordinates: ObjectCoordinatesSchema,
}).configure({ ref: 'CompanyCallerId' })

export type CompanyCallerId = typeof CompanyCallerIdSchema.infer

export const FormattedPhoneNumberSchema = type({
  e164Number: type('string').describe('The phone number formatted in E.164 standard.'),
  'extension?': type('string').describe('The extension number associated with the phone number.'),
  phoneNumberType: type(
    "'FIXED_LINE' | 'FIXED_LINE_OR_MOBILE' | 'MOBILE' | 'PAGER' | 'PERSONAL_NUMBER' | 'PREMIUM_RATE' | 'SHARED_COST' | 'TOLL_FREE' | 'UAN' | 'UNKNOWN' | 'VOICEMAIL' | 'VOIP'",
  ).describe(
    'The type of phone number, with accepted values including FIXED_LINE, MOBILE, VOIP, and others.',
  ),
}).configure({ ref: 'FormattedPhoneNumber' })

export type FormattedPhoneNumber = typeof FormattedPhoneNumberSchema.infer

export const CompletedThirdPartyCallRequestSchema = type({
  'callStartedTimestamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp indicating when the call started, formatted as a date-time string.'),
  createEngagement: type('boolean').describe(
    'Indicates whether an engagement should be created for the call.',
  ),
  'durationSeconds?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The duration of the call in seconds.',
  ),
  engagementProperties: type({ '[string]': 'string' }).describe(
    'Contains additional properties related to the engagement.',
  ),
  externalCallId: type('string').describe(
    'The unique identifier for the call from an external system.',
  ),
  finalCallStatus: type(
    "'BUSY' | 'CALLING_CRM_USER' | 'CANCELED' | 'COMPLETED' | 'CONNECTING' | 'FAILED' | 'HOLD' | 'IN_PROGRESS' | 'MISSED' | 'NO_ANSWER' | 'QUEUED' | 'RINGING' | 'UNKNOWN'",
  ).describe(
    'The final status of the call, with accepted values including: BUSY, CALLING_CRM_USER, CANCELED, COMPLETED, CONNECTING, FAILED, HOLD, IN_PROGRESS, MISSED, NO_ANSWER, QUEUED, RINGING, UNKNOWN.',
  ),
  fromNumber: FormattedPhoneNumberSchema,
  potentialRecipientUserIds: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).array(),
  toNumber: FormattedPhoneNumberSchema,
  'userId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The ID of the user associated with the call.',
  ),
}).configure({ ref: 'CompletedThirdPartyCallRequest' })

export type CompletedThirdPartyCallRequest = typeof CompletedThirdPartyCallRequestSchema.infer

export const ContactCallerIdSchema = type({
  callerIdType: type("'CONTACT'").describe(
    'Specifies the type of caller ID, with the default value being CONTACT.',
  ),
  'email?': type('string').describe('The email address of the contact.'),
  'firstName?': type('string').describe('The first name of the contact.'),
  'lastName?': type('string').describe('The last name of the contact.'),
  objectCoordinates: ObjectCoordinatesSchema,
}).configure({ ref: 'ContactCallerId' })

export type ContactCallerId = typeof ContactCallerIdSchema.infer

export const CompletedThirdPartyCallResponseSchema = type({
  callerIdMatches: type(type(ContactCallerIdSchema).or(CompanyCallerIdSchema)).array(),
}).configure({ ref: 'CompletedThirdPartyCallResponse' })

export type CompletedThirdPartyCallResponse = typeof CompletedThirdPartyCallResponseSchema.infer

export const ErrorDetailSchema = type({
  'code?': type('string').describe('The status code associated with the error detail'),
  'context?': type({ '[string]': 'string[]' }).describe('Context about the error condition'),
  'in?': type('string').describe(
    'The name of the field or parameter in which the error was found.',
  ),
  message: type('string').describe(
    'A human readable message describing the error along with remediation steps where appropriate',
  ),
  'subCategory?': type('string').describe(
    'A specific category that contains more specific detail about the error',
  ),
})
  .describe(
    'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
  )
  .configure({ ref: 'ErrorDetail' })

export type ErrorDetail = typeof ErrorDetailSchema.infer

export const ErrorSchema = type({
  category: type('string').describe('The error category'),
  'context?': type({ '[string]': 'string[]' }).describe('Context about the error condition'),
  correlationId: type('string.uuid').describe(
    'A unique identifier for the request. Include this value with any error reports or support tickets',
  ),
  'errors?': type(ErrorDetailSchema).array().describe('further information about the error'),
  'links?': type({ '[string]': 'string' }).describe(
    'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
  ),
  message: type('string').describe(
    'A human readable message describing the error along with remediation steps where appropriate',
  ),
  'subCategory?': type('string').describe(
    'A specific category that contains more specific detail about the error',
  ),
})
  .describe(
    'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
  )
  .configure({ ref: 'Error' })

export type Error = typeof ErrorSchema.infer

export const MarkRecordingAsReadyRequestSchema = type({
  engagementId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The unique identifier for the engagement associated with the call recording.'),
}).configure({ ref: 'MarkRecordingAsReadyRequest' })

export type MarkRecordingAsReadyRequest = typeof MarkRecordingAsReadyRequestSchema.infer

export const RecordingSettingsPatchRequestSchema = type({
  'urlToRetrieveAuthedRecording?': type('string').describe(
    'The URL used to access authenticated call recordings.',
  ),
}).configure({ ref: 'RecordingSettingsPatchRequest' })

export type RecordingSettingsPatchRequest = typeof RecordingSettingsPatchRequestSchema.infer

export const RecordingSettingsRequestSchema = type({
  urlToRetrieveAuthedRecording: type('string').describe(
    'The URL used to access authenticated call recordings.',
  ),
}).configure({ ref: 'RecordingSettingsRequest' })

export type RecordingSettingsRequest = typeof RecordingSettingsRequestSchema.infer

export const RecordingSettingsResponseSchema = type({
  urlToRetrieveAuthedRecording: type('string').describe(
    'The URL used to retrieve authenticated call recordings.',
  ),
}).configure({ ref: 'RecordingSettingsResponse' })

export type RecordingSettingsResponse = typeof RecordingSettingsResponseSchema.infer

export const SettingsPatchRequestSchema = type({
  'height?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The height setting for the calling extension interface.',
  ),
  'isReady?': type('boolean').describe('Specifies whether the calling extension is ready for use.'),
  'name?': type('string').describe('The name of the calling extension.'),
  'supportsCustomObjects?': type('boolean').describe(
    'Indicates if the calling extension supports custom objects.',
  ),
  'supportsInboundCalling?': type('boolean').describe(
    'Indicates if the calling extension supports inbound calling.',
  ),
  'url?': type('string').describe('The URL associated with the calling extension settings.'),
  'usesCallingWindow?': type('boolean').describe(
    'Indicates if the calling extension uses a calling window.',
  ),
  'usesRemote?': type('boolean').describe(
    'Indicates if the calling extension uses a remote connection.',
  ),
  'width?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The width setting for the calling extension interface.',
  ),
}).configure({ ref: 'SettingsPatchRequest' })

export type SettingsPatchRequest = typeof SettingsPatchRequestSchema.infer

export const SettingsRequestSchema = type({
  height: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Specifies the height of the calling extension interface.',
  ),
  isReady: type('boolean').describe('Indicates if the calling extension is ready for use.'),
  name: type('string').describe('The name of the calling extension.'),
  supportsCustomObjects: type('boolean').describe(
    'Indicates if the calling extension supports custom objects.',
  ),
  supportsInboundCalling: type('boolean').describe(
    'Indicates if the calling extension supports inbound calling.',
  ),
  url: type('string').describe('The URL associated with the calling extension.'),
  usesCallingWindow: type('boolean').describe(
    'Indicates if the calling extension uses a separate calling window.',
  ),
  usesRemote: type('boolean').describe('Indicates if the calling extension uses remote services.'),
  width: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Specifies the width of the calling extension interface.',
  ),
}).configure({ ref: 'SettingsRequest' })

export type SettingsRequest = typeof SettingsRequestSchema.infer

export const SettingsResponseSchema = type({
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the calling extension settings were created.'),
  height: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The height of the calling extension interface.',
  ),
  isReady: type('boolean').describe(
    'Specifies whether the calling extension settings are ready for use.',
  ),
  name: type('string').describe('The name of the calling extension.'),
  supportsCustomObjects: type('boolean').describe(
    'Indicates if the calling extension supports custom objects.',
  ),
  supportsInboundCalling: type('boolean').describe(
    'Indicates if the calling extension supports inbound calling.',
  ),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the calling extension settings were last updated.'),
  url: type('string').describe('The URL associated with the calling extension.'),
  usesCallingWindow: type('boolean').describe(
    'Specifies if the calling extension uses a dedicated calling window.',
  ),
  usesRemote: type('boolean').describe('Indicates if the calling extension uses a remote service.'),
  width: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The width of the calling extension interface.',
  ),
}).configure({ ref: 'SettingsResponse' })

export type SettingsResponse = typeof SettingsResponseSchema.infer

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
  content: { '*/*': { schema: resolver(ErrorSchema), example: null } },
}
