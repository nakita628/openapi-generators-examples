import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const BotNameSchema = z.string()

export type BotName = z.infer<typeof BotNameSchema>

export const BotAliasSchema = z.string()

export type BotAlias = z.infer<typeof BotAliasSchema>

export const UserIdSchema = z
  .string()
  .regex(/[0-9a-zA-Z._:-]+/)
  .min(2)
  .max(100)

export type UserId = z.infer<typeof UserIdSchema>

export const StringSchema = z.string()

export type String = z.infer<typeof StringSchema>

export const DeleteSessionResponseSchema = z.object({
  botName: z
    .intersection(
      BotNameSchema,
      z.any().meta({ description: 'The name of the bot associated with the session data.' }),
    )
    .exactOptional(),
  botAlias: z
    .intersection(
      BotAliasSchema,
      z
        .any()
        .meta({ description: 'The alias in use for the bot associated with the session data.' }),
    )
    .exactOptional(),
  userId: z
    .intersection(
      UserIdSchema,
      z.any().meta({ description: 'The ID of the client application user.' }),
    )
    .exactOptional(),
  sessionId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The unique identifier for the session.' }),
    )
    .exactOptional(),
})

export type DeleteSessionResponse = z.infer<typeof DeleteSessionResponseSchema>

export const NotFoundExceptionSchema = z.any()

export type NotFoundException = z.infer<typeof NotFoundExceptionSchema>

export const BadRequestExceptionSchema = z.any()

export type BadRequestException = z.infer<typeof BadRequestExceptionSchema>

export const LimitExceededExceptionSchema = z.any()

export type LimitExceededException = z.infer<typeof LimitExceededExceptionSchema>

export const InternalFailureExceptionSchema = z.any()

export type InternalFailureException = z.infer<typeof InternalFailureExceptionSchema>

export const ConflictExceptionSchema = z.any()

export type ConflictException = z.infer<typeof ConflictExceptionSchema>

export const IntentNameSchema = z.string()

export type IntentName = z.infer<typeof IntentNameSchema>

export const IntentSummaryCheckpointLabelSchema = z
  .string()
  .regex(/[a-zA-Z0-9-]+/)
  .min(1)
  .max(255)

export type IntentSummaryCheckpointLabel = z.infer<typeof IntentSummaryCheckpointLabelSchema>

export const StringMapSchema = z.record(z.string(), StringSchema)

export type StringMap = z.infer<typeof StringMapSchema>

export const ConfirmationStatusSchema = z.enum(['None', 'Confirmed', 'Denied'])

export type ConfirmationStatus = z.infer<typeof ConfirmationStatusSchema>

export const DialogActionTypeSchema = z.enum([
  'ElicitIntent',
  'ConfirmIntent',
  'ElicitSlot',
  'Close',
  'Delegate',
])

export type DialogActionType = z.infer<typeof DialogActionTypeSchema>

export const FulfillmentStateSchema = z.enum(['Fulfilled', 'Failed', 'ReadyForFulfillment'])

export type FulfillmentState = z.infer<typeof FulfillmentStateSchema>

export const IntentSummarySchema = z
  .object({
    intentName: z
      .intersection(IntentNameSchema, z.any().meta({ description: 'The name of the intent.' }))
      .exactOptional(),
    checkpointLabel: z
      .intersection(
        IntentSummaryCheckpointLabelSchema,
        z
          .any()
          .meta({
            description:
              '<p>A user-defined label that identifies a particular intent. You can use this label to return to a previous intent. </p> <p>Use the <code>checkpointLabelFilter</code> parameter of the <code>GetSessionRequest</code> operation to filter the intents returned by the operation to those with only the specified label.</p>',
          }),
      )
      .exactOptional(),
    slots: z
      .intersection(
        StringMapSchema,
        z
          .any()
          .meta({ description: 'Map of the slots that have been gathered and their values. ' }),
      )
      .exactOptional(),
    confirmationStatus: z
      .intersection(
        ConfirmationStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status of the intent after the user responds to the confirmation prompt. If the user confirms the intent, Amazon Lex sets this field to <code>Confirmed</code>. If the user denies the intent, Amazon Lex sets this value to <code>Denied</code>. The possible values are:</p> <ul> <li> <p> <code>Confirmed</code> - The user has responded "Yes" to the confirmation prompt, confirming that the intent is complete and that it is ready to be fulfilled.</p> </li> <li> <p> <code>Denied</code> - The user has responded "No" to the confirmation prompt.</p> </li> <li> <p> <code>None</code> - The user has never been prompted for confirmation; or, the user was prompted but did not confirm or deny the prompt.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    dialogActionType: z.intersection(
      DialogActionTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The next action that the bot should take in its interaction with the user. The possible values are:</p> <ul> <li> <p> <code>ConfirmIntent</code> - The next action is asking the user if the intent is complete and ready to be fulfilled. This is a yes/no question such as "Place the order?"</p> </li> <li> <p> <code>Close</code> - Indicates that the there will not be a response from the user. For example, the statement "Your order has been placed" does not require a response.</p> </li> <li> <p> <code>ElicitIntent</code> - The next action is to determine the intent that the user wants to fulfill.</p> </li> <li> <p> <code>ElicitSlot</code> - The next action is to elicit a slot value from the user.</p> </li> </ul>',
        }),
    ),
    fulfillmentState: z
      .intersection(
        FulfillmentStateSchema,
        z
          .any()
          .meta({
            description:
              '<p>The fulfillment state of the intent. The possible values are:</p> <ul> <li> <p> <code>Failed</code> - The Lambda function associated with the intent failed to fulfill the intent.</p> </li> <li> <p> <code>Fulfilled</code> - The intent has fulfilled by the Lambda function associated with the intent. </p> </li> <li> <p> <code>ReadyForFulfillment</code> - All of the information necessary for the intent is present and the intent ready to be fulfilled by the client application.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    slotToElicit: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The next slot to elicit from the user. If there is not slot to elicit, the field is blank.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information about the state of an intent. You can use this information to get the current state of an intent so that you can process the intent, or so that you can return the intent to its previous state.',
  })

export type IntentSummary = z.infer<typeof IntentSummarySchema>

export const IntentSummaryListSchema = z.array(IntentSummarySchema).min(0).max(3)

export type IntentSummaryList = z.infer<typeof IntentSummaryListSchema>

export const TextSchema = z.string().min(1).max(1024)

export type Text = z.infer<typeof TextSchema>

export const MessageFormatTypeSchema = z.enum(['PlainText', 'CustomPayload', 'SSML', 'Composite'])

export type MessageFormatType = z.infer<typeof MessageFormatTypeSchema>

export const DialogActionSchema = z
  .object({
    type: z.intersection(
      DialogActionTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The next action that the bot should take in its interaction with the user. The possible values are:</p> <ul> <li> <p> <code>ConfirmIntent</code> - The next action is asking the user if the intent is complete and ready to be fulfilled. This is a yes/no question such as "Place the order?"</p> </li> <li> <p> <code>Close</code> - Indicates that the there will not be a response from the user. For example, the statement "Your order has been placed" does not require a response.</p> </li> <li> <p> <code>Delegate</code> - The next action is determined by Amazon Lex.</p> </li> <li> <p> <code>ElicitIntent</code> - The next action is to determine the intent that the user wants to fulfill.</p> </li> <li> <p> <code>ElicitSlot</code> - The next action is to elicit a slot value from the user.</p> </li> </ul>',
        }),
    ),
    intentName: z
      .intersection(IntentNameSchema, z.any().meta({ description: 'The name of the intent.' }))
      .exactOptional(),
    slots: z
      .intersection(
        StringMapSchema,
        z
          .any()
          .meta({ description: 'Map of the slots that have been gathered and their values. ' }),
      )
      .exactOptional(),
    slotToElicit: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The name of the slot that should be elicited from the user.' }),
      )
      .exactOptional(),
    fulfillmentState: z
      .intersection(
        FulfillmentStateSchema,
        z
          .any()
          .meta({
            description:
              '<p>The fulfillment state of the intent. The possible values are:</p> <ul> <li> <p> <code>Failed</code> - The Lambda function associated with the intent failed to fulfill the intent.</p> </li> <li> <p> <code>Fulfilled</code> - The intent has fulfilled by the Lambda function associated with the intent. </p> </li> <li> <p> <code>ReadyForFulfillment</code> - All of the information necessary for the intent is present and the intent ready to be fulfilled by the client application.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    message: z
      .intersection(
        TextSchema,
        z
          .any()
          .meta({
            description:
              "The message that should be shown to the user. If you don't specify a message, Amazon Lex will use the message configured for the intent.",
          }),
      )
      .exactOptional(),
    messageFormat: z
      .intersection(
        MessageFormatTypeSchema,
        z
          .any()
          .meta({
            description:
              '<ul> <li> <p> <code>PlainText</code> - The message contains plain UTF-8 text.</p> </li> <li> <p> <code>CustomPayload</code> - The message is a custom format for the client.</p> </li> <li> <p> <code>SSML</code> - The message contains text formatted for voice output.</p> </li> <li> <p> <code>Composite</code> - The message contains an escaped JSON object containing one or more messages. For more information, see <a href="https://docs.aws.amazon.com/lex/latest/dg/howitworks-manage-prompts.html">Message Groups</a>. </p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes the next action that the bot should take in its interaction with the user and provides information about the context in which the action takes place. Use the <code>DialogAction</code> data type to set the interaction to a specific state, or to return the interaction to a previous state.',
  })

export type DialogAction = z.infer<typeof DialogActionSchema>

export const ActiveContextNameSchema = z
  .string()
  .regex(/^([A-Za-z]_?)+$/)
  .min(1)
  .max(100)

export type ActiveContextName = z.infer<typeof ActiveContextNameSchema>

export const ActiveContextTimeToLiveInSecondsSchema = z.int().min(5).max(86400)

export type ActiveContextTimeToLiveInSeconds = z.infer<
  typeof ActiveContextTimeToLiveInSecondsSchema
>

export const ActiveContextTurnsToLiveSchema = z.int().min(1).max(20)

export type ActiveContextTurnsToLive = z.infer<typeof ActiveContextTurnsToLiveSchema>

export const ActiveContextTimeToLiveSchema = z
  .object({
    timeToLiveInSeconds: z
      .intersection(
        ActiveContextTimeToLiveInSecondsSchema,
        z
          .any()
          .meta({
            description:
              'The number of seconds that the context should be active after it is first sent in a <code>PostContent</code> or <code>PostText</code> response. You can set the value between 5 and 86,400 seconds (24 hours).',
          }),
      )
      .exactOptional(),
    turnsToLive: z
      .intersection(
        ActiveContextTurnsToLiveSchema,
        z
          .any()
          .meta({
            description:
              'The number of conversation turns that the context should be active. A conversation turn is one <code>PostContent</code> or <code>PostText</code> request and the corresponding response from Amazon Lex.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The length of time or number of turns that a context remains active.' })

export type ActiveContextTimeToLive = z.infer<typeof ActiveContextTimeToLiveSchema>

export const ActiveContextParametersMapSchema = z.record(z.string(), TextSchema)

export type ActiveContextParametersMap = z.infer<typeof ActiveContextParametersMapSchema>

export const ActiveContextSchema = z
  .object({
    name: z.intersection(
      ActiveContextNameSchema,
      z.any().meta({ description: 'The name of the context.' }),
    ),
    timeToLive: z.intersection(
      ActiveContextTimeToLiveSchema,
      z
        .any()
        .meta({
          description: 'The length of time or number of turns that a context remains active.',
        }),
    ),
    parameters: z.intersection(
      ActiveContextParametersMapSchema,
      z
        .any()
        .meta({
          description:
            'State variables for the current context. You can use these values as default values for slots in subsequent events.',
        }),
    ),
  })
  .meta({
    description:
      'A context is a variable that contains information about the current state of the conversation between a user and Amazon Lex. Context can be set automatically by Amazon Lex when an intent is fulfilled, or it can be set at runtime using the <code>PutContent</code>, <code>PutText</code>, or <code>PutSession</code> operation.',
  })

export type ActiveContext = z.infer<typeof ActiveContextSchema>

export const ActiveContextsListSchema = z.array(ActiveContextSchema).min(0).max(20)

export type ActiveContextsList = z.infer<typeof ActiveContextsListSchema>

export const GetSessionResponseSchema = z.object({
  recentIntentSummaryView: z
    .intersection(
      IntentSummaryListSchema,
      z
        .any()
        .meta({
          description:
            '<p>An array of information about the intents used in the session. The array can contain a maximum of three summaries. If more than three intents are used in the session, the <code>recentIntentSummaryView</code> operation contains information about the last three intents used.</p> <p>If you set the <code>checkpointLabelFilter</code> parameter in the request, the array contains only the intents with the specified label.</p>',
        }),
    )
    .exactOptional(),
  sessionAttributes: z
    .intersection(
      StringMapSchema,
      z
        .any()
        .meta({
          description:
            'Map of key/value pairs representing the session-specific context information. It contains application information passed between Amazon Lex and a client application.',
        }),
    )
    .exactOptional(),
  sessionId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'A unique identifier for the session.' }),
    )
    .exactOptional(),
  dialogAction: z
    .intersection(
      DialogActionSchema,
      z.any().meta({ description: 'Describes the current state of the bot.' }),
    )
    .exactOptional(),
  activeContexts: z
    .intersection(
      ActiveContextsListSchema,
      z
        .any()
        .meta({
          description:
            '<p>A list of active contexts for the session. A context can be set when an intent is fulfilled or by calling the <code>PostContent</code>, <code>PostText</code>, or <code>PutSession</code> operation.</p> <p>You can use a context to control the intents that can follow up an intent, or to modify the operation of your application.</p>',
        }),
    )
    .exactOptional(),
})

export type GetSessionResponse = z.infer<typeof GetSessionResponseSchema>

export const BlobStreamSchema = z.string()

export type BlobStream = z.infer<typeof BlobStreamSchema>

export const PostContentResponseSchema = z.object({
  audioStream: z
    .intersection(
      BlobStreamSchema,
      z
        .any()
        .meta({
          description:
            'The prompt (or statement) to convey to the user. This is based on the bot configuration and context. For example, if Amazon Lex did not understand the user intent, it sends the <code>clarificationPrompt</code> configured for the bot. If the intent requires confirmation before taking the fulfillment action, it sends the <code>confirmationPrompt</code>. Another example: Suppose that the Lambda function successfully fulfilled the intent, and sent a message to convey to the user. Then Amazon Lex sends that message in the response. ',
        }),
    )
    .exactOptional(),
})

export type PostContentResponse = z.infer<typeof PostContentResponseSchema>

export const UnsupportedMediaTypeExceptionSchema = z.any()

export type UnsupportedMediaTypeException = z.infer<typeof UnsupportedMediaTypeExceptionSchema>

export const NotAcceptableExceptionSchema = z.any()

export type NotAcceptableException = z.infer<typeof NotAcceptableExceptionSchema>

export const RequestTimeoutExceptionSchema = z.any()

export type RequestTimeoutException = z.infer<typeof RequestTimeoutExceptionSchema>

export const DependencyFailedExceptionSchema = z.any()

export type DependencyFailedException = z.infer<typeof DependencyFailedExceptionSchema>

export const BadGatewayExceptionSchema = z.any()

export type BadGatewayException = z.infer<typeof BadGatewayExceptionSchema>

export const LoopDetectedExceptionSchema = z.any()

export type LoopDetectedException = z.infer<typeof LoopDetectedExceptionSchema>

export const DoubleSchema = z.number()

export type Double = z.infer<typeof DoubleSchema>

export const IntentConfidenceSchema = z
  .object({
    score: z
      .intersection(
        DoubleSchema,
        z
          .any()
          .meta({
            description:
              "A score that indicates how confident Amazon Lex is that an intent satisfies the user's intent. Ranges between 0.00 and 1.00. Higher scores indicate higher confidence.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "Provides a score that indicates the confidence that Amazon Lex has that an intent is the one that satisfies the user's intent.",
  })

export type IntentConfidence = z.infer<typeof IntentConfidenceSchema>

export const PredictedIntentSchema = z
  .object({
    intentName: z
      .intersection(
        IntentNameSchema,
        z
          .any()
          .meta({
            description:
              "The name of the intent that Amazon Lex suggests satisfies the user's intent.",
          }),
      )
      .exactOptional(),
    nluIntentConfidence: z
      .intersection(
        IntentConfidenceSchema,
        z
          .any()
          .meta({
            description:
              "Indicates how confident Amazon Lex is that an intent satisfies the user's intent.",
          }),
      )
      .exactOptional(),
    slots: z
      .intersection(
        StringMapSchema,
        z
          .any()
          .meta({ description: 'The slot and slot values associated with the predicted intent.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "An intent that Amazon Lex suggests satisfies the user's intent. Includes the name of the intent, the confidence that Amazon Lex has that the user's intent is satisfied, and the slots defined for the intent.",
  })

export type PredictedIntent = z.infer<typeof PredictedIntentSchema>

export const IntentListSchema = z.array(PredictedIntentSchema).max(4)

export type IntentList = z.infer<typeof IntentListSchema>

export const SentimentLabelSchema = z.string()

export type SentimentLabel = z.infer<typeof SentimentLabelSchema>

export const SentimentScoreSchema = z.string()

export type SentimentScore = z.infer<typeof SentimentScoreSchema>

export const SentimentResponseSchema = z
  .object({
    sentimentLabel: z
      .intersection(
        SentimentLabelSchema,
        z
          .any()
          .meta({
            description:
              'The inferred sentiment that Amazon Comprehend has the highest confidence in.',
          }),
      )
      .exactOptional(),
    sentimentScore: z
      .intersection(
        SentimentScoreSchema,
        z.any().meta({ description: 'The likelihood that the sentiment was correctly inferred.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The sentiment expressed in an utterance.</p> <p>When the bot is configured to send utterances to Amazon Comprehend for sentiment analysis, this field structure contains the result of the analysis.</p>',
  })

export type SentimentResponse = z.infer<typeof SentimentResponseSchema>

export const DialogStateSchema = z.enum([
  'ElicitIntent',
  'ConfirmIntent',
  'ElicitSlot',
  'Fulfilled',
  'ReadyForFulfillment',
  'Failed',
])

export type DialogState = z.infer<typeof DialogStateSchema>

export const ContentTypeSchema = z.literal('application/vnd.amazonaws.card.generic')

export type ContentType = z.infer<typeof ContentTypeSchema>

export const StringWithLengthSchema = z.string().min(1).max(80)

export type StringWithLength = z.infer<typeof StringWithLengthSchema>

export const StringUrlWithLengthSchema = z.string().min(1).max(2048)

export type StringUrlWithLength = z.infer<typeof StringUrlWithLengthSchema>

export const ButtonTextStringWithLengthSchema = z.string().min(1).max(15)

export type ButtonTextStringWithLength = z.infer<typeof ButtonTextStringWithLengthSchema>

export const ButtonValueStringWithLengthSchema = z.string().min(1).max(1000)

export type ButtonValueStringWithLength = z.infer<typeof ButtonValueStringWithLengthSchema>

export const ButtonSchema = z
  .object({
    text: z.intersection(
      ButtonTextStringWithLengthSchema,
      z.any().meta({ description: 'Text that is visible to the user on the button.' }),
    ),
    value: z.intersection(
      ButtonValueStringWithLengthSchema,
      z
        .any()
        .meta({
          description:
            'The value sent to Amazon Lex when a user chooses the button. For example, consider button text "NYC." When the user chooses the button, the value sent can be "New York City."',
        }),
    ),
  })
  .meta({
    description: 'Represents an option to be shown on the client platform (Facebook, Slack, etc.)',
  })

export type Button = z.infer<typeof ButtonSchema>

export const ListOfButtonsSchema = z.array(ButtonSchema).min(0).max(5)

export type ListOfButtons = z.infer<typeof ListOfButtonsSchema>

export const GenericAttachmentSchema = z
  .object({
    title: z
      .intersection(
        StringWithLengthSchema,
        z.any().meta({ description: 'The title of the option.' }),
      )
      .exactOptional(),
    subTitle: z
      .intersection(
        StringWithLengthSchema,
        z.any().meta({ description: 'The subtitle shown below the title.' }),
      )
      .exactOptional(),
    attachmentLinkUrl: z
      .intersection(
        StringUrlWithLengthSchema,
        z.any().meta({ description: 'The URL of an attachment to the response card.' }),
      )
      .exactOptional(),
    imageUrl: z
      .intersection(
        StringUrlWithLengthSchema,
        z.any().meta({ description: 'The URL of an image that is displayed to the user.' }),
      )
      .exactOptional(),
    buttons: z
      .intersection(
        ListOfButtonsSchema,
        z.any().meta({ description: 'The list of options to show to the user.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents an option rendered to the user when a prompt is shown. It could be an image, a button, a link, or text. ',
  })

export type GenericAttachment = z.infer<typeof GenericAttachmentSchema>

export const GenericAttachmentListSchema = z.array(GenericAttachmentSchema).min(0).max(10)

export type GenericAttachmentList = z.infer<typeof GenericAttachmentListSchema>

export const ResponseCardSchema = z
  .object({
    version: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The version of the response card format.' }),
      )
      .exactOptional(),
    contentType: z
      .intersection(
        ContentTypeSchema,
        z.any().meta({ description: 'The content type of the response.' }),
      )
      .exactOptional(),
    genericAttachments: z
      .intersection(
        GenericAttachmentListSchema,
        z.any().meta({ description: 'An array of attachment objects representing options.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'If you configure a response card when creating your bots, Amazon Lex substitutes the session attributes and slot values that are available, and then returns it. The response card can also come from a Lambda function ( <code>dialogCodeHook</code> and <code>fulfillmentActivity</code> on an intent).',
  })

export type ResponseCard = z.infer<typeof ResponseCardSchema>

export const BotVersionSchema = z
  .string()
  .regex(/[0-9]+|\$LATEST/)
  .min(1)
  .max(64)

export type BotVersion = z.infer<typeof BotVersionSchema>

export const PostTextResponseSchema = z.object({
  intentName: z
    .intersection(
      IntentNameSchema,
      z.any().meta({ description: 'The current user intent that Amazon Lex is aware of.' }),
    )
    .exactOptional(),
  nluIntentConfidence: z
    .intersection(
      IntentConfidenceSchema,
      z
        .any()
        .meta({
          description:
            '<p>Provides a score that indicates how confident Amazon Lex is that the returned intent is the one that matches the user\'s intent. The score is between 0.0 and 1.0. For more information, see <a href="https://docs.aws.amazon.com/lex/latest/dg/confidence-scores.html">Confidence Scores</a>.</p> <p>The score is a relative score, not an absolute score. The score may change based on improvements to Amazon Lex.</p>',
        }),
    )
    .exactOptional(),
  alternativeIntents: z
    .intersection(
      IntentListSchema,
      z
        .any()
        .meta({
          description:
            "<p>One to four alternative intents that may be applicable to the user's intent.</p> <p>Each alternative includes a score that indicates how confident Amazon Lex is that the intent matches the user's intent. The intents are sorted by the confidence score.</p>",
        }),
    )
    .exactOptional(),
  slots: z
    .intersection(
      StringMapSchema,
      z
        .any()
        .meta({
          description:
            "<p> The intent slots that Amazon Lex detected from the user input in the conversation. </p> <p>Amazon Lex creates a resolution list containing likely values for a slot. The value that it returns is determined by the <code>valueSelectionStrategy</code> selected when the slot type was created or updated. If <code>valueSelectionStrategy</code> is set to <code>ORIGINAL_VALUE</code>, the value provided by the user is returned, if the user value is similar to the slot values. If <code>valueSelectionStrategy</code> is set to <code>TOP_RESOLUTION</code> Amazon Lex returns the first value in the resolution list or, if there is no resolution list, null. If you don't specify a <code>valueSelectionStrategy</code>, the default is <code>ORIGINAL_VALUE</code>.</p>",
        }),
    )
    .exactOptional(),
  sessionAttributes: z
    .intersection(
      StringMapSchema,
      z
        .any()
        .meta({
          description:
            'A map of key-value pairs representing the session-specific context information.',
        }),
    )
    .exactOptional(),
  message: z
    .intersection(
      TextSchema,
      z
        .any()
        .meta({
          description:
            "<p>The message to convey to the user. The message can come from the bot's configuration or from a Lambda function.</p> <p>If the intent is not configured with a Lambda function, or if the Lambda function returned <code>Delegate</code> as the <code>dialogAction.type</code> its response, Amazon Lex decides on the next course of action and selects an appropriate message from the bot's configuration based on the current interaction context. For example, if Amazon Lex isn't able to understand user input, it uses a clarification prompt message.</p> <p>When you create an intent you can assign messages to groups. When messages are assigned to groups Amazon Lex returns one message from each group in the response. The message field is an escaped JSON string containing the messages. For more information about the structure of the JSON string returned, see <a>msg-prompts-formats</a>.</p> <p>If the Lambda function returns a message, Amazon Lex passes it to the client in its response.</p>",
        }),
    )
    .exactOptional(),
  sentimentResponse: z
    .intersection(
      SentimentResponseSchema,
      z
        .any()
        .meta({
          description:
            '<p>The sentiment expressed in and utterance.</p> <p>When the bot is configured to send utterances to Amazon Comprehend for sentiment analysis, this field contains the result of the analysis.</p>',
        }),
    )
    .exactOptional(),
  messageFormat: z
    .intersection(
      MessageFormatTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The format of the response message. One of the following values:</p> <ul> <li> <p> <code>PlainText</code> - The message contains plain UTF-8 text.</p> </li> <li> <p> <code>CustomPayload</code> - The message is a custom format defined by the Lambda function.</p> </li> <li> <p> <code>SSML</code> - The message contains text formatted for voice output.</p> </li> <li> <p> <code>Composite</code> - The message contains an escaped JSON object containing one or more messages from the groups that messages were assigned to when the intent was created.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  dialogState: z
    .intersection(
      DialogStateSchema,
      z
        .any()
        .meta({
          description:
            '<p> Identifies the current state of the user interaction. Amazon Lex returns one of the following values as <code>dialogState</code>. The client can optionally use this information to customize the user interface. </p> <ul> <li> <p> <code>ElicitIntent</code> - Amazon Lex wants to elicit user intent. </p> <p>For example, a user might utter an intent ("I want to order a pizza"). If Amazon Lex cannot infer the user intent from this utterance, it will return this dialogState.</p> </li> <li> <p> <code>ConfirmIntent</code> - Amazon Lex is expecting a "yes" or "no" response. </p> <p> For example, Amazon Lex wants user confirmation before fulfilling an intent. </p> <p>Instead of a simple "yes" or "no," a user might respond with additional information. For example, "yes, but make it thick crust pizza" or "no, I want to order a drink". Amazon Lex can process such additional information (in these examples, update the crust type slot value, or change intent from OrderPizza to OrderDrink).</p> </li> <li> <p> <code>ElicitSlot</code> - Amazon Lex is expecting a slot value for the current intent. </p> <p>For example, suppose that in the response Amazon Lex sends this message: "What size pizza would you like?". A user might reply with the slot value (e.g., "medium"). The user might also provide additional information in the response (e.g., "medium thick crust pizza"). Amazon Lex can process such additional information appropriately. </p> </li> <li> <p> <code>Fulfilled</code> - Conveys that the Lambda function configured for the intent has successfully fulfilled the intent. </p> </li> <li> <p> <code>ReadyForFulfillment</code> - Conveys that the client has to fulfill the intent. </p> </li> <li> <p> <code>Failed</code> - Conveys that the conversation with the user failed. </p> <p> This can happen for various reasons including that the user did not provide an appropriate response to prompts from the service (you can configure how many times Amazon Lex can prompt a user for specific information), or the Lambda function failed to fulfill the intent. </p> </li> </ul>',
        }),
    )
    .exactOptional(),
  slotToElicit: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'If the <code>dialogState</code> value is <code>ElicitSlot</code>, returns the name of the slot for which Amazon Lex is eliciting a value. ',
        }),
    )
    .exactOptional(),
  responseCard: z
    .intersection(
      ResponseCardSchema,
      z
        .any()
        .meta({
          description:
            'Represents the options that the user has to respond to the current prompt. Response Card can come from the bot configuration (in the Amazon Lex console, choose the settings button next to a slot) or from a code hook (Lambda function). ',
        }),
    )
    .exactOptional(),
  sessionId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'A unique identifier for the session.' }),
    )
    .exactOptional(),
  botVersion: z
    .intersection(
      BotVersionSchema,
      z
        .any()
        .meta({
          description:
            'The version of the bot that responded to the conversation. You can use this information to help determine if one version of a bot is performing better than another version.',
        }),
    )
    .exactOptional(),
  activeContexts: z
    .intersection(
      ActiveContextsListSchema,
      z
        .any()
        .meta({
          description:
            '<p>A list of active contexts for the session. A context can be set when an intent is fulfilled or by calling the <code>PostContent</code>, <code>PostText</code>, or <code>PutSession</code> operation.</p> <p>You can use a context to control the intents that can follow up an intent, or to modify the operation of your application.</p>',
        }),
    )
    .exactOptional(),
})

export type PostTextResponse = z.infer<typeof PostTextResponseSchema>

export const PutSessionResponseSchema = z.object({
  audioStream: z
    .intersection(
      BlobStreamSchema,
      z.any().meta({ description: 'The audio version of the message to convey to the user.' }),
    )
    .exactOptional(),
})

export type PutSessionResponse = z.infer<typeof PutSessionResponseSchema>

export const AcceptSchema = z.string()

export type Accept = z.infer<typeof AcceptSchema>

export const ActiveContextsStringSchema = z.string()

export type ActiveContextsString = z.infer<typeof ActiveContextsStringSchema>

export const AttributesStringSchema = z.string()

export type AttributesString = z.infer<typeof AttributesStringSchema>

export const DeleteSessionRequestSchema = z.object({})

export type DeleteSessionRequest = z.infer<typeof DeleteSessionRequestSchema>

export const GetSessionRequestSchema = z.object({})

export type GetSessionRequest = z.infer<typeof GetSessionRequestSchema>

export const HttpContentTypeSchema = z.string()

export type HttpContentType = z.infer<typeof HttpContentTypeSchema>

export const ParameterNameSchema = z.string().min(1).max(100)

export type ParameterName = z.infer<typeof ParameterNameSchema>

export const PostContentRequestSchema = z.object({
  inputStream: z.intersection(
    BlobStreamSchema,
    z
      .any()
      .meta({
        description:
          '<p> User input in PCM or Opus audio format or text format as described in the <code>Content-Type</code> HTTP header. </p> <p>You can stream audio data to Amazon Lex or you can create a local buffer that captures all of the audio data before sending. In general, you get better performance if you stream audio data rather than buffering the data locally.</p>',
      }),
  ),
})

export type PostContentRequest = z.infer<typeof PostContentRequestSchema>

export const SensitiveStringSchema = z.string().min(1).max(1366)

export type SensitiveString = z.infer<typeof SensitiveStringSchema>

export const SensitiveStringUnboundedSchema = z.string()

export type SensitiveStringUnbounded = z.infer<typeof SensitiveStringUnboundedSchema>

export const PostTextRequestSchema = z.object({
  sessionAttributes: z
    .intersection(
      StringMapSchema,
      z
        .any()
        .meta({
          description:
            '<p>Application-specific information passed between Amazon Lex and a client application.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/lex/latest/dg/context-mgmt.html#context-mgmt-session-attribs">Setting Session Attributes</a>.</p>',
        }),
    )
    .exactOptional(),
  requestAttributes: z
    .intersection(
      StringMapSchema,
      z
        .any()
        .meta({
          description:
            '<p>Request-specific information passed between Amazon Lex and a client application.</p> <p>The namespace <code>x-amz-lex:</code> is reserved for special attributes. Don\'t create any request attributes with the prefix <code>x-amz-lex:</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/lex/latest/dg/context-mgmt.html#context-mgmt-request-attribs">Setting Request Attributes</a>.</p>',
        }),
    )
    .exactOptional(),
  inputText: z.intersection(
    TextSchema,
    z
      .any()
      .meta({ description: 'The text that the user entered (Amazon Lex interprets this text).' }),
  ),
  activeContexts: z
    .intersection(
      ActiveContextsListSchema,
      z
        .any()
        .meta({
          description:
            "<p>A list of contexts active for the request. A context can be activated when a previous intent is fulfilled, or by including the context in the request,</p> <p>If you don't specify a list of contexts, Amazon Lex will use the current list of contexts for the session. If you specify an empty list, all contexts for the session are cleared.</p>",
        }),
    )
    .exactOptional(),
})

export type PostTextRequest = z.infer<typeof PostTextRequestSchema>

export const PutSessionRequestSchema = z.object({
  sessionAttributes: z
    .intersection(
      StringMapSchema,
      z
        .any()
        .meta({
          description:
            'Map of key/value pairs representing the session-specific context information. It contains application information passed between Amazon Lex and a client application.',
        }),
    )
    .exactOptional(),
  dialogAction: z
    .intersection(
      DialogActionSchema,
      z
        .any()
        .meta({
          description: 'Sets the next action that the bot should take to fulfill the conversation.',
        }),
    )
    .exactOptional(),
  recentIntentSummaryView: z
    .intersection(
      IntentSummaryListSchema,
      z
        .any()
        .meta({
          description:
            '<p>A summary of the recent intents for the bot. You can use the intent summary view to set a checkpoint label on an intent and modify attributes of intents. You can also use it to remove or add intent summary objects to the list.</p> <p>An intent that you modify or add to the list must make sense for the bot. For example, the intent name must be valid for the bot. You must provide valid values for:</p> <ul> <li> <p> <code>intentName</code> </p> </li> <li> <p>slot names</p> </li> <li> <p> <code>slotToElict</code> </p> </li> </ul> <p>If you send the <code>recentIntentSummaryView</code> parameter in a <code>PutSession</code> request, the contents of the new summary view replaces the old summary view. For example, if a <code>GetSession</code> request returns three intents in the summary view and you call <code>PutSession</code> with one intent in the summary view, the next call to <code>GetSession</code> will only return one intent.</p>',
        }),
    )
    .exactOptional(),
  activeContexts: z
    .intersection(
      ActiveContextsListSchema,
      z
        .any()
        .meta({
          description:
            "<p>A list of contexts active for the request. A context can be activated when a previous intent is fulfilled, or by including the context in the request,</p> <p>If you don't specify a list of contexts, Amazon Lex will use the current list of contexts for the session. If you specify an empty list, all contexts for the session are cleared.</p>",
        }),
    )
    .exactOptional(),
})

export type PutSessionRequest = z.infer<typeof PutSessionRequestSchema>

export const XAmzContentSha256ParamsSchema = z.string()
export const XAmzDateParamsSchema = z.string()
export const XAmzAlgorithmParamsSchema = z.string()
export const XAmzCredentialParamsSchema = z.string()
export const XAmzSecurityTokenParamsSchema = z.string()
export const XAmzSignatureParamsSchema = z.string()
export const XAmzSignedHeadersParamsSchema = z.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postBotBotNameAliasBotAliasUserUserIdSessionHandler = defineHandler({
  param: z.object({
    botName: z.string(),
    botAlias: z.string(),
    userId: z
      .string()
      .regex(/[0-9a-zA-Z._:-]+/)
      .min(2)
      .max(100),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    accept: z.string().exactOptional(),
  }),
  json: z.object({
    sessionAttributes: z
      .record(z.string(), StringSchema)
      .meta({
        description:
          'Map of key/value pairs representing the session-specific context information. It contains application information passed between Amazon Lex and a client application.',
      })
      .exactOptional(),
    dialogAction: z
      .object({
        type: z
          .intersection(
            DialogActionTypeSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The next action that the bot should take in its interaction with the user. The possible values are:</p> <ul> <li> <p> <code>ConfirmIntent</code> - The next action is asking the user if the intent is complete and ready to be fulfilled. This is a yes/no question such as "Place the order?"</p> </li> <li> <p> <code>Close</code> - Indicates that the there will not be a response from the user. For example, the statement "Your order has been placed" does not require a response.</p> </li> <li> <p> <code>Delegate</code> - The next action is determined by Amazon Lex.</p> </li> <li> <p> <code>ElicitIntent</code> - The next action is to determine the intent that the user wants to fulfill.</p> </li> <li> <p> <code>ElicitSlot</code> - The next action is to elicit a slot value from the user.</p> </li> </ul>',
              }),
          )
          .exactOptional(),
        intentName: z
          .intersection(IntentNameSchema, z.any().meta({ description: 'The name of the intent.' }))
          .exactOptional(),
        slots: z
          .intersection(
            StringMapSchema,
            z
              .any()
              .meta({ description: 'Map of the slots that have been gathered and their values. ' }),
          )
          .exactOptional(),
        slotToElicit: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({ description: 'The name of the slot that should be elicited from the user.' }),
          )
          .exactOptional(),
        fulfillmentState: z
          .intersection(
            FulfillmentStateSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The fulfillment state of the intent. The possible values are:</p> <ul> <li> <p> <code>Failed</code> - The Lambda function associated with the intent failed to fulfill the intent.</p> </li> <li> <p> <code>Fulfilled</code> - The intent has fulfilled by the Lambda function associated with the intent. </p> </li> <li> <p> <code>ReadyForFulfillment</code> - All of the information necessary for the intent is present and the intent ready to be fulfilled by the client application.</p> </li> </ul>',
              }),
          )
          .exactOptional(),
        message: z
          .intersection(
            TextSchema,
            z
              .any()
              .meta({
                description:
                  "The message that should be shown to the user. If you don't specify a message, Amazon Lex will use the message configured for the intent.",
              }),
          )
          .exactOptional(),
        messageFormat: z
          .intersection(
            MessageFormatTypeSchema,
            z
              .any()
              .meta({
                description:
                  '<ul> <li> <p> <code>PlainText</code> - The message contains plain UTF-8 text.</p> </li> <li> <p> <code>CustomPayload</code> - The message is a custom format for the client.</p> </li> <li> <p> <code>SSML</code> - The message contains text formatted for voice output.</p> </li> <li> <p> <code>Composite</code> - The message contains an escaped JSON object containing one or more messages. For more information, see <a href="https://docs.aws.amazon.com/lex/latest/dg/howitworks-manage-prompts.html">Message Groups</a>. </p> </li> </ul>',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Describes the next action that the bot should take in its interaction with the user and provides information about the context in which the action takes place. Use the <code>DialogAction</code> data type to set the interaction to a specific state, or to return the interaction to a previous state.',
      })
      .exactOptional(),
    recentIntentSummaryView: z
      .array(IntentSummarySchema)
      .min(0)
      .max(3)
      .meta({
        description:
          '<p>A summary of the recent intents for the bot. You can use the intent summary view to set a checkpoint label on an intent and modify attributes of intents. You can also use it to remove or add intent summary objects to the list.</p> <p>An intent that you modify or add to the list must make sense for the bot. For example, the intent name must be valid for the bot. You must provide valid values for:</p> <ul> <li> <p> <code>intentName</code> </p> </li> <li> <p>slot names</p> </li> <li> <p> <code>slotToElict</code> </p> </li> </ul> <p>If you send the <code>recentIntentSummaryView</code> parameter in a <code>PutSession</code> request, the contents of the new summary view replaces the old summary view. For example, if a <code>GetSession</code> request returns three intents in the summary view and you call <code>PutSession</code> with one intent in the summary view, the next call to <code>GetSession</code> will only return one intent.</p>',
      })
      .exactOptional(),
    activeContexts: z
      .array(ActiveContextSchema)
      .min(0)
      .max(20)
      .meta({
        description:
          "<p>A list of contexts active for the request. A context can be activated when a previous intent is fulfilled, or by including the context in the request,</p> <p>If you don't specify a list of contexts, Amazon Lex will use the current list of contexts for the session. If you specify an empty list, all contexts for the session are cleared.</p>",
      })
      .exactOptional(),
  }),
  response: PutSessionResponseSchema,
})

export const deleteBotBotNameAliasBotAliasUserUserIdSessionHandler = defineHandler({
  param: z.object({
    botName: z.string(),
    botAlias: z.string(),
    userId: z
      .string()
      .regex(/[0-9a-zA-Z._:-]+/)
      .min(2)
      .max(100),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteSessionResponseSchema,
})

export const getBotBotNameAliasBotAliasUserUserIdSessionIndexHandler = defineHandler({
  param: z.object({
    botName: z.string(),
    botAlias: z.string(),
    userId: z
      .string()
      .regex(/[0-9a-zA-Z._:-]+/)
      .min(2)
      .max(100),
  }),
  query: z.object({
    checkpointLabelFilter: z
      .string()
      .regex(/[a-zA-Z0-9-]+/)
      .min(1)
      .max(255)
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetSessionResponseSchema,
})

export const postBotBotNameAliasBotAliasUserUserIdContentContentTypeHandler = defineHandler({
  param: z.object({
    botName: z.string(),
    botAlias: z.string(),
    userId: z
      .string()
      .regex(/[0-9a-zA-Z._:-]+/)
      .min(2)
      .max(100),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-lex-session-attributes': z.string().exactOptional(),
    'x-amz-lex-request-attributes': z.string().exactOptional(),
    'content-type': z.string(),
    accept: z.string().exactOptional(),
    'x-amz-lex-active-contexts': z.string().exactOptional(),
  }),
  json: z.object({
    inputStream: z
      .string()
      .meta({
        description:
          '<p> User input in PCM or Opus audio format or text format as described in the <code>Content-Type</code> HTTP header. </p> <p>You can stream audio data to Amazon Lex or you can create a local buffer that captures all of the audio data before sending. In general, you get better performance if you stream audio data rather than buffering the data locally.</p>',
      }),
  }),
  response: PostContentResponseSchema,
})

export const postBotBotNameAliasBotAliasUserUserIdTextHandler = defineHandler({
  param: z.object({
    botName: z.string(),
    botAlias: z.string(),
    userId: z
      .string()
      .regex(/[0-9a-zA-Z._:-]+/)
      .min(2)
      .max(100),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    sessionAttributes: z
      .record(z.string(), StringSchema)
      .meta({
        description:
          '<p>Application-specific information passed between Amazon Lex and a client application.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/lex/latest/dg/context-mgmt.html#context-mgmt-session-attribs">Setting Session Attributes</a>.</p>',
      })
      .exactOptional(),
    requestAttributes: z
      .record(z.string(), StringSchema)
      .meta({
        description:
          '<p>Request-specific information passed between Amazon Lex and a client application.</p> <p>The namespace <code>x-amz-lex:</code> is reserved for special attributes. Don\'t create any request attributes with the prefix <code>x-amz-lex:</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/lex/latest/dg/context-mgmt.html#context-mgmt-request-attribs">Setting Request Attributes</a>.</p>',
      })
      .exactOptional(),
    inputText: z
      .string()
      .min(1)
      .max(1024)
      .meta({ description: 'The text that the user entered (Amazon Lex interprets this text).' }),
    activeContexts: z
      .array(ActiveContextSchema)
      .min(0)
      .max(20)
      .meta({
        description:
          "<p>A list of contexts active for the request. A context can be activated when a previous intent is fulfilled, or by including the context in the request,</p> <p>If you don't specify a list of contexts, Amazon Lex will use the current list of contexts for the session. If you specify an empty list, all contexts for the session are cleared.</p>",
      })
      .exactOptional(),
  }),
  response: PostTextResponseSchema,
})
