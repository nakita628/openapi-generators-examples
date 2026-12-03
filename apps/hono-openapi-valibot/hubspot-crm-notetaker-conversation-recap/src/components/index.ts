import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const ActionItemSchema = v.pipe(
  v.pipe(
    v.object({
      assignee: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A string indicating the individual assigned to the action item. This property is optional.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      assigneeObjectId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The id of the HubSpot user or contact assigned to this action item, if found. This property is optional.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for the action item, represented as a string.'),
        v.metadata({ examples: [null] }),
      ),
      title: v.pipe(
        v.string(),
        v.description(
          'A string representing the title or main description of the action item. This property is required.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'ActionItem' }),
)

export type ActionItem = v.InferOutput<typeof ActionItemSchema>

export const ErrorDetailSchema = v.pipe(
  v.pipe(
    v.object({
      code: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The status code associated with the error detail. This helps identify the type of error that occurred.',
          ),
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
          v.description(
            'An object providing context about the error condition. It contains additional properties that offer more details, such as missing scopes or other relevant information.',
          ),
          v.metadata({ examples: ['{missingScopes=[scope1, scope2]}'] }),
        ),
      ),
      in: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The name of the field or parameter in which the error was found. It provides context about the location of the error.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      message: v.pipe(
        v.string(),
        v.description(
          'A human-readable message describing the error along with remediation steps where appropriate. This is a required field.',
        ),
        v.metadata({ examples: [null] }),
      ),
      subCategory: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A specific category that contains more specific detail about the error. It offers further classification of the error.',
          ),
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

export const StandardErrorSchema = v.pipe(
  v.pipe(
    v.object({
      category: v.pipe(
        v.string(),
        v.description('A string representing the category of the error.'),
        v.metadata({ examples: [null] }),
      ),
      context: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            v.metadata({ examples: [null] }),
          ),
        ),
        v.description(
          'An object containing additional context about the error condition, where each key maps to an array of strings.',
        ),
        v.metadata({ examples: [null] }),
      ),
      errors: v.pipe(
        v.array(ErrorDetailSchema),
        v.description(
          'An array of ErrorDetail objects providing further information about the error.',
        ),
        v.metadata({ examples: [null] }),
      ),
      id: v.optional(
        v.pipe(
          v.string(),
          v.description('A string that serves as a unique identifier for the error instance.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      links: v.pipe(
        v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'An object mapping link names to associated URIs that contain documentation or recommended remediation steps related to the error.',
        ),
        v.metadata({ examples: [null] }),
      ),
      message: v.pipe(
        v.string(),
        v.description('A string containing a human-readable message describing the error.'),
        v.metadata({ examples: [null] }),
      ),
      status: v.pipe(
        v.string(),
        v.description('A string representing the status of the error.'),
        v.metadata({ examples: [null] }),
      ),
      subCategory: v.optional(
        v.pipe(
          v.partial(v.object({})),
          v.description('An object providing more specific details about the error category.'),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.description('Ye olde error'),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'StandardError' }),
)

export type StandardError = v.InferOutput<typeof StandardErrorSchema>

export const ConversationRecapActionItemsResultSchema = v.pipe(
  v.pipe(
    v.object({
      error: v.optional(StandardErrorSchema),
      items: v.pipe(
        v.array(ActionItemSchema),
        v.description(
          'The list of action items extracted from the conversation. Populated when status is SUCCEEDED; empty otherwise.',
        ),
        v.metadata({ examples: [null] }),
      ),
      status: v.pipe(
        v.picklist(['FAILED', 'IN_PROGRESS', 'NOT_FOUND', 'NOT_SUPPORTED', 'SUCCEEDED']),
        v.description(
          'The current state of action item generation. SUCCEEDED — action items are available. NOT_FOUND — no action items have been generated for this engagement. IN_PROGRESS — generation is currently underway. FAILED — an error occurred while retrieving action items.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'ConversationRecapActionItemsResult' }),
)

export type ConversationRecapActionItemsResult = v.InferOutput<
  typeof ConversationRecapActionItemsResultSchema
>

export const ConversationRecapCallStatsResultSchema = v.pipe(
  v.pipe(
    v.object({
      durationMs: v.optional(
        v.pipe(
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
          v.description('The length of the recorded conversation in milliseconds.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      error: v.optional(StandardErrorSchema),
      hasTranscript: v.pipe(
        v.boolean(),
        v.description('Whether a transcript for a conversation is found.'),
        v.metadata({ examples: [null] }),
      ),
      ownerTalkTimePercentage: v.optional(
        v.pipe(
          v.string(),
          v.description('The percentage of talk-time attributed to the owner participant.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      status: v.pipe(
        v.picklist(['FAILED', 'IN_PROGRESS', 'NOT_FOUND', 'NOT_SUPPORTED', 'SUCCEEDED']),
        v.description('The status of fetching call stats. Either SUCCEEDED, NOT_FOUND, or FAILED.'),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'ConversationRecapCallStatsResult' }),
)

export type ConversationRecapCallStatsResult = v.InferOutput<
  typeof ConversationRecapCallStatsResultSchema
>

export const ConversationRecapNotesResultSchema = v.pipe(
  v.pipe(
    v.object({
      error: v.optional(StandardErrorSchema),
      status: v.pipe(
        v.picklist(['FAILED', 'IN_PROGRESS', 'NOT_FOUND', 'NOT_SUPPORTED', 'SUCCEEDED']),
        v.description('The status of fetching the notes. Either SUCCEEDED, NOT_FOUND, or FAILED.'),
        v.metadata({ examples: [null] }),
      ),
      value: v.optional(
        v.pipe(
          v.string(),
          v.description('A string containing the notes from the conversation recap.'),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'ConversationRecapNotesResult' }),
)

export type ConversationRecapNotesResult = v.InferOutput<typeof ConversationRecapNotesResultSchema>

export const ParticipantInfoSchema = v.pipe(
  v.pipe(
    v.object({
      email: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The email address of the participant. Only present when the participant is a HubSpot Contact.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      isHost: v.pipe(
        v.boolean(),
        v.description('Whether this participant was the host of the conversation.'),
        v.metadata({ examples: [null] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the participant. '),
        v.metadata({ examples: [null] }),
      ),
      phoneNumber: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The phone number of the participant. Only present when the participant is a HubSpot Contact.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'ParticipantInfo' }),
)

export type ParticipantInfo = v.InferOutput<typeof ParticipantInfoSchema>

export const ConversationRecapParticipantsResultSchema = v.pipe(
  v.pipe(
    v.object({
      error: v.optional(StandardErrorSchema),
      items: v.pipe(
        v.array(ParticipantInfoSchema),
        v.description(
          'An array of participant information objects, each containing details about a participant in the conversation.',
        ),
        v.metadata({ examples: [null] }),
      ),
      status: v.pipe(
        v.picklist(['FAILED', 'IN_PROGRESS', 'NOT_FOUND', 'NOT_SUPPORTED', 'SUCCEEDED']),
        v.description('The status of fetching participants. Either SUCCEEDED or FAILED.'),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'ConversationRecapParticipantsResult' }),
)

export type ConversationRecapParticipantsResult = v.InferOutput<
  typeof ConversationRecapParticipantsResultSchema
>

export const SpeakerStatementSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        speakerName: v.pipe(
          v.string(),
          v.description('The speaker attributed to this statement.'),
          v.metadata({ examples: [null] }),
        ),
        text: v.pipe(
          v.string(),
          v.description('The time at which this statement occurred.'),
          v.metadata({ examples: [null] }),
        ),
        timestampSeconds: v.pipe(
          v.number(),
          v.description('The time in a recorded conversation at which this statement occurred.'),
          v.metadata({ examples: [null] }),
        ),
      }),
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'SpeakerStatement' }),
)

export type SpeakerStatement = v.InferOutput<typeof SpeakerStatementSchema>

export const QuestionAndAnswerSchema = v.pipe(
  v.pipe(
    v.object({ answer: v.optional(SpeakerStatementSchema), question: SpeakerStatementSchema }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'QuestionAndAnswer' }),
)

export type QuestionAndAnswer = v.InferOutput<typeof QuestionAndAnswerSchema>

export const ConversationRecapQuestionsAskedResultSchema = v.pipe(
  v.pipe(
    v.object({
      error: v.optional(StandardErrorSchema),
      questionsAndAnswers: v.pipe(
        v.array(QuestionAndAnswerSchema),
        v.description('A list of question and answer pairs. '),
        v.metadata({ examples: [null] }),
      ),
      status: v.pipe(
        v.picklist(['FAILED', 'IN_PROGRESS', 'NOT_FOUND', 'NOT_SUPPORTED', 'SUCCEEDED']),
        v.description(
          'The status of fetching questions and answers. Either FAILED, NOT_FOUND, or SUCCEEDED.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'ConversationRecapQuestionsAskedResult' }),
)

export type ConversationRecapQuestionsAskedResult = v.InferOutput<
  typeof ConversationRecapQuestionsAskedResultSchema
>

export const ConversationRecapRecordingUrlResultSchema = v.pipe(
  v.pipe(
    v.object({
      error: v.optional(StandardErrorSchema),
      status: v.pipe(
        v.picklist(['FAILED', 'IN_PROGRESS', 'NOT_FOUND', 'NOT_SUPPORTED', 'SUCCEEDED']),
        v.description('The status of creating a URL. Either FAILED, NOT_FOUND, or SUCCEEDED.'),
        v.metadata({ examples: [null] }),
      ),
      value: v.optional(
        v.pipe(
          v.string(),
          v.description('The URL of the recording as a string.'),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'ConversationRecapRecordingUrlResult' }),
)

export type ConversationRecapRecordingUrlResult = v.InferOutput<
  typeof ConversationRecapRecordingUrlResultSchema
>

export const ConversationRecapSummaryResultSchema = v.pipe(
  v.pipe(
    v.object({
      error: v.optional(StandardErrorSchema),
      status: v.pipe(
        v.picklist(['FAILED', 'IN_PROGRESS', 'NOT_FOUND', 'NOT_SUPPORTED', 'SUCCEEDED']),
        v.description(
          'The current state of summary generation. SUCCEEDED — summary is available. NOT_FOUND — no summary has been generated for this engagement. FAILED — an error occurred while retrieving the summary.',
        ),
        v.metadata({ examples: [null] }),
      ),
      value: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The AI-generated summary text for the conversation. Present when status is SUCCEEDED; absent otherwise.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'ConversationRecapSummaryResult' }),
)

export type ConversationRecapSummaryResult = v.InferOutput<
  typeof ConversationRecapSummaryResultSchema
>

export const ConversationRecapResponseSchema = v.pipe(
  v.pipe(
    v.object({
      actionItems: ConversationRecapActionItemsResultSchema,
      callStats: ConversationRecapCallStatsResultSchema,
      notes: ConversationRecapNotesResultSchema,
      participants: ConversationRecapParticipantsResultSchema,
      questionsAsked: ConversationRecapQuestionsAskedResultSchema,
      recordingUrl: ConversationRecapRecordingUrlResultSchema,
      summary: v.optional(ConversationRecapSummaryResultSchema),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'ConversationRecapResponse' }),
)

export type ConversationRecapResponse = v.InferOutput<typeof ConversationRecapResponseSchema>

export const ErrorSchema = v.pipe(
  v.pipe(
    v.object({
      category: v.pipe(
        v.string(),
        v.description('The error category, represented as a string.'),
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
          v.description(
            'An object providing context about the error condition, where each property is an array of strings.',
          ),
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
          'A unique identifier for the request, used for tracking and support purposes. It is a string in UUID format.',
        ),
        v.metadata({ examples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'] }),
      ),
      errors: v.optional(
        v.pipe(
          v.array(ErrorDetailSchema),
          v.description(
            'An array containing further information about the error, with each item being an ErrorDetail object.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      links: v.optional(
        v.pipe(
          v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
          v.description(
            'A map of link names to associated URIs containing documentation about the error or recommended remediation steps. Each link is represented as a string.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      message: v.pipe(
        v.string(),
        v.description(
          'A human readable message describing the error along with remediation steps where appropriate. It is a string.',
        ),
        v.metadata({ examples: ['An error occurred'] }),
      ),
      subCategory: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A specific category providing more detailed information about the error. It is a string.',
          ),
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
  content: { '*/*': { schema: resolver(ErrorSchema), example: null } },
}
