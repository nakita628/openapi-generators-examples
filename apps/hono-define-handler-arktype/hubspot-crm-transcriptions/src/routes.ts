import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ObjectCoordinatesSchema = type({
  objectId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The unique identifier for the object. It is an integer formatted as int64.'),
  objectTypeId: type('string').describe('The identifier for the type of object. It is a string.'),
  portalId: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The unique identifier for the HubSpot portal. It is an integer.',
  ),
})

export type ObjectCoordinates = typeof ObjectCoordinatesSchema.infer

export const CompanyCallerIdSchema = type({
  callerIdType: type("'COMPANY'").describe(
    "A string representing the type of caller ID. The only valid value is 'COMPANY'.",
  ),
  'name?': type('string').describe(
    'A string representing the name associated with the company caller ID.',
  ),
  objectCoordinates: ObjectCoordinatesSchema,
})

export type CompanyCallerId = typeof CompanyCallerIdSchema.infer

export const FormattedPhoneNumberSchema = type({
  e164Number: type('string').describe(
    'The phone number formatted in E.164 standard, which includes the country code and the subscriber number as a string.',
  ),
  'extension?': type('string').describe(
    'An optional string representing the extension number associated with the phone number.',
  ),
  phoneNumberType: type(
    "'FIXED_LINE' | 'FIXED_LINE_OR_MOBILE' | 'MOBILE' | 'PAGER' | 'PERSONAL_NUMBER' | 'PREMIUM_RATE' | 'SHARED_COST' | 'TOLL_FREE' | 'UAN' | 'UNKNOWN' | 'VOICEMAIL' | 'VOIP'",
  ).describe(
    "The type of phone number, represented as a string. Valid values include 'FIXED_LINE', 'MOBILE', 'FIXED_LINE_OR_MOBILE', 'TOLL_FREE', 'PREMIUM_RATE', 'SHARED_COST', 'VOIP', 'PERSONAL_NUMBER', 'PAGER', 'UAN', 'VOICEMAIL', and 'UNKNOWN'.",
  ),
})

export type FormattedPhoneNumber = typeof FormattedPhoneNumberSchema.infer

export const CompletedThirdPartyCallRequestSchema = type({
  'callStartedTimestamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the call started, in ISO 8601 format.'),
  createEngagement: type('boolean').describe(
    'A boolean indicating whether an engagement should be created for this call.',
  ),
  'durationSeconds?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The duration of the call in seconds, represented as an integer.',
  ),
  engagementProperties: type({ '[string]': 'string' }).describe(
    'A map of custom property names to their values, used to store additional information about the engagement.',
  ),
  externalCallId: type('string').describe(
    'A unique identifier for the call provided by the external system.',
  ),
  finalCallStatus: type(
    "'BUSY' | 'CALLING_CRM_USER' | 'CANCELED' | 'COMPLETED' | 'CONNECTING' | 'FAILED' | 'HOLD' | 'IN_PROGRESS' | 'MISSED' | 'NO_ANSWER' | 'QUEUED' | 'RINGING' | 'UNKNOWN'",
  ).describe(
    "The final status of the call. Valid values include 'QUEUED', 'RINGING', 'IN_PROGRESS', 'CANCELED', 'COMPLETED', 'BUSY', 'FAILED', 'NO_ANSWER', 'CONNECTING', 'CALLING_CRM_USER', 'MISSED', 'HOLD', and 'UNKNOWN'.",
  ),
  fromNumber: FormattedPhoneNumberSchema,
  potentialRecipientUserIds: type('number.integer >= -2147483648 & number.integer <= 2147483647')
    .array()
    .describe(
      'An array of integers representing the user IDs of potential recipients of the call.',
    ),
  toNumber: FormattedPhoneNumberSchema,
  'userId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The unique identifier of the user associated with the call. This is an integer.',
  ),
})

export type CompletedThirdPartyCallRequest = typeof CompletedThirdPartyCallRequestSchema.infer

export const ContactCallerIdSchema = type({
  callerIdType: type("'CONTACT'").describe(
    "A string indicating the type of caller ID, which is 'CONTACT' by default.",
  ),
  'email?': type('string').describe('The email address of the contact, represented as a string.'),
  'firstName?': type('string').describe('The first name of the contact, represented as a string.'),
  'lastName?': type('string').describe('The last name of the contact, represented as a string.'),
  objectCoordinates: ObjectCoordinatesSchema,
})

export type ContactCallerId = typeof ContactCallerIdSchema.infer

export const CompletedThirdPartyCallResponseSchema = type({
  callerIdMatches: type(type(ContactCallerIdSchema).or(CompanyCallerIdSchema))
    .array()
    .describe(
      'An array containing information about the caller ID matches. Each item in the array can be either a ContactCallerId or a CompanyCallerId object.',
    ),
})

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
}).describe(
  'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
)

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
}).describe(
  'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
)

export type Error = typeof ErrorSchema.infer

export const SpeakerSchema = type({
  'email?': type('string').describe('The email address of the speaker, represented as a string.'),
  id: type('string').describe('A unique identifier for the speaker, represented as a string.'),
  name: type('string').describe('The name of the speaker, represented as a string.'),
})

export type Speaker = typeof SpeakerSchema.infer

export const TranscriptCreateUtteranceSchema = type({
  endTimeMillis: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The end time of the utterance in milliseconds, represented as an integer.'),
  'languageCode?': type('string').describe(
    'The language code of the utterance, represented as a string.',
  ),
  speaker: SpeakerSchema,
  startTimeMillis: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The start time of the utterance in milliseconds, represented as an integer.'),
  text: type('string').describe('The content of the utterance as a string.'),
})

export type TranscriptCreateUtterance = typeof TranscriptCreateUtteranceSchema.infer

export const TranscriptCreateRequestSchema = type({
  engagementId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The unique identifier for the engagement associated with this transcript. It is an integer in int64 format.',
    ),
  transcriptCreateUtterances: type(TranscriptCreateUtteranceSchema)
    .array()
    .describe(
      'An array of utterances that make up the transcript. Each utterance is represented by a TranscriptCreateUtterance object.',
    ),
})

export type TranscriptCreateRequest = typeof TranscriptCreateRequestSchema.infer

export const TranscriptCreateResponseSchema = type({
  id: type('string').describe(
    'The unique identifier for the created transcript, represented as a string.',
  ),
})

export type TranscriptCreateResponse = typeof TranscriptCreateResponseSchema.infer

export const TranscriptUtteranceSchema = type({
  endTimeMillis: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The end time of the utterance, given as a Unix timestamp in milliseconds. It marks when the utterance ended.',
    ),
  id: type('string').describe('A unique identifier for the utterance, represented as a string.'),
  'languageCode?': type('string').describe(
    'The language code of the utterance, represented as a string. This indicates the language in which the text was spoken.',
  ),
  'speaker?': SpeakerSchema,
  startTimeMillis: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The start time of the utterance, given as a Unix timestamp in milliseconds. It marks when the utterance began.',
    ),
  text: type('string').describe(
    'The spoken text of the utterance. It is a string representing the actual words spoken.',
  ),
})

export type TranscriptUtterance = typeof TranscriptUtteranceSchema.infer

export const TranscriptResponseSchema = type({
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when this transcript was created, in ISO 8601 date-time format.'),
  engagementId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The unique identifier for the engagement associated with this transcript. It is an integer in int64 format.',
    ),
  id: type('string').describe(
    'The unique identifier for this transcript, represented as a string.',
  ),
  transcriptSource: type("'HUBSPOT_GENERATED' | 'INTEGRATOR_GENERATED'").describe(
    "Indicates the origin of the transcript, which can be either 'HUBSPOT_GENERATED' or 'INTEGRATOR_GENERATED'.",
  ),
  transcriptUtterances: type(TranscriptUtteranceSchema)
    .array()
    .describe(
      'An array of utterances that make up the transcript. Each utterance contains details such as text, timing, and speaker information.',
    ),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time when this transcript was last updated, in ISO 8601 date-time format.',
  ),
})

export type TranscriptResponse = typeof TranscriptResponseSchema.infer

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
  json: { '~standard': CompletedThirdPartyCallRequestSchema['~standard'] },
  response: { '~standard': CompletedThirdPartyCallResponseSchema['~standard'] },
})

export const postCrmExtensionsCalling202609TranscriptsHandler = defineHandler({
  json: { '~standard': TranscriptCreateRequestSchema['~standard'] },
  response: { '~standard': TranscriptCreateResponseSchema['~standard'] },
})

export const getCrmExtensionsCalling202609TranscriptsTranscriptIdHandler = defineHandler({
  param: { '~standard': type({ transcriptId: 'string' })['~standard'] },
  response: { '~standard': TranscriptResponseSchema['~standard'] },
})

export const deleteCrmExtensionsCalling202609TranscriptsTranscriptIdHandler = defineHandler({
  param: { '~standard': type({ transcriptId: 'string' })['~standard'] },
})
