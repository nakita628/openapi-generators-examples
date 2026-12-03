import { t } from 'elysia'

export const BotNameSchema = t.String()

export const BotAliasSchema = t.String()

export const UserIdSchema = t.String({ pattern: '[0-9a-zA-Z._:-]+', minLength: 2, maxLength: 100 })

export const StringSchema = t.String()

export const DeleteSessionResponseSchema = t.Object({
  botName: t.Optional(t.Intersect([BotNameSchema, t.Unknown()])),
  botAlias: t.Optional(t.Intersect([BotAliasSchema, t.Unknown()])),
  userId: t.Optional(t.Intersect([UserIdSchema, t.Unknown()])),
  sessionId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const NotFoundExceptionSchema = t.Unknown()

export const BadRequestExceptionSchema = t.Unknown()

export const LimitExceededExceptionSchema = t.Unknown()

export const InternalFailureExceptionSchema = t.Unknown()

export const ConflictExceptionSchema = t.Unknown()

export const IntentNameSchema = t.String()

export const IntentSummaryCheckpointLabelSchema = t.String({
  pattern: '[a-zA-Z0-9-]+',
  minLength: 1,
  maxLength: 255,
})

export const StringMapSchema = t.Record(t.String(), StringSchema)

export const ConfirmationStatusSchema = t.UnionEnum(['None', 'Confirmed', 'Denied'], {
  default: undefined,
})

export const DialogActionTypeSchema = t.UnionEnum(
  ['ElicitIntent', 'ConfirmIntent', 'ElicitSlot', 'Close', 'Delegate'],
  { default: undefined },
)

export const FulfillmentStateSchema = t.UnionEnum(['Fulfilled', 'Failed', 'ReadyForFulfillment'], {
  default: undefined,
})

export const IntentSummarySchema = t.Object(
  {
    intentName: t.Optional(t.Intersect([IntentNameSchema, t.Unknown()])),
    checkpointLabel: t.Optional(t.Intersect([IntentSummaryCheckpointLabelSchema, t.Unknown()])),
    slots: t.Optional(t.Intersect([StringMapSchema, t.Unknown()])),
    confirmationStatus: t.Optional(t.Intersect([ConfirmationStatusSchema, t.Unknown()])),
    dialogActionType: t.Intersect([DialogActionTypeSchema, t.Unknown()]),
    fulfillmentState: t.Optional(t.Intersect([FulfillmentStateSchema, t.Unknown()])),
    slotToElicit: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information about the state of an intent. You can use this information to get the current state of an intent so that you can process the intent, or so that you can return the intent to its previous state.',
  },
)

export const IntentSummaryListSchema = t.Array(IntentSummarySchema, { minItems: 0, maxItems: 3 })

export const TextSchema = t.String({ minLength: 1, maxLength: 1024 })

export const MessageFormatTypeSchema = t.UnionEnum(
  ['PlainText', 'CustomPayload', 'SSML', 'Composite'],
  { default: undefined },
)

export const DialogActionSchema = t.Object(
  {
    type: t.Intersect([DialogActionTypeSchema, t.Unknown()]),
    intentName: t.Optional(t.Intersect([IntentNameSchema, t.Unknown()])),
    slots: t.Optional(t.Intersect([StringMapSchema, t.Unknown()])),
    slotToElicit: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    fulfillmentState: t.Optional(t.Intersect([FulfillmentStateSchema, t.Unknown()])),
    message: t.Optional(t.Intersect([TextSchema, t.Unknown()])),
    messageFormat: t.Optional(t.Intersect([MessageFormatTypeSchema, t.Unknown()])),
  },
  {
    description:
      'Describes the next action that the bot should take in its interaction with the user and provides information about the context in which the action takes place. Use the <code>DialogAction</code> data type to set the interaction to a specific state, or to return the interaction to a previous state.',
  },
)

export const ActiveContextNameSchema = t.String({
  pattern: '^([A-Za-z]_?)+$',
  minLength: 1,
  maxLength: 100,
})

export const ActiveContextTimeToLiveInSecondsSchema = t.Integer({ minimum: 5, maximum: 86400 })

export const ActiveContextTurnsToLiveSchema = t.Integer({ minimum: 1, maximum: 20 })

export const ActiveContextTimeToLiveSchema = t.Object(
  {
    timeToLiveInSeconds: t.Optional(
      t.Intersect([ActiveContextTimeToLiveInSecondsSchema, t.Unknown()]),
    ),
    turnsToLive: t.Optional(t.Intersect([ActiveContextTurnsToLiveSchema, t.Unknown()])),
  },
  { description: 'The length of time or number of turns that a context remains active.' },
)

export const ActiveContextParametersMapSchema = t.Record(t.String(), TextSchema, {
  minProperties: 0,
  maxProperties: 10,
})

export const ActiveContextSchema = t.Object(
  {
    name: t.Intersect([ActiveContextNameSchema, t.Unknown()]),
    timeToLive: t.Intersect([ActiveContextTimeToLiveSchema, t.Unknown()]),
    parameters: t.Intersect([ActiveContextParametersMapSchema, t.Unknown()]),
  },
  {
    description:
      'A context is a variable that contains information about the current state of the conversation between a user and Amazon Lex. Context can be set automatically by Amazon Lex when an intent is fulfilled, or it can be set at runtime using the <code>PutContent</code>, <code>PutText</code>, or <code>PutSession</code> operation.',
  },
)

export const ActiveContextsListSchema = t.Array(ActiveContextSchema, { minItems: 0, maxItems: 20 })

export const GetSessionResponseSchema = t.Object({
  recentIntentSummaryView: t.Optional(t.Intersect([IntentSummaryListSchema, t.Unknown()])),
  sessionAttributes: t.Optional(t.Intersect([StringMapSchema, t.Unknown()])),
  sessionId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  dialogAction: t.Optional(t.Intersect([DialogActionSchema, t.Unknown()])),
  activeContexts: t.Optional(t.Intersect([ActiveContextsListSchema, t.Unknown()])),
})

export const BlobStreamSchema = t.String()

export const PostContentResponseSchema = t.Object({
  audioStream: t.Optional(t.Intersect([BlobStreamSchema, t.Unknown()])),
})

export const UnsupportedMediaTypeExceptionSchema = t.Unknown()

export const NotAcceptableExceptionSchema = t.Unknown()

export const RequestTimeoutExceptionSchema = t.Unknown()

export const DependencyFailedExceptionSchema = t.Unknown()

export const BadGatewayExceptionSchema = t.Unknown()

export const LoopDetectedExceptionSchema = t.Unknown()

export const DoubleSchema = t.Number({ format: 'double' })

export const IntentConfidenceSchema = t.Object(
  { score: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])) },
  {
    description:
      "Provides a score that indicates the confidence that Amazon Lex has that an intent is the one that satisfies the user's intent.",
  },
)

export const PredictedIntentSchema = t.Object(
  {
    intentName: t.Optional(t.Intersect([IntentNameSchema, t.Unknown()])),
    nluIntentConfidence: t.Optional(t.Intersect([IntentConfidenceSchema, t.Unknown()])),
    slots: t.Optional(t.Intersect([StringMapSchema, t.Unknown()])),
  },
  {
    description:
      "An intent that Amazon Lex suggests satisfies the user's intent. Includes the name of the intent, the confidence that Amazon Lex has that the user's intent is satisfied, and the slots defined for the intent.",
  },
)

export const IntentListSchema = t.Array(PredictedIntentSchema, { maxItems: 4 })

export const SentimentLabelSchema = t.String()

export const SentimentScoreSchema = t.String()

export const SentimentResponseSchema = t.Object(
  {
    sentimentLabel: t.Optional(t.Intersect([SentimentLabelSchema, t.Unknown()])),
    sentimentScore: t.Optional(t.Intersect([SentimentScoreSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The sentiment expressed in an utterance.</p> <p>When the bot is configured to send utterances to Amazon Comprehend for sentiment analysis, this field structure contains the result of the analysis.</p>',
  },
)

export const DialogStateSchema = t.UnionEnum(
  ['ElicitIntent', 'ConfirmIntent', 'ElicitSlot', 'Fulfilled', 'ReadyForFulfillment', 'Failed'],
  { default: undefined },
)

export const ContentTypeSchema = t.Literal('application/vnd.amazonaws.card.generic')

export const StringWithLengthSchema = t.String({ minLength: 1, maxLength: 80 })

export const StringUrlWithLengthSchema = t.String({ minLength: 1, maxLength: 2048 })

export const ButtonTextStringWithLengthSchema = t.String({ minLength: 1, maxLength: 15 })

export const ButtonValueStringWithLengthSchema = t.String({ minLength: 1, maxLength: 1000 })

export const ButtonSchema = t.Object(
  {
    text: t.Intersect([ButtonTextStringWithLengthSchema, t.Unknown()]),
    value: t.Intersect([ButtonValueStringWithLengthSchema, t.Unknown()]),
  },
  {
    description: 'Represents an option to be shown on the client platform (Facebook, Slack, etc.)',
  },
)

export const ListOfButtonsSchema = t.Array(ButtonSchema, { minItems: 0, maxItems: 5 })

export const GenericAttachmentSchema = t.Object(
  {
    title: t.Optional(t.Intersect([StringWithLengthSchema, t.Unknown()])),
    subTitle: t.Optional(t.Intersect([StringWithLengthSchema, t.Unknown()])),
    attachmentLinkUrl: t.Optional(t.Intersect([StringUrlWithLengthSchema, t.Unknown()])),
    imageUrl: t.Optional(t.Intersect([StringUrlWithLengthSchema, t.Unknown()])),
    buttons: t.Optional(t.Intersect([ListOfButtonsSchema, t.Unknown()])),
  },
  {
    description:
      'Represents an option rendered to the user when a prompt is shown. It could be an image, a button, a link, or text. ',
  },
)

export const GenericAttachmentListSchema = t.Array(GenericAttachmentSchema, {
  minItems: 0,
  maxItems: 10,
})

export const ResponseCardSchema = t.Object(
  {
    version: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    contentType: t.Optional(t.Intersect([ContentTypeSchema, t.Unknown()])),
    genericAttachments: t.Optional(t.Intersect([GenericAttachmentListSchema, t.Unknown()])),
  },
  {
    description:
      'If you configure a response card when creating your bots, Amazon Lex substitutes the session attributes and slot values that are available, and then returns it. The response card can also come from a Lambda function ( <code>dialogCodeHook</code> and <code>fulfillmentActivity</code> on an intent).',
  },
)

export const BotVersionSchema = t.String({
  pattern: '[0-9]+|\\$LATEST',
  minLength: 1,
  maxLength: 64,
})

export const PostTextResponseSchema = t.Object({
  intentName: t.Optional(t.Intersect([IntentNameSchema, t.Unknown()])),
  nluIntentConfidence: t.Optional(t.Intersect([IntentConfidenceSchema, t.Unknown()])),
  alternativeIntents: t.Optional(t.Intersect([IntentListSchema, t.Unknown()])),
  slots: t.Optional(t.Intersect([StringMapSchema, t.Unknown()])),
  sessionAttributes: t.Optional(t.Intersect([StringMapSchema, t.Unknown()])),
  message: t.Optional(t.Intersect([TextSchema, t.Unknown()])),
  sentimentResponse: t.Optional(t.Intersect([SentimentResponseSchema, t.Unknown()])),
  messageFormat: t.Optional(t.Intersect([MessageFormatTypeSchema, t.Unknown()])),
  dialogState: t.Optional(t.Intersect([DialogStateSchema, t.Unknown()])),
  slotToElicit: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  responseCard: t.Optional(t.Intersect([ResponseCardSchema, t.Unknown()])),
  sessionId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  botVersion: t.Optional(t.Intersect([BotVersionSchema, t.Unknown()])),
  activeContexts: t.Optional(t.Intersect([ActiveContextsListSchema, t.Unknown()])),
})

export const PutSessionResponseSchema = t.Object({
  audioStream: t.Optional(t.Intersect([BlobStreamSchema, t.Unknown()])),
})

export const AcceptSchema = t.String()

export const ActiveContextsStringSchema = t.String()

export const AttributesStringSchema = t.String()

export const DeleteSessionRequestSchema = t.Object({}, { title: 'DeleteSessionRequest' })

export const GetSessionRequestSchema = t.Object({}, { title: 'GetSessionRequest' })

export const HttpContentTypeSchema = t.String()

export const ParameterNameSchema = t.String({ minLength: 1, maxLength: 100 })

export const PostContentRequestSchema = t.Object(
  { inputStream: t.Intersect([BlobStreamSchema, t.Unknown()]) },
  { title: 'PostContentRequest' },
)

export const SensitiveStringSchema = t.String({ minLength: 1, maxLength: 1366 })

export const SensitiveStringUnboundedSchema = t.String()

export const PostTextRequestSchema = t.Object(
  {
    sessionAttributes: t.Optional(t.Intersect([StringMapSchema, t.Unknown()])),
    requestAttributes: t.Optional(t.Intersect([StringMapSchema, t.Unknown()])),
    inputText: t.Intersect([TextSchema, t.Unknown()]),
    activeContexts: t.Optional(t.Intersect([ActiveContextsListSchema, t.Unknown()])),
  },
  { title: 'PostTextRequest' },
)

export const PutSessionRequestSchema = t.Object(
  {
    sessionAttributes: t.Optional(t.Intersect([StringMapSchema, t.Unknown()])),
    dialogAction: t.Optional(t.Intersect([DialogActionSchema, t.Unknown()])),
    recentIntentSummaryView: t.Optional(t.Intersect([IntentSummaryListSchema, t.Unknown()])),
    activeContexts: t.Optional(t.Intersect([ActiveContextsListSchema, t.Unknown()])),
  },
  { title: 'PutSessionRequest' },
)
