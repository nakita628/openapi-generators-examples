import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const ActionItemSchema = z
  .object({
    assignee: z
      .string()
      .meta({
        description:
          'A string indicating the individual assigned to the action item. This property is optional.',
        examples: [null],
      })
      .exactOptional(),
    assigneeObjectId: z
      .string()
      .meta({
        description:
          'The id of the HubSpot user or contact assigned to this action item, if found. This property is optional.',
        examples: [null],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description: 'The unique identifier for the action item, represented as a string.',
        examples: [null],
      }),
    title: z
      .string()
      .meta({
        description:
          'A string representing the title or main description of the action item. This property is required.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })
  .meta({ ref: 'ActionItem' })

export type ActionItem = z.infer<typeof ActionItemSchema>

export const ErrorDetailSchema = z
  .object({
    code: z
      .string()
      .meta({
        description:
          'The status code associated with the error detail. This helps identify the type of error that occurred.',
        examples: [null],
      })
      .exactOptional(),
    context: z
      .record(z.string(), z.array(z.string().meta({ examples: [null] })).meta({ examples: [null] }))
      .meta({
        description:
          'An object providing context about the error condition. It contains additional properties that offer more details, such as missing scopes or other relevant information.',
        examples: ['{missingScopes=[scope1, scope2]}'],
      })
      .exactOptional(),
    in: z
      .string()
      .meta({
        description:
          'The name of the field or parameter in which the error was found. It provides context about the location of the error.',
        examples: [null],
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A human-readable message describing the error along with remediation steps where appropriate. This is a required field.',
        examples: [null],
      }),
    subCategory: z
      .string()
      .meta({
        description:
          'A specific category that contains more specific detail about the error. It offers further classification of the error.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
    examples: [null],
  })
  .meta({ ref: 'ErrorDetail' })

export type ErrorDetail = z.infer<typeof ErrorDetailSchema>

export const StandardErrorSchema = z
  .object({
    category: z
      .string()
      .meta({ description: 'A string representing the category of the error.', examples: [null] }),
    context: z
      .record(z.string(), z.array(z.string().meta({ examples: [null] })).meta({ examples: [null] }))
      .meta({
        description:
          'An object containing additional context about the error condition, where each key maps to an array of strings.',
        examples: [null],
      }),
    errors: z
      .array(ErrorDetailSchema)
      .meta({
        description:
          'An array of ErrorDetail objects providing further information about the error.',
        examples: [null],
      }),
    id: z
      .string()
      .meta({
        description: 'A string that serves as a unique identifier for the error instance.',
        examples: [null],
      })
      .exactOptional(),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An object mapping link names to associated URIs that contain documentation or recommended remediation steps related to the error.',
        examples: [null],
      }),
    message: z
      .string()
      .meta({
        description: 'A string containing a human-readable message describing the error.',
        examples: [null],
      }),
    status: z
      .string()
      .meta({ description: 'A string representing the status of the error.', examples: [null] }),
    subCategory: z
      .object({})
      .meta({
        description: 'An object providing more specific details about the error category.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ description: 'Ye olde error', examples: [null] })
  .meta({ ref: 'StandardError' })

export type StandardError = z.infer<typeof StandardErrorSchema>

export const ConversationRecapActionItemsResultSchema = z
  .object({
    error: StandardErrorSchema.exactOptional(),
    items: z
      .array(ActionItemSchema)
      .meta({
        description:
          'The list of action items extracted from the conversation. Populated when status is SUCCEEDED; empty otherwise.',
        examples: [null],
      }),
    status: z
      .enum(['FAILED', 'IN_PROGRESS', 'NOT_FOUND', 'NOT_SUPPORTED', 'SUCCEEDED'])
      .meta({
        description:
          'The current state of action item generation. SUCCEEDED — action items are available. NOT_FOUND — no action items have been generated for this engagement. IN_PROGRESS — generation is currently underway. FAILED — an error occurred while retrieving action items.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })
  .meta({ ref: 'ConversationRecapActionItemsResult' })

export type ConversationRecapActionItemsResult = z.infer<
  typeof ConversationRecapActionItemsResultSchema
>

export const ConversationRecapCallStatsResultSchema = z
  .object({
    durationMs: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The length of the recorded conversation in milliseconds.',
        examples: [null],
      })
      .exactOptional(),
    error: StandardErrorSchema.exactOptional(),
    hasTranscript: z
      .boolean()
      .meta({ description: 'Whether a transcript for a conversation is found.', examples: [null] }),
    ownerTalkTimePercentage: z
      .string()
      .meta({
        description: 'The percentage of talk-time attributed to the owner participant.',
        examples: [null],
      })
      .exactOptional(),
    status: z
      .enum(['FAILED', 'IN_PROGRESS', 'NOT_FOUND', 'NOT_SUPPORTED', 'SUCCEEDED'])
      .meta({
        description: 'The status of fetching call stats. Either SUCCEEDED, NOT_FOUND, or FAILED.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })
  .meta({ ref: 'ConversationRecapCallStatsResult' })

export type ConversationRecapCallStatsResult = z.infer<
  typeof ConversationRecapCallStatsResultSchema
>

export const ConversationRecapNotesResultSchema = z
  .object({
    error: StandardErrorSchema.exactOptional(),
    status: z
      .enum(['FAILED', 'IN_PROGRESS', 'NOT_FOUND', 'NOT_SUPPORTED', 'SUCCEEDED'])
      .meta({
        description: 'The status of fetching the notes. Either SUCCEEDED, NOT_FOUND, or FAILED.',
        examples: [null],
      }),
    value: z
      .string()
      .meta({
        description: 'A string containing the notes from the conversation recap.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })
  .meta({ ref: 'ConversationRecapNotesResult' })

export type ConversationRecapNotesResult = z.infer<typeof ConversationRecapNotesResultSchema>

export const ParticipantInfoSchema = z
  .object({
    email: z
      .string()
      .meta({
        description:
          'The email address of the participant. Only present when the participant is a HubSpot Contact.',
        examples: [null],
      })
      .exactOptional(),
    isHost: z
      .boolean()
      .meta({
        description: 'Whether this participant was the host of the conversation.',
        examples: [null],
      }),
    name: z.string().meta({ description: 'The name of the participant. ', examples: [null] }),
    phoneNumber: z
      .string()
      .meta({
        description:
          'The phone number of the participant. Only present when the participant is a HubSpot Contact.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })
  .meta({ ref: 'ParticipantInfo' })

export type ParticipantInfo = z.infer<typeof ParticipantInfoSchema>

export const ConversationRecapParticipantsResultSchema = z
  .object({
    error: StandardErrorSchema.exactOptional(),
    items: z
      .array(ParticipantInfoSchema)
      .meta({
        description:
          'An array of participant information objects, each containing details about a participant in the conversation.',
        examples: [null],
      }),
    status: z
      .enum(['FAILED', 'IN_PROGRESS', 'NOT_FOUND', 'NOT_SUPPORTED', 'SUCCEEDED'])
      .meta({
        description: 'The status of fetching participants. Either SUCCEEDED or FAILED.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })
  .meta({ ref: 'ConversationRecapParticipantsResult' })

export type ConversationRecapParticipantsResult = z.infer<
  typeof ConversationRecapParticipantsResultSchema
>

export const SpeakerStatementSchema = z
  .object({
    speakerName: z
      .string()
      .meta({ description: 'The speaker attributed to this statement.', examples: [null] })
      .exactOptional(),
    text: z
      .string()
      .meta({ description: 'The time at which this statement occurred.', examples: [null] })
      .exactOptional(),
    timestampSeconds: z
      .number()
      .meta({
        description: 'The time in a recorded conversation at which this statement occurred.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })
  .meta({ ref: 'SpeakerStatement' })

export type SpeakerStatement = z.infer<typeof SpeakerStatementSchema>

export const QuestionAndAnswerSchema = z
  .object({ answer: SpeakerStatementSchema.exactOptional(), question: SpeakerStatementSchema })
  .meta({ examples: [null] })
  .meta({ ref: 'QuestionAndAnswer' })

export type QuestionAndAnswer = z.infer<typeof QuestionAndAnswerSchema>

export const ConversationRecapQuestionsAskedResultSchema = z
  .object({
    error: StandardErrorSchema.exactOptional(),
    questionsAndAnswers: z
      .array(QuestionAndAnswerSchema)
      .meta({ description: 'A list of question and answer pairs. ', examples: [null] }),
    status: z
      .enum(['FAILED', 'IN_PROGRESS', 'NOT_FOUND', 'NOT_SUPPORTED', 'SUCCEEDED'])
      .meta({
        description:
          'The status of fetching questions and answers. Either FAILED, NOT_FOUND, or SUCCEEDED.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })
  .meta({ ref: 'ConversationRecapQuestionsAskedResult' })

export type ConversationRecapQuestionsAskedResult = z.infer<
  typeof ConversationRecapQuestionsAskedResultSchema
>

export const ConversationRecapRecordingUrlResultSchema = z
  .object({
    error: StandardErrorSchema.exactOptional(),
    status: z
      .enum(['FAILED', 'IN_PROGRESS', 'NOT_FOUND', 'NOT_SUPPORTED', 'SUCCEEDED'])
      .meta({
        description: 'The status of creating a URL. Either FAILED, NOT_FOUND, or SUCCEEDED.',
        examples: [null],
      }),
    value: z
      .string()
      .meta({ description: 'The URL of the recording as a string.', examples: [null] })
      .exactOptional(),
  })
  .meta({ examples: [null] })
  .meta({ ref: 'ConversationRecapRecordingUrlResult' })

export type ConversationRecapRecordingUrlResult = z.infer<
  typeof ConversationRecapRecordingUrlResultSchema
>

export const ConversationRecapSummaryResultSchema = z
  .object({
    error: StandardErrorSchema.exactOptional(),
    status: z
      .enum(['FAILED', 'IN_PROGRESS', 'NOT_FOUND', 'NOT_SUPPORTED', 'SUCCEEDED'])
      .meta({
        description:
          'The current state of summary generation. SUCCEEDED — summary is available. NOT_FOUND — no summary has been generated for this engagement. FAILED — an error occurred while retrieving the summary.',
        examples: [null],
      }),
    value: z
      .string()
      .meta({
        description:
          'The AI-generated summary text for the conversation. Present when status is SUCCEEDED; absent otherwise.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })
  .meta({ ref: 'ConversationRecapSummaryResult' })

export type ConversationRecapSummaryResult = z.infer<typeof ConversationRecapSummaryResultSchema>

export const ConversationRecapResponseSchema = z
  .object({
    actionItems: ConversationRecapActionItemsResultSchema,
    callStats: ConversationRecapCallStatsResultSchema,
    notes: ConversationRecapNotesResultSchema,
    participants: ConversationRecapParticipantsResultSchema,
    questionsAsked: ConversationRecapQuestionsAskedResultSchema,
    recordingUrl: ConversationRecapRecordingUrlResultSchema,
    summary: ConversationRecapSummaryResultSchema.exactOptional(),
  })
  .meta({ examples: [null] })
  .meta({ ref: 'ConversationRecapResponse' })

export type ConversationRecapResponse = z.infer<typeof ConversationRecapResponseSchema>

export const ErrorSchema = z
  .object({
    category: z
      .string()
      .meta({ description: 'The error category, represented as a string.', examples: [null] }),
    context: z
      .record(z.string(), z.array(z.string().meta({ examples: [null] })).meta({ examples: [null] }))
      .meta({
        description:
          'An object providing context about the error condition, where each property is an array of strings.',
        examples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
      })
      .exactOptional(),
    correlationId: z
      .uuid()
      .meta({
        description:
          'A unique identifier for the request, used for tracking and support purposes. It is a string in UUID format.',
        examples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'],
      }),
    errors: z
      .array(ErrorDetailSchema)
      .meta({
        description:
          'An array containing further information about the error, with each item being an ErrorDetail object.',
        examples: [null],
      })
      .exactOptional(),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps. Each link is represented as a string.',
        examples: [null],
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A human readable message describing the error along with remediation steps where appropriate. It is a string.',
        examples: ['An error occurred'],
      }),
    subCategory: z
      .string()
      .meta({
        description:
          'A specific category providing more detailed information about the error. It is a string.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'Error' })

export type Error = z.infer<typeof ErrorSchema>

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
