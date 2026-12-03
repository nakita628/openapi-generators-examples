import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const BotIdentifierSchema = type('string')
  .and(/^[0-9a-zA-Z]+$/)
  .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters'))

export type BotIdentifier = typeof BotIdentifierSchema.infer

export const BotAliasIdentifierSchema = type('string')

export type BotAliasIdentifier = typeof BotAliasIdentifierSchema.infer

export const LocaleIdSchema = type('string').narrow(
  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
)

export type LocaleId = typeof LocaleIdSchema.infer

export const SessionIdSchema = type('string')
  .and(/[0-9a-zA-Z._:-]+/)
  .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type SessionId = typeof SessionIdSchema.infer

export const DeleteSessionResponseSchema = type({
  'botId?': type(BotIdentifierSchema).and(
    type('unknown').describe('The identifier of the bot that contained the session data.'),
  ),
  'botAliasId?': type(BotAliasIdentifierSchema).and(
    type('unknown').describe(
      'The alias identifier in use for the bot that contained the session data.',
    ),
  ),
  'localeId?': type(LocaleIdSchema).and(
    type('unknown').describe('The locale where the session was used.'),
  ),
  'sessionId?': type(SessionIdSchema).and(
    type('unknown').describe('The identifier of the deleted session.'),
  ),
})

export type DeleteSessionResponse = typeof DeleteSessionResponseSchema.infer

export const AccessDeniedExceptionSchema = type('unknown')

export type AccessDeniedException = typeof AccessDeniedExceptionSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const ValidationExceptionSchema = type('unknown')

export type ValidationException = typeof ValidationExceptionSchema.infer

export const ThrottlingExceptionSchema = type('unknown')

export type ThrottlingException = typeof ThrottlingExceptionSchema.infer

export const InternalServerExceptionSchema = type('unknown')

export type InternalServerException = typeof InternalServerExceptionSchema.infer

export const ConflictExceptionSchema = type('unknown')

export type ConflictException = typeof ConflictExceptionSchema.infer

export const NonEmptyStringSchema = type('string').narrow(
  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
)

export type NonEmptyString = typeof NonEmptyStringSchema.infer

export const TextSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type Text = typeof TextSchema.infer

export const MessageContentTypeSchema = type(
  "'CustomPayload' | 'ImageResponseCard' | 'PlainText' | 'SSML'",
)

export type MessageContentType = typeof MessageContentTypeSchema.infer

export const AttachmentTitleSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))

export type AttachmentTitle = typeof AttachmentTitleSchema.infer

export const AttachmentUrlSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))

export type AttachmentUrl = typeof AttachmentUrlSchema.infer

export const ButtonTextSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))

export type ButtonText = typeof ButtonTextSchema.infer

export const ButtonValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))

export type ButtonValue = typeof ButtonValueSchema.infer

export const ButtonSchema = type({
  text: type(ButtonTextSchema).and(
    type('unknown').describe('The text that is displayed on the button.'),
  ),
  value: type(ButtonValueSchema).and(
    type('unknown').describe('The value returned to Amazon Lex V2 when a user chooses the button.'),
  ),
}).describe('A button that appears on a response card show to the user.')

export type Button = typeof ButtonSchema.infer

export const ButtonsListSchema = type(type(ButtonSchema).array()).and(type('0 <= unknown[] <= 5'))

export type ButtonsList = typeof ButtonsListSchema.infer

export const ImageResponseCardSchema = type({
  title: type(AttachmentTitleSchema).and(
    type('unknown').describe(
      'The title to display on the response card. The format of the title is determined by the platform displaying the response card.',
    ),
  ),
  'subtitle?': type(AttachmentTitleSchema).and(
    type('unknown').describe(
      'The subtitle to display on the response card. The format of the subtitle is determined by the platform displaying the response card.',
    ),
  ),
  'imageUrl?': type(AttachmentUrlSchema).and(
    type('unknown').describe(
      'The URL of an image to display on the response card. The image URL must be publicly available so that the platform displaying the response card has access to the image.',
    ),
  ),
  'buttons?': type(ButtonsListSchema).and(
    type('unknown').describe(
      'A list of buttons that should be displayed on the response card. The arrangement of the buttons is determined by the platform that displays the button.',
    ),
  ),
}).describe(
  '<p>A card that is shown to the user by a messaging platform. You define the contents of the card, the card is displayed by the platform. </p> <p>When you use a response card, the response from the user is constrained to the text associated with a button on the card.</p>',
)

export type ImageResponseCard = typeof ImageResponseCardSchema.infer

export const MessageSchema = type({
  'content?': type(TextSchema).and(type('unknown').describe('The text of the message.')),
  contentType: type(MessageContentTypeSchema).and(
    type('unknown').describe('Indicates the type of response.'),
  ),
  'imageResponseCard?': ImageResponseCardSchema,
}).describe('Container for text that is returned to the customer..')

export type Message = typeof MessageSchema.infer

export const MessagesSchema = type(type(MessageSchema).array()).and(type('unknown[] <= 10'))

export type Messages = typeof MessagesSchema.infer

export const DoubleSchema = type('number')

export type Double = typeof DoubleSchema.infer

export const ConfidenceScoreSchema = type({
  'score?': type(DoubleSchema).and(
    type('unknown').describe(
      "A score that indicates how confident Amazon Lex V2 is that an intent satisfies the user's intent. Ranges between 0.00 and 1.00. Higher scores indicate higher confidence.",
    ),
  ),
}).describe(
  "Provides a score that indicates the confidence that Amazon Lex V2 has that an intent is the one that satisfies the user's intent.",
)

export type ConfidenceScore = typeof ConfidenceScoreSchema.infer

export const SentimentTypeSchema = type("'MIXED' | 'NEGATIVE' | 'NEUTRAL' | 'POSITIVE'")

export type SentimentType = typeof SentimentTypeSchema.infer

export const SentimentScoreSchema = type({
  'positive?': type(DoubleSchema).and(
    type('unknown').describe(
      'The level of confidence that Amazon Comprehend has in the accuracy of its detection of the <code>POSITIVE</code> sentiment.',
    ),
  ),
  'negative?': type(DoubleSchema).and(
    type('unknown').describe(
      'The level of confidence that Amazon Comprehend has in the accuracy of its detection of the <code>NEGATIVE</code> sentiment.',
    ),
  ),
  'neutral?': type(DoubleSchema).and(
    type('unknown').describe(
      'The level of confidence that Amazon Comprehend has in the accuracy of its detection of the <code>NEUTRAL</code> sentiment.',
    ),
  ),
  'mixed?': type(DoubleSchema).and(
    type('unknown').describe(
      'The level of confidence that Amazon Comprehend has in the accuracy of its detection of the <code>MIXED</code> sentiment.',
    ),
  ),
}).describe('The individual sentiment responses for the utterance.')

export type SentimentScore = typeof SentimentScoreSchema.infer

export const SentimentResponseSchema = type({
  'sentiment?': type(SentimentTypeSchema).and(
    type('unknown').describe(
      "The overall sentiment expressed in the user's response. This is the sentiment most likely expressed by the user based on the analysis by Amazon Comprehend.",
    ),
  ),
  'sentimentScore?': SentimentScoreSchema,
}).describe(
  '<p>Provides information about the sentiment expressed in a user\'s response in a conversation. Sentiments are determined using Amazon Comprehend. Sentiments are only returned if they are enabled for the bot.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/how-sentiment.html"> Determine Sentiment </a> in the <i>Amazon Comprehend developer guide</i>.</p>',
)

export type SentimentResponse = typeof SentimentResponseSchema.infer

export const StringListSchema = type(NonEmptyStringSchema).array()

export type StringList = typeof StringListSchema.infer

export const ValueSchema = type({
  'originalValue?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The text of the utterance from the user that was entered for the slot.',
    ),
  ),
  interpretedValue: type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The value that Amazon Lex V2 determines for the slot. The actual value depends on the setting of the value selection strategy for the bot. You can choose to use the value entered by the user, or you can have Amazon Lex V2 choose the first value in the <code>resolvedValues</code> list.',
    ),
  ),
  'resolvedValues?': type(StringListSchema).and(
    type('unknown').describe('A list of additional values that have been recognized for the slot.'),
  ),
}).describe('The value of a slot.')

export type Value = typeof ValueSchema.infer

export const SlotsSchema = scope({
  ValueSchema: ValueSchema,
  SlotsSchema: { '[string]': 'SlotSchema' },
  ValuesSchema: 'SlotSchema[]',
  SlotSchema: [
    {
      'value?': ['ValueSchema', '&', ['unknown', '@', 'The current value of the slot.']],
      'values?': [
        'ValuesSchema',
        '&',
        [
          'unknown',
          '@',
          'A list of one or more values that the user provided for the slot. For example, if a for a slot that elicits pizza toppings, the values might be "pepperoni" and "pineapple." ',
        ],
      ],
      'subSlots?': [
        'SlotsSchema',
        '&',
        ['unknown', '@', 'The constituent sub slots of a composite slot.'],
      ],
    },
    '@',
    'A value that Amazon Lex V2 uses to fulfill an intent. ',
  ],
}).export().SlotsSchema

export type Slots = typeof SlotsSchema.infer

export const SlotSchema = scope({
  ValueSchema: ValueSchema,
  SlotsSchema: { '[string]': 'SlotSchema' },
  ValuesSchema: 'SlotSchema[]',
  SlotSchema: [
    {
      'value?': ['ValueSchema', '&', ['unknown', '@', 'The current value of the slot.']],
      'values?': [
        'ValuesSchema',
        '&',
        [
          'unknown',
          '@',
          'A list of one or more values that the user provided for the slot. For example, if a for a slot that elicits pizza toppings, the values might be "pepperoni" and "pineapple." ',
        ],
      ],
      'subSlots?': [
        'SlotsSchema',
        '&',
        ['unknown', '@', 'The constituent sub slots of a composite slot.'],
      ],
    },
    '@',
    'A value that Amazon Lex V2 uses to fulfill an intent. ',
  ],
}).export().SlotSchema

export type Slot = typeof SlotSchema.infer

export const ValuesSchema = scope({
  ValueSchema: ValueSchema,
  SlotsSchema: { '[string]': 'SlotSchema' },
  ValuesSchema: 'SlotSchema[]',
  SlotSchema: [
    {
      'value?': ['ValueSchema', '&', ['unknown', '@', 'The current value of the slot.']],
      'values?': [
        'ValuesSchema',
        '&',
        [
          'unknown',
          '@',
          'A list of one or more values that the user provided for the slot. For example, if a for a slot that elicits pizza toppings, the values might be "pepperoni" and "pineapple." ',
        ],
      ],
      'subSlots?': [
        'SlotsSchema',
        '&',
        ['unknown', '@', 'The constituent sub slots of a composite slot.'],
      ],
    },
    '@',
    'A value that Amazon Lex V2 uses to fulfill an intent. ',
  ],
}).export().ValuesSchema

export type Values = typeof ValuesSchema.infer

export const IntentStateSchema = type(
  "'Failed' | 'Fulfilled' | 'InProgress' | 'ReadyForFulfillment' | 'Waiting' | 'FulfillmentInProgress'",
)

export type IntentState = typeof IntentStateSchema.infer

export const ConfirmationStateSchema = type("'Confirmed' | 'Denied' | 'None'")

export type ConfirmationState = typeof ConfirmationStateSchema.infer

export const IntentSchema = type({
  name: type(NonEmptyStringSchema).and(type('unknown').describe('The name of the intent.')),
  'slots?': type(SlotsSchema).and(
    type('unknown').describe(
      'A map of all of the slots for the intent. The name of the slot maps to the value of the slot. If a slot has not been filled, the value is null.',
    ),
  ),
  'state?': type(IntentStateSchema).and(
    type('unknown').describe('Contains fulfillment information for the intent. '),
  ),
  'confirmationState?': type(ConfirmationStateSchema).and(
    type('unknown').describe(
      'Contains information about whether fulfillment of the intent has been confirmed.',
    ),
  ),
}).describe('The current intent that Amazon Lex V2 is attempting to fulfill.')

export type Intent = typeof IntentSchema.infer

export const InterpretationSchema = type({
  'nluConfidence?': type(ConfidenceScoreSchema).and(
    type('unknown').describe(
      'Determines the threshold where Amazon Lex V2 will insert the <code>AMAZON.FallbackIntent</code>, <code>AMAZON.KendraSearchIntent</code>, or both when returning alternative intents in a response. <code>AMAZON.FallbackIntent</code> and <code>AMAZON.KendraSearchIntent</code> are only inserted if they are configured for the bot.',
    ),
  ),
  'sentimentResponse?': type(SentimentResponseSchema).and(
    type('unknown').describe(
      '<p>The sentiment expressed in an utterance. </p> <p>When the bot is configured to send utterances to Amazon Comprehend for sentiment analysis, this field contains the result of the analysis.</p>',
    ),
  ),
  'intent?': type(IntentSchema).and(
    type('unknown').describe(
      "A list of intents that might satisfy the user's utterance. The intents are ordered by the confidence score.",
    ),
  ),
}).describe(
  "An intent that Amazon Lex V2 determined might satisfy the user's utterance. The intents are ordered by the confidence score. ",
)

export type Interpretation = typeof InterpretationSchema.infer

export const InterpretationsSchema = type(type(InterpretationSchema).array()).and(
  type('unknown[] <= 5'),
)

export type Interpretations = typeof InterpretationsSchema.infer

export const DialogActionTypeSchema = type(
  "'Close' | 'ConfirmIntent' | 'Delegate' | 'ElicitIntent' | 'ElicitSlot' | 'None'",
)

export type DialogActionType = typeof DialogActionTypeSchema.infer

export const StyleTypeSchema = type("'Default' | 'SpellByLetter' | 'SpellByWord'")

export type StyleType = typeof StyleTypeSchema.infer

export const ElicitSubSlotSchema = scope({
  NonEmptyStringSchema: NonEmptyStringSchema,
  ElicitSubSlotSchema: [
    {
      name: [
        'NonEmptyStringSchema',
        '&',
        ['unknown', '@', 'The name of the slot that should be elicited from the user.'],
      ],
      'subSlotToElicit?': [
        'ElicitSubSlotSchema',
        '&',
        ['unknown', '@', 'The field is not supported.'],
      ],
    },
    '@',
    'The specific constituent sub slot of the composite slot to elicit in dialog action.',
  ],
}).export().ElicitSubSlotSchema

export type ElicitSubSlot = typeof ElicitSubSlotSchema.infer

export const DialogActionSchema = type({
  type: type(DialogActionTypeSchema).and(
    type('unknown').describe(
      '<p>The next action that the bot should take in its interaction with the user. The possible values are:</p> <ul> <li> <p> <code>Close</code> - Indicates that there will not be a response from the user. For example, the statement "Your order has been placed" does not require a response.</p> </li> <li> <p> <code>ConfirmIntent</code> - The next action is asking the user if the intent is complete and ready to be fulfilled. This is a yes/no question such as "Place the order?"</p> </li> <li> <p> <code>Delegate</code> - The next action is determined by Amazon Lex V2.</p> </li> <li> <p> <code>ElicitIntent</code> - The next action is to elicit an intent from the user.</p> </li> <li> <p> <code>ElicitSlot</code> - The next action is to elicit a slot value from the user.</p> </li> </ul>',
    ),
  ),
  'slotToElicit?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The name of the slot that should be elicited from the user.'),
  ),
  'slotElicitationStyle?': type(StyleTypeSchema).and(
    type('unknown').describe(
      '<p>Configures the slot to use spell-by-letter or spell-by-word style. When you use a style on a slot, users can spell out their input to make it clear to your bot.</p> <ul> <li> <p>Spell by letter - "b" "o" "b"</p> </li> <li> <p>Spell by word - "b as in boy" "o as in oscar" "b as in boy"</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/lexv2/latest/dg/using-spelling.html"> Using spelling to enter slot values </a>.</p>',
    ),
  ),
  'subSlotToElicit?': type(ElicitSubSlotSchema).and(
    type('unknown').describe(
      'The name of the constituent sub slot of the composite slot specified in slotToElicit that should be elicited from the user.',
    ),
  ),
}).describe('The next action that Amazon Lex V2 should take.')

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
  timeToLiveInSeconds: type(ActiveContextTimeToLiveInSecondsSchema).and(
    type('unknown').describe(
      'The number of seconds that the context is active. You can specify between 5 and 86400 seconds (24 hours).',
    ),
  ),
  turnsToLive: type(ActiveContextTurnsToLiveSchema).and(
    type('unknown').describe(
      'The number of turns that the context is active. You can specify up to 20 turns. Each request and response from the bot is a turn.',
    ),
  ),
}).describe(
  'The time that a context is active. You can specify the time to live in seconds or in conversation turns.',
)

export type ActiveContextTimeToLive = typeof ActiveContextTimeToLiveSchema.infer

export const ActiveContextParametersMapSchema = type({ '[string]': TextSchema })

export type ActiveContextParametersMap = typeof ActiveContextParametersMapSchema.infer

export const ActiveContextSchema = type({
  name: type(ActiveContextNameSchema).and(type('unknown').describe('The name of the context.')),
  timeToLive: type(ActiveContextTimeToLiveSchema).and(
    type('unknown').describe(
      'Indicates the number of turns or seconds that the context is active. Once the time to live expires, the context is no longer returned in a response.',
    ),
  ),
  contextAttributes: type(ActiveContextParametersMapSchema).and(
    type('unknown').describe(
      "<p>A list of contexts active for the request. A context can be activated when a previous intent is fulfilled, or by including the context in the request.</p> <p>If you don't specify a list of contexts, Amazon Lex V2 will use the current list of contexts for the session. If you specify an empty list, all contexts for the session are cleared. </p>",
    ),
  ),
}).describe(
  '<p>Contains information about the contexts that a user is using in a session. You can configure Amazon Lex V2 to set a context when an intent is fulfilled, or you can set a context using the , , or operations.</p> <p>Use a context to indicate to Amazon Lex V2 intents that should be used as follow-up intents. For example, if the active context is <code>order-fulfilled</code>, only intents that have <code>order-fulfilled</code> configured as a trigger are considered for follow up.</p>',
)

export type ActiveContext = typeof ActiveContextSchema.infer

export const ActiveContextsListSchema = type(type(ActiveContextSchema).array()).and(
  type('0 <= unknown[] <= 20'),
)

export type ActiveContextsList = typeof ActiveContextsListSchema.infer

export const StringSchema = type('string')

export type String = typeof StringSchema.infer

export const StringMapSchema = type({ '[string]': StringSchema })

export type StringMap = typeof StringMapSchema.infer

export const RuntimeHintPhraseSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))

export type RuntimeHintPhrase = typeof RuntimeHintPhraseSchema.infer

export const RuntimeHintValueSchema = type({
  phrase: type(RuntimeHintPhraseSchema).and(
    type('unknown').describe(
      "The phrase that Amazon Lex V2 should look for in the user's input to the bot.",
    ),
  ),
}).describe(
  "Provides the phrase that Amazon Lex V2 should look for in the user's input to the bot.",
)

export type RuntimeHintValue = typeof RuntimeHintValueSchema.infer

export const RuntimeHintValuesListSchema = type(type(RuntimeHintValueSchema).array()).and(
  type('1 <= unknown[] <= 100'),
)

export type RuntimeHintValuesList = typeof RuntimeHintValuesListSchema.infer

export const SlotHintsSlotMapSchema = scope({
  RuntimeHintValuesListSchema: RuntimeHintValuesListSchema,
  SlotHintsSlotMapSchema: { '[string]': 'RuntimeHintDetailsSchema' },
  RuntimeHintDetailsSchema: [
    {
      'runtimeHintValues?': [
        'RuntimeHintValuesListSchema',
        '&',
        [
          'unknown',
          '@',
          'One or more strings that Amazon Lex V2 should look for in the input to the bot. Each phrase is given preference when deciding on slot values.',
        ],
      ],
      'subSlotHints?': [
        'SlotHintsSlotMapSchema',
        '&',
        [
          'unknown',
          '@',
          'A map of constituent sub slot names inside a composite slot in the intent and the phrases that should be added for each sub slot. Inside each composite slot hints, this structure provides a mechanism to add granular sub slot phrases. Only sub slot hints are supported for composite slots. The intent name, composite slot name and the constituent sub slot names must exist.',
        ],
      ],
    },
    '@',
    'Provides an array of phrases that should be given preference when resolving values for a slot.',
  ],
}).export().SlotHintsSlotMapSchema

export type SlotHintsSlotMap = typeof SlotHintsSlotMapSchema.infer

export const RuntimeHintDetailsSchema = scope({
  RuntimeHintValuesListSchema: RuntimeHintValuesListSchema,
  SlotHintsSlotMapSchema: { '[string]': 'RuntimeHintDetailsSchema' },
  RuntimeHintDetailsSchema: [
    {
      'runtimeHintValues?': [
        'RuntimeHintValuesListSchema',
        '&',
        [
          'unknown',
          '@',
          'One or more strings that Amazon Lex V2 should look for in the input to the bot. Each phrase is given preference when deciding on slot values.',
        ],
      ],
      'subSlotHints?': [
        'SlotHintsSlotMapSchema',
        '&',
        [
          'unknown',
          '@',
          'A map of constituent sub slot names inside a composite slot in the intent and the phrases that should be added for each sub slot. Inside each composite slot hints, this structure provides a mechanism to add granular sub slot phrases. Only sub slot hints are supported for composite slots. The intent name, composite slot name and the constituent sub slot names must exist.',
        ],
      ],
    },
    '@',
    'Provides an array of phrases that should be given preference when resolving values for a slot.',
  ],
}).export().RuntimeHintDetailsSchema

export type RuntimeHintDetails = typeof RuntimeHintDetailsSchema.infer

export const SlotHintsIntentMapSchema = type({ '[string]': SlotHintsSlotMapSchema })

export type SlotHintsIntentMap = typeof SlotHintsIntentMapSchema.infer

export const RuntimeHintsSchema = type({
  'slotHints?': type(SlotHintsIntentMapSchema).and(
    type('unknown').describe(
      '<p>A list of the slots in the intent that should have runtime hints added, and the phrases that should be added for each slot.</p> <p>The first level of the <code>slotHints</code> map is the name of the intent. The second level is the name of the slot within the intent. For more information, see <a href="https://docs.aws.amazon.com/lexv2/latest/dg/using-hints.html">Using hints to improve accuracy</a>.</p> <p>The intent name and slot name must exist.</p>',
    ),
  ),
}).describe(
  '<p>You can provide Amazon Lex V2 with hints to the phrases that a customer is likely to use for a slot. When a slot with hints is resolved, the phrases in the runtime hints are preferred in the resolution. You can provide hints for a maximum of 100 intents. You can provide a maximum of 100 slots.</p> <p>Before you can use runtime hints with an existing bot, you must first rebuild the bot.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/lexv2/latest/dg/using-hints.html">Using runtime hints to improve recognition of slot values</a>.</p>',
)

export type RuntimeHints = typeof RuntimeHintsSchema.infer

export const SessionStateSchema = type({
  'dialogAction?': type(DialogActionSchema).and(
    type('unknown').describe(
      'The next step that Amazon Lex V2 should take in the conversation with a user.',
    ),
  ),
  'intent?': type(IntentSchema).and(
    type('unknown').describe('The active intent that Amazon Lex V2 is processing.'),
  ),
  'activeContexts?': type(ActiveContextsListSchema).and(
    type('unknown').describe(
      'One or more contexts that indicate to Amazon Lex V2 the context of a request. When a context is active, Amazon Lex V2 considers intents with the matching context as a trigger as the next intent in a session.',
    ),
  ),
  'sessionAttributes?': type(StringMapSchema).and(
    type('unknown').describe(
      'Map of key/value pairs representing session-specific context information. It contains application information passed between Amazon Lex V2 and a client application.',
    ),
  ),
  'originatingRequestId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('A unique identifier for a specific request.'),
  ),
  'runtimeHints?': type(RuntimeHintsSchema).and(
    type('unknown').describe(
      'Hints for phrases that a customer is likely to use for a slot. Amazon Lex V2 uses the hints to help determine the correct value of a slot.',
    ),
  ),
}).describe("The state of the user's session with Amazon Lex V2.")

export type SessionState = typeof SessionStateSchema.infer

export const GetSessionResponseSchema = type({
  'sessionId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The identifier of the returned session.'),
  ),
  'messages?': type(MessagesSchema).and(
    type('unknown').describe(
      'A list of messages that were last sent to the user. The messages are ordered based on the order that your returned the messages from your Lambda function or the order that messages are defined in the bot. ',
    ),
  ),
  'interpretations?': type(InterpretationsSchema).and(
    type('unknown').describe(
      "<p>A list of intents that Amazon Lex V2 determined might satisfy the user's utterance. </p> <p>Each interpretation includes the intent, a score that indicates how confident Amazon Lex V2 is that the interpretation is the correct one, and an optional sentiment response that indicates the sentiment expressed in the utterance.</p>",
    ),
  ),
  'sessionState?': type(SessionStateSchema).and(
    type('unknown').describe(
      '<p>Represents the current state of the dialog between the user and the bot.</p> <p>You can use this to determine the progress of the conversation and what the next action might be.</p>',
    ),
  ),
})

export type GetSessionResponse = typeof GetSessionResponseSchema.infer

export const BlobStreamSchema = type('string')

export type BlobStream = typeof BlobStreamSchema.infer

export const PutSessionResponseSchema = type({
  'audioStream?': type(BlobStreamSchema).and(
    type('unknown').describe(
      'If the requested content type was audio, the audio version of the message to convey to the user.',
    ),
  ),
})

export type PutSessionResponse = typeof PutSessionResponseSchema.infer

export const DependencyFailedExceptionSchema = type('unknown')

export type DependencyFailedException = typeof DependencyFailedExceptionSchema.infer

export const BadGatewayExceptionSchema = type('unknown')

export type BadGatewayException = typeof BadGatewayExceptionSchema.infer

export const NameSchema = type('string')
  .and(/^([0-9a-zA-Z][_-]?)+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type Name = typeof NameSchema.infer

export const RecognizedBotMemberSchema = type({
  botId: type(BotIdentifierSchema).and(
    type('unknown').describe('The identifier of the bot member that processes the request.'),
  ),
  'botName?': type(NameSchema).and(
    type('unknown').describe('The name of the bot member that processes the request.'),
  ),
}).describe('The bot member that processes the request.')

export type RecognizedBotMember = typeof RecognizedBotMemberSchema.infer

export const RecognizeTextResponseSchema = type({
  'messages?': type(MessagesSchema).and(
    type('unknown').describe(
      'A list of messages last sent to the user. The messages are ordered based on the order that you returned the messages from your Lambda function or the order that the messages are defined in the bot.',
    ),
  ),
  'sessionState?': type(SessionStateSchema).and(
    type('unknown').describe(
      '<p>Represents the current state of the dialog between the user and the bot. </p> <p>Use this to determine the progress of the conversation and what the next action may be.</p>',
    ),
  ),
  'interpretations?': type(InterpretationsSchema).and(
    type('unknown').describe(
      "<p>A list of intents that Amazon Lex V2 determined might satisfy the user's utterance. </p> <p>Each interpretation includes the intent, a score that indicates now confident Amazon Lex V2 is that the interpretation is the correct one, and an optional sentiment response that indicates the sentiment expressed in the utterance.</p>",
    ),
  ),
  'requestAttributes?': type(StringMapSchema).and(
    type('unknown').describe('The attributes sent in the request.'),
  ),
  'sessionId?': type(SessionIdSchema).and(
    type('unknown').describe('The identifier of the session in use.'),
  ),
  'recognizedBotMember?': type(RecognizedBotMemberSchema).and(
    type('unknown').describe('The bot member that recognized the text.'),
  ),
})

export type RecognizeTextResponse = typeof RecognizeTextResponseSchema.infer

export const RecognizeUtteranceResponseSchema = type({
  'audioStream?': type(BlobStreamSchema).and(
    type('unknown').describe(
      'The prompt or statement to send to the user. This is based on the bot configuration and context. For example, if Amazon Lex V2 did not understand the user intent, it sends the <code>clarificationPrompt</code> configured for the bot. If the intent requires confirmation before taking the fulfillment action, it sends the <code>confirmationPrompt</code>. Another example: Suppose that the Lambda function successfully fulfilled the intent, and sent a message to convey to the user. Then Amazon Lex V2 sends that message in the response.',
    ),
  ),
})

export type RecognizeUtteranceResponse = typeof RecognizeUtteranceResponseSchema.infer

export const DeleteSessionRequestSchema = type({})

export type DeleteSessionRequest = typeof DeleteSessionRequestSchema.infer

export const GetSessionRequestSchema = type({})

export type GetSessionRequest = typeof GetSessionRequestSchema.infer

export const ParameterNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type ParameterName = typeof ParameterNameSchema.infer

export const PutSessionRequestSchema = type({
  'messages?': type(MessagesSchema).and(
    type('unknown').describe(
      'A list of messages to send to the user. Messages are sent in the order that they are defined in the list.',
    ),
  ),
  sessionState: type(SessionStateSchema).and(
    type('unknown').describe(
      'Sets the state of the session with the user. You can use this to set the current intent, attributes, context, and dialog action. Use the dialog action to determine the next step that Amazon Lex V2 should use in the conversation with the user.',
    ),
  ),
  'requestAttributes?': type(StringMapSchema).and(
    type('unknown').describe(
      "<p>Request-specific information passed between Amazon Lex V2 and the client application.</p> <p>The namespace <code>x-amz-lex:</code> is reserved for special attributes. Don't create any request attributes with the prefix <code>x-amz-lex:</code>.</p>",
    ),
  ),
})

export type PutSessionRequest = typeof PutSessionRequestSchema.infer

export const RecognizeTextRequestSchema = type({
  text: type(TextSchema).and(
    type('unknown').describe('The text that the user entered. Amazon Lex V2 interprets this text.'),
  ),
  'sessionState?': type(SessionStateSchema).and(
    type('unknown').describe('The current state of the dialog between the user and the bot.'),
  ),
  'requestAttributes?': type(StringMapSchema).and(
    type('unknown').describe(
      "<p>Request-specific information passed between the client application and Amazon Lex V2 </p> <p>The namespace <code>x-amz-lex:</code> is reserved for special attributes. Don't create any request attributes with the prefix <code>x-amz-lex:</code>.</p>",
    ),
  ),
})

export type RecognizeTextRequest = typeof RecognizeTextRequestSchema.infer

export const SensitiveNonEmptyStringSchema = type('string')

export type SensitiveNonEmptyString = typeof SensitiveNonEmptyStringSchema.infer

export const RecognizeUtteranceRequestSchema = type({
  'inputStream?': type(BlobStreamSchema).and(
    type('unknown').describe(
      'User input in PCM or Opus audio format or text format as described in the <code>requestContentType</code> parameter.',
    ),
  ),
})

export type RecognizeUtteranceRequest = typeof RecognizeUtteranceRequestSchema.infer

export const ShapeSchema = type("'Scalar' | 'List' | 'Composite'")

export type Shape = typeof ShapeSchema.infer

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

export const getBotsBotIdBotAliasesBotAliasIdBotLocalesLocaleIdSessionsSessionIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        botId: type('string')
          .and(/^[0-9a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
        botAliasId: 'string',
        localeId: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        sessionId: type('string')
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
    response: { '~standard': GetSessionResponseSchema['~standard'] },
  })

export const postBotsBotIdBotAliasesBotAliasIdBotLocalesLocaleIdSessionsSessionIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        botId: type('string')
          .and(/^[0-9a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
        botAliasId: 'string',
        localeId: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        sessionId: type('string')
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
        'responsecontenttype?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      })['~standard'],
    },
    json: {
      '~standard': type({
        'messages?': type(type(MessageSchema).array())
          .and(type('unknown[] <= 10'))
          .describe(
            'A list of messages to send to the user. Messages are sent in the order that they are defined in the list.',
          ),
        sessionState: type({
          'dialogAction?': type(DialogActionSchema).and(
            type('unknown').describe(
              'The next step that Amazon Lex V2 should take in the conversation with a user.',
            ),
          ),
          'intent?': type(IntentSchema).and(
            type('unknown').describe('The active intent that Amazon Lex V2 is processing.'),
          ),
          'activeContexts?': type(ActiveContextsListSchema).and(
            type('unknown').describe(
              'One or more contexts that indicate to Amazon Lex V2 the context of a request. When a context is active, Amazon Lex V2 considers intents with the matching context as a trigger as the next intent in a session.',
            ),
          ),
          'sessionAttributes?': type(StringMapSchema).and(
            type('unknown').describe(
              'Map of key/value pairs representing session-specific context information. It contains application information passed between Amazon Lex V2 and a client application.',
            ),
          ),
          'originatingRequestId?': type(NonEmptyStringSchema).and(
            type('unknown').describe('A unique identifier for a specific request.'),
          ),
          'runtimeHints?': type(RuntimeHintsSchema).and(
            type('unknown').describe(
              'Hints for phrases that a customer is likely to use for a slot. Amazon Lex V2 uses the hints to help determine the correct value of a slot.',
            ),
          ),
        }).describe("The state of the user's session with Amazon Lex V2."),
        'requestAttributes?': type({ '[string]': StringSchema }).describe(
          "<p>Request-specific information passed between Amazon Lex V2 and the client application.</p> <p>The namespace <code>x-amz-lex:</code> is reserved for special attributes. Don't create any request attributes with the prefix <code>x-amz-lex:</code>.</p>",
        ),
      })['~standard'],
    },
    response: { '~standard': PutSessionResponseSchema['~standard'] },
  })

export const deleteBotsBotIdBotAliasesBotAliasIdBotLocalesLocaleIdSessionsSessionIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        botId: type('string')
          .and(/^[0-9a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
        botAliasId: 'string',
        localeId: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        sessionId: type('string')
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

export const postBotsBotIdBotAliasesBotAliasIdBotLocalesLocaleIdSessionsSessionIdTextHandler =
  defineHandler({
    param: {
      '~standard': type({
        botId: type('string')
          .and(/^[0-9a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
        botAliasId: 'string',
        localeId: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        sessionId: type('string')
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
        text: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe('The text that the user entered. Amazon Lex V2 interprets this text.'),
        'sessionState?': type({
          'dialogAction?': type(DialogActionSchema).and(
            type('unknown').describe(
              'The next step that Amazon Lex V2 should take in the conversation with a user.',
            ),
          ),
          'intent?': type(IntentSchema).and(
            type('unknown').describe('The active intent that Amazon Lex V2 is processing.'),
          ),
          'activeContexts?': type(ActiveContextsListSchema).and(
            type('unknown').describe(
              'One or more contexts that indicate to Amazon Lex V2 the context of a request. When a context is active, Amazon Lex V2 considers intents with the matching context as a trigger as the next intent in a session.',
            ),
          ),
          'sessionAttributes?': type(StringMapSchema).and(
            type('unknown').describe(
              'Map of key/value pairs representing session-specific context information. It contains application information passed between Amazon Lex V2 and a client application.',
            ),
          ),
          'originatingRequestId?': type(NonEmptyStringSchema).and(
            type('unknown').describe('A unique identifier for a specific request.'),
          ),
          'runtimeHints?': type(RuntimeHintsSchema).and(
            type('unknown').describe(
              'Hints for phrases that a customer is likely to use for a slot. Amazon Lex V2 uses the hints to help determine the correct value of a slot.',
            ),
          ),
        }).describe("The state of the user's session with Amazon Lex V2."),
        'requestAttributes?': type({ '[string]': StringSchema }).describe(
          "<p>Request-specific information passed between the client application and Amazon Lex V2 </p> <p>The namespace <code>x-amz-lex:</code> is reserved for special attributes. Don't create any request attributes with the prefix <code>x-amz-lex:</code>.</p>",
        ),
      })['~standard'],
    },
    response: { '~standard': RecognizeTextResponseSchema['~standard'] },
  })

export const postBotsBotIdBotAliasesBotAliasIdBotLocalesLocaleIdSessionsSessionIdUtteranceContentTypeHandler =
  defineHandler({
    param: {
      '~standard': type({
        botId: type('string')
          .and(/^[0-9a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
        botAliasId: 'string',
        localeId: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        sessionId: type('string')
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
        'x-amz-lex-session-state?': 'string',
        'x-amz-lex-request-attributes?': 'string',
        'content-type': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'response-content-type?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      })['~standard'],
    },
    json: {
      '~standard': type({
        'inputStream?': type('string').describe(
          'User input in PCM or Opus audio format or text format as described in the <code>requestContentType</code> parameter.',
        ),
      })['~standard'],
    },
    response: { '~standard': RecognizeUtteranceResponseSchema['~standard'] },
  })
