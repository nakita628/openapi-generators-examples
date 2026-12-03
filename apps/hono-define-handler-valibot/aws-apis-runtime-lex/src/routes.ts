import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const BotNameSchema = v.string()

export type BotName = v.InferOutput<typeof BotNameSchema>

export const BotAliasSchema = v.string()

export type BotAlias = v.InferOutput<typeof BotAliasSchema>

export const UserIdSchema = v.pipe(
  v.string(),
  v.regex(/[0-9a-zA-Z._:-]+/),
  v.minCodePoints(2),
  v.maxCodePoints(100),
)

export type UserId = v.InferOutput<typeof UserIdSchema>

export const StringSchema = v.string()

export type String = v.InferOutput<typeof StringSchema>

export const DeleteSessionResponseSchema = v.partial(
  v.object({
    botName: v.intersect([
      BotNameSchema,
      v.pipe(v.any(), v.description('The name of the bot associated with the session data.')),
    ]),
    botAlias: v.intersect([
      BotAliasSchema,
      v.pipe(
        v.any(),
        v.description('The alias in use for the bot associated with the session data.'),
      ),
    ]),
    userId: v.intersect([
      UserIdSchema,
      v.pipe(v.any(), v.description('The ID of the client application user.')),
    ]),
    sessionId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The unique identifier for the session.')),
    ]),
  }),
)

export type DeleteSessionResponse = v.InferOutput<typeof DeleteSessionResponseSchema>

export const NotFoundExceptionSchema = v.any()

export type NotFoundException = v.InferOutput<typeof NotFoundExceptionSchema>

export const BadRequestExceptionSchema = v.any()

export type BadRequestException = v.InferOutput<typeof BadRequestExceptionSchema>

export const LimitExceededExceptionSchema = v.any()

export type LimitExceededException = v.InferOutput<typeof LimitExceededExceptionSchema>

export const InternalFailureExceptionSchema = v.any()

export type InternalFailureException = v.InferOutput<typeof InternalFailureExceptionSchema>

export const ConflictExceptionSchema = v.any()

export type ConflictException = v.InferOutput<typeof ConflictExceptionSchema>

export const IntentNameSchema = v.string()

export type IntentName = v.InferOutput<typeof IntentNameSchema>

export const IntentSummaryCheckpointLabelSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(255),
)

export type IntentSummaryCheckpointLabel = v.InferOutput<typeof IntentSummaryCheckpointLabelSchema>

export const StringMapSchema = v.record(v.string(), StringSchema)

export type StringMap = v.InferOutput<typeof StringMapSchema>

export const ConfirmationStatusSchema = v.picklist(['None', 'Confirmed', 'Denied'])

export type ConfirmationStatus = v.InferOutput<typeof ConfirmationStatusSchema>

export const DialogActionTypeSchema = v.picklist([
  'ElicitIntent',
  'ConfirmIntent',
  'ElicitSlot',
  'Close',
  'Delegate',
])

export type DialogActionType = v.InferOutput<typeof DialogActionTypeSchema>

export const FulfillmentStateSchema = v.picklist(['Fulfilled', 'Failed', 'ReadyForFulfillment'])

export type FulfillmentState = v.InferOutput<typeof FulfillmentStateSchema>

export const IntentSummarySchema = v.pipe(
  v.object({
    intentName: v.optional(
      v.intersect([IntentNameSchema, v.pipe(v.any(), v.description('The name of the intent.'))]),
    ),
    checkpointLabel: v.optional(
      v.intersect([
        IntentSummaryCheckpointLabelSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A user-defined label that identifies a particular intent. You can use this label to return to a previous intent. </p> <p>Use the <code>checkpointLabelFilter</code> parameter of the <code>GetSessionRequest</code> operation to filter the intents returned by the operation to those with only the specified label.</p>',
          ),
        ),
      ]),
    ),
    slots: v.optional(
      v.intersect([
        StringMapSchema,
        v.pipe(
          v.any(),
          v.description('Map of the slots that have been gathered and their values. '),
        ),
      ]),
    ),
    confirmationStatus: v.optional(
      v.intersect([
        ConfirmationStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The status of the intent after the user responds to the confirmation prompt. If the user confirms the intent, Amazon Lex sets this field to <code>Confirmed</code>. If the user denies the intent, Amazon Lex sets this value to <code>Denied</code>. The possible values are:</p> <ul> <li> <p> <code>Confirmed</code> - The user has responded "Yes" to the confirmation prompt, confirming that the intent is complete and that it is ready to be fulfilled.</p> </li> <li> <p> <code>Denied</code> - The user has responded "No" to the confirmation prompt.</p> </li> <li> <p> <code>None</code> - The user has never been prompted for confirmation; or, the user was prompted but did not confirm or deny the prompt.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    dialogActionType: v.intersect([
      DialogActionTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The next action that the bot should take in its interaction with the user. The possible values are:</p> <ul> <li> <p> <code>ConfirmIntent</code> - The next action is asking the user if the intent is complete and ready to be fulfilled. This is a yes/no question such as "Place the order?"</p> </li> <li> <p> <code>Close</code> - Indicates that the there will not be a response from the user. For example, the statement "Your order has been placed" does not require a response.</p> </li> <li> <p> <code>ElicitIntent</code> - The next action is to determine the intent that the user wants to fulfill.</p> </li> <li> <p> <code>ElicitSlot</code> - The next action is to elicit a slot value from the user.</p> </li> </ul>',
        ),
      ),
    ]),
    fulfillmentState: v.optional(
      v.intersect([
        FulfillmentStateSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The fulfillment state of the intent. The possible values are:</p> <ul> <li> <p> <code>Failed</code> - The Lambda function associated with the intent failed to fulfill the intent.</p> </li> <li> <p> <code>Fulfilled</code> - The intent has fulfilled by the Lambda function associated with the intent. </p> </li> <li> <p> <code>ReadyForFulfillment</code> - All of the information necessary for the intent is present and the intent ready to be fulfilled by the client application.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    slotToElicit: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The next slot to elicit from the user. If there is not slot to elicit, the field is blank.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Provides information about the state of an intent. You can use this information to get the current state of an intent so that you can process the intent, or so that you can return the intent to its previous state.',
  ),
)

export type IntentSummary = v.InferOutput<typeof IntentSummarySchema>

export const IntentSummaryListSchema = v.pipe(
  v.array(IntentSummarySchema),
  v.minLength(0),
  v.maxLength(3),
)

export type IntentSummaryList = v.InferOutput<typeof IntentSummaryListSchema>

export const TextSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))

export type Text = v.InferOutput<typeof TextSchema>

export const MessageFormatTypeSchema = v.picklist([
  'PlainText',
  'CustomPayload',
  'SSML',
  'Composite',
])

export type MessageFormatType = v.InferOutput<typeof MessageFormatTypeSchema>

export const DialogActionSchema = v.pipe(
  v.object({
    type: v.intersect([
      DialogActionTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The next action that the bot should take in its interaction with the user. The possible values are:</p> <ul> <li> <p> <code>ConfirmIntent</code> - The next action is asking the user if the intent is complete and ready to be fulfilled. This is a yes/no question such as "Place the order?"</p> </li> <li> <p> <code>Close</code> - Indicates that the there will not be a response from the user. For example, the statement "Your order has been placed" does not require a response.</p> </li> <li> <p> <code>Delegate</code> - The next action is determined by Amazon Lex.</p> </li> <li> <p> <code>ElicitIntent</code> - The next action is to determine the intent that the user wants to fulfill.</p> </li> <li> <p> <code>ElicitSlot</code> - The next action is to elicit a slot value from the user.</p> </li> </ul>',
        ),
      ),
    ]),
    intentName: v.optional(
      v.intersect([IntentNameSchema, v.pipe(v.any(), v.description('The name of the intent.'))]),
    ),
    slots: v.optional(
      v.intersect([
        StringMapSchema,
        v.pipe(
          v.any(),
          v.description('Map of the slots that have been gathered and their values. '),
        ),
      ]),
    ),
    slotToElicit: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The name of the slot that should be elicited from the user.'),
        ),
      ]),
    ),
    fulfillmentState: v.optional(
      v.intersect([
        FulfillmentStateSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The fulfillment state of the intent. The possible values are:</p> <ul> <li> <p> <code>Failed</code> - The Lambda function associated with the intent failed to fulfill the intent.</p> </li> <li> <p> <code>Fulfilled</code> - The intent has fulfilled by the Lambda function associated with the intent. </p> </li> <li> <p> <code>ReadyForFulfillment</code> - All of the information necessary for the intent is present and the intent ready to be fulfilled by the client application.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    message: v.optional(
      v.intersect([
        TextSchema,
        v.pipe(
          v.any(),
          v.description(
            "The message that should be shown to the user. If you don't specify a message, Amazon Lex will use the message configured for the intent.",
          ),
        ),
      ]),
    ),
    messageFormat: v.optional(
      v.intersect([
        MessageFormatTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<ul> <li> <p> <code>PlainText</code> - The message contains plain UTF-8 text.</p> </li> <li> <p> <code>CustomPayload</code> - The message is a custom format for the client.</p> </li> <li> <p> <code>SSML</code> - The message contains text formatted for voice output.</p> </li> <li> <p> <code>Composite</code> - The message contains an escaped JSON object containing one or more messages. For more information, see <a href="https://docs.aws.amazon.com/lex/latest/dg/howitworks-manage-prompts.html">Message Groups</a>. </p> </li> </ul>',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Describes the next action that the bot should take in its interaction with the user and provides information about the context in which the action takes place. Use the <code>DialogAction</code> data type to set the interaction to a specific state, or to return the interaction to a previous state.',
  ),
)

export type DialogAction = v.InferOutput<typeof DialogActionSchema>

export const ActiveContextNameSchema = v.pipe(
  v.string(),
  v.regex(/^([A-Za-z]_?)+$/),
  v.minCodePoints(1),
  v.maxCodePoints(100),
)

export type ActiveContextName = v.InferOutput<typeof ActiveContextNameSchema>

export const ActiveContextTimeToLiveInSecondsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(5),
  v.maxValue(86400),
)

export type ActiveContextTimeToLiveInSeconds = v.InferOutput<
  typeof ActiveContextTimeToLiveInSecondsSchema
>

export const ActiveContextTurnsToLiveSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(20),
)

export type ActiveContextTurnsToLive = v.InferOutput<typeof ActiveContextTurnsToLiveSchema>

export const ActiveContextTimeToLiveSchema = v.pipe(
  v.partial(
    v.object({
      timeToLiveInSeconds: v.intersect([
        ActiveContextTimeToLiveInSecondsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of seconds that the context should be active after it is first sent in a <code>PostContent</code> or <code>PostText</code> response. You can set the value between 5 and 86,400 seconds (24 hours).',
          ),
        ),
      ]),
      turnsToLive: v.intersect([
        ActiveContextTurnsToLiveSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of conversation turns that the context should be active. A conversation turn is one <code>PostContent</code> or <code>PostText</code> request and the corresponding response from Amazon Lex.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The length of time or number of turns that a context remains active.'),
)

export type ActiveContextTimeToLive = v.InferOutput<typeof ActiveContextTimeToLiveSchema>

export const ActiveContextParametersMapSchema = v.record(v.string(), TextSchema)

export type ActiveContextParametersMap = v.InferOutput<typeof ActiveContextParametersMapSchema>

export const ActiveContextSchema = v.pipe(
  v.object({
    name: v.intersect([
      ActiveContextNameSchema,
      v.pipe(v.any(), v.description('The name of the context.')),
    ]),
    timeToLive: v.intersect([
      ActiveContextTimeToLiveSchema,
      v.pipe(
        v.any(),
        v.description('The length of time or number of turns that a context remains active.'),
      ),
    ]),
    parameters: v.intersect([
      ActiveContextParametersMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'State variables for the current context. You can use these values as default values for slots in subsequent events.',
        ),
      ),
    ]),
  }),
  v.description(
    'A context is a variable that contains information about the current state of the conversation between a user and Amazon Lex. Context can be set automatically by Amazon Lex when an intent is fulfilled, or it can be set at runtime using the <code>PutContent</code>, <code>PutText</code>, or <code>PutSession</code> operation.',
  ),
)

export type ActiveContext = v.InferOutput<typeof ActiveContextSchema>

export const ActiveContextsListSchema = v.pipe(
  v.array(ActiveContextSchema),
  v.minLength(0),
  v.maxLength(20),
)

export type ActiveContextsList = v.InferOutput<typeof ActiveContextsListSchema>

export const GetSessionResponseSchema = v.partial(
  v.object({
    recentIntentSummaryView: v.intersect([
      IntentSummaryListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>An array of information about the intents used in the session. The array can contain a maximum of three summaries. If more than three intents are used in the session, the <code>recentIntentSummaryView</code> operation contains information about the last three intents used.</p> <p>If you set the <code>checkpointLabelFilter</code> parameter in the request, the array contains only the intents with the specified label.</p>',
        ),
      ),
    ]),
    sessionAttributes: v.intersect([
      StringMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'Map of key/value pairs representing the session-specific context information. It contains application information passed between Amazon Lex and a client application.',
        ),
      ),
    ]),
    sessionId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('A unique identifier for the session.')),
    ]),
    dialogAction: v.intersect([
      DialogActionSchema,
      v.pipe(v.any(), v.description('Describes the current state of the bot.')),
    ]),
    activeContexts: v.intersect([
      ActiveContextsListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A list of active contexts for the session. A context can be set when an intent is fulfilled or by calling the <code>PostContent</code>, <code>PostText</code>, or <code>PutSession</code> operation.</p> <p>You can use a context to control the intents that can follow up an intent, or to modify the operation of your application.</p>',
        ),
      ),
    ]),
  }),
)

export type GetSessionResponse = v.InferOutput<typeof GetSessionResponseSchema>

export const BlobStreamSchema = v.string()

export type BlobStream = v.InferOutput<typeof BlobStreamSchema>

export const PostContentResponseSchema = v.partial(
  v.object({
    audioStream: v.intersect([
      BlobStreamSchema,
      v.pipe(
        v.any(),
        v.description(
          'The prompt (or statement) to convey to the user. This is based on the bot configuration and context. For example, if Amazon Lex did not understand the user intent, it sends the <code>clarificationPrompt</code> configured for the bot. If the intent requires confirmation before taking the fulfillment action, it sends the <code>confirmationPrompt</code>. Another example: Suppose that the Lambda function successfully fulfilled the intent, and sent a message to convey to the user. Then Amazon Lex sends that message in the response. ',
        ),
      ),
    ]),
  }),
)

export type PostContentResponse = v.InferOutput<typeof PostContentResponseSchema>

export const UnsupportedMediaTypeExceptionSchema = v.any()

export type UnsupportedMediaTypeException = v.InferOutput<
  typeof UnsupportedMediaTypeExceptionSchema
>

export const NotAcceptableExceptionSchema = v.any()

export type NotAcceptableException = v.InferOutput<typeof NotAcceptableExceptionSchema>

export const RequestTimeoutExceptionSchema = v.any()

export type RequestTimeoutException = v.InferOutput<typeof RequestTimeoutExceptionSchema>

export const DependencyFailedExceptionSchema = v.any()

export type DependencyFailedException = v.InferOutput<typeof DependencyFailedExceptionSchema>

export const BadGatewayExceptionSchema = v.any()

export type BadGatewayException = v.InferOutput<typeof BadGatewayExceptionSchema>

export const LoopDetectedExceptionSchema = v.any()

export type LoopDetectedException = v.InferOutput<typeof LoopDetectedExceptionSchema>

export const DoubleSchema = v.number()

export type Double = v.InferOutput<typeof DoubleSchema>

export const IntentConfidenceSchema = v.pipe(
  v.partial(
    v.object({
      score: v.intersect([
        DoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            "A score that indicates how confident Amazon Lex is that an intent satisfies the user's intent. Ranges between 0.00 and 1.00. Higher scores indicate higher confidence.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "Provides a score that indicates the confidence that Amazon Lex has that an intent is the one that satisfies the user's intent.",
  ),
)

export type IntentConfidence = v.InferOutput<typeof IntentConfidenceSchema>

export const PredictedIntentSchema = v.pipe(
  v.partial(
    v.object({
      intentName: v.intersect([
        IntentNameSchema,
        v.pipe(
          v.any(),
          v.description(
            "The name of the intent that Amazon Lex suggests satisfies the user's intent.",
          ),
        ),
      ]),
      nluIntentConfidence: v.intersect([
        IntentConfidenceSchema,
        v.pipe(
          v.any(),
          v.description(
            "Indicates how confident Amazon Lex is that an intent satisfies the user's intent.",
          ),
        ),
      ]),
      slots: v.intersect([
        StringMapSchema,
        v.pipe(
          v.any(),
          v.description('The slot and slot values associated with the predicted intent.'),
        ),
      ]),
    }),
  ),
  v.description(
    "An intent that Amazon Lex suggests satisfies the user's intent. Includes the name of the intent, the confidence that Amazon Lex has that the user's intent is satisfied, and the slots defined for the intent.",
  ),
)

export type PredictedIntent = v.InferOutput<typeof PredictedIntentSchema>

export const IntentListSchema = v.pipe(v.array(PredictedIntentSchema), v.maxLength(4))

export type IntentList = v.InferOutput<typeof IntentListSchema>

export const SentimentLabelSchema = v.string()

export type SentimentLabel = v.InferOutput<typeof SentimentLabelSchema>

export const SentimentScoreSchema = v.string()

export type SentimentScore = v.InferOutput<typeof SentimentScoreSchema>

export const SentimentResponseSchema = v.pipe(
  v.partial(
    v.object({
      sentimentLabel: v.intersect([
        SentimentLabelSchema,
        v.pipe(
          v.any(),
          v.description(
            'The inferred sentiment that Amazon Comprehend has the highest confidence in.',
          ),
        ),
      ]),
      sentimentScore: v.intersect([
        SentimentScoreSchema,
        v.pipe(v.any(), v.description('The likelihood that the sentiment was correctly inferred.')),
      ]),
    }),
  ),
  v.description(
    '<p>The sentiment expressed in an utterance.</p> <p>When the bot is configured to send utterances to Amazon Comprehend for sentiment analysis, this field structure contains the result of the analysis.</p>',
  ),
)

export type SentimentResponse = v.InferOutput<typeof SentimentResponseSchema>

export const DialogStateSchema = v.picklist([
  'ElicitIntent',
  'ConfirmIntent',
  'ElicitSlot',
  'Fulfilled',
  'ReadyForFulfillment',
  'Failed',
])

export type DialogState = v.InferOutput<typeof DialogStateSchema>

export const ContentTypeSchema = v.literal('application/vnd.amazonaws.card.generic')

export type ContentType = v.InferOutput<typeof ContentTypeSchema>

export const StringWithLengthSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(80))

export type StringWithLength = v.InferOutput<typeof StringWithLengthSchema>

export const StringUrlWithLengthSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(2048),
)

export type StringUrlWithLength = v.InferOutput<typeof StringUrlWithLengthSchema>

export const ButtonTextStringWithLengthSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(15),
)

export type ButtonTextStringWithLength = v.InferOutput<typeof ButtonTextStringWithLengthSchema>

export const ButtonValueStringWithLengthSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(1000),
)

export type ButtonValueStringWithLength = v.InferOutput<typeof ButtonValueStringWithLengthSchema>

export const ButtonSchema = v.pipe(
  v.object({
    text: v.intersect([
      ButtonTextStringWithLengthSchema,
      v.pipe(v.any(), v.description('Text that is visible to the user on the button.')),
    ]),
    value: v.intersect([
      ButtonValueStringWithLengthSchema,
      v.pipe(
        v.any(),
        v.description(
          'The value sent to Amazon Lex when a user chooses the button. For example, consider button text "NYC." When the user chooses the button, the value sent can be "New York City."',
        ),
      ),
    ]),
  }),
  v.description('Represents an option to be shown on the client platform (Facebook, Slack, etc.)'),
)

export type Button = v.InferOutput<typeof ButtonSchema>

export const ListOfButtonsSchema = v.pipe(v.array(ButtonSchema), v.minLength(0), v.maxLength(5))

export type ListOfButtons = v.InferOutput<typeof ListOfButtonsSchema>

export const GenericAttachmentSchema = v.pipe(
  v.partial(
    v.object({
      title: v.intersect([
        StringWithLengthSchema,
        v.pipe(v.any(), v.description('The title of the option.')),
      ]),
      subTitle: v.intersect([
        StringWithLengthSchema,
        v.pipe(v.any(), v.description('The subtitle shown below the title.')),
      ]),
      attachmentLinkUrl: v.intersect([
        StringUrlWithLengthSchema,
        v.pipe(v.any(), v.description('The URL of an attachment to the response card.')),
      ]),
      imageUrl: v.intersect([
        StringUrlWithLengthSchema,
        v.pipe(v.any(), v.description('The URL of an image that is displayed to the user.')),
      ]),
      buttons: v.intersect([
        ListOfButtonsSchema,
        v.pipe(v.any(), v.description('The list of options to show to the user.')),
      ]),
    }),
  ),
  v.description(
    'Represents an option rendered to the user when a prompt is shown. It could be an image, a button, a link, or text. ',
  ),
)

export type GenericAttachment = v.InferOutput<typeof GenericAttachmentSchema>

export const GenericAttachmentListSchema = v.pipe(
  v.array(GenericAttachmentSchema),
  v.minLength(0),
  v.maxLength(10),
)

export type GenericAttachmentList = v.InferOutput<typeof GenericAttachmentListSchema>

export const ResponseCardSchema = v.pipe(
  v.partial(
    v.object({
      version: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The version of the response card format.')),
      ]),
      contentType: v.intersect([
        ContentTypeSchema,
        v.pipe(v.any(), v.description('The content type of the response.')),
      ]),
      genericAttachments: v.intersect([
        GenericAttachmentListSchema,
        v.pipe(v.any(), v.description('An array of attachment objects representing options.')),
      ]),
    }),
  ),
  v.description(
    'If you configure a response card when creating your bots, Amazon Lex substitutes the session attributes and slot values that are available, and then returns it. The response card can also come from a Lambda function ( <code>dialogCodeHook</code> and <code>fulfillmentActivity</code> on an intent).',
  ),
)

export type ResponseCard = v.InferOutput<typeof ResponseCardSchema>

export const BotVersionSchema = v.pipe(
  v.string(),
  v.regex(/[0-9]+|\$LATEST/),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type BotVersion = v.InferOutput<typeof BotVersionSchema>

export const PostTextResponseSchema = v.partial(
  v.object({
    intentName: v.intersect([
      IntentNameSchema,
      v.pipe(v.any(), v.description('The current user intent that Amazon Lex is aware of.')),
    ]),
    nluIntentConfidence: v.intersect([
      IntentConfidenceSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Provides a score that indicates how confident Amazon Lex is that the returned intent is the one that matches the user\'s intent. The score is between 0.0 and 1.0. For more information, see <a href="https://docs.aws.amazon.com/lex/latest/dg/confidence-scores.html">Confidence Scores</a>.</p> <p>The score is a relative score, not an absolute score. The score may change based on improvements to Amazon Lex.</p>',
        ),
      ),
    ]),
    alternativeIntents: v.intersect([
      IntentListSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>One to four alternative intents that may be applicable to the user's intent.</p> <p>Each alternative includes a score that indicates how confident Amazon Lex is that the intent matches the user's intent. The intents are sorted by the confidence score.</p>",
        ),
      ),
    ]),
    slots: v.intersect([
      StringMapSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p> The intent slots that Amazon Lex detected from the user input in the conversation. </p> <p>Amazon Lex creates a resolution list containing likely values for a slot. The value that it returns is determined by the <code>valueSelectionStrategy</code> selected when the slot type was created or updated. If <code>valueSelectionStrategy</code> is set to <code>ORIGINAL_VALUE</code>, the value provided by the user is returned, if the user value is similar to the slot values. If <code>valueSelectionStrategy</code> is set to <code>TOP_RESOLUTION</code> Amazon Lex returns the first value in the resolution list or, if there is no resolution list, null. If you don't specify a <code>valueSelectionStrategy</code>, the default is <code>ORIGINAL_VALUE</code>.</p>",
        ),
      ),
    ]),
    sessionAttributes: v.intersect([
      StringMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'A map of key-value pairs representing the session-specific context information.',
        ),
      ),
    ]),
    message: v.intersect([
      TextSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The message to convey to the user. The message can come from the bot's configuration or from a Lambda function.</p> <p>If the intent is not configured with a Lambda function, or if the Lambda function returned <code>Delegate</code> as the <code>dialogAction.type</code> its response, Amazon Lex decides on the next course of action and selects an appropriate message from the bot's configuration based on the current interaction context. For example, if Amazon Lex isn't able to understand user input, it uses a clarification prompt message.</p> <p>When you create an intent you can assign messages to groups. When messages are assigned to groups Amazon Lex returns one message from each group in the response. The message field is an escaped JSON string containing the messages. For more information about the structure of the JSON string returned, see <a>msg-prompts-formats</a>.</p> <p>If the Lambda function returns a message, Amazon Lex passes it to the client in its response.</p>",
        ),
      ),
    ]),
    sentimentResponse: v.intersect([
      SentimentResponseSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The sentiment expressed in and utterance.</p> <p>When the bot is configured to send utterances to Amazon Comprehend for sentiment analysis, this field contains the result of the analysis.</p>',
        ),
      ),
    ]),
    messageFormat: v.intersect([
      MessageFormatTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The format of the response message. One of the following values:</p> <ul> <li> <p> <code>PlainText</code> - The message contains plain UTF-8 text.</p> </li> <li> <p> <code>CustomPayload</code> - The message is a custom format defined by the Lambda function.</p> </li> <li> <p> <code>SSML</code> - The message contains text formatted for voice output.</p> </li> <li> <p> <code>Composite</code> - The message contains an escaped JSON object containing one or more messages from the groups that messages were assigned to when the intent was created.</p> </li> </ul>',
        ),
      ),
    ]),
    dialogState: v.intersect([
      DialogStateSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p> Identifies the current state of the user interaction. Amazon Lex returns one of the following values as <code>dialogState</code>. The client can optionally use this information to customize the user interface. </p> <ul> <li> <p> <code>ElicitIntent</code> - Amazon Lex wants to elicit user intent. </p> <p>For example, a user might utter an intent ("I want to order a pizza"). If Amazon Lex cannot infer the user intent from this utterance, it will return this dialogState.</p> </li> <li> <p> <code>ConfirmIntent</code> - Amazon Lex is expecting a "yes" or "no" response. </p> <p> For example, Amazon Lex wants user confirmation before fulfilling an intent. </p> <p>Instead of a simple "yes" or "no," a user might respond with additional information. For example, "yes, but make it thick crust pizza" or "no, I want to order a drink". Amazon Lex can process such additional information (in these examples, update the crust type slot value, or change intent from OrderPizza to OrderDrink).</p> </li> <li> <p> <code>ElicitSlot</code> - Amazon Lex is expecting a slot value for the current intent. </p> <p>For example, suppose that in the response Amazon Lex sends this message: "What size pizza would you like?". A user might reply with the slot value (e.g., "medium"). The user might also provide additional information in the response (e.g., "medium thick crust pizza"). Amazon Lex can process such additional information appropriately. </p> </li> <li> <p> <code>Fulfilled</code> - Conveys that the Lambda function configured for the intent has successfully fulfilled the intent. </p> </li> <li> <p> <code>ReadyForFulfillment</code> - Conveys that the client has to fulfill the intent. </p> </li> <li> <p> <code>Failed</code> - Conveys that the conversation with the user failed. </p> <p> This can happen for various reasons including that the user did not provide an appropriate response to prompts from the service (you can configure how many times Amazon Lex can prompt a user for specific information), or the Lambda function failed to fulfill the intent. </p> </li> </ul>',
        ),
      ),
    ]),
    slotToElicit: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'If the <code>dialogState</code> value is <code>ElicitSlot</code>, returns the name of the slot for which Amazon Lex is eliciting a value. ',
        ),
      ),
    ]),
    responseCard: v.intersect([
      ResponseCardSchema,
      v.pipe(
        v.any(),
        v.description(
          'Represents the options that the user has to respond to the current prompt. Response Card can come from the bot configuration (in the Amazon Lex console, choose the settings button next to a slot) or from a code hook (Lambda function). ',
        ),
      ),
    ]),
    sessionId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('A unique identifier for the session.')),
    ]),
    botVersion: v.intersect([
      BotVersionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The version of the bot that responded to the conversation. You can use this information to help determine if one version of a bot is performing better than another version.',
        ),
      ),
    ]),
    activeContexts: v.intersect([
      ActiveContextsListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A list of active contexts for the session. A context can be set when an intent is fulfilled or by calling the <code>PostContent</code>, <code>PostText</code>, or <code>PutSession</code> operation.</p> <p>You can use a context to control the intents that can follow up an intent, or to modify the operation of your application.</p>',
        ),
      ),
    ]),
  }),
)

export type PostTextResponse = v.InferOutput<typeof PostTextResponseSchema>

export const PutSessionResponseSchema = v.partial(
  v.object({
    audioStream: v.intersect([
      BlobStreamSchema,
      v.pipe(v.any(), v.description('The audio version of the message to convey to the user.')),
    ]),
  }),
)

export type PutSessionResponse = v.InferOutput<typeof PutSessionResponseSchema>

export const AcceptSchema = v.string()

export type Accept = v.InferOutput<typeof AcceptSchema>

export const ActiveContextsStringSchema = v.string()

export type ActiveContextsString = v.InferOutput<typeof ActiveContextsStringSchema>

export const AttributesStringSchema = v.string()

export type AttributesString = v.InferOutput<typeof AttributesStringSchema>

export const DeleteSessionRequestSchema = v.partial(v.object({}))

export type DeleteSessionRequest = v.InferOutput<typeof DeleteSessionRequestSchema>

export const GetSessionRequestSchema = v.partial(v.object({}))

export type GetSessionRequest = v.InferOutput<typeof GetSessionRequestSchema>

export const HttpContentTypeSchema = v.string()

export type HttpContentType = v.InferOutput<typeof HttpContentTypeSchema>

export const ParameterNameSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100))

export type ParameterName = v.InferOutput<typeof ParameterNameSchema>

export const PostContentRequestSchema = v.object({
  inputStream: v.intersect([
    BlobStreamSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p> User input in PCM or Opus audio format or text format as described in the <code>Content-Type</code> HTTP header. </p> <p>You can stream audio data to Amazon Lex or you can create a local buffer that captures all of the audio data before sending. In general, you get better performance if you stream audio data rather than buffering the data locally.</p>',
      ),
    ),
  ]),
})

export type PostContentRequest = v.InferOutput<typeof PostContentRequestSchema>

export const SensitiveStringSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1366))

export type SensitiveString = v.InferOutput<typeof SensitiveStringSchema>

export const SensitiveStringUnboundedSchema = v.string()

export type SensitiveStringUnbounded = v.InferOutput<typeof SensitiveStringUnboundedSchema>

export const PostTextRequestSchema = v.object({
  sessionAttributes: v.optional(
    v.intersect([
      StringMapSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Application-specific information passed between Amazon Lex and a client application.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/lex/latest/dg/context-mgmt.html#context-mgmt-session-attribs">Setting Session Attributes</a>.</p>',
        ),
      ),
    ]),
  ),
  requestAttributes: v.optional(
    v.intersect([
      StringMapSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Request-specific information passed between Amazon Lex and a client application.</p> <p>The namespace <code>x-amz-lex:</code> is reserved for special attributes. Don\'t create any request attributes with the prefix <code>x-amz-lex:</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/lex/latest/dg/context-mgmt.html#context-mgmt-request-attribs">Setting Request Attributes</a>.</p>',
        ),
      ),
    ]),
  ),
  inputText: v.intersect([
    TextSchema,
    v.pipe(
      v.any(),
      v.description('The text that the user entered (Amazon Lex interprets this text).'),
    ),
  ]),
  activeContexts: v.optional(
    v.intersect([
      ActiveContextsListSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>A list of contexts active for the request. A context can be activated when a previous intent is fulfilled, or by including the context in the request,</p> <p>If you don't specify a list of contexts, Amazon Lex will use the current list of contexts for the session. If you specify an empty list, all contexts for the session are cleared.</p>",
        ),
      ),
    ]),
  ),
})

export type PostTextRequest = v.InferOutput<typeof PostTextRequestSchema>

export const PutSessionRequestSchema = v.partial(
  v.object({
    sessionAttributes: v.intersect([
      StringMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'Map of key/value pairs representing the session-specific context information. It contains application information passed between Amazon Lex and a client application.',
        ),
      ),
    ]),
    dialogAction: v.intersect([
      DialogActionSchema,
      v.pipe(
        v.any(),
        v.description('Sets the next action that the bot should take to fulfill the conversation.'),
      ),
    ]),
    recentIntentSummaryView: v.intersect([
      IntentSummaryListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A summary of the recent intents for the bot. You can use the intent summary view to set a checkpoint label on an intent and modify attributes of intents. You can also use it to remove or add intent summary objects to the list.</p> <p>An intent that you modify or add to the list must make sense for the bot. For example, the intent name must be valid for the bot. You must provide valid values for:</p> <ul> <li> <p> <code>intentName</code> </p> </li> <li> <p>slot names</p> </li> <li> <p> <code>slotToElict</code> </p> </li> </ul> <p>If you send the <code>recentIntentSummaryView</code> parameter in a <code>PutSession</code> request, the contents of the new summary view replaces the old summary view. For example, if a <code>GetSession</code> request returns three intents in the summary view and you call <code>PutSession</code> with one intent in the summary view, the next call to <code>GetSession</code> will only return one intent.</p>',
        ),
      ),
    ]),
    activeContexts: v.intersect([
      ActiveContextsListSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>A list of contexts active for the request. A context can be activated when a previous intent is fulfilled, or by including the context in the request,</p> <p>If you don't specify a list of contexts, Amazon Lex will use the current list of contexts for the session. If you specify an empty list, all contexts for the session are cleared.</p>",
        ),
      ),
    ]),
  }),
)

export type PutSessionRequest = v.InferOutput<typeof PutSessionRequestSchema>

export const XAmzContentSha256ParamsSchema = v.string()
export const XAmzDateParamsSchema = v.string()
export const XAmzAlgorithmParamsSchema = v.string()
export const XAmzCredentialParamsSchema = v.string()
export const XAmzSecurityTokenParamsSchema = v.string()
export const XAmzSignatureParamsSchema = v.string()
export const XAmzSignedHeadersParamsSchema = v.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postBotBotNameAliasBotAliasUserUserIdSessionHandler = defineHandler({
  param: v.object({
    botName: v.string(),
    botAlias: v.string(),
    userId: v.pipe(
      v.string(),
      v.regex(/[0-9a-zA-Z._:-]+/),
      v.minCodePoints(2),
      v.maxCodePoints(100),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
      accept: v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      sessionAttributes: v.pipe(
        v.record(v.string(), StringSchema),
        v.description(
          'Map of key/value pairs representing the session-specific context information. It contains application information passed between Amazon Lex and a client application.',
        ),
      ),
      dialogAction: v.pipe(
        v.partial(
          v.object({
            type: v.intersect([
              DialogActionTypeSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>The next action that the bot should take in its interaction with the user. The possible values are:</p> <ul> <li> <p> <code>ConfirmIntent</code> - The next action is asking the user if the intent is complete and ready to be fulfilled. This is a yes/no question such as "Place the order?"</p> </li> <li> <p> <code>Close</code> - Indicates that the there will not be a response from the user. For example, the statement "Your order has been placed" does not require a response.</p> </li> <li> <p> <code>Delegate</code> - The next action is determined by Amazon Lex.</p> </li> <li> <p> <code>ElicitIntent</code> - The next action is to determine the intent that the user wants to fulfill.</p> </li> <li> <p> <code>ElicitSlot</code> - The next action is to elicit a slot value from the user.</p> </li> </ul>',
                ),
              ),
            ]),
            intentName: v.intersect([
              IntentNameSchema,
              v.pipe(v.any(), v.description('The name of the intent.')),
            ]),
            slots: v.intersect([
              StringMapSchema,
              v.pipe(
                v.any(),
                v.description('Map of the slots that have been gathered and their values. '),
              ),
            ]),
            slotToElicit: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description('The name of the slot that should be elicited from the user.'),
              ),
            ]),
            fulfillmentState: v.intersect([
              FulfillmentStateSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>The fulfillment state of the intent. The possible values are:</p> <ul> <li> <p> <code>Failed</code> - The Lambda function associated with the intent failed to fulfill the intent.</p> </li> <li> <p> <code>Fulfilled</code> - The intent has fulfilled by the Lambda function associated with the intent. </p> </li> <li> <p> <code>ReadyForFulfillment</code> - All of the information necessary for the intent is present and the intent ready to be fulfilled by the client application.</p> </li> </ul>',
                ),
              ),
            ]),
            message: v.intersect([
              TextSchema,
              v.pipe(
                v.any(),
                v.description(
                  "The message that should be shown to the user. If you don't specify a message, Amazon Lex will use the message configured for the intent.",
                ),
              ),
            ]),
            messageFormat: v.intersect([
              MessageFormatTypeSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<ul> <li> <p> <code>PlainText</code> - The message contains plain UTF-8 text.</p> </li> <li> <p> <code>CustomPayload</code> - The message is a custom format for the client.</p> </li> <li> <p> <code>SSML</code> - The message contains text formatted for voice output.</p> </li> <li> <p> <code>Composite</code> - The message contains an escaped JSON object containing one or more messages. For more information, see <a href="https://docs.aws.amazon.com/lex/latest/dg/howitworks-manage-prompts.html">Message Groups</a>. </p> </li> </ul>',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'Describes the next action that the bot should take in its interaction with the user and provides information about the context in which the action takes place. Use the <code>DialogAction</code> data type to set the interaction to a specific state, or to return the interaction to a previous state.',
        ),
      ),
      recentIntentSummaryView: v.pipe(
        v.pipe(v.array(IntentSummarySchema), v.minLength(0), v.maxLength(3)),
        v.description(
          '<p>A summary of the recent intents for the bot. You can use the intent summary view to set a checkpoint label on an intent and modify attributes of intents. You can also use it to remove or add intent summary objects to the list.</p> <p>An intent that you modify or add to the list must make sense for the bot. For example, the intent name must be valid for the bot. You must provide valid values for:</p> <ul> <li> <p> <code>intentName</code> </p> </li> <li> <p>slot names</p> </li> <li> <p> <code>slotToElict</code> </p> </li> </ul> <p>If you send the <code>recentIntentSummaryView</code> parameter in a <code>PutSession</code> request, the contents of the new summary view replaces the old summary view. For example, if a <code>GetSession</code> request returns three intents in the summary view and you call <code>PutSession</code> with one intent in the summary view, the next call to <code>GetSession</code> will only return one intent.</p>',
        ),
      ),
      activeContexts: v.pipe(
        v.pipe(v.array(ActiveContextSchema), v.minLength(0), v.maxLength(20)),
        v.description(
          "<p>A list of contexts active for the request. A context can be activated when a previous intent is fulfilled, or by including the context in the request,</p> <p>If you don't specify a list of contexts, Amazon Lex will use the current list of contexts for the session. If you specify an empty list, all contexts for the session are cleared.</p>",
        ),
      ),
    }),
  ),
  response: PutSessionResponseSchema,
})

export const deleteBotBotNameAliasBotAliasUserUserIdSessionHandler = defineHandler({
  param: v.object({
    botName: v.string(),
    botAlias: v.string(),
    userId: v.pipe(
      v.string(),
      v.regex(/[0-9a-zA-Z._:-]+/),
      v.minCodePoints(2),
      v.maxCodePoints(100),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DeleteSessionResponseSchema,
})

export const getBotBotNameAliasBotAliasUserUserIdSessionIndexHandler = defineHandler({
  param: v.object({
    botName: v.string(),
    botAlias: v.string(),
    userId: v.pipe(
      v.string(),
      v.regex(/[0-9a-zA-Z._:-]+/),
      v.minCodePoints(2),
      v.maxCodePoints(100),
    ),
  }),
  query: v.partial(
    v.object({
      checkpointLabelFilter: v.pipe(
        v.string(),
        v.regex(/[a-zA-Z0-9-]+/),
        v.minCodePoints(1),
        v.maxCodePoints(255),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetSessionResponseSchema,
})

export const postBotBotNameAliasBotAliasUserUserIdContentContentTypeHandler = defineHandler({
  param: v.object({
    botName: v.string(),
    botAlias: v.string(),
    userId: v.pipe(
      v.string(),
      v.regex(/[0-9a-zA-Z._:-]+/),
      v.minCodePoints(2),
      v.maxCodePoints(100),
    ),
  }),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-lex-session-attributes': v.optional(v.string()),
    'x-amz-lex-request-attributes': v.optional(v.string()),
    'content-type': v.string(),
    accept: v.optional(v.string()),
    'x-amz-lex-active-contexts': v.optional(v.string()),
  }),
  json: v.object({
    inputStream: v.pipe(
      v.string(),
      v.description(
        '<p> User input in PCM or Opus audio format or text format as described in the <code>Content-Type</code> HTTP header. </p> <p>You can stream audio data to Amazon Lex or you can create a local buffer that captures all of the audio data before sending. In general, you get better performance if you stream audio data rather than buffering the data locally.</p>',
      ),
    ),
  }),
  response: PostContentResponseSchema,
})

export const postBotBotNameAliasBotAliasUserUserIdTextHandler = defineHandler({
  param: v.object({
    botName: v.string(),
    botAlias: v.string(),
    userId: v.pipe(
      v.string(),
      v.regex(/[0-9a-zA-Z._:-]+/),
      v.minCodePoints(2),
      v.maxCodePoints(100),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    sessionAttributes: v.optional(
      v.pipe(
        v.record(v.string(), StringSchema),
        v.description(
          '<p>Application-specific information passed between Amazon Lex and a client application.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/lex/latest/dg/context-mgmt.html#context-mgmt-session-attribs">Setting Session Attributes</a>.</p>',
        ),
      ),
    ),
    requestAttributes: v.optional(
      v.pipe(
        v.record(v.string(), StringSchema),
        v.description(
          '<p>Request-specific information passed between Amazon Lex and a client application.</p> <p>The namespace <code>x-amz-lex:</code> is reserved for special attributes. Don\'t create any request attributes with the prefix <code>x-amz-lex:</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/lex/latest/dg/context-mgmt.html#context-mgmt-request-attribs">Setting Request Attributes</a>.</p>',
        ),
      ),
    ),
    inputText: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
      v.description('The text that the user entered (Amazon Lex interprets this text).'),
    ),
    activeContexts: v.optional(
      v.pipe(
        v.pipe(v.array(ActiveContextSchema), v.minLength(0), v.maxLength(20)),
        v.description(
          "<p>A list of contexts active for the request. A context can be activated when a previous intent is fulfilled, or by including the context in the request,</p> <p>If you don't specify a list of contexts, Amazon Lex will use the current list of contexts for the session. If you specify an empty list, all contexts for the session are cleared.</p>",
        ),
      ),
    ),
  }),
  response: PostTextResponseSchema,
})
