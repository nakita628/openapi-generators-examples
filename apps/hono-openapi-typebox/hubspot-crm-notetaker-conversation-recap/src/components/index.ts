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

export const ActionItemSchema = Type.Object(
  {
    assignee: Type.Optional(
      Type.String({
        description:
          'A string indicating the individual assigned to the action item. This property is optional.',
        examples: [null],
      }),
    ),
    assigneeObjectId: Type.Optional(
      Type.String({
        description:
          'The id of the HubSpot user or contact assigned to this action item, if found. This property is optional.',
        examples: [null],
      }),
    ),
    id: Type.String({
      description: 'The unique identifier for the action item, represented as a string.',
      examples: [null],
    }),
    title: Type.String({
      description:
        'A string representing the title or main description of the action item. This property is required.',
      examples: [null],
    }),
  },
  { ref: 'ActionItem', examples: [null] },
)

export type ActionItem = Static<typeof ActionItemSchema>

export const ErrorDetailSchema = Type.Object(
  {
    code: Type.Optional(
      Type.String({
        description:
          'The status code associated with the error detail. This helps identify the type of error that occurred.',
        examples: [null],
      }),
    ),
    context: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
        {
          description:
            'An object providing context about the error condition. It contains additional properties that offer more details, such as missing scopes or other relevant information.',
          examples: ['{missingScopes=[scope1, scope2]}'],
        },
      ),
    ),
    in: Type.Optional(
      Type.String({
        description:
          'The name of the field or parameter in which the error was found. It provides context about the location of the error.',
        examples: [null],
      }),
    ),
    message: Type.String({
      description:
        'A human-readable message describing the error along with remediation steps where appropriate. This is a required field.',
      examples: [null],
    }),
    subCategory: Type.Optional(
      Type.String({
        description:
          'A specific category that contains more specific detail about the error. It offers further classification of the error.',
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

export const StandardErrorSchema = Type.Object(
  {
    category: Type.String({
      description: 'A string representing the category of the error.',
      examples: [null],
    }),
    context: Type.Record(
      Type.String(),
      Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
      {
        description:
          'An object containing additional context about the error condition, where each key maps to an array of strings.',
        examples: [null],
      },
    ),
    errors: Type.Array(ErrorDetailSchema, {
      description: 'An array of ErrorDetail objects providing further information about the error.',
      examples: [null],
    }),
    id: Type.Optional(
      Type.String({
        description: 'A string that serves as a unique identifier for the error instance.',
        examples: [null],
      }),
    ),
    links: Type.Record(Type.String(), Type.String({ examples: [null] }), {
      description:
        'An object mapping link names to associated URIs that contain documentation or recommended remediation steps related to the error.',
      examples: [null],
    }),
    message: Type.String({
      description: 'A string containing a human-readable message describing the error.',
      examples: [null],
    }),
    status: Type.String({
      description: 'A string representing the status of the error.',
      examples: [null],
    }),
    subCategory: Type.Optional(
      Type.Object(
        {},
        {
          description: 'An object providing more specific details about the error category.',
          examples: [null],
        },
      ),
    ),
  },
  { ref: 'StandardError', description: 'Ye olde error', examples: [null] },
)

export type StandardError = Static<typeof StandardErrorSchema>

export const ConversationRecapActionItemsResultSchema = Type.Object(
  {
    error: Type.Optional(StandardErrorSchema),
    items: Type.Array(ActionItemSchema, {
      description:
        'The list of action items extracted from the conversation. Populated when status is SUCCEEDED; empty otherwise.',
      examples: [null],
    }),
    status: Type.Union(
      [
        Type.Literal('FAILED'),
        Type.Literal('IN_PROGRESS'),
        Type.Literal('NOT_FOUND'),
        Type.Literal('NOT_SUPPORTED'),
        Type.Literal('SUCCEEDED'),
      ],
      {
        description:
          'The current state of action item generation. SUCCEEDED — action items are available. NOT_FOUND — no action items have been generated for this engagement. IN_PROGRESS — generation is currently underway. FAILED — an error occurred while retrieving action items.',
        examples: [null],
      },
    ),
  },
  { ref: 'ConversationRecapActionItemsResult', examples: [null] },
)

export type ConversationRecapActionItemsResult = Static<
  typeof ConversationRecapActionItemsResultSchema
>

export const ConversationRecapCallStatsResultSchema = Type.Object(
  {
    durationMs: Type.Optional(
      Type.Integer({
        description: 'The length of the recorded conversation in milliseconds.',
        examples: [null],
      }),
    ),
    error: Type.Optional(StandardErrorSchema),
    hasTranscript: Type.Boolean({
      description: 'Whether a transcript for a conversation is found.',
      examples: [null],
    }),
    ownerTalkTimePercentage: Type.Optional(
      Type.String({
        description: 'The percentage of talk-time attributed to the owner participant.',
        examples: [null],
      }),
    ),
    status: Type.Union(
      [
        Type.Literal('FAILED'),
        Type.Literal('IN_PROGRESS'),
        Type.Literal('NOT_FOUND'),
        Type.Literal('NOT_SUPPORTED'),
        Type.Literal('SUCCEEDED'),
      ],
      {
        description: 'The status of fetching call stats. Either SUCCEEDED, NOT_FOUND, or FAILED.',
        examples: [null],
      },
    ),
  },
  { ref: 'ConversationRecapCallStatsResult', examples: [null] },
)

export type ConversationRecapCallStatsResult = Static<typeof ConversationRecapCallStatsResultSchema>

export const ConversationRecapNotesResultSchema = Type.Object(
  {
    error: Type.Optional(StandardErrorSchema),
    status: Type.Union(
      [
        Type.Literal('FAILED'),
        Type.Literal('IN_PROGRESS'),
        Type.Literal('NOT_FOUND'),
        Type.Literal('NOT_SUPPORTED'),
        Type.Literal('SUCCEEDED'),
      ],
      {
        description: 'The status of fetching the notes. Either SUCCEEDED, NOT_FOUND, or FAILED.',
        examples: [null],
      },
    ),
    value: Type.Optional(
      Type.String({
        description: 'A string containing the notes from the conversation recap.',
        examples: [null],
      }),
    ),
  },
  { ref: 'ConversationRecapNotesResult', examples: [null] },
)

export type ConversationRecapNotesResult = Static<typeof ConversationRecapNotesResultSchema>

export const ParticipantInfoSchema = Type.Object(
  {
    email: Type.Optional(
      Type.String({
        description:
          'The email address of the participant. Only present when the participant is a HubSpot Contact.',
        examples: [null],
      }),
    ),
    isHost: Type.Boolean({
      description: 'Whether this participant was the host of the conversation.',
      examples: [null],
    }),
    name: Type.String({ description: 'The name of the participant. ', examples: [null] }),
    phoneNumber: Type.Optional(
      Type.String({
        description:
          'The phone number of the participant. Only present when the participant is a HubSpot Contact.',
        examples: [null],
      }),
    ),
  },
  { ref: 'ParticipantInfo', examples: [null] },
)

export type ParticipantInfo = Static<typeof ParticipantInfoSchema>

export const ConversationRecapParticipantsResultSchema = Type.Object(
  {
    error: Type.Optional(StandardErrorSchema),
    items: Type.Array(ParticipantInfoSchema, {
      description:
        'An array of participant information objects, each containing details about a participant in the conversation.',
      examples: [null],
    }),
    status: Type.Union(
      [
        Type.Literal('FAILED'),
        Type.Literal('IN_PROGRESS'),
        Type.Literal('NOT_FOUND'),
        Type.Literal('NOT_SUPPORTED'),
        Type.Literal('SUCCEEDED'),
      ],
      {
        description: 'The status of fetching participants. Either SUCCEEDED or FAILED.',
        examples: [null],
      },
    ),
  },
  { ref: 'ConversationRecapParticipantsResult', examples: [null] },
)

export type ConversationRecapParticipantsResult = Static<
  typeof ConversationRecapParticipantsResultSchema
>

export const SpeakerStatementSchema = Type.Object(
  {
    speakerName: Type.Optional(
      Type.String({ description: 'The speaker attributed to this statement.', examples: [null] }),
    ),
    text: Type.Optional(
      Type.String({ description: 'The time at which this statement occurred.', examples: [null] }),
    ),
    timestampSeconds: Type.Optional(
      Type.Number({
        description: 'The time in a recorded conversation at which this statement occurred.',
        examples: [null],
      }),
    ),
  },
  { ref: 'SpeakerStatement', examples: [null] },
)

export type SpeakerStatement = Static<typeof SpeakerStatementSchema>

export const QuestionAndAnswerSchema = Type.Object(
  { answer: Type.Optional(SpeakerStatementSchema), question: SpeakerStatementSchema },
  { ref: 'QuestionAndAnswer', examples: [null] },
)

export type QuestionAndAnswer = Static<typeof QuestionAndAnswerSchema>

export const ConversationRecapQuestionsAskedResultSchema = Type.Object(
  {
    error: Type.Optional(StandardErrorSchema),
    questionsAndAnswers: Type.Array(QuestionAndAnswerSchema, {
      description: 'A list of question and answer pairs. ',
      examples: [null],
    }),
    status: Type.Union(
      [
        Type.Literal('FAILED'),
        Type.Literal('IN_PROGRESS'),
        Type.Literal('NOT_FOUND'),
        Type.Literal('NOT_SUPPORTED'),
        Type.Literal('SUCCEEDED'),
      ],
      {
        description:
          'The status of fetching questions and answers. Either FAILED, NOT_FOUND, or SUCCEEDED.',
        examples: [null],
      },
    ),
  },
  { ref: 'ConversationRecapQuestionsAskedResult', examples: [null] },
)

export type ConversationRecapQuestionsAskedResult = Static<
  typeof ConversationRecapQuestionsAskedResultSchema
>

export const ConversationRecapRecordingUrlResultSchema = Type.Object(
  {
    error: Type.Optional(StandardErrorSchema),
    status: Type.Union(
      [
        Type.Literal('FAILED'),
        Type.Literal('IN_PROGRESS'),
        Type.Literal('NOT_FOUND'),
        Type.Literal('NOT_SUPPORTED'),
        Type.Literal('SUCCEEDED'),
      ],
      {
        description: 'The status of creating a URL. Either FAILED, NOT_FOUND, or SUCCEEDED.',
        examples: [null],
      },
    ),
    value: Type.Optional(
      Type.String({ description: 'The URL of the recording as a string.', examples: [null] }),
    ),
  },
  { ref: 'ConversationRecapRecordingUrlResult', examples: [null] },
)

export type ConversationRecapRecordingUrlResult = Static<
  typeof ConversationRecapRecordingUrlResultSchema
>

export const ConversationRecapSummaryResultSchema = Type.Object(
  {
    error: Type.Optional(StandardErrorSchema),
    status: Type.Union(
      [
        Type.Literal('FAILED'),
        Type.Literal('IN_PROGRESS'),
        Type.Literal('NOT_FOUND'),
        Type.Literal('NOT_SUPPORTED'),
        Type.Literal('SUCCEEDED'),
      ],
      {
        description:
          'The current state of summary generation. SUCCEEDED — summary is available. NOT_FOUND — no summary has been generated for this engagement. FAILED — an error occurred while retrieving the summary.',
        examples: [null],
      },
    ),
    value: Type.Optional(
      Type.String({
        description:
          'The AI-generated summary text for the conversation. Present when status is SUCCEEDED; absent otherwise.',
        examples: [null],
      }),
    ),
  },
  { ref: 'ConversationRecapSummaryResult', examples: [null] },
)

export type ConversationRecapSummaryResult = Static<typeof ConversationRecapSummaryResultSchema>

export const ConversationRecapResponseSchema = Type.Object(
  {
    actionItems: ConversationRecapActionItemsResultSchema,
    callStats: ConversationRecapCallStatsResultSchema,
    notes: ConversationRecapNotesResultSchema,
    participants: ConversationRecapParticipantsResultSchema,
    questionsAsked: ConversationRecapQuestionsAskedResultSchema,
    recordingUrl: ConversationRecapRecordingUrlResultSchema,
    summary: Type.Optional(ConversationRecapSummaryResultSchema),
  },
  { ref: 'ConversationRecapResponse', examples: [null] },
)

export type ConversationRecapResponse = Static<typeof ConversationRecapResponseSchema>

export const ErrorSchema = Type.Object(
  {
    category: Type.String({
      description: 'The error category, represented as a string.',
      examples: [null],
    }),
    context: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
        {
          description:
            'An object providing context about the error condition, where each property is an array of strings.',
          examples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
        },
      ),
    ),
    correlationId: Type.String({
      format: 'uuid',
      description:
        'A unique identifier for the request, used for tracking and support purposes. It is a string in UUID format.',
      examples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'],
    }),
    errors: Type.Optional(
      Type.Array(ErrorDetailSchema, {
        description:
          'An array containing further information about the error, with each item being an ErrorDetail object.',
        examples: [null],
      }),
    ),
    links: Type.Optional(
      Type.Record(Type.String(), Type.String({ examples: [null] }), {
        description:
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps. Each link is represented as a string.',
        examples: [null],
      }),
    ),
    message: Type.String({
      description:
        'A human readable message describing the error along with remediation steps where appropriate. It is a string.',
      examples: ['An error occurred'],
    }),
    subCategory: Type.Optional(
      Type.String({
        description:
          'A specific category providing more detailed information about the error. It is a string.',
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

export const DeveloperHapikeySecurityScheme = { type: 'apiKey', name: 'hapikey', in: 'query' }
export const Oauth2SecurityScheme = {
  type: 'oauth2',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://app.hubspot.com/oauth/authorize',
      tokenUrl: 'https://api.hubapi.com/oauth/v1/token',
      scopes: {
        'crm.objects.contacts.highly_sensitive.read.v2': '',
        'crm.objects.contacts.read': '',
        'crm.objects.contacts.sensitive.read.v2': '',
        'crm.schemas.contacts.read': '',
      },
    },
  },
  'x-hubspot-app-availability': {
    'crm.objects.contacts.highly_sensitive.read.v2': { portal: ['private'], developer: false },
    'crm.objects.contacts.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: true,
    },
    'crm.objects.contacts.sensitive.read.v2': { portal: ['private'], developer: false },
    'crm.schemas.contacts.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: true,
    },
  },
}

export const ErrorResponse = {
  description: 'An error occurred.',
  content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorSchema)), example: null } },
}
