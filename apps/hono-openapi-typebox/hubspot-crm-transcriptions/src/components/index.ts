import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const ObjectCoordinatesSchema = Type.Object(
  {
    objectId: Type.Integer({
      description: 'The unique identifier for the object. It is an integer formatted as int64.',
      examples: [null],
    }),
    objectTypeId: Type.String({
      description: 'The identifier for the type of object. It is a string.',
      examples: [null],
    }),
    portalId: Type.Integer({
      description: 'The unique identifier for the HubSpot portal. It is an integer.',
      examples: [null],
    }),
  },
  { ref: 'ObjectCoordinates', examples: [null] },
)

export type ObjectCoordinates = Static<typeof ObjectCoordinatesSchema>

export const CompanyCallerIdSchema = Type.Object(
  {
    callerIdType: Type.Optional(
      Type.Literal('COMPANY', {
        description:
          "A string representing the type of caller ID. The only valid value is 'COMPANY'.",
        examples: [null],
        default: 'COMPANY',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'A string representing the name associated with the company caller ID.',
        examples: [null],
      }),
    ),
    objectCoordinates: ObjectCoordinatesSchema,
  },
  { ref: 'CompanyCallerId', examples: [null] },
)

export type CompanyCallerId = Static<typeof CompanyCallerIdSchema>

export const FormattedPhoneNumberSchema = Type.Object(
  {
    e164Number: Type.String({
      description:
        'The phone number formatted in E.164 standard, which includes the country code and the subscriber number as a string.',
      examples: [null],
    }),
    extension: Type.Optional(
      Type.String({
        description:
          'An optional string representing the extension number associated with the phone number.',
        examples: [null],
      }),
    ),
    phoneNumberType: Type.Union(
      [
        Type.Literal('FIXED_LINE'),
        Type.Literal('FIXED_LINE_OR_MOBILE'),
        Type.Literal('MOBILE'),
        Type.Literal('PAGER'),
        Type.Literal('PERSONAL_NUMBER'),
        Type.Literal('PREMIUM_RATE'),
        Type.Literal('SHARED_COST'),
        Type.Literal('TOLL_FREE'),
        Type.Literal('UAN'),
        Type.Literal('UNKNOWN'),
        Type.Literal('VOICEMAIL'),
        Type.Literal('VOIP'),
      ],
      {
        description:
          "The type of phone number, represented as a string. Valid values include 'FIXED_LINE', 'MOBILE', 'FIXED_LINE_OR_MOBILE', 'TOLL_FREE', 'PREMIUM_RATE', 'SHARED_COST', 'VOIP', 'PERSONAL_NUMBER', 'PAGER', 'UAN', 'VOICEMAIL', and 'UNKNOWN'.",
        examples: [null],
      },
    ),
  },
  { ref: 'FormattedPhoneNumber', examples: [null] },
)

export type FormattedPhoneNumber = Static<typeof FormattedPhoneNumberSchema>

export const CompletedThirdPartyCallRequestSchema = Type.Object(
  {
    callStartedTimestamp: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time when the call started, in ISO 8601 format.',
        examples: [null],
      }),
    ),
    createEngagement: Type.Boolean({
      description: 'A boolean indicating whether an engagement should be created for this call.',
      examples: [null],
    }),
    durationSeconds: Type.Optional(
      Type.Integer({
        description: 'The duration of the call in seconds, represented as an integer.',
        examples: [null],
      }),
    ),
    engagementProperties: Type.Record(Type.String(), Type.String({ examples: [null] }), {
      description:
        'A map of custom property names to their values, used to store additional information about the engagement.',
      examples: [null],
    }),
    externalCallId: Type.String({
      description: 'A unique identifier for the call provided by the external system.',
      examples: [null],
    }),
    finalCallStatus: Type.Union(
      [
        Type.Literal('BUSY'),
        Type.Literal('CALLING_CRM_USER'),
        Type.Literal('CANCELED'),
        Type.Literal('COMPLETED'),
        Type.Literal('CONNECTING'),
        Type.Literal('FAILED'),
        Type.Literal('HOLD'),
        Type.Literal('IN_PROGRESS'),
        Type.Literal('MISSED'),
        Type.Literal('NO_ANSWER'),
        Type.Literal('QUEUED'),
        Type.Literal('RINGING'),
        Type.Literal('UNKNOWN'),
      ],
      {
        description:
          "The final status of the call. Valid values include 'QUEUED', 'RINGING', 'IN_PROGRESS', 'CANCELED', 'COMPLETED', 'BUSY', 'FAILED', 'NO_ANSWER', 'CONNECTING', 'CALLING_CRM_USER', 'MISSED', 'HOLD', and 'UNKNOWN'.",
        examples: [null],
      },
    ),
    fromNumber: FormattedPhoneNumberSchema,
    potentialRecipientUserIds: Type.Array(Type.Integer({ examples: [null] }), {
      description:
        'An array of integers representing the user IDs of potential recipients of the call.',
      examples: [null],
    }),
    toNumber: FormattedPhoneNumberSchema,
    userId: Type.Optional(
      Type.Integer({
        description:
          'The unique identifier of the user associated with the call. This is an integer.',
        examples: [null],
      }),
    ),
  },
  { ref: 'CompletedThirdPartyCallRequest', examples: [null] },
)

export type CompletedThirdPartyCallRequest = Static<typeof CompletedThirdPartyCallRequestSchema>

export const ContactCallerIdSchema = Type.Object(
  {
    callerIdType: Type.Optional(
      Type.Literal('CONTACT', {
        description: "A string indicating the type of caller ID, which is 'CONTACT' by default.",
        examples: [null],
        default: 'CONTACT',
      }),
    ),
    email: Type.Optional(
      Type.String({
        description: 'The email address of the contact, represented as a string.',
        examples: [null],
      }),
    ),
    firstName: Type.Optional(
      Type.String({
        description: 'The first name of the contact, represented as a string.',
        examples: [null],
      }),
    ),
    lastName: Type.Optional(
      Type.String({
        description: 'The last name of the contact, represented as a string.',
        examples: [null],
      }),
    ),
    objectCoordinates: ObjectCoordinatesSchema,
  },
  { ref: 'ContactCallerId', examples: [null] },
)

export type ContactCallerId = Static<typeof ContactCallerIdSchema>

export const CompletedThirdPartyCallResponseSchema = Type.Object(
  {
    callerIdMatches: Type.Array(
      Type.Union([ContactCallerIdSchema, CompanyCallerIdSchema], { examples: [null] }),
      {
        description:
          'An array containing information about the caller ID matches. Each item in the array can be either a ContactCallerId or a CompanyCallerId object.',
        examples: [null],
      },
    ),
  },
  { ref: 'CompletedThirdPartyCallResponse', examples: [null] },
)

export type CompletedThirdPartyCallResponse = Static<typeof CompletedThirdPartyCallResponseSchema>

export const ErrorDetailSchema = Type.Object(
  {
    code: Type.Optional(
      Type.String({
        description: 'The status code associated with the error detail',
        examples: [null],
      }),
    ),
    context: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
        {
          description: 'Context about the error condition',
          examples: ['{missingScopes=[scope1, scope2]}'],
        },
      ),
    ),
    in: Type.Optional(
      Type.String({
        description: 'The name of the field or parameter in which the error was found.',
        examples: [null],
      }),
    ),
    message: Type.String({
      description:
        'A human readable message describing the error along with remediation steps where appropriate',
      examples: [null],
    }),
    subCategory: Type.Optional(
      Type.String({
        description: 'A specific category that contains more specific detail about the error',
        examples: [null],
      }),
    ),
  },
  {
    ref: 'ErrorDetail',
    description:
      'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
    examples: [null],
  },
)

export type ErrorDetail = Static<typeof ErrorDetailSchema>

export const ErrorSchema = Type.Object(
  {
    category: Type.String({ description: 'The error category', examples: [null] }),
    context: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
        {
          description: 'Context about the error condition',
          examples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
        },
      ),
    ),
    correlationId: Type.String({
      format: 'uuid',
      description:
        'A unique identifier for the request. Include this value with any error reports or support tickets',
      examples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'],
    }),
    errors: Type.Optional(
      Type.Array(ErrorDetailSchema, {
        description: 'further information about the error',
        examples: [null],
      }),
    ),
    links: Type.Optional(
      Type.Record(Type.String(), Type.String({ examples: [null] }), {
        description:
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
        examples: [null],
      }),
    ),
    message: Type.String({
      description:
        'A human readable message describing the error along with remediation steps where appropriate',
      examples: ['An error occurred'],
    }),
    subCategory: Type.Optional(
      Type.String({
        description: 'A specific category that contains more specific detail about the error',
        examples: [null],
      }),
    ),
  },
  {
    ref: 'Error',
    description:
      'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
    examples: [
      {
        message: 'Invalid input (details will vary based on the error)',
        correlationId: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
        category: 'VALIDATION_ERROR',
        links: { 'knowledge-base': 'https://www.hubspot.com/products/service/knowledge-base' },
      },
    ],
  },
)

export type Error = Static<typeof ErrorSchema>

export const SpeakerSchema = Type.Object(
  {
    email: Type.Optional(
      Type.String({
        description: 'The email address of the speaker, represented as a string.',
        examples: [null],
      }),
    ),
    id: Type.String({
      description: 'A unique identifier for the speaker, represented as a string.',
      examples: [null],
    }),
    name: Type.String({
      description: 'The name of the speaker, represented as a string.',
      examples: [null],
    }),
  },
  { ref: 'Speaker', examples: [null] },
)

export type Speaker = Static<typeof SpeakerSchema>

export const TranscriptCreateUtteranceSchema = Type.Object(
  {
    endTimeMillis: Type.Integer({
      description: 'The end time of the utterance in milliseconds, represented as an integer.',
      examples: [null],
    }),
    languageCode: Type.Optional(
      Type.String({
        description: 'The language code of the utterance, represented as a string.',
        examples: [null],
      }),
    ),
    speaker: SpeakerSchema,
    startTimeMillis: Type.Integer({
      description: 'The start time of the utterance in milliseconds, represented as an integer.',
      examples: [null],
    }),
    text: Type.String({
      description: 'The content of the utterance as a string.',
      examples: [null],
    }),
  },
  { ref: 'TranscriptCreateUtterance', examples: [null] },
)

export type TranscriptCreateUtterance = Static<typeof TranscriptCreateUtteranceSchema>

export const TranscriptCreateRequestSchema = Type.Object(
  {
    engagementId: Type.Integer({
      description:
        'The unique identifier for the engagement associated with this transcript. It is an integer in int64 format.',
      examples: [null],
    }),
    transcriptCreateUtterances: Type.Array(TranscriptCreateUtteranceSchema, {
      description:
        'An array of utterances that make up the transcript. Each utterance is represented by a TranscriptCreateUtterance object.',
      examples: [null],
    }),
  },
  { ref: 'TranscriptCreateRequest', examples: [null] },
)

export type TranscriptCreateRequest = Static<typeof TranscriptCreateRequestSchema>

export const TranscriptCreateResponseSchema = Type.Object(
  {
    id: Type.String({
      description: 'The unique identifier for the created transcript, represented as a string.',
      examples: [null],
    }),
  },
  { ref: 'TranscriptCreateResponse', examples: [null] },
)

export type TranscriptCreateResponse = Static<typeof TranscriptCreateResponseSchema>

export const TranscriptUtteranceSchema = Type.Object(
  {
    endTimeMillis: Type.Integer({
      description:
        'The end time of the utterance, given as a Unix timestamp in milliseconds. It marks when the utterance ended.',
      examples: [null],
    }),
    id: Type.String({
      description: 'A unique identifier for the utterance, represented as a string.',
      examples: [null],
    }),
    languageCode: Type.Optional(
      Type.String({
        description:
          'The language code of the utterance, represented as a string. This indicates the language in which the text was spoken.',
        examples: [null],
      }),
    ),
    speaker: Type.Optional(SpeakerSchema),
    startTimeMillis: Type.Integer({
      description:
        'The start time of the utterance, given as a Unix timestamp in milliseconds. It marks when the utterance began.',
      examples: [null],
    }),
    text: Type.String({
      description:
        'The spoken text of the utterance. It is a string representing the actual words spoken.',
      examples: [null],
    }),
  },
  { ref: 'TranscriptUtterance', examples: [null] },
)

export type TranscriptUtterance = Static<typeof TranscriptUtteranceSchema>

export const TranscriptResponseSchema = Type.Object(
  {
    createdAt: Type.String({
      format: 'date-time',
      description:
        'The date and time when this transcript was created, in ISO 8601 date-time format.',
      examples: [null],
    }),
    engagementId: Type.Integer({
      description:
        'The unique identifier for the engagement associated with this transcript. It is an integer in int64 format.',
      examples: [null],
    }),
    id: Type.String({
      description: 'The unique identifier for this transcript, represented as a string.',
      examples: [null],
    }),
    transcriptSource: Type.Union(
      [Type.Literal('HUBSPOT_GENERATED'), Type.Literal('INTEGRATOR_GENERATED')],
      {
        description:
          "Indicates the origin of the transcript, which can be either 'HUBSPOT_GENERATED' or 'INTEGRATOR_GENERATED'.",
        examples: [null],
      },
    ),
    transcriptUtterances: Type.Array(TranscriptUtteranceSchema, {
      description:
        'An array of utterances that make up the transcript. Each utterance contains details such as text, timing, and speaker information.',
      examples: [null],
    }),
    updatedAt: Type.String({
      format: 'date-time',
      description:
        'The date and time when this transcript was last updated, in ISO 8601 date-time format.',
      examples: [null],
    }),
  },
  { ref: 'TranscriptResponse', examples: [null] },
)

export type TranscriptResponse = Static<typeof TranscriptResponseSchema>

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
  content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorSchema)), example: null } },
}
