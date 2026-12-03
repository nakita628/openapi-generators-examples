import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const ObjectCoordinatesSchema = v.pipe(
  v.pipe(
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
        v.description('The unique identifier for the object. It is an integer formatted as int64.'),
        v.metadata({ examples: [null] }),
      ),
      objectTypeId: v.pipe(
        v.string(),
        v.description('The identifier for the type of object. It is a string.'),
        v.metadata({ examples: [null] }),
      ),
      portalId: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The unique identifier for the HubSpot portal. It is an integer.'),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'ObjectCoordinates' }),
)

export type ObjectCoordinates = v.InferOutput<typeof ObjectCoordinatesSchema>

export const CompanyCallerIdSchema = v.pipe(
  v.pipe(
    v.object({
      callerIdType: v.pipe(
        v.optional(v.literal('COMPANY'), 'COMPANY'),
        v.description(
          "A string representing the type of caller ID. The only valid value is 'COMPANY'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      name: v.optional(
        v.pipe(
          v.string(),
          v.description('A string representing the name associated with the company caller ID.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      objectCoordinates: ObjectCoordinatesSchema,
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'CompanyCallerId' }),
)

export type CompanyCallerId = v.InferOutput<typeof CompanyCallerIdSchema>

export const FormattedPhoneNumberSchema = v.pipe(
  v.pipe(
    v.object({
      e164Number: v.pipe(
        v.string(),
        v.description(
          'The phone number formatted in E.164 standard, which includes the country code and the subscriber number as a string.',
        ),
        v.metadata({ examples: [null] }),
      ),
      extension: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An optional string representing the extension number associated with the phone number.',
          ),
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
          "The type of phone number, represented as a string. Valid values include 'FIXED_LINE', 'MOBILE', 'FIXED_LINE_OR_MOBILE', 'TOLL_FREE', 'PREMIUM_RATE', 'SHARED_COST', 'VOIP', 'PERSONAL_NUMBER', 'PAGER', 'UAN', 'VOICEMAIL', and 'UNKNOWN'.",
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'FormattedPhoneNumber' }),
)

export type FormattedPhoneNumber = v.InferOutput<typeof FormattedPhoneNumberSchema>

export const CompletedThirdPartyCallRequestSchema = v.pipe(
  v.pipe(
    v.object({
      callStartedTimestamp: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The date and time when the call started, in ISO 8601 format.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      createEngagement: v.pipe(
        v.boolean(),
        v.description(
          'A boolean indicating whether an engagement should be created for this call.',
        ),
        v.metadata({ examples: [null] }),
      ),
      durationSeconds: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The duration of the call in seconds, represented as an integer.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      engagementProperties: v.pipe(
        v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'A map of custom property names to their values, used to store additional information about the engagement.',
        ),
        v.metadata({ examples: [null] }),
      ),
      externalCallId: v.pipe(
        v.string(),
        v.description('A unique identifier for the call provided by the external system.'),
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
          "The final status of the call. Valid values include 'QUEUED', 'RINGING', 'IN_PROGRESS', 'CANCELED', 'COMPLETED', 'BUSY', 'FAILED', 'NO_ANSWER', 'CONNECTING', 'CALLING_CRM_USER', 'MISSED', 'HOLD', and 'UNKNOWN'.",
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
        v.description(
          'An array of integers representing the user IDs of potential recipients of the call.',
        ),
        v.metadata({ examples: [null] }),
      ),
      toNumber: FormattedPhoneNumberSchema,
      userId: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The unique identifier of the user associated with the call. This is an integer.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'CompletedThirdPartyCallRequest' }),
)

export type CompletedThirdPartyCallRequest = v.InferOutput<
  typeof CompletedThirdPartyCallRequestSchema
>

export const ContactCallerIdSchema = v.pipe(
  v.pipe(
    v.object({
      callerIdType: v.pipe(
        v.optional(v.literal('CONTACT'), 'CONTACT'),
        v.description("A string indicating the type of caller ID, which is 'CONTACT' by default."),
        v.metadata({ examples: [null] }),
      ),
      email: v.optional(
        v.pipe(
          v.string(),
          v.description('The email address of the contact, represented as a string.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      firstName: v.optional(
        v.pipe(
          v.string(),
          v.description('The first name of the contact, represented as a string.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      lastName: v.optional(
        v.pipe(
          v.string(),
          v.description('The last name of the contact, represented as a string.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      objectCoordinates: ObjectCoordinatesSchema,
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'ContactCallerId' }),
)

export type ContactCallerId = v.InferOutput<typeof ContactCallerIdSchema>

export const CompletedThirdPartyCallResponseSchema = v.pipe(
  v.pipe(
    v.object({
      callerIdMatches: v.pipe(
        v.array(
          v.pipe(
            v.union([ContactCallerIdSchema, CompanyCallerIdSchema]),
            v.metadata({ examples: [null] }),
          ),
        ),
        v.description(
          'An array containing information about the caller ID matches. Each item in the array can be either a ContactCallerId or a CompanyCallerId object.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'CompletedThirdPartyCallResponse' }),
)

export type CompletedThirdPartyCallResponse = v.InferOutput<
  typeof CompletedThirdPartyCallResponseSchema
>

export const ErrorDetailSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ErrorDetail' }),
)

export type ErrorDetail = v.InferOutput<typeof ErrorDetailSchema>

export const ErrorSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'Error' }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const SpeakerSchema = v.pipe(
  v.pipe(
    v.object({
      email: v.optional(
        v.pipe(
          v.string(),
          v.description('The email address of the speaker, represented as a string.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      id: v.pipe(
        v.string(),
        v.description('A unique identifier for the speaker, represented as a string.'),
        v.metadata({ examples: [null] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the speaker, represented as a string.'),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'Speaker' }),
)

export type Speaker = v.InferOutput<typeof SpeakerSchema>

export const TranscriptCreateUtteranceSchema = v.pipe(
  v.pipe(
    v.object({
      endTimeMillis: v.pipe(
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
        v.description('The end time of the utterance in milliseconds, represented as an integer.'),
        v.metadata({ examples: [null] }),
      ),
      languageCode: v.optional(
        v.pipe(
          v.string(),
          v.description('The language code of the utterance, represented as a string.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      speaker: SpeakerSchema,
      startTimeMillis: v.pipe(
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
        v.description(
          'The start time of the utterance in milliseconds, represented as an integer.',
        ),
        v.metadata({ examples: [null] }),
      ),
      text: v.pipe(
        v.string(),
        v.description('The content of the utterance as a string.'),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'TranscriptCreateUtterance' }),
)

export type TranscriptCreateUtterance = v.InferOutput<typeof TranscriptCreateUtteranceSchema>

export const TranscriptCreateRequestSchema = v.pipe(
  v.pipe(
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
        v.description(
          'The unique identifier for the engagement associated with this transcript. It is an integer in int64 format.',
        ),
        v.metadata({ examples: [null] }),
      ),
      transcriptCreateUtterances: v.pipe(
        v.array(TranscriptCreateUtteranceSchema),
        v.description(
          'An array of utterances that make up the transcript. Each utterance is represented by a TranscriptCreateUtterance object.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'TranscriptCreateRequest' }),
)

export type TranscriptCreateRequest = v.InferOutput<typeof TranscriptCreateRequestSchema>

export const TranscriptCreateResponseSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for the created transcript, represented as a string.'),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'TranscriptCreateResponse' }),
)

export type TranscriptCreateResponse = v.InferOutput<typeof TranscriptCreateResponseSchema>

export const TranscriptUtteranceSchema = v.pipe(
  v.pipe(
    v.object({
      endTimeMillis: v.pipe(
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
        v.description(
          'The end time of the utterance, given as a Unix timestamp in milliseconds. It marks when the utterance ended.',
        ),
        v.metadata({ examples: [null] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('A unique identifier for the utterance, represented as a string.'),
        v.metadata({ examples: [null] }),
      ),
      languageCode: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The language code of the utterance, represented as a string. This indicates the language in which the text was spoken.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      speaker: v.optional(SpeakerSchema),
      startTimeMillis: v.pipe(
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
        v.description(
          'The start time of the utterance, given as a Unix timestamp in milliseconds. It marks when the utterance began.',
        ),
        v.metadata({ examples: [null] }),
      ),
      text: v.pipe(
        v.string(),
        v.description(
          'The spoken text of the utterance. It is a string representing the actual words spoken.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'TranscriptUtterance' }),
)

export type TranscriptUtterance = v.InferOutput<typeof TranscriptUtteranceSchema>

export const TranscriptResponseSchema = v.pipe(
  v.pipe(
    v.object({
      createdAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time when this transcript was created, in ISO 8601 date-time format.',
        ),
        v.metadata({ examples: [null] }),
      ),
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
        v.description(
          'The unique identifier for the engagement associated with this transcript. It is an integer in int64 format.',
        ),
        v.metadata({ examples: [null] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for this transcript, represented as a string.'),
        v.metadata({ examples: [null] }),
      ),
      transcriptSource: v.pipe(
        v.picklist(['HUBSPOT_GENERATED', 'INTEGRATOR_GENERATED']),
        v.description(
          "Indicates the origin of the transcript, which can be either 'HUBSPOT_GENERATED' or 'INTEGRATOR_GENERATED'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      transcriptUtterances: v.pipe(
        v.array(TranscriptUtteranceSchema),
        v.description(
          'An array of utterances that make up the transcript. Each utterance contains details such as text, timing, and speaker information.',
        ),
        v.metadata({ examples: [null] }),
      ),
      updatedAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time when this transcript was last updated, in ISO 8601 date-time format.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'TranscriptResponse' }),
)

export type TranscriptResponse = v.InferOutput<typeof TranscriptResponseSchema>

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
