import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const ActionItemSchema = type({
  'assignee?': type('string').describe(
    'A string indicating the individual assigned to the action item. This property is optional.',
  ),
  'assigneeObjectId?': type('string').describe(
    'The id of the HubSpot user or contact assigned to this action item, if found. This property is optional.',
  ),
  id: type('string').describe(
    'The unique identifier for the action item, represented as a string.',
  ),
  title: type('string').describe(
    'A string representing the title or main description of the action item. This property is required.',
  ),
}).configure({ ref: 'ActionItem' })

export type ActionItem = typeof ActionItemSchema.infer

export const ErrorDetailSchema = type({
  'code?': type('string').describe(
    'The status code associated with the error detail. This helps identify the type of error that occurred.',
  ),
  'context?': type({ '[string]': 'string[]' }).describe(
    'An object providing context about the error condition. It contains additional properties that offer more details, such as missing scopes or other relevant information.',
  ),
  'in?': type('string').describe(
    'The name of the field or parameter in which the error was found. It provides context about the location of the error.',
  ),
  message: type('string').describe(
    'A human-readable message describing the error along with remediation steps where appropriate. This is a required field.',
  ),
  'subCategory?': type('string').describe(
    'A specific category that contains more specific detail about the error. It offers further classification of the error.',
  ),
})
  .describe(
    'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
  )
  .configure({ ref: 'ErrorDetail' })

export type ErrorDetail = typeof ErrorDetailSchema.infer

export const StandardErrorSchema = type({
  category: type('string').describe('A string representing the category of the error.'),
  context: type({ '[string]': 'string[]' }).describe(
    'An object containing additional context about the error condition, where each key maps to an array of strings.',
  ),
  errors: type(ErrorDetailSchema)
    .array()
    .describe('An array of ErrorDetail objects providing further information about the error.'),
  'id?': type('string').describe(
    'A string that serves as a unique identifier for the error instance.',
  ),
  links: type({ '[string]': 'string' }).describe(
    'An object mapping link names to associated URIs that contain documentation or recommended remediation steps related to the error.',
  ),
  message: type('string').describe(
    'A string containing a human-readable message describing the error.',
  ),
  status: type('string').describe('A string representing the status of the error.'),
  'subCategory?': type({}).describe(
    'An object providing more specific details about the error category.',
  ),
})
  .describe('Ye olde error')
  .configure({ ref: 'StandardError' })

export type StandardError = typeof StandardErrorSchema.infer

export const ConversationRecapActionItemsResultSchema = type({
  'error?': StandardErrorSchema,
  items: type(ActionItemSchema)
    .array()
    .describe(
      'The list of action items extracted from the conversation. Populated when status is SUCCEEDED; empty otherwise.',
    ),
  status: type("'FAILED' | 'IN_PROGRESS' | 'NOT_FOUND' | 'NOT_SUPPORTED' | 'SUCCEEDED'").describe(
    'The current state of action item generation. SUCCEEDED — action items are available. NOT_FOUND — no action items have been generated for this engagement. IN_PROGRESS — generation is currently underway. FAILED — an error occurred while retrieving action items.',
  ),
}).configure({ ref: 'ConversationRecapActionItemsResult' })

export type ConversationRecapActionItemsResult =
  typeof ConversationRecapActionItemsResultSchema.infer

export const ConversationRecapCallStatsResultSchema = type({
  'durationMs?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The length of the recorded conversation in milliseconds.'),
  'error?': StandardErrorSchema,
  hasTranscript: type('boolean').describe('Whether a transcript for a conversation is found.'),
  'ownerTalkTimePercentage?': type('string').describe(
    'The percentage of talk-time attributed to the owner participant.',
  ),
  status: type("'FAILED' | 'IN_PROGRESS' | 'NOT_FOUND' | 'NOT_SUPPORTED' | 'SUCCEEDED'").describe(
    'The status of fetching call stats. Either SUCCEEDED, NOT_FOUND, or FAILED.',
  ),
}).configure({ ref: 'ConversationRecapCallStatsResult' })

export type ConversationRecapCallStatsResult = typeof ConversationRecapCallStatsResultSchema.infer

export const ConversationRecapNotesResultSchema = type({
  'error?': StandardErrorSchema,
  status: type("'FAILED' | 'IN_PROGRESS' | 'NOT_FOUND' | 'NOT_SUPPORTED' | 'SUCCEEDED'").describe(
    'The status of fetching the notes. Either SUCCEEDED, NOT_FOUND, or FAILED.',
  ),
  'value?': type('string').describe('A string containing the notes from the conversation recap.'),
}).configure({ ref: 'ConversationRecapNotesResult' })

export type ConversationRecapNotesResult = typeof ConversationRecapNotesResultSchema.infer

export const ParticipantInfoSchema = type({
  'email?': type('string').describe(
    'The email address of the participant. Only present when the participant is a HubSpot Contact.',
  ),
  isHost: type('boolean').describe('Whether this participant was the host of the conversation.'),
  name: type('string').describe('The name of the participant. '),
  'phoneNumber?': type('string').describe(
    'The phone number of the participant. Only present when the participant is a HubSpot Contact.',
  ),
}).configure({ ref: 'ParticipantInfo' })

export type ParticipantInfo = typeof ParticipantInfoSchema.infer

export const ConversationRecapParticipantsResultSchema = type({
  'error?': StandardErrorSchema,
  items: type(ParticipantInfoSchema)
    .array()
    .describe(
      'An array of participant information objects, each containing details about a participant in the conversation.',
    ),
  status: type("'FAILED' | 'IN_PROGRESS' | 'NOT_FOUND' | 'NOT_SUPPORTED' | 'SUCCEEDED'").describe(
    'The status of fetching participants. Either SUCCEEDED or FAILED.',
  ),
}).configure({ ref: 'ConversationRecapParticipantsResult' })

export type ConversationRecapParticipantsResult =
  typeof ConversationRecapParticipantsResultSchema.infer

export const SpeakerStatementSchema = type({
  'speakerName?': type('string').describe('The speaker attributed to this statement.'),
  'text?': type('string').describe('The time at which this statement occurred.'),
  'timestampSeconds?': type('number').describe(
    'The time in a recorded conversation at which this statement occurred.',
  ),
}).configure({ ref: 'SpeakerStatement' })

export type SpeakerStatement = typeof SpeakerStatementSchema.infer

export const QuestionAndAnswerSchema = type({
  'answer?': SpeakerStatementSchema,
  question: SpeakerStatementSchema,
}).configure({ ref: 'QuestionAndAnswer' })

export type QuestionAndAnswer = typeof QuestionAndAnswerSchema.infer

export const ConversationRecapQuestionsAskedResultSchema = type({
  'error?': StandardErrorSchema,
  questionsAndAnswers: type(QuestionAndAnswerSchema)
    .array()
    .describe('A list of question and answer pairs. '),
  status: type("'FAILED' | 'IN_PROGRESS' | 'NOT_FOUND' | 'NOT_SUPPORTED' | 'SUCCEEDED'").describe(
    'The status of fetching questions and answers. Either FAILED, NOT_FOUND, or SUCCEEDED.',
  ),
}).configure({ ref: 'ConversationRecapQuestionsAskedResult' })

export type ConversationRecapQuestionsAskedResult =
  typeof ConversationRecapQuestionsAskedResultSchema.infer

export const ConversationRecapRecordingUrlResultSchema = type({
  'error?': StandardErrorSchema,
  status: type("'FAILED' | 'IN_PROGRESS' | 'NOT_FOUND' | 'NOT_SUPPORTED' | 'SUCCEEDED'").describe(
    'The status of creating a URL. Either FAILED, NOT_FOUND, or SUCCEEDED.',
  ),
  'value?': type('string').describe('The URL of the recording as a string.'),
}).configure({ ref: 'ConversationRecapRecordingUrlResult' })

export type ConversationRecapRecordingUrlResult =
  typeof ConversationRecapRecordingUrlResultSchema.infer

export const ConversationRecapSummaryResultSchema = type({
  'error?': StandardErrorSchema,
  status: type("'FAILED' | 'IN_PROGRESS' | 'NOT_FOUND' | 'NOT_SUPPORTED' | 'SUCCEEDED'").describe(
    'The current state of summary generation. SUCCEEDED — summary is available. NOT_FOUND — no summary has been generated for this engagement. FAILED — an error occurred while retrieving the summary.',
  ),
  'value?': type('string').describe(
    'The AI-generated summary text for the conversation. Present when status is SUCCEEDED; absent otherwise.',
  ),
}).configure({ ref: 'ConversationRecapSummaryResult' })

export type ConversationRecapSummaryResult = typeof ConversationRecapSummaryResultSchema.infer

export const ConversationRecapResponseSchema = type({
  actionItems: ConversationRecapActionItemsResultSchema,
  callStats: ConversationRecapCallStatsResultSchema,
  notes: ConversationRecapNotesResultSchema,
  participants: ConversationRecapParticipantsResultSchema,
  questionsAsked: ConversationRecapQuestionsAskedResultSchema,
  recordingUrl: ConversationRecapRecordingUrlResultSchema,
  'summary?': ConversationRecapSummaryResultSchema,
}).configure({ ref: 'ConversationRecapResponse' })

export type ConversationRecapResponse = typeof ConversationRecapResponseSchema.infer

export const ErrorSchema = type({
  category: type('string').describe('The error category, represented as a string.'),
  'context?': type({ '[string]': 'string[]' }).describe(
    'An object providing context about the error condition, where each property is an array of strings.',
  ),
  correlationId: type('string.uuid').describe(
    'A unique identifier for the request, used for tracking and support purposes. It is a string in UUID format.',
  ),
  'errors?': type(ErrorDetailSchema)
    .array()
    .describe(
      'An array containing further information about the error, with each item being an ErrorDetail object.',
    ),
  'links?': type({ '[string]': 'string' }).describe(
    'A map of link names to associated URIs containing documentation about the error or recommended remediation steps. Each link is represented as a string.',
  ),
  message: type('string').describe(
    'A human readable message describing the error along with remediation steps where appropriate. It is a string.',
  ),
  'subCategory?': type('string').describe(
    'A specific category providing more detailed information about the error. It is a string.',
  ),
})
  .describe(
    'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
  )
  .configure({ ref: 'Error' })

export type Error = typeof ErrorSchema.infer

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
