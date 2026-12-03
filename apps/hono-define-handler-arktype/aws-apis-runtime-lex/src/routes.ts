import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const BotNameSchema = type('string')

export type BotName = typeof BotNameSchema.infer

export const BotAliasSchema = type('string')

export type BotAlias = typeof BotAliasSchema.infer

export const UserIdSchema = type('string')
  .and(/[0-9a-zA-Z._:-]+/)
  .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type UserId = typeof UserIdSchema.infer

export const StringSchema = type('string')

export type String = typeof StringSchema.infer

export const DeleteSessionResponseSchema = type({
  'botName?': type(BotNameSchema).and(
    type('unknown').describe('The name of the bot associated with the session data.'),
  ),
  'botAlias?': type(BotAliasSchema).and(
    type('unknown').describe('The alias in use for the bot associated with the session data.'),
  ),
  'userId?': type(UserIdSchema).and(
    type('unknown').describe('The ID of the client application user.'),
  ),
  'sessionId?': type(StringSchema).and(
    type('unknown').describe('The unique identifier for the session.'),
  ),
})

export type DeleteSessionResponse = typeof DeleteSessionResponseSchema.infer

export const NotFoundExceptionSchema = type('unknown')

export type NotFoundException = typeof NotFoundExceptionSchema.infer

export const BadRequestExceptionSchema = type('unknown')

export type BadRequestException = typeof BadRequestExceptionSchema.infer

export const LimitExceededExceptionSchema = type('unknown')

export type LimitExceededException = typeof LimitExceededExceptionSchema.infer

export const InternalFailureExceptionSchema = type('unknown')

export type InternalFailureException = typeof InternalFailureExceptionSchema.infer

export const ConflictExceptionSchema = type('unknown')

export type ConflictException = typeof ConflictExceptionSchema.infer

export const IntentNameSchema = type('string')

export type IntentName = typeof IntentNameSchema.infer

export const IntentSummaryCheckpointLabelSchema = type('string')
  .and(/[a-zA-Z0-9-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type IntentSummaryCheckpointLabel = typeof IntentSummaryCheckpointLabelSchema.infer

export const StringMapSchema = type({ '[string]': StringSchema })

export type StringMap = typeof StringMapSchema.infer

export const ConfirmationStatusSchema = type("'None' | 'Confirmed' | 'Denied'")

export type ConfirmationStatus = typeof ConfirmationStatusSchema.infer

export const DialogActionTypeSchema = type(
  "'ElicitIntent' | 'ConfirmIntent' | 'ElicitSlot' | 'Close' | 'Delegate'",
)

export type DialogActionType = typeof DialogActionTypeSchema.infer

export const FulfillmentStateSchema = type("'Fulfilled' | 'Failed' | 'ReadyForFulfillment'")

export type FulfillmentState = typeof FulfillmentStateSchema.infer

export const IntentSummarySchema = type({
  'intentName?': type(IntentNameSchema).and(type('unknown').describe('The name of the intent.')),
  'checkpointLabel?': type(IntentSummaryCheckpointLabelSchema).and(
    type('unknown').describe(
      '<p>A user-defined label that identifies a particular intent. You can use this label to return to a previous intent. </p> <p>Use the <code>checkpointLabelFilter</code> parameter of the <code>GetSessionRequest</code> operation to filter the intents returned by the operation to those with only the specified label.</p>',
    ),
  ),
  'slots?': type(StringMapSchema).and(
    type('unknown').describe('Map of the slots that have been gathered and their values. '),
  ),
  'confirmationStatus?': type(ConfirmationStatusSchema).and(
    type('unknown').describe(
      '<p>The status of the intent after the user responds to the confirmation prompt. If the user confirms the intent, Amazon Lex sets this field to <code>Confirmed</code>. If the user denies the intent, Amazon Lex sets this value to <code>Denied</code>. The possible values are:</p> <ul> <li> <p> <code>Confirmed</code> - The user has responded "Yes" to the confirmation prompt, confirming that the intent is complete and that it is ready to be fulfilled.</p> </li> <li> <p> <code>Denied</code> - The user has responded "No" to the confirmation prompt.</p> </li> <li> <p> <code>None</code> - The user has never been prompted for confirmation; or, the user was prompted but did not confirm or deny the prompt.</p> </li> </ul>',
    ),
  ),
  dialogActionType: type(DialogActionTypeSchema).and(
    type('unknown').describe(
      '<p>The next action that the bot should take in its interaction with the user. The possible values are:</p> <ul> <li> <p> <code>ConfirmIntent</code> - The next action is asking the user if the intent is complete and ready to be fulfilled. This is a yes/no question such as "Place the order?"</p> </li> <li> <p> <code>Close</code> - Indicates that the there will not be a response from the user. For example, the statement "Your order has been placed" does not require a response.</p> </li> <li> <p> <code>ElicitIntent</code> - The next action is to determine the intent that the user wants to fulfill.</p> </li> <li> <p> <code>ElicitSlot</code> - The next action is to elicit a slot value from the user.</p> </li> </ul>',
    ),
  ),
  'fulfillmentState?': type(FulfillmentStateSchema).and(
    type('unknown').describe(
      '<p>The fulfillment state of the intent. The possible values are:</p> <ul> <li> <p> <code>Failed</code> - The Lambda function associated with the intent failed to fulfill the intent.</p> </li> <li> <p> <code>Fulfilled</code> - The intent has fulfilled by the Lambda function associated with the intent. </p> </li> <li> <p> <code>ReadyForFulfillment</code> - All of the information necessary for the intent is present and the intent ready to be fulfilled by the client application.</p> </li> </ul>',
    ),
  ),
  'slotToElicit?': type(StringSchema).and(
    type('unknown').describe(
      'The next slot to elicit from the user. If there is not slot to elicit, the field is blank.',
    ),
  ),
}).describe(
  'Provides information about the state of an intent. You can use this information to get the current state of an intent so that you can process the intent, or so that you can return the intent to its previous state.',
)

export type IntentSummary = typeof IntentSummarySchema.infer

export const IntentSummaryListSchema = type(type(IntentSummarySchema).array()).and(
  type('0 <= unknown[] <= 3'),
)

export type IntentSummaryList = typeof IntentSummaryListSchema.infer

export const TextSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type Text = typeof TextSchema.infer

export const MessageFormatTypeSchema = type("'PlainText' | 'CustomPayload' | 'SSML' | 'Composite'")

export type MessageFormatType = typeof MessageFormatTypeSchema.infer

export const DialogActionSchema = type({
  type: type(DialogActionTypeSchema).and(
    type('unknown').describe(
      '<p>The next action that the bot should take in its interaction with the user. The possible values are:</p> <ul> <li> <p> <code>ConfirmIntent</code> - The next action is asking the user if the intent is complete and ready to be fulfilled. This is a yes/no question such as "Place the order?"</p> </li> <li> <p> <code>Close</code> - Indicates that the there will not be a response from the user. For example, the statement "Your order has been placed" does not require a response.</p> </li> <li> <p> <code>Delegate</code> - The next action is determined by Amazon Lex.</p> </li> <li> <p> <code>ElicitIntent</code> - The next action is to determine the intent that the user wants to fulfill.</p> </li> <li> <p> <code>ElicitSlot</code> - The next action is to elicit a slot value from the user.</p> </li> </ul>',
    ),
  ),
  'intentName?': type(IntentNameSchema).and(type('unknown').describe('The name of the intent.')),
  'slots?': type(StringMapSchema).and(
    type('unknown').describe('Map of the slots that have been gathered and their values. '),
  ),
  'slotToElicit?': type(StringSchema).and(
    type('unknown').describe('The name of the slot that should be elicited from the user.'),
  ),
  'fulfillmentState?': type(FulfillmentStateSchema).and(
    type('unknown').describe(
      '<p>The fulfillment state of the intent. The possible values are:</p> <ul> <li> <p> <code>Failed</code> - The Lambda function associated with the intent failed to fulfill the intent.</p> </li> <li> <p> <code>Fulfilled</code> - The intent has fulfilled by the Lambda function associated with the intent. </p> </li> <li> <p> <code>ReadyForFulfillment</code> - All of the information necessary for the intent is present and the intent ready to be fulfilled by the client application.</p> </li> </ul>',
    ),
  ),
  'message?': type(TextSchema).and(
    type('unknown').describe(
      "The message that should be shown to the user. If you don't specify a message, Amazon Lex will use the message configured for the intent.",
    ),
  ),
  'messageFormat?': type(MessageFormatTypeSchema).and(
    type('unknown').describe(
      '<ul> <li> <p> <code>PlainText</code> - The message contains plain UTF-8 text.</p> </li> <li> <p> <code>CustomPayload</code> - The message is a custom format for the client.</p> </li> <li> <p> <code>SSML</code> - The message contains text formatted for voice output.</p> </li> <li> <p> <code>Composite</code> - The message contains an escaped JSON object containing one or more messages. For more information, see <a href="https://docs.aws.amazon.com/lex/latest/dg/howitworks-manage-prompts.html">Message Groups</a>. </p> </li> </ul>',
    ),
  ),
}).describe(
  'Describes the next action that the bot should take in its interaction with the user and provides information about the context in which the action takes place. Use the <code>DialogAction</code> data type to set the interaction to a specific state, or to return the interaction to a previous state.',
)

export type DialogAction = typeof DialogActionSchema.infer

export const ActiveContextNameSchema = type('string')
  .and(/^([A-Za-z]_?)+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type ActiveContextName = typeof ActiveContextNameSchema.infer

export const ActiveContextTimeToLiveInSecondsSchema = type(
  'number.integer >= 5 & number.integer <= 86400',
)

export type ActiveContextTimeToLiveInSeconds = typeof ActiveContextTimeToLiveInSecondsSchema.infer

export const ActiveContextTurnsToLiveSchema = type('number.integer >= 1 & number.integer <= 20')

export type ActiveContextTurnsToLive = typeof ActiveContextTurnsToLiveSchema.infer

export const ActiveContextTimeToLiveSchema = type({
  'timeToLiveInSeconds?': type(ActiveContextTimeToLiveInSecondsSchema).and(
    type('unknown').describe(
      'The number of seconds that the context should be active after it is first sent in a <code>PostContent</code> or <code>PostText</code> response. You can set the value between 5 and 86,400 seconds (24 hours).',
    ),
  ),
  'turnsToLive?': type(ActiveContextTurnsToLiveSchema).and(
    type('unknown').describe(
      'The number of conversation turns that the context should be active. A conversation turn is one <code>PostContent</code> or <code>PostText</code> request and the corresponding response from Amazon Lex.',
    ),
  ),
}).describe('The length of time or number of turns that a context remains active.')

export type ActiveContextTimeToLive = typeof ActiveContextTimeToLiveSchema.infer

export const ActiveContextParametersMapSchema = type({ '[string]': TextSchema })

export type ActiveContextParametersMap = typeof ActiveContextParametersMapSchema.infer

export const ActiveContextSchema = type({
  name: type(ActiveContextNameSchema).and(type('unknown').describe('The name of the context.')),
  timeToLive: type(ActiveContextTimeToLiveSchema).and(
    type('unknown').describe(
      'The length of time or number of turns that a context remains active.',
    ),
  ),
  parameters: type(ActiveContextParametersMapSchema).and(
    type('unknown').describe(
      'State variables for the current context. You can use these values as default values for slots in subsequent events.',
    ),
  ),
}).describe(
  'A context is a variable that contains information about the current state of the conversation between a user and Amazon Lex. Context can be set automatically by Amazon Lex when an intent is fulfilled, or it can be set at runtime using the <code>PutContent</code>, <code>PutText</code>, or <code>PutSession</code> operation.',
)

export type ActiveContext = typeof ActiveContextSchema.infer

export const ActiveContextsListSchema = type(type(ActiveContextSchema).array()).and(
  type('0 <= unknown[] <= 20'),
)

export type ActiveContextsList = typeof ActiveContextsListSchema.infer

export const GetSessionResponseSchema = type({
  'recentIntentSummaryView?': type(IntentSummaryListSchema).and(
    type('unknown').describe(
      '<p>An array of information about the intents used in the session. The array can contain a maximum of three summaries. If more than three intents are used in the session, the <code>recentIntentSummaryView</code> operation contains information about the last three intents used.</p> <p>If you set the <code>checkpointLabelFilter</code> parameter in the request, the array contains only the intents with the specified label.</p>',
    ),
  ),
  'sessionAttributes?': type(StringMapSchema).and(
    type('unknown').describe(
      'Map of key/value pairs representing the session-specific context information. It contains application information passed between Amazon Lex and a client application.',
    ),
  ),
  'sessionId?': type(StringSchema).and(
    type('unknown').describe('A unique identifier for the session.'),
  ),
  'dialogAction?': type(DialogActionSchema).and(
    type('unknown').describe('Describes the current state of the bot.'),
  ),
  'activeContexts?': type(ActiveContextsListSchema).and(
    type('unknown').describe(
      '<p>A list of active contexts for the session. A context can be set when an intent is fulfilled or by calling the <code>PostContent</code>, <code>PostText</code>, or <code>PutSession</code> operation.</p> <p>You can use a context to control the intents that can follow up an intent, or to modify the operation of your application.</p>',
    ),
  ),
})

export type GetSessionResponse = typeof GetSessionResponseSchema.infer

export const BlobStreamSchema = type('string')

export type BlobStream = typeof BlobStreamSchema.infer

export const PostContentResponseSchema = type({
  'audioStream?': type(BlobStreamSchema).and(
    type('unknown').describe(
      'The prompt (or statement) to convey to the user. This is based on the bot configuration and context. For example, if Amazon Lex did not understand the user intent, it sends the <code>clarificationPrompt</code> configured for the bot. If the intent requires confirmation before taking the fulfillment action, it sends the <code>confirmationPrompt</code>. Another example: Suppose that the Lambda function successfully fulfilled the intent, and sent a message to convey to the user. Then Amazon Lex sends that message in the response. ',
    ),
  ),
})

export type PostContentResponse = typeof PostContentResponseSchema.infer

export const UnsupportedMediaTypeExceptionSchema = type('unknown')

export type UnsupportedMediaTypeException = typeof UnsupportedMediaTypeExceptionSchema.infer

export const NotAcceptableExceptionSchema = type('unknown')

export type NotAcceptableException = typeof NotAcceptableExceptionSchema.infer

export const RequestTimeoutExceptionSchema = type('unknown')

export type RequestTimeoutException = typeof RequestTimeoutExceptionSchema.infer

export const DependencyFailedExceptionSchema = type('unknown')

export type DependencyFailedException = typeof DependencyFailedExceptionSchema.infer

export const BadGatewayExceptionSchema = type('unknown')

export type BadGatewayException = typeof BadGatewayExceptionSchema.infer

export const LoopDetectedExceptionSchema = type('unknown')

export type LoopDetectedException = typeof LoopDetectedExceptionSchema.infer

export const DoubleSchema = type('number')

export type Double = typeof DoubleSchema.infer

export const IntentConfidenceSchema = type({
  'score?': type(DoubleSchema).and(
    type('unknown').describe(
      "A score that indicates how confident Amazon Lex is that an intent satisfies the user's intent. Ranges between 0.00 and 1.00. Higher scores indicate higher confidence.",
    ),
  ),
}).describe(
  "Provides a score that indicates the confidence that Amazon Lex has that an intent is the one that satisfies the user's intent.",
)

export type IntentConfidence = typeof IntentConfidenceSchema.infer

export const PredictedIntentSchema = type({
  'intentName?': type(IntentNameSchema).and(
    type('unknown').describe(
      "The name of the intent that Amazon Lex suggests satisfies the user's intent.",
    ),
  ),
  'nluIntentConfidence?': type(IntentConfidenceSchema).and(
    type('unknown').describe(
      "Indicates how confident Amazon Lex is that an intent satisfies the user's intent.",
    ),
  ),
  'slots?': type(StringMapSchema).and(
    type('unknown').describe('The slot and slot values associated with the predicted intent.'),
  ),
}).describe(
  "An intent that Amazon Lex suggests satisfies the user's intent. Includes the name of the intent, the confidence that Amazon Lex has that the user's intent is satisfied, and the slots defined for the intent.",
)

export type PredictedIntent = typeof PredictedIntentSchema.infer

export const IntentListSchema = type(type(PredictedIntentSchema).array()).and(
  type('unknown[] <= 4'),
)

export type IntentList = typeof IntentListSchema.infer

export const SentimentLabelSchema = type('string')

export type SentimentLabel = typeof SentimentLabelSchema.infer

export const SentimentScoreSchema = type('string')

export type SentimentScore = typeof SentimentScoreSchema.infer

export const SentimentResponseSchema = type({
  'sentimentLabel?': type(SentimentLabelSchema).and(
    type('unknown').describe(
      'The inferred sentiment that Amazon Comprehend has the highest confidence in.',
    ),
  ),
  'sentimentScore?': type(SentimentScoreSchema).and(
    type('unknown').describe('The likelihood that the sentiment was correctly inferred.'),
  ),
}).describe(
  '<p>The sentiment expressed in an utterance.</p> <p>When the bot is configured to send utterances to Amazon Comprehend for sentiment analysis, this field structure contains the result of the analysis.</p>',
)

export type SentimentResponse = typeof SentimentResponseSchema.infer

export const DialogStateSchema = type(
  "'ElicitIntent' | 'ConfirmIntent' | 'ElicitSlot' | 'Fulfilled' | 'ReadyForFulfillment' | 'Failed'",
)

export type DialogState = typeof DialogStateSchema.infer

export const ContentTypeSchema = type("'application/vnd.amazonaws.card.generic'")

export type ContentType = typeof ContentTypeSchema.infer

export const StringWithLengthSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))

export type StringWithLength = typeof StringWithLengthSchema.infer

export const StringUrlWithLengthSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type StringUrlWithLength = typeof StringUrlWithLengthSchema.infer

export const ButtonTextStringWithLengthSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters'))

export type ButtonTextStringWithLength = typeof ButtonTextStringWithLengthSchema.infer

export const ButtonValueStringWithLengthSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))

export type ButtonValueStringWithLength = typeof ButtonValueStringWithLengthSchema.infer

export const ButtonSchema = type({
  text: type(ButtonTextStringWithLengthSchema).and(
    type('unknown').describe('Text that is visible to the user on the button.'),
  ),
  value: type(ButtonValueStringWithLengthSchema).and(
    type('unknown').describe(
      'The value sent to Amazon Lex when a user chooses the button. For example, consider button text "NYC." When the user chooses the button, the value sent can be "New York City."',
    ),
  ),
}).describe('Represents an option to be shown on the client platform (Facebook, Slack, etc.)')

export type Button = typeof ButtonSchema.infer

export const ListOfButtonsSchema = type(type(ButtonSchema).array()).and(type('0 <= unknown[] <= 5'))

export type ListOfButtons = typeof ListOfButtonsSchema.infer

export const GenericAttachmentSchema = type({
  'title?': type(StringWithLengthSchema).and(type('unknown').describe('The title of the option.')),
  'subTitle?': type(StringWithLengthSchema).and(
    type('unknown').describe('The subtitle shown below the title.'),
  ),
  'attachmentLinkUrl?': type(StringUrlWithLengthSchema).and(
    type('unknown').describe('The URL of an attachment to the response card.'),
  ),
  'imageUrl?': type(StringUrlWithLengthSchema).and(
    type('unknown').describe('The URL of an image that is displayed to the user.'),
  ),
  'buttons?': type(ListOfButtonsSchema).and(
    type('unknown').describe('The list of options to show to the user.'),
  ),
}).describe(
  'Represents an option rendered to the user when a prompt is shown. It could be an image, a button, a link, or text. ',
)

export type GenericAttachment = typeof GenericAttachmentSchema.infer

export const GenericAttachmentListSchema = type(type(GenericAttachmentSchema).array()).and(
  type('0 <= unknown[] <= 10'),
)

export type GenericAttachmentList = typeof GenericAttachmentListSchema.infer

export const ResponseCardSchema = type({
  'version?': type(StringSchema).and(
    type('unknown').describe('The version of the response card format.'),
  ),
  'contentType?': type(ContentTypeSchema).and(
    type('unknown').describe('The content type of the response.'),
  ),
  'genericAttachments?': type(GenericAttachmentListSchema).and(
    type('unknown').describe('An array of attachment objects representing options.'),
  ),
}).describe(
  'If you configure a response card when creating your bots, Amazon Lex substitutes the session attributes and slot values that are available, and then returns it. The response card can also come from a Lambda function ( <code>dialogCodeHook</code> and <code>fulfillmentActivity</code> on an intent).',
)

export type ResponseCard = typeof ResponseCardSchema.infer

export const BotVersionSchema = type('string')
  .and(/[0-9]+|\$LATEST/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type BotVersion = typeof BotVersionSchema.infer

export const PostTextResponseSchema = type({
  'intentName?': type(IntentNameSchema).and(
    type('unknown').describe('The current user intent that Amazon Lex is aware of.'),
  ),
  'nluIntentConfidence?': type(IntentConfidenceSchema).and(
    type('unknown').describe(
      '<p>Provides a score that indicates how confident Amazon Lex is that the returned intent is the one that matches the user\'s intent. The score is between 0.0 and 1.0. For more information, see <a href="https://docs.aws.amazon.com/lex/latest/dg/confidence-scores.html">Confidence Scores</a>.</p> <p>The score is a relative score, not an absolute score. The score may change based on improvements to Amazon Lex.</p>',
    ),
  ),
  'alternativeIntents?': type(IntentListSchema).and(
    type('unknown').describe(
      "<p>One to four alternative intents that may be applicable to the user's intent.</p> <p>Each alternative includes a score that indicates how confident Amazon Lex is that the intent matches the user's intent. The intents are sorted by the confidence score.</p>",
    ),
  ),
  'slots?': type(StringMapSchema).and(
    type('unknown').describe(
      "<p> The intent slots that Amazon Lex detected from the user input in the conversation. </p> <p>Amazon Lex creates a resolution list containing likely values for a slot. The value that it returns is determined by the <code>valueSelectionStrategy</code> selected when the slot type was created or updated. If <code>valueSelectionStrategy</code> is set to <code>ORIGINAL_VALUE</code>, the value provided by the user is returned, if the user value is similar to the slot values. If <code>valueSelectionStrategy</code> is set to <code>TOP_RESOLUTION</code> Amazon Lex returns the first value in the resolution list or, if there is no resolution list, null. If you don't specify a <code>valueSelectionStrategy</code>, the default is <code>ORIGINAL_VALUE</code>.</p>",
    ),
  ),
  'sessionAttributes?': type(StringMapSchema).and(
    type('unknown').describe(
      'A map of key-value pairs representing the session-specific context information.',
    ),
  ),
  'message?': type(TextSchema).and(
    type('unknown').describe(
      "<p>The message to convey to the user. The message can come from the bot's configuration or from a Lambda function.</p> <p>If the intent is not configured with a Lambda function, or if the Lambda function returned <code>Delegate</code> as the <code>dialogAction.type</code> its response, Amazon Lex decides on the next course of action and selects an appropriate message from the bot's configuration based on the current interaction context. For example, if Amazon Lex isn't able to understand user input, it uses a clarification prompt message.</p> <p>When you create an intent you can assign messages to groups. When messages are assigned to groups Amazon Lex returns one message from each group in the response. The message field is an escaped JSON string containing the messages. For more information about the structure of the JSON string returned, see <a>msg-prompts-formats</a>.</p> <p>If the Lambda function returns a message, Amazon Lex passes it to the client in its response.</p>",
    ),
  ),
  'sentimentResponse?': type(SentimentResponseSchema).and(
    type('unknown').describe(
      '<p>The sentiment expressed in and utterance.</p> <p>When the bot is configured to send utterances to Amazon Comprehend for sentiment analysis, this field contains the result of the analysis.</p>',
    ),
  ),
  'messageFormat?': type(MessageFormatTypeSchema).and(
    type('unknown').describe(
      '<p>The format of the response message. One of the following values:</p> <ul> <li> <p> <code>PlainText</code> - The message contains plain UTF-8 text.</p> </li> <li> <p> <code>CustomPayload</code> - The message is a custom format defined by the Lambda function.</p> </li> <li> <p> <code>SSML</code> - The message contains text formatted for voice output.</p> </li> <li> <p> <code>Composite</code> - The message contains an escaped JSON object containing one or more messages from the groups that messages were assigned to when the intent was created.</p> </li> </ul>',
    ),
  ),
  'dialogState?': type(DialogStateSchema).and(
    type('unknown').describe(
      '<p> Identifies the current state of the user interaction. Amazon Lex returns one of the following values as <code>dialogState</code>. The client can optionally use this information to customize the user interface. </p> <ul> <li> <p> <code>ElicitIntent</code> - Amazon Lex wants to elicit user intent. </p> <p>For example, a user might utter an intent ("I want to order a pizza"). If Amazon Lex cannot infer the user intent from this utterance, it will return this dialogState.</p> </li> <li> <p> <code>ConfirmIntent</code> - Amazon Lex is expecting a "yes" or "no" response. </p> <p> For example, Amazon Lex wants user confirmation before fulfilling an intent. </p> <p>Instead of a simple "yes" or "no," a user might respond with additional information. For example, "yes, but make it thick crust pizza" or "no, I want to order a drink". Amazon Lex can process such additional information (in these examples, update the crust type slot value, or change intent from OrderPizza to OrderDrink).</p> </li> <li> <p> <code>ElicitSlot</code> - Amazon Lex is expecting a slot value for the current intent. </p> <p>For example, suppose that in the response Amazon Lex sends this message: "What size pizza would you like?". A user might reply with the slot value (e.g., "medium"). The user might also provide additional information in the response (e.g., "medium thick crust pizza"). Amazon Lex can process such additional information appropriately. </p> </li> <li> <p> <code>Fulfilled</code> - Conveys that the Lambda function configured for the intent has successfully fulfilled the intent. </p> </li> <li> <p> <code>ReadyForFulfillment</code> - Conveys that the client has to fulfill the intent. </p> </li> <li> <p> <code>Failed</code> - Conveys that the conversation with the user failed. </p> <p> This can happen for various reasons including that the user did not provide an appropriate response to prompts from the service (you can configure how many times Amazon Lex can prompt a user for specific information), or the Lambda function failed to fulfill the intent. </p> </li> </ul>',
    ),
  ),
  'slotToElicit?': type(StringSchema).and(
    type('unknown').describe(
      'If the <code>dialogState</code> value is <code>ElicitSlot</code>, returns the name of the slot for which Amazon Lex is eliciting a value. ',
    ),
  ),
  'responseCard?': type(ResponseCardSchema).and(
    type('unknown').describe(
      'Represents the options that the user has to respond to the current prompt. Response Card can come from the bot configuration (in the Amazon Lex console, choose the settings button next to a slot) or from a code hook (Lambda function). ',
    ),
  ),
  'sessionId?': type(StringSchema).and(
    type('unknown').describe('A unique identifier for the session.'),
  ),
  'botVersion?': type(BotVersionSchema).and(
    type('unknown').describe(
      'The version of the bot that responded to the conversation. You can use this information to help determine if one version of a bot is performing better than another version.',
    ),
  ),
  'activeContexts?': type(ActiveContextsListSchema).and(
    type('unknown').describe(
      '<p>A list of active contexts for the session. A context can be set when an intent is fulfilled or by calling the <code>PostContent</code>, <code>PostText</code>, or <code>PutSession</code> operation.</p> <p>You can use a context to control the intents that can follow up an intent, or to modify the operation of your application.</p>',
    ),
  ),
})

export type PostTextResponse = typeof PostTextResponseSchema.infer

export const PutSessionResponseSchema = type({
  'audioStream?': type(BlobStreamSchema).and(
    type('unknown').describe('The audio version of the message to convey to the user.'),
  ),
})

export type PutSessionResponse = typeof PutSessionResponseSchema.infer

export const AcceptSchema = type('string')

export type Accept = typeof AcceptSchema.infer

export const ActiveContextsStringSchema = type('string')

export type ActiveContextsString = typeof ActiveContextsStringSchema.infer

export const AttributesStringSchema = type('string')

export type AttributesString = typeof AttributesStringSchema.infer

export const DeleteSessionRequestSchema = type({})

export type DeleteSessionRequest = typeof DeleteSessionRequestSchema.infer

export const GetSessionRequestSchema = type({})

export type GetSessionRequest = typeof GetSessionRequestSchema.infer

export const HttpContentTypeSchema = type('string')

export type HttpContentType = typeof HttpContentTypeSchema.infer

export const ParameterNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type ParameterName = typeof ParameterNameSchema.infer

export const PostContentRequestSchema = type({
  inputStream: type(BlobStreamSchema).and(
    type('unknown').describe(
      '<p> User input in PCM or Opus audio format or text format as described in the <code>Content-Type</code> HTTP header. </p> <p>You can stream audio data to Amazon Lex or you can create a local buffer that captures all of the audio data before sending. In general, you get better performance if you stream audio data rather than buffering the data locally.</p>',
    ),
  ),
})

export type PostContentRequest = typeof PostContentRequestSchema.infer

export const SensitiveStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1366 || ctx.mustBe('at most 1366 characters'))

export type SensitiveString = typeof SensitiveStringSchema.infer

export const SensitiveStringUnboundedSchema = type('string')

export type SensitiveStringUnbounded = typeof SensitiveStringUnboundedSchema.infer

export const PostTextRequestSchema = type({
  'sessionAttributes?': type(StringMapSchema).and(
    type('unknown').describe(
      '<p>Application-specific information passed between Amazon Lex and a client application.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/lex/latest/dg/context-mgmt.html#context-mgmt-session-attribs">Setting Session Attributes</a>.</p>',
    ),
  ),
  'requestAttributes?': type(StringMapSchema).and(
    type('unknown').describe(
      '<p>Request-specific information passed between Amazon Lex and a client application.</p> <p>The namespace <code>x-amz-lex:</code> is reserved for special attributes. Don\'t create any request attributes with the prefix <code>x-amz-lex:</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/lex/latest/dg/context-mgmt.html#context-mgmt-request-attribs">Setting Request Attributes</a>.</p>',
    ),
  ),
  inputText: type(TextSchema).and(
    type('unknown').describe('The text that the user entered (Amazon Lex interprets this text).'),
  ),
  'activeContexts?': type(ActiveContextsListSchema).and(
    type('unknown').describe(
      "<p>A list of contexts active for the request. A context can be activated when a previous intent is fulfilled, or by including the context in the request,</p> <p>If you don't specify a list of contexts, Amazon Lex will use the current list of contexts for the session. If you specify an empty list, all contexts for the session are cleared.</p>",
    ),
  ),
})

export type PostTextRequest = typeof PostTextRequestSchema.infer

export const PutSessionRequestSchema = type({
  'sessionAttributes?': type(StringMapSchema).and(
    type('unknown').describe(
      'Map of key/value pairs representing the session-specific context information. It contains application information passed between Amazon Lex and a client application.',
    ),
  ),
  'dialogAction?': type(DialogActionSchema).and(
    type('unknown').describe(
      'Sets the next action that the bot should take to fulfill the conversation.',
    ),
  ),
  'recentIntentSummaryView?': type(IntentSummaryListSchema).and(
    type('unknown').describe(
      '<p>A summary of the recent intents for the bot. You can use the intent summary view to set a checkpoint label on an intent and modify attributes of intents. You can also use it to remove or add intent summary objects to the list.</p> <p>An intent that you modify or add to the list must make sense for the bot. For example, the intent name must be valid for the bot. You must provide valid values for:</p> <ul> <li> <p> <code>intentName</code> </p> </li> <li> <p>slot names</p> </li> <li> <p> <code>slotToElict</code> </p> </li> </ul> <p>If you send the <code>recentIntentSummaryView</code> parameter in a <code>PutSession</code> request, the contents of the new summary view replaces the old summary view. For example, if a <code>GetSession</code> request returns three intents in the summary view and you call <code>PutSession</code> with one intent in the summary view, the next call to <code>GetSession</code> will only return one intent.</p>',
    ),
  ),
  'activeContexts?': type(ActiveContextsListSchema).and(
    type('unknown').describe(
      "<p>A list of contexts active for the request. A context can be activated when a previous intent is fulfilled, or by including the context in the request,</p> <p>If you don't specify a list of contexts, Amazon Lex will use the current list of contexts for the session. If you specify an empty list, all contexts for the session are cleared.</p>",
    ),
  ),
})

export type PutSessionRequest = typeof PutSessionRequestSchema.infer

export const XAmzContentSha256ParamsSchema = type('string')
export const XAmzDateParamsSchema = type('string')
export const XAmzAlgorithmParamsSchema = type('string')
export const XAmzCredentialParamsSchema = type('string')
export const XAmzSecurityTokenParamsSchema = type('string')
export const XAmzSignatureParamsSchema = type('string')
export const XAmzSignedHeadersParamsSchema = type('string')

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postBotBotNameAliasBotAliasUserUserIdSessionHandler = defineHandler({
  param: {
    '~standard': type({
      botName: 'string',
      botAlias: 'string',
      userId: type('string')
        .and(/[0-9a-zA-Z._:-]+/)
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'accept?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'sessionAttributes?': type({ '[string]': StringSchema }).describe(
        'Map of key/value pairs representing the session-specific context information. It contains application information passed between Amazon Lex and a client application.',
      ),
      'dialogAction?': type({
        'type?': type(DialogActionTypeSchema).and(
          type('unknown').describe(
            '<p>The next action that the bot should take in its interaction with the user. The possible values are:</p> <ul> <li> <p> <code>ConfirmIntent</code> - The next action is asking the user if the intent is complete and ready to be fulfilled. This is a yes/no question such as "Place the order?"</p> </li> <li> <p> <code>Close</code> - Indicates that the there will not be a response from the user. For example, the statement "Your order has been placed" does not require a response.</p> </li> <li> <p> <code>Delegate</code> - The next action is determined by Amazon Lex.</p> </li> <li> <p> <code>ElicitIntent</code> - The next action is to determine the intent that the user wants to fulfill.</p> </li> <li> <p> <code>ElicitSlot</code> - The next action is to elicit a slot value from the user.</p> </li> </ul>',
          ),
        ),
        'intentName?': type(IntentNameSchema).and(
          type('unknown').describe('The name of the intent.'),
        ),
        'slots?': type(StringMapSchema).and(
          type('unknown').describe('Map of the slots that have been gathered and their values. '),
        ),
        'slotToElicit?': type(StringSchema).and(
          type('unknown').describe('The name of the slot that should be elicited from the user.'),
        ),
        'fulfillmentState?': type(FulfillmentStateSchema).and(
          type('unknown').describe(
            '<p>The fulfillment state of the intent. The possible values are:</p> <ul> <li> <p> <code>Failed</code> - The Lambda function associated with the intent failed to fulfill the intent.</p> </li> <li> <p> <code>Fulfilled</code> - The intent has fulfilled by the Lambda function associated with the intent. </p> </li> <li> <p> <code>ReadyForFulfillment</code> - All of the information necessary for the intent is present and the intent ready to be fulfilled by the client application.</p> </li> </ul>',
          ),
        ),
        'message?': type(TextSchema).and(
          type('unknown').describe(
            "The message that should be shown to the user. If you don't specify a message, Amazon Lex will use the message configured for the intent.",
          ),
        ),
        'messageFormat?': type(MessageFormatTypeSchema).and(
          type('unknown').describe(
            '<ul> <li> <p> <code>PlainText</code> - The message contains plain UTF-8 text.</p> </li> <li> <p> <code>CustomPayload</code> - The message is a custom format for the client.</p> </li> <li> <p> <code>SSML</code> - The message contains text formatted for voice output.</p> </li> <li> <p> <code>Composite</code> - The message contains an escaped JSON object containing one or more messages. For more information, see <a href="https://docs.aws.amazon.com/lex/latest/dg/howitworks-manage-prompts.html">Message Groups</a>. </p> </li> </ul>',
          ),
        ),
      }).describe(
        'Describes the next action that the bot should take in its interaction with the user and provides information about the context in which the action takes place. Use the <code>DialogAction</code> data type to set the interaction to a specific state, or to return the interaction to a previous state.',
      ),
      'recentIntentSummaryView?': type(type(IntentSummarySchema).array())
        .and(type('0 <= unknown[] <= 3'))
        .describe(
          '<p>A summary of the recent intents for the bot. You can use the intent summary view to set a checkpoint label on an intent and modify attributes of intents. You can also use it to remove or add intent summary objects to the list.</p> <p>An intent that you modify or add to the list must make sense for the bot. For example, the intent name must be valid for the bot. You must provide valid values for:</p> <ul> <li> <p> <code>intentName</code> </p> </li> <li> <p>slot names</p> </li> <li> <p> <code>slotToElict</code> </p> </li> </ul> <p>If you send the <code>recentIntentSummaryView</code> parameter in a <code>PutSession</code> request, the contents of the new summary view replaces the old summary view. For example, if a <code>GetSession</code> request returns three intents in the summary view and you call <code>PutSession</code> with one intent in the summary view, the next call to <code>GetSession</code> will only return one intent.</p>',
        ),
      'activeContexts?': type(type(ActiveContextSchema).array())
        .and(type('0 <= unknown[] <= 20'))
        .describe(
          "<p>A list of contexts active for the request. A context can be activated when a previous intent is fulfilled, or by including the context in the request,</p> <p>If you don't specify a list of contexts, Amazon Lex will use the current list of contexts for the session. If you specify an empty list, all contexts for the session are cleared.</p>",
        ),
    })['~standard'],
  },
  response: { '~standard': PutSessionResponseSchema['~standard'] },
})

export const deleteBotBotNameAliasBotAliasUserUserIdSessionHandler = defineHandler({
  param: {
    '~standard': type({
      botName: 'string',
      botAlias: 'string',
      userId: type('string')
        .and(/[0-9a-zA-Z._:-]+/)
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteSessionResponseSchema['~standard'] },
})

export const getBotBotNameAliasBotAliasUserUserIdSessionIndexHandler = defineHandler({
  param: {
    '~standard': type({
      botName: 'string',
      botAlias: 'string',
      userId: type('string')
        .and(/[0-9a-zA-Z._:-]+/)
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'checkpointLabelFilter?': type('string')
        .and(/[a-zA-Z0-9-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetSessionResponseSchema['~standard'] },
})

export const postBotBotNameAliasBotAliasUserUserIdContentContentTypeHandler = defineHandler({
  param: {
    '~standard': type({
      botName: 'string',
      botAlias: 'string',
      userId: type('string')
        .and(/[0-9a-zA-Z._:-]+/)
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-lex-session-attributes?': 'string',
      'x-amz-lex-request-attributes?': 'string',
      'content-type': 'string',
      'accept?': 'string',
      'x-amz-lex-active-contexts?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      inputStream: type('string').describe(
        '<p> User input in PCM or Opus audio format or text format as described in the <code>Content-Type</code> HTTP header. </p> <p>You can stream audio data to Amazon Lex or you can create a local buffer that captures all of the audio data before sending. In general, you get better performance if you stream audio data rather than buffering the data locally.</p>',
      ),
    })['~standard'],
  },
  response: { '~standard': PostContentResponseSchema['~standard'] },
})

export const postBotBotNameAliasBotAliasUserUserIdTextHandler = defineHandler({
  param: {
    '~standard': type({
      botName: 'string',
      botAlias: 'string',
      userId: type('string')
        .and(/[0-9a-zA-Z._:-]+/)
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'sessionAttributes?': type({ '[string]': StringSchema }).describe(
        '<p>Application-specific information passed between Amazon Lex and a client application.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/lex/latest/dg/context-mgmt.html#context-mgmt-session-attribs">Setting Session Attributes</a>.</p>',
      ),
      'requestAttributes?': type({ '[string]': StringSchema }).describe(
        '<p>Request-specific information passed between Amazon Lex and a client application.</p> <p>The namespace <code>x-amz-lex:</code> is reserved for special attributes. Don\'t create any request attributes with the prefix <code>x-amz-lex:</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/lex/latest/dg/context-mgmt.html#context-mgmt-request-attribs">Setting Request Attributes</a>.</p>',
      ),
      inputText: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('The text that the user entered (Amazon Lex interprets this text).'),
      'activeContexts?': type(type(ActiveContextSchema).array())
        .and(type('0 <= unknown[] <= 20'))
        .describe(
          "<p>A list of contexts active for the request. A context can be activated when a previous intent is fulfilled, or by including the context in the request,</p> <p>If you don't specify a list of contexts, Amazon Lex will use the current list of contexts for the session. If you specify an empty list, all contexts for the session are cleared.</p>",
        ),
    })['~standard'],
  },
  response: { '~standard': PostTextResponseSchema['~standard'] },
})
