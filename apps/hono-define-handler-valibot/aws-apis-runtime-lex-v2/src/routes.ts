import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const BotIdentifierSchema = v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10))

export type BotIdentifier = v.InferOutput<typeof BotIdentifierSchema>

export const BotAliasIdentifierSchema = v.string()

export type BotAliasIdentifier = v.InferOutput<typeof BotAliasIdentifierSchema>

export const LocaleIdSchema = v.pipe(v.string(), v.minCodePoints(1))

export type LocaleId = v.InferOutput<typeof LocaleIdSchema>

export const SessionIdSchema = v.pipe(
  v.string(),
  v.regex(/[0-9a-zA-Z._:-]+/),
  v.minCodePoints(2),
  v.maxCodePoints(100),
)

export type SessionId = v.InferOutput<typeof SessionIdSchema>

export const DeleteSessionResponseSchema = v.partial(
  v.object({
    botId: v.intersect([
      BotIdentifierSchema,
      v.pipe(v.any(), v.description('The identifier of the bot that contained the session data.')),
    ]),
    botAliasId: v.intersect([
      BotAliasIdentifierSchema,
      v.pipe(
        v.any(),
        v.description('The alias identifier in use for the bot that contained the session data.'),
      ),
    ]),
    localeId: v.intersect([
      LocaleIdSchema,
      v.pipe(v.any(), v.description('The locale where the session was used.')),
    ]),
    sessionId: v.intersect([
      SessionIdSchema,
      v.pipe(v.any(), v.description('The identifier of the deleted session.')),
    ]),
  }),
)

export type DeleteSessionResponse = v.InferOutput<typeof DeleteSessionResponseSchema>

export const AccessDeniedExceptionSchema = v.any()

export type AccessDeniedException = v.InferOutput<typeof AccessDeniedExceptionSchema>

export const ResourceNotFoundExceptionSchema = v.any()

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const ValidationExceptionSchema = v.any()

export type ValidationException = v.InferOutput<typeof ValidationExceptionSchema>

export const ThrottlingExceptionSchema = v.any()

export type ThrottlingException = v.InferOutput<typeof ThrottlingExceptionSchema>

export const InternalServerExceptionSchema = v.any()

export type InternalServerException = v.InferOutput<typeof InternalServerExceptionSchema>

export const ConflictExceptionSchema = v.any()

export type ConflictException = v.InferOutput<typeof ConflictExceptionSchema>

export const NonEmptyStringSchema = v.pipe(v.string(), v.minCodePoints(1))

export type NonEmptyString = v.InferOutput<typeof NonEmptyStringSchema>

export const TextSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))

export type Text = v.InferOutput<typeof TextSchema>

export const MessageContentTypeSchema = v.picklist([
  'CustomPayload',
  'ImageResponseCard',
  'PlainText',
  'SSML',
])

export type MessageContentType = v.InferOutput<typeof MessageContentTypeSchema>

export const AttachmentTitleSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(250))

export type AttachmentTitle = v.InferOutput<typeof AttachmentTitleSchema>

export const AttachmentUrlSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(250))

export type AttachmentUrl = v.InferOutput<typeof AttachmentUrlSchema>

export const ButtonTextSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50))

export type ButtonText = v.InferOutput<typeof ButtonTextSchema>

export const ButtonValueSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50))

export type ButtonValue = v.InferOutput<typeof ButtonValueSchema>

export const ButtonSchema = v.pipe(
  v.object({
    text: v.intersect([
      ButtonTextSchema,
      v.pipe(v.any(), v.description('The text that is displayed on the button.')),
    ]),
    value: v.intersect([
      ButtonValueSchema,
      v.pipe(
        v.any(),
        v.description('The value returned to Amazon Lex V2 when a user chooses the button.'),
      ),
    ]),
  }),
  v.description('A button that appears on a response card show to the user.'),
)

export type Button = v.InferOutput<typeof ButtonSchema>

export const ButtonsListSchema = v.pipe(v.array(ButtonSchema), v.minLength(0), v.maxLength(5))

export type ButtonsList = v.InferOutput<typeof ButtonsListSchema>

export const ImageResponseCardSchema = v.pipe(
  v.object({
    title: v.intersect([
      AttachmentTitleSchema,
      v.pipe(
        v.any(),
        v.description(
          'The title to display on the response card. The format of the title is determined by the platform displaying the response card.',
        ),
      ),
    ]),
    subtitle: v.optional(
      v.intersect([
        AttachmentTitleSchema,
        v.pipe(
          v.any(),
          v.description(
            'The subtitle to display on the response card. The format of the subtitle is determined by the platform displaying the response card.',
          ),
        ),
      ]),
    ),
    imageUrl: v.optional(
      v.intersect([
        AttachmentUrlSchema,
        v.pipe(
          v.any(),
          v.description(
            'The URL of an image to display on the response card. The image URL must be publicly available so that the platform displaying the response card has access to the image.',
          ),
        ),
      ]),
    ),
    buttons: v.optional(
      v.intersect([
        ButtonsListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of buttons that should be displayed on the response card. The arrangement of the buttons is determined by the platform that displays the button.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    '<p>A card that is shown to the user by a messaging platform. You define the contents of the card, the card is displayed by the platform. </p> <p>When you use a response card, the response from the user is constrained to the text associated with a button on the card.</p>',
  ),
)

export type ImageResponseCard = v.InferOutput<typeof ImageResponseCardSchema>

export const MessageSchema = v.pipe(
  v.object({
    content: v.optional(
      v.intersect([TextSchema, v.pipe(v.any(), v.description('The text of the message.'))]),
    ),
    contentType: v.intersect([
      MessageContentTypeSchema,
      v.pipe(v.any(), v.description('Indicates the type of response.')),
    ]),
    imageResponseCard: v.optional(ImageResponseCardSchema),
  }),
  v.description('Container for text that is returned to the customer..'),
)

export type Message = v.InferOutput<typeof MessageSchema>

export const MessagesSchema = v.pipe(v.array(MessageSchema), v.maxLength(10))

export type Messages = v.InferOutput<typeof MessagesSchema>

export const DoubleSchema = v.number()

export type Double = v.InferOutput<typeof DoubleSchema>

export const ConfidenceScoreSchema = v.pipe(
  v.partial(
    v.object({
      score: v.intersect([
        DoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            "A score that indicates how confident Amazon Lex V2 is that an intent satisfies the user's intent. Ranges between 0.00 and 1.00. Higher scores indicate higher confidence.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "Provides a score that indicates the confidence that Amazon Lex V2 has that an intent is the one that satisfies the user's intent.",
  ),
)

export type ConfidenceScore = v.InferOutput<typeof ConfidenceScoreSchema>

export const SentimentTypeSchema = v.picklist(['MIXED', 'NEGATIVE', 'NEUTRAL', 'POSITIVE'])

export type SentimentType = v.InferOutput<typeof SentimentTypeSchema>

export const SentimentScoreSchema = v.pipe(
  v.partial(
    v.object({
      positive: v.intersect([
        DoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            'The level of confidence that Amazon Comprehend has in the accuracy of its detection of the <code>POSITIVE</code> sentiment.',
          ),
        ),
      ]),
      negative: v.intersect([
        DoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            'The level of confidence that Amazon Comprehend has in the accuracy of its detection of the <code>NEGATIVE</code> sentiment.',
          ),
        ),
      ]),
      neutral: v.intersect([
        DoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            'The level of confidence that Amazon Comprehend has in the accuracy of its detection of the <code>NEUTRAL</code> sentiment.',
          ),
        ),
      ]),
      mixed: v.intersect([
        DoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            'The level of confidence that Amazon Comprehend has in the accuracy of its detection of the <code>MIXED</code> sentiment.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The individual sentiment responses for the utterance.'),
)

export type SentimentScore = v.InferOutput<typeof SentimentScoreSchema>

export const SentimentResponseSchema = v.pipe(
  v.partial(
    v.object({
      sentiment: v.intersect([
        SentimentTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "The overall sentiment expressed in the user's response. This is the sentiment most likely expressed by the user based on the analysis by Amazon Comprehend.",
          ),
        ),
      ]),
      sentimentScore: SentimentScoreSchema,
    }),
  ),
  v.description(
    '<p>Provides information about the sentiment expressed in a user\'s response in a conversation. Sentiments are determined using Amazon Comprehend. Sentiments are only returned if they are enabled for the bot.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/how-sentiment.html"> Determine Sentiment </a> in the <i>Amazon Comprehend developer guide</i>.</p>',
  ),
)

export type SentimentResponse = v.InferOutput<typeof SentimentResponseSchema>

export const StringListSchema = v.array(NonEmptyStringSchema)

export type StringList = v.InferOutput<typeof StringListSchema>

export const ValueSchema = v.pipe(
  v.object({
    originalValue: v.optional(
      v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description('The text of the utterance from the user that was entered for the slot.'),
        ),
      ]),
    ),
    interpretedValue: v.intersect([
      NonEmptyStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The value that Amazon Lex V2 determines for the slot. The actual value depends on the setting of the value selection strategy for the bot. You can choose to use the value entered by the user, or you can have Amazon Lex V2 choose the first value in the <code>resolvedValues</code> list.',
        ),
      ),
    ]),
    resolvedValues: v.optional(
      v.intersect([
        StringListSchema,
        v.pipe(
          v.any(),
          v.description('A list of additional values that have been recognized for the slot.'),
        ),
      ]),
    ),
  }),
  v.description('The value of a slot.'),
)

export type Value = v.InferOutput<typeof ValueSchema>

type SlotsType = { [key: string]: v.InferOutput<typeof SlotSchema> }

export const SlotsSchema: v.GenericSchema<SlotsType> = v.record(
  v.string(),
  v.lazy(() => SlotSchema),
)

export type Slots = v.InferOutput<typeof SlotsSchema>

type SlotType = {
  value?: (v.InferOutput<typeof ValueSchema> & { [key: string]: unknown }) | undefined
  values?: (v.InferOutput<typeof ValuesSchema> & { [key: string]: unknown }) | undefined
  subSlots?: (v.InferOutput<typeof SlotsSchema> & { [key: string]: unknown }) | undefined
}

export const SlotSchema: v.GenericSchema<SlotType> = v.pipe(
  v.partial(
    v.object({
      value: v.intersect([
        ValueSchema,
        v.pipe(v.any(), v.description('The current value of the slot.')),
      ]),
      values: v.intersect([
        v.lazy(() => ValuesSchema),
        v.pipe(
          v.any(),
          v.description(
            'A list of one or more values that the user provided for the slot. For example, if a for a slot that elicits pizza toppings, the values might be "pepperoni" and "pineapple." ',
          ),
        ),
      ]),
      subSlots: v.intersect([
        v.lazy(() => SlotsSchema),
        v.pipe(v.any(), v.description('The constituent sub slots of a composite slot.')),
      ]),
    }),
  ),
  v.description('A value that Amazon Lex V2 uses to fulfill an intent. '),
)

export type Slot = v.InferOutput<typeof SlotSchema>

type ValuesType = v.InferOutput<typeof SlotSchema>[]

export const ValuesSchema: v.GenericSchema<ValuesType> = v.array(v.lazy(() => SlotSchema))

export type Values = v.InferOutput<typeof ValuesSchema>

export const IntentStateSchema = v.picklist([
  'Failed',
  'Fulfilled',
  'InProgress',
  'ReadyForFulfillment',
  'Waiting',
  'FulfillmentInProgress',
])

export type IntentState = v.InferOutput<typeof IntentStateSchema>

export const ConfirmationStateSchema = v.picklist(['Confirmed', 'Denied', 'None'])

export type ConfirmationState = v.InferOutput<typeof ConfirmationStateSchema>

export const IntentSchema = v.pipe(
  v.object({
    name: v.intersect([
      NonEmptyStringSchema,
      v.pipe(v.any(), v.description('The name of the intent.')),
    ]),
    slots: v.optional(
      v.intersect([
        SlotsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A map of all of the slots for the intent. The name of the slot maps to the value of the slot. If a slot has not been filled, the value is null.',
          ),
        ),
      ]),
    ),
    state: v.optional(
      v.intersect([
        IntentStateSchema,
        v.pipe(v.any(), v.description('Contains fulfillment information for the intent. ')),
      ]),
    ),
    confirmationState: v.optional(
      v.intersect([
        ConfirmationStateSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains information about whether fulfillment of the intent has been confirmed.',
          ),
        ),
      ]),
    ),
  }),
  v.description('The current intent that Amazon Lex V2 is attempting to fulfill.'),
)

export type Intent = v.InferOutput<typeof IntentSchema>

export const InterpretationSchema = v.pipe(
  v.partial(
    v.object({
      nluConfidence: v.intersect([
        ConfidenceScoreSchema,
        v.pipe(
          v.any(),
          v.description(
            'Determines the threshold where Amazon Lex V2 will insert the <code>AMAZON.FallbackIntent</code>, <code>AMAZON.KendraSearchIntent</code>, or both when returning alternative intents in a response. <code>AMAZON.FallbackIntent</code> and <code>AMAZON.KendraSearchIntent</code> are only inserted if they are configured for the bot.',
          ),
        ),
      ]),
      sentimentResponse: v.intersect([
        SentimentResponseSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The sentiment expressed in an utterance. </p> <p>When the bot is configured to send utterances to Amazon Comprehend for sentiment analysis, this field contains the result of the analysis.</p>',
          ),
        ),
      ]),
      intent: v.intersect([
        IntentSchema,
        v.pipe(
          v.any(),
          v.description(
            "A list of intents that might satisfy the user's utterance. The intents are ordered by the confidence score.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "An intent that Amazon Lex V2 determined might satisfy the user's utterance. The intents are ordered by the confidence score. ",
  ),
)

export type Interpretation = v.InferOutput<typeof InterpretationSchema>

export const InterpretationsSchema = v.pipe(v.array(InterpretationSchema), v.maxLength(5))

export type Interpretations = v.InferOutput<typeof InterpretationsSchema>

export const DialogActionTypeSchema = v.picklist([
  'Close',
  'ConfirmIntent',
  'Delegate',
  'ElicitIntent',
  'ElicitSlot',
  'None',
])

export type DialogActionType = v.InferOutput<typeof DialogActionTypeSchema>

export const StyleTypeSchema = v.picklist(['Default', 'SpellByLetter', 'SpellByWord'])

export type StyleType = v.InferOutput<typeof StyleTypeSchema>

type ElicitSubSlotType = {
  name: v.InferOutput<typeof NonEmptyStringSchema> & { [key: string]: unknown }
  subSlotToElicit?: (ElicitSubSlotType & { [key: string]: unknown }) | undefined
}

export const ElicitSubSlotSchema: v.GenericSchema<ElicitSubSlotType> = v.pipe(
  v.object({
    name: v.intersect([
      NonEmptyStringSchema,
      v.pipe(v.any(), v.description('The name of the slot that should be elicited from the user.')),
    ]),
    subSlotToElicit: v.optional(
      v.intersect([
        v.lazy(() => ElicitSubSlotSchema),
        v.pipe(v.any(), v.description('The field is not supported.')),
      ]),
    ),
  }),
  v.description(
    'The specific constituent sub slot of the composite slot to elicit in dialog action.',
  ),
)

export type ElicitSubSlot = v.InferOutput<typeof ElicitSubSlotSchema>

export const DialogActionSchema = v.pipe(
  v.object({
    type: v.intersect([
      DialogActionTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The next action that the bot should take in its interaction with the user. The possible values are:</p> <ul> <li> <p> <code>Close</code> - Indicates that there will not be a response from the user. For example, the statement "Your order has been placed" does not require a response.</p> </li> <li> <p> <code>ConfirmIntent</code> - The next action is asking the user if the intent is complete and ready to be fulfilled. This is a yes/no question such as "Place the order?"</p> </li> <li> <p> <code>Delegate</code> - The next action is determined by Amazon Lex V2.</p> </li> <li> <p> <code>ElicitIntent</code> - The next action is to elicit an intent from the user.</p> </li> <li> <p> <code>ElicitSlot</code> - The next action is to elicit a slot value from the user.</p> </li> </ul>',
        ),
      ),
    ]),
    slotToElicit: v.optional(
      v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description('The name of the slot that should be elicited from the user.'),
        ),
      ]),
    ),
    slotElicitationStyle: v.optional(
      v.intersect([
        StyleTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Configures the slot to use spell-by-letter or spell-by-word style. When you use a style on a slot, users can spell out their input to make it clear to your bot.</p> <ul> <li> <p>Spell by letter - "b" "o" "b"</p> </li> <li> <p>Spell by word - "b as in boy" "o as in oscar" "b as in boy"</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/lexv2/latest/dg/using-spelling.html"> Using spelling to enter slot values </a>.</p>',
          ),
        ),
      ]),
    ),
    subSlotToElicit: v.optional(
      v.intersect([
        ElicitSubSlotSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the constituent sub slot of the composite slot specified in slotToElicit that should be elicited from the user.',
          ),
        ),
      ]),
    ),
  }),
  v.description('The next action that Amazon Lex V2 should take.'),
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
  v.object({
    timeToLiveInSeconds: v.intersect([
      ActiveContextTimeToLiveInSecondsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The number of seconds that the context is active. You can specify between 5 and 86400 seconds (24 hours).',
        ),
      ),
    ]),
    turnsToLive: v.intersect([
      ActiveContextTurnsToLiveSchema,
      v.pipe(
        v.any(),
        v.description(
          'The number of turns that the context is active. You can specify up to 20 turns. Each request and response from the bot is a turn.',
        ),
      ),
    ]),
  }),
  v.description(
    'The time that a context is active. You can specify the time to live in seconds or in conversation turns.',
  ),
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
        v.description(
          'Indicates the number of turns or seconds that the context is active. Once the time to live expires, the context is no longer returned in a response.',
        ),
      ),
    ]),
    contextAttributes: v.intersect([
      ActiveContextParametersMapSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>A list of contexts active for the request. A context can be activated when a previous intent is fulfilled, or by including the context in the request.</p> <p>If you don't specify a list of contexts, Amazon Lex V2 will use the current list of contexts for the session. If you specify an empty list, all contexts for the session are cleared. </p>",
        ),
      ),
    ]),
  }),
  v.description(
    '<p>Contains information about the contexts that a user is using in a session. You can configure Amazon Lex V2 to set a context when an intent is fulfilled, or you can set a context using the , , or operations.</p> <p>Use a context to indicate to Amazon Lex V2 intents that should be used as follow-up intents. For example, if the active context is <code>order-fulfilled</code>, only intents that have <code>order-fulfilled</code> configured as a trigger are considered for follow up.</p>',
  ),
)

export type ActiveContext = v.InferOutput<typeof ActiveContextSchema>

export const ActiveContextsListSchema = v.pipe(
  v.array(ActiveContextSchema),
  v.minLength(0),
  v.maxLength(20),
)

export type ActiveContextsList = v.InferOutput<typeof ActiveContextsListSchema>

export const StringSchema = v.string()

export type String = v.InferOutput<typeof StringSchema>

export const StringMapSchema = v.record(v.string(), StringSchema)

export type StringMap = v.InferOutput<typeof StringMapSchema>

export const RuntimeHintPhraseSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140))

export type RuntimeHintPhrase = v.InferOutput<typeof RuntimeHintPhraseSchema>

export const RuntimeHintValueSchema = v.pipe(
  v.object({
    phrase: v.intersect([
      RuntimeHintPhraseSchema,
      v.pipe(
        v.any(),
        v.description(
          "The phrase that Amazon Lex V2 should look for in the user's input to the bot.",
        ),
      ),
    ]),
  }),
  v.description(
    "Provides the phrase that Amazon Lex V2 should look for in the user's input to the bot.",
  ),
)

export type RuntimeHintValue = v.InferOutput<typeof RuntimeHintValueSchema>

export const RuntimeHintValuesListSchema = v.pipe(
  v.array(RuntimeHintValueSchema),
  v.minLength(1),
  v.maxLength(100),
)

export type RuntimeHintValuesList = v.InferOutput<typeof RuntimeHintValuesListSchema>

type SlotHintsSlotMapType = { [key: string]: v.InferOutput<typeof RuntimeHintDetailsSchema> }

export const SlotHintsSlotMapSchema: v.GenericSchema<SlotHintsSlotMapType> = v.record(
  v.string(),
  v.lazy(() => RuntimeHintDetailsSchema),
)

export type SlotHintsSlotMap = v.InferOutput<typeof SlotHintsSlotMapSchema>

type RuntimeHintDetailsType = {
  runtimeHintValues?:
    | (v.InferOutput<typeof RuntimeHintValuesListSchema> & { [key: string]: unknown })
    | undefined
  subSlotHints?:
    | (v.InferOutput<typeof SlotHintsSlotMapSchema> & { [key: string]: unknown })
    | undefined
}

export const RuntimeHintDetailsSchema: v.GenericSchema<RuntimeHintDetailsType> = v.pipe(
  v.partial(
    v.object({
      runtimeHintValues: v.intersect([
        RuntimeHintValuesListSchema,
        v.pipe(
          v.any(),
          v.description(
            'One or more strings that Amazon Lex V2 should look for in the input to the bot. Each phrase is given preference when deciding on slot values.',
          ),
        ),
      ]),
      subSlotHints: v.intersect([
        v.lazy(() => SlotHintsSlotMapSchema),
        v.pipe(
          v.any(),
          v.description(
            'A map of constituent sub slot names inside a composite slot in the intent and the phrases that should be added for each sub slot. Inside each composite slot hints, this structure provides a mechanism to add granular sub slot phrases. Only sub slot hints are supported for composite slots. The intent name, composite slot name and the constituent sub slot names must exist.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Provides an array of phrases that should be given preference when resolving values for a slot.',
  ),
)

export type RuntimeHintDetails = v.InferOutput<typeof RuntimeHintDetailsSchema>

export const SlotHintsIntentMapSchema = v.record(v.string(), SlotHintsSlotMapSchema)

export type SlotHintsIntentMap = v.InferOutput<typeof SlotHintsIntentMapSchema>

export const RuntimeHintsSchema = v.pipe(
  v.partial(
    v.object({
      slotHints: v.intersect([
        SlotHintsIntentMapSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A list of the slots in the intent that should have runtime hints added, and the phrases that should be added for each slot.</p> <p>The first level of the <code>slotHints</code> map is the name of the intent. The second level is the name of the slot within the intent. For more information, see <a href="https://docs.aws.amazon.com/lexv2/latest/dg/using-hints.html">Using hints to improve accuracy</a>.</p> <p>The intent name and slot name must exist.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>You can provide Amazon Lex V2 with hints to the phrases that a customer is likely to use for a slot. When a slot with hints is resolved, the phrases in the runtime hints are preferred in the resolution. You can provide hints for a maximum of 100 intents. You can provide a maximum of 100 slots.</p> <p>Before you can use runtime hints with an existing bot, you must first rebuild the bot.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/lexv2/latest/dg/using-hints.html">Using runtime hints to improve recognition of slot values</a>.</p>',
  ),
)

export type RuntimeHints = v.InferOutput<typeof RuntimeHintsSchema>

export const SessionStateSchema = v.pipe(
  v.partial(
    v.object({
      dialogAction: v.intersect([
        DialogActionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The next step that Amazon Lex V2 should take in the conversation with a user.',
          ),
        ),
      ]),
      intent: v.intersect([
        IntentSchema,
        v.pipe(v.any(), v.description('The active intent that Amazon Lex V2 is processing.')),
      ]),
      activeContexts: v.intersect([
        ActiveContextsListSchema,
        v.pipe(
          v.any(),
          v.description(
            'One or more contexts that indicate to Amazon Lex V2 the context of a request. When a context is active, Amazon Lex V2 considers intents with the matching context as a trigger as the next intent in a session.',
          ),
        ),
      ]),
      sessionAttributes: v.intersect([
        StringMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'Map of key/value pairs representing session-specific context information. It contains application information passed between Amazon Lex V2 and a client application.',
          ),
        ),
      ]),
      originatingRequestId: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('A unique identifier for a specific request.')),
      ]),
      runtimeHints: v.intersect([
        RuntimeHintsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Hints for phrases that a customer is likely to use for a slot. Amazon Lex V2 uses the hints to help determine the correct value of a slot.',
          ),
        ),
      ]),
    }),
  ),
  v.description("The state of the user's session with Amazon Lex V2."),
)

export type SessionState = v.InferOutput<typeof SessionStateSchema>

export const GetSessionResponseSchema = v.partial(
  v.object({
    sessionId: v.intersect([
      NonEmptyStringSchema,
      v.pipe(v.any(), v.description('The identifier of the returned session.')),
    ]),
    messages: v.intersect([
      MessagesSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of messages that were last sent to the user. The messages are ordered based on the order that your returned the messages from your Lambda function or the order that messages are defined in the bot. ',
        ),
      ),
    ]),
    interpretations: v.intersect([
      InterpretationsSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>A list of intents that Amazon Lex V2 determined might satisfy the user's utterance. </p> <p>Each interpretation includes the intent, a score that indicates how confident Amazon Lex V2 is that the interpretation is the correct one, and an optional sentiment response that indicates the sentiment expressed in the utterance.</p>",
        ),
      ),
    ]),
    sessionState: v.intersect([
      SessionStateSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Represents the current state of the dialog between the user and the bot.</p> <p>You can use this to determine the progress of the conversation and what the next action might be.</p>',
        ),
      ),
    ]),
  }),
)

export type GetSessionResponse = v.InferOutput<typeof GetSessionResponseSchema>

export const BlobStreamSchema = v.string()

export type BlobStream = v.InferOutput<typeof BlobStreamSchema>

export const PutSessionResponseSchema = v.partial(
  v.object({
    audioStream: v.intersect([
      BlobStreamSchema,
      v.pipe(
        v.any(),
        v.description(
          'If the requested content type was audio, the audio version of the message to convey to the user.',
        ),
      ),
    ]),
  }),
)

export type PutSessionResponse = v.InferOutput<typeof PutSessionResponseSchema>

export const DependencyFailedExceptionSchema = v.any()

export type DependencyFailedException = v.InferOutput<typeof DependencyFailedExceptionSchema>

export const BadGatewayExceptionSchema = v.any()

export type BadGatewayException = v.InferOutput<typeof BadGatewayExceptionSchema>

export const NameSchema = v.pipe(
  v.string(),
  v.regex(/^([0-9a-zA-Z][_-]?)+$/),
  v.minCodePoints(1),
  v.maxCodePoints(100),
)

export type Name = v.InferOutput<typeof NameSchema>

export const RecognizedBotMemberSchema = v.pipe(
  v.object({
    botId: v.intersect([
      BotIdentifierSchema,
      v.pipe(
        v.any(),
        v.description('The identifier of the bot member that processes the request.'),
      ),
    ]),
    botName: v.optional(
      v.intersect([
        NameSchema,
        v.pipe(v.any(), v.description('The name of the bot member that processes the request.')),
      ]),
    ),
  }),
  v.description('The bot member that processes the request.'),
)

export type RecognizedBotMember = v.InferOutput<typeof RecognizedBotMemberSchema>

export const RecognizeTextResponseSchema = v.partial(
  v.object({
    messages: v.intersect([
      MessagesSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of messages last sent to the user. The messages are ordered based on the order that you returned the messages from your Lambda function or the order that the messages are defined in the bot.',
        ),
      ),
    ]),
    sessionState: v.intersect([
      SessionStateSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Represents the current state of the dialog between the user and the bot. </p> <p>Use this to determine the progress of the conversation and what the next action may be.</p>',
        ),
      ),
    ]),
    interpretations: v.intersect([
      InterpretationsSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>A list of intents that Amazon Lex V2 determined might satisfy the user's utterance. </p> <p>Each interpretation includes the intent, a score that indicates now confident Amazon Lex V2 is that the interpretation is the correct one, and an optional sentiment response that indicates the sentiment expressed in the utterance.</p>",
        ),
      ),
    ]),
    requestAttributes: v.intersect([
      StringMapSchema,
      v.pipe(v.any(), v.description('The attributes sent in the request.')),
    ]),
    sessionId: v.intersect([
      SessionIdSchema,
      v.pipe(v.any(), v.description('The identifier of the session in use.')),
    ]),
    recognizedBotMember: v.intersect([
      RecognizedBotMemberSchema,
      v.pipe(v.any(), v.description('The bot member that recognized the text.')),
    ]),
  }),
)

export type RecognizeTextResponse = v.InferOutput<typeof RecognizeTextResponseSchema>

export const RecognizeUtteranceResponseSchema = v.partial(
  v.object({
    audioStream: v.intersect([
      BlobStreamSchema,
      v.pipe(
        v.any(),
        v.description(
          'The prompt or statement to send to the user. This is based on the bot configuration and context. For example, if Amazon Lex V2 did not understand the user intent, it sends the <code>clarificationPrompt</code> configured for the bot. If the intent requires confirmation before taking the fulfillment action, it sends the <code>confirmationPrompt</code>. Another example: Suppose that the Lambda function successfully fulfilled the intent, and sent a message to convey to the user. Then Amazon Lex V2 sends that message in the response.',
        ),
      ),
    ]),
  }),
)

export type RecognizeUtteranceResponse = v.InferOutput<typeof RecognizeUtteranceResponseSchema>

export const DeleteSessionRequestSchema = v.partial(v.object({}))

export type DeleteSessionRequest = v.InferOutput<typeof DeleteSessionRequestSchema>

export const GetSessionRequestSchema = v.partial(v.object({}))

export type GetSessionRequest = v.InferOutput<typeof GetSessionRequestSchema>

export const ParameterNameSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100))

export type ParameterName = v.InferOutput<typeof ParameterNameSchema>

export const PutSessionRequestSchema = v.object({
  messages: v.optional(
    v.intersect([
      MessagesSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of messages to send to the user. Messages are sent in the order that they are defined in the list.',
        ),
      ),
    ]),
  ),
  sessionState: v.intersect([
    SessionStateSchema,
    v.pipe(
      v.any(),
      v.description(
        'Sets the state of the session with the user. You can use this to set the current intent, attributes, context, and dialog action. Use the dialog action to determine the next step that Amazon Lex V2 should use in the conversation with the user.',
      ),
    ),
  ]),
  requestAttributes: v.optional(
    v.intersect([
      StringMapSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>Request-specific information passed between Amazon Lex V2 and the client application.</p> <p>The namespace <code>x-amz-lex:</code> is reserved for special attributes. Don't create any request attributes with the prefix <code>x-amz-lex:</code>.</p>",
        ),
      ),
    ]),
  ),
})

export type PutSessionRequest = v.InferOutput<typeof PutSessionRequestSchema>

export const RecognizeTextRequestSchema = v.object({
  text: v.intersect([
    TextSchema,
    v.pipe(
      v.any(),
      v.description('The text that the user entered. Amazon Lex V2 interprets this text.'),
    ),
  ]),
  sessionState: v.optional(
    v.intersect([
      SessionStateSchema,
      v.pipe(
        v.any(),
        v.description('The current state of the dialog between the user and the bot.'),
      ),
    ]),
  ),
  requestAttributes: v.optional(
    v.intersect([
      StringMapSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>Request-specific information passed between the client application and Amazon Lex V2 </p> <p>The namespace <code>x-amz-lex:</code> is reserved for special attributes. Don't create any request attributes with the prefix <code>x-amz-lex:</code>.</p>",
        ),
      ),
    ]),
  ),
})

export type RecognizeTextRequest = v.InferOutput<typeof RecognizeTextRequestSchema>

export const SensitiveNonEmptyStringSchema = v.string()

export type SensitiveNonEmptyString = v.InferOutput<typeof SensitiveNonEmptyStringSchema>

export const RecognizeUtteranceRequestSchema = v.partial(
  v.object({
    inputStream: v.intersect([
      BlobStreamSchema,
      v.pipe(
        v.any(),
        v.description(
          'User input in PCM or Opus audio format or text format as described in the <code>requestContentType</code> parameter.',
        ),
      ),
    ]),
  }),
)

export type RecognizeUtteranceRequest = v.InferOutput<typeof RecognizeUtteranceRequestSchema>

export const ShapeSchema = v.picklist(['Scalar', 'List', 'Composite'])

export type Shape = v.InferOutput<typeof ShapeSchema>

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

export const getBotsBotIdBotAliasesBotAliasIdBotLocalesLocaleIdSessionsSessionIdHandler =
  defineHandler({
    param: v.object({
      botId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)),
      botAliasId: v.string(),
      localeId: v.pipe(v.string(), v.minCodePoints(1)),
      sessionId: v.pipe(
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
    response: GetSessionResponseSchema,
  })

export const postBotsBotIdBotAliasesBotAliasIdBotLocalesLocaleIdSessionsSessionIdHandler =
  defineHandler({
    param: v.object({
      botId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)),
      botAliasId: v.string(),
      localeId: v.pipe(v.string(), v.minCodePoints(1)),
      sessionId: v.pipe(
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
        responsecontenttype: v.pipe(v.string(), v.minCodePoints(1)),
      }),
    ),
    json: v.object({
      messages: v.optional(
        v.pipe(
          v.pipe(v.array(MessageSchema), v.maxLength(10)),
          v.description(
            'A list of messages to send to the user. Messages are sent in the order that they are defined in the list.',
          ),
        ),
      ),
      sessionState: v.pipe(
        v.partial(
          v.object({
            dialogAction: v.intersect([
              DialogActionSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The next step that Amazon Lex V2 should take in the conversation with a user.',
                ),
              ),
            ]),
            intent: v.intersect([
              IntentSchema,
              v.pipe(v.any(), v.description('The active intent that Amazon Lex V2 is processing.')),
            ]),
            activeContexts: v.intersect([
              ActiveContextsListSchema,
              v.pipe(
                v.any(),
                v.description(
                  'One or more contexts that indicate to Amazon Lex V2 the context of a request. When a context is active, Amazon Lex V2 considers intents with the matching context as a trigger as the next intent in a session.',
                ),
              ),
            ]),
            sessionAttributes: v.intersect([
              StringMapSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Map of key/value pairs representing session-specific context information. It contains application information passed between Amazon Lex V2 and a client application.',
                ),
              ),
            ]),
            originatingRequestId: v.intersect([
              NonEmptyStringSchema,
              v.pipe(v.any(), v.description('A unique identifier for a specific request.')),
            ]),
            runtimeHints: v.intersect([
              RuntimeHintsSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Hints for phrases that a customer is likely to use for a slot. Amazon Lex V2 uses the hints to help determine the correct value of a slot.',
                ),
              ),
            ]),
          }),
        ),
        v.description("The state of the user's session with Amazon Lex V2."),
      ),
      requestAttributes: v.optional(
        v.pipe(
          v.record(v.string(), StringSchema),
          v.description(
            "<p>Request-specific information passed between Amazon Lex V2 and the client application.</p> <p>The namespace <code>x-amz-lex:</code> is reserved for special attributes. Don't create any request attributes with the prefix <code>x-amz-lex:</code>.</p>",
          ),
        ),
      ),
    }),
    response: PutSessionResponseSchema,
  })

export const deleteBotsBotIdBotAliasesBotAliasIdBotLocalesLocaleIdSessionsSessionIdHandler =
  defineHandler({
    param: v.object({
      botId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)),
      botAliasId: v.string(),
      localeId: v.pipe(v.string(), v.minCodePoints(1)),
      sessionId: v.pipe(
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

export const postBotsBotIdBotAliasesBotAliasIdBotLocalesLocaleIdSessionsSessionIdTextHandler =
  defineHandler({
    param: v.object({
      botId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)),
      botAliasId: v.string(),
      localeId: v.pipe(v.string(), v.minCodePoints(1)),
      sessionId: v.pipe(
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
      text: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
        v.description('The text that the user entered. Amazon Lex V2 interprets this text.'),
      ),
      sessionState: v.optional(
        v.pipe(
          v.partial(
            v.object({
              dialogAction: v.intersect([
                DialogActionSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The next step that Amazon Lex V2 should take in the conversation with a user.',
                  ),
                ),
              ]),
              intent: v.intersect([
                IntentSchema,
                v.pipe(
                  v.any(),
                  v.description('The active intent that Amazon Lex V2 is processing.'),
                ),
              ]),
              activeContexts: v.intersect([
                ActiveContextsListSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'One or more contexts that indicate to Amazon Lex V2 the context of a request. When a context is active, Amazon Lex V2 considers intents with the matching context as a trigger as the next intent in a session.',
                  ),
                ),
              ]),
              sessionAttributes: v.intersect([
                StringMapSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Map of key/value pairs representing session-specific context information. It contains application information passed between Amazon Lex V2 and a client application.',
                  ),
                ),
              ]),
              originatingRequestId: v.intersect([
                NonEmptyStringSchema,
                v.pipe(v.any(), v.description('A unique identifier for a specific request.')),
              ]),
              runtimeHints: v.intersect([
                RuntimeHintsSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Hints for phrases that a customer is likely to use for a slot. Amazon Lex V2 uses the hints to help determine the correct value of a slot.',
                  ),
                ),
              ]),
            }),
          ),
          v.description("The state of the user's session with Amazon Lex V2."),
        ),
      ),
      requestAttributes: v.optional(
        v.pipe(
          v.record(v.string(), StringSchema),
          v.description(
            "<p>Request-specific information passed between the client application and Amazon Lex V2 </p> <p>The namespace <code>x-amz-lex:</code> is reserved for special attributes. Don't create any request attributes with the prefix <code>x-amz-lex:</code>.</p>",
          ),
        ),
      ),
    }),
    response: RecognizeTextResponseSchema,
  })

export const postBotsBotIdBotAliasesBotAliasIdBotLocalesLocaleIdSessionsSessionIdUtteranceContentTypeHandler =
  defineHandler({
    param: v.object({
      botId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)),
      botAliasId: v.string(),
      localeId: v.pipe(v.string(), v.minCodePoints(1)),
      sessionId: v.pipe(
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
      'x-amz-lex-session-state': v.optional(v.string()),
      'x-amz-lex-request-attributes': v.optional(v.string()),
      'content-type': v.pipe(v.string(), v.minCodePoints(1)),
      'response-content-type': v.optional(v.pipe(v.string(), v.minCodePoints(1))),
    }),
    json: v.partial(
      v.object({
        inputStream: v.pipe(
          v.string(),
          v.description(
            'User input in PCM or Opus audio format or text format as described in the <code>requestContentType</code> parameter.',
          ),
        ),
      }),
    ),
    response: RecognizeUtteranceResponseSchema,
  })
