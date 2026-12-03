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

export const BotIdentifierSchema = Type.String({
  ref: 'BotIdentifier',
  pattern: '^[0-9a-zA-Z]+$',
  minLength: 10,
  maxLength: 10,
})

export type BotIdentifier = Static<typeof BotIdentifierSchema>

export const BotAliasIdentifierSchema = Type.String({ ref: 'BotAliasIdentifier' })

export type BotAliasIdentifier = Static<typeof BotAliasIdentifierSchema>

export const LocaleIdSchema = Type.String({ ref: 'LocaleId', minLength: 1 })

export type LocaleId = Static<typeof LocaleIdSchema>

export const SessionIdSchema = Type.String({
  ref: 'SessionId',
  pattern: '[0-9a-zA-Z._:-]+',
  minLength: 2,
  maxLength: 100,
})

export type SessionId = Static<typeof SessionIdSchema>

export const DeleteSessionResponseSchema = Type.Object(
  {
    botId: Type.Optional(
      Type.Intersect([
        BotIdentifierSchema,
        Type.Any({ description: 'The identifier of the bot that contained the session data.' }),
      ]),
    ),
    botAliasId: Type.Optional(
      Type.Intersect([
        BotAliasIdentifierSchema,
        Type.Any({
          description: 'The alias identifier in use for the bot that contained the session data.',
        }),
      ]),
    ),
    localeId: Type.Optional(
      Type.Intersect([
        LocaleIdSchema,
        Type.Any({ description: 'The locale where the session was used.' }),
      ]),
    ),
    sessionId: Type.Optional(
      Type.Intersect([
        SessionIdSchema,
        Type.Any({ description: 'The identifier of the deleted session.' }),
      ]),
    ),
  },
  { ref: 'DeleteSessionResponse' },
)

export type DeleteSessionResponse = Static<typeof DeleteSessionResponseSchema>

export const AccessDeniedExceptionSchema = Type.Any({ ref: 'AccessDeniedException' })

export type AccessDeniedException = Static<typeof AccessDeniedExceptionSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const ValidationExceptionSchema = Type.Any({ ref: 'ValidationException' })

export type ValidationException = Static<typeof ValidationExceptionSchema>

export const ThrottlingExceptionSchema = Type.Any({ ref: 'ThrottlingException' })

export type ThrottlingException = Static<typeof ThrottlingExceptionSchema>

export const InternalServerExceptionSchema = Type.Any({ ref: 'InternalServerException' })

export type InternalServerException = Static<typeof InternalServerExceptionSchema>

export const ConflictExceptionSchema = Type.Any({ ref: 'ConflictException' })

export type ConflictException = Static<typeof ConflictExceptionSchema>

export const NonEmptyStringSchema = Type.String({ ref: 'NonEmptyString', minLength: 1 })

export type NonEmptyString = Static<typeof NonEmptyStringSchema>

export const TextSchema = Type.String({ ref: 'Text', minLength: 1, maxLength: 1024 })

export type Text = Static<typeof TextSchema>

export const MessageContentTypeSchema = Type.Union(
  [
    Type.Literal('CustomPayload'),
    Type.Literal('ImageResponseCard'),
    Type.Literal('PlainText'),
    Type.Literal('SSML'),
  ],
  { ref: 'MessageContentType' },
)

export type MessageContentType = Static<typeof MessageContentTypeSchema>

export const AttachmentTitleSchema = Type.String({
  ref: 'AttachmentTitle',
  minLength: 1,
  maxLength: 250,
})

export type AttachmentTitle = Static<typeof AttachmentTitleSchema>

export const AttachmentUrlSchema = Type.String({
  ref: 'AttachmentUrl',
  minLength: 1,
  maxLength: 250,
})

export type AttachmentUrl = Static<typeof AttachmentUrlSchema>

export const ButtonTextSchema = Type.String({ ref: 'ButtonText', minLength: 1, maxLength: 50 })

export type ButtonText = Static<typeof ButtonTextSchema>

export const ButtonValueSchema = Type.String({ ref: 'ButtonValue', minLength: 1, maxLength: 50 })

export type ButtonValue = Static<typeof ButtonValueSchema>

export const ButtonSchema = Type.Object(
  {
    text: Type.Intersect([
      ButtonTextSchema,
      Type.Any({ description: 'The text that is displayed on the button.' }),
    ]),
    value: Type.Intersect([
      ButtonValueSchema,
      Type.Any({
        description: 'The value returned to Amazon Lex V2 when a user chooses the button.',
      }),
    ]),
  },
  { ref: 'Button', description: 'A button that appears on a response card show to the user.' },
)

export type Button = Static<typeof ButtonSchema>

export const ButtonsListSchema = Type.Array(ButtonSchema, {
  ref: 'ButtonsList',
  minItems: 0,
  maxItems: 5,
})

export type ButtonsList = Static<typeof ButtonsListSchema>

export const ImageResponseCardSchema = Type.Object(
  {
    title: Type.Intersect([
      AttachmentTitleSchema,
      Type.Any({
        description:
          'The title to display on the response card. The format of the title is determined by the platform displaying the response card.',
      }),
    ]),
    subtitle: Type.Optional(
      Type.Intersect([
        AttachmentTitleSchema,
        Type.Any({
          description:
            'The subtitle to display on the response card. The format of the subtitle is determined by the platform displaying the response card.',
        }),
      ]),
    ),
    imageUrl: Type.Optional(
      Type.Intersect([
        AttachmentUrlSchema,
        Type.Any({
          description:
            'The URL of an image to display on the response card. The image URL must be publicly available so that the platform displaying the response card has access to the image.',
        }),
      ]),
    ),
    buttons: Type.Optional(
      Type.Intersect([
        ButtonsListSchema,
        Type.Any({
          description:
            'A list of buttons that should be displayed on the response card. The arrangement of the buttons is determined by the platform that displays the button.',
        }),
      ]),
    ),
  },
  {
    ref: 'ImageResponseCard',
    description:
      '<p>A card that is shown to the user by a messaging platform. You define the contents of the card, the card is displayed by the platform. </p> <p>When you use a response card, the response from the user is constrained to the text associated with a button on the card.</p>',
  },
)

export type ImageResponseCard = Static<typeof ImageResponseCardSchema>

export const MessageSchema = Type.Object(
  {
    content: Type.Optional(
      Type.Intersect([TextSchema, Type.Any({ description: 'The text of the message.' })]),
    ),
    contentType: Type.Intersect([
      MessageContentTypeSchema,
      Type.Any({ description: 'Indicates the type of response.' }),
    ]),
    imageResponseCard: Type.Optional(ImageResponseCardSchema),
  },
  { ref: 'Message', description: 'Container for text that is returned to the customer..' },
)

export type Message = Static<typeof MessageSchema>

export const MessagesSchema = Type.Array(MessageSchema, { ref: 'Messages', maxItems: 10 })

export type Messages = Static<typeof MessagesSchema>

export const DoubleSchema = Type.Number({ ref: 'Double' })

export type Double = Static<typeof DoubleSchema>

export const ConfidenceScoreSchema = Type.Object(
  {
    score: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({
          description:
            "A score that indicates how confident Amazon Lex V2 is that an intent satisfies the user's intent. Ranges between 0.00 and 1.00. Higher scores indicate higher confidence.",
        }),
      ]),
    ),
  },
  {
    ref: 'ConfidenceScore',
    description:
      "Provides a score that indicates the confidence that Amazon Lex V2 has that an intent is the one that satisfies the user's intent.",
  },
)

export type ConfidenceScore = Static<typeof ConfidenceScoreSchema>

export const SentimentTypeSchema = Type.Union(
  [
    Type.Literal('MIXED'),
    Type.Literal('NEGATIVE'),
    Type.Literal('NEUTRAL'),
    Type.Literal('POSITIVE'),
  ],
  { ref: 'SentimentType' },
)

export type SentimentType = Static<typeof SentimentTypeSchema>

export const SentimentScoreSchema = Type.Object(
  {
    positive: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({
          description:
            'The level of confidence that Amazon Comprehend has in the accuracy of its detection of the <code>POSITIVE</code> sentiment.',
        }),
      ]),
    ),
    negative: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({
          description:
            'The level of confidence that Amazon Comprehend has in the accuracy of its detection of the <code>NEGATIVE</code> sentiment.',
        }),
      ]),
    ),
    neutral: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({
          description:
            'The level of confidence that Amazon Comprehend has in the accuracy of its detection of the <code>NEUTRAL</code> sentiment.',
        }),
      ]),
    ),
    mixed: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({
          description:
            'The level of confidence that Amazon Comprehend has in the accuracy of its detection of the <code>MIXED</code> sentiment.',
        }),
      ]),
    ),
  },
  { ref: 'SentimentScore', description: 'The individual sentiment responses for the utterance.' },
)

export type SentimentScore = Static<typeof SentimentScoreSchema>

export const SentimentResponseSchema = Type.Object(
  {
    sentiment: Type.Optional(
      Type.Intersect([
        SentimentTypeSchema,
        Type.Any({
          description:
            "The overall sentiment expressed in the user's response. This is the sentiment most likely expressed by the user based on the analysis by Amazon Comprehend.",
        }),
      ]),
    ),
    sentimentScore: Type.Optional(SentimentScoreSchema),
  },
  {
    ref: 'SentimentResponse',
    description:
      '<p>Provides information about the sentiment expressed in a user\'s response in a conversation. Sentiments are determined using Amazon Comprehend. Sentiments are only returned if they are enabled for the bot.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/how-sentiment.html"> Determine Sentiment </a> in the <i>Amazon Comprehend developer guide</i>.</p>',
  },
)

export type SentimentResponse = Static<typeof SentimentResponseSchema>

export const StringListSchema = Type.Array(NonEmptyStringSchema, { ref: 'StringList' })

export type StringList = Static<typeof StringListSchema>

export const ValueSchema = Type.Object(
  {
    originalValue: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description: 'The text of the utterance from the user that was entered for the slot.',
        }),
      ]),
    ),
    interpretedValue: Type.Intersect([
      NonEmptyStringSchema,
      Type.Any({
        description:
          'The value that Amazon Lex V2 determines for the slot. The actual value depends on the setting of the value selection strategy for the bot. You can choose to use the value entered by the user, or you can have Amazon Lex V2 choose the first value in the <code>resolvedValues</code> list.',
      }),
    ]),
    resolvedValues: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description: 'A list of additional values that have been recognized for the slot.',
        }),
      ]),
    ),
  },
  { ref: 'Value', description: 'The value of a slot.' },
)

export type Value = Static<typeof ValueSchema>

export const SlotsSchema = Type.Cyclic(
  {
    ValuesSchema: Type.Array(Type.Ref('SlotSchema')),
    SlotSchema: Type.Object(
      {
        value: Type.Optional(
          Type.Intersect([
            ValueSchema,
            Type.Any({ description: 'The current value of the slot.' }),
          ]),
        ),
        values: Type.Optional(
          Type.Intersect([
            Type.Ref('ValuesSchema'),
            Type.Any({
              description:
                'A list of one or more values that the user provided for the slot. For example, if a for a slot that elicits pizza toppings, the values might be "pepperoni" and "pineapple." ',
            }),
          ]),
        ),
        subSlots: Type.Optional(
          Type.Intersect([
            Type.Ref('SlotsSchema'),
            Type.Any({ description: 'The constituent sub slots of a composite slot.' }),
          ]),
        ),
      },
      { description: 'A value that Amazon Lex V2 uses to fulfill an intent. ' },
    ),
    SlotsSchema: Type.Record(Type.String(), Type.Ref('SlotSchema')),
  },
  'SlotsSchema',
  { ref: 'Slots' },
)

export type Slots = Static<typeof SlotsSchema>

export const SlotSchema = Type.Cyclic(
  {
    SlotsSchema: Type.Record(Type.String(), Type.Ref('SlotSchema')),
    ValuesSchema: Type.Array(Type.Ref('SlotSchema')),
    SlotSchema: Type.Object(
      {
        value: Type.Optional(
          Type.Intersect([
            ValueSchema,
            Type.Any({ description: 'The current value of the slot.' }),
          ]),
        ),
        values: Type.Optional(
          Type.Intersect([
            Type.Ref('ValuesSchema'),
            Type.Any({
              description:
                'A list of one or more values that the user provided for the slot. For example, if a for a slot that elicits pizza toppings, the values might be "pepperoni" and "pineapple." ',
            }),
          ]),
        ),
        subSlots: Type.Optional(
          Type.Intersect([
            Type.Ref('SlotsSchema'),
            Type.Any({ description: 'The constituent sub slots of a composite slot.' }),
          ]),
        ),
      },
      { description: 'A value that Amazon Lex V2 uses to fulfill an intent. ' },
    ),
  },
  'SlotSchema',
  { ref: 'Slot' },
)

export type Slot = Static<typeof SlotSchema>

export const ValuesSchema = Type.Cyclic(
  {
    SlotsSchema: Type.Record(Type.String(), Type.Ref('SlotSchema')),
    SlotSchema: Type.Object(
      {
        value: Type.Optional(
          Type.Intersect([
            ValueSchema,
            Type.Any({ description: 'The current value of the slot.' }),
          ]),
        ),
        values: Type.Optional(
          Type.Intersect([
            Type.Ref('ValuesSchema'),
            Type.Any({
              description:
                'A list of one or more values that the user provided for the slot. For example, if a for a slot that elicits pizza toppings, the values might be "pepperoni" and "pineapple." ',
            }),
          ]),
        ),
        subSlots: Type.Optional(
          Type.Intersect([
            Type.Ref('SlotsSchema'),
            Type.Any({ description: 'The constituent sub slots of a composite slot.' }),
          ]),
        ),
      },
      { description: 'A value that Amazon Lex V2 uses to fulfill an intent. ' },
    ),
    ValuesSchema: Type.Array(Type.Ref('SlotSchema')),
  },
  'ValuesSchema',
  { ref: 'Values' },
)

export type Values = Static<typeof ValuesSchema>

export const IntentStateSchema = Type.Union(
  [
    Type.Literal('Failed'),
    Type.Literal('Fulfilled'),
    Type.Literal('InProgress'),
    Type.Literal('ReadyForFulfillment'),
    Type.Literal('Waiting'),
    Type.Literal('FulfillmentInProgress'),
  ],
  { ref: 'IntentState' },
)

export type IntentState = Static<typeof IntentStateSchema>

export const ConfirmationStateSchema = Type.Union(
  [Type.Literal('Confirmed'), Type.Literal('Denied'), Type.Literal('None')],
  { ref: 'ConfirmationState' },
)

export type ConfirmationState = Static<typeof ConfirmationStateSchema>

export const IntentSchema = Type.Object(
  {
    name: Type.Intersect([
      NonEmptyStringSchema,
      Type.Any({ description: 'The name of the intent.' }),
    ]),
    slots: Type.Optional(
      Type.Intersect([
        SlotsSchema,
        Type.Any({
          description:
            'A map of all of the slots for the intent. The name of the slot maps to the value of the slot. If a slot has not been filled, the value is null.',
        }),
      ]),
    ),
    state: Type.Optional(
      Type.Intersect([
        IntentStateSchema,
        Type.Any({ description: 'Contains fulfillment information for the intent. ' }),
      ]),
    ),
    confirmationState: Type.Optional(
      Type.Intersect([
        ConfirmationStateSchema,
        Type.Any({
          description:
            'Contains information about whether fulfillment of the intent has been confirmed.',
        }),
      ]),
    ),
  },
  { ref: 'Intent', description: 'The current intent that Amazon Lex V2 is attempting to fulfill.' },
)

export type Intent = Static<typeof IntentSchema>

export const InterpretationSchema = Type.Object(
  {
    nluConfidence: Type.Optional(
      Type.Intersect([
        ConfidenceScoreSchema,
        Type.Any({
          description:
            'Determines the threshold where Amazon Lex V2 will insert the <code>AMAZON.FallbackIntent</code>, <code>AMAZON.KendraSearchIntent</code>, or both when returning alternative intents in a response. <code>AMAZON.FallbackIntent</code> and <code>AMAZON.KendraSearchIntent</code> are only inserted if they are configured for the bot.',
        }),
      ]),
    ),
    sentimentResponse: Type.Optional(
      Type.Intersect([
        SentimentResponseSchema,
        Type.Any({
          description:
            '<p>The sentiment expressed in an utterance. </p> <p>When the bot is configured to send utterances to Amazon Comprehend for sentiment analysis, this field contains the result of the analysis.</p>',
        }),
      ]),
    ),
    intent: Type.Optional(
      Type.Intersect([
        IntentSchema,
        Type.Any({
          description:
            "A list of intents that might satisfy the user's utterance. The intents are ordered by the confidence score.",
        }),
      ]),
    ),
  },
  {
    ref: 'Interpretation',
    description:
      "An intent that Amazon Lex V2 determined might satisfy the user's utterance. The intents are ordered by the confidence score. ",
  },
)

export type Interpretation = Static<typeof InterpretationSchema>

export const InterpretationsSchema = Type.Array(InterpretationSchema, {
  ref: 'Interpretations',
  maxItems: 5,
})

export type Interpretations = Static<typeof InterpretationsSchema>

export const DialogActionTypeSchema = Type.Union(
  [
    Type.Literal('Close'),
    Type.Literal('ConfirmIntent'),
    Type.Literal('Delegate'),
    Type.Literal('ElicitIntent'),
    Type.Literal('ElicitSlot'),
    Type.Literal('None'),
  ],
  { ref: 'DialogActionType' },
)

export type DialogActionType = Static<typeof DialogActionTypeSchema>

export const StyleTypeSchema = Type.Union(
  [Type.Literal('Default'), Type.Literal('SpellByLetter'), Type.Literal('SpellByWord')],
  { ref: 'StyleType' },
)

export type StyleType = Static<typeof StyleTypeSchema>

export const ElicitSubSlotSchema = Type.Cyclic(
  {
    ElicitSubSlotSchema: Type.Object(
      {
        name: Type.Intersect([
          NonEmptyStringSchema,
          Type.Any({ description: 'The name of the slot that should be elicited from the user.' }),
        ]),
        subSlotToElicit: Type.Optional(
          Type.Intersect([
            Type.Ref('ElicitSubSlotSchema'),
            Type.Any({ description: 'The field is not supported.' }),
          ]),
        ),
      },
      {
        description:
          'The specific constituent sub slot of the composite slot to elicit in dialog action.',
      },
    ),
  },
  'ElicitSubSlotSchema',
  { ref: 'ElicitSubSlot' },
)

export type ElicitSubSlot = Static<typeof ElicitSubSlotSchema>

export const DialogActionSchema = Type.Object(
  {
    type: Type.Intersect([
      DialogActionTypeSchema,
      Type.Any({
        description:
          '<p>The next action that the bot should take in its interaction with the user. The possible values are:</p> <ul> <li> <p> <code>Close</code> - Indicates that there will not be a response from the user. For example, the statement "Your order has been placed" does not require a response.</p> </li> <li> <p> <code>ConfirmIntent</code> - The next action is asking the user if the intent is complete and ready to be fulfilled. This is a yes/no question such as "Place the order?"</p> </li> <li> <p> <code>Delegate</code> - The next action is determined by Amazon Lex V2.</p> </li> <li> <p> <code>ElicitIntent</code> - The next action is to elicit an intent from the user.</p> </li> <li> <p> <code>ElicitSlot</code> - The next action is to elicit a slot value from the user.</p> </li> </ul>',
      }),
    ]),
    slotToElicit: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The name of the slot that should be elicited from the user.' }),
      ]),
    ),
    slotElicitationStyle: Type.Optional(
      Type.Intersect([
        StyleTypeSchema,
        Type.Any({
          description:
            '<p>Configures the slot to use spell-by-letter or spell-by-word style. When you use a style on a slot, users can spell out their input to make it clear to your bot.</p> <ul> <li> <p>Spell by letter - "b" "o" "b"</p> </li> <li> <p>Spell by word - "b as in boy" "o as in oscar" "b as in boy"</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/lexv2/latest/dg/using-spelling.html"> Using spelling to enter slot values </a>.</p>',
        }),
      ]),
    ),
    subSlotToElicit: Type.Optional(
      Type.Intersect([
        ElicitSubSlotSchema,
        Type.Any({
          description:
            'The name of the constituent sub slot of the composite slot specified in slotToElicit that should be elicited from the user.',
        }),
      ]),
    ),
  },
  { ref: 'DialogAction', description: 'The next action that Amazon Lex V2 should take.' },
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
    timeToLiveInSeconds: Type.Intersect([
      ActiveContextTimeToLiveInSecondsSchema,
      Type.Any({
        description:
          'The number of seconds that the context is active. You can specify between 5 and 86400 seconds (24 hours).',
      }),
    ]),
    turnsToLive: Type.Intersect([
      ActiveContextTurnsToLiveSchema,
      Type.Any({
        description:
          'The number of turns that the context is active. You can specify up to 20 turns. Each request and response from the bot is a turn.',
      }),
    ]),
  },
  {
    ref: 'ActiveContextTimeToLive',
    description:
      'The time that a context is active. You can specify the time to live in seconds or in conversation turns.',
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
        description:
          'Indicates the number of turns or seconds that the context is active. Once the time to live expires, the context is no longer returned in a response.',
      }),
    ]),
    contextAttributes: Type.Intersect([
      ActiveContextParametersMapSchema,
      Type.Any({
        description:
          "<p>A list of contexts active for the request. A context can be activated when a previous intent is fulfilled, or by including the context in the request.</p> <p>If you don't specify a list of contexts, Amazon Lex V2 will use the current list of contexts for the session. If you specify an empty list, all contexts for the session are cleared. </p>",
      }),
    ]),
  },
  {
    ref: 'ActiveContext',
    description:
      '<p>Contains information about the contexts that a user is using in a session. You can configure Amazon Lex V2 to set a context when an intent is fulfilled, or you can set a context using the , , or operations.</p> <p>Use a context to indicate to Amazon Lex V2 intents that should be used as follow-up intents. For example, if the active context is <code>order-fulfilled</code>, only intents that have <code>order-fulfilled</code> configured as a trigger are considered for follow up.</p>',
  },
)

export type ActiveContext = Static<typeof ActiveContextSchema>

export const ActiveContextsListSchema = Type.Array(ActiveContextSchema, {
  ref: 'ActiveContextsList',
  minItems: 0,
  maxItems: 20,
})

export type ActiveContextsList = Static<typeof ActiveContextsListSchema>

export const StringSchema = Type.String({ ref: 'String' })

export type String = Static<typeof StringSchema>

export const StringMapSchema = Type.Record(Type.String(), StringSchema, { ref: 'StringMap' })

export type StringMap = Static<typeof StringMapSchema>

export const RuntimeHintPhraseSchema = Type.String({
  ref: 'RuntimeHintPhrase',
  minLength: 1,
  maxLength: 140,
})

export type RuntimeHintPhrase = Static<typeof RuntimeHintPhraseSchema>

export const RuntimeHintValueSchema = Type.Object(
  {
    phrase: Type.Intersect([
      RuntimeHintPhraseSchema,
      Type.Any({
        description:
          "The phrase that Amazon Lex V2 should look for in the user's input to the bot.",
      }),
    ]),
  },
  {
    ref: 'RuntimeHintValue',
    description:
      "Provides the phrase that Amazon Lex V2 should look for in the user's input to the bot.",
  },
)

export type RuntimeHintValue = Static<typeof RuntimeHintValueSchema>

export const RuntimeHintValuesListSchema = Type.Array(RuntimeHintValueSchema, {
  ref: 'RuntimeHintValuesList',
  minItems: 1,
  maxItems: 100,
})

export type RuntimeHintValuesList = Static<typeof RuntimeHintValuesListSchema>

export const SlotHintsSlotMapSchema = Type.Cyclic(
  {
    RuntimeHintDetailsSchema: Type.Object(
      {
        runtimeHintValues: Type.Optional(
          Type.Intersect([
            RuntimeHintValuesListSchema,
            Type.Any({
              description:
                'One or more strings that Amazon Lex V2 should look for in the input to the bot. Each phrase is given preference when deciding on slot values.',
            }),
          ]),
        ),
        subSlotHints: Type.Optional(
          Type.Intersect([
            Type.Ref('SlotHintsSlotMapSchema'),
            Type.Any({
              description:
                'A map of constituent sub slot names inside a composite slot in the intent and the phrases that should be added for each sub slot. Inside each composite slot hints, this structure provides a mechanism to add granular sub slot phrases. Only sub slot hints are supported for composite slots. The intent name, composite slot name and the constituent sub slot names must exist.',
            }),
          ]),
        ),
      },
      {
        description:
          'Provides an array of phrases that should be given preference when resolving values for a slot.',
      },
    ),
    SlotHintsSlotMapSchema: Type.Record(Type.String(), Type.Ref('RuntimeHintDetailsSchema')),
  },
  'SlotHintsSlotMapSchema',
  { ref: 'SlotHintsSlotMap' },
)

export type SlotHintsSlotMap = Static<typeof SlotHintsSlotMapSchema>

export const RuntimeHintDetailsSchema = Type.Cyclic(
  {
    SlotHintsSlotMapSchema: Type.Record(Type.String(), Type.Ref('RuntimeHintDetailsSchema')),
    RuntimeHintDetailsSchema: Type.Object(
      {
        runtimeHintValues: Type.Optional(
          Type.Intersect([
            RuntimeHintValuesListSchema,
            Type.Any({
              description:
                'One or more strings that Amazon Lex V2 should look for in the input to the bot. Each phrase is given preference when deciding on slot values.',
            }),
          ]),
        ),
        subSlotHints: Type.Optional(
          Type.Intersect([
            Type.Ref('SlotHintsSlotMapSchema'),
            Type.Any({
              description:
                'A map of constituent sub slot names inside a composite slot in the intent and the phrases that should be added for each sub slot. Inside each composite slot hints, this structure provides a mechanism to add granular sub slot phrases. Only sub slot hints are supported for composite slots. The intent name, composite slot name and the constituent sub slot names must exist.',
            }),
          ]),
        ),
      },
      {
        description:
          'Provides an array of phrases that should be given preference when resolving values for a slot.',
      },
    ),
  },
  'RuntimeHintDetailsSchema',
  { ref: 'RuntimeHintDetails' },
)

export type RuntimeHintDetails = Static<typeof RuntimeHintDetailsSchema>

export const SlotHintsIntentMapSchema = Type.Record(Type.String(), SlotHintsSlotMapSchema, {
  ref: 'SlotHintsIntentMap',
})

export type SlotHintsIntentMap = Static<typeof SlotHintsIntentMapSchema>

export const RuntimeHintsSchema = Type.Object(
  {
    slotHints: Type.Optional(
      Type.Intersect([
        SlotHintsIntentMapSchema,
        Type.Any({
          description:
            '<p>A list of the slots in the intent that should have runtime hints added, and the phrases that should be added for each slot.</p> <p>The first level of the <code>slotHints</code> map is the name of the intent. The second level is the name of the slot within the intent. For more information, see <a href="https://docs.aws.amazon.com/lexv2/latest/dg/using-hints.html">Using hints to improve accuracy</a>.</p> <p>The intent name and slot name must exist.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'RuntimeHints',
    description:
      '<p>You can provide Amazon Lex V2 with hints to the phrases that a customer is likely to use for a slot. When a slot with hints is resolved, the phrases in the runtime hints are preferred in the resolution. You can provide hints for a maximum of 100 intents. You can provide a maximum of 100 slots.</p> <p>Before you can use runtime hints with an existing bot, you must first rebuild the bot.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/lexv2/latest/dg/using-hints.html">Using runtime hints to improve recognition of slot values</a>.</p>',
  },
)

export type RuntimeHints = Static<typeof RuntimeHintsSchema>

export const SessionStateSchema = Type.Object(
  {
    dialogAction: Type.Optional(
      Type.Intersect([
        DialogActionSchema,
        Type.Any({
          description:
            'The next step that Amazon Lex V2 should take in the conversation with a user.',
        }),
      ]),
    ),
    intent: Type.Optional(
      Type.Intersect([
        IntentSchema,
        Type.Any({ description: 'The active intent that Amazon Lex V2 is processing.' }),
      ]),
    ),
    activeContexts: Type.Optional(
      Type.Intersect([
        ActiveContextsListSchema,
        Type.Any({
          description:
            'One or more contexts that indicate to Amazon Lex V2 the context of a request. When a context is active, Amazon Lex V2 considers intents with the matching context as a trigger as the next intent in a session.',
        }),
      ]),
    ),
    sessionAttributes: Type.Optional(
      Type.Intersect([
        StringMapSchema,
        Type.Any({
          description:
            'Map of key/value pairs representing session-specific context information. It contains application information passed between Amazon Lex V2 and a client application.',
        }),
      ]),
    ),
    originatingRequestId: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'A unique identifier for a specific request.' }),
      ]),
    ),
    runtimeHints: Type.Optional(
      Type.Intersect([
        RuntimeHintsSchema,
        Type.Any({
          description:
            'Hints for phrases that a customer is likely to use for a slot. Amazon Lex V2 uses the hints to help determine the correct value of a slot.',
        }),
      ]),
    ),
  },
  { ref: 'SessionState', description: "The state of the user's session with Amazon Lex V2." },
)

export type SessionState = Static<typeof SessionStateSchema>

export const GetSessionResponseSchema = Type.Object(
  {
    sessionId: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The identifier of the returned session.' }),
      ]),
    ),
    messages: Type.Optional(
      Type.Intersect([
        MessagesSchema,
        Type.Any({
          description:
            'A list of messages that were last sent to the user. The messages are ordered based on the order that your returned the messages from your Lambda function or the order that messages are defined in the bot. ',
        }),
      ]),
    ),
    interpretations: Type.Optional(
      Type.Intersect([
        InterpretationsSchema,
        Type.Any({
          description:
            "<p>A list of intents that Amazon Lex V2 determined might satisfy the user's utterance. </p> <p>Each interpretation includes the intent, a score that indicates how confident Amazon Lex V2 is that the interpretation is the correct one, and an optional sentiment response that indicates the sentiment expressed in the utterance.</p>",
        }),
      ]),
    ),
    sessionState: Type.Optional(
      Type.Intersect([
        SessionStateSchema,
        Type.Any({
          description:
            '<p>Represents the current state of the dialog between the user and the bot.</p> <p>You can use this to determine the progress of the conversation and what the next action might be.</p>',
        }),
      ]),
    ),
  },
  { ref: 'GetSessionResponse' },
)

export type GetSessionResponse = Static<typeof GetSessionResponseSchema>

export const BlobStreamSchema = Type.String({ ref: 'BlobStream' })

export type BlobStream = Static<typeof BlobStreamSchema>

export const PutSessionResponseSchema = Type.Object(
  {
    audioStream: Type.Optional(
      Type.Intersect([
        BlobStreamSchema,
        Type.Any({
          description:
            'If the requested content type was audio, the audio version of the message to convey to the user.',
        }),
      ]),
    ),
  },
  { ref: 'PutSessionResponse' },
)

export type PutSessionResponse = Static<typeof PutSessionResponseSchema>

export const DependencyFailedExceptionSchema = Type.Any({ ref: 'DependencyFailedException' })

export type DependencyFailedException = Static<typeof DependencyFailedExceptionSchema>

export const BadGatewayExceptionSchema = Type.Any({ ref: 'BadGatewayException' })

export type BadGatewayException = Static<typeof BadGatewayExceptionSchema>

export const NameSchema = Type.String({
  ref: 'Name',
  pattern: '^([0-9a-zA-Z][_-]?)+$',
  minLength: 1,
  maxLength: 100,
})

export type Name = Static<typeof NameSchema>

export const RecognizedBotMemberSchema = Type.Object(
  {
    botId: Type.Intersect([
      BotIdentifierSchema,
      Type.Any({ description: 'The identifier of the bot member that processes the request.' }),
    ]),
    botName: Type.Optional(
      Type.Intersect([
        NameSchema,
        Type.Any({ description: 'The name of the bot member that processes the request.' }),
      ]),
    ),
  },
  { ref: 'RecognizedBotMember', description: 'The bot member that processes the request.' },
)

export type RecognizedBotMember = Static<typeof RecognizedBotMemberSchema>

export const RecognizeTextResponseSchema = Type.Object(
  {
    messages: Type.Optional(
      Type.Intersect([
        MessagesSchema,
        Type.Any({
          description:
            'A list of messages last sent to the user. The messages are ordered based on the order that you returned the messages from your Lambda function or the order that the messages are defined in the bot.',
        }),
      ]),
    ),
    sessionState: Type.Optional(
      Type.Intersect([
        SessionStateSchema,
        Type.Any({
          description:
            '<p>Represents the current state of the dialog between the user and the bot. </p> <p>Use this to determine the progress of the conversation and what the next action may be.</p>',
        }),
      ]),
    ),
    interpretations: Type.Optional(
      Type.Intersect([
        InterpretationsSchema,
        Type.Any({
          description:
            "<p>A list of intents that Amazon Lex V2 determined might satisfy the user's utterance. </p> <p>Each interpretation includes the intent, a score that indicates now confident Amazon Lex V2 is that the interpretation is the correct one, and an optional sentiment response that indicates the sentiment expressed in the utterance.</p>",
        }),
      ]),
    ),
    requestAttributes: Type.Optional(
      Type.Intersect([
        StringMapSchema,
        Type.Any({ description: 'The attributes sent in the request.' }),
      ]),
    ),
    sessionId: Type.Optional(
      Type.Intersect([
        SessionIdSchema,
        Type.Any({ description: 'The identifier of the session in use.' }),
      ]),
    ),
    recognizedBotMember: Type.Optional(
      Type.Intersect([
        RecognizedBotMemberSchema,
        Type.Any({ description: 'The bot member that recognized the text.' }),
      ]),
    ),
  },
  { ref: 'RecognizeTextResponse' },
)

export type RecognizeTextResponse = Static<typeof RecognizeTextResponseSchema>

export const RecognizeUtteranceResponseSchema = Type.Object(
  {
    audioStream: Type.Optional(
      Type.Intersect([
        BlobStreamSchema,
        Type.Any({
          description:
            'The prompt or statement to send to the user. This is based on the bot configuration and context. For example, if Amazon Lex V2 did not understand the user intent, it sends the <code>clarificationPrompt</code> configured for the bot. If the intent requires confirmation before taking the fulfillment action, it sends the <code>confirmationPrompt</code>. Another example: Suppose that the Lambda function successfully fulfilled the intent, and sent a message to convey to the user. Then Amazon Lex V2 sends that message in the response.',
        }),
      ]),
    ),
  },
  { ref: 'RecognizeUtteranceResponse' },
)

export type RecognizeUtteranceResponse = Static<typeof RecognizeUtteranceResponseSchema>

export const DeleteSessionRequestSchema = Type.Object({}, { ref: 'DeleteSessionRequest' })

export type DeleteSessionRequest = Static<typeof DeleteSessionRequestSchema>

export const GetSessionRequestSchema = Type.Object({}, { ref: 'GetSessionRequest' })

export type GetSessionRequest = Static<typeof GetSessionRequestSchema>

export const ParameterNameSchema = Type.String({
  ref: 'ParameterName',
  minLength: 1,
  maxLength: 100,
})

export type ParameterName = Static<typeof ParameterNameSchema>

export const PutSessionRequestSchema = Type.Object(
  {
    messages: Type.Optional(
      Type.Intersect([
        MessagesSchema,
        Type.Any({
          description:
            'A list of messages to send to the user. Messages are sent in the order that they are defined in the list.',
        }),
      ]),
    ),
    sessionState: Type.Intersect([
      SessionStateSchema,
      Type.Any({
        description:
          'Sets the state of the session with the user. You can use this to set the current intent, attributes, context, and dialog action. Use the dialog action to determine the next step that Amazon Lex V2 should use in the conversation with the user.',
      }),
    ]),
    requestAttributes: Type.Optional(
      Type.Intersect([
        StringMapSchema,
        Type.Any({
          description:
            "<p>Request-specific information passed between Amazon Lex V2 and the client application.</p> <p>The namespace <code>x-amz-lex:</code> is reserved for special attributes. Don't create any request attributes with the prefix <code>x-amz-lex:</code>.</p>",
        }),
      ]),
    ),
  },
  { ref: 'PutSessionRequest' },
)

export type PutSessionRequest = Static<typeof PutSessionRequestSchema>

export const RecognizeTextRequestSchema = Type.Object(
  {
    text: Type.Intersect([
      TextSchema,
      Type.Any({
        description: 'The text that the user entered. Amazon Lex V2 interprets this text.',
      }),
    ]),
    sessionState: Type.Optional(
      Type.Intersect([
        SessionStateSchema,
        Type.Any({ description: 'The current state of the dialog between the user and the bot.' }),
      ]),
    ),
    requestAttributes: Type.Optional(
      Type.Intersect([
        StringMapSchema,
        Type.Any({
          description:
            "<p>Request-specific information passed between the client application and Amazon Lex V2 </p> <p>The namespace <code>x-amz-lex:</code> is reserved for special attributes. Don't create any request attributes with the prefix <code>x-amz-lex:</code>.</p>",
        }),
      ]),
    ),
  },
  { ref: 'RecognizeTextRequest' },
)

export type RecognizeTextRequest = Static<typeof RecognizeTextRequestSchema>

export const SensitiveNonEmptyStringSchema = Type.String({ ref: 'SensitiveNonEmptyString' })

export type SensitiveNonEmptyString = Static<typeof SensitiveNonEmptyStringSchema>

export const RecognizeUtteranceRequestSchema = Type.Object(
  {
    inputStream: Type.Optional(
      Type.Intersect([
        BlobStreamSchema,
        Type.Any({
          description:
            'User input in PCM or Opus audio format or text format as described in the <code>requestContentType</code> parameter.',
        }),
      ]),
    ),
  },
  { ref: 'RecognizeUtteranceRequest' },
)

export type RecognizeUtteranceRequest = Static<typeof RecognizeUtteranceRequestSchema>

export const ShapeSchema = Type.Union(
  [Type.Literal('Scalar'), Type.Literal('List'), Type.Literal('Composite')],
  { ref: 'Shape' },
)

export type Shape = Static<typeof ShapeSchema>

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
