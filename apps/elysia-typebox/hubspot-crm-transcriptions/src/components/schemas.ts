import { t } from 'elysia'

export const ObjectCoordinatesSchema = t.Object(
  {
    objectId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description: 'The unique identifier for the object. It is an integer formatted as int64.',
    }),
    objectTypeId: t.String({
      example: null,
      description: 'The identifier for the type of object. It is a string.',
    }),
    portalId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'The unique identifier for the HubSpot portal. It is an integer.',
    }),
  },
  { example: null },
)

export const CompanyCallerIdSchema = t.Object(
  {
    callerIdType: t.Literal('COMPANY', {
      example: null,
      description:
        "A string representing the type of caller ID. The only valid value is 'COMPANY'.",
      default: 'COMPANY',
    }),
    name: t.Optional(
      t.String({
        example: null,
        description: 'A string representing the name associated with the company caller ID.',
      }),
    ),
    objectCoordinates: ObjectCoordinatesSchema,
  },
  { example: null, title: 'COMPANY' },
)

export const FormattedPhoneNumberSchema = t.Object(
  {
    e164Number: t.String({
      example: null,
      description:
        'The phone number formatted in E.164 standard, which includes the country code and the subscriber number as a string.',
    }),
    extension: t.Optional(
      t.String({
        example: null,
        description:
          'An optional string representing the extension number associated with the phone number.',
      }),
    ),
    phoneNumberType: t.UnionEnum(
      [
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
      ],
      {
        example: null,
        description:
          "The type of phone number, represented as a string. Valid values include 'FIXED_LINE', 'MOBILE', 'FIXED_LINE_OR_MOBILE', 'TOLL_FREE', 'PREMIUM_RATE', 'SHARED_COST', 'VOIP', 'PERSONAL_NUMBER', 'PAGER', 'UAN', 'VOICEMAIL', and 'UNKNOWN'.",
        default: undefined,
      },
    ),
  },
  { example: null },
)

export const CompletedThirdPartyCallRequestSchema = t.Object(
  {
    callStartedTimestamp: t.Optional(
      t.Date({
        example: null,
        description: 'The date and time when the call started, in ISO 8601 format.',
      }),
    ),
    createEngagement: t.Boolean({
      example: null,
      description: 'A boolean indicating whether an engagement should be created for this call.',
    }),
    durationSeconds: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'The duration of the call in seconds, represented as an integer.',
      }),
    ),
    engagementProperties: t.Record(t.String(), t.String({ example: null }), {
      example: null,
      description:
        'A map of custom property names to their values, used to store additional information about the engagement.',
    }),
    externalCallId: t.String({
      example: null,
      description: 'A unique identifier for the call provided by the external system.',
    }),
    finalCallStatus: t.UnionEnum(
      [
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
      ],
      {
        example: null,
        description:
          "The final status of the call. Valid values include 'QUEUED', 'RINGING', 'IN_PROGRESS', 'CANCELED', 'COMPLETED', 'BUSY', 'FAILED', 'NO_ANSWER', 'CONNECTING', 'CALLING_CRM_USER', 'MISSED', 'HOLD', and 'UNKNOWN'.",
        default: undefined,
      },
    ),
    fromNumber: FormattedPhoneNumberSchema,
    potentialRecipientUserIds: t.Array(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
      {
        example: null,
        description:
          'An array of integers representing the user IDs of potential recipients of the call.',
      },
    ),
    toNumber: FormattedPhoneNumberSchema,
    userId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description:
          'The unique identifier of the user associated with the call. This is an integer.',
      }),
    ),
  },
  { example: null },
)

export const ContactCallerIdSchema = t.Object(
  {
    callerIdType: t.Literal('CONTACT', {
      example: null,
      description: "A string indicating the type of caller ID, which is 'CONTACT' by default.",
      default: 'CONTACT',
    }),
    email: t.Optional(
      t.String({
        example: null,
        description: 'The email address of the contact, represented as a string.',
      }),
    ),
    firstName: t.Optional(
      t.String({
        example: null,
        description: 'The first name of the contact, represented as a string.',
      }),
    ),
    lastName: t.Optional(
      t.String({
        example: null,
        description: 'The last name of the contact, represented as a string.',
      }),
    ),
    objectCoordinates: ObjectCoordinatesSchema,
  },
  { example: null, title: 'CONTACT' },
)

export const CompletedThirdPartyCallResponseSchema = t.Object(
  {
    callerIdMatches: t.Array(
      t.Union([ContactCallerIdSchema, CompanyCallerIdSchema], { example: null }),
      {
        example: null,
        description:
          'An array containing information about the caller ID matches. Each item in the array can be either a ContactCallerId or a CompanyCallerId object.',
      },
    ),
  },
  { example: null },
)

export const ErrorDetailSchema = t.Object(
  {
    code: t.Optional(
      t.String({ example: null, description: 'The status code associated with the error detail' }),
    ),
    context: t.Optional(
      t.Record(t.String(), t.Array(t.String({ example: null }), { example: null }), {
        example: '{missingScopes=[scope1, scope2]}',
        description: 'Context about the error condition',
      }),
    ),
    in: t.Optional(
      t.String({
        example: null,
        description: 'The name of the field or parameter in which the error was found.',
      }),
    ),
    message: t.String({
      example: null,
      description:
        'A human readable message describing the error along with remediation steps where appropriate',
    }),
    subCategory: t.Optional(
      t.String({
        example: null,
        description: 'A specific category that contains more specific detail about the error',
      }),
    ),
  },
  {
    example: null,
    description:
      'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
  },
)

export const ErrorSchema = t.Object(
  {
    category: t.String({ example: null, description: 'The error category' }),
    context: t.Optional(
      t.Record(t.String(), t.Array(t.String({ example: null }), { example: null }), {
        example: '{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}',
        description: 'Context about the error condition',
      }),
    ),
    correlationId: t.String({
      format: 'uuid',
      example: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
      description:
        'A unique identifier for the request. Include this value with any error reports or support tickets',
    }),
    errors: t.Optional(
      t.Array(ErrorDetailSchema, {
        example: null,
        description: 'further information about the error',
      }),
    ),
    links: t.Optional(
      t.Record(t.String(), t.String({ example: null }), {
        example: null,
        description:
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
      }),
    ),
    message: t.String({
      example: 'An error occurred',
      description:
        'A human readable message describing the error along with remediation steps where appropriate',
    }),
    subCategory: t.Optional(
      t.String({
        example: null,
        description: 'A specific category that contains more specific detail about the error',
      }),
    ),
  },
  {
    example: {
      message: 'Invalid input (details will vary based on the error)',
      correlationId: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
      category: 'VALIDATION_ERROR',
      links: { 'knowledge-base': 'https://www.hubspot.com/products/service/knowledge-base' },
    },
    description:
      'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
  },
)

export const SpeakerSchema = t.Object(
  {
    email: t.Optional(
      t.String({
        example: null,
        description: 'The email address of the speaker, represented as a string.',
      }),
    ),
    id: t.String({
      example: null,
      description: 'A unique identifier for the speaker, represented as a string.',
    }),
    name: t.String({
      example: null,
      description: 'The name of the speaker, represented as a string.',
    }),
  },
  { example: null },
)

export const TranscriptCreateUtteranceSchema = t.Object(
  {
    endTimeMillis: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description: 'The end time of the utterance in milliseconds, represented as an integer.',
    }),
    languageCode: t.Optional(
      t.String({
        example: null,
        description: 'The language code of the utterance, represented as a string.',
      }),
    ),
    speaker: SpeakerSchema,
    startTimeMillis: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description: 'The start time of the utterance in milliseconds, represented as an integer.',
    }),
    text: t.String({ example: null, description: 'The content of the utterance as a string.' }),
  },
  { example: null },
)

export const TranscriptCreateRequestSchema = t.Object(
  {
    engagementId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description:
        'The unique identifier for the engagement associated with this transcript. It is an integer in int64 format.',
    }),
    transcriptCreateUtterances: t.Array(TranscriptCreateUtteranceSchema, {
      example: null,
      description:
        'An array of utterances that make up the transcript. Each utterance is represented by a TranscriptCreateUtterance object.',
    }),
  },
  { example: null },
)

export const TranscriptCreateResponseSchema = t.Object(
  {
    id: t.String({
      example: null,
      description: 'The unique identifier for the created transcript, represented as a string.',
    }),
  },
  { example: null },
)

export const TranscriptUtteranceSchema = t.Object(
  {
    endTimeMillis: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description:
        'The end time of the utterance, given as a Unix timestamp in milliseconds. It marks when the utterance ended.',
    }),
    id: t.String({
      example: null,
      description: 'A unique identifier for the utterance, represented as a string.',
    }),
    languageCode: t.Optional(
      t.String({
        example: null,
        description:
          'The language code of the utterance, represented as a string. This indicates the language in which the text was spoken.',
      }),
    ),
    speaker: t.Optional(SpeakerSchema),
    startTimeMillis: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description:
        'The start time of the utterance, given as a Unix timestamp in milliseconds. It marks when the utterance began.',
    }),
    text: t.String({
      example: null,
      description:
        'The spoken text of the utterance. It is a string representing the actual words spoken.',
    }),
  },
  { example: null },
)

export const TranscriptResponseSchema = t.Object(
  {
    createdAt: t.Date({
      example: null,
      description:
        'The date and time when this transcript was created, in ISO 8601 date-time format.',
    }),
    engagementId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description:
        'The unique identifier for the engagement associated with this transcript. It is an integer in int64 format.',
    }),
    id: t.String({
      example: null,
      description: 'The unique identifier for this transcript, represented as a string.',
    }),
    transcriptSource: t.UnionEnum(['HUBSPOT_GENERATED', 'INTEGRATOR_GENERATED'], {
      example: null,
      description:
        "Indicates the origin of the transcript, which can be either 'HUBSPOT_GENERATED' or 'INTEGRATOR_GENERATED'.",
      default: undefined,
    }),
    transcriptUtterances: t.Array(TranscriptUtteranceSchema, {
      example: null,
      description:
        'An array of utterances that make up the transcript. Each utterance contains details such as text, timing, and speaker information.',
    }),
    updatedAt: t.Date({
      example: null,
      description:
        'The date and time when this transcript was last updated, in ISO 8601 date-time format.',
    }),
  },
  { example: null },
)
