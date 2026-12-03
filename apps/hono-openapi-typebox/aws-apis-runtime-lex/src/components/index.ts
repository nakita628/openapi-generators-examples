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

export const BotNameSchema = Type.String({ ref: 'BotName' })

export type BotName = Static<typeof BotNameSchema>

export const BotAliasSchema = Type.String({ ref: 'BotAlias' })

export type BotAlias = Static<typeof BotAliasSchema>

export const UserIdSchema = Type.String({
  ref: 'UserId',
  pattern: '[0-9a-zA-Z._:-]+',
  minLength: 2,
  maxLength: 100,
})

export type UserId = Static<typeof UserIdSchema>

export const StringSchema = Type.String({ ref: 'String' })

export type String = Static<typeof StringSchema>

export const DeleteSessionResponseSchema = Type.Object(
  {
    botName: Type.Optional(
      Type.Intersect([
        BotNameSchema,
        Type.Any({ description: 'The name of the bot associated with the session data.' }),
      ]),
    ),
    botAlias: Type.Optional(
      Type.Intersect([
        BotAliasSchema,
        Type.Any({ description: 'The alias in use for the bot associated with the session data.' }),
      ]),
    ),
    userId: Type.Optional(
      Type.Intersect([
        UserIdSchema,
        Type.Any({ description: 'The ID of the client application user.' }),
      ]),
    ),
    sessionId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The unique identifier for the session.' }),
      ]),
    ),
  },
  { ref: 'DeleteSessionResponse' },
)

export type DeleteSessionResponse = Static<typeof DeleteSessionResponseSchema>

export const NotFoundExceptionSchema = Type.Any({ ref: 'NotFoundException' })

export type NotFoundException = Static<typeof NotFoundExceptionSchema>

export const BadRequestExceptionSchema = Type.Any({ ref: 'BadRequestException' })

export type BadRequestException = Static<typeof BadRequestExceptionSchema>

export const LimitExceededExceptionSchema = Type.Any({ ref: 'LimitExceededException' })

export type LimitExceededException = Static<typeof LimitExceededExceptionSchema>

export const InternalFailureExceptionSchema = Type.Any({ ref: 'InternalFailureException' })

export type InternalFailureException = Static<typeof InternalFailureExceptionSchema>

export const ConflictExceptionSchema = Type.Any({ ref: 'ConflictException' })

export type ConflictException = Static<typeof ConflictExceptionSchema>

export const IntentNameSchema = Type.String({ ref: 'IntentName' })

export type IntentName = Static<typeof IntentNameSchema>

export const IntentSummaryCheckpointLabelSchema = Type.String({
  ref: 'IntentSummaryCheckpointLabel',
  pattern: '[a-zA-Z0-9-]+',
  minLength: 1,
  maxLength: 255,
})

export type IntentSummaryCheckpointLabel = Static<typeof IntentSummaryCheckpointLabelSchema>

export const StringMapSchema = Type.Record(Type.String(), StringSchema, { ref: 'StringMap' })

export type StringMap = Static<typeof StringMapSchema>

export const ConfirmationStatusSchema = Type.Union(
  [Type.Literal('None'), Type.Literal('Confirmed'), Type.Literal('Denied')],
  { ref: 'ConfirmationStatus' },
)

export type ConfirmationStatus = Static<typeof ConfirmationStatusSchema>

export const DialogActionTypeSchema = Type.Union(
  [
    Type.Literal('ElicitIntent'),
    Type.Literal('ConfirmIntent'),
    Type.Literal('ElicitSlot'),
    Type.Literal('Close'),
    Type.Literal('Delegate'),
  ],
  { ref: 'DialogActionType' },
)

export type DialogActionType = Static<typeof DialogActionTypeSchema>

export const FulfillmentStateSchema = Type.Union(
  [Type.Literal('Fulfilled'), Type.Literal('Failed'), Type.Literal('ReadyForFulfillment')],
  { ref: 'FulfillmentState' },
)

export type FulfillmentState = Static<typeof FulfillmentStateSchema>

export const IntentSummarySchema = Type.Object(
  {
    intentName: Type.Optional(
      Type.Intersect([IntentNameSchema, Type.Any({ description: 'The name of the intent.' })]),
    ),
    checkpointLabel: Type.Optional(
      Type.Intersect([
        IntentSummaryCheckpointLabelSchema,
        Type.Any({
          description:
            '<p>A user-defined label that identifies a particular intent. You can use this label to return to a previous intent. </p> <p>Use the <code>checkpointLabelFilter</code> parameter of the <code>GetSessionRequest</code> operation to filter the intents returned by the operation to those with only the specified label.</p>',
        }),
      ]),
    ),
    slots: Type.Optional(
      Type.Intersect([
        StringMapSchema,
        Type.Any({ description: 'Map of the slots that have been gathered and their values. ' }),
      ]),
    ),
    confirmationStatus: Type.Optional(
      Type.Intersect([
        ConfirmationStatusSchema,
        Type.Any({
          description:
            '<p>The status of the intent after the user responds to the confirmation prompt. If the user confirms the intent, Amazon Lex sets this field to <code>Confirmed</code>. If the user denies the intent, Amazon Lex sets this value to <code>Denied</code>. The possible values are:</p> <ul> <li> <p> <code>Confirmed</code> - The user has responded "Yes" to the confirmation prompt, confirming that the intent is complete and that it is ready to be fulfilled.</p> </li> <li> <p> <code>Denied</code> - The user has responded "No" to the confirmation prompt.</p> </li> <li> <p> <code>None</code> - The user has never been prompted for confirmation; or, the user was prompted but did not confirm or deny the prompt.</p> </li> </ul>',
        }),
      ]),
    ),
    dialogActionType: Type.Intersect([
      DialogActionTypeSchema,
      Type.Any({
        description:
          '<p>The next action that the bot should take in its interaction with the user. The possible values are:</p> <ul> <li> <p> <code>ConfirmIntent</code> - The next action is asking the user if the intent is complete and ready to be fulfilled. This is a yes/no question such as "Place the order?"</p> </li> <li> <p> <code>Close</code> - Indicates that the there will not be a response from the user. For example, the statement "Your order has been placed" does not require a response.</p> </li> <li> <p> <code>ElicitIntent</code> - The next action is to determine the intent that the user wants to fulfill.</p> </li> <li> <p> <code>ElicitSlot</code> - The next action is to elicit a slot value from the user.</p> </li> </ul>',
      }),
    ]),
    fulfillmentState: Type.Optional(
      Type.Intersect([
        FulfillmentStateSchema,
        Type.Any({
          description:
            '<p>The fulfillment state of the intent. The possible values are:</p> <ul> <li> <p> <code>Failed</code> - The Lambda function associated with the intent failed to fulfill the intent.</p> </li> <li> <p> <code>Fulfilled</code> - The intent has fulfilled by the Lambda function associated with the intent. </p> </li> <li> <p> <code>ReadyForFulfillment</code> - All of the information necessary for the intent is present and the intent ready to be fulfilled by the client application.</p> </li> </ul>',
        }),
      ]),
    ),
    slotToElicit: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The next slot to elicit from the user. If there is not slot to elicit, the field is blank.',
        }),
      ]),
    ),
  },
  {
    ref: 'IntentSummary',
    description:
      'Provides information about the state of an intent. You can use this information to get the current state of an intent so that you can process the intent, or so that you can return the intent to its previous state.',
  },
)

export type IntentSummary = Static<typeof IntentSummarySchema>

export const IntentSummaryListSchema = Type.Array(IntentSummarySchema, {
  ref: 'IntentSummaryList',
  minItems: 0,
  maxItems: 3,
})

export type IntentSummaryList = Static<typeof IntentSummaryListSchema>

export const TextSchema = Type.String({ ref: 'Text', minLength: 1, maxLength: 1024 })

export type Text = Static<typeof TextSchema>

export const MessageFormatTypeSchema = Type.Union(
  [
    Type.Literal('PlainText'),
    Type.Literal('CustomPayload'),
    Type.Literal('SSML'),
    Type.Literal('Composite'),
  ],
  { ref: 'MessageFormatType' },
)

export type MessageFormatType = Static<typeof MessageFormatTypeSchema>

export const DialogActionSchema = Type.Object(
  {
    type: Type.Intersect([
      DialogActionTypeSchema,
      Type.Any({
        description:
          '<p>The next action that the bot should take in its interaction with the user. The possible values are:</p> <ul> <li> <p> <code>ConfirmIntent</code> - The next action is asking the user if the intent is complete and ready to be fulfilled. This is a yes/no question such as "Place the order?"</p> </li> <li> <p> <code>Close</code> - Indicates that the there will not be a response from the user. For example, the statement "Your order has been placed" does not require a response.</p> </li> <li> <p> <code>Delegate</code> - The next action is determined by Amazon Lex.</p> </li> <li> <p> <code>ElicitIntent</code> - The next action is to determine the intent that the user wants to fulfill.</p> </li> <li> <p> <code>ElicitSlot</code> - The next action is to elicit a slot value from the user.</p> </li> </ul>',
      }),
    ]),
    intentName: Type.Optional(
      Type.Intersect([IntentNameSchema, Type.Any({ description: 'The name of the intent.' })]),
    ),
    slots: Type.Optional(
      Type.Intersect([
        StringMapSchema,
        Type.Any({ description: 'Map of the slots that have been gathered and their values. ' }),
      ]),
    ),
    slotToElicit: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the slot that should be elicited from the user.' }),
      ]),
    ),
    fulfillmentState: Type.Optional(
      Type.Intersect([
        FulfillmentStateSchema,
        Type.Any({
          description:
            '<p>The fulfillment state of the intent. The possible values are:</p> <ul> <li> <p> <code>Failed</code> - The Lambda function associated with the intent failed to fulfill the intent.</p> </li> <li> <p> <code>Fulfilled</code> - The intent has fulfilled by the Lambda function associated with the intent. </p> </li> <li> <p> <code>ReadyForFulfillment</code> - All of the information necessary for the intent is present and the intent ready to be fulfilled by the client application.</p> </li> </ul>',
        }),
      ]),
    ),
    message: Type.Optional(
      Type.Intersect([
        TextSchema,
        Type.Any({
          description:
            "The message that should be shown to the user. If you don't specify a message, Amazon Lex will use the message configured for the intent.",
        }),
      ]),
    ),
    messageFormat: Type.Optional(
      Type.Intersect([
        MessageFormatTypeSchema,
        Type.Any({
          description:
            '<ul> <li> <p> <code>PlainText</code> - The message contains plain UTF-8 text.</p> </li> <li> <p> <code>CustomPayload</code> - The message is a custom format for the client.</p> </li> <li> <p> <code>SSML</code> - The message contains text formatted for voice output.</p> </li> <li> <p> <code>Composite</code> - The message contains an escaped JSON object containing one or more messages. For more information, see <a href="https://docs.aws.amazon.com/lex/latest/dg/howitworks-manage-prompts.html">Message Groups</a>. </p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'DialogAction',
    description:
      'Describes the next action that the bot should take in its interaction with the user and provides information about the context in which the action takes place. Use the <code>DialogAction</code> data type to set the interaction to a specific state, or to return the interaction to a previous state.',
  },
)

export type DialogAction = Static<typeof DialogActionSchema>

export const ActiveContextNameSchema = Type.String({
  ref: 'ActiveContextName',
  pattern: '^([A-Za-z]_?)+$',
  minLength: 1,
  maxLength: 100,
})

export type ActiveContextName = Static<typeof ActiveContextNameSchema>

export const ActiveContextTimeToLiveInSecondsSchema = Type.Integer({
  ref: 'ActiveContextTimeToLiveInSeconds',
  minimum: 5,
  maximum: 86400,
})

export type ActiveContextTimeToLiveInSeconds = Static<typeof ActiveContextTimeToLiveInSecondsSchema>

export const ActiveContextTurnsToLiveSchema = Type.Integer({
  ref: 'ActiveContextTurnsToLive',
  minimum: 1,
  maximum: 20,
})

export type ActiveContextTurnsToLive = Static<typeof ActiveContextTurnsToLiveSchema>

export const ActiveContextTimeToLiveSchema = Type.Object(
  {
    timeToLiveInSeconds: Type.Optional(
      Type.Intersect([
        ActiveContextTimeToLiveInSecondsSchema,
        Type.Any({
          description:
            'The number of seconds that the context should be active after it is first sent in a <code>PostContent</code> or <code>PostText</code> response. You can set the value between 5 and 86,400 seconds (24 hours).',
        }),
      ]),
    ),
    turnsToLive: Type.Optional(
      Type.Intersect([
        ActiveContextTurnsToLiveSchema,
        Type.Any({
          description:
            'The number of conversation turns that the context should be active. A conversation turn is one <code>PostContent</code> or <code>PostText</code> request and the corresponding response from Amazon Lex.',
        }),
      ]),
    ),
  },
  {
    ref: 'ActiveContextTimeToLive',
    description: 'The length of time or number of turns that a context remains active.',
  },
)

export type ActiveContextTimeToLive = Static<typeof ActiveContextTimeToLiveSchema>

export const ActiveContextParametersMapSchema = Type.Record(Type.String(), TextSchema, {
  ref: 'ActiveContextParametersMap',
  minProperties: 0,
  maxProperties: 10,
})

export type ActiveContextParametersMap = Static<typeof ActiveContextParametersMapSchema>

export const ActiveContextSchema = Type.Object(
  {
    name: Type.Intersect([
      ActiveContextNameSchema,
      Type.Any({ description: 'The name of the context.' }),
    ]),
    timeToLive: Type.Intersect([
      ActiveContextTimeToLiveSchema,
      Type.Any({
        description: 'The length of time or number of turns that a context remains active.',
      }),
    ]),
    parameters: Type.Intersect([
      ActiveContextParametersMapSchema,
      Type.Any({
        description:
          'State variables for the current context. You can use these values as default values for slots in subsequent events.',
      }),
    ]),
  },
  {
    ref: 'ActiveContext',
    description:
      'A context is a variable that contains information about the current state of the conversation between a user and Amazon Lex. Context can be set automatically by Amazon Lex when an intent is fulfilled, or it can be set at runtime using the <code>PutContent</code>, <code>PutText</code>, or <code>PutSession</code> operation.',
  },
)

export type ActiveContext = Static<typeof ActiveContextSchema>

export const ActiveContextsListSchema = Type.Array(ActiveContextSchema, {
  ref: 'ActiveContextsList',
  minItems: 0,
  maxItems: 20,
})

export type ActiveContextsList = Static<typeof ActiveContextsListSchema>

export const GetSessionResponseSchema = Type.Object(
  {
    recentIntentSummaryView: Type.Optional(
      Type.Intersect([
        IntentSummaryListSchema,
        Type.Any({
          description:
            '<p>An array of information about the intents used in the session. The array can contain a maximum of three summaries. If more than three intents are used in the session, the <code>recentIntentSummaryView</code> operation contains information about the last three intents used.</p> <p>If you set the <code>checkpointLabelFilter</code> parameter in the request, the array contains only the intents with the specified label.</p>',
        }),
      ]),
    ),
    sessionAttributes: Type.Optional(
      Type.Intersect([
        StringMapSchema,
        Type.Any({
          description:
            'Map of key/value pairs representing the session-specific context information. It contains application information passed between Amazon Lex and a client application.',
        }),
      ]),
    ),
    sessionId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A unique identifier for the session.' }),
      ]),
    ),
    dialogAction: Type.Optional(
      Type.Intersect([
        DialogActionSchema,
        Type.Any({ description: 'Describes the current state of the bot.' }),
      ]),
    ),
    activeContexts: Type.Optional(
      Type.Intersect([
        ActiveContextsListSchema,
        Type.Any({
          description:
            '<p>A list of active contexts for the session. A context can be set when an intent is fulfilled or by calling the <code>PostContent</code>, <code>PostText</code>, or <code>PutSession</code> operation.</p> <p>You can use a context to control the intents that can follow up an intent, or to modify the operation of your application.</p>',
        }),
      ]),
    ),
  },
  { ref: 'GetSessionResponse' },
)

export type GetSessionResponse = Static<typeof GetSessionResponseSchema>

export const BlobStreamSchema = Type.String({ ref: 'BlobStream' })

export type BlobStream = Static<typeof BlobStreamSchema>

export const PostContentResponseSchema = Type.Object(
  {
    audioStream: Type.Optional(
      Type.Intersect([
        BlobStreamSchema,
        Type.Any({
          description:
            'The prompt (or statement) to convey to the user. This is based on the bot configuration and context. For example, if Amazon Lex did not understand the user intent, it sends the <code>clarificationPrompt</code> configured for the bot. If the intent requires confirmation before taking the fulfillment action, it sends the <code>confirmationPrompt</code>. Another example: Suppose that the Lambda function successfully fulfilled the intent, and sent a message to convey to the user. Then Amazon Lex sends that message in the response. ',
        }),
      ]),
    ),
  },
  { ref: 'PostContentResponse' },
)

export type PostContentResponse = Static<typeof PostContentResponseSchema>

export const UnsupportedMediaTypeExceptionSchema = Type.Any({
  ref: 'UnsupportedMediaTypeException',
})

export type UnsupportedMediaTypeException = Static<typeof UnsupportedMediaTypeExceptionSchema>

export const NotAcceptableExceptionSchema = Type.Any({ ref: 'NotAcceptableException' })

export type NotAcceptableException = Static<typeof NotAcceptableExceptionSchema>

export const RequestTimeoutExceptionSchema = Type.Any({ ref: 'RequestTimeoutException' })

export type RequestTimeoutException = Static<typeof RequestTimeoutExceptionSchema>

export const DependencyFailedExceptionSchema = Type.Any({ ref: 'DependencyFailedException' })

export type DependencyFailedException = Static<typeof DependencyFailedExceptionSchema>

export const BadGatewayExceptionSchema = Type.Any({ ref: 'BadGatewayException' })

export type BadGatewayException = Static<typeof BadGatewayExceptionSchema>

export const LoopDetectedExceptionSchema = Type.Any({ ref: 'LoopDetectedException' })

export type LoopDetectedException = Static<typeof LoopDetectedExceptionSchema>

export const DoubleSchema = Type.Number({ ref: 'Double' })

export type Double = Static<typeof DoubleSchema>

export const IntentConfidenceSchema = Type.Object(
  {
    score: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({
          description:
            "A score that indicates how confident Amazon Lex is that an intent satisfies the user's intent. Ranges between 0.00 and 1.00. Higher scores indicate higher confidence.",
        }),
      ]),
    ),
  },
  {
    ref: 'IntentConfidence',
    description:
      "Provides a score that indicates the confidence that Amazon Lex has that an intent is the one that satisfies the user's intent.",
  },
)

export type IntentConfidence = Static<typeof IntentConfidenceSchema>

export const PredictedIntentSchema = Type.Object(
  {
    intentName: Type.Optional(
      Type.Intersect([
        IntentNameSchema,
        Type.Any({
          description:
            "The name of the intent that Amazon Lex suggests satisfies the user's intent.",
        }),
      ]),
    ),
    nluIntentConfidence: Type.Optional(
      Type.Intersect([
        IntentConfidenceSchema,
        Type.Any({
          description:
            "Indicates how confident Amazon Lex is that an intent satisfies the user's intent.",
        }),
      ]),
    ),
    slots: Type.Optional(
      Type.Intersect([
        StringMapSchema,
        Type.Any({ description: 'The slot and slot values associated with the predicted intent.' }),
      ]),
    ),
  },
  {
    ref: 'PredictedIntent',
    description:
      "An intent that Amazon Lex suggests satisfies the user's intent. Includes the name of the intent, the confidence that Amazon Lex has that the user's intent is satisfied, and the slots defined for the intent.",
  },
)

export type PredictedIntent = Static<typeof PredictedIntentSchema>

export const IntentListSchema = Type.Array(PredictedIntentSchema, {
  ref: 'IntentList',
  maxItems: 4,
})

export type IntentList = Static<typeof IntentListSchema>

export const SentimentLabelSchema = Type.String({ ref: 'SentimentLabel' })

export type SentimentLabel = Static<typeof SentimentLabelSchema>

export const SentimentScoreSchema = Type.String({ ref: 'SentimentScore' })

export type SentimentScore = Static<typeof SentimentScoreSchema>

export const SentimentResponseSchema = Type.Object(
  {
    sentimentLabel: Type.Optional(
      Type.Intersect([
        SentimentLabelSchema,
        Type.Any({
          description:
            'The inferred sentiment that Amazon Comprehend has the highest confidence in.',
        }),
      ]),
    ),
    sentimentScore: Type.Optional(
      Type.Intersect([
        SentimentScoreSchema,
        Type.Any({ description: 'The likelihood that the sentiment was correctly inferred.' }),
      ]),
    ),
  },
  {
    ref: 'SentimentResponse',
    description:
      '<p>The sentiment expressed in an utterance.</p> <p>When the bot is configured to send utterances to Amazon Comprehend for sentiment analysis, this field structure contains the result of the analysis.</p>',
  },
)

export type SentimentResponse = Static<typeof SentimentResponseSchema>

export const DialogStateSchema = Type.Union(
  [
    Type.Literal('ElicitIntent'),
    Type.Literal('ConfirmIntent'),
    Type.Literal('ElicitSlot'),
    Type.Literal('Fulfilled'),
    Type.Literal('ReadyForFulfillment'),
    Type.Literal('Failed'),
  ],
  { ref: 'DialogState' },
)

export type DialogState = Static<typeof DialogStateSchema>

export const ContentTypeSchema = Type.Literal('application/vnd.amazonaws.card.generic', {
  ref: 'ContentType',
})

export type ContentType = Static<typeof ContentTypeSchema>

export const StringWithLengthSchema = Type.String({
  ref: 'StringWithLength',
  minLength: 1,
  maxLength: 80,
})

export type StringWithLength = Static<typeof StringWithLengthSchema>

export const StringUrlWithLengthSchema = Type.String({
  ref: 'StringUrlWithLength',
  minLength: 1,
  maxLength: 2048,
})

export type StringUrlWithLength = Static<typeof StringUrlWithLengthSchema>

export const ButtonTextStringWithLengthSchema = Type.String({
  ref: 'ButtonTextStringWithLength',
  minLength: 1,
  maxLength: 15,
})

export type ButtonTextStringWithLength = Static<typeof ButtonTextStringWithLengthSchema>

export const ButtonValueStringWithLengthSchema = Type.String({
  ref: 'ButtonValueStringWithLength',
  minLength: 1,
  maxLength: 1000,
})

export type ButtonValueStringWithLength = Static<typeof ButtonValueStringWithLengthSchema>

export const ButtonSchema = Type.Object(
  {
    text: Type.Intersect([
      ButtonTextStringWithLengthSchema,
      Type.Any({ description: 'Text that is visible to the user on the button.' }),
    ]),
    value: Type.Intersect([
      ButtonValueStringWithLengthSchema,
      Type.Any({
        description:
          'The value sent to Amazon Lex when a user chooses the button. For example, consider button text "NYC." When the user chooses the button, the value sent can be "New York City."',
      }),
    ]),
  },
  {
    ref: 'Button',
    description: 'Represents an option to be shown on the client platform (Facebook, Slack, etc.)',
  },
)

export type Button = Static<typeof ButtonSchema>

export const ListOfButtonsSchema = Type.Array(ButtonSchema, {
  ref: 'listOfButtons',
  minItems: 0,
  maxItems: 5,
})

export type ListOfButtons = Static<typeof ListOfButtonsSchema>

export const GenericAttachmentSchema = Type.Object(
  {
    title: Type.Optional(
      Type.Intersect([
        StringWithLengthSchema,
        Type.Any({ description: 'The title of the option.' }),
      ]),
    ),
    subTitle: Type.Optional(
      Type.Intersect([
        StringWithLengthSchema,
        Type.Any({ description: 'The subtitle shown below the title.' }),
      ]),
    ),
    attachmentLinkUrl: Type.Optional(
      Type.Intersect([
        StringUrlWithLengthSchema,
        Type.Any({ description: 'The URL of an attachment to the response card.' }),
      ]),
    ),
    imageUrl: Type.Optional(
      Type.Intersect([
        StringUrlWithLengthSchema,
        Type.Any({ description: 'The URL of an image that is displayed to the user.' }),
      ]),
    ),
    buttons: Type.Optional(
      Type.Intersect([
        ListOfButtonsSchema,
        Type.Any({ description: 'The list of options to show to the user.' }),
      ]),
    ),
  },
  {
    ref: 'GenericAttachment',
    description:
      'Represents an option rendered to the user when a prompt is shown. It could be an image, a button, a link, or text. ',
  },
)

export type GenericAttachment = Static<typeof GenericAttachmentSchema>

export const GenericAttachmentListSchema = Type.Array(GenericAttachmentSchema, {
  ref: 'genericAttachmentList',
  minItems: 0,
  maxItems: 10,
})

export type GenericAttachmentList = Static<typeof GenericAttachmentListSchema>

export const ResponseCardSchema = Type.Object(
  {
    version: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The version of the response card format.' }),
      ]),
    ),
    contentType: Type.Optional(
      Type.Intersect([
        ContentTypeSchema,
        Type.Any({ description: 'The content type of the response.' }),
      ]),
    ),
    genericAttachments: Type.Optional(
      Type.Intersect([
        GenericAttachmentListSchema,
        Type.Any({ description: 'An array of attachment objects representing options.' }),
      ]),
    ),
  },
  {
    ref: 'ResponseCard',
    description:
      'If you configure a response card when creating your bots, Amazon Lex substitutes the session attributes and slot values that are available, and then returns it. The response card can also come from a Lambda function ( <code>dialogCodeHook</code> and <code>fulfillmentActivity</code> on an intent).',
  },
)

export type ResponseCard = Static<typeof ResponseCardSchema>

export const BotVersionSchema = Type.String({
  ref: 'BotVersion',
  pattern: '[0-9]+|\\$LATEST',
  minLength: 1,
  maxLength: 64,
})

export type BotVersion = Static<typeof BotVersionSchema>

export const PostTextResponseSchema = Type.Object(
  {
    intentName: Type.Optional(
      Type.Intersect([
        IntentNameSchema,
        Type.Any({ description: 'The current user intent that Amazon Lex is aware of.' }),
      ]),
    ),
    nluIntentConfidence: Type.Optional(
      Type.Intersect([
        IntentConfidenceSchema,
        Type.Any({
          description:
            '<p>Provides a score that indicates how confident Amazon Lex is that the returned intent is the one that matches the user\'s intent. The score is between 0.0 and 1.0. For more information, see <a href="https://docs.aws.amazon.com/lex/latest/dg/confidence-scores.html">Confidence Scores</a>.</p> <p>The score is a relative score, not an absolute score. The score may change based on improvements to Amazon Lex.</p>',
        }),
      ]),
    ),
    alternativeIntents: Type.Optional(
      Type.Intersect([
        IntentListSchema,
        Type.Any({
          description:
            "<p>One to four alternative intents that may be applicable to the user's intent.</p> <p>Each alternative includes a score that indicates how confident Amazon Lex is that the intent matches the user's intent. The intents are sorted by the confidence score.</p>",
        }),
      ]),
    ),
    slots: Type.Optional(
      Type.Intersect([
        StringMapSchema,
        Type.Any({
          description:
            "<p> The intent slots that Amazon Lex detected from the user input in the conversation. </p> <p>Amazon Lex creates a resolution list containing likely values for a slot. The value that it returns is determined by the <code>valueSelectionStrategy</code> selected when the slot type was created or updated. If <code>valueSelectionStrategy</code> is set to <code>ORIGINAL_VALUE</code>, the value provided by the user is returned, if the user value is similar to the slot values. If <code>valueSelectionStrategy</code> is set to <code>TOP_RESOLUTION</code> Amazon Lex returns the first value in the resolution list or, if there is no resolution list, null. If you don't specify a <code>valueSelectionStrategy</code>, the default is <code>ORIGINAL_VALUE</code>.</p>",
        }),
      ]),
    ),
    sessionAttributes: Type.Optional(
      Type.Intersect([
        StringMapSchema,
        Type.Any({
          description:
            'A map of key-value pairs representing the session-specific context information.',
        }),
      ]),
    ),
    message: Type.Optional(
      Type.Intersect([
        TextSchema,
        Type.Any({
          description:
            "<p>The message to convey to the user. The message can come from the bot's configuration or from a Lambda function.</p> <p>If the intent is not configured with a Lambda function, or if the Lambda function returned <code>Delegate</code> as the <code>dialogAction.type</code> its response, Amazon Lex decides on the next course of action and selects an appropriate message from the bot's configuration based on the current interaction context. For example, if Amazon Lex isn't able to understand user input, it uses a clarification prompt message.</p> <p>When you create an intent you can assign messages to groups. When messages are assigned to groups Amazon Lex returns one message from each group in the response. The message field is an escaped JSON string containing the messages. For more information about the structure of the JSON string returned, see <a>msg-prompts-formats</a>.</p> <p>If the Lambda function returns a message, Amazon Lex passes it to the client in its response.</p>",
        }),
      ]),
    ),
    sentimentResponse: Type.Optional(
      Type.Intersect([
        SentimentResponseSchema,
        Type.Any({
          description:
            '<p>The sentiment expressed in and utterance.</p> <p>When the bot is configured to send utterances to Amazon Comprehend for sentiment analysis, this field contains the result of the analysis.</p>',
        }),
      ]),
    ),
    messageFormat: Type.Optional(
      Type.Intersect([
        MessageFormatTypeSchema,
        Type.Any({
          description:
            '<p>The format of the response message. One of the following values:</p> <ul> <li> <p> <code>PlainText</code> - The message contains plain UTF-8 text.</p> </li> <li> <p> <code>CustomPayload</code> - The message is a custom format defined by the Lambda function.</p> </li> <li> <p> <code>SSML</code> - The message contains text formatted for voice output.</p> </li> <li> <p> <code>Composite</code> - The message contains an escaped JSON object containing one or more messages from the groups that messages were assigned to when the intent was created.</p> </li> </ul>',
        }),
      ]),
    ),
    dialogState: Type.Optional(
      Type.Intersect([
        DialogStateSchema,
        Type.Any({
          description:
            '<p> Identifies the current state of the user interaction. Amazon Lex returns one of the following values as <code>dialogState</code>. The client can optionally use this information to customize the user interface. </p> <ul> <li> <p> <code>ElicitIntent</code> - Amazon Lex wants to elicit user intent. </p> <p>For example, a user might utter an intent ("I want to order a pizza"). If Amazon Lex cannot infer the user intent from this utterance, it will return this dialogState.</p> </li> <li> <p> <code>ConfirmIntent</code> - Amazon Lex is expecting a "yes" or "no" response. </p> <p> For example, Amazon Lex wants user confirmation before fulfilling an intent. </p> <p>Instead of a simple "yes" or "no," a user might respond with additional information. For example, "yes, but make it thick crust pizza" or "no, I want to order a drink". Amazon Lex can process such additional information (in these examples, update the crust type slot value, or change intent from OrderPizza to OrderDrink).</p> </li> <li> <p> <code>ElicitSlot</code> - Amazon Lex is expecting a slot value for the current intent. </p> <p>For example, suppose that in the response Amazon Lex sends this message: "What size pizza would you like?". A user might reply with the slot value (e.g., "medium"). The user might also provide additional information in the response (e.g., "medium thick crust pizza"). Amazon Lex can process such additional information appropriately. </p> </li> <li> <p> <code>Fulfilled</code> - Conveys that the Lambda function configured for the intent has successfully fulfilled the intent. </p> </li> <li> <p> <code>ReadyForFulfillment</code> - Conveys that the client has to fulfill the intent. </p> </li> <li> <p> <code>Failed</code> - Conveys that the conversation with the user failed. </p> <p> This can happen for various reasons including that the user did not provide an appropriate response to prompts from the service (you can configure how many times Amazon Lex can prompt a user for specific information), or the Lambda function failed to fulfill the intent. </p> </li> </ul>',
        }),
      ]),
    ),
    slotToElicit: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'If the <code>dialogState</code> value is <code>ElicitSlot</code>, returns the name of the slot for which Amazon Lex is eliciting a value. ',
        }),
      ]),
    ),
    responseCard: Type.Optional(
      Type.Intersect([
        ResponseCardSchema,
        Type.Any({
          description:
            'Represents the options that the user has to respond to the current prompt. Response Card can come from the bot configuration (in the Amazon Lex console, choose the settings button next to a slot) or from a code hook (Lambda function). ',
        }),
      ]),
    ),
    sessionId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A unique identifier for the session.' }),
      ]),
    ),
    botVersion: Type.Optional(
      Type.Intersect([
        BotVersionSchema,
        Type.Any({
          description:
            'The version of the bot that responded to the conversation. You can use this information to help determine if one version of a bot is performing better than another version.',
        }),
      ]),
    ),
    activeContexts: Type.Optional(
      Type.Intersect([
        ActiveContextsListSchema,
        Type.Any({
          description:
            '<p>A list of active contexts for the session. A context can be set when an intent is fulfilled or by calling the <code>PostContent</code>, <code>PostText</code>, or <code>PutSession</code> operation.</p> <p>You can use a context to control the intents that can follow up an intent, or to modify the operation of your application.</p>',
        }),
      ]),
    ),
  },
  { ref: 'PostTextResponse' },
)

export type PostTextResponse = Static<typeof PostTextResponseSchema>

export const PutSessionResponseSchema = Type.Object(
  {
    audioStream: Type.Optional(
      Type.Intersect([
        BlobStreamSchema,
        Type.Any({ description: 'The audio version of the message to convey to the user.' }),
      ]),
    ),
  },
  { ref: 'PutSessionResponse' },
)

export type PutSessionResponse = Static<typeof PutSessionResponseSchema>

export const AcceptSchema = Type.String({ ref: 'Accept' })

export type Accept = Static<typeof AcceptSchema>

export const ActiveContextsStringSchema = Type.String({ ref: 'ActiveContextsString' })

export type ActiveContextsString = Static<typeof ActiveContextsStringSchema>

export const AttributesStringSchema = Type.String({ ref: 'AttributesString' })

export type AttributesString = Static<typeof AttributesStringSchema>

export const DeleteSessionRequestSchema = Type.Object({}, { ref: 'DeleteSessionRequest' })

export type DeleteSessionRequest = Static<typeof DeleteSessionRequestSchema>

export const GetSessionRequestSchema = Type.Object({}, { ref: 'GetSessionRequest' })

export type GetSessionRequest = Static<typeof GetSessionRequestSchema>

export const HttpContentTypeSchema = Type.String({ ref: 'HttpContentType' })

export type HttpContentType = Static<typeof HttpContentTypeSchema>

export const ParameterNameSchema = Type.String({
  ref: 'ParameterName',
  minLength: 1,
  maxLength: 100,
})

export type ParameterName = Static<typeof ParameterNameSchema>

export const PostContentRequestSchema = Type.Object(
  {
    inputStream: Type.Intersect([
      BlobStreamSchema,
      Type.Any({
        description:
          '<p> User input in PCM or Opus audio format or text format as described in the <code>Content-Type</code> HTTP header. </p> <p>You can stream audio data to Amazon Lex or you can create a local buffer that captures all of the audio data before sending. In general, you get better performance if you stream audio data rather than buffering the data locally.</p>',
      }),
    ]),
  },
  { ref: 'PostContentRequest' },
)

export type PostContentRequest = Static<typeof PostContentRequestSchema>

export const SensitiveStringSchema = Type.String({
  ref: 'SensitiveString',
  minLength: 1,
  maxLength: 1366,
})

export type SensitiveString = Static<typeof SensitiveStringSchema>

export const SensitiveStringUnboundedSchema = Type.String({ ref: 'SensitiveStringUnbounded' })

export type SensitiveStringUnbounded = Static<typeof SensitiveStringUnboundedSchema>

export const PostTextRequestSchema = Type.Object(
  {
    sessionAttributes: Type.Optional(
      Type.Intersect([
        StringMapSchema,
        Type.Any({
          description:
            '<p>Application-specific information passed between Amazon Lex and a client application.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/lex/latest/dg/context-mgmt.html#context-mgmt-session-attribs">Setting Session Attributes</a>.</p>',
        }),
      ]),
    ),
    requestAttributes: Type.Optional(
      Type.Intersect([
        StringMapSchema,
        Type.Any({
          description:
            '<p>Request-specific information passed between Amazon Lex and a client application.</p> <p>The namespace <code>x-amz-lex:</code> is reserved for special attributes. Don\'t create any request attributes with the prefix <code>x-amz-lex:</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/lex/latest/dg/context-mgmt.html#context-mgmt-request-attribs">Setting Request Attributes</a>.</p>',
        }),
      ]),
    ),
    inputText: Type.Intersect([
      TextSchema,
      Type.Any({
        description: 'The text that the user entered (Amazon Lex interprets this text).',
      }),
    ]),
    activeContexts: Type.Optional(
      Type.Intersect([
        ActiveContextsListSchema,
        Type.Any({
          description:
            "<p>A list of contexts active for the request. A context can be activated when a previous intent is fulfilled, or by including the context in the request,</p> <p>If you don't specify a list of contexts, Amazon Lex will use the current list of contexts for the session. If you specify an empty list, all contexts for the session are cleared.</p>",
        }),
      ]),
    ),
  },
  { ref: 'PostTextRequest' },
)

export type PostTextRequest = Static<typeof PostTextRequestSchema>

export const PutSessionRequestSchema = Type.Object(
  {
    sessionAttributes: Type.Optional(
      Type.Intersect([
        StringMapSchema,
        Type.Any({
          description:
            'Map of key/value pairs representing the session-specific context information. It contains application information passed between Amazon Lex and a client application.',
        }),
      ]),
    ),
    dialogAction: Type.Optional(
      Type.Intersect([
        DialogActionSchema,
        Type.Any({
          description: 'Sets the next action that the bot should take to fulfill the conversation.',
        }),
      ]),
    ),
    recentIntentSummaryView: Type.Optional(
      Type.Intersect([
        IntentSummaryListSchema,
        Type.Any({
          description:
            '<p>A summary of the recent intents for the bot. You can use the intent summary view to set a checkpoint label on an intent and modify attributes of intents. You can also use it to remove or add intent summary objects to the list.</p> <p>An intent that you modify or add to the list must make sense for the bot. For example, the intent name must be valid for the bot. You must provide valid values for:</p> <ul> <li> <p> <code>intentName</code> </p> </li> <li> <p>slot names</p> </li> <li> <p> <code>slotToElict</code> </p> </li> </ul> <p>If you send the <code>recentIntentSummaryView</code> parameter in a <code>PutSession</code> request, the contents of the new summary view replaces the old summary view. For example, if a <code>GetSession</code> request returns three intents in the summary view and you call <code>PutSession</code> with one intent in the summary view, the next call to <code>GetSession</code> will only return one intent.</p>',
        }),
      ]),
    ),
    activeContexts: Type.Optional(
      Type.Intersect([
        ActiveContextsListSchema,
        Type.Any({
          description:
            "<p>A list of contexts active for the request. A context can be activated when a previous intent is fulfilled, or by including the context in the request,</p> <p>If you don't specify a list of contexts, Amazon Lex will use the current list of contexts for the session. If you specify an empty list, all contexts for the session are cleared.</p>",
        }),
      ]),
    ),
  },
  { ref: 'PutSessionRequest' },
)

export type PutSessionRequest = Static<typeof PutSessionRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzDateParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzAlgorithmParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzCredentialParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSecurityTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignatureParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignedHeadersParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
