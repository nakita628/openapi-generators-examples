import { t } from 'elysia'

export const ActionItemSchema = t.Object(
  {
    assignee: t.Optional(
      t.String({
        example: null,
        description:
          'A string indicating the individual assigned to the action item. This property is optional.',
      }),
    ),
    assigneeObjectId: t.Optional(
      t.String({
        example: null,
        description:
          'The id of the HubSpot user or contact assigned to this action item, if found. This property is optional.',
      }),
    ),
    id: t.String({
      example: null,
      description: 'The unique identifier for the action item, represented as a string.',
    }),
    title: t.String({
      example: null,
      description:
        'A string representing the title or main description of the action item. This property is required.',
    }),
  },
  { example: null },
)

export const ErrorDetailSchema = t.Object(
  {
    code: t.Optional(
      t.String({
        example: null,
        description:
          'The status code associated with the error detail. This helps identify the type of error that occurred.',
      }),
    ),
    context: t.Optional(
      t.Record(t.String(), t.Array(t.String({ example: null }), { example: null }), {
        example: '{missingScopes=[scope1, scope2]}',
        description:
          'An object providing context about the error condition. It contains additional properties that offer more details, such as missing scopes or other relevant information.',
      }),
    ),
    in: t.Optional(
      t.String({
        example: null,
        description:
          'The name of the field or parameter in which the error was found. It provides context about the location of the error.',
      }),
    ),
    message: t.String({
      example: null,
      description:
        'A human-readable message describing the error along with remediation steps where appropriate. This is a required field.',
    }),
    subCategory: t.Optional(
      t.String({
        example: null,
        description:
          'A specific category that contains more specific detail about the error. It offers further classification of the error.',
      }),
    ),
  },
  {
    example: null,
    description:
      'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
  },
)

export const StandardErrorSchema = t.Object(
  {
    category: t.String({
      example: null,
      description: 'A string representing the category of the error.',
    }),
    context: t.Record(t.String(), t.Array(t.String({ example: null }), { example: null }), {
      example: null,
      description:
        'An object containing additional context about the error condition, where each key maps to an array of strings.',
    }),
    errors: t.Array(ErrorDetailSchema, {
      example: null,
      description: 'An array of ErrorDetail objects providing further information about the error.',
    }),
    id: t.Optional(
      t.String({
        example: null,
        description: 'A string that serves as a unique identifier for the error instance.',
      }),
    ),
    links: t.Record(t.String(), t.String({ example: null }), {
      example: null,
      description:
        'An object mapping link names to associated URIs that contain documentation or recommended remediation steps related to the error.',
    }),
    message: t.String({
      example: null,
      description: 'A string containing a human-readable message describing the error.',
    }),
    status: t.String({
      example: null,
      description: 'A string representing the status of the error.',
    }),
    subCategory: t.Optional(
      t.Object(
        {},
        {
          example: null,
          description: 'An object providing more specific details about the error category.',
        },
      ),
    ),
  },
  { example: null, description: 'Ye olde error' },
)

export const ConversationRecapActionItemsResultSchema = t.Object(
  {
    error: t.Optional(StandardErrorSchema),
    items: t.Array(ActionItemSchema, {
      example: null,
      description:
        'The list of action items extracted from the conversation. Populated when status is SUCCEEDED; empty otherwise.',
    }),
    status: t.UnionEnum(['FAILED', 'IN_PROGRESS', 'NOT_FOUND', 'NOT_SUPPORTED', 'SUCCEEDED'], {
      example: null,
      description:
        'The current state of action item generation. SUCCEEDED — action items are available. NOT_FOUND — no action items have been generated for this engagement. IN_PROGRESS — generation is currently underway. FAILED — an error occurred while retrieving action items.',
      default: undefined,
    }),
  },
  { example: null },
)

export const ConversationRecapCallStatsResultSchema = t.Object(
  {
    durationMs: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: null,
        description: 'The length of the recorded conversation in milliseconds.',
      }),
    ),
    error: t.Optional(StandardErrorSchema),
    hasTranscript: t.Boolean({
      example: null,
      description: 'Whether a transcript for a conversation is found.',
    }),
    ownerTalkTimePercentage: t.Optional(
      t.String({
        example: null,
        description: 'The percentage of talk-time attributed to the owner participant.',
      }),
    ),
    status: t.UnionEnum(['FAILED', 'IN_PROGRESS', 'NOT_FOUND', 'NOT_SUPPORTED', 'SUCCEEDED'], {
      example: null,
      description: 'The status of fetching call stats. Either SUCCEEDED, NOT_FOUND, or FAILED.',
      default: undefined,
    }),
  },
  { example: null },
)

export const ConversationRecapNotesResultSchema = t.Object(
  {
    error: t.Optional(StandardErrorSchema),
    status: t.UnionEnum(['FAILED', 'IN_PROGRESS', 'NOT_FOUND', 'NOT_SUPPORTED', 'SUCCEEDED'], {
      example: null,
      description: 'The status of fetching the notes. Either SUCCEEDED, NOT_FOUND, or FAILED.',
      default: undefined,
    }),
    value: t.Optional(
      t.String({
        example: null,
        description: 'A string containing the notes from the conversation recap.',
      }),
    ),
  },
  { example: null },
)

export const ParticipantInfoSchema = t.Object(
  {
    email: t.Optional(
      t.String({
        example: null,
        description:
          'The email address of the participant. Only present when the participant is a HubSpot Contact.',
      }),
    ),
    isHost: t.Boolean({
      example: null,
      description: 'Whether this participant was the host of the conversation.',
    }),
    name: t.String({ example: null, description: 'The name of the participant. ' }),
    phoneNumber: t.Optional(
      t.String({
        example: null,
        description:
          'The phone number of the participant. Only present when the participant is a HubSpot Contact.',
      }),
    ),
  },
  { example: null },
)

export const ConversationRecapParticipantsResultSchema = t.Object(
  {
    error: t.Optional(StandardErrorSchema),
    items: t.Array(ParticipantInfoSchema, {
      example: null,
      description:
        'An array of participant information objects, each containing details about a participant in the conversation.',
    }),
    status: t.UnionEnum(['FAILED', 'IN_PROGRESS', 'NOT_FOUND', 'NOT_SUPPORTED', 'SUCCEEDED'], {
      example: null,
      description: 'The status of fetching participants. Either SUCCEEDED or FAILED.',
      default: undefined,
    }),
  },
  { example: null },
)

export const SpeakerStatementSchema = t.Object(
  {
    speakerName: t.Optional(
      t.String({ example: null, description: 'The speaker attributed to this statement.' }),
    ),
    text: t.Optional(
      t.String({ example: null, description: 'The time at which this statement occurred.' }),
    ),
    timestampSeconds: t.Optional(
      t.Number({
        example: null,
        description: 'The time in a recorded conversation at which this statement occurred.',
      }),
    ),
  },
  { example: null },
)

export const QuestionAndAnswerSchema = t.Object(
  { answer: t.Optional(SpeakerStatementSchema), question: SpeakerStatementSchema },
  { example: null },
)

export const ConversationRecapQuestionsAskedResultSchema = t.Object(
  {
    error: t.Optional(StandardErrorSchema),
    questionsAndAnswers: t.Array(QuestionAndAnswerSchema, {
      example: null,
      description: 'A list of question and answer pairs. ',
    }),
    status: t.UnionEnum(['FAILED', 'IN_PROGRESS', 'NOT_FOUND', 'NOT_SUPPORTED', 'SUCCEEDED'], {
      example: null,
      description:
        'The status of fetching questions and answers. Either FAILED, NOT_FOUND, or SUCCEEDED.',
      default: undefined,
    }),
  },
  { example: null },
)

export const ConversationRecapRecordingUrlResultSchema = t.Object(
  {
    error: t.Optional(StandardErrorSchema),
    status: t.UnionEnum(['FAILED', 'IN_PROGRESS', 'NOT_FOUND', 'NOT_SUPPORTED', 'SUCCEEDED'], {
      example: null,
      description: 'The status of creating a URL. Either FAILED, NOT_FOUND, or SUCCEEDED.',
      default: undefined,
    }),
    value: t.Optional(
      t.String({ example: null, description: 'The URL of the recording as a string.' }),
    ),
  },
  { example: null },
)

export const ConversationRecapSummaryResultSchema = t.Object(
  {
    error: t.Optional(StandardErrorSchema),
    status: t.UnionEnum(['FAILED', 'IN_PROGRESS', 'NOT_FOUND', 'NOT_SUPPORTED', 'SUCCEEDED'], {
      example: null,
      description:
        'The current state of summary generation. SUCCEEDED — summary is available. NOT_FOUND — no summary has been generated for this engagement. FAILED — an error occurred while retrieving the summary.',
      default: undefined,
    }),
    value: t.Optional(
      t.String({
        example: null,
        description:
          'The AI-generated summary text for the conversation. Present when status is SUCCEEDED; absent otherwise.',
      }),
    ),
  },
  { example: null },
)

export const ConversationRecapResponseSchema = t.Object(
  {
    actionItems: ConversationRecapActionItemsResultSchema,
    callStats: ConversationRecapCallStatsResultSchema,
    notes: ConversationRecapNotesResultSchema,
    participants: ConversationRecapParticipantsResultSchema,
    questionsAsked: ConversationRecapQuestionsAskedResultSchema,
    recordingUrl: ConversationRecapRecordingUrlResultSchema,
    summary: t.Optional(ConversationRecapSummaryResultSchema),
  },
  { example: null },
)

export const ErrorSchema = t.Object(
  {
    category: t.String({
      example: null,
      description: 'The error category, represented as a string.',
    }),
    context: t.Optional(
      t.Record(t.String(), t.Array(t.String({ example: null }), { example: null }), {
        example: '{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}',
        description:
          'An object providing context about the error condition, where each property is an array of strings.',
      }),
    ),
    correlationId: t.String({
      format: 'uuid',
      example: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
      description:
        'A unique identifier for the request, used for tracking and support purposes. It is a string in UUID format.',
    }),
    errors: t.Optional(
      t.Array(ErrorDetailSchema, {
        example: null,
        description:
          'An array containing further information about the error, with each item being an ErrorDetail object.',
      }),
    ),
    links: t.Optional(
      t.Record(t.String(), t.String({ example: null }), {
        example: null,
        description:
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps. Each link is represented as a string.',
      }),
    ),
    message: t.String({
      example: 'An error occurred',
      description:
        'A human readable message describing the error along with remediation steps where appropriate. It is a string.',
    }),
    subCategory: t.Optional(
      t.String({
        example: null,
        description:
          'A specific category providing more detailed information about the error. It is a string.',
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
