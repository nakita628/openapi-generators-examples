import { resolver } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const ActionItemSchema = Schema.Struct({
  assignee: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A string indicating the individual assigned to the action item. This property is optional.',
      jsonSchemaExamples: [null],
    }),
  ),
  assigneeObjectId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The id of the HubSpot user or contact assigned to this action item, if found. This property is optional.',
      jsonSchemaExamples: [null],
    }),
  ),
  id: Schema.String.annotate({
    description: 'The unique identifier for the action item, represented as a string.',
    jsonSchemaExamples: [null],
  }),
  title: Schema.String.annotate({
    description:
      'A string representing the title or main description of the action item. This property is required.',
    jsonSchemaExamples: [null],
  }),
})
  .annotate({ jsonSchemaExamples: [null] })
  .annotate({ identifier: 'ActionItem' })

export type ActionItem = Schema.Schema.Type<typeof ActionItemSchema>

export const ErrorDetailSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The status code associated with the error detail. This helps identify the type of error that occurred.',
      jsonSchemaExamples: [null],
    }),
  ),
  context: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
        jsonSchemaExamples: [null],
      }),
    ).annotate({
      description:
        'An object providing context about the error condition. It contains additional properties that offer more details, such as missing scopes or other relevant information.',
      jsonSchemaExamples: ['{missingScopes=[scope1, scope2]}'],
    }),
  ),
  in: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the field or parameter in which the error was found. It provides context about the location of the error.',
      jsonSchemaExamples: [null],
    }),
  ),
  message: Schema.String.annotate({
    description:
      'A human-readable message describing the error along with remediation steps where appropriate. This is a required field.',
    jsonSchemaExamples: [null],
  }),
  subCategory: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A specific category that contains more specific detail about the error. It offers further classification of the error.',
      jsonSchemaExamples: [null],
    }),
  ),
})
  .annotate({
    description:
      'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
    jsonSchemaExamples: [null],
  })
  .annotate({ identifier: 'ErrorDetail' })

export type ErrorDetail = Schema.Schema.Type<typeof ErrorDetailSchema>

export const StandardErrorSchema = Schema.Struct({
  category: Schema.String.annotate({
    description: 'A string representing the category of the error.',
    jsonSchemaExamples: [null],
  }),
  context: Schema.Record(
    Schema.String,
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      jsonSchemaExamples: [null],
    }),
  ).annotate({
    description:
      'An object containing additional context about the error condition, where each key maps to an array of strings.',
    jsonSchemaExamples: [null],
  }),
  errors: Schema.Array(ErrorDetailSchema).annotate({
    description: 'An array of ErrorDetail objects providing further information about the error.',
    jsonSchemaExamples: [null],
  }),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string that serves as a unique identifier for the error instance.',
      jsonSchemaExamples: [null],
    }),
  ),
  links: Schema.Record(
    Schema.String,
    Schema.String.annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description:
      'An object mapping link names to associated URIs that contain documentation or recommended remediation steps related to the error.',
    jsonSchemaExamples: [null],
  }),
  message: Schema.String.annotate({
    description: 'A string containing a human-readable message describing the error.',
    jsonSchemaExamples: [null],
  }),
  status: Schema.String.annotate({
    description: 'A string representing the status of the error.',
    jsonSchemaExamples: [null],
  }),
  subCategory: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'An object providing more specific details about the error category.',
      jsonSchemaExamples: [null],
    }),
  ),
})
  .annotate({ description: 'Ye olde error', jsonSchemaExamples: [null] })
  .annotate({ identifier: 'StandardError' })

export type StandardError = Schema.Schema.Type<typeof StandardErrorSchema>

export const ConversationRecapActionItemsResultSchema = Schema.Struct({
  error: Schema.optionalKey(StandardErrorSchema),
  items: Schema.Array(ActionItemSchema).annotate({
    description:
      'The list of action items extracted from the conversation. Populated when status is SUCCEEDED; empty otherwise.',
    jsonSchemaExamples: [null],
  }),
  status: Schema.Literals([
    'FAILED',
    'IN_PROGRESS',
    'NOT_FOUND',
    'NOT_SUPPORTED',
    'SUCCEEDED',
  ]).annotate({
    description:
      'The current state of action item generation. SUCCEEDED — action items are available. NOT_FOUND — no action items have been generated for this engagement. IN_PROGRESS — generation is currently underway. FAILED — an error occurred while retrieving action items.',
    jsonSchemaExamples: [null],
  }),
})
  .annotate({ jsonSchemaExamples: [null] })
  .annotate({ identifier: 'ConversationRecapActionItemsResult' })

export type ConversationRecapActionItemsResult = Schema.Schema.Type<
  typeof ConversationRecapActionItemsResultSchema
>

export const ConversationRecapCallStatsResultSchema = Schema.Struct({
  durationMs: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'The length of the recorded conversation in milliseconds.',
        jsonSchemaExamples: [null],
      }),
  ),
  error: Schema.optionalKey(StandardErrorSchema),
  hasTranscript: Schema.Boolean.annotate({
    description: 'Whether a transcript for a conversation is found.',
    jsonSchemaExamples: [null],
  }),
  ownerTalkTimePercentage: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The percentage of talk-time attributed to the owner participant.',
      jsonSchemaExamples: [null],
    }),
  ),
  status: Schema.Literals([
    'FAILED',
    'IN_PROGRESS',
    'NOT_FOUND',
    'NOT_SUPPORTED',
    'SUCCEEDED',
  ]).annotate({
    description: 'The status of fetching call stats. Either SUCCEEDED, NOT_FOUND, or FAILED.',
    jsonSchemaExamples: [null],
  }),
})
  .annotate({ jsonSchemaExamples: [null] })
  .annotate({ identifier: 'ConversationRecapCallStatsResult' })

export type ConversationRecapCallStatsResult = Schema.Schema.Type<
  typeof ConversationRecapCallStatsResultSchema
>

export const ConversationRecapNotesResultSchema = Schema.Struct({
  error: Schema.optionalKey(StandardErrorSchema),
  status: Schema.Literals([
    'FAILED',
    'IN_PROGRESS',
    'NOT_FOUND',
    'NOT_SUPPORTED',
    'SUCCEEDED',
  ]).annotate({
    description: 'The status of fetching the notes. Either SUCCEEDED, NOT_FOUND, or FAILED.',
    jsonSchemaExamples: [null],
  }),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string containing the notes from the conversation recap.',
      jsonSchemaExamples: [null],
    }),
  ),
})
  .annotate({ jsonSchemaExamples: [null] })
  .annotate({ identifier: 'ConversationRecapNotesResult' })

export type ConversationRecapNotesResult = Schema.Schema.Type<
  typeof ConversationRecapNotesResultSchema
>

export const ParticipantInfoSchema = Schema.Struct({
  email: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The email address of the participant. Only present when the participant is a HubSpot Contact.',
      jsonSchemaExamples: [null],
    }),
  ),
  isHost: Schema.Boolean.annotate({
    description: 'Whether this participant was the host of the conversation.',
    jsonSchemaExamples: [null],
  }),
  name: Schema.String.annotate({
    description: 'The name of the participant. ',
    jsonSchemaExamples: [null],
  }),
  phoneNumber: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The phone number of the participant. Only present when the participant is a HubSpot Contact.',
      jsonSchemaExamples: [null],
    }),
  ),
})
  .annotate({ jsonSchemaExamples: [null] })
  .annotate({ identifier: 'ParticipantInfo' })

export type ParticipantInfo = Schema.Schema.Type<typeof ParticipantInfoSchema>

export const ConversationRecapParticipantsResultSchema = Schema.Struct({
  error: Schema.optionalKey(StandardErrorSchema),
  items: Schema.Array(ParticipantInfoSchema).annotate({
    description:
      'An array of participant information objects, each containing details about a participant in the conversation.',
    jsonSchemaExamples: [null],
  }),
  status: Schema.Literals([
    'FAILED',
    'IN_PROGRESS',
    'NOT_FOUND',
    'NOT_SUPPORTED',
    'SUCCEEDED',
  ]).annotate({
    description: 'The status of fetching participants. Either SUCCEEDED or FAILED.',
    jsonSchemaExamples: [null],
  }),
})
  .annotate({ jsonSchemaExamples: [null] })
  .annotate({ identifier: 'ConversationRecapParticipantsResult' })

export type ConversationRecapParticipantsResult = Schema.Schema.Type<
  typeof ConversationRecapParticipantsResultSchema
>

export const SpeakerStatementSchema = Schema.Struct({
  speakerName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The speaker attributed to this statement.',
      jsonSchemaExamples: [null],
    }),
  ),
  text: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The time at which this statement occurred.',
      jsonSchemaExamples: [null],
    }),
  ),
  timestampSeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The time in a recorded conversation at which this statement occurred.',
      jsonSchemaExamples: [null],
    }),
  ),
})
  .annotate({ jsonSchemaExamples: [null] })
  .annotate({ identifier: 'SpeakerStatement' })

export type SpeakerStatement = Schema.Schema.Type<typeof SpeakerStatementSchema>

export const QuestionAndAnswerSchema = Schema.Struct({
  answer: Schema.optionalKey(SpeakerStatementSchema),
  question: SpeakerStatementSchema,
})
  .annotate({ jsonSchemaExamples: [null] })
  .annotate({ identifier: 'QuestionAndAnswer' })

export type QuestionAndAnswer = Schema.Schema.Type<typeof QuestionAndAnswerSchema>

export const ConversationRecapQuestionsAskedResultSchema = Schema.Struct({
  error: Schema.optionalKey(StandardErrorSchema),
  questionsAndAnswers: Schema.Array(QuestionAndAnswerSchema).annotate({
    description: 'A list of question and answer pairs. ',
    jsonSchemaExamples: [null],
  }),
  status: Schema.Literals([
    'FAILED',
    'IN_PROGRESS',
    'NOT_FOUND',
    'NOT_SUPPORTED',
    'SUCCEEDED',
  ]).annotate({
    description:
      'The status of fetching questions and answers. Either FAILED, NOT_FOUND, or SUCCEEDED.',
    jsonSchemaExamples: [null],
  }),
})
  .annotate({ jsonSchemaExamples: [null] })
  .annotate({ identifier: 'ConversationRecapQuestionsAskedResult' })

export type ConversationRecapQuestionsAskedResult = Schema.Schema.Type<
  typeof ConversationRecapQuestionsAskedResultSchema
>

export const ConversationRecapRecordingUrlResultSchema = Schema.Struct({
  error: Schema.optionalKey(StandardErrorSchema),
  status: Schema.Literals([
    'FAILED',
    'IN_PROGRESS',
    'NOT_FOUND',
    'NOT_SUPPORTED',
    'SUCCEEDED',
  ]).annotate({
    description: 'The status of creating a URL. Either FAILED, NOT_FOUND, or SUCCEEDED.',
    jsonSchemaExamples: [null],
  }),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL of the recording as a string.',
      jsonSchemaExamples: [null],
    }),
  ),
})
  .annotate({ jsonSchemaExamples: [null] })
  .annotate({ identifier: 'ConversationRecapRecordingUrlResult' })

export type ConversationRecapRecordingUrlResult = Schema.Schema.Type<
  typeof ConversationRecapRecordingUrlResultSchema
>

export const ConversationRecapSummaryResultSchema = Schema.Struct({
  error: Schema.optionalKey(StandardErrorSchema),
  status: Schema.Literals([
    'FAILED',
    'IN_PROGRESS',
    'NOT_FOUND',
    'NOT_SUPPORTED',
    'SUCCEEDED',
  ]).annotate({
    description:
      'The current state of summary generation. SUCCEEDED — summary is available. NOT_FOUND — no summary has been generated for this engagement. FAILED — an error occurred while retrieving the summary.',
    jsonSchemaExamples: [null],
  }),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The AI-generated summary text for the conversation. Present when status is SUCCEEDED; absent otherwise.',
      jsonSchemaExamples: [null],
    }),
  ),
})
  .annotate({ jsonSchemaExamples: [null] })
  .annotate({ identifier: 'ConversationRecapSummaryResult' })

export type ConversationRecapSummaryResult = Schema.Schema.Type<
  typeof ConversationRecapSummaryResultSchema
>

export const ConversationRecapResponseSchema = Schema.Struct({
  actionItems: ConversationRecapActionItemsResultSchema,
  callStats: ConversationRecapCallStatsResultSchema,
  notes: ConversationRecapNotesResultSchema,
  participants: ConversationRecapParticipantsResultSchema,
  questionsAsked: ConversationRecapQuestionsAskedResultSchema,
  recordingUrl: ConversationRecapRecordingUrlResultSchema,
  summary: Schema.optionalKey(ConversationRecapSummaryResultSchema),
})
  .annotate({ jsonSchemaExamples: [null] })
  .annotate({ identifier: 'ConversationRecapResponse' })

export type ConversationRecapResponse = Schema.Schema.Type<typeof ConversationRecapResponseSchema>

export const ErrorSchema = Schema.Struct({
  category: Schema.String.annotate({
    description: 'The error category, represented as a string.',
    jsonSchemaExamples: [null],
  }),
  context: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
        jsonSchemaExamples: [null],
      }),
    ).annotate({
      description:
        'An object providing context about the error condition, where each property is an array of strings.',
      jsonSchemaExamples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
    }),
  ),
  correlationId: Schema.String.check(Schema.isUUID()).annotate({
    description:
      'A unique identifier for the request, used for tracking and support purposes. It is a string in UUID format.',
    jsonSchemaExamples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'],
  }),
  errors: Schema.optionalKey(
    Schema.Array(ErrorDetailSchema).annotate({
      description:
        'An array containing further information about the error, with each item being an ErrorDetail object.',
      jsonSchemaExamples: [null],
    }),
  ),
  links: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description:
        'A map of link names to associated URIs containing documentation about the error or recommended remediation steps. Each link is represented as a string.',
      jsonSchemaExamples: [null],
    }),
  ),
  message: Schema.String.annotate({
    description:
      'A human readable message describing the error along with remediation steps where appropriate. It is a string.',
    jsonSchemaExamples: ['An error occurred'],
  }),
  subCategory: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A specific category providing more detailed information about the error. It is a string.',
      jsonSchemaExamples: [null],
    }),
  ),
})
  .annotate({
    description:
      'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
    jsonSchemaExamples: [
      {
        message: 'Invalid input (details will vary based on the error)',
        correlationId: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
        category: 'VALIDATION_ERROR',
        links: { 'knowledge-base': 'https://www.hubspot.com/products/service/knowledge-base' },
      },
    ],
  })
  .annotate({ identifier: 'Error' })

export type Error = Schema.Schema.Type<typeof ErrorSchema>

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
  content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)), example: null } },
}
