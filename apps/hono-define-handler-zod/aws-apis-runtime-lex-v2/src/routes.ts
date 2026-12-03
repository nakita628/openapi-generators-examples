import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const BotIdentifierSchema = z
  .string()
  .regex(/^[0-9a-zA-Z]+$/)
  .length(10)

export type BotIdentifier = z.infer<typeof BotIdentifierSchema>

export const BotAliasIdentifierSchema = z.string()

export type BotAliasIdentifier = z.infer<typeof BotAliasIdentifierSchema>

export const LocaleIdSchema = z.string().min(1)

export type LocaleId = z.infer<typeof LocaleIdSchema>

export const SessionIdSchema = z
  .string()
  .regex(/[0-9a-zA-Z._:-]+/)
  .min(2)
  .max(100)

export type SessionId = z.infer<typeof SessionIdSchema>

export const DeleteSessionResponseSchema = z.object({
  botId: z
    .intersection(
      BotIdentifierSchema,
      z.any().meta({ description: 'The identifier of the bot that contained the session data.' }),
    )
    .exactOptional(),
  botAliasId: z
    .intersection(
      BotAliasIdentifierSchema,
      z
        .any()
        .meta({
          description: 'The alias identifier in use for the bot that contained the session data.',
        }),
    )
    .exactOptional(),
  localeId: z
    .intersection(
      LocaleIdSchema,
      z.any().meta({ description: 'The locale where the session was used.' }),
    )
    .exactOptional(),
  sessionId: z
    .intersection(
      SessionIdSchema,
      z.any().meta({ description: 'The identifier of the deleted session.' }),
    )
    .exactOptional(),
})

export type DeleteSessionResponse = z.infer<typeof DeleteSessionResponseSchema>

export const AccessDeniedExceptionSchema = z.any()

export type AccessDeniedException = z.infer<typeof AccessDeniedExceptionSchema>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const ValidationExceptionSchema = z.any()

export type ValidationException = z.infer<typeof ValidationExceptionSchema>

export const ThrottlingExceptionSchema = z.any()

export type ThrottlingException = z.infer<typeof ThrottlingExceptionSchema>

export const InternalServerExceptionSchema = z.any()

export type InternalServerException = z.infer<typeof InternalServerExceptionSchema>

export const ConflictExceptionSchema = z.any()

export type ConflictException = z.infer<typeof ConflictExceptionSchema>

export const NonEmptyStringSchema = z.string().min(1)

export type NonEmptyString = z.infer<typeof NonEmptyStringSchema>

export const TextSchema = z.string().min(1).max(1024)

export type Text = z.infer<typeof TextSchema>

export const MessageContentTypeSchema = z.enum([
  'CustomPayload',
  'ImageResponseCard',
  'PlainText',
  'SSML',
])

export type MessageContentType = z.infer<typeof MessageContentTypeSchema>

export const AttachmentTitleSchema = z.string().min(1).max(250)

export type AttachmentTitle = z.infer<typeof AttachmentTitleSchema>

export const AttachmentUrlSchema = z.string().min(1).max(250)

export type AttachmentUrl = z.infer<typeof AttachmentUrlSchema>

export const ButtonTextSchema = z.string().min(1).max(50)

export type ButtonText = z.infer<typeof ButtonTextSchema>

export const ButtonValueSchema = z.string().min(1).max(50)

export type ButtonValue = z.infer<typeof ButtonValueSchema>

export const ButtonSchema = z
  .object({
    text: z.intersection(
      ButtonTextSchema,
      z.any().meta({ description: 'The text that is displayed on the button.' }),
    ),
    value: z.intersection(
      ButtonValueSchema,
      z
        .any()
        .meta({
          description: 'The value returned to Amazon Lex V2 when a user chooses the button.',
        }),
    ),
  })
  .meta({ description: 'A button that appears on a response card show to the user.' })

export type Button = z.infer<typeof ButtonSchema>

export const ButtonsListSchema = z.array(ButtonSchema).min(0).max(5)

export type ButtonsList = z.infer<typeof ButtonsListSchema>

export const ImageResponseCardSchema = z
  .object({
    title: z.intersection(
      AttachmentTitleSchema,
      z
        .any()
        .meta({
          description:
            'The title to display on the response card. The format of the title is determined by the platform displaying the response card.',
        }),
    ),
    subtitle: z
      .intersection(
        AttachmentTitleSchema,
        z
          .any()
          .meta({
            description:
              'The subtitle to display on the response card. The format of the subtitle is determined by the platform displaying the response card.',
          }),
      )
      .exactOptional(),
    imageUrl: z
      .intersection(
        AttachmentUrlSchema,
        z
          .any()
          .meta({
            description:
              'The URL of an image to display on the response card. The image URL must be publicly available so that the platform displaying the response card has access to the image.',
          }),
      )
      .exactOptional(),
    buttons: z
      .intersection(
        ButtonsListSchema,
        z
          .any()
          .meta({
            description:
              'A list of buttons that should be displayed on the response card. The arrangement of the buttons is determined by the platform that displays the button.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>A card that is shown to the user by a messaging platform. You define the contents of the card, the card is displayed by the platform. </p> <p>When you use a response card, the response from the user is constrained to the text associated with a button on the card.</p>',
  })

export type ImageResponseCard = z.infer<typeof ImageResponseCardSchema>

export const MessageSchema = z
  .object({
    content: z
      .intersection(TextSchema, z.any().meta({ description: 'The text of the message.' }))
      .exactOptional(),
    contentType: z.intersection(
      MessageContentTypeSchema,
      z.any().meta({ description: 'Indicates the type of response.' }),
    ),
    imageResponseCard: ImageResponseCardSchema.exactOptional(),
  })
  .meta({ description: 'Container for text that is returned to the customer..' })

export type Message = z.infer<typeof MessageSchema>

export const MessagesSchema = z.array(MessageSchema).max(10)

export type Messages = z.infer<typeof MessagesSchema>

export const DoubleSchema = z.number()

export type Double = z.infer<typeof DoubleSchema>

export const ConfidenceScoreSchema = z
  .object({
    score: z
      .intersection(
        DoubleSchema,
        z
          .any()
          .meta({
            description:
              "A score that indicates how confident Amazon Lex V2 is that an intent satisfies the user's intent. Ranges between 0.00 and 1.00. Higher scores indicate higher confidence.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "Provides a score that indicates the confidence that Amazon Lex V2 has that an intent is the one that satisfies the user's intent.",
  })

export type ConfidenceScore = z.infer<typeof ConfidenceScoreSchema>

export const SentimentTypeSchema = z.enum(['MIXED', 'NEGATIVE', 'NEUTRAL', 'POSITIVE'])

export type SentimentType = z.infer<typeof SentimentTypeSchema>

export const SentimentScoreSchema = z
  .object({
    positive: z
      .intersection(
        DoubleSchema,
        z
          .any()
          .meta({
            description:
              'The level of confidence that Amazon Comprehend has in the accuracy of its detection of the <code>POSITIVE</code> sentiment.',
          }),
      )
      .exactOptional(),
    negative: z
      .intersection(
        DoubleSchema,
        z
          .any()
          .meta({
            description:
              'The level of confidence that Amazon Comprehend has in the accuracy of its detection of the <code>NEGATIVE</code> sentiment.',
          }),
      )
      .exactOptional(),
    neutral: z
      .intersection(
        DoubleSchema,
        z
          .any()
          .meta({
            description:
              'The level of confidence that Amazon Comprehend has in the accuracy of its detection of the <code>NEUTRAL</code> sentiment.',
          }),
      )
      .exactOptional(),
    mixed: z
      .intersection(
        DoubleSchema,
        z
          .any()
          .meta({
            description:
              'The level of confidence that Amazon Comprehend has in the accuracy of its detection of the <code>MIXED</code> sentiment.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The individual sentiment responses for the utterance.' })

export type SentimentScore = z.infer<typeof SentimentScoreSchema>

export const SentimentResponseSchema = z
  .object({
    sentiment: z
      .intersection(
        SentimentTypeSchema,
        z
          .any()
          .meta({
            description:
              "The overall sentiment expressed in the user's response. This is the sentiment most likely expressed by the user based on the analysis by Amazon Comprehend.",
          }),
      )
      .exactOptional(),
    sentimentScore: SentimentScoreSchema.exactOptional(),
  })
  .meta({
    description:
      '<p>Provides information about the sentiment expressed in a user\'s response in a conversation. Sentiments are determined using Amazon Comprehend. Sentiments are only returned if they are enabled for the bot.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/how-sentiment.html"> Determine Sentiment </a> in the <i>Amazon Comprehend developer guide</i>.</p>',
  })

export type SentimentResponse = z.infer<typeof SentimentResponseSchema>

export const StringListSchema = z.array(NonEmptyStringSchema)

export type StringList = z.infer<typeof StringListSchema>

export const ValueSchema = z
  .object({
    originalValue: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description: 'The text of the utterance from the user that was entered for the slot.',
          }),
      )
      .exactOptional(),
    interpretedValue: z.intersection(
      NonEmptyStringSchema,
      z
        .any()
        .meta({
          description:
            'The value that Amazon Lex V2 determines for the slot. The actual value depends on the setting of the value selection strategy for the bot. You can choose to use the value entered by the user, or you can have Amazon Lex V2 choose the first value in the <code>resolvedValues</code> list.',
        }),
    ),
    resolvedValues: z
      .intersection(
        StringListSchema,
        z
          .any()
          .meta({
            description: 'A list of additional values that have been recognized for the slot.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The value of a slot.' })

export type Value = z.infer<typeof ValueSchema>

type SlotsType = { [key: string]: z.infer<typeof SlotSchema> }

export const SlotsSchema: z.ZodType<SlotsType> = z.record(
  z.string(),
  z.lazy(() => SlotSchema),
)

export type Slots = z.infer<typeof SlotsSchema>

type SlotType = {
  value?: z.infer<typeof ValueSchema> & { [key: string]: unknown }
  values?: z.infer<typeof ValuesSchema> & { [key: string]: unknown }
  subSlots?: z.infer<typeof SlotsSchema> & { [key: string]: unknown }
}

export const SlotSchema: z.ZodType<SlotType> = z
  .object({
    value: z
      .intersection(ValueSchema, z.any().meta({ description: 'The current value of the slot.' }))
      .exactOptional(),
    values: z
      .intersection(
        z.lazy(() => ValuesSchema),
        z
          .any()
          .meta({
            description:
              'A list of one or more values that the user provided for the slot. For example, if a for a slot that elicits pizza toppings, the values might be "pepperoni" and "pineapple." ',
          }),
      )
      .exactOptional(),
    subSlots: z
      .intersection(
        z.lazy(() => SlotsSchema),
        z.any().meta({ description: 'The constituent sub slots of a composite slot.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A value that Amazon Lex V2 uses to fulfill an intent. ' })

export type Slot = z.infer<typeof SlotSchema>

type ValuesType = z.infer<typeof SlotSchema>[]

export const ValuesSchema: z.ZodType<ValuesType> = z.array(z.lazy(() => SlotSchema))

export type Values = z.infer<typeof ValuesSchema>

export const IntentStateSchema = z.enum([
  'Failed',
  'Fulfilled',
  'InProgress',
  'ReadyForFulfillment',
  'Waiting',
  'FulfillmentInProgress',
])

export type IntentState = z.infer<typeof IntentStateSchema>

export const ConfirmationStateSchema = z.enum(['Confirmed', 'Denied', 'None'])

export type ConfirmationState = z.infer<typeof ConfirmationStateSchema>

export const IntentSchema = z
  .object({
    name: z.intersection(
      NonEmptyStringSchema,
      z.any().meta({ description: 'The name of the intent.' }),
    ),
    slots: z
      .intersection(
        SlotsSchema,
        z
          .any()
          .meta({
            description:
              'A map of all of the slots for the intent. The name of the slot maps to the value of the slot. If a slot has not been filled, the value is null.',
          }),
      )
      .exactOptional(),
    state: z
      .intersection(
        IntentStateSchema,
        z.any().meta({ description: 'Contains fulfillment information for the intent. ' }),
      )
      .exactOptional(),
    confirmationState: z
      .intersection(
        ConfirmationStateSchema,
        z
          .any()
          .meta({
            description:
              'Contains information about whether fulfillment of the intent has been confirmed.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The current intent that Amazon Lex V2 is attempting to fulfill.' })

export type Intent = z.infer<typeof IntentSchema>

export const InterpretationSchema = z
  .object({
    nluConfidence: z
      .intersection(
        ConfidenceScoreSchema,
        z
          .any()
          .meta({
            description:
              'Determines the threshold where Amazon Lex V2 will insert the <code>AMAZON.FallbackIntent</code>, <code>AMAZON.KendraSearchIntent</code>, or both when returning alternative intents in a response. <code>AMAZON.FallbackIntent</code> and <code>AMAZON.KendraSearchIntent</code> are only inserted if they are configured for the bot.',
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
              '<p>The sentiment expressed in an utterance. </p> <p>When the bot is configured to send utterances to Amazon Comprehend for sentiment analysis, this field contains the result of the analysis.</p>',
          }),
      )
      .exactOptional(),
    intent: z
      .intersection(
        IntentSchema,
        z
          .any()
          .meta({
            description:
              "A list of intents that might satisfy the user's utterance. The intents are ordered by the confidence score.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "An intent that Amazon Lex V2 determined might satisfy the user's utterance. The intents are ordered by the confidence score. ",
  })

export type Interpretation = z.infer<typeof InterpretationSchema>

export const InterpretationsSchema = z.array(InterpretationSchema).max(5)

export type Interpretations = z.infer<typeof InterpretationsSchema>

export const DialogActionTypeSchema = z.enum([
  'Close',
  'ConfirmIntent',
  'Delegate',
  'ElicitIntent',
  'ElicitSlot',
  'None',
])

export type DialogActionType = z.infer<typeof DialogActionTypeSchema>

export const StyleTypeSchema = z.enum(['Default', 'SpellByLetter', 'SpellByWord'])

export type StyleType = z.infer<typeof StyleTypeSchema>

type ElicitSubSlotType = {
  name: z.infer<typeof NonEmptyStringSchema> & { [key: string]: unknown }
  subSlotToElicit?: ElicitSubSlotType & { [key: string]: unknown }
}

export const ElicitSubSlotSchema: z.ZodType<ElicitSubSlotType> = z
  .object({
    name: z.intersection(
      NonEmptyStringSchema,
      z.any().meta({ description: 'The name of the slot that should be elicited from the user.' }),
    ),
    subSlotToElicit: z
      .intersection(
        z.lazy(() => ElicitSubSlotSchema),
        z.any().meta({ description: 'The field is not supported.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The specific constituent sub slot of the composite slot to elicit in dialog action.',
  })

export type ElicitSubSlot = z.infer<typeof ElicitSubSlotSchema>

export const DialogActionSchema = z
  .object({
    type: z.intersection(
      DialogActionTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The next action that the bot should take in its interaction with the user. The possible values are:</p> <ul> <li> <p> <code>Close</code> - Indicates that there will not be a response from the user. For example, the statement "Your order has been placed" does not require a response.</p> </li> <li> <p> <code>ConfirmIntent</code> - The next action is asking the user if the intent is complete and ready to be fulfilled. This is a yes/no question such as "Place the order?"</p> </li> <li> <p> <code>Delegate</code> - The next action is determined by Amazon Lex V2.</p> </li> <li> <p> <code>ElicitIntent</code> - The next action is to elicit an intent from the user.</p> </li> <li> <p> <code>ElicitSlot</code> - The next action is to elicit a slot value from the user.</p> </li> </ul>',
        }),
    ),
    slotToElicit: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({ description: 'The name of the slot that should be elicited from the user.' }),
      )
      .exactOptional(),
    slotElicitationStyle: z
      .intersection(
        StyleTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>Configures the slot to use spell-by-letter or spell-by-word style. When you use a style on a slot, users can spell out their input to make it clear to your bot.</p> <ul> <li> <p>Spell by letter - "b" "o" "b"</p> </li> <li> <p>Spell by word - "b as in boy" "o as in oscar" "b as in boy"</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/lexv2/latest/dg/using-spelling.html"> Using spelling to enter slot values </a>.</p>',
          }),
      )
      .exactOptional(),
    subSlotToElicit: z
      .intersection(
        ElicitSubSlotSchema,
        z
          .any()
          .meta({
            description:
              'The name of the constituent sub slot of the composite slot specified in slotToElicit that should be elicited from the user.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The next action that Amazon Lex V2 should take.' })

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
    timeToLiveInSeconds: z.intersection(
      ActiveContextTimeToLiveInSecondsSchema,
      z
        .any()
        .meta({
          description:
            'The number of seconds that the context is active. You can specify between 5 and 86400 seconds (24 hours).',
        }),
    ),
    turnsToLive: z.intersection(
      ActiveContextTurnsToLiveSchema,
      z
        .any()
        .meta({
          description:
            'The number of turns that the context is active. You can specify up to 20 turns. Each request and response from the bot is a turn.',
        }),
    ),
  })
  .meta({
    description:
      'The time that a context is active. You can specify the time to live in seconds or in conversation turns.',
  })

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
          description:
            'Indicates the number of turns or seconds that the context is active. Once the time to live expires, the context is no longer returned in a response.',
        }),
    ),
    contextAttributes: z.intersection(
      ActiveContextParametersMapSchema,
      z
        .any()
        .meta({
          description:
            "<p>A list of contexts active for the request. A context can be activated when a previous intent is fulfilled, or by including the context in the request.</p> <p>If you don't specify a list of contexts, Amazon Lex V2 will use the current list of contexts for the session. If you specify an empty list, all contexts for the session are cleared. </p>",
        }),
    ),
  })
  .meta({
    description:
      '<p>Contains information about the contexts that a user is using in a session. You can configure Amazon Lex V2 to set a context when an intent is fulfilled, or you can set a context using the , , or operations.</p> <p>Use a context to indicate to Amazon Lex V2 intents that should be used as follow-up intents. For example, if the active context is <code>order-fulfilled</code>, only intents that have <code>order-fulfilled</code> configured as a trigger are considered for follow up.</p>',
  })

export type ActiveContext = z.infer<typeof ActiveContextSchema>

export const ActiveContextsListSchema = z.array(ActiveContextSchema).min(0).max(20)

export type ActiveContextsList = z.infer<typeof ActiveContextsListSchema>

export const StringSchema = z.string()

export type String = z.infer<typeof StringSchema>

export const StringMapSchema = z.record(z.string(), StringSchema)

export type StringMap = z.infer<typeof StringMapSchema>

export const RuntimeHintPhraseSchema = z.string().min(1).max(140)

export type RuntimeHintPhrase = z.infer<typeof RuntimeHintPhraseSchema>

export const RuntimeHintValueSchema = z
  .object({
    phrase: z.intersection(
      RuntimeHintPhraseSchema,
      z
        .any()
        .meta({
          description:
            "The phrase that Amazon Lex V2 should look for in the user's input to the bot.",
        }),
    ),
  })
  .meta({
    description:
      "Provides the phrase that Amazon Lex V2 should look for in the user's input to the bot.",
  })

export type RuntimeHintValue = z.infer<typeof RuntimeHintValueSchema>

export const RuntimeHintValuesListSchema = z.array(RuntimeHintValueSchema).min(1).max(100)

export type RuntimeHintValuesList = z.infer<typeof RuntimeHintValuesListSchema>

type SlotHintsSlotMapType = { [key: string]: z.infer<typeof RuntimeHintDetailsSchema> }

export const SlotHintsSlotMapSchema: z.ZodType<SlotHintsSlotMapType> = z.record(
  z.string(),
  z.lazy(() => RuntimeHintDetailsSchema),
)

export type SlotHintsSlotMap = z.infer<typeof SlotHintsSlotMapSchema>

type RuntimeHintDetailsType = {
  runtimeHintValues?: z.infer<typeof RuntimeHintValuesListSchema> & { [key: string]: unknown }
  subSlotHints?: z.infer<typeof SlotHintsSlotMapSchema> & { [key: string]: unknown }
}

export const RuntimeHintDetailsSchema: z.ZodType<RuntimeHintDetailsType> = z
  .object({
    runtimeHintValues: z
      .intersection(
        RuntimeHintValuesListSchema,
        z
          .any()
          .meta({
            description:
              'One or more strings that Amazon Lex V2 should look for in the input to the bot. Each phrase is given preference when deciding on slot values.',
          }),
      )
      .exactOptional(),
    subSlotHints: z
      .intersection(
        z.lazy(() => SlotHintsSlotMapSchema),
        z
          .any()
          .meta({
            description:
              'A map of constituent sub slot names inside a composite slot in the intent and the phrases that should be added for each sub slot. Inside each composite slot hints, this structure provides a mechanism to add granular sub slot phrases. Only sub slot hints are supported for composite slots. The intent name, composite slot name and the constituent sub slot names must exist.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides an array of phrases that should be given preference when resolving values for a slot.',
  })

export type RuntimeHintDetails = z.infer<typeof RuntimeHintDetailsSchema>

export const SlotHintsIntentMapSchema = z.record(z.string(), SlotHintsSlotMapSchema)

export type SlotHintsIntentMap = z.infer<typeof SlotHintsIntentMapSchema>

export const RuntimeHintsSchema = z
  .object({
    slotHints: z
      .intersection(
        SlotHintsIntentMapSchema,
        z
          .any()
          .meta({
            description:
              '<p>A list of the slots in the intent that should have runtime hints added, and the phrases that should be added for each slot.</p> <p>The first level of the <code>slotHints</code> map is the name of the intent. The second level is the name of the slot within the intent. For more information, see <a href="https://docs.aws.amazon.com/lexv2/latest/dg/using-hints.html">Using hints to improve accuracy</a>.</p> <p>The intent name and slot name must exist.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>You can provide Amazon Lex V2 with hints to the phrases that a customer is likely to use for a slot. When a slot with hints is resolved, the phrases in the runtime hints are preferred in the resolution. You can provide hints for a maximum of 100 intents. You can provide a maximum of 100 slots.</p> <p>Before you can use runtime hints with an existing bot, you must first rebuild the bot.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/lexv2/latest/dg/using-hints.html">Using runtime hints to improve recognition of slot values</a>.</p>',
  })

export type RuntimeHints = z.infer<typeof RuntimeHintsSchema>

export const SessionStateSchema = z
  .object({
    dialogAction: z
      .intersection(
        DialogActionSchema,
        z
          .any()
          .meta({
            description:
              'The next step that Amazon Lex V2 should take in the conversation with a user.',
          }),
      )
      .exactOptional(),
    intent: z
      .intersection(
        IntentSchema,
        z.any().meta({ description: 'The active intent that Amazon Lex V2 is processing.' }),
      )
      .exactOptional(),
    activeContexts: z
      .intersection(
        ActiveContextsListSchema,
        z
          .any()
          .meta({
            description:
              'One or more contexts that indicate to Amazon Lex V2 the context of a request. When a context is active, Amazon Lex V2 considers intents with the matching context as a trigger as the next intent in a session.',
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
              'Map of key/value pairs representing session-specific context information. It contains application information passed between Amazon Lex V2 and a client application.',
          }),
      )
      .exactOptional(),
    originatingRequestId: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'A unique identifier for a specific request.' }),
      )
      .exactOptional(),
    runtimeHints: z
      .intersection(
        RuntimeHintsSchema,
        z
          .any()
          .meta({
            description:
              'Hints for phrases that a customer is likely to use for a slot. Amazon Lex V2 uses the hints to help determine the correct value of a slot.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: "The state of the user's session with Amazon Lex V2." })

export type SessionState = z.infer<typeof SessionStateSchema>

export const GetSessionResponseSchema = z.object({
  sessionId: z
    .intersection(
      NonEmptyStringSchema,
      z.any().meta({ description: 'The identifier of the returned session.' }),
    )
    .exactOptional(),
  messages: z
    .intersection(
      MessagesSchema,
      z
        .any()
        .meta({
          description:
            'A list of messages that were last sent to the user. The messages are ordered based on the order that your returned the messages from your Lambda function or the order that messages are defined in the bot. ',
        }),
    )
    .exactOptional(),
  interpretations: z
    .intersection(
      InterpretationsSchema,
      z
        .any()
        .meta({
          description:
            "<p>A list of intents that Amazon Lex V2 determined might satisfy the user's utterance. </p> <p>Each interpretation includes the intent, a score that indicates how confident Amazon Lex V2 is that the interpretation is the correct one, and an optional sentiment response that indicates the sentiment expressed in the utterance.</p>",
        }),
    )
    .exactOptional(),
  sessionState: z
    .intersection(
      SessionStateSchema,
      z
        .any()
        .meta({
          description:
            '<p>Represents the current state of the dialog between the user and the bot.</p> <p>You can use this to determine the progress of the conversation and what the next action might be.</p>',
        }),
    )
    .exactOptional(),
})

export type GetSessionResponse = z.infer<typeof GetSessionResponseSchema>

export const BlobStreamSchema = z.string()

export type BlobStream = z.infer<typeof BlobStreamSchema>

export const PutSessionResponseSchema = z.object({
  audioStream: z
    .intersection(
      BlobStreamSchema,
      z
        .any()
        .meta({
          description:
            'If the requested content type was audio, the audio version of the message to convey to the user.',
        }),
    )
    .exactOptional(),
})

export type PutSessionResponse = z.infer<typeof PutSessionResponseSchema>

export const DependencyFailedExceptionSchema = z.any()

export type DependencyFailedException = z.infer<typeof DependencyFailedExceptionSchema>

export const BadGatewayExceptionSchema = z.any()

export type BadGatewayException = z.infer<typeof BadGatewayExceptionSchema>

export const NameSchema = z
  .string()
  .regex(/^([0-9a-zA-Z][_-]?)+$/)
  .min(1)
  .max(100)

export type Name = z.infer<typeof NameSchema>

export const RecognizedBotMemberSchema = z
  .object({
    botId: z.intersection(
      BotIdentifierSchema,
      z.any().meta({ description: 'The identifier of the bot member that processes the request.' }),
    ),
    botName: z
      .intersection(
        NameSchema,
        z.any().meta({ description: 'The name of the bot member that processes the request.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The bot member that processes the request.' })

export type RecognizedBotMember = z.infer<typeof RecognizedBotMemberSchema>

export const RecognizeTextResponseSchema = z.object({
  messages: z
    .intersection(
      MessagesSchema,
      z
        .any()
        .meta({
          description:
            'A list of messages last sent to the user. The messages are ordered based on the order that you returned the messages from your Lambda function or the order that the messages are defined in the bot.',
        }),
    )
    .exactOptional(),
  sessionState: z
    .intersection(
      SessionStateSchema,
      z
        .any()
        .meta({
          description:
            '<p>Represents the current state of the dialog between the user and the bot. </p> <p>Use this to determine the progress of the conversation and what the next action may be.</p>',
        }),
    )
    .exactOptional(),
  interpretations: z
    .intersection(
      InterpretationsSchema,
      z
        .any()
        .meta({
          description:
            "<p>A list of intents that Amazon Lex V2 determined might satisfy the user's utterance. </p> <p>Each interpretation includes the intent, a score that indicates now confident Amazon Lex V2 is that the interpretation is the correct one, and an optional sentiment response that indicates the sentiment expressed in the utterance.</p>",
        }),
    )
    .exactOptional(),
  requestAttributes: z
    .intersection(
      StringMapSchema,
      z.any().meta({ description: 'The attributes sent in the request.' }),
    )
    .exactOptional(),
  sessionId: z
    .intersection(
      SessionIdSchema,
      z.any().meta({ description: 'The identifier of the session in use.' }),
    )
    .exactOptional(),
  recognizedBotMember: z
    .intersection(
      RecognizedBotMemberSchema,
      z.any().meta({ description: 'The bot member that recognized the text.' }),
    )
    .exactOptional(),
})

export type RecognizeTextResponse = z.infer<typeof RecognizeTextResponseSchema>

export const RecognizeUtteranceResponseSchema = z.object({
  audioStream: z
    .intersection(
      BlobStreamSchema,
      z
        .any()
        .meta({
          description:
            'The prompt or statement to send to the user. This is based on the bot configuration and context. For example, if Amazon Lex V2 did not understand the user intent, it sends the <code>clarificationPrompt</code> configured for the bot. If the intent requires confirmation before taking the fulfillment action, it sends the <code>confirmationPrompt</code>. Another example: Suppose that the Lambda function successfully fulfilled the intent, and sent a message to convey to the user. Then Amazon Lex V2 sends that message in the response.',
        }),
    )
    .exactOptional(),
})

export type RecognizeUtteranceResponse = z.infer<typeof RecognizeUtteranceResponseSchema>

export const DeleteSessionRequestSchema = z.object({})

export type DeleteSessionRequest = z.infer<typeof DeleteSessionRequestSchema>

export const GetSessionRequestSchema = z.object({})

export type GetSessionRequest = z.infer<typeof GetSessionRequestSchema>

export const ParameterNameSchema = z.string().min(1).max(100)

export type ParameterName = z.infer<typeof ParameterNameSchema>

export const PutSessionRequestSchema = z.object({
  messages: z
    .intersection(
      MessagesSchema,
      z
        .any()
        .meta({
          description:
            'A list of messages to send to the user. Messages are sent in the order that they are defined in the list.',
        }),
    )
    .exactOptional(),
  sessionState: z.intersection(
    SessionStateSchema,
    z
      .any()
      .meta({
        description:
          'Sets the state of the session with the user. You can use this to set the current intent, attributes, context, and dialog action. Use the dialog action to determine the next step that Amazon Lex V2 should use in the conversation with the user.',
      }),
  ),
  requestAttributes: z
    .intersection(
      StringMapSchema,
      z
        .any()
        .meta({
          description:
            "<p>Request-specific information passed between Amazon Lex V2 and the client application.</p> <p>The namespace <code>x-amz-lex:</code> is reserved for special attributes. Don't create any request attributes with the prefix <code>x-amz-lex:</code>.</p>",
        }),
    )
    .exactOptional(),
})

export type PutSessionRequest = z.infer<typeof PutSessionRequestSchema>

export const RecognizeTextRequestSchema = z.object({
  text: z.intersection(
    TextSchema,
    z
      .any()
      .meta({ description: 'The text that the user entered. Amazon Lex V2 interprets this text.' }),
  ),
  sessionState: z
    .intersection(
      SessionStateSchema,
      z
        .any()
        .meta({ description: 'The current state of the dialog between the user and the bot.' }),
    )
    .exactOptional(),
  requestAttributes: z
    .intersection(
      StringMapSchema,
      z
        .any()
        .meta({
          description:
            "<p>Request-specific information passed between the client application and Amazon Lex V2 </p> <p>The namespace <code>x-amz-lex:</code> is reserved for special attributes. Don't create any request attributes with the prefix <code>x-amz-lex:</code>.</p>",
        }),
    )
    .exactOptional(),
})

export type RecognizeTextRequest = z.infer<typeof RecognizeTextRequestSchema>

export const SensitiveNonEmptyStringSchema = z.string()

export type SensitiveNonEmptyString = z.infer<typeof SensitiveNonEmptyStringSchema>

export const RecognizeUtteranceRequestSchema = z.object({
  inputStream: z
    .intersection(
      BlobStreamSchema,
      z
        .any()
        .meta({
          description:
            'User input in PCM or Opus audio format or text format as described in the <code>requestContentType</code> parameter.',
        }),
    )
    .exactOptional(),
})

export type RecognizeUtteranceRequest = z.infer<typeof RecognizeUtteranceRequestSchema>

export const ShapeSchema = z.enum(['Scalar', 'List', 'Composite'])

export type Shape = z.infer<typeof ShapeSchema>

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

export const getBotsBotIdBotAliasesBotAliasIdBotLocalesLocaleIdSessionsSessionIdHandler =
  defineHandler({
    param: z.object({
      botId: z
        .string()
        .regex(/^[0-9a-zA-Z]+$/)
        .length(10),
      botAliasId: z.string(),
      localeId: z.string().min(1),
      sessionId: z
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
    response: GetSessionResponseSchema,
  })

export const postBotsBotIdBotAliasesBotAliasIdBotLocalesLocaleIdSessionsSessionIdHandler =
  defineHandler({
    param: z.object({
      botId: z
        .string()
        .regex(/^[0-9a-zA-Z]+$/)
        .length(10),
      botAliasId: z.string(),
      localeId: z.string().min(1),
      sessionId: z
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
      responsecontenttype: z.string().min(1).exactOptional(),
    }),
    json: z.object({
      messages: z
        .array(MessageSchema)
        .max(10)
        .meta({
          description:
            'A list of messages to send to the user. Messages are sent in the order that they are defined in the list.',
        })
        .exactOptional(),
      sessionState: z
        .object({
          dialogAction: z
            .intersection(
              DialogActionSchema,
              z
                .any()
                .meta({
                  description:
                    'The next step that Amazon Lex V2 should take in the conversation with a user.',
                }),
            )
            .exactOptional(),
          intent: z
            .intersection(
              IntentSchema,
              z.any().meta({ description: 'The active intent that Amazon Lex V2 is processing.' }),
            )
            .exactOptional(),
          activeContexts: z
            .intersection(
              ActiveContextsListSchema,
              z
                .any()
                .meta({
                  description:
                    'One or more contexts that indicate to Amazon Lex V2 the context of a request. When a context is active, Amazon Lex V2 considers intents with the matching context as a trigger as the next intent in a session.',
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
                    'Map of key/value pairs representing session-specific context information. It contains application information passed between Amazon Lex V2 and a client application.',
                }),
            )
            .exactOptional(),
          originatingRequestId: z
            .intersection(
              NonEmptyStringSchema,
              z.any().meta({ description: 'A unique identifier for a specific request.' }),
            )
            .exactOptional(),
          runtimeHints: z
            .intersection(
              RuntimeHintsSchema,
              z
                .any()
                .meta({
                  description:
                    'Hints for phrases that a customer is likely to use for a slot. Amazon Lex V2 uses the hints to help determine the correct value of a slot.',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: "The state of the user's session with Amazon Lex V2." }),
      requestAttributes: z
        .record(z.string(), StringSchema)
        .meta({
          description:
            "<p>Request-specific information passed between Amazon Lex V2 and the client application.</p> <p>The namespace <code>x-amz-lex:</code> is reserved for special attributes. Don't create any request attributes with the prefix <code>x-amz-lex:</code>.</p>",
        })
        .exactOptional(),
    }),
    response: PutSessionResponseSchema,
  })

export const deleteBotsBotIdBotAliasesBotAliasIdBotLocalesLocaleIdSessionsSessionIdHandler =
  defineHandler({
    param: z.object({
      botId: z
        .string()
        .regex(/^[0-9a-zA-Z]+$/)
        .length(10),
      botAliasId: z.string(),
      localeId: z.string().min(1),
      sessionId: z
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

export const postBotsBotIdBotAliasesBotAliasIdBotLocalesLocaleIdSessionsSessionIdTextHandler =
  defineHandler({
    param: z.object({
      botId: z
        .string()
        .regex(/^[0-9a-zA-Z]+$/)
        .length(10),
      botAliasId: z.string(),
      localeId: z.string().min(1),
      sessionId: z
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
      text: z
        .string()
        .min(1)
        .max(1024)
        .meta({
          description: 'The text that the user entered. Amazon Lex V2 interprets this text.',
        }),
      sessionState: z
        .object({
          dialogAction: z
            .intersection(
              DialogActionSchema,
              z
                .any()
                .meta({
                  description:
                    'The next step that Amazon Lex V2 should take in the conversation with a user.',
                }),
            )
            .exactOptional(),
          intent: z
            .intersection(
              IntentSchema,
              z.any().meta({ description: 'The active intent that Amazon Lex V2 is processing.' }),
            )
            .exactOptional(),
          activeContexts: z
            .intersection(
              ActiveContextsListSchema,
              z
                .any()
                .meta({
                  description:
                    'One or more contexts that indicate to Amazon Lex V2 the context of a request. When a context is active, Amazon Lex V2 considers intents with the matching context as a trigger as the next intent in a session.',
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
                    'Map of key/value pairs representing session-specific context information. It contains application information passed between Amazon Lex V2 and a client application.',
                }),
            )
            .exactOptional(),
          originatingRequestId: z
            .intersection(
              NonEmptyStringSchema,
              z.any().meta({ description: 'A unique identifier for a specific request.' }),
            )
            .exactOptional(),
          runtimeHints: z
            .intersection(
              RuntimeHintsSchema,
              z
                .any()
                .meta({
                  description:
                    'Hints for phrases that a customer is likely to use for a slot. Amazon Lex V2 uses the hints to help determine the correct value of a slot.',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: "The state of the user's session with Amazon Lex V2." })
        .exactOptional(),
      requestAttributes: z
        .record(z.string(), StringSchema)
        .meta({
          description:
            "<p>Request-specific information passed between the client application and Amazon Lex V2 </p> <p>The namespace <code>x-amz-lex:</code> is reserved for special attributes. Don't create any request attributes with the prefix <code>x-amz-lex:</code>.</p>",
        })
        .exactOptional(),
    }),
    response: RecognizeTextResponseSchema,
  })

export const postBotsBotIdBotAliasesBotAliasIdBotLocalesLocaleIdSessionsSessionIdUtteranceContentTypeHandler =
  defineHandler({
    param: z.object({
      botId: z
        .string()
        .regex(/^[0-9a-zA-Z]+$/)
        .length(10),
      botAliasId: z.string(),
      localeId: z.string().min(1),
      sessionId: z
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
      'x-amz-lex-session-state': z.string().exactOptional(),
      'x-amz-lex-request-attributes': z.string().exactOptional(),
      'content-type': z.string().min(1),
      'response-content-type': z.string().min(1).exactOptional(),
    }),
    json: z.object({
      inputStream: z
        .string()
        .meta({
          description:
            'User input in PCM or Opus audio format or text format as described in the <code>requestContentType</code> parameter.',
        })
        .exactOptional(),
    }),
    response: RecognizeUtteranceResponseSchema,
  })
