import { t } from 'elysia'

export const BotIdentifierSchema = t.String({
  pattern: '^[0-9a-zA-Z]+$',
  minLength: 10,
  maxLength: 10,
})

export const BotAliasIdentifierSchema = t.String()

export const LocaleIdSchema = t.String({ minLength: 1 })

export const SessionIdSchema = t.String({
  pattern: '[0-9a-zA-Z._:-]+',
  minLength: 2,
  maxLength: 100,
})

export const DeleteSessionResponseSchema = t.Object({
  botId: t.Optional(t.Intersect([BotIdentifierSchema, t.Unknown()])),
  botAliasId: t.Optional(t.Intersect([BotAliasIdentifierSchema, t.Unknown()])),
  localeId: t.Optional(t.Intersect([LocaleIdSchema, t.Unknown()])),
  sessionId: t.Optional(t.Intersect([SessionIdSchema, t.Unknown()])),
})

export const AccessDeniedExceptionSchema = t.Unknown()

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const ValidationExceptionSchema = t.Unknown()

export const ThrottlingExceptionSchema = t.Unknown()

export const InternalServerExceptionSchema = t.Unknown()

export const ConflictExceptionSchema = t.Unknown()

export const NonEmptyStringSchema = t.String({ minLength: 1 })

export const TextSchema = t.String({ minLength: 1, maxLength: 1024 })

export const MessageContentTypeSchema = t.UnionEnum(
  ['CustomPayload', 'ImageResponseCard', 'PlainText', 'SSML'],
  { default: undefined },
)

export const AttachmentTitleSchema = t.String({ minLength: 1, maxLength: 250 })

export const AttachmentUrlSchema = t.String({ minLength: 1, maxLength: 250 })

export const ButtonTextSchema = t.String({ minLength: 1, maxLength: 50 })

export const ButtonValueSchema = t.String({ minLength: 1, maxLength: 50 })

export const ButtonSchema = t.Object(
  {
    text: t.Intersect([ButtonTextSchema, t.Unknown()]),
    value: t.Intersect([ButtonValueSchema, t.Unknown()]),
  },
  { description: 'A button that appears on a response card show to the user.' },
)

export const ButtonsListSchema = t.Array(ButtonSchema, { minItems: 0, maxItems: 5 })

export const ImageResponseCardSchema = t.Object(
  {
    title: t.Intersect([AttachmentTitleSchema, t.Unknown()]),
    subtitle: t.Optional(t.Intersect([AttachmentTitleSchema, t.Unknown()])),
    imageUrl: t.Optional(t.Intersect([AttachmentUrlSchema, t.Unknown()])),
    buttons: t.Optional(t.Intersect([ButtonsListSchema, t.Unknown()])),
  },
  {
    description:
      '<p>A card that is shown to the user by a messaging platform. You define the contents of the card, the card is displayed by the platform. </p> <p>When you use a response card, the response from the user is constrained to the text associated with a button on the card.</p>',
  },
)

export const MessageSchema = t.Object(
  {
    content: t.Optional(t.Intersect([TextSchema, t.Unknown()])),
    contentType: t.Intersect([MessageContentTypeSchema, t.Unknown()]),
    imageResponseCard: t.Optional(ImageResponseCardSchema),
  },
  { description: 'Container for text that is returned to the customer..' },
)

export const MessagesSchema = t.Array(MessageSchema, { maxItems: 10 })

export const DoubleSchema = t.Number({ format: 'double' })

export const ConfidenceScoreSchema = t.Object(
  { score: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])) },
  {
    description:
      "Provides a score that indicates the confidence that Amazon Lex V2 has that an intent is the one that satisfies the user's intent.",
  },
)

export const SentimentTypeSchema = t.UnionEnum(['MIXED', 'NEGATIVE', 'NEUTRAL', 'POSITIVE'], {
  default: undefined,
})

export const SentimentScoreSchema = t.Object(
  {
    positive: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    negative: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    neutral: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    mixed: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
  },
  { description: 'The individual sentiment responses for the utterance.' },
)

export const SentimentResponseSchema = t.Object(
  {
    sentiment: t.Optional(t.Intersect([SentimentTypeSchema, t.Unknown()])),
    sentimentScore: t.Optional(SentimentScoreSchema),
  },
  {
    description:
      '<p>Provides information about the sentiment expressed in a user\'s response in a conversation. Sentiments are determined using Amazon Comprehend. Sentiments are only returned if they are enabled for the bot.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/how-sentiment.html"> Determine Sentiment </a> in the <i>Amazon Comprehend developer guide</i>.</p>',
  },
)

export const StringListSchema = t.Array(NonEmptyStringSchema)

export const ValueSchema = t.Object(
  {
    originalValue: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    interpretedValue: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    resolvedValues: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
  },
  { description: 'The value of a slot.' },
)

export const SlotSchema = t.Recursive((Self) =>
  t.Object(
    {
      value: t.Optional(t.Intersect([ValueSchema, t.Unknown()])),
      values: t.Optional(t.Intersect([t.Array(Self), t.Unknown()])),
      subSlots: t.Optional(t.Intersect([t.Record(t.String(), Self), t.Unknown()])),
    },
    { description: 'A value that Amazon Lex V2 uses to fulfill an intent. ' },
  ),
)

export const ValuesSchema = t.Array(SlotSchema)

export const SlotsSchema = t.Record(t.String(), SlotSchema)

export const IntentStateSchema = t.UnionEnum(
  ['Failed', 'Fulfilled', 'InProgress', 'ReadyForFulfillment', 'Waiting', 'FulfillmentInProgress'],
  { default: undefined },
)

export const ConfirmationStateSchema = t.UnionEnum(['Confirmed', 'Denied', 'None'], {
  default: undefined,
})

export const IntentSchema = t.Object(
  {
    name: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    slots: t.Optional(t.Intersect([SlotsSchema, t.Unknown()])),
    state: t.Optional(t.Intersect([IntentStateSchema, t.Unknown()])),
    confirmationState: t.Optional(t.Intersect([ConfirmationStateSchema, t.Unknown()])),
  },
  { description: 'The current intent that Amazon Lex V2 is attempting to fulfill.' },
)

export const InterpretationSchema = t.Object(
  {
    nluConfidence: t.Optional(t.Intersect([ConfidenceScoreSchema, t.Unknown()])),
    sentimentResponse: t.Optional(t.Intersect([SentimentResponseSchema, t.Unknown()])),
    intent: t.Optional(t.Intersect([IntentSchema, t.Unknown()])),
  },
  {
    description:
      "An intent that Amazon Lex V2 determined might satisfy the user's utterance. The intents are ordered by the confidence score. ",
  },
)

export const InterpretationsSchema = t.Array(InterpretationSchema, { maxItems: 5 })

export const DialogActionTypeSchema = t.UnionEnum(
  ['Close', 'ConfirmIntent', 'Delegate', 'ElicitIntent', 'ElicitSlot', 'None'],
  { default: undefined },
)

export const StyleTypeSchema = t.UnionEnum(['Default', 'SpellByLetter', 'SpellByWord'], {
  default: undefined,
})

export const ElicitSubSlotSchema = t.Recursive((Self) =>
  t.Object(
    {
      name: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
      subSlotToElicit: t.Optional(t.Intersect([Self, t.Unknown()])),
    },
    {
      description:
        'The specific constituent sub slot of the composite slot to elicit in dialog action.',
    },
  ),
)

export const DialogActionSchema = t.Object(
  {
    type: t.Intersect([DialogActionTypeSchema, t.Unknown()]),
    slotToElicit: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    slotElicitationStyle: t.Optional(t.Intersect([StyleTypeSchema, t.Unknown()])),
    subSlotToElicit: t.Optional(t.Intersect([ElicitSubSlotSchema, t.Unknown()])),
  },
  { description: 'The next action that Amazon Lex V2 should take.' },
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
    timeToLiveInSeconds: t.Intersect([ActiveContextTimeToLiveInSecondsSchema, t.Unknown()]),
    turnsToLive: t.Intersect([ActiveContextTurnsToLiveSchema, t.Unknown()]),
  },
  {
    description:
      'The time that a context is active. You can specify the time to live in seconds or in conversation turns.',
  },
)

export const ActiveContextParametersMapSchema = t.Record(t.String(), TextSchema, {
  minProperties: 0,
  maxProperties: 10,
})

export const ActiveContextSchema = t.Object(
  {
    name: t.Intersect([ActiveContextNameSchema, t.Unknown()]),
    timeToLive: t.Intersect([ActiveContextTimeToLiveSchema, t.Unknown()]),
    contextAttributes: t.Intersect([ActiveContextParametersMapSchema, t.Unknown()]),
  },
  {
    description:
      '<p>Contains information about the contexts that a user is using in a session. You can configure Amazon Lex V2 to set a context when an intent is fulfilled, or you can set a context using the , , or operations.</p> <p>Use a context to indicate to Amazon Lex V2 intents that should be used as follow-up intents. For example, if the active context is <code>order-fulfilled</code>, only intents that have <code>order-fulfilled</code> configured as a trigger are considered for follow up.</p>',
  },
)

export const ActiveContextsListSchema = t.Array(ActiveContextSchema, { minItems: 0, maxItems: 20 })

export const StringSchema = t.String()

export const StringMapSchema = t.Record(t.String(), StringSchema)

export const RuntimeHintPhraseSchema = t.String({ minLength: 1, maxLength: 140 })

export const RuntimeHintValueSchema = t.Object(
  { phrase: t.Intersect([RuntimeHintPhraseSchema, t.Unknown()]) },
  {
    description:
      "Provides the phrase that Amazon Lex V2 should look for in the user's input to the bot.",
  },
)

export const RuntimeHintValuesListSchema = t.Array(RuntimeHintValueSchema, {
  minItems: 1,
  maxItems: 100,
})

export const RuntimeHintDetailsSchema = t.Recursive((Self) =>
  t.Object(
    {
      runtimeHintValues: t.Optional(t.Intersect([RuntimeHintValuesListSchema, t.Unknown()])),
      subSlotHints: t.Optional(t.Intersect([t.Record(t.String(), Self), t.Unknown()])),
    },
    {
      description:
        'Provides an array of phrases that should be given preference when resolving values for a slot.',
    },
  ),
)

export const SlotHintsSlotMapSchema = t.Record(t.String(), RuntimeHintDetailsSchema)

export const SlotHintsIntentMapSchema = t.Record(t.String(), SlotHintsSlotMapSchema)

export const RuntimeHintsSchema = t.Object(
  { slotHints: t.Optional(t.Intersect([SlotHintsIntentMapSchema, t.Unknown()])) },
  {
    description:
      '<p>You can provide Amazon Lex V2 with hints to the phrases that a customer is likely to use for a slot. When a slot with hints is resolved, the phrases in the runtime hints are preferred in the resolution. You can provide hints for a maximum of 100 intents. You can provide a maximum of 100 slots.</p> <p>Before you can use runtime hints with an existing bot, you must first rebuild the bot.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/lexv2/latest/dg/using-hints.html">Using runtime hints to improve recognition of slot values</a>.</p>',
  },
)

export const SessionStateSchema = t.Object(
  {
    dialogAction: t.Optional(t.Intersect([DialogActionSchema, t.Unknown()])),
    intent: t.Optional(t.Intersect([IntentSchema, t.Unknown()])),
    activeContexts: t.Optional(t.Intersect([ActiveContextsListSchema, t.Unknown()])),
    sessionAttributes: t.Optional(t.Intersect([StringMapSchema, t.Unknown()])),
    originatingRequestId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    runtimeHints: t.Optional(t.Intersect([RuntimeHintsSchema, t.Unknown()])),
  },
  { description: "The state of the user's session with Amazon Lex V2." },
)

export const GetSessionResponseSchema = t.Object({
  sessionId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  messages: t.Optional(t.Intersect([MessagesSchema, t.Unknown()])),
  interpretations: t.Optional(t.Intersect([InterpretationsSchema, t.Unknown()])),
  sessionState: t.Optional(t.Intersect([SessionStateSchema, t.Unknown()])),
})

export const BlobStreamSchema = t.String()

export const PutSessionResponseSchema = t.Object({
  audioStream: t.Optional(t.Intersect([BlobStreamSchema, t.Unknown()])),
})

export const DependencyFailedExceptionSchema = t.Unknown()

export const BadGatewayExceptionSchema = t.Unknown()

export const NameSchema = t.String({
  pattern: '^([0-9a-zA-Z][_-]?)+$',
  minLength: 1,
  maxLength: 100,
})

export const RecognizedBotMemberSchema = t.Object(
  {
    botId: t.Intersect([BotIdentifierSchema, t.Unknown()]),
    botName: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
  },
  { description: 'The bot member that processes the request.' },
)

export const RecognizeTextResponseSchema = t.Object({
  messages: t.Optional(t.Intersect([MessagesSchema, t.Unknown()])),
  sessionState: t.Optional(t.Intersect([SessionStateSchema, t.Unknown()])),
  interpretations: t.Optional(t.Intersect([InterpretationsSchema, t.Unknown()])),
  requestAttributes: t.Optional(t.Intersect([StringMapSchema, t.Unknown()])),
  sessionId: t.Optional(t.Intersect([SessionIdSchema, t.Unknown()])),
  recognizedBotMember: t.Optional(t.Intersect([RecognizedBotMemberSchema, t.Unknown()])),
})

export const RecognizeUtteranceResponseSchema = t.Object({
  audioStream: t.Optional(t.Intersect([BlobStreamSchema, t.Unknown()])),
})

export const DeleteSessionRequestSchema = t.Object({}, { title: 'DeleteSessionRequest' })

export const GetSessionRequestSchema = t.Object({}, { title: 'GetSessionRequest' })

export const ParameterNameSchema = t.String({ minLength: 1, maxLength: 100 })

export const PutSessionRequestSchema = t.Object(
  {
    messages: t.Optional(t.Intersect([MessagesSchema, t.Unknown()])),
    sessionState: t.Intersect([SessionStateSchema, t.Unknown()]),
    requestAttributes: t.Optional(t.Intersect([StringMapSchema, t.Unknown()])),
  },
  { title: 'PutSessionRequest' },
)

export const RecognizeTextRequestSchema = t.Object(
  {
    text: t.Intersect([TextSchema, t.Unknown()]),
    sessionState: t.Optional(t.Intersect([SessionStateSchema, t.Unknown()])),
    requestAttributes: t.Optional(t.Intersect([StringMapSchema, t.Unknown()])),
  },
  { title: 'RecognizeTextRequest' },
)

export const SensitiveNonEmptyStringSchema = t.String()

export const RecognizeUtteranceRequestSchema = t.Object(
  { inputStream: t.Optional(t.Intersect([BlobStreamSchema, t.Unknown()])) },
  { title: 'RecognizeUtteranceRequest' },
)

export const ShapeSchema = t.UnionEnum(['Scalar', 'List', 'Composite'], { default: undefined })
