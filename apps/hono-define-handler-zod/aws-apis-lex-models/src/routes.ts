import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const BotNameSchema = z
  .string()
  .regex(/^([A-Za-z]_?)+$/)
  .min(2)
  .max(50)

export type BotName = z.infer<typeof BotNameSchema>

export const DescriptionSchema = z.string().min(0).max(200)

export type Description = z.infer<typeof DescriptionSchema>

export const IntentNameSchema = z
  .string()
  .regex(/^([A-Za-z]_?)+$/)
  .min(1)
  .max(100)

export type IntentName = z.infer<typeof IntentNameSchema>

export const VersionSchema = z
  .string()
  .regex(/\$LATEST|[0-9]+/)
  .min(1)
  .max(64)

export type Version = z.infer<typeof VersionSchema>

export const IntentSchema = z
  .object({
    intentName: z.intersection(
      IntentNameSchema,
      z.any().meta({ description: 'The name of the intent.' }),
    ),
    intentVersion: z.intersection(
      VersionSchema,
      z.any().meta({ description: 'The version of the intent.' }),
    ),
  })
  .meta({ description: 'Identifies the specific version of an intent.' })

export type Intent = z.infer<typeof IntentSchema>

export const IntentListSchema = z.array(IntentSchema)

export type IntentList = z.infer<typeof IntentListSchema>

export const ContentTypeSchema = z.enum(['PlainText', 'SSML', 'CustomPayload'])

export type ContentType = z.infer<typeof ContentTypeSchema>

export const ContentStringSchema = z.string().min(1).max(1000)

export type ContentString = z.infer<typeof ContentStringSchema>

export const GroupNumberSchema = z.int().min(1).max(5)

export type GroupNumber = z.infer<typeof GroupNumberSchema>

export const MessageSchema = z
  .object({
    contentType: z.intersection(
      ContentTypeSchema,
      z.any().meta({ description: 'The content type of the message string.' }),
    ),
    content: z.intersection(
      ContentStringSchema,
      z.any().meta({ description: 'The text of the message.' }),
    ),
    groupNumber: z
      .intersection(
        GroupNumberSchema,
        z
          .any()
          .meta({
            description:
              'Identifies the message group that the message belongs to. When a group is assigned to a message, Amazon Lex returns one message from each group in the response.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The message object that provides the message text and its type.' })

export type Message = z.infer<typeof MessageSchema>

export const MessageListSchema = z.array(MessageSchema).min(1).max(15)

export type MessageList = z.infer<typeof MessageListSchema>

export const PromptMaxAttemptsSchema = z.int().min(1).max(5)

export type PromptMaxAttempts = z.infer<typeof PromptMaxAttemptsSchema>

export const ResponseCardSchema = z.string().min(1).max(50000)

export type ResponseCard = z.infer<typeof ResponseCardSchema>

export const PromptSchema = z
  .object({
    messages: z.intersection(
      MessageListSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects, each of which provides a message string and its type. You can specify the message string in plain text or in Speech Synthesis Markup Language (SSML).',
        }),
    ),
    maxAttempts: z.intersection(
      PromptMaxAttemptsSchema,
      z.any().meta({ description: 'The number of times to prompt the user for information.' }),
    ),
    responseCard: z
      .intersection(
        ResponseCardSchema,
        z
          .any()
          .meta({
            description:
              'A response card. Amazon Lex uses this prompt at runtime, in the <code>PostText</code> API response. It substitutes session attributes and slot values for placeholders in the response card. For more information, see <a>ex-resp-card</a>. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Obtains information from the user. To define a prompt, provide one or more messages and specify the number of attempts to get information from the user. If you provide more than one message, Amazon Lex chooses one of the messages to use to prompt the user. For more information, see <a>how-it-works</a>.',
  })

export type Prompt = z.infer<typeof PromptSchema>

export const StatementSchema = z
  .object({
    messages: z.intersection(
      MessageListSchema,
      z.any().meta({ description: 'A collection of message objects.' }),
    ),
    responseCard: z
      .intersection(
        ResponseCardSchema,
        z
          .any()
          .meta({
            description:
              ' At runtime, if the client is using the <a href="http://docs.aws.amazon.com/lex/latest/dg/API_runtime_PostText.html">PostText</a> API, Amazon Lex includes the response card in the response. It substitutes all of the session attributes and slot values for placeholders in the response card. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A collection of messages that convey information to the user. At runtime, Amazon Lex selects the message to convey. ',
  })

export type Statement = z.infer<typeof StatementSchema>

export const StatusSchema = z.enum([
  'BUILDING',
  'READY',
  'READY_BASIC_TESTING',
  'FAILED',
  'NOT_BUILT',
])

export type Status = z.infer<typeof StatusSchema>

export const StringSchema = z.string()

export type String = z.infer<typeof StringSchema>

export const TimestampSchema = z.iso.datetime({ offset: true })

export type Timestamp = z.infer<typeof TimestampSchema>

export const SessionTTLSchema = z.int().min(60).max(86400)

export type SessionTTL = z.infer<typeof SessionTTLSchema>

export const LocaleSchema = z.enum([
  'de-DE',
  'en-AU',
  'en-GB',
  'en-IN',
  'en-US',
  'es-419',
  'es-ES',
  'es-US',
  'fr-FR',
  'fr-CA',
  'it-IT',
  'ja-JP',
  'ko-KR',
])

export type Locale = z.infer<typeof LocaleSchema>

export const BooleanSchema = z.boolean()

export type Boolean = z.infer<typeof BooleanSchema>

export const CreateBotVersionResponseSchema = z.object({
  name: z
    .intersection(BotNameSchema, z.any().meta({ description: 'The name of the bot.' }))
    .exactOptional(),
  description: z
    .intersection(DescriptionSchema, z.any().meta({ description: 'A description of the bot.' }))
    .exactOptional(),
  intents: z
    .intersection(
      IntentListSchema,
      z
        .any()
        .meta({
          description:
            'An array of <code>Intent</code> objects. For more information, see <a>PutBot</a>.',
        }),
    )
    .exactOptional(),
  clarificationPrompt: z
    .intersection(
      PromptSchema,
      z
        .any()
        .meta({
          description:
            "The message that Amazon Lex uses when it doesn't understand the user's request. For more information, see <a>PutBot</a>. ",
        }),
    )
    .exactOptional(),
  abortStatement: z
    .intersection(
      StatementSchema,
      z
        .any()
        .meta({
          description:
            'The message that Amazon Lex uses to cancel a conversation. For more information, see <a>PutBot</a>.',
        }),
    )
    .exactOptional(),
  status: z
    .intersection(
      StatusSchema,
      z
        .any()
        .meta({
          description:
            " When you send a request to create or update a bot, Amazon Lex sets the <code>status</code> response element to <code>BUILDING</code>. After Amazon Lex builds the bot, it sets <code>status</code> to <code>READY</code>. If Amazon Lex can't build the bot, it sets <code>status</code> to <code>FAILED</code>. Amazon Lex returns the reason for the failure in the <code>failureReason</code> response element. ",
        }),
    )
    .exactOptional(),
  failureReason: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'If <code>status</code> is <code>FAILED</code>, Amazon Lex provides the reason that it failed to build the bot.',
        }),
    )
    .exactOptional(),
  lastUpdatedDate: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'The date when the <code>$LATEST</code> version of this bot was updated. ',
        }),
    )
    .exactOptional(),
  createdDate: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'The date when the bot version was created.' }),
    )
    .exactOptional(),
  idleSessionTTLInSeconds: z
    .intersection(
      SessionTTLSchema,
      z
        .any()
        .meta({
          description:
            'The maximum time in seconds that Amazon Lex retains the data gathered in a conversation. For more information, see <a>PutBot</a>.',
        }),
    )
    .exactOptional(),
  voiceId: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Polly voice ID that Amazon Lex uses for voice interactions with the user.',
        }),
    )
    .exactOptional(),
  checksum: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({ description: 'Checksum identifying the version of the bot that was created.' }),
    )
    .exactOptional(),
  version: z
    .intersection(VersionSchema, z.any().meta({ description: 'The version of the bot. ' }))
    .exactOptional(),
  locale: z
    .intersection(
      LocaleSchema,
      z.any().meta({ description: ' Specifies the target locale for the bot. ' }),
    )
    .exactOptional(),
  childDirected: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            '<p>For each Amazon Lex bot created with the Amazon Lex Model Building Service, you must specify whether your use of Amazon Lex is related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to the Children\'s Online Privacy Protection Act (COPPA) by specifying <code>true</code> or <code>false</code> in the <code>childDirected</code> field. By specifying <code>true</code> in the <code>childDirected</code> field, you confirm that your use of Amazon Lex <b>is</b> related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA. By specifying <code>false</code> in the <code>childDirected</code> field, you confirm that your use of Amazon Lex <b>is not</b> related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA. You may not specify a default value for the <code>childDirected</code> field that does not accurately reflect whether your use of Amazon Lex is related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA.</p> <p>If your use of Amazon Lex relates to a website, program, or other application that is directed in whole or in part, to children under age 13, you must obtain any required verifiable parental consent under COPPA. For information regarding the use of Amazon Lex in connection with websites, programs, or other applications that are directed or targeted, in whole or in part, to children under age 13, see the <a href="https://aws.amazon.com/lex/faqs#data-security">Amazon Lex FAQ.</a> </p>',
        }),
    )
    .exactOptional(),
  enableModelImprovements: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Indicates whether the bot uses accuracy improvements. <code>true</code> indicates that the bot is using the improvements, otherwise, <code>false</code>.',
        }),
    )
    .exactOptional(),
  detectSentiment: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Indicates whether utterances entered by the user should be sent to Amazon Comprehend for sentiment analysis.',
        }),
    )
    .exactOptional(),
})

export type CreateBotVersionResponse = z.infer<typeof CreateBotVersionResponseSchema>

export const NotFoundExceptionSchema = z.any()

export type NotFoundException = z.infer<typeof NotFoundExceptionSchema>

export const ConflictExceptionSchema = z.any()

export type ConflictException = z.infer<typeof ConflictExceptionSchema>

export const LimitExceededExceptionSchema = z.any()

export type LimitExceededException = z.infer<typeof LimitExceededExceptionSchema>

export const InternalFailureExceptionSchema = z.any()

export type InternalFailureException = z.infer<typeof InternalFailureExceptionSchema>

export const BadRequestExceptionSchema = z.any()

export type BadRequestException = z.infer<typeof BadRequestExceptionSchema>

export const PreconditionFailedExceptionSchema = z.any()

export type PreconditionFailedException = z.infer<typeof PreconditionFailedExceptionSchema>

export const SlotNameSchema = z
  .string()
  .regex(/^([A-Za-z](-|_|.)?)+$/)
  .min(1)
  .max(100)

export type SlotName = z.infer<typeof SlotNameSchema>

export const SlotConstraintSchema = z.enum(['Required', 'Optional'])

export type SlotConstraint = z.infer<typeof SlotConstraintSchema>

export const CustomOrBuiltinSlotTypeNameSchema = z
  .string()
  .regex(/^((AMAZON\.)_?|[A-Za-z]_?)+/)
  .min(1)
  .max(100)

export type CustomOrBuiltinSlotTypeName = z.infer<typeof CustomOrBuiltinSlotTypeNameSchema>

export const PrioritySchema = z.int().min(0).max(100)

export type Priority = z.infer<typeof PrioritySchema>

export const UtteranceSchema = z.string().min(1).max(200)

export type Utterance = z.infer<typeof UtteranceSchema>

export const SlotUtteranceListSchema = z.array(UtteranceSchema).min(0).max(10)

export type SlotUtteranceList = z.infer<typeof SlotUtteranceListSchema>

export const ObfuscationSettingSchema = z.enum(['NONE', 'DEFAULT_OBFUSCATION'])

export type ObfuscationSetting = z.infer<typeof ObfuscationSettingSchema>

export const SlotDefaultValueStringSchema = z.string().min(1).max(202)

export type SlotDefaultValueString = z.infer<typeof SlotDefaultValueStringSchema>

export const SlotDefaultValueSchema = z
  .object({
    defaultValue: z.intersection(
      SlotDefaultValueStringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The default value for the slot. You can specify one of the following:</p> <ul> <li> <p> <code>#context-name.slot-name</code> - The slot value "slot-name" in the context "context-name."</p> </li> <li> <p> <code>{attribute}</code> - The slot value of the session attribute "attribute."</p> </li> <li> <p> <code>\'value\'</code> - The discrete value "value."</p> </li> </ul>',
        }),
    ),
  })
  .meta({ description: 'A default value for a slot.' })

export type SlotDefaultValue = z.infer<typeof SlotDefaultValueSchema>

export const SlotDefaultValueListSchema = z.array(SlotDefaultValueSchema).min(0).max(10)

export type SlotDefaultValueList = z.infer<typeof SlotDefaultValueListSchema>

export const SlotDefaultValueSpecSchema = z
  .object({
    defaultValueList: z.intersection(
      SlotDefaultValueListSchema,
      z
        .any()
        .meta({
          description:
            '<p>The default values for a slot. You can specify more than one default. For example, you can specify a default value to use from a matching context variable, a session attribute, or a fixed value.</p> <p>The default value chosen is selected based on the order that you specify them in the list. For example, if you specify a context variable and a fixed value in that order, Amazon Lex uses the context variable if it is available, else it uses the fixed value.</p>',
        }),
    ),
  })
  .meta({
    description:
      "Contains the default values for a slot. Default values are used when Amazon Lex hasn't determined a value for a slot.",
  })

export type SlotDefaultValueSpec = z.infer<typeof SlotDefaultValueSpecSchema>

export const SlotSchema = z
  .object({
    name: z.intersection(SlotNameSchema, z.any().meta({ description: 'The name of the slot.' })),
    description: z
      .intersection(DescriptionSchema, z.any().meta({ description: 'A description of the slot.' }))
      .exactOptional(),
    slotConstraint: z.intersection(
      SlotConstraintSchema,
      z.any().meta({ description: 'Specifies whether the slot is required or optional. ' }),
    ),
    slotType: z
      .intersection(
        CustomOrBuiltinSlotTypeNameSchema,
        z
          .any()
          .meta({
            description:
              'The type of the slot, either a custom slot type that you defined or one of the built-in slot types.',
          }),
      )
      .exactOptional(),
    slotTypeVersion: z
      .intersection(VersionSchema, z.any().meta({ description: 'The version of the slot type.' }))
      .exactOptional(),
    valueElicitationPrompt: z
      .intersection(
        PromptSchema,
        z
          .any()
          .meta({
            description: 'The prompt that Amazon Lex uses to elicit the slot value from the user.',
          }),
      )
      .exactOptional(),
    priority: z
      .intersection(
        PrioritySchema,
        z
          .any()
          .meta({
            description:
              '<p> Directs Amazon Lex the order in which to elicit this slot value from the user. For example, if the intent has two slots with priorities 1 and 2, AWS Amazon Lex first elicits a value for the slot with priority 1.</p> <p>If multiple slots share the same priority, the order in which Amazon Lex elicits values is arbitrary.</p>',
          }),
      )
      .exactOptional(),
    sampleUtterances: z
      .intersection(
        SlotUtteranceListSchema,
        z
          .any()
          .meta({
            description:
              ' If you know a specific pattern with which users might respond to an Amazon Lex request for a slot value, you can provide those utterances to improve accuracy. This is optional. In most cases, Amazon Lex is capable of understanding user utterances. ',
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
              ' A set of possible responses for the slot type used by text-based clients. A user chooses an option from the response card, instead of using text to reply. ',
          }),
      )
      .exactOptional(),
    obfuscationSetting: z
      .intersection(
        ObfuscationSettingSchema,
        z
          .any()
          .meta({
            description:
              'Determines whether a slot is obfuscated in conversation logs and stored utterances. When you obfuscate a slot, the value is replaced by the slot name in curly braces ({}). For example, if the slot name is "full_name", obfuscated values are replaced with "{full_name}". For more information, see <a href="https://docs.aws.amazon.com/lex/latest/dg/how-obfuscate.html"> Slot Obfuscation </a>. ',
          }),
      )
      .exactOptional(),
    defaultValueSpec: z
      .intersection(
        SlotDefaultValueSpecSchema,
        z
          .any()
          .meta({
            description:
              "A list of default values for the slot. Default values are used when Amazon Lex hasn't determined a value for a slot. You can specify default values from context variables, session attributes, and defined values.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Identifies the version of a specific slot.' })

export type Slot = z.infer<typeof SlotSchema>

export const SlotListSchema = z.array(SlotSchema).min(0).max(100)

export type SlotList = z.infer<typeof SlotListSchema>

export const IntentUtteranceListSchema = z.array(UtteranceSchema).min(0).max(1500)

export type IntentUtteranceList = z.infer<typeof IntentUtteranceListSchema>

export const FollowUpPromptSchema = z
  .object({
    prompt: z.intersection(
      PromptSchema,
      z.any().meta({ description: 'Prompts for information from the user. ' }),
    ),
    rejectionStatement: z.intersection(
      StatementSchema,
      z
        .any()
        .meta({
          description:
            'If the user answers "no" to the question defined in the <code>prompt</code> field, Amazon Lex responds with this statement to acknowledge that the intent was canceled. ',
        }),
    ),
  })
  .meta({
    description:
      'A prompt for additional activity after an intent is fulfilled. For example, after the <code>OrderPizza</code> intent is fulfilled, you might prompt the user to find out whether the user wants to order drinks.',
  })

export type FollowUpPrompt = z.infer<typeof FollowUpPromptSchema>

export const LambdaARNSchema = z
  .string()
  .regex(
    /arn:aws[a-zA-Z-]*:lambda:[a-z]+-[a-z]+(-[a-z]+)*-[0-9]:[0-9]{12}:function:[a-zA-Z0-9-_]+(\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})?(:[a-zA-Z0-9-_]+)?/,
  )
  .min(20)
  .max(2048)

export type LambdaARN = z.infer<typeof LambdaARNSchema>

export const MessageVersionSchema = z.string().min(1).max(5)

export type MessageVersion = z.infer<typeof MessageVersionSchema>

export const CodeHookSchema = z
  .object({
    uri: z.intersection(
      LambdaARNSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the Lambda function.' }),
    ),
    messageVersion: z.intersection(
      MessageVersionSchema,
      z
        .any()
        .meta({
          description:
            'The version of the request-response that you want Amazon Lex to use to invoke your Lambda function. For more information, see <a>using-lambda</a>.',
        }),
    ),
  })
  .meta({
    description:
      "Specifies a Lambda function that verifies requests to a bot or fulfills the user's request to a bot..",
  })

export type CodeHook = z.infer<typeof CodeHookSchema>

export const FulfillmentActivityTypeSchema = z.enum(['ReturnIntent', 'CodeHook'])

export type FulfillmentActivityType = z.infer<typeof FulfillmentActivityTypeSchema>

export const FulfillmentActivitySchema = z
  .object({
    type: z.intersection(
      FulfillmentActivityTypeSchema,
      z
        .any()
        .meta({
          description:
            ' How the intent should be fulfilled, either by running a Lambda function or by returning the slot data to the client application. ',
        }),
    ),
    codeHook: z
      .intersection(
        CodeHookSchema,
        z
          .any()
          .meta({
            description:
              ' A description of the Lambda function that is run to fulfill the intent. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p> Describes how the intent is fulfilled after the user provides all of the information required for the intent. You can provide a Lambda function to process the intent, or you can return the intent information to the client application. We recommend that you use a Lambda function so that the relevant logic lives in the Cloud and limit the client-side code primarily to presentation. If you need to update the logic, you only update the Lambda function; you don\'t need to upgrade your client application. </p> <p>Consider the following examples:</p> <ul> <li> <p>In a pizza ordering application, after the user provides all of the information for placing an order, you use a Lambda function to place an order with a pizzeria. </p> </li> <li> <p>In a gaming application, when a user says "pick up a rock," this information must go back to the client application so that it can perform the operation and update the graphics. In this case, you want Amazon Lex to return the intent data to the client. </p> </li> </ul>',
  })

export type FulfillmentActivity = z.infer<typeof FulfillmentActivitySchema>

export const BuiltinIntentSignatureSchema = z.string()

export type BuiltinIntentSignature = z.infer<typeof BuiltinIntentSignatureSchema>

export const KendraIndexArnSchema = z
  .string()
  .regex(/arn:aws:kendra:[a-z]+-[a-z]+-[0-9]:[0-9]{12}:index\/[a-zA-Z0-9][a-zA-Z0-9_-]*/)
  .min(20)
  .max(2048)

export type KendraIndexArn = z.infer<typeof KendraIndexArnSchema>

export const QueryFilterStringSchema = z.string().min(0)

export type QueryFilterString = z.infer<typeof QueryFilterStringSchema>

export const RoleArnSchema = z
  .string()
  .regex(/arn:aws:iam::[0-9]{12}:role\/.*/)
  .min(20)
  .max(2048)

export type RoleArn = z.infer<typeof RoleArnSchema>

export const KendraConfigurationSchema = z
  .object({
    kendraIndex: z.intersection(
      KendraIndexArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the Amazon Kendra index that you want the AMAZON.KendraSearchIntent intent to search. The index must be in the same account and Region as the Amazon Lex bot. If the Amazon Kendra index does not exist, you get an exception when you call the <code>PutIntent</code> operation.',
        }),
    ),
    queryFilterString: z
      .intersection(
        QueryFilterStringSchema,
        z
          .any()
          .meta({
            description:
              '<p>A query filter that Amazon Lex sends to Amazon Kendra to filter the response from the query. The filter is in the format defined by Amazon Kendra. For more information, see <a href="http://docs.aws.amazon.com/kendra/latest/dg/filtering.html">Filtering queries</a>.</p> <p>You can override this filter string with a new filter string at runtime.</p>',
          }),
      )
      .exactOptional(),
    role: z.intersection(
      RoleArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of an IAM role that has permission to search the Amazon Kendra index. The role must be in the same account and Region as the Amazon Lex bot. If the role does not exist, you get an exception when you call the <code>PutIntent</code> operation.',
        }),
    ),
  })
  .meta({
    description:
      'Provides configuration information for the AMAZON.KendraSearchIntent intent. When you use this intent, Amazon Lex searches the specified Amazon Kendra index and returns documents from the index that match the user\'s utterance. For more information, see <a href="http://docs.aws.amazon.com/lex/latest/dg/built-in-intent-kendra-search.html"> AMAZON.KendraSearchIntent</a>.',
  })

export type KendraConfiguration = z.infer<typeof KendraConfigurationSchema>

export const InputContextNameSchema = z
  .string()
  .regex(/^([A-Za-z]_?)+$/)
  .min(1)
  .max(100)

export type InputContextName = z.infer<typeof InputContextNameSchema>

export const InputContextSchema = z
  .object({
    name: z.intersection(
      InputContextNameSchema,
      z.any().meta({ description: 'The name of the context.' }),
    ),
  })
  .meta({
    description:
      'The name of a context that must be active for an intent to be selected by Amazon Lex.',
  })

export type InputContext = z.infer<typeof InputContextSchema>

export const InputContextListSchema = z.array(InputContextSchema).min(0).max(5)

export type InputContextList = z.infer<typeof InputContextListSchema>

export const OutputContextNameSchema = z
  .string()
  .regex(/^([A-Za-z]_?)+$/)
  .min(1)
  .max(100)

export type OutputContextName = z.infer<typeof OutputContextNameSchema>

export const ContextTimeToLiveInSecondsSchema = z.int().min(5).max(86400)

export type ContextTimeToLiveInSeconds = z.infer<typeof ContextTimeToLiveInSecondsSchema>

export const ContextTurnsToLiveSchema = z.int().min(1).max(20)

export type ContextTurnsToLive = z.infer<typeof ContextTurnsToLiveSchema>

export const OutputContextSchema = z
  .object({
    name: z.intersection(
      OutputContextNameSchema,
      z.any().meta({ description: 'The name of the context.' }),
    ),
    timeToLiveInSeconds: z.intersection(
      ContextTimeToLiveInSecondsSchema,
      z
        .any()
        .meta({
          description:
            'The number of seconds that the context should be active after it is first sent in a <code>PostContent</code> or <code>PostText</code> response. You can set the value between 5 and 86,400 seconds (24 hours).',
        }),
    ),
    turnsToLive: z.intersection(
      ContextTurnsToLiveSchema,
      z
        .any()
        .meta({
          description:
            'The number of conversation turns that the context should be active. A conversation turn is one <code>PostContent</code> or <code>PostText</code> request and the corresponding response from Amazon Lex.',
        }),
    ),
  })
  .meta({
    description: 'The specification of an output context that is set when an intent is fulfilled.',
  })

export type OutputContext = z.infer<typeof OutputContextSchema>

export const OutputContextListSchema = z.array(OutputContextSchema).min(0).max(10)

export type OutputContextList = z.infer<typeof OutputContextListSchema>

export const CreateIntentVersionResponseSchema = z.object({
  name: z
    .intersection(IntentNameSchema, z.any().meta({ description: 'The name of the intent.' }))
    .exactOptional(),
  description: z
    .intersection(DescriptionSchema, z.any().meta({ description: 'A description of the intent.' }))
    .exactOptional(),
  slots: z
    .intersection(
      SlotListSchema,
      z
        .any()
        .meta({
          description:
            'An array of slot types that defines the information required to fulfill the intent.',
        }),
    )
    .exactOptional(),
  sampleUtterances: z
    .intersection(
      IntentUtteranceListSchema,
      z.any().meta({ description: 'An array of sample utterances configured for the intent. ' }),
    )
    .exactOptional(),
  confirmationPrompt: z
    .intersection(
      PromptSchema,
      z
        .any()
        .meta({
          description:
            "If defined, the prompt that Amazon Lex uses to confirm the user's intent before fulfilling it. ",
        }),
    )
    .exactOptional(),
  rejectionStatement: z
    .intersection(
      StatementSchema,
      z
        .any()
        .meta({
          description:
            'If the user answers "no" to the question defined in <code>confirmationPrompt</code>, Amazon Lex responds with this statement to acknowledge that the intent was canceled. ',
        }),
    )
    .exactOptional(),
  followUpPrompt: z
    .intersection(
      FollowUpPromptSchema,
      z
        .any()
        .meta({
          description:
            'If defined, Amazon Lex uses this prompt to solicit additional user activity after the intent is fulfilled. ',
        }),
    )
    .exactOptional(),
  conclusionStatement: z
    .intersection(
      StatementSchema,
      z
        .any()
        .meta({
          description:
            'After the Lambda function specified in the <code>fulfillmentActivity</code> field fulfills the intent, Amazon Lex conveys this statement to the user. ',
        }),
    )
    .exactOptional(),
  dialogCodeHook: z
    .intersection(
      CodeHookSchema,
      z
        .any()
        .meta({
          description: 'If defined, Amazon Lex invokes this Lambda function for each user input.',
        }),
    )
    .exactOptional(),
  fulfillmentActivity: z
    .intersection(
      FulfillmentActivitySchema,
      z.any().meta({ description: ' Describes how the intent is fulfilled. ' }),
    )
    .exactOptional(),
  parentIntentSignature: z
    .intersection(
      BuiltinIntentSignatureSchema,
      z.any().meta({ description: 'A unique identifier for a built-in intent.' }),
    )
    .exactOptional(),
  lastUpdatedDate: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'The date that the intent was updated. ' }),
    )
    .exactOptional(),
  createdDate: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'The date that the intent was created.' }),
    )
    .exactOptional(),
  version: z
    .intersection(
      VersionSchema,
      z
        .any()
        .meta({ description: 'The version number assigned to the new version of the intent.' }),
    )
    .exactOptional(),
  checksum: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'Checksum of the intent version created.' }),
    )
    .exactOptional(),
  kendraConfiguration: z
    .intersection(
      KendraConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'Configuration information, if any, for connecting an Amazon Kendra index with the <code>AMAZON.KendraSearchIntent</code> intent.',
        }),
    )
    .exactOptional(),
  inputContexts: z
    .intersection(
      InputContextListSchema,
      z
        .any()
        .meta({
          description:
            'An array of <code>InputContext</code> objects that lists the contexts that must be active for Amazon Lex to choose the intent in a conversation with the user.',
        }),
    )
    .exactOptional(),
  outputContexts: z
    .intersection(
      OutputContextListSchema,
      z
        .any()
        .meta({
          description:
            'An array of <code>OutputContext</code> objects that lists the contexts that the intent activates when the intent is fulfilled.',
        }),
    )
    .exactOptional(),
})

export type CreateIntentVersionResponse = z.infer<typeof CreateIntentVersionResponseSchema>

export const SlotTypeNameSchema = z
  .string()
  .regex(/^([A-Za-z]_?)+$/)
  .min(1)
  .max(100)

export type SlotTypeName = z.infer<typeof SlotTypeNameSchema>

export const ValueSchema = z.string().min(1).max(140)

export type Value = z.infer<typeof ValueSchema>

export const SynonymListSchema = z.array(ValueSchema)

export type SynonymList = z.infer<typeof SynonymListSchema>

export const EnumerationValueSchema = z
  .object({
    value: z.intersection(
      ValueSchema,
      z.any().meta({ description: 'The value of the slot type.' }),
    ),
    synonyms: z
      .intersection(
        SynonymListSchema,
        z.any().meta({ description: 'Additional values related to the slot type value.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Each slot type can have a set of values. Each enumeration value represents a value the slot type can take. </p> <p>For example, a pizza ordering bot could have a slot type that specifies the type of crust that the pizza should have. The slot type could include the values </p> <ul> <li> <p>thick</p> </li> <li> <p>thin</p> </li> <li> <p>stuffed</p> </li> </ul>',
  })

export type EnumerationValue = z.infer<typeof EnumerationValueSchema>

export const EnumerationValuesSchema = z.array(EnumerationValueSchema).min(0).max(10000)

export type EnumerationValues = z.infer<typeof EnumerationValuesSchema>

export const SlotValueSelectionStrategySchema = z.enum(['ORIGINAL_VALUE', 'TOP_RESOLUTION'])

export type SlotValueSelectionStrategy = z.infer<typeof SlotValueSelectionStrategySchema>

export const RegexPatternSchema = z.string().min(1).max(100)

export type RegexPattern = z.infer<typeof RegexPatternSchema>

export const SlotTypeRegexConfigurationSchema = z
  .object({
    pattern: z.intersection(
      RegexPatternSchema,
      z
        .any()
        .meta({
          description:
            '<p>A regular expression used to validate the value of a slot. </p> <p>Use a standard regular expression. Amazon Lex supports the following characters in the regular expression:</p> <ul> <li> <p>A-Z, a-z</p> </li> <li> <p>0-9</p> </li> <li> <p>Unicode characters ("\\ u&lt;Unicode&gt;")</p> </li> </ul> <p>Represent Unicode characters with four digits, for example "\\u0041" or "\\u005A".</p> <p>The following regular expression operators are not supported:</p> <ul> <li> <p>Infinite repeaters: *, +, or {x,} with no upper bound.</p> </li> <li> <p>Wild card (.)</p> </li> </ul>',
        }),
    ),
  })
  .meta({ description: 'Provides a regular expression used to validate the value of a slot.' })

export type SlotTypeRegexConfiguration = z.infer<typeof SlotTypeRegexConfigurationSchema>

export const SlotTypeConfigurationSchema = z
  .object({
    regexConfiguration: z
      .intersection(
        SlotTypeRegexConfigurationSchema,
        z.any().meta({ description: 'A regular expression used to validate the value of a slot.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides configuration information for a slot type.' })

export type SlotTypeConfiguration = z.infer<typeof SlotTypeConfigurationSchema>

export const SlotTypeConfigurationsSchema = z.array(SlotTypeConfigurationSchema).min(0).max(10)

export type SlotTypeConfigurations = z.infer<typeof SlotTypeConfigurationsSchema>

export const CreateSlotTypeVersionResponseSchema = z.object({
  name: z
    .intersection(SlotTypeNameSchema, z.any().meta({ description: 'The name of the slot type.' }))
    .exactOptional(),
  description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'A description of the slot type.' }),
    )
    .exactOptional(),
  enumerationValues: z
    .intersection(
      EnumerationValuesSchema,
      z
        .any()
        .meta({
          description:
            'A list of <code>EnumerationValue</code> objects that defines the values that the slot type can take.',
        }),
    )
    .exactOptional(),
  lastUpdatedDate: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The date that the slot type was updated. When you create a resource, the creation date and last update date are the same.',
        }),
    )
    .exactOptional(),
  createdDate: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'The date that the slot type was created.' }),
    )
    .exactOptional(),
  version: z
    .intersection(
      VersionSchema,
      z.any().meta({ description: 'The version assigned to the new slot type version. ' }),
    )
    .exactOptional(),
  checksum: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({ description: 'Checksum of the <code>$LATEST</code> version of the slot type.' }),
    )
    .exactOptional(),
  valueSelectionStrategy: z
    .intersection(
      SlotValueSelectionStrategySchema,
      z
        .any()
        .meta({
          description:
            'The strategy that Amazon Lex uses to determine the value of the slot. For more information, see <a>PutSlotType</a>.',
        }),
    )
    .exactOptional(),
  parentSlotTypeSignature: z
    .intersection(
      CustomOrBuiltinSlotTypeNameSchema,
      z.any().meta({ description: 'The built-in slot type used a the parent of the slot type.' }),
    )
    .exactOptional(),
  slotTypeConfigurations: z
    .intersection(
      SlotTypeConfigurationsSchema,
      z
        .any()
        .meta({
          description: 'Configuration information that extends the parent built-in slot type.',
        }),
    )
    .exactOptional(),
})

export type CreateSlotTypeVersionResponse = z.infer<typeof CreateSlotTypeVersionResponseSchema>

export const ResourceInUseExceptionSchema = z.any()

export type ResourceInUseException = z.infer<typeof ResourceInUseExceptionSchema>

export const ConfidenceThresholdSchema = z.number().min(0).max(1)

export type ConfidenceThreshold = z.infer<typeof ConfidenceThresholdSchema>

export const GetBotResponseSchema = z
  .object({
    name: z
      .intersection(BotNameSchema, z.any().meta({ description: 'The name of the bot.' }))
      .exactOptional(),
    description: z
      .intersection(DescriptionSchema, z.any().meta({ description: 'A description of the bot.' }))
      .exactOptional(),
    intents: z
      .intersection(
        IntentListSchema,
        z
          .any()
          .meta({
            description:
              'An array of <code>intent</code> objects. For more information, see <a>PutBot</a>.',
          }),
      )
      .exactOptional(),
    enableModelImprovements: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether the bot uses accuracy improvements. <code>true</code> indicates that the bot is using the improvements, otherwise, <code>false</code>.',
          }),
      )
      .exactOptional(),
    nluIntentConfidenceThreshold: z
      .intersection(
        ConfidenceThresholdSchema,
        z
          .any()
          .meta({
            description:
              'The score that determines where Amazon Lex inserts the <code>AMAZON.FallbackIntent</code>, <code>AMAZON.KendraSearchIntent</code>, or both when returning alternative intents in a <a href="https://docs.aws.amazon.com/lex/latest/dg/API_runtime_PostContent.html">PostContent</a> or <a href="https://docs.aws.amazon.com/lex/latest/dg/API_runtime_PostText.html">PostText</a> response. <code>AMAZON.FallbackIntent</code> is inserted if the confidence score for all intents is below this value. <code>AMAZON.KendraSearchIntent</code> is only inserted if it is configured for the bot.',
          }),
      )
      .exactOptional(),
    clarificationPrompt: z
      .intersection(
        PromptSchema,
        z
          .any()
          .meta({
            description:
              "The message Amazon Lex uses when it doesn't understand the user's request. For more information, see <a>PutBot</a>. ",
          }),
      )
      .exactOptional(),
    abortStatement: z
      .intersection(
        StatementSchema,
        z
          .any()
          .meta({
            description:
              'The message that Amazon Lex returns when the user elects to end the conversation without completing it. For more information, see <a>PutBot</a>.',
          }),
      )
      .exactOptional(),
    status: z
      .intersection(
        StatusSchema,
        z
          .any()
          .meta({
            description:
              "<p>The status of the bot. </p> <p>When the status is <code>BUILDING</code> Amazon Lex is building the bot for testing and use.</p> <p>If the status of the bot is <code>READY_BASIC_TESTING</code>, you can test the bot using the exact utterances specified in the bot's intents. When the bot is ready for full testing or to run, the status is <code>READY</code>.</p> <p>If there was a problem with building the bot, the status is <code>FAILED</code> and the <code>failureReason</code> field explains why the bot did not build.</p> <p>If the bot was saved but not built, the status is <code>NOT_BUILT</code>.</p>",
          }),
      )
      .exactOptional(),
    failureReason: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'If <code>status</code> is <code>FAILED</code>, Amazon Lex explains why it failed to build the bot.',
          }),
      )
      .exactOptional(),
    lastUpdatedDate: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The date that the bot was updated. When you create a resource, the creation date and last updated date are the same. ',
          }),
      )
      .exactOptional(),
    createdDate: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date that the bot was created.' }),
      )
      .exactOptional(),
    idleSessionTTLInSeconds: z
      .intersection(
        SessionTTLSchema,
        z
          .any()
          .meta({
            description:
              'The maximum time in seconds that Amazon Lex retains the data gathered in a conversation. For more information, see <a>PutBot</a>.',
          }),
      )
      .exactOptional(),
    voiceId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Polly voice ID that Amazon Lex uses for voice interaction with the user. For more information, see <a>PutBot</a>.',
          }),
      )
      .exactOptional(),
    checksum: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "Checksum of the bot used to identify a specific revision of the bot's <code>$LATEST</code> version.",
          }),
      )
      .exactOptional(),
    version: z
      .intersection(
        VersionSchema,
        z
          .any()
          .meta({
            description:
              'The version of the bot. For a new bot, the version is always <code>$LATEST</code>.',
          }),
      )
      .exactOptional(),
    locale: z
      .intersection(LocaleSchema, z.any().meta({ description: ' The target locale for the bot. ' }))
      .exactOptional(),
    childDirected: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              '<p>For each Amazon Lex bot created with the Amazon Lex Model Building Service, you must specify whether your use of Amazon Lex is related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to the Children\'s Online Privacy Protection Act (COPPA) by specifying <code>true</code> or <code>false</code> in the <code>childDirected</code> field. By specifying <code>true</code> in the <code>childDirected</code> field, you confirm that your use of Amazon Lex <b>is</b> related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA. By specifying <code>false</code> in the <code>childDirected</code> field, you confirm that your use of Amazon Lex <b>is not</b> related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA. You may not specify a default value for the <code>childDirected</code> field that does not accurately reflect whether your use of Amazon Lex is related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA.</p> <p>If your use of Amazon Lex relates to a website, program, or other application that is directed in whole or in part, to children under age 13, you must obtain any required verifiable parental consent under COPPA. For information regarding the use of Amazon Lex in connection with websites, programs, or other applications that are directed or targeted, in whole or in part, to children under age 13, see the <a href="https://aws.amazon.com/lex/faqs#data-security">Amazon Lex FAQ.</a> </p>',
          }),
      )
      .exactOptional(),
    detectSentiment: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether user utterances should be sent to Amazon Comprehend for sentiment analysis.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        version: '$LATEST',
        name: 'DocOrderPizzaBot',
        abortStatement: {
          messages: [
            { content: "I don't understand. Can you try again?", contentType: 'PlainText' },
            { content: "I'm sorry, I don't understand.", contentType: 'PlainText' },
          ],
        },
        checksum: '20172ee3-fa06-49b2-bbc5-667c090303e9',
        childDirected: true,
        clarificationPrompt: {
          maxAttempts: 1,
          messages: [
            {
              content: "I'm sorry, I didn't hear that. Can you repeate what you just said?",
              contentType: 'PlainText',
            },
            { content: 'Can you say that again?', contentType: 'PlainText' },
          ],
        },
        createdDate: 1494360160.133,
        description: 'Orders a pizza from a local pizzeria.',
        idleSessionTTLInSeconds: 300,
        intents: [{ intentName: 'DocOrderPizza', intentVersion: '$LATEST' }],
        lastUpdatedDate: 1494360160.133,
        locale: 'en-US',
        status: 'NOT_BUILT',
      },
    ],
  })

export type GetBotResponse = z.infer<typeof GetBotResponseSchema>

export const AliasNameSchema = z
  .string()
  .regex(/^([A-Za-z]_?)+$/)
  .min(1)
  .max(100)

export type AliasName = z.infer<typeof AliasNameSchema>

export const LogTypeSchema = z.enum(['AUDIO', 'TEXT'])

export type LogType = z.infer<typeof LogTypeSchema>

export const DestinationSchema = z.enum(['CLOUDWATCH_LOGS', 'S3'])

export type Destination = z.infer<typeof DestinationSchema>

export const KmsKeyArnSchema = z
  .string()
  .regex(/^arn:[\w\-]+:kms:[\w\-]+:[\d]{12}:(?:key\/[\w\-]+|alias\/[a-zA-Z0-9:\/_\-]{1,256})$/)
  .min(20)
  .max(2048)

export type KmsKeyArn = z.infer<typeof KmsKeyArnSchema>

export const ResourceArnSchema = z
  .string()
  .regex(
    /^arn:[\w\-]+:(?:logs:[\w\-]+:[\d]{12}:log-group:[\.\-_\/#A-Za-z0-9]{1,512}(?::\*)?|s3:::[a-z0-9][\.\-a-z0-9]{1,61}[a-z0-9])$/,
  )
  .min(1)
  .max(2048)

export type ResourceArn = z.infer<typeof ResourceArnSchema>

export const ResourcePrefixSchema = z.string().max(1024)

export type ResourcePrefix = z.infer<typeof ResourcePrefixSchema>

export const LogSettingsResponseSchema = z
  .object({
    logType: z
      .intersection(
        LogTypeSchema,
        z.any().meta({ description: 'The type of logging that is enabled.' }),
      )
      .exactOptional(),
    destination: z
      .intersection(
        DestinationSchema,
        z.any().meta({ description: 'The destination where logs are delivered.' }),
      )
      .exactOptional(),
    kmsKeyArn: z
      .intersection(
        KmsKeyArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the key used to encrypt audio logs in an S3 bucket.',
          }),
      )
      .exactOptional(),
    resourceArn: z
      .intersection(
        ResourceArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the CloudWatch Logs log group or S3 bucket where the logs are delivered.',
          }),
      )
      .exactOptional(),
    resourcePrefix: z
      .intersection(
        ResourcePrefixSchema,
        z
          .any()
          .meta({
            description:
              'The resource prefix is the first part of the S3 object key within the S3 bucket that you specified to contain audio logs. For CloudWatch Logs it is the prefix of the log stream name within the log group that you specified. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The settings for conversation logs.' })

export type LogSettingsResponse = z.infer<typeof LogSettingsResponseSchema>

export const LogSettingsResponseListSchema = z.array(LogSettingsResponseSchema)

export type LogSettingsResponseList = z.infer<typeof LogSettingsResponseListSchema>

export const IamRoleArnSchema = z
  .string()
  .regex(/^arn:[\w\-]+:iam::[\d]{12}:role\/.+$/)
  .min(20)
  .max(2048)

export type IamRoleArn = z.infer<typeof IamRoleArnSchema>

export const ConversationLogsResponseSchema = z
  .object({
    logSettings: z
      .intersection(
        LogSettingsResponseListSchema,
        z
          .any()
          .meta({
            description:
              'The settings for your conversation logs. You can log text, audio, or both.',
          }),
      )
      .exactOptional(),
    iamRoleArn: z
      .intersection(
        IamRoleArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the IAM role used to write your logs to CloudWatch Logs or an S3 bucket.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about conversation log settings.' })

export type ConversationLogsResponse = z.infer<typeof ConversationLogsResponseSchema>

export const GetBotAliasResponseSchema = z.object({
  name: z
    .intersection(AliasNameSchema, z.any().meta({ description: 'The name of the bot alias.' }))
    .exactOptional(),
  description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'A description of the bot alias.' }),
    )
    .exactOptional(),
  botVersion: z
    .intersection(
      VersionSchema,
      z.any().meta({ description: 'The version of the bot that the alias points to.' }),
    )
    .exactOptional(),
  botName: z
    .intersection(
      BotNameSchema,
      z.any().meta({ description: 'The name of the bot that the alias points to.' }),
    )
    .exactOptional(),
  lastUpdatedDate: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The date that the bot alias was updated. When you create a resource, the creation date and the last updated date are the same.',
        }),
    )
    .exactOptional(),
  createdDate: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'The date that the bot alias was created.' }),
    )
    .exactOptional(),
  checksum: z
    .intersection(StringSchema, z.any().meta({ description: 'Checksum of the bot alias.' }))
    .exactOptional(),
  conversationLogs: z
    .intersection(
      ConversationLogsResponseSchema,
      z
        .any()
        .meta({
          description:
            'The settings that determine how Amazon Lex uses conversation logs for the alias.',
        }),
    )
    .exactOptional(),
})

export type GetBotAliasResponse = z.infer<typeof GetBotAliasResponseSchema>

export const BotAliasMetadataSchema = z
  .object({
    name: z
      .intersection(AliasNameSchema, z.any().meta({ description: 'The name of the bot alias.' }))
      .exactOptional(),
    description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'A description of the bot alias.' }),
      )
      .exactOptional(),
    botVersion: z
      .intersection(
        VersionSchema,
        z
          .any()
          .meta({ description: 'The version of the Amazon Lex bot to which the alias points.' }),
      )
      .exactOptional(),
    botName: z
      .intersection(
        BotNameSchema,
        z.any().meta({ description: 'The name of the bot to which the alias points.' }),
      )
      .exactOptional(),
    lastUpdatedDate: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The date that the bot alias was updated. When you create a resource, the creation date and last updated date are the same.',
          }),
      )
      .exactOptional(),
    createdDate: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date that the bot alias was created.' }),
      )
      .exactOptional(),
    checksum: z
      .intersection(StringSchema, z.any().meta({ description: 'Checksum of the bot alias.' }))
      .exactOptional(),
    conversationLogs: z
      .intersection(
        ConversationLogsResponseSchema,
        z
          .any()
          .meta({
            description:
              'Settings that determine how Amazon Lex uses conversation logs for the alias.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides information about a bot alias.' })

export type BotAliasMetadata = z.infer<typeof BotAliasMetadataSchema>

export const BotAliasMetadataListSchema = z.array(BotAliasMetadataSchema)

export type BotAliasMetadataList = z.infer<typeof BotAliasMetadataListSchema>

export const NextTokenSchema = z.string()

export type NextToken = z.infer<typeof NextTokenSchema>

export const GetBotAliasesResponseSchema = z.object({
  BotAliases: z
    .intersection(
      BotAliasMetadataListSchema,
      z
        .any()
        .meta({
          description:
            'An array of <code>BotAliasMetadata</code> objects, each describing a bot alias.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'A pagination token for fetching next page of aliases. If the response to this call is truncated, Amazon Lex returns a pagination token in the response. To fetch the next page of aliases, specify the pagination token in the next request. ',
        }),
    )
    .exactOptional(),
})

export type GetBotAliasesResponse = z.infer<typeof GetBotAliasesResponseSchema>

export const BotChannelNameSchema = z
  .string()
  .regex(/^([A-Za-z]_?)+$/)
  .min(1)
  .max(100)

export type BotChannelName = z.infer<typeof BotChannelNameSchema>

export const ChannelTypeSchema = z.enum(['Facebook', 'Slack', 'Twilio-Sms', 'Kik'])

export type ChannelType = z.infer<typeof ChannelTypeSchema>

export const ChannelConfigurationMapSchema = z.record(z.string(), StringSchema)

export type ChannelConfigurationMap = z.infer<typeof ChannelConfigurationMapSchema>

export const ChannelStatusSchema = z.enum(['IN_PROGRESS', 'CREATED', 'FAILED'])

export type ChannelStatus = z.infer<typeof ChannelStatusSchema>

export const GetBotChannelAssociationResponseSchema = z.object({
  name: z
    .intersection(
      BotChannelNameSchema,
      z.any().meta({ description: 'The name of the association between the bot and the channel.' }),
    )
    .exactOptional(),
  description: z
    .intersection(
      DescriptionSchema,
      z
        .any()
        .meta({ description: 'A description of the association between the bot and the channel.' }),
    )
    .exactOptional(),
  botAlias: z
    .intersection(
      AliasNameSchema,
      z
        .any()
        .meta({
          description:
            'An alias pointing to the specific version of the Amazon Lex bot to which this association is being made.',
        }),
    )
    .exactOptional(),
  botName: z
    .intersection(BotNameSchema, z.any().meta({ description: 'The name of the Amazon Lex bot.' }))
    .exactOptional(),
  createdDate: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'The date that the association between the bot and the channel was created.',
        }),
    )
    .exactOptional(),
  type: z
    .intersection(
      ChannelTypeSchema,
      z.any().meta({ description: 'The type of the messaging platform.' }),
    )
    .exactOptional(),
  botConfiguration: z
    .intersection(
      ChannelConfigurationMapSchema,
      z
        .any()
        .meta({
          description:
            'Provides information that the messaging platform needs to communicate with the Amazon Lex bot.',
        }),
    )
    .exactOptional(),
  status: z
    .intersection(
      ChannelStatusSchema,
      z
        .any()
        .meta({
          description:
            '<p>The status of the bot channel. </p> <ul> <li> <p> <code>CREATED</code> - The channel has been created and is ready for use.</p> </li> <li> <p> <code>IN_PROGRESS</code> - Channel creation is in progress.</p> </li> <li> <p> <code>FAILED</code> - There was an error creating the channel. For information about the reason for the failure, see the <code>failureReason</code> field.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  failureReason: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'If <code>status</code> is <code>FAILED</code>, Amazon Lex provides the reason that it failed to create the association.',
        }),
    )
    .exactOptional(),
})

export type GetBotChannelAssociationResponse = z.infer<
  typeof GetBotChannelAssociationResponseSchema
>

export const BotChannelAssociationSchema = z
  .object({
    name: z
      .intersection(
        BotChannelNameSchema,
        z
          .any()
          .meta({ description: 'The name of the association between the bot and the channel. ' }),
      )
      .exactOptional(),
    description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'A text description of the association you are creating. ' }),
      )
      .exactOptional(),
    botAlias: z
      .intersection(
        AliasNameSchema,
        z
          .any()
          .meta({
            description:
              'An alias pointing to the specific version of the Amazon Lex bot to which this association is being made. ',
          }),
      )
      .exactOptional(),
    botName: z
      .intersection(
        BotNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of the Amazon Lex bot to which this association is being made. </p> <note> <p>Currently, Amazon Lex supports associations with Facebook and Slack, and Twilio.</p> </note>',
          }),
      )
      .exactOptional(),
    createdDate: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The date that the association between the Amazon Lex bot and the channel was created. ',
          }),
      )
      .exactOptional(),
    type: z
      .intersection(
        ChannelTypeSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the type of association by indicating the type of channel being established between the Amazon Lex bot and the external messaging platform.',
          }),
      )
      .exactOptional(),
    botConfiguration: z
      .intersection(
        ChannelConfigurationMapSchema,
        z
          .any()
          .meta({
            description:
              'Provides information necessary to communicate with the messaging platform. ',
          }),
      )
      .exactOptional(),
    status: z
      .intersection(
        ChannelStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status of the bot channel. </p> <ul> <li> <p> <code>CREATED</code> - The channel has been created and is ready for use.</p> </li> <li> <p> <code>IN_PROGRESS</code> - Channel creation is in progress.</p> </li> <li> <p> <code>FAILED</code> - There was an error creating the channel. For information about the reason for the failure, see the <code>failureReason</code> field.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    failureReason: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'If <code>status</code> is <code>FAILED</code>, Amazon Lex provides the reason that it failed to create the association.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents an association between an Amazon Lex bot and an external messaging platform.',
  })

export type BotChannelAssociation = z.infer<typeof BotChannelAssociationSchema>

export const BotChannelAssociationListSchema = z.array(BotChannelAssociationSchema)

export type BotChannelAssociationList = z.infer<typeof BotChannelAssociationListSchema>

export const GetBotChannelAssociationsResponseSchema = z.object({
  botChannelAssociations: z
    .intersection(
      BotChannelAssociationListSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects, one for each association, that provides information about the Amazon Lex bot and its association with the channel. ',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'A pagination token that fetches the next page of associations. If the response to this call is truncated, Amazon Lex returns a pagination token in the response. To fetch the next page of associations, specify the pagination token in the next request. ',
        }),
    )
    .exactOptional(),
})

export type GetBotChannelAssociationsResponse = z.infer<
  typeof GetBotChannelAssociationsResponseSchema
>

export const BotMetadataSchema = z
  .object({
    name: z
      .intersection(BotNameSchema, z.any().meta({ description: 'The name of the bot. ' }))
      .exactOptional(),
    description: z
      .intersection(DescriptionSchema, z.any().meta({ description: 'A description of the bot.' }))
      .exactOptional(),
    status: z
      .intersection(StatusSchema, z.any().meta({ description: 'The status of the bot.' }))
      .exactOptional(),
    lastUpdatedDate: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The date that the bot was updated. When you create a bot, the creation date and last updated date are the same. ',
          }),
      )
      .exactOptional(),
    createdDate: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date that the bot was created.' }),
      )
      .exactOptional(),
    version: z
      .intersection(
        VersionSchema,
        z
          .any()
          .meta({
            description:
              'The version of the bot. For a new bot, the version is always <code>$LATEST</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides information about a bot. .' })

export type BotMetadata = z.infer<typeof BotMetadataSchema>

export const BotMetadataListSchema = z.array(BotMetadataSchema)

export type BotMetadataList = z.infer<typeof BotMetadataListSchema>

export const GetBotVersionsResponseSchema = z.object({
  bots: z
    .intersection(
      BotMetadataListSchema,
      z
        .any()
        .meta({
          description:
            'An array of <code>BotMetadata</code> objects, one for each numbered version of the bot plus one for the <code>$LATEST</code> version.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'A pagination token for fetching the next page of bot versions. If the response to this call is truncated, Amazon Lex returns a pagination token in the response. To fetch the next page of versions, specify the pagination token in the next request. ',
        }),
    )
    .exactOptional(),
})

export type GetBotVersionsResponse = z.infer<typeof GetBotVersionsResponseSchema>

export const GetBotsResponseSchema = z
  .object({
    bots: z
      .intersection(
        BotMetadataListSchema,
        z
          .any()
          .meta({
            description:
              'An array of <code>botMetadata</code> objects, with one entry for each bot. ',
          }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'If the response is truncated, it includes a pagination token that you can specify in your next request to fetch the next page of bots. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        bots: [
          {
            version: '$LATEST',
            name: 'DocOrderPizzaBot',
            createdDate: 1494360160.133,
            description: 'Orders a pizza from a local pizzeria.',
            lastUpdatedDate: 1494360160.133,
            status: 'NOT_BUILT',
          },
        ],
      },
    ],
  })

export type GetBotsResponse = z.infer<typeof GetBotsResponseSchema>

export const LocaleListSchema = z.array(LocaleSchema)

export type LocaleList = z.infer<typeof LocaleListSchema>

export const BuiltinIntentSlotSchema = z
  .object({
    name: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'A list of the slots defined for the intent.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides information about a slot used in a built-in intent.' })

export type BuiltinIntentSlot = z.infer<typeof BuiltinIntentSlotSchema>

export const BuiltinIntentSlotListSchema = z.array(BuiltinIntentSlotSchema)

export type BuiltinIntentSlotList = z.infer<typeof BuiltinIntentSlotListSchema>

export const GetBuiltinIntentResponseSchema = z.object({
  signature: z
    .intersection(
      BuiltinIntentSignatureSchema,
      z.any().meta({ description: 'The unique identifier for a built-in intent.' }),
    )
    .exactOptional(),
  supportedLocales: z
    .intersection(
      LocaleListSchema,
      z.any().meta({ description: 'A list of locales that the intent supports.' }),
    )
    .exactOptional(),
  slots: z
    .intersection(
      BuiltinIntentSlotListSchema,
      z
        .any()
        .meta({
          description:
            'An array of <code>BuiltinIntentSlot</code> objects, one entry for each slot type in the intent.',
        }),
    )
    .exactOptional(),
})

export type GetBuiltinIntentResponse = z.infer<typeof GetBuiltinIntentResponseSchema>

export const BuiltinIntentMetadataSchema = z
  .object({
    signature: z
      .intersection(
        BuiltinIntentSignatureSchema,
        z
          .any()
          .meta({
            description:
              'A unique identifier for the built-in intent. To find the signature for an intent, see <a href="https://developer.amazon.com/public/solutions/alexa/alexa-skills-kit/docs/built-in-intent-ref/standard-intents">Standard Built-in Intents</a> in the <i>Alexa Skills Kit</i>.',
          }),
      )
      .exactOptional(),
    supportedLocales: z
      .intersection(
        LocaleListSchema,
        z
          .any()
          .meta({ description: 'A list of identifiers for the locales that the intent supports.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides metadata for a built-in intent.' })

export type BuiltinIntentMetadata = z.infer<typeof BuiltinIntentMetadataSchema>

export const BuiltinIntentMetadataListSchema = z.array(BuiltinIntentMetadataSchema)

export type BuiltinIntentMetadataList = z.infer<typeof BuiltinIntentMetadataListSchema>

export const GetBuiltinIntentsResponseSchema = z.object({
  intents: z
    .intersection(
      BuiltinIntentMetadataListSchema,
      z
        .any()
        .meta({
          description:
            'An array of <code>builtinIntentMetadata</code> objects, one for each intent in the response.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'A pagination token that fetches the next page of intents. If the response to this API call is truncated, Amazon Lex returns a pagination token in the response. To fetch the next page of intents, specify the pagination token in the next request.',
        }),
    )
    .exactOptional(),
})

export type GetBuiltinIntentsResponse = z.infer<typeof GetBuiltinIntentsResponseSchema>

export const BuiltinSlotTypeSignatureSchema = z.string()

export type BuiltinSlotTypeSignature = z.infer<typeof BuiltinSlotTypeSignatureSchema>

export const BuiltinSlotTypeMetadataSchema = z
  .object({
    signature: z
      .intersection(
        BuiltinSlotTypeSignatureSchema,
        z
          .any()
          .meta({
            description:
              'A unique identifier for the built-in slot type. To find the signature for a slot type, see <a href="https://developer.amazon.com/public/solutions/alexa/alexa-skills-kit/docs/built-in-intent-ref/slot-type-reference">Slot Type Reference</a> in the <i>Alexa Skills Kit</i>.',
          }),
      )
      .exactOptional(),
    supportedLocales: z
      .intersection(
        LocaleListSchema,
        z.any().meta({ description: 'A list of target locales for the slot. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides information about a built in slot type.' })

export type BuiltinSlotTypeMetadata = z.infer<typeof BuiltinSlotTypeMetadataSchema>

export const BuiltinSlotTypeMetadataListSchema = z.array(BuiltinSlotTypeMetadataSchema)

export type BuiltinSlotTypeMetadataList = z.infer<typeof BuiltinSlotTypeMetadataListSchema>

export const GetBuiltinSlotTypesResponseSchema = z.object({
  slotTypes: z
    .intersection(
      BuiltinSlotTypeMetadataListSchema,
      z
        .any()
        .meta({
          description:
            'An array of <code>BuiltInSlotTypeMetadata</code> objects, one entry for each slot type returned.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the response is truncated, the response includes a pagination token that you can use in your next request to fetch the next page of slot types.',
        }),
    )
    .exactOptional(),
})

export type GetBuiltinSlotTypesResponse = z.infer<typeof GetBuiltinSlotTypesResponseSchema>

export const NameSchema = z
  .string()
  .regex(/[a-zA-Z_]+/)
  .min(1)
  .max(100)

export type Name = z.infer<typeof NameSchema>

export const NumericalVersionSchema = z
  .string()
  .regex(/[0-9]+/)
  .min(1)
  .max(64)

export type NumericalVersion = z.infer<typeof NumericalVersionSchema>

export const ResourceTypeSchema = z.enum(['BOT', 'INTENT', 'SLOT_TYPE'])

export type ResourceType = z.infer<typeof ResourceTypeSchema>

export const ExportTypeSchema = z.enum(['ALEXA_SKILLS_KIT', 'LEX'])

export type ExportType = z.infer<typeof ExportTypeSchema>

export const ExportStatusSchema = z.enum(['IN_PROGRESS', 'READY', 'FAILED'])

export type ExportStatus = z.infer<typeof ExportStatusSchema>

export const GetExportResponseSchema = z.object({
  name: z
    .intersection(NameSchema, z.any().meta({ description: 'The name of the bot being exported.' }))
    .exactOptional(),
  version: z
    .intersection(
      NumericalVersionSchema,
      z.any().meta({ description: 'The version of the bot being exported.' }),
    )
    .exactOptional(),
  resourceType: z
    .intersection(
      ResourceTypeSchema,
      z.any().meta({ description: 'The type of the exported resource.' }),
    )
    .exactOptional(),
  exportType: z
    .intersection(
      ExportTypeSchema,
      z.any().meta({ description: 'The format of the exported data.' }),
    )
    .exactOptional(),
  exportStatus: z
    .intersection(
      ExportStatusSchema,
      z
        .any()
        .meta({
          description:
            '<p>The status of the export. </p> <ul> <li> <p> <code>IN_PROGRESS</code> - The export is in progress.</p> </li> <li> <p> <code>READY</code> - The export is complete.</p> </li> <li> <p> <code>FAILED</code> - The export could not be completed.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  failureReason: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'If <code>status</code> is <code>FAILED</code>, Amazon Lex provides the reason that it failed to export the resource.',
        }),
    )
    .exactOptional(),
  url: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'An S3 pre-signed URL that provides the location of the exported resource. The exported resource is a ZIP archive that contains the exported resource in JSON format. The structure of the archive may change. Your code should not rely on the archive structure.',
        }),
    )
    .exactOptional(),
})

export type GetExportResponse = z.infer<typeof GetExportResponseSchema>

export const MergeStrategySchema = z.enum(['OVERWRITE_LATEST', 'FAIL_ON_CONFLICT'])

export type MergeStrategy = z.infer<typeof MergeStrategySchema>

export const ImportStatusSchema = z.enum(['IN_PROGRESS', 'COMPLETE', 'FAILED'])

export type ImportStatus = z.infer<typeof ImportStatusSchema>

export const StringListSchema = z.array(StringSchema)

export type StringList = z.infer<typeof StringListSchema>

export const GetImportResponseSchema = z.object({
  name: z
    .intersection(NameSchema, z.any().meta({ description: 'The name given to the import job.' }))
    .exactOptional(),
  resourceType: z
    .intersection(
      ResourceTypeSchema,
      z.any().meta({ description: 'The type of resource imported.' }),
    )
    .exactOptional(),
  mergeStrategy: z
    .intersection(
      MergeStrategySchema,
      z
        .any()
        .meta({
          description:
            'The action taken when there was a conflict between an existing resource and a resource in the import file.',
        }),
    )
    .exactOptional(),
  importId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The identifier for the specific import job.' }),
    )
    .exactOptional(),
  importStatus: z
    .intersection(
      ImportStatusSchema,
      z
        .any()
        .meta({
          description:
            'The status of the import job. If the status is <code>FAILED</code>, you can get the reason for the failure from the <code>failureReason</code> field.',
        }),
    )
    .exactOptional(),
  failureReason: z
    .intersection(
      StringListSchema,
      z
        .any()
        .meta({ description: 'A string that describes why an import job failed to complete.' }),
    )
    .exactOptional(),
  createdDate: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'A timestamp for the date and time that the import job was created.',
        }),
    )
    .exactOptional(),
})

export type GetImportResponse = z.infer<typeof GetImportResponseSchema>

export const GetIntentResponseSchema = z
  .object({
    name: z
      .intersection(IntentNameSchema, z.any().meta({ description: 'The name of the intent.' }))
      .exactOptional(),
    description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'A description of the intent.' }),
      )
      .exactOptional(),
    slots: z
      .intersection(
        SlotListSchema,
        z.any().meta({ description: 'An array of intent slots configured for the intent.' }),
      )
      .exactOptional(),
    sampleUtterances: z
      .intersection(
        IntentUtteranceListSchema,
        z.any().meta({ description: 'An array of sample utterances configured for the intent.' }),
      )
      .exactOptional(),
    confirmationPrompt: z
      .intersection(
        PromptSchema,
        z
          .any()
          .meta({
            description:
              "If defined in the bot, Amazon Lex uses prompt to confirm the intent before fulfilling the user's request. For more information, see <a>PutIntent</a>. ",
          }),
      )
      .exactOptional(),
    rejectionStatement: z
      .intersection(
        StatementSchema,
        z
          .any()
          .meta({
            description:
              'If the user answers "no" to the question defined in <code>confirmationPrompt</code>, Amazon Lex responds with this statement to acknowledge that the intent was canceled. ',
          }),
      )
      .exactOptional(),
    followUpPrompt: z
      .intersection(
        FollowUpPromptSchema,
        z
          .any()
          .meta({
            description:
              'If defined in the bot, Amazon Lex uses this prompt to solicit additional user activity after the intent is fulfilled. For more information, see <a>PutIntent</a>.',
          }),
      )
      .exactOptional(),
    conclusionStatement: z
      .intersection(
        StatementSchema,
        z
          .any()
          .meta({
            description:
              'After the Lambda function specified in the <code>fulfillmentActivity</code> element fulfills the intent, Amazon Lex conveys this statement to the user.',
          }),
      )
      .exactOptional(),
    dialogCodeHook: z
      .intersection(
        CodeHookSchema,
        z
          .any()
          .meta({
            description:
              'If defined in the bot, Amazon Amazon Lex invokes this Lambda function for each user input. For more information, see <a>PutIntent</a>. ',
          }),
      )
      .exactOptional(),
    fulfillmentActivity: z
      .intersection(
        FulfillmentActivitySchema,
        z
          .any()
          .meta({
            description:
              'Describes how the intent is fulfilled. For more information, see <a>PutIntent</a>. ',
          }),
      )
      .exactOptional(),
    parentIntentSignature: z
      .intersection(
        BuiltinIntentSignatureSchema,
        z.any().meta({ description: 'A unique identifier for a built-in intent.' }),
      )
      .exactOptional(),
    lastUpdatedDate: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The date that the intent was updated. When you create a resource, the creation date and the last updated date are the same. ',
          }),
      )
      .exactOptional(),
    createdDate: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date that the intent was created.' }),
      )
      .exactOptional(),
    version: z
      .intersection(VersionSchema, z.any().meta({ description: 'The version of the intent.' }))
      .exactOptional(),
    checksum: z
      .intersection(StringSchema, z.any().meta({ description: 'Checksum of the intent.' }))
      .exactOptional(),
    kendraConfiguration: z
      .intersection(
        KendraConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Configuration information, if any, to connect to an Amazon Kendra index with the <code>AMAZON.KendraSearchIntent</code> intent.',
          }),
      )
      .exactOptional(),
    inputContexts: z
      .intersection(
        InputContextListSchema,
        z
          .any()
          .meta({
            description:
              'An array of <code>InputContext</code> objects that lists the contexts that must be active for Amazon Lex to choose the intent in a conversation with the user.',
          }),
      )
      .exactOptional(),
    outputContexts: z
      .intersection(
        OutputContextListSchema,
        z
          .any()
          .meta({
            description:
              'An array of <code>OutputContext</code> objects that lists the contexts that the intent activates when the intent is fulfilled.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        version: '$LATEST',
        name: 'DocOrderPizza',
        checksum: 'ca9bc13d-afc8-4706-bbaf-091f7a5935d6',
        conclusionStatement: {
          messages: [
            {
              content: 'All right, I ordered  you a {Crust} crust {Type} pizza with {Sauce} sauce.',
              contentType: 'PlainText',
            },
            {
              content: 'OK, your {Crust} crust {Type} pizza with {Sauce} sauce is on the way.',
              contentType: 'PlainText',
            },
          ],
          responseCard: 'foo',
        },
        confirmationPrompt: {
          maxAttempts: 1,
          messages: [
            {
              content: 'Should I order  your {Crust} crust {Type} pizza with {Sauce} sauce?',
              contentType: 'PlainText',
            },
          ],
        },
        createdDate: 1494359783.453,
        description: 'Order a pizza from a local pizzeria.',
        fulfillmentActivity: { type: 'ReturnIntent' },
        lastUpdatedDate: 1494359783.453,
        rejectionStatement: {
          messages: [
            { content: "Ok, I'll cancel your order.", contentType: 'PlainText' },
            { content: 'I cancelled your order.', contentType: 'PlainText' },
          ],
        },
        sampleUtterances: [
          'Order me a pizza.',
          'Order me a {Type} pizza.',
          'I want a {Crust} crust {Type} pizza',
          'I want a {Crust} crust {Type} pizza with {Sauce} sauce.',
        ],
        slots: [
          {
            name: 'Type',
            description: 'The type of pizza to order.',
            priority: 1,
            sampleUtterances: [
              'Get me a {Type} pizza.',
              'A {Type} pizza please.',
              "I'd like a {Type} pizza.",
            ],
            slotConstraint: 'Required',
            slotType: 'DocPizzaType',
            slotTypeVersion: '$LATEST',
            valueElicitationPrompt: {
              maxAttempts: 1,
              messages: [
                { content: 'What type of pizza would you like?', contentType: 'PlainText' },
                { content: 'Vegie or cheese pizza?', contentType: 'PlainText' },
                { content: 'I can get you a vegie or a cheese pizza.', contentType: 'PlainText' },
              ],
            },
          },
          {
            name: 'Crust',
            description: 'The type of pizza crust to order.',
            priority: 2,
            sampleUtterances: ['Make it a {Crust} crust.', "I'd like a {Crust} crust."],
            slotConstraint: 'Required',
            slotType: 'DocPizzaCrustType',
            slotTypeVersion: '$LATEST',
            valueElicitationPrompt: {
              maxAttempts: 1,
              messages: [
                { content: 'What type of crust would you like?', contentType: 'PlainText' },
                { content: 'Thick or thin crust?', contentType: 'PlainText' },
              ],
            },
          },
          {
            name: 'Sauce',
            description: 'The type of sauce to use on the pizza.',
            priority: 3,
            sampleUtterances: ['Make it {Sauce} sauce.', "I'd like {Sauce} sauce."],
            slotConstraint: 'Required',
            slotType: 'DocPizzaSauceType',
            slotTypeVersion: '$LATEST',
            valueElicitationPrompt: {
              maxAttempts: 1,
              messages: [
                { content: 'White or red sauce?', contentType: 'PlainText' },
                { content: 'Garlic or tomato sauce?', contentType: 'PlainText' },
              ],
            },
          },
        ],
      },
    ],
  })

export type GetIntentResponse = z.infer<typeof GetIntentResponseSchema>

export const IntentMetadataSchema = z
  .object({
    name: z
      .intersection(IntentNameSchema, z.any().meta({ description: 'The name of the intent.' }))
      .exactOptional(),
    description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'A description of the intent.' }),
      )
      .exactOptional(),
    lastUpdatedDate: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The date that the intent was updated. When you create an intent, the creation date and last updated date are the same.',
          }),
      )
      .exactOptional(),
    createdDate: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date that the intent was created.' }),
      )
      .exactOptional(),
    version: z
      .intersection(VersionSchema, z.any().meta({ description: 'The version of the intent.' }))
      .exactOptional(),
  })
  .meta({ description: 'Provides information about an intent.' })

export type IntentMetadata = z.infer<typeof IntentMetadataSchema>

export const IntentMetadataListSchema = z.array(IntentMetadataSchema)

export type IntentMetadataList = z.infer<typeof IntentMetadataListSchema>

export const GetIntentVersionsResponseSchema = z.object({
  intents: z
    .intersection(
      IntentMetadataListSchema,
      z
        .any()
        .meta({
          description:
            'An array of <code>IntentMetadata</code> objects, one for each numbered version of the intent plus one for the <code>$LATEST</code> version.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'A pagination token for fetching the next page of intent versions. If the response to this call is truncated, Amazon Lex returns a pagination token in the response. To fetch the next page of versions, specify the pagination token in the next request. ',
        }),
    )
    .exactOptional(),
})

export type GetIntentVersionsResponse = z.infer<typeof GetIntentVersionsResponseSchema>

export const GetIntentsResponseSchema = z
  .object({
    intents: z
      .intersection(
        IntentMetadataListSchema,
        z
          .any()
          .meta({
            description:
              'An array of <code>Intent</code> objects. For more information, see <a>PutBot</a>.',
          }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'If the response is truncated, the response includes a pagination token that you can specify in your next request to fetch the next page of intents. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        intents: [
          {
            version: '$LATEST',
            name: 'DocOrderPizza',
            createdDate: 1494359783.453,
            description: 'Order a pizza from a local pizzeria.',
            lastUpdatedDate: 1494359783.453,
          },
        ],
      },
    ],
  })

export type GetIntentsResponse = z.infer<typeof GetIntentsResponseSchema>

export const MigrationIdSchema = z
  .string()
  .regex(/^[0-9a-zA-Z]+$/)
  .length(10)

export type MigrationId = z.infer<typeof MigrationIdSchema>

export const V2BotIdSchema = z
  .string()
  .regex(/^[0-9a-zA-Z]+$/)
  .length(10)

export type V2BotId = z.infer<typeof V2BotIdSchema>

export const MigrationStatusSchema = z.enum(['IN_PROGRESS', 'COMPLETED', 'FAILED'])

export type MigrationStatus = z.infer<typeof MigrationStatusSchema>

export const MigrationStrategySchema = z.enum(['CREATE_NEW', 'UPDATE_EXISTING'])

export type MigrationStrategy = z.infer<typeof MigrationStrategySchema>

export const MigrationAlertTypeSchema = z.enum(['ERROR', 'WARN'])

export type MigrationAlertType = z.infer<typeof MigrationAlertTypeSchema>

export const MigrationAlertMessageSchema = z.string()

export type MigrationAlertMessage = z.infer<typeof MigrationAlertMessageSchema>

export const MigrationAlertDetailSchema = z.string()

export type MigrationAlertDetail = z.infer<typeof MigrationAlertDetailSchema>

export const MigrationAlertDetailsSchema = z.array(MigrationAlertDetailSchema)

export type MigrationAlertDetails = z.infer<typeof MigrationAlertDetailsSchema>

export const MigrationAlertReferenceURLSchema = z.string()

export type MigrationAlertReferenceURL = z.infer<typeof MigrationAlertReferenceURLSchema>

export const MigrationAlertReferenceURLsSchema = z.array(MigrationAlertReferenceURLSchema)

export type MigrationAlertReferenceURLs = z.infer<typeof MigrationAlertReferenceURLsSchema>

export const MigrationAlertSchema = z
  .object({
    type: z
      .intersection(
        MigrationAlertTypeSchema,
        z
          .any()
          .meta({
            description:
              "<p>The type of alert. There are two kinds of alerts:</p> <ul> <li> <p> <code>ERROR</code> - There was an issue with the migration that can't be resolved. The migration stops.</p> </li> <li> <p> <code>WARN</code> - There was an issue with the migration that requires manual changes to the new Amazon Lex V2 bot. The migration continues.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    message: z
      .intersection(
        MigrationAlertMessageSchema,
        z.any().meta({ description: 'A message that describes why the alert was issued.' }),
      )
      .exactOptional(),
    details: z
      .intersection(
        MigrationAlertDetailsSchema,
        z.any().meta({ description: 'Additional details about the alert.' }),
      )
      .exactOptional(),
    referenceURLs: z
      .intersection(
        MigrationAlertReferenceURLsSchema,
        z
          .any()
          .meta({
            description:
              'A link to the Amazon Lex documentation that describes how to resolve the alert.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information about alerts and warnings that Amazon Lex sends during a migration. The alerts include information about how to resolve the issue.',
  })

export type MigrationAlert = z.infer<typeof MigrationAlertSchema>

export const MigrationAlertsSchema = z.array(MigrationAlertSchema)

export type MigrationAlerts = z.infer<typeof MigrationAlertsSchema>

export const GetMigrationResponseSchema = z.object({
  migrationId: z
    .intersection(
      MigrationIdSchema,
      z
        .any()
        .meta({
          description:
            'The unique identifier of the migration. This is the same as the identifier used when calling the <code>GetMigration</code> operation.',
        }),
    )
    .exactOptional(),
  v1BotName: z
    .intersection(
      BotNameSchema,
      z.any().meta({ description: 'The name of the Amazon Lex V1 bot migrated to Amazon Lex V2.' }),
    )
    .exactOptional(),
  v1BotVersion: z
    .intersection(
      VersionSchema,
      z
        .any()
        .meta({ description: 'The version of the Amazon Lex V1 bot migrated to Amazon Lex V2.' }),
    )
    .exactOptional(),
  v1BotLocale: z
    .intersection(
      LocaleSchema,
      z
        .any()
        .meta({ description: 'The locale of the Amazon Lex V1 bot migrated to Amazon Lex V2.' }),
    )
    .exactOptional(),
  v2BotId: z
    .intersection(
      V2BotIdSchema,
      z
        .any()
        .meta({
          description:
            'The unique identifier of the Amazon Lex V2 bot that the Amazon Lex V1 is being migrated to.',
        }),
    )
    .exactOptional(),
  v2BotRole: z
    .intersection(
      IamRoleArnSchema,
      z
        .any()
        .meta({ description: 'The IAM role that Amazon Lex uses to run the Amazon Lex V2 bot.' }),
    )
    .exactOptional(),
  migrationStatus: z
    .intersection(
      MigrationStatusSchema,
      z
        .any()
        .meta({
          description:
            'Indicates the status of the migration. When the status is <code>COMPLETE</code> the migration is finished and the bot is available in Amazon Lex V2. There may be alerts and warnings that need to be resolved to complete the migration.',
        }),
    )
    .exactOptional(),
  migrationStrategy: z
    .intersection(
      MigrationStrategySchema,
      z
        .any()
        .meta({
          description:
            "<p>The strategy used to conduct the migration.</p> <ul> <li> <p> <code>CREATE_NEW</code> - Creates a new Amazon Lex V2 bot and migrates the Amazon Lex V1 bot to the new bot.</p> </li> <li> <p> <code>UPDATE_EXISTING</code> - Overwrites the existing Amazon Lex V2 bot metadata and the locale being migrated. It doesn't change any other locales in the Amazon Lex V2 bot. If the locale doesn't exist, a new locale is created in the Amazon Lex V2 bot.</p> </li> </ul>",
        }),
    )
    .exactOptional(),
  migrationTimestamp: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'The date and time that the migration started.' }),
    )
    .exactOptional(),
  alerts: z
    .intersection(
      MigrationAlertsSchema,
      z
        .any()
        .meta({
          description:
            '<p>A list of alerts and warnings that indicate issues with the migration for the Amazon Lex V1 bot to Amazon Lex V2. You receive a warning when an Amazon Lex V1 feature has a different implementation if Amazon Lex V2.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/lexv2/latest/dg/migrate.html">Migrating a bot</a> in the <i>Amazon Lex V2 developer guide</i>.</p>',
        }),
    )
    .exactOptional(),
})

export type GetMigrationResponse = z.infer<typeof GetMigrationResponseSchema>

export const MigrationSummarySchema = z
  .object({
    migrationId: z
      .intersection(
        MigrationIdSchema,
        z
          .any()
          .meta({
            description: 'The unique identifier that Amazon Lex assigned to the migration.',
          }),
      )
      .exactOptional(),
    v1BotName: z
      .intersection(
        BotNameSchema,
        z
          .any()
          .meta({
            description: 'The name of the Amazon Lex V1 bot that is the source of the migration.',
          }),
      )
      .exactOptional(),
    v1BotVersion: z
      .intersection(
        VersionSchema,
        z
          .any()
          .meta({
            description:
              'The version of the Amazon Lex V1 bot that is the source of the migration.',
          }),
      )
      .exactOptional(),
    v1BotLocale: z
      .intersection(
        LocaleSchema,
        z
          .any()
          .meta({
            description: 'The locale of the Amazon Lex V1 bot that is the source of the migration.',
          }),
      )
      .exactOptional(),
    v2BotId: z
      .intersection(
        V2BotIdSchema,
        z
          .any()
          .meta({
            description:
              'The unique identifier of the Amazon Lex V2 that is the destination of the migration.',
          }),
      )
      .exactOptional(),
    v2BotRole: z
      .intersection(
        IamRoleArnSchema,
        z
          .any()
          .meta({ description: 'The IAM role that Amazon Lex uses to run the Amazon Lex V2 bot.' }),
      )
      .exactOptional(),
    migrationStatus: z
      .intersection(
        MigrationStatusSchema,
        z
          .any()
          .meta({
            description:
              'The status of the operation. When the status is <code>COMPLETE</code> the bot is available in Amazon Lex V2. There may be alerts and warnings that need to be resolved to complete the migration.',
          }),
      )
      .exactOptional(),
    migrationStrategy: z
      .intersection(
        MigrationStrategySchema,
        z.any().meta({ description: 'The strategy used to conduct the migration.' }),
      )
      .exactOptional(),
    migrationTimestamp: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date and time that the migration started.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Provides information about migrating a bot from Amazon Lex V1 to Amazon Lex V2.',
  })

export type MigrationSummary = z.infer<typeof MigrationSummarySchema>

export const MigrationSummaryListSchema = z.array(MigrationSummarySchema)

export type MigrationSummaryList = z.infer<typeof MigrationSummaryListSchema>

export const GetMigrationsResponseSchema = z.object({
  migrationSummaries: z
    .intersection(
      MigrationSummaryListSchema,
      z
        .any()
        .meta({
          description:
            'An array of summaries for migrations from Amazon Lex V1 to Amazon Lex V2. To see details of the migration, use the <code>migrationId</code> from the summary in a call to the operation.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the response is truncated, it includes a pagination token that you can specify in your next request to fetch the next page of migrations.',
        }),
    )
    .exactOptional(),
})

export type GetMigrationsResponse = z.infer<typeof GetMigrationsResponseSchema>

export const GetSlotTypeResponseSchema = z
  .object({
    name: z
      .intersection(SlotTypeNameSchema, z.any().meta({ description: 'The name of the slot type.' }))
      .exactOptional(),
    description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'A description of the slot type.' }),
      )
      .exactOptional(),
    enumerationValues: z
      .intersection(
        EnumerationValuesSchema,
        z
          .any()
          .meta({
            description:
              'A list of <code>EnumerationValue</code> objects that defines the values that the slot type can take.',
          }),
      )
      .exactOptional(),
    lastUpdatedDate: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The date that the slot type was updated. When you create a resource, the creation date and last update date are the same.',
          }),
      )
      .exactOptional(),
    createdDate: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date that the slot type was created.' }),
      )
      .exactOptional(),
    version: z
      .intersection(VersionSchema, z.any().meta({ description: 'The version of the slot type.' }))
      .exactOptional(),
    checksum: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'Checksum of the <code>$LATEST</code> version of the slot type.' }),
      )
      .exactOptional(),
    valueSelectionStrategy: z
      .intersection(
        SlotValueSelectionStrategySchema,
        z
          .any()
          .meta({
            description:
              'The strategy that Amazon Lex uses to determine the value of the slot. For more information, see <a>PutSlotType</a>.',
          }),
      )
      .exactOptional(),
    parentSlotTypeSignature: z
      .intersection(
        CustomOrBuiltinSlotTypeNameSchema,
        z.any().meta({ description: 'The built-in slot type used as a parent for the slot type.' }),
      )
      .exactOptional(),
    slotTypeConfigurations: z
      .intersection(
        SlotTypeConfigurationsSchema,
        z
          .any()
          .meta({
            description: 'Configuration information that extends the parent built-in slot type.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        version: '$LATEST',
        name: 'DocPizzaCrustType',
        checksum: '210b3d5a-90a3-4b22-ac7e-f50c2c71095f',
        createdDate: 1494359274.403,
        description: 'Available crust types',
        enumerationValues: [{ value: 'thick' }, { value: 'thin' }],
        lastUpdatedDate: 1494359274.403,
      },
    ],
  })

export type GetSlotTypeResponse = z.infer<typeof GetSlotTypeResponseSchema>

export const SlotTypeMetadataSchema = z
  .object({
    name: z
      .intersection(SlotTypeNameSchema, z.any().meta({ description: 'The name of the slot type.' }))
      .exactOptional(),
    description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'A description of the slot type.' }),
      )
      .exactOptional(),
    lastUpdatedDate: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The date that the slot type was updated. When you create a resource, the creation date and last updated date are the same. ',
          }),
      )
      .exactOptional(),
    createdDate: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date that the slot type was created.' }),
      )
      .exactOptional(),
    version: z
      .intersection(VersionSchema, z.any().meta({ description: 'The version of the slot type.' }))
      .exactOptional(),
  })
  .meta({ description: 'Provides information about a slot type..' })

export type SlotTypeMetadata = z.infer<typeof SlotTypeMetadataSchema>

export const SlotTypeMetadataListSchema = z.array(SlotTypeMetadataSchema)

export type SlotTypeMetadataList = z.infer<typeof SlotTypeMetadataListSchema>

export const GetSlotTypeVersionsResponseSchema = z.object({
  slotTypes: z
    .intersection(
      SlotTypeMetadataListSchema,
      z
        .any()
        .meta({
          description:
            'An array of <code>SlotTypeMetadata</code> objects, one for each numbered version of the slot type plus one for the <code>$LATEST</code> version.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'A pagination token for fetching the next page of slot type versions. If the response to this call is truncated, Amazon Lex returns a pagination token in the response. To fetch the next page of versions, specify the pagination token in the next request. ',
        }),
    )
    .exactOptional(),
})

export type GetSlotTypeVersionsResponse = z.infer<typeof GetSlotTypeVersionsResponseSchema>

export const GetSlotTypesResponseSchema = z
  .object({
    slotTypes: z
      .intersection(
        SlotTypeMetadataListSchema,
        z
          .any()
          .meta({
            description:
              'An array of objects, one for each slot type, that provides information such as the name of the slot type, the version, and a description.',
          }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'If the response is truncated, it includes a pagination token that you can specify in your next request to fetch the next page of slot types.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        slotTypes: [
          {
            version: '$LATEST',
            name: 'DocPizzaCrustType',
            createdDate: 1494359274.403,
            description: 'Available crust types',
            lastUpdatedDate: 1494359274.403,
          },
          {
            version: '$LATEST',
            name: 'DocPizzaSauceType',
            createdDate: 1494356442.23,
            description: 'Available pizza sauces',
            lastUpdatedDate: 1494356442.23,
          },
          {
            version: '$LATEST',
            name: 'DocPizzaType',
            createdDate: 1494359198.656,
            description: 'Available pizzas',
            lastUpdatedDate: 1494359198.656,
          },
        ],
      },
    ],
  })

export type GetSlotTypesResponse = z.infer<typeof GetSlotTypesResponseSchema>

export const UtteranceStringSchema = z.string().min(1).max(2000)

export type UtteranceString = z.infer<typeof UtteranceStringSchema>

export const CountSchema = z.int()

export type Count = z.infer<typeof CountSchema>

export const UtteranceDataSchema = z
  .object({
    utteranceString: z
      .intersection(
        UtteranceStringSchema,
        z
          .any()
          .meta({
            description:
              'The text that was entered by the user or the text representation of an audio clip.',
          }),
      )
      .exactOptional(),
    count: z
      .intersection(
        CountSchema,
        z.any().meta({ description: 'The number of times that the utterance was processed.' }),
      )
      .exactOptional(),
    distinctUsers: z
      .intersection(
        CountSchema,
        z.any().meta({ description: 'The total number of individuals that used the utterance.' }),
      )
      .exactOptional(),
    firstUtteredDate: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date that the utterance was first recorded.' }),
      )
      .exactOptional(),
    lastUtteredDate: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date that the utterance was last recorded.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Provides information about a single utterance that was made to your bot. ',
  })

export type UtteranceData = z.infer<typeof UtteranceDataSchema>

export const ListOfUtteranceSchema = z.array(UtteranceDataSchema)

export type ListOfUtterance = z.infer<typeof ListOfUtteranceSchema>

export const UtteranceListSchema = z
  .object({
    botVersion: z
      .intersection(
        VersionSchema,
        z.any().meta({ description: 'The version of the bot that processed the list.' }),
      )
      .exactOptional(),
    utterances: z
      .intersection(
        ListOfUtteranceSchema,
        z
          .any()
          .meta({
            description:
              'One or more <a>UtteranceData</a> objects that contain information about the utterances that have been made to a bot. The maximum number of object is 100.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides a list of utterances that have been made to a specific version of your bot. The list contains a maximum of 100 utterances.',
  })

export type UtteranceList = z.infer<typeof UtteranceListSchema>

export const ListsOfUtterancesSchema = z.array(UtteranceListSchema)

export type ListsOfUtterances = z.infer<typeof ListsOfUtterancesSchema>

export const GetUtterancesViewResponseSchema = z.object({
  botName: z
    .intersection(
      BotNameSchema,
      z
        .any()
        .meta({ description: 'The name of the bot for which utterance information was returned.' }),
    )
    .exactOptional(),
  utterances: z
    .intersection(
      ListsOfUtterancesSchema,
      z
        .any()
        .meta({
          description:
            'An array of <a>UtteranceList</a> objects, each containing a list of <a>UtteranceData</a> objects describing the utterances that were processed by your bot. The response contains a maximum of 100 <code>UtteranceData</code> objects for each version. Amazon Lex returns the most frequent utterances received by the bot in the last 15 days.',
        }),
    )
    .exactOptional(),
})

export type GetUtterancesViewResponse = z.infer<typeof GetUtterancesViewResponseSchema>

export const TagKeySchema = z.string().min(1).max(128)

export type TagKey = z.infer<typeof TagKeySchema>

export const TagValueSchema = z.string().min(0).max(256)

export type TagValue = z.infer<typeof TagValueSchema>

export const TagSchema = z
  .object({
    key: z.intersection(
      TagKeySchema,
      z
        .any()
        .meta({
          description: 'The key for the tag. Keys are not case-sensitive and must be unique.',
        }),
    ),
    value: z.intersection(
      TagValueSchema,
      z
        .any()
        .meta({
          description:
            "The value associated with a key. The value may be an empty string but it can't be null.",
        }),
    ),
  })
  .meta({
    description:
      'A list of key/value pairs that identify a bot, bot alias, or bot channel. Tag keys and values can consist of Unicode letters, digits, white space, and any of the following symbols: _ . : / = + - @. ',
  })

export type Tag = z.infer<typeof TagSchema>

export const TagListSchema = z.array(TagSchema).min(0).max(200)

export type TagList = z.infer<typeof TagListSchema>

export const ListTagsForResourceResponseSchema = z.object({
  tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'The tags associated with a resource.' }),
    )
    .exactOptional(),
})

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const PutBotResponseSchema = z
  .object({
    name: z
      .intersection(BotNameSchema, z.any().meta({ description: 'The name of the bot.' }))
      .exactOptional(),
    description: z
      .intersection(DescriptionSchema, z.any().meta({ description: 'A description of the bot.' }))
      .exactOptional(),
    intents: z
      .intersection(
        IntentListSchema,
        z
          .any()
          .meta({
            description:
              'An array of <code>Intent</code> objects. For more information, see <a>PutBot</a>.',
          }),
      )
      .exactOptional(),
    enableModelImprovements: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether the bot uses accuracy improvements. <code>true</code> indicates that the bot is using the improvements, otherwise, <code>false</code>.',
          }),
      )
      .exactOptional(),
    nluIntentConfidenceThreshold: z
      .intersection(
        ConfidenceThresholdSchema,
        z
          .any()
          .meta({
            description:
              'The score that determines where Amazon Lex inserts the <code>AMAZON.FallbackIntent</code>, <code>AMAZON.KendraSearchIntent</code>, or both when returning alternative intents in a <a href="https://docs.aws.amazon.com/lex/latest/dg/API_runtime_PostContent.html">PostContent</a> or <a href="https://docs.aws.amazon.com/lex/latest/dg/API_runtime_PostText.html">PostText</a> response. <code>AMAZON.FallbackIntent</code> is inserted if the confidence score for all intents is below this value. <code>AMAZON.KendraSearchIntent</code> is only inserted if it is configured for the bot.',
          }),
      )
      .exactOptional(),
    clarificationPrompt: z
      .intersection(
        PromptSchema,
        z
          .any()
          .meta({
            description:
              " The prompts that Amazon Lex uses when it doesn't understand the user's intent. For more information, see <a>PutBot</a>. ",
          }),
      )
      .exactOptional(),
    abortStatement: z
      .intersection(
        StatementSchema,
        z
          .any()
          .meta({
            description:
              'The message that Amazon Lex uses to cancel a conversation. For more information, see <a>PutBot</a>.',
          }),
      )
      .exactOptional(),
    status: z
      .intersection(
        StatusSchema,
        z
          .any()
          .meta({
            description:
              "<p> When you send a request to create a bot with <code>processBehavior</code> set to <code>BUILD</code>, Amazon Lex sets the <code>status</code> response element to <code>BUILDING</code>.</p> <p>In the <code>READY_BASIC_TESTING</code> state you can test the bot with user inputs that exactly match the utterances configured for the bot's intents and values in the slot types.</p> <p>If Amazon Lex can't build the bot, Amazon Lex sets <code>status</code> to <code>FAILED</code>. Amazon Lex returns the reason for the failure in the <code>failureReason</code> response element. </p> <p>When you set <code>processBehavior</code> to <code>SAVE</code>, Amazon Lex sets the status code to <code>NOT BUILT</code>.</p> <p>When the bot is in the <code>READY</code> state you can test and publish the bot.</p>",
          }),
      )
      .exactOptional(),
    failureReason: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'If <code>status</code> is <code>FAILED</code>, Amazon Lex provides the reason that it failed to build the bot.',
          }),
      )
      .exactOptional(),
    lastUpdatedDate: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The date that the bot was updated. When you create a resource, the creation date and last updated date are the same.',
          }),
      )
      .exactOptional(),
    createdDate: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date that the bot was created.' }),
      )
      .exactOptional(),
    idleSessionTTLInSeconds: z
      .intersection(
        SessionTTLSchema,
        z
          .any()
          .meta({
            description:
              'The maximum length of time that Amazon Lex retains the data gathered in a conversation. For more information, see <a>PutBot</a>.',
          }),
      )
      .exactOptional(),
    voiceId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Polly voice ID that Amazon Lex uses for voice interaction with the user. For more information, see <a>PutBot</a>.',
          }),
      )
      .exactOptional(),
    checksum: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Checksum of the bot that you created.' }),
      )
      .exactOptional(),
    version: z
      .intersection(
        VersionSchema,
        z
          .any()
          .meta({
            description:
              'The version of the bot. For a new bot, the version is always <code>$LATEST</code>.',
          }),
      )
      .exactOptional(),
    locale: z
      .intersection(LocaleSchema, z.any().meta({ description: ' The target locale for the bot. ' }))
      .exactOptional(),
    childDirected: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              '<p>For each Amazon Lex bot created with the Amazon Lex Model Building Service, you must specify whether your use of Amazon Lex is related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to the Children\'s Online Privacy Protection Act (COPPA) by specifying <code>true</code> or <code>false</code> in the <code>childDirected</code> field. By specifying <code>true</code> in the <code>childDirected</code> field, you confirm that your use of Amazon Lex <b>is</b> related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA. By specifying <code>false</code> in the <code>childDirected</code> field, you confirm that your use of Amazon Lex <b>is not</b> related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA. You may not specify a default value for the <code>childDirected</code> field that does not accurately reflect whether your use of Amazon Lex is related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA.</p> <p>If your use of Amazon Lex relates to a website, program, or other application that is directed in whole or in part, to children under age 13, you must obtain any required verifiable parental consent under COPPA. For information regarding the use of Amazon Lex in connection with websites, programs, or other applications that are directed or targeted, in whole or in part, to children under age 13, see the <a href="https://aws.amazon.com/lex/faqs#data-security">Amazon Lex FAQ.</a> </p>',
          }),
      )
      .exactOptional(),
    createVersion: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              ' <code>True</code> if a new version of the bot was created. If the <code>createVersion</code> field was not specified in the request, the <code>createVersion</code> field is set to false in the response.',
          }),
      )
      .exactOptional(),
    detectSentiment: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              ' <code>true</code> if the bot is configured to send user utterances to Amazon Comprehend for sentiment analysis. If the <code>detectSentiment</code> field was not specified in the request, the <code>detectSentiment</code> field is <code>false</code> in the response.',
          }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagListSchema,
        z.any().meta({ description: 'A list of tags associated with the bot.' }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        version: '$LATEST',
        name: 'DocOrderPizzaBot',
        abortStatement: {
          messages: [
            { content: "I don't understand. Can you try again?", contentType: 'PlainText' },
            { content: "I'm sorry, I don't understand.", contentType: 'PlainText' },
          ],
        },
        checksum: '20172ee3-fa06-49b2-bbc5-667c090303e9',
        childDirected: true,
        clarificationPrompt: {
          maxAttempts: 1,
          messages: [
            {
              content: "I'm sorry, I didn't hear that. Can you repeate what you just said?",
              contentType: 'PlainText',
            },
            { content: 'Can you say that again?', contentType: 'PlainText' },
          ],
        },
        createdDate: 1494360160.133,
        description: 'Orders a pizza from a local pizzeria.',
        idleSessionTTLInSeconds: 300,
        intents: [{ intentName: 'DocOrderPizza', intentVersion: '$LATEST' }],
        lastUpdatedDate: 1494360160.133,
        locale: 'en-US',
        status: 'NOT_BUILT',
      },
    ],
  })

export type PutBotResponse = z.infer<typeof PutBotResponseSchema>

export const PutBotAliasResponseSchema = z.object({
  name: z
    .intersection(AliasNameSchema, z.any().meta({ description: 'The name of the alias.' }))
    .exactOptional(),
  description: z
    .intersection(DescriptionSchema, z.any().meta({ description: 'A description of the alias.' }))
    .exactOptional(),
  botVersion: z
    .intersection(
      VersionSchema,
      z.any().meta({ description: 'The version of the bot that the alias points to.' }),
    )
    .exactOptional(),
  botName: z
    .intersection(
      BotNameSchema,
      z.any().meta({ description: 'The name of the bot that the alias points to.' }),
    )
    .exactOptional(),
  lastUpdatedDate: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The date that the bot alias was updated. When you create a resource, the creation date and the last updated date are the same.',
        }),
    )
    .exactOptional(),
  createdDate: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'The date that the bot alias was created.' }),
    )
    .exactOptional(),
  checksum: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The checksum for the current version of the alias.' }),
    )
    .exactOptional(),
  conversationLogs: z
    .intersection(
      ConversationLogsResponseSchema,
      z
        .any()
        .meta({
          description:
            'The settings that determine how Amazon Lex uses conversation logs for the alias.',
        }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'A list of tags associated with a bot.' }),
    )
    .exactOptional(),
})

export type PutBotAliasResponse = z.infer<typeof PutBotAliasResponseSchema>

export const LogSettingsRequestSchema = z
  .object({
    logType: z.intersection(
      LogTypeSchema,
      z
        .any()
        .meta({
          description:
            'The type of logging to enable. Text logs are delivered to a CloudWatch Logs log group. Audio logs are delivered to an S3 bucket.',
        }),
    ),
    destination: z.intersection(
      DestinationSchema,
      z
        .any()
        .meta({
          description:
            'Where the logs will be delivered. Text logs are delivered to a CloudWatch Logs log group. Audio logs are delivered to an S3 bucket.',
        }),
    ),
    kmsKeyArn: z
      .intersection(
        KmsKeyArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the AWS KMS customer managed key for encrypting audio logs delivered to an S3 bucket. The key does not apply to CloudWatch Logs and is optional for S3 buckets.',
          }),
      )
      .exactOptional(),
    resourceArn: z.intersection(
      ResourceArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the CloudWatch Logs log group or S3 bucket where the logs should be delivered.',
        }),
    ),
  })
  .meta({
    description: 'Settings used to configure delivery mode and destination for conversation logs.',
  })

export type LogSettingsRequest = z.infer<typeof LogSettingsRequestSchema>

export const LogSettingsRequestListSchema = z.array(LogSettingsRequestSchema)

export type LogSettingsRequestList = z.infer<typeof LogSettingsRequestListSchema>

export const PutIntentResponseSchema = z
  .object({
    name: z
      .intersection(IntentNameSchema, z.any().meta({ description: 'The name of the intent.' }))
      .exactOptional(),
    description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'A description of the intent.' }),
      )
      .exactOptional(),
    slots: z
      .intersection(
        SlotListSchema,
        z
          .any()
          .meta({ description: 'An array of intent slots that are configured for the intent.' }),
      )
      .exactOptional(),
    sampleUtterances: z
      .intersection(
        IntentUtteranceListSchema,
        z
          .any()
          .meta({
            description: ' An array of sample utterances that are configured for the intent. ',
          }),
      )
      .exactOptional(),
    confirmationPrompt: z
      .intersection(
        PromptSchema,
        z
          .any()
          .meta({
            description:
              'If defined in the intent, Amazon Lex prompts the user to confirm the intent before fulfilling it.',
          }),
      )
      .exactOptional(),
    rejectionStatement: z
      .intersection(
        StatementSchema,
        z
          .any()
          .meta({
            description:
              'If the user answers "no" to the question defined in <code>confirmationPrompt</code> Amazon Lex responds with this statement to acknowledge that the intent was canceled. ',
          }),
      )
      .exactOptional(),
    followUpPrompt: z
      .intersection(
        FollowUpPromptSchema,
        z
          .any()
          .meta({
            description:
              'If defined in the intent, Amazon Lex uses this prompt to solicit additional user activity after the intent is fulfilled.',
          }),
      )
      .exactOptional(),
    conclusionStatement: z
      .intersection(
        StatementSchema,
        z
          .any()
          .meta({
            description:
              'After the Lambda function specified in the<code>fulfillmentActivity</code>intent fulfills the intent, Amazon Lex conveys this statement to the user.',
          }),
      )
      .exactOptional(),
    dialogCodeHook: z
      .intersection(
        CodeHookSchema,
        z
          .any()
          .meta({
            description:
              'If defined in the intent, Amazon Lex invokes this Lambda function for each user input.',
          }),
      )
      .exactOptional(),
    fulfillmentActivity: z
      .intersection(
        FulfillmentActivitySchema,
        z
          .any()
          .meta({
            description:
              'If defined in the intent, Amazon Lex invokes this Lambda function to fulfill the intent after the user provides all of the information required by the intent.',
          }),
      )
      .exactOptional(),
    parentIntentSignature: z
      .intersection(
        BuiltinIntentSignatureSchema,
        z
          .any()
          .meta({
            description:
              'A unique identifier for the built-in intent that this intent is based on.',
          }),
      )
      .exactOptional(),
    lastUpdatedDate: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The date that the intent was updated. When you create a resource, the creation date and last update dates are the same.',
          }),
      )
      .exactOptional(),
    createdDate: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date that the intent was created.' }),
      )
      .exactOptional(),
    version: z
      .intersection(
        VersionSchema,
        z
          .any()
          .meta({
            description:
              'The version of the intent. For a new intent, the version is always <code>$LATEST</code>.',
          }),
      )
      .exactOptional(),
    checksum: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Checksum of the <code>$LATEST</code>version of the intent created or updated.',
          }),
      )
      .exactOptional(),
    createVersion: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              ' <code>True</code> if a new version of the intent was created. If the <code>createVersion</code> field was not specified in the request, the <code>createVersion</code> field is set to false in the response.',
          }),
      )
      .exactOptional(),
    kendraConfiguration: z
      .intersection(
        KendraConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Configuration information, if any, required to connect to an Amazon Kendra index and use the <code>AMAZON.KendraSearchIntent</code> intent.',
          }),
      )
      .exactOptional(),
    inputContexts: z
      .intersection(
        InputContextListSchema,
        z
          .any()
          .meta({
            description:
              'An array of <code>InputContext</code> objects that lists the contexts that must be active for Amazon Lex to choose the intent in a conversation with the user.',
          }),
      )
      .exactOptional(),
    outputContexts: z
      .intersection(
        OutputContextListSchema,
        z
          .any()
          .meta({
            description:
              'An array of <code>OutputContext</code> objects that lists the contexts that the intent activates when the intent is fulfilled.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        version: '$LATEST',
        name: 'DocOrderPizza',
        checksum: 'ca9bc13d-afc8-4706-bbaf-091f7a5935d6',
        conclusionStatement: {
          messages: [
            {
              content: 'All right, I ordered  you a {Crust} crust {Type} pizza with {Sauce} sauce.',
              contentType: 'PlainText',
            },
            {
              content: 'OK, your {Crust} crust {Type} pizza with {Sauce} sauce is on the way.',
              contentType: 'PlainText',
            },
          ],
          responseCard: 'foo',
        },
        confirmationPrompt: {
          maxAttempts: 1,
          messages: [
            {
              content: 'Should I order  your {Crust} crust {Type} pizza with {Sauce} sauce?',
              contentType: 'PlainText',
            },
          ],
        },
        createdDate: 1494359783.453,
        description: 'Order a pizza from a local pizzeria.',
        fulfillmentActivity: { type: 'ReturnIntent' },
        lastUpdatedDate: 1494359783.453,
        rejectionStatement: {
          messages: [
            { content: "Ok, I'll cancel your order.", contentType: 'PlainText' },
            { content: 'I cancelled your order.', contentType: 'PlainText' },
          ],
        },
        sampleUtterances: [
          'Order me a pizza.',
          'Order me a {Type} pizza.',
          'I want a {Crust} crust {Type} pizza',
          'I want a {Crust} crust {Type} pizza with {Sauce} sauce.',
        ],
        slots: [
          {
            name: 'Sauce',
            description: 'The type of sauce to use on the pizza.',
            priority: 3,
            sampleUtterances: ['Make it {Sauce} sauce.', "I'd like {Sauce} sauce."],
            slotConstraint: 'Required',
            slotType: 'DocPizzaSauceType',
            slotTypeVersion: '$LATEST',
            valueElicitationPrompt: {
              maxAttempts: 1,
              messages: [
                { content: 'White or red sauce?', contentType: 'PlainText' },
                { content: 'Garlic or tomato sauce?', contentType: 'PlainText' },
              ],
            },
          },
          {
            name: 'Type',
            description: 'The type of pizza to order.',
            priority: 1,
            sampleUtterances: [
              'Get me a {Type} pizza.',
              'A {Type} pizza please.',
              "I'd like a {Type} pizza.",
            ],
            slotConstraint: 'Required',
            slotType: 'DocPizzaType',
            slotTypeVersion: '$LATEST',
            valueElicitationPrompt: {
              maxAttempts: 1,
              messages: [
                { content: 'What type of pizza would you like?', contentType: 'PlainText' },
                { content: 'Vegie or cheese pizza?', contentType: 'PlainText' },
                { content: 'I can get you a vegie or a cheese pizza.', contentType: 'PlainText' },
              ],
            },
          },
          {
            name: 'Crust',
            description: 'The type of pizza crust to order.',
            priority: 2,
            sampleUtterances: ['Make it a {Crust} crust.', "I'd like a {Crust} crust."],
            slotConstraint: 'Required',
            slotType: 'DocPizzaCrustType',
            slotTypeVersion: '$LATEST',
            valueElicitationPrompt: {
              maxAttempts: 1,
              messages: [
                { content: 'What type of crust would you like?', contentType: 'PlainText' },
                { content: 'Thick or thin crust?', contentType: 'PlainText' },
              ],
            },
          },
        ],
      },
    ],
  })

export type PutIntentResponse = z.infer<typeof PutIntentResponseSchema>

export const PutSlotTypeResponseSchema = z
  .object({
    name: z
      .intersection(SlotTypeNameSchema, z.any().meta({ description: 'The name of the slot type.' }))
      .exactOptional(),
    description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'A description of the slot type.' }),
      )
      .exactOptional(),
    enumerationValues: z
      .intersection(
        EnumerationValuesSchema,
        z
          .any()
          .meta({
            description:
              'A list of <code>EnumerationValue</code> objects that defines the values that the slot type can take.',
          }),
      )
      .exactOptional(),
    lastUpdatedDate: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The date that the slot type was updated. When you create a slot type, the creation date and last update date are the same.',
          }),
      )
      .exactOptional(),
    createdDate: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date that the slot type was created.' }),
      )
      .exactOptional(),
    version: z
      .intersection(
        VersionSchema,
        z
          .any()
          .meta({
            description:
              'The version of the slot type. For a new slot type, the version is always <code>$LATEST</code>. ',
          }),
      )
      .exactOptional(),
    checksum: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'Checksum of the <code>$LATEST</code> version of the slot type.' }),
      )
      .exactOptional(),
    valueSelectionStrategy: z
      .intersection(
        SlotValueSelectionStrategySchema,
        z
          .any()
          .meta({
            description:
              'The slot resolution strategy that Amazon Lex uses to determine the value of the slot. For more information, see <a>PutSlotType</a>.',
          }),
      )
      .exactOptional(),
    createVersion: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              ' <code>True</code> if a new version of the slot type was created. If the <code>createVersion</code> field was not specified in the request, the <code>createVersion</code> field is set to false in the response.',
          }),
      )
      .exactOptional(),
    parentSlotTypeSignature: z
      .intersection(
        CustomOrBuiltinSlotTypeNameSchema,
        z
          .any()
          .meta({ description: 'The built-in slot type used as the parent of the slot type.' }),
      )
      .exactOptional(),
    slotTypeConfigurations: z
      .intersection(
        SlotTypeConfigurationsSchema,
        z
          .any()
          .meta({
            description: 'Configuration information that extends the parent built-in slot type.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        version: '$LATEST',
        name: 'DocPizzaSauceType',
        checksum: 'cfd00ed1-775d-4357-947c-aca7e73b44ba',
        createdDate: 1494356442.23,
        description: 'Available pizza sauces',
        enumerationValues: [{ value: 'red' }, { value: 'white' }],
        lastUpdatedDate: 1494356442.23,
      },
    ],
  })

export type PutSlotTypeResponse = z.infer<typeof PutSlotTypeResponseSchema>

export const StartImportResponseSchema = z.object({
  name: z
    .intersection(NameSchema, z.any().meta({ description: 'The name given to the import job.' }))
    .exactOptional(),
  resourceType: z
    .intersection(
      ResourceTypeSchema,
      z.any().meta({ description: 'The type of resource to import.' }),
    )
    .exactOptional(),
  mergeStrategy: z
    .intersection(
      MergeStrategySchema,
      z.any().meta({ description: 'The action to take when there is a merge conflict.' }),
    )
    .exactOptional(),
  importId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The identifier for the specific import job.' }),
    )
    .exactOptional(),
  importStatus: z
    .intersection(
      ImportStatusSchema,
      z
        .any()
        .meta({
          description:
            'The status of the import job. If the status is <code>FAILED</code>, you can get the reason for the failure using the <code>GetImport</code> operation.',
        }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'A list of tags added to the imported bot.' }),
    )
    .exactOptional(),
  createdDate: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'A timestamp for the date and time that the import job was requested.',
        }),
    )
    .exactOptional(),
})

export type StartImportResponse = z.infer<typeof StartImportResponseSchema>

export const StartMigrationResponseSchema = z.object({
  v1BotName: z
    .intersection(
      BotNameSchema,
      z
        .any()
        .meta({
          description: 'The name of the Amazon Lex V1 bot that you are migrating to Amazon Lex V2.',
        }),
    )
    .exactOptional(),
  v1BotVersion: z
    .intersection(
      VersionSchema,
      z.any().meta({ description: 'The version of the bot to migrate to Amazon Lex V2. ' }),
    )
    .exactOptional(),
  v1BotLocale: z
    .intersection(
      LocaleSchema,
      z.any().meta({ description: 'The locale used for the Amazon Lex V1 bot. ' }),
    )
    .exactOptional(),
  v2BotId: z
    .intersection(
      V2BotIdSchema,
      z.any().meta({ description: 'The unique identifier for the Amazon Lex V2 bot. ' }),
    )
    .exactOptional(),
  v2BotRole: z
    .intersection(
      IamRoleArnSchema,
      z
        .any()
        .meta({ description: 'The IAM role that Amazon Lex uses to run the Amazon Lex V2 bot.' }),
    )
    .exactOptional(),
  migrationId: z
    .intersection(
      MigrationIdSchema,
      z
        .any()
        .meta({ description: 'The unique identifier that Amazon Lex assigned to the migration.' }),
    )
    .exactOptional(),
  migrationStrategy: z
    .intersection(
      MigrationStrategySchema,
      z.any().meta({ description: 'The strategy used to conduct the migration.' }),
    )
    .exactOptional(),
  migrationTimestamp: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'The date and time that the migration started.' }),
    )
    .exactOptional(),
})

export type StartMigrationResponse = z.infer<typeof StartMigrationResponseSchema>

export const AccessDeniedExceptionSchema = z.any()

export type AccessDeniedException = z.infer<typeof AccessDeniedExceptionSchema>

export const TagResourceResponseSchema = z.object({})

export type TagResourceResponse = z.infer<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = z.object({})

export type UntagResourceResponse = z.infer<typeof UntagResourceResponseSchema>

export const AliasNameOrListAllSchema = z
  .string()
  .regex(/^(-|^([A-Za-z]_?)+$)$/)
  .min(1)
  .max(100)

export type AliasNameOrListAll = z.infer<typeof AliasNameOrListAllSchema>

export const AmazonResourceNameSchema = z.string().min(1).max(1011)

export type AmazonResourceName = z.infer<typeof AmazonResourceNameSchema>

export const BlobSchema = z.string()

export type Blob = z.infer<typeof BlobSchema>

export const BotVersionsSchema = z.array(VersionSchema).min(1).max(5)

export type BotVersions = z.infer<typeof BotVersionsSchema>

export const ConversationLogsRequestSchema = z
  .object({
    logSettings: z.intersection(
      LogSettingsRequestListSchema,
      z
        .any()
        .meta({
          description:
            'The settings for your conversation logs. You can log the conversation text, conversation audio, or both.',
        }),
    ),
    iamRoleArn: z.intersection(
      IamRoleArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of an IAM role with permission to write to your CloudWatch Logs for text logs and your S3 bucket for audio logs. If audio encryption is enabled, this role also provides access permission for the AWS KMS key used for encrypting audio logs. For more information, see <a href="https://docs.aws.amazon.com/lex/latest/dg/conversation-logs-role-and-policy.html">Creating an IAM Role and Policy for Conversation Logs</a>.',
        }),
    ),
  })
  .meta({ description: 'Provides the settings needed for conversation logs.' })

export type ConversationLogsRequest = z.infer<typeof ConversationLogsRequestSchema>

export const CreateBotVersionRequestSchema = z.object({
  checksum: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "Identifies a specific revision of the <code>$LATEST</code> version of the bot. If you specify a checksum and the <code>$LATEST</code> version of the bot has a different checksum, a <code>PreconditionFailedException</code> exception is returned and Amazon Lex doesn't publish a new version. If you don't specify a checksum, Amazon Lex publishes the <code>$LATEST</code> version.",
        }),
    )
    .exactOptional(),
})

export type CreateBotVersionRequest = z.infer<typeof CreateBotVersionRequestSchema>

export const CreateIntentVersionRequestSchema = z.object({
  checksum: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "Checksum of the <code>$LATEST</code> version of the intent that should be used to create the new version. If you specify a checksum and the <code>$LATEST</code> version of the intent has a different checksum, Amazon Lex returns a <code>PreconditionFailedException</code> exception and doesn't publish a new version. If you don't specify a checksum, Amazon Lex publishes the <code>$LATEST</code> version.",
        }),
    )
    .exactOptional(),
})

export type CreateIntentVersionRequest = z.infer<typeof CreateIntentVersionRequestSchema>

export const CreateSlotTypeVersionRequestSchema = z.object({
  checksum: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "Checksum for the <code>$LATEST</code> version of the slot type that you want to publish. If you specify a checksum and the <code>$LATEST</code> version of the slot type has a different checksum, Amazon Lex returns a <code>PreconditionFailedException</code> exception and doesn't publish the new version. If you don't specify a checksum, Amazon Lex publishes the <code>$LATEST</code> version.",
        }),
    )
    .exactOptional(),
})

export type CreateSlotTypeVersionRequest = z.infer<typeof CreateSlotTypeVersionRequestSchema>

export const DeleteBotAliasRequestSchema = z.object({})

export type DeleteBotAliasRequest = z.infer<typeof DeleteBotAliasRequestSchema>

export const DeleteBotChannelAssociationRequestSchema = z.object({})

export type DeleteBotChannelAssociationRequest = z.infer<
  typeof DeleteBotChannelAssociationRequestSchema
>

export const DeleteBotRequestSchema = z.object({})

export type DeleteBotRequest = z.infer<typeof DeleteBotRequestSchema>

export const DeleteBotVersionRequestSchema = z.object({})

export type DeleteBotVersionRequest = z.infer<typeof DeleteBotVersionRequestSchema>

export const DeleteIntentRequestSchema = z.object({})

export type DeleteIntentRequest = z.infer<typeof DeleteIntentRequestSchema>

export const DeleteIntentVersionRequestSchema = z.object({})

export type DeleteIntentVersionRequest = z.infer<typeof DeleteIntentVersionRequestSchema>

export const DeleteSlotTypeRequestSchema = z.object({})

export type DeleteSlotTypeRequest = z.infer<typeof DeleteSlotTypeRequestSchema>

export const DeleteSlotTypeVersionRequestSchema = z.object({})

export type DeleteSlotTypeVersionRequest = z.infer<typeof DeleteSlotTypeVersionRequestSchema>

export const UserIdSchema = z.string().min(2).max(100)

export type UserId = z.infer<typeof UserIdSchema>

export const DeleteUtterancesRequestSchema = z.object({})

export type DeleteUtterancesRequest = z.infer<typeof DeleteUtterancesRequestSchema>

export const GetBotAliasRequestSchema = z.object({})

export type GetBotAliasRequest = z.infer<typeof GetBotAliasRequestSchema>

export const MaxResultsSchema = z.int().min(1).max(50)

export type MaxResults = z.infer<typeof MaxResultsSchema>

export const GetBotAliasesRequestSchema = z.object({})

export type GetBotAliasesRequest = z.infer<typeof GetBotAliasesRequestSchema>

export const GetBotChannelAssociationRequestSchema = z.object({})

export type GetBotChannelAssociationRequest = z.infer<typeof GetBotChannelAssociationRequestSchema>

export const GetBotChannelAssociationsRequestSchema = z.object({})

export type GetBotChannelAssociationsRequest = z.infer<
  typeof GetBotChannelAssociationsRequestSchema
>

export const GetBotRequestSchema = z.object({})

export type GetBotRequest = z.infer<typeof GetBotRequestSchema>

export const GetBotVersionsRequestSchema = z.object({})

export type GetBotVersionsRequest = z.infer<typeof GetBotVersionsRequestSchema>

export const GetBotsRequestSchema = z.object({})

export type GetBotsRequest = z.infer<typeof GetBotsRequestSchema>

export const GetBuiltinIntentRequestSchema = z.object({})

export type GetBuiltinIntentRequest = z.infer<typeof GetBuiltinIntentRequestSchema>

export const GetBuiltinIntentsRequestSchema = z.object({})

export type GetBuiltinIntentsRequest = z.infer<typeof GetBuiltinIntentsRequestSchema>

export const GetBuiltinSlotTypesRequestSchema = z.object({})

export type GetBuiltinSlotTypesRequest = z.infer<typeof GetBuiltinSlotTypesRequestSchema>

export const GetExportRequestSchema = z.object({})

export type GetExportRequest = z.infer<typeof GetExportRequestSchema>

export const GetImportRequestSchema = z.object({})

export type GetImportRequest = z.infer<typeof GetImportRequestSchema>

export const GetIntentRequestSchema = z.object({})

export type GetIntentRequest = z.infer<typeof GetIntentRequestSchema>

export const GetIntentVersionsRequestSchema = z.object({})

export type GetIntentVersionsRequest = z.infer<typeof GetIntentVersionsRequestSchema>

export const GetIntentsRequestSchema = z.object({})

export type GetIntentsRequest = z.infer<typeof GetIntentsRequestSchema>

export const GetMigrationRequestSchema = z.object({})

export type GetMigrationRequest = z.infer<typeof GetMigrationRequestSchema>

export const MigrationSortAttributeSchema = z.enum(['V1_BOT_NAME', 'MIGRATION_DATE_TIME'])

export type MigrationSortAttribute = z.infer<typeof MigrationSortAttributeSchema>

export const SortOrderSchema = z.enum(['ASCENDING', 'DESCENDING'])

export type SortOrder = z.infer<typeof SortOrderSchema>

export const GetMigrationsRequestSchema = z.object({})

export type GetMigrationsRequest = z.infer<typeof GetMigrationsRequestSchema>

export const GetSlotTypeRequestSchema = z.object({})

export type GetSlotTypeRequest = z.infer<typeof GetSlotTypeRequestSchema>

export const GetSlotTypeVersionsRequestSchema = z.object({})

export type GetSlotTypeVersionsRequest = z.infer<typeof GetSlotTypeVersionsRequestSchema>

export const GetSlotTypesRequestSchema = z.object({})

export type GetSlotTypesRequest = z.infer<typeof GetSlotTypesRequestSchema>

export const StatusTypeSchema = z.enum(['Detected', 'Missed'])

export type StatusType = z.infer<typeof StatusTypeSchema>

export const GetUtterancesViewRequestSchema = z.object({})

export type GetUtterancesViewRequest = z.infer<typeof GetUtterancesViewRequestSchema>

export const ListTagsForResourceRequestSchema = z.object({})

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const ProcessBehaviorSchema = z.enum(['SAVE', 'BUILD'])

export type ProcessBehavior = z.infer<typeof ProcessBehaviorSchema>

export const PutBotAliasRequestSchema = z.object({
  description: z
    .intersection(DescriptionSchema, z.any().meta({ description: 'A description of the alias.' }))
    .exactOptional(),
  botVersion: z.intersection(
    VersionSchema,
    z.any().meta({ description: 'The version of the bot.' }),
  ),
  checksum: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "<p>Identifies a specific revision of the <code>$LATEST</code> version.</p> <p>When you create a new bot alias, leave the <code>checksum</code> field blank. If you specify a checksum you get a <code>BadRequestException</code> exception.</p> <p>When you want to update a bot alias, set the <code>checksum</code> field to the checksum of the most recent revision of the <code>$LATEST</code> version. If you don't specify the <code> checksum</code> field, or if the checksum does not match the <code>$LATEST</code> version, you get a <code>PreconditionFailedException</code> exception.</p>",
        }),
    )
    .exactOptional(),
  conversationLogs: z
    .intersection(
      ConversationLogsRequestSchema,
      z.any().meta({ description: 'Settings for conversation logs for the alias.' }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            "A list of tags to add to the bot alias. You can only add tags when you create an alias, you can't use the <code>PutBotAlias</code> operation to update the tags on a bot alias. To update tags, use the <code>TagResource</code> operation.",
        }),
    )
    .exactOptional(),
})

export type PutBotAliasRequest = z.infer<typeof PutBotAliasRequestSchema>

export const PutBotRequestSchema = z.object({
  description: z
    .intersection(DescriptionSchema, z.any().meta({ description: 'A description of the bot.' }))
    .exactOptional(),
  intents: z
    .intersection(
      IntentListSchema,
      z
        .any()
        .meta({
          description:
            'An array of <code>Intent</code> objects. Each intent represents a command that a user can express. For example, a pizza ordering bot might support an OrderPizza intent. For more information, see <a>how-it-works</a>.',
        }),
    )
    .exactOptional(),
  enableModelImprovements: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            '<p>Set to <code>true</code> to enable access to natural language understanding improvements. </p> <p>When you set the <code>enableModelImprovements</code> parameter to <code>true</code> you can use the <code>nluIntentConfidenceThreshold</code> parameter to configure confidence scores. For more information, see <a href="https://docs.aws.amazon.com/lex/latest/dg/confidence-scores.html">Confidence Scores</a>.</p> <p>You can only set the <code>enableModelImprovements</code> parameter in certain Regions. If you set the parameter to <code>true</code>, your bot has access to accuracy improvements.</p> <p>The Regions where you can set the <code>enableModelImprovements</code> parameter to <code>true</code> are:</p> <ul> <li> <p>US East (N. Virginia) (us-east-1)</p> </li> <li> <p>US West (Oregon) (us-west-2)</p> </li> <li> <p>Asia Pacific (Sydney) (ap-southeast-2)</p> </li> <li> <p>EU (Ireland) (eu-west-1)</p> </li> </ul> <p>In other Regions, the <code>enableModelImprovements</code> parameter is set to <code>true</code> by default. In these Regions setting the parameter to <code>false</code> throws a <code>ValidationException</code> exception.</p>',
        }),
    )
    .exactOptional(),
  nluIntentConfidenceThreshold: z
    .intersection(
      ConfidenceThresholdSchema,
      z
        .any()
        .meta({
          description:
            '<p>Determines the threshold where Amazon Lex will insert the <code>AMAZON.FallbackIntent</code>, <code>AMAZON.KendraSearchIntent</code>, or both when returning alternative intents in a <a href="https://docs.aws.amazon.com/lex/latest/dg/API_runtime_PostContent.html">PostContent</a> or <a href="https://docs.aws.amazon.com/lex/latest/dg/API_runtime_PostText.html">PostText</a> response. <code>AMAZON.FallbackIntent</code> and <code>AMAZON.KendraSearchIntent</code> are only inserted if they are configured for the bot.</p> <p>You must set the <code>enableModelImprovements</code> parameter to <code>true</code> to use confidence scores in the following regions.</p> <ul> <li> <p>US East (N. Virginia) (us-east-1)</p> </li> <li> <p>US West (Oregon) (us-west-2)</p> </li> <li> <p>Asia Pacific (Sydney) (ap-southeast-2)</p> </li> <li> <p>EU (Ireland) (eu-west-1)</p> </li> </ul> <p>In other Regions, the <code>enableModelImprovements</code> parameter is set to <code>true</code> by default.</p> <p>For example, suppose a bot is configured with the confidence threshold of 0.80 and the <code>AMAZON.FallbackIntent</code>. Amazon Lex returns three alternative intents with the following confidence scores: IntentA (0.70), IntentB (0.60), IntentC (0.50). The response from the <code>PostText</code> operation would be:</p> <ul> <li> <p>AMAZON.FallbackIntent</p> </li> <li> <p>IntentA</p> </li> <li> <p>IntentB</p> </li> <li> <p>IntentC</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  clarificationPrompt: z
    .intersection(
      PromptSchema,
      z
        .any()
        .meta({
          description:
            '<p>When Amazon Lex doesn\'t understand the user\'s intent, it uses this message to get clarification. To specify how many times Amazon Lex should repeat the clarification prompt, use the <code>maxAttempts</code> field. If Amazon Lex still doesn\'t understand, it sends the message in the <code>abortStatement</code> field. </p> <p>When you create a clarification prompt, make sure that it suggests the correct response from the user. for example, for a bot that orders pizza and drinks, you might create this clarification prompt: "What would you like to do? You can say \'Order a pizza\' or \'Order a drink.\'"</p> <p>If you have defined a fallback intent, it will be invoked if the clarification prompt is repeated the number of times defined in the <code>maxAttempts</code> field. For more information, see <a href="https://docs.aws.amazon.com/lex/latest/dg/built-in-intent-fallback.html"> AMAZON.FallbackIntent</a>.</p> <p>If you don\'t define a clarification prompt, at runtime Amazon Lex will return a 400 Bad Request exception in three cases: </p> <ul> <li> <p>Follow-up prompt - When the user responds to a follow-up prompt but does not provide an intent. For example, in response to a follow-up prompt that says "Would you like anything else today?" the user says "Yes." Amazon Lex will return a 400 Bad Request exception because it does not have a clarification prompt to send to the user to get an intent.</p> </li> <li> <p>Lambda function - When using a Lambda function, you return an <code>ElicitIntent</code> dialog type. Since Amazon Lex does not have a clarification prompt to get an intent from the user, it returns a 400 Bad Request exception.</p> </li> <li> <p>PutSession operation - When using the <code>PutSession</code> operation, you send an <code>ElicitIntent</code> dialog type. Since Amazon Lex does not have a clarification prompt to get an intent from the user, it returns a 400 Bad Request exception.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  abortStatement: z
    .intersection(
      StatementSchema,
      z
        .any()
        .meta({
          description:
            '<p>When Amazon Lex can\'t understand the user\'s input in context, it tries to elicit the information a few times. After that, Amazon Lex sends the message defined in <code>abortStatement</code> to the user, and then cancels the conversation. To set the number of retries, use the <code>valueElicitationPrompt</code> field for the slot type. </p> <p>For example, in a pizza ordering bot, Amazon Lex might ask a user "What type of crust would you like?" If the user\'s response is not one of the expected responses (for example, "thin crust, "deep dish," etc.), Amazon Lex tries to elicit a correct response a few more times. </p> <p>For example, in a pizza ordering application, <code>OrderPizza</code> might be one of the intents. This intent might require the <code>CrustType</code> slot. You specify the <code>valueElicitationPrompt</code> field when you create the <code>CrustType</code> slot.</p> <p>If you have defined a fallback intent the cancel statement will not be sent to the user, the fallback intent is used instead. For more information, see <a href="https://docs.aws.amazon.com/lex/latest/dg/built-in-intent-fallback.html"> AMAZON.FallbackIntent</a>.</p>',
        }),
    )
    .exactOptional(),
  idleSessionTTLInSeconds: z
    .intersection(
      SessionTTLSchema,
      z
        .any()
        .meta({
          description:
            "<p>The maximum time in seconds that Amazon Lex retains the data gathered in a conversation.</p> <p>A user interaction session remains active for the amount of time specified. If no conversation occurs during this time, the session expires and Amazon Lex deletes any data provided before the timeout.</p> <p>For example, suppose that a user chooses the OrderPizza intent, but gets sidetracked halfway through placing an order. If the user doesn't complete the order within the specified time, Amazon Lex discards the slot information that it gathered, and the user must start over.</p> <p>If you don't include the <code>idleSessionTTLInSeconds</code> element in a <code>PutBot</code> operation request, Amazon Lex uses the default value. This is also true if the request replaces an existing bot.</p> <p>The default is 300 seconds (5 minutes).</p>",
        }),
    )
    .exactOptional(),
  voiceId: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Polly voice ID that you want Amazon Lex to use for voice interactions with the user. The locale configured for the voice must match the locale of the bot. For more information, see <a href="https://docs.aws.amazon.com/polly/latest/dg/voicelist.html">Voices in Amazon Polly</a> in the <i>Amazon Polly Developer Guide</i>.',
        }),
    )
    .exactOptional(),
  checksum: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "<p>Identifies a specific revision of the <code>$LATEST</code> version.</p> <p>When you create a new bot, leave the <code>checksum</code> field blank. If you specify a checksum you get a <code>BadRequestException</code> exception.</p> <p>When you want to update a bot, set the <code>checksum</code> field to the checksum of the most recent revision of the <code>$LATEST</code> version. If you don't specify the <code> checksum</code> field, or if the checksum does not match the <code>$LATEST</code> version, you get a <code>PreconditionFailedException</code> exception.</p>",
        }),
    )
    .exactOptional(),
  processBehavior: z
    .intersection(
      ProcessBehaviorSchema,
      z
        .any()
        .meta({
          description:
            "<p>If you set the <code>processBehavior</code> element to <code>BUILD</code>, Amazon Lex builds the bot so that it can be run. If you set the element to <code>SAVE</code> Amazon Lex saves the bot, but doesn't build it. </p> <p>If you don't specify this value, the default value is <code>BUILD</code>.</p>",
        }),
    )
    .exactOptional(),
  locale: z.intersection(
    LocaleSchema,
    z
      .any()
      .meta({
        description:
          '<p> Specifies the target locale for the bot. Any intent used in the bot must be compatible with the locale of the bot. </p> <p>The default is <code>en-US</code>.</p>',
      }),
  ),
  childDirected: z.intersection(
    BooleanSchema,
    z
      .any()
      .meta({
        description:
          '<p>For each Amazon Lex bot created with the Amazon Lex Model Building Service, you must specify whether your use of Amazon Lex is related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to the Children\'s Online Privacy Protection Act (COPPA) by specifying <code>true</code> or <code>false</code> in the <code>childDirected</code> field. By specifying <code>true</code> in the <code>childDirected</code> field, you confirm that your use of Amazon Lex <b>is</b> related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA. By specifying <code>false</code> in the <code>childDirected</code> field, you confirm that your use of Amazon Lex <b>is not</b> related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA. You may not specify a default value for the <code>childDirected</code> field that does not accurately reflect whether your use of Amazon Lex is related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA.</p> <p>If your use of Amazon Lex relates to a website, program, or other application that is directed in whole or in part, to children under age 13, you must obtain any required verifiable parental consent under COPPA. For information regarding the use of Amazon Lex in connection with websites, programs, or other applications that are directed or targeted, in whole or in part, to children under age 13, see the <a href="https://aws.amazon.com/lex/faqs#data-security">Amazon Lex FAQ.</a> </p>',
      }),
  ),
  detectSentiment: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            "When set to <code>true</code> user utterances are sent to Amazon Comprehend for sentiment analysis. If you don't specify <code>detectSentiment</code>, the default is <code>false</code>.",
        }),
    )
    .exactOptional(),
  createVersion: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            "When set to <code>true</code> a new numbered version of the bot is created. This is the same as calling the <code>CreateBotVersion</code> operation. If you don't specify <code>createVersion</code>, the default is <code>false</code>.",
        }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            "A list of tags to add to the bot. You can only add tags when you create a bot, you can't use the <code>PutBot</code> operation to update the tags on a bot. To update tags, use the <code>TagResource</code> operation.",
        }),
    )
    .exactOptional(),
})

export type PutBotRequest = z.infer<typeof PutBotRequestSchema>

export const PutIntentRequestSchema = z.object({
  description: z
    .intersection(DescriptionSchema, z.any().meta({ description: 'A description of the intent.' }))
    .exactOptional(),
  slots: z
    .intersection(
      SlotListSchema,
      z
        .any()
        .meta({
          description:
            'An array of intent slots. At runtime, Amazon Lex elicits required slot values from the user using prompts defined in the slots. For more information, see <a>how-it-works</a>. ',
        }),
    )
    .exactOptional(),
  sampleUtterances: z
    .intersection(
      IntentUtteranceListSchema,
      z
        .any()
        .meta({
          description:
            '<p>An array of utterances (strings) that a user might say to signal the intent. For example, "I want {PizzaSize} pizza", "Order {Quantity} {PizzaSize} pizzas". </p> <p>In each utterance, a slot name is enclosed in curly braces. </p>',
        }),
    )
    .exactOptional(),
  confirmationPrompt: z
    .intersection(
      PromptSchema,
      z
        .any()
        .meta({
          description:
            '<p>Prompts the user to confirm the intent. This question should have a yes or no answer.</p> <p>Amazon Lex uses this prompt to ensure that the user acknowledges that the intent is ready for fulfillment. For example, with the <code>OrderPizza</code> intent, you might want to confirm that the order is correct before placing it. For other intents, such as intents that simply respond to user questions, you might not need to ask the user for confirmation before providing the information. </p> <note> <p>You you must provide both the <code>rejectionStatement</code> and the <code>confirmationPrompt</code>, or neither.</p> </note>',
        }),
    )
    .exactOptional(),
  rejectionStatement: z
    .intersection(
      StatementSchema,
      z
        .any()
        .meta({
          description:
            '<p>When the user answers "no" to the question defined in <code>confirmationPrompt</code>, Amazon Lex responds with this statement to acknowledge that the intent was canceled. </p> <note> <p>You must provide both the <code>rejectionStatement</code> and the <code>confirmationPrompt</code>, or neither.</p> </note>',
        }),
    )
    .exactOptional(),
  followUpPrompt: z
    .intersection(
      FollowUpPromptSchema,
      z
        .any()
        .meta({
          description:
            '<p>Amazon Lex uses this prompt to solicit additional activity after fulfilling an intent. For example, after the <code>OrderPizza</code> intent is fulfilled, you might prompt the user to order a drink.</p> <p>The action that Amazon Lex takes depends on the user\'s response, as follows:</p> <ul> <li> <p>If the user says "Yes" it responds with the clarification prompt that is configured for the bot.</p> </li> <li> <p>if the user says "Yes" and continues with an utterance that triggers an intent it starts a conversation for the intent.</p> </li> <li> <p>If the user says "No" it responds with the rejection statement configured for the the follow-up prompt.</p> </li> <li> <p>If it doesn\'t recognize the utterance it repeats the follow-up prompt again.</p> </li> </ul> <p>The <code>followUpPrompt</code> field and the <code>conclusionStatement</code> field are mutually exclusive. You can specify only one. </p>',
        }),
    )
    .exactOptional(),
  conclusionStatement: z
    .intersection(
      StatementSchema,
      z
        .any()
        .meta({
          description:
            "<p> The statement that you want Amazon Lex to convey to the user after the intent is successfully fulfilled by the Lambda function. </p> <p>This element is relevant only if you provide a Lambda function in the <code>fulfillmentActivity</code>. If you return the intent to the client application, you can't specify this element.</p> <note> <p>The <code>followUpPrompt</code> and <code>conclusionStatement</code> are mutually exclusive. You can specify only one.</p> </note>",
        }),
    )
    .exactOptional(),
  dialogCodeHook: z
    .intersection(
      CodeHookSchema,
      z
        .any()
        .meta({
          description:
            "<p> Specifies a Lambda function to invoke for each user input. You can invoke this Lambda function to personalize user interaction. </p> <p>For example, suppose your bot determines that the user is John. Your Lambda function might retrieve John's information from a backend database and prepopulate some of the values. For example, if you find that John is gluten intolerant, you might set the corresponding intent slot, <code>GlutenIntolerant</code>, to true. You might find John's phone number and set the corresponding session attribute. </p>",
        }),
    )
    .exactOptional(),
  fulfillmentActivity: z
    .intersection(
      FulfillmentActivitySchema,
      z
        .any()
        .meta({
          description:
            '<p>Required. Describes how the intent is fulfilled. For example, after a user provides all of the information for a pizza order, <code>fulfillmentActivity</code> defines how the bot places an order with a local pizza store. </p> <p> You might configure Amazon Lex to return all of the intent information to the client application, or direct it to invoke a Lambda function that can process the intent (for example, place an order with a pizzeria). </p>',
        }),
    )
    .exactOptional(),
  parentIntentSignature: z
    .intersection(
      BuiltinIntentSignatureSchema,
      z
        .any()
        .meta({
          description:
            'A unique identifier for the built-in intent to base this intent on. To find the signature for an intent, see <a href="https://developer.amazon.com/public/solutions/alexa/alexa-skills-kit/docs/built-in-intent-ref/standard-intents">Standard Built-in Intents</a> in the <i>Alexa Skills Kit</i>.',
        }),
    )
    .exactOptional(),
  checksum: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "<p>Identifies a specific revision of the <code>$LATEST</code> version.</p> <p>When you create a new intent, leave the <code>checksum</code> field blank. If you specify a checksum you get a <code>BadRequestException</code> exception.</p> <p>When you want to update a intent, set the <code>checksum</code> field to the checksum of the most recent revision of the <code>$LATEST</code> version. If you don't specify the <code> checksum</code> field, or if the checksum does not match the <code>$LATEST</code> version, you get a <code>PreconditionFailedException</code> exception.</p>",
        }),
    )
    .exactOptional(),
  createVersion: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'When set to <code>true</code> a new numbered version of the intent is created. This is the same as calling the <code>CreateIntentVersion</code> operation. If you do not specify <code>createVersion</code>, the default is <code>false</code>.',
        }),
    )
    .exactOptional(),
  kendraConfiguration: z
    .intersection(
      KendraConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'Configuration information required to use the <code>AMAZON.KendraSearchIntent</code> intent to connect to an Amazon Kendra index. For more information, see <a href="http://docs.aws.amazon.com/lex/latest/dg/built-in-intent-kendra-search.html"> AMAZON.KendraSearchIntent</a>.',
        }),
    )
    .exactOptional(),
  inputContexts: z
    .intersection(
      InputContextListSchema,
      z
        .any()
        .meta({
          description:
            'An array of <code>InputContext</code> objects that lists the contexts that must be active for Amazon Lex to choose the intent in a conversation with the user.',
        }),
    )
    .exactOptional(),
  outputContexts: z
    .intersection(
      OutputContextListSchema,
      z
        .any()
        .meta({
          description:
            'An array of <code>OutputContext</code> objects that lists the contexts that the intent activates when the intent is fulfilled.',
        }),
    )
    .exactOptional(),
})

export type PutIntentRequest = z.infer<typeof PutIntentRequestSchema>

export const PutSlotTypeRequestSchema = z.object({
  description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'A description of the slot type.' }),
    )
    .exactOptional(),
  enumerationValues: z
    .intersection(
      EnumerationValuesSchema,
      z
        .any()
        .meta({
          description:
            "<p>A list of <code>EnumerationValue</code> objects that defines the values that the slot type can take. Each value can have a list of <code>synonyms</code>, which are additional values that help train the machine learning model about the values that it resolves for a slot. </p> <p>A regular expression slot type doesn't require enumeration values. All other slot types require a list of enumeration values.</p> <p>When Amazon Lex resolves a slot value, it generates a resolution list that contains up to five possible values for the slot. If you are using a Lambda function, this resolution list is passed to the function. If you are not using a Lambda function you can choose to return the value that the user entered or the first value in the resolution list as the slot value. The <code>valueSelectionStrategy</code> field indicates the option to use. </p>",
        }),
    )
    .exactOptional(),
  checksum: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "<p>Identifies a specific revision of the <code>$LATEST</code> version.</p> <p>When you create a new slot type, leave the <code>checksum</code> field blank. If you specify a checksum you get a <code>BadRequestException</code> exception.</p> <p>When you want to update a slot type, set the <code>checksum</code> field to the checksum of the most recent revision of the <code>$LATEST</code> version. If you don't specify the <code> checksum</code> field, or if the checksum does not match the <code>$LATEST</code> version, you get a <code>PreconditionFailedException</code> exception.</p>",
        }),
    )
    .exactOptional(),
  valueSelectionStrategy: z
    .intersection(
      SlotValueSelectionStrategySchema,
      z
        .any()
        .meta({
          description:
            "<p>Determines the slot resolution strategy that Amazon Lex uses to return slot type values. The field can be set to one of the following values:</p> <ul> <li> <p> <code>ORIGINAL_VALUE</code> - Returns the value entered by the user, if the user value is similar to the slot value.</p> </li> <li> <p> <code>TOP_RESOLUTION</code> - If there is a resolution list for the slot, return the first value in the resolution list as the slot type value. If there is no resolution list, null is returned.</p> </li> </ul> <p>If you don't specify the <code>valueSelectionStrategy</code>, the default is <code>ORIGINAL_VALUE</code>.</p>",
        }),
    )
    .exactOptional(),
  createVersion: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'When set to <code>true</code> a new numbered version of the slot type is created. This is the same as calling the <code>CreateSlotTypeVersion</code> operation. If you do not specify <code>createVersion</code>, the default is <code>false</code>.',
        }),
    )
    .exactOptional(),
  parentSlotTypeSignature: z
    .intersection(
      CustomOrBuiltinSlotTypeNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The built-in slot type used as the parent of the slot type. When you define a parent slot type, the new slot type has all of the same configuration as the parent.</p> <p>Only <code>AMAZON.AlphaNumeric</code> is supported.</p>',
        }),
    )
    .exactOptional(),
  slotTypeConfigurations: z
    .intersection(
      SlotTypeConfigurationsSchema,
      z
        .any()
        .meta({
          description:
            'Configuration information that extends the parent built-in slot type. The configuration is added to the settings for the parent slot type.',
        }),
    )
    .exactOptional(),
})

export type PutSlotTypeRequest = z.infer<typeof PutSlotTypeRequestSchema>

export const StartImportRequestSchema = z.object({
  payload: z.intersection(
    BlobSchema,
    z
      .any()
      .meta({
        description:
          'A zip archive in binary format. The archive should contain one file, a JSON file containing the resource to import. The resource should match the type specified in the <code>resourceType</code> field.',
      }),
  ),
  resourceType: z.intersection(
    ResourceTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>Specifies the type of resource to export. Each resource also exports any resources that it depends on. </p> <ul> <li> <p>A bot exports dependent intents.</p> </li> <li> <p>An intent exports dependent slot types.</p> </li> </ul>',
      }),
  ),
  mergeStrategy: z.intersection(
    MergeStrategySchema,
    z
      .any()
      .meta({
        description:
          '<p>Specifies the action that the <code>StartImport</code> operation should take when there is an existing resource with the same name.</p> <ul> <li> <p>FAIL_ON_CONFLICT - The import operation is stopped on the first conflict between a resource in the import file and an existing resource. The name of the resource causing the conflict is in the <code>failureReason</code> field of the response to the <code>GetImport</code> operation.</p> <p>OVERWRITE_LATEST - The import operation proceeds even if there is a conflict with an existing resource. The $LASTEST version of the existing resource is overwritten with the data from the import file.</p> </li> </ul>',
      }),
  ),
  tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            "A list of tags to add to the imported bot. You can only add tags when you import a bot, you can't add tags to an intent or slot type.",
        }),
    )
    .exactOptional(),
})

export type StartImportRequest = z.infer<typeof StartImportRequestSchema>

export const V2BotNameSchema = z
  .string()
  .regex(/^([0-9a-zA-Z][_-]?)+$/)
  .min(1)
  .max(100)

export type V2BotName = z.infer<typeof V2BotNameSchema>

export const StartMigrationRequestSchema = z.object({
  v1BotName: z.intersection(
    BotNameSchema,
    z
      .any()
      .meta({
        description: 'The name of the Amazon Lex V1 bot that you are migrating to Amazon Lex V2.',
      }),
  ),
  v1BotVersion: z.intersection(
    VersionSchema,
    z
      .any()
      .meta({
        description:
          'The version of the bot to migrate to Amazon Lex V2. You can migrate the <code>$LATEST</code> version as well as any numbered version.',
      }),
  ),
  v2BotName: z.intersection(
    V2BotNameSchema,
    z
      .any()
      .meta({
        description:
          "<p>The name of the Amazon Lex V2 bot that you are migrating the Amazon Lex V1 bot to. </p> <ul> <li> <p>If the Amazon Lex V2 bot doesn't exist, you must use the <code>CREATE_NEW</code> migration strategy.</p> </li> <li> <p>If the Amazon Lex V2 bot exists, you must use the <code>UPDATE_EXISTING</code> migration strategy to change the contents of the Amazon Lex V2 bot.</p> </li> </ul>",
      }),
  ),
  v2BotRole: z.intersection(
    IamRoleArnSchema,
    z
      .any()
      .meta({ description: 'The IAM role that Amazon Lex uses to run the Amazon Lex V2 bot.' }),
  ),
  migrationStrategy: z.intersection(
    MigrationStrategySchema,
    z
      .any()
      .meta({
        description:
          "<p>The strategy used to conduct the migration.</p> <ul> <li> <p> <code>CREATE_NEW</code> - Creates a new Amazon Lex V2 bot and migrates the Amazon Lex V1 bot to the new bot.</p> </li> <li> <p> <code>UPDATE_EXISTING</code> - Overwrites the existing Amazon Lex V2 bot metadata and the locale being migrated. It doesn't change any other locales in the Amazon Lex V2 bot. If the locale doesn't exist, a new locale is created in the Amazon Lex V2 bot.</p> </li> </ul>",
      }),
  ),
})

export type StartMigrationRequest = z.infer<typeof StartMigrationRequestSchema>

export const TagKeyListSchema = z.array(TagKeySchema).min(0).max(200)

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const TagResourceRequestSchema = z.object({
  tags: z.intersection(
    TagListSchema,
    z
      .any()
      .meta({
        description:
          'A list of tag keys to add to the resource. If a tag key already exists, the existing value is replaced with the new value.',
      }),
  ),
})

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = z.object({})

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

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

export const postBotsNameVersionsHandler = defineHandler({
  param: z.object({
    name: z
      .string()
      .regex(/^([A-Za-z]_?)+$/)
      .min(2)
      .max(50),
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
    checksum: z
      .string()
      .meta({
        description:
          "Identifies a specific revision of the <code>$LATEST</code> version of the bot. If you specify a checksum and the <code>$LATEST</code> version of the bot has a different checksum, a <code>PreconditionFailedException</code> exception is returned and Amazon Lex doesn't publish a new version. If you don't specify a checksum, Amazon Lex publishes the <code>$LATEST</code> version.",
      })
      .exactOptional(),
  }),
  response: CreateBotVersionResponseSchema,
})

export const deleteBotsNameHandler = defineHandler({
  param: z.object({
    name: z
      .string()
      .regex(/^([A-Za-z]_?)+$/)
      .min(2)
      .max(50),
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
})

export const getBotsBotNameAliasesNameHandler = defineHandler({
  param: z.object({
    name: z
      .string()
      .regex(/^([A-Za-z]_?)+$/)
      .min(1)
      .max(100),
    botName: z
      .string()
      .regex(/^([A-Za-z]_?)+$/)
      .min(2)
      .max(50),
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
  response: GetBotAliasResponseSchema,
})

export const putBotsBotNameAliasesNameHandler = defineHandler({
  param: z.object({
    name: z
      .string()
      .regex(/^([A-Za-z]_?)+$/)
      .min(1)
      .max(100),
    botName: z
      .string()
      .regex(/^([A-Za-z]_?)+$/)
      .min(2)
      .max(50),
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
    description: z
      .string()
      .min(0)
      .max(200)
      .meta({ description: 'A description of the alias.' })
      .exactOptional(),
    botVersion: z
      .string()
      .regex(/\$LATEST|[0-9]+/)
      .min(1)
      .max(64)
      .meta({ description: 'The version of the bot.' }),
    checksum: z
      .string()
      .meta({
        description:
          "<p>Identifies a specific revision of the <code>$LATEST</code> version.</p> <p>When you create a new bot alias, leave the <code>checksum</code> field blank. If you specify a checksum you get a <code>BadRequestException</code> exception.</p> <p>When you want to update a bot alias, set the <code>checksum</code> field to the checksum of the most recent revision of the <code>$LATEST</code> version. If you don't specify the <code> checksum</code> field, or if the checksum does not match the <code>$LATEST</code> version, you get a <code>PreconditionFailedException</code> exception.</p>",
      })
      .exactOptional(),
    conversationLogs: z
      .object({
        logSettings: z
          .intersection(
            LogSettingsRequestListSchema,
            z
              .any()
              .meta({
                description:
                  'The settings for your conversation logs. You can log the conversation text, conversation audio, or both.',
              }),
          )
          .exactOptional(),
        iamRoleArn: z
          .intersection(
            IamRoleArnSchema,
            z
              .any()
              .meta({
                description:
                  'The Amazon Resource Name (ARN) of an IAM role with permission to write to your CloudWatch Logs for text logs and your S3 bucket for audio logs. If audio encryption is enabled, this role also provides access permission for the AWS KMS key used for encrypting audio logs. For more information, see <a href="https://docs.aws.amazon.com/lex/latest/dg/conversation-logs-role-and-policy.html">Creating an IAM Role and Policy for Conversation Logs</a>.',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Provides the settings needed for conversation logs.' })
      .exactOptional(),
    tags: z
      .array(TagSchema)
      .min(0)
      .max(200)
      .meta({
        description:
          "A list of tags to add to the bot alias. You can only add tags when you create an alias, you can't use the <code>PutBotAlias</code> operation to update the tags on a bot alias. To update tags, use the <code>TagResource</code> operation.",
      })
      .exactOptional(),
  }),
  response: PutBotAliasResponseSchema,
})

export const deleteBotsBotNameAliasesNameHandler = defineHandler({
  param: z.object({
    name: z
      .string()
      .regex(/^([A-Za-z]_?)+$/)
      .min(1)
      .max(100),
    botName: z
      .string()
      .regex(/^([A-Za-z]_?)+$/)
      .min(2)
      .max(50),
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
})

export const getBotsBotNameAliasesAliasNameChannelsNameHandler = defineHandler({
  param: z.object({
    name: z
      .string()
      .regex(/^([A-Za-z]_?)+$/)
      .min(1)
      .max(100),
    botName: z
      .string()
      .regex(/^([A-Za-z]_?)+$/)
      .min(2)
      .max(50),
    aliasName: z
      .string()
      .regex(/^([A-Za-z]_?)+$/)
      .min(1)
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
  response: GetBotChannelAssociationResponseSchema,
})

export const deleteBotsBotNameAliasesAliasNameChannelsNameHandler = defineHandler({
  param: z.object({
    name: z
      .string()
      .regex(/^([A-Za-z]_?)+$/)
      .min(1)
      .max(100),
    botName: z
      .string()
      .regex(/^([A-Za-z]_?)+$/)
      .min(2)
      .max(50),
    aliasName: z
      .string()
      .regex(/^([A-Za-z]_?)+$/)
      .min(1)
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
})

export const deleteBotsNameVersionsVersionHandler = defineHandler({
  param: z.object({
    name: z
      .string()
      .regex(/^([A-Za-z]_?)+$/)
      .min(2)
      .max(50),
    version: z
      .string()
      .regex(/[0-9]+/)
      .min(1)
      .max(64),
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
})

export const deleteBotsBotNameUtterancesUserIdHandler = defineHandler({
  param: z.object({
    botName: z
      .string()
      .regex(/^([A-Za-z]_?)+$/)
      .min(2)
      .max(50),
    userId: z.string().min(2).max(100),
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
})

export const getBotsNameVersionsVersionoraliasHandler = defineHandler({
  param: z.object({
    name: z
      .string()
      .regex(/^([A-Za-z]_?)+$/)
      .min(2)
      .max(50),
    versionoralias: z.string(),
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
  response: GetBotResponseSchema,
})

export const getBotsBotNameAliasesIndexHandler = defineHandler({
  param: z.object({
    botName: z
      .string()
      .regex(/^([A-Za-z]_?)+$/)
      .min(2)
      .max(50),
  }),
  query: z.object({
    nextToken: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(50),
      )
      .exactOptional(),
    nameContains: z
      .string()
      .regex(/^([A-Za-z]_?)+$/)
      .min(1)
      .max(100)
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
  response: GetBotAliasesResponseSchema,
})

export const getBotsBotNameAliasesAliasNameChannelsIndexHandler = defineHandler({
  param: z.object({
    botName: z
      .string()
      .regex(/^([A-Za-z]_?)+$/)
      .min(2)
      .max(50),
    aliasName: z
      .string()
      .regex(/^(-|^([A-Za-z]_?)+$)$/)
      .min(1)
      .max(100),
  }),
  query: z.object({
    nextToken: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(50),
      )
      .exactOptional(),
    nameContains: z
      .string()
      .regex(/^([A-Za-z]_?)+$/)
      .min(1)
      .max(100)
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
  response: GetBotChannelAssociationsResponseSchema,
})

export const getBotsNameVersionsIndexHandler = defineHandler({
  param: z.object({
    name: z
      .string()
      .regex(/^([A-Za-z]_?)+$/)
      .min(2)
      .max(50),
  }),
  query: z.object({
    nextToken: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(50),
      )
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
  response: GetBotVersionsResponseSchema,
})

export const getBotsIndexHandler = defineHandler({
  query: z.object({
    nextToken: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(50),
      )
      .exactOptional(),
    nameContains: z
      .string()
      .regex(/^([A-Za-z]_?)+$/)
      .min(2)
      .max(50)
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
  response: GetBotsResponseSchema,
})

export const getBotsBotnameUtterancesViewAggregationBotVersionsStatusTypeHandler = defineHandler({
  param: z.object({
    botname: z
      .string()
      .regex(/^([A-Za-z]_?)+$/)
      .min(2)
      .max(50),
  }),
  query: z.object({
    bot_versions: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(VersionSchema).min(1).max(5),
    ),
    status_type: z.enum(['Detected', 'Missed']),
    view: z.literal('aggregation'),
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
  response: GetUtterancesViewResponseSchema,
})

export const putBotsNameVersionsLATESTHandler = defineHandler({
  param: z.object({
    name: z
      .string()
      .regex(/^([A-Za-z]_?)+$/)
      .min(2)
      .max(50),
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
    description: z
      .string()
      .min(0)
      .max(200)
      .meta({ description: 'A description of the bot.' })
      .exactOptional(),
    intents: z
      .array(IntentSchema)
      .meta({
        description:
          'An array of <code>Intent</code> objects. Each intent represents a command that a user can express. For example, a pizza ordering bot might support an OrderPizza intent. For more information, see <a>how-it-works</a>.',
      })
      .exactOptional(),
    enableModelImprovements: z
      .boolean()
      .meta({
        description:
          '<p>Set to <code>true</code> to enable access to natural language understanding improvements. </p> <p>When you set the <code>enableModelImprovements</code> parameter to <code>true</code> you can use the <code>nluIntentConfidenceThreshold</code> parameter to configure confidence scores. For more information, see <a href="https://docs.aws.amazon.com/lex/latest/dg/confidence-scores.html">Confidence Scores</a>.</p> <p>You can only set the <code>enableModelImprovements</code> parameter in certain Regions. If you set the parameter to <code>true</code>, your bot has access to accuracy improvements.</p> <p>The Regions where you can set the <code>enableModelImprovements</code> parameter to <code>true</code> are:</p> <ul> <li> <p>US East (N. Virginia) (us-east-1)</p> </li> <li> <p>US West (Oregon) (us-west-2)</p> </li> <li> <p>Asia Pacific (Sydney) (ap-southeast-2)</p> </li> <li> <p>EU (Ireland) (eu-west-1)</p> </li> </ul> <p>In other Regions, the <code>enableModelImprovements</code> parameter is set to <code>true</code> by default. In these Regions setting the parameter to <code>false</code> throws a <code>ValidationException</code> exception.</p>',
      })
      .exactOptional(),
    nluIntentConfidenceThreshold: z
      .number()
      .min(0)
      .max(1)
      .meta({
        description:
          '<p>Determines the threshold where Amazon Lex will insert the <code>AMAZON.FallbackIntent</code>, <code>AMAZON.KendraSearchIntent</code>, or both when returning alternative intents in a <a href="https://docs.aws.amazon.com/lex/latest/dg/API_runtime_PostContent.html">PostContent</a> or <a href="https://docs.aws.amazon.com/lex/latest/dg/API_runtime_PostText.html">PostText</a> response. <code>AMAZON.FallbackIntent</code> and <code>AMAZON.KendraSearchIntent</code> are only inserted if they are configured for the bot.</p> <p>You must set the <code>enableModelImprovements</code> parameter to <code>true</code> to use confidence scores in the following regions.</p> <ul> <li> <p>US East (N. Virginia) (us-east-1)</p> </li> <li> <p>US West (Oregon) (us-west-2)</p> </li> <li> <p>Asia Pacific (Sydney) (ap-southeast-2)</p> </li> <li> <p>EU (Ireland) (eu-west-1)</p> </li> </ul> <p>In other Regions, the <code>enableModelImprovements</code> parameter is set to <code>true</code> by default.</p> <p>For example, suppose a bot is configured with the confidence threshold of 0.80 and the <code>AMAZON.FallbackIntent</code>. Amazon Lex returns three alternative intents with the following confidence scores: IntentA (0.70), IntentB (0.60), IntentC (0.50). The response from the <code>PostText</code> operation would be:</p> <ul> <li> <p>AMAZON.FallbackIntent</p> </li> <li> <p>IntentA</p> </li> <li> <p>IntentB</p> </li> <li> <p>IntentC</p> </li> </ul>',
      })
      .exactOptional(),
    clarificationPrompt: z
      .object({
        messages: z
          .intersection(
            MessageListSchema,
            z
              .any()
              .meta({
                description:
                  'An array of objects, each of which provides a message string and its type. You can specify the message string in plain text or in Speech Synthesis Markup Language (SSML).',
              }),
          )
          .exactOptional(),
        maxAttempts: z
          .intersection(
            PromptMaxAttemptsSchema,
            z
              .any()
              .meta({ description: 'The number of times to prompt the user for information.' }),
          )
          .exactOptional(),
        responseCard: z
          .intersection(
            ResponseCardSchema,
            z
              .any()
              .meta({
                description:
                  'A response card. Amazon Lex uses this prompt at runtime, in the <code>PostText</code> API response. It substitutes session attributes and slot values for placeholders in the response card. For more information, see <a>ex-resp-card</a>. ',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Obtains information from the user. To define a prompt, provide one or more messages and specify the number of attempts to get information from the user. If you provide more than one message, Amazon Lex chooses one of the messages to use to prompt the user. For more information, see <a>how-it-works</a>.',
      })
      .exactOptional(),
    abortStatement: z
      .object({
        messages: z
          .intersection(
            MessageListSchema,
            z.any().meta({ description: 'A collection of message objects.' }),
          )
          .exactOptional(),
        responseCard: z
          .intersection(
            ResponseCardSchema,
            z
              .any()
              .meta({
                description:
                  ' At runtime, if the client is using the <a href="http://docs.aws.amazon.com/lex/latest/dg/API_runtime_PostText.html">PostText</a> API, Amazon Lex includes the response card in the response. It substitutes all of the session attributes and slot values for placeholders in the response card. ',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'A collection of messages that convey information to the user. At runtime, Amazon Lex selects the message to convey. ',
      })
      .exactOptional(),
    idleSessionTTLInSeconds: z
      .int()
      .min(60)
      .max(86400)
      .meta({
        description:
          "<p>The maximum time in seconds that Amazon Lex retains the data gathered in a conversation.</p> <p>A user interaction session remains active for the amount of time specified. If no conversation occurs during this time, the session expires and Amazon Lex deletes any data provided before the timeout.</p> <p>For example, suppose that a user chooses the OrderPizza intent, but gets sidetracked halfway through placing an order. If the user doesn't complete the order within the specified time, Amazon Lex discards the slot information that it gathered, and the user must start over.</p> <p>If you don't include the <code>idleSessionTTLInSeconds</code> element in a <code>PutBot</code> operation request, Amazon Lex uses the default value. This is also true if the request replaces an existing bot.</p> <p>The default is 300 seconds (5 minutes).</p>",
      })
      .exactOptional(),
    voiceId: z
      .string()
      .meta({
        description:
          'The Amazon Polly voice ID that you want Amazon Lex to use for voice interactions with the user. The locale configured for the voice must match the locale of the bot. For more information, see <a href="https://docs.aws.amazon.com/polly/latest/dg/voicelist.html">Voices in Amazon Polly</a> in the <i>Amazon Polly Developer Guide</i>.',
      })
      .exactOptional(),
    checksum: z
      .string()
      .meta({
        description:
          "<p>Identifies a specific revision of the <code>$LATEST</code> version.</p> <p>When you create a new bot, leave the <code>checksum</code> field blank. If you specify a checksum you get a <code>BadRequestException</code> exception.</p> <p>When you want to update a bot, set the <code>checksum</code> field to the checksum of the most recent revision of the <code>$LATEST</code> version. If you don't specify the <code> checksum</code> field, or if the checksum does not match the <code>$LATEST</code> version, you get a <code>PreconditionFailedException</code> exception.</p>",
      })
      .exactOptional(),
    processBehavior: z
      .enum(['SAVE', 'BUILD'])
      .meta({
        description:
          "<p>If you set the <code>processBehavior</code> element to <code>BUILD</code>, Amazon Lex builds the bot so that it can be run. If you set the element to <code>SAVE</code> Amazon Lex saves the bot, but doesn't build it. </p> <p>If you don't specify this value, the default value is <code>BUILD</code>.</p>",
      })
      .exactOptional(),
    locale: z
      .enum([
        'de-DE',
        'en-AU',
        'en-GB',
        'en-IN',
        'en-US',
        'es-419',
        'es-ES',
        'es-US',
        'fr-FR',
        'fr-CA',
        'it-IT',
        'ja-JP',
        'ko-KR',
      ])
      .meta({
        description:
          '<p> Specifies the target locale for the bot. Any intent used in the bot must be compatible with the locale of the bot. </p> <p>The default is <code>en-US</code>.</p>',
      }),
    childDirected: z
      .boolean()
      .meta({
        description:
          '<p>For each Amazon Lex bot created with the Amazon Lex Model Building Service, you must specify whether your use of Amazon Lex is related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to the Children\'s Online Privacy Protection Act (COPPA) by specifying <code>true</code> or <code>false</code> in the <code>childDirected</code> field. By specifying <code>true</code> in the <code>childDirected</code> field, you confirm that your use of Amazon Lex <b>is</b> related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA. By specifying <code>false</code> in the <code>childDirected</code> field, you confirm that your use of Amazon Lex <b>is not</b> related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA. You may not specify a default value for the <code>childDirected</code> field that does not accurately reflect whether your use of Amazon Lex is related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA.</p> <p>If your use of Amazon Lex relates to a website, program, or other application that is directed in whole or in part, to children under age 13, you must obtain any required verifiable parental consent under COPPA. For information regarding the use of Amazon Lex in connection with websites, programs, or other applications that are directed or targeted, in whole or in part, to children under age 13, see the <a href="https://aws.amazon.com/lex/faqs#data-security">Amazon Lex FAQ.</a> </p>',
      }),
    detectSentiment: z
      .boolean()
      .meta({
        description:
          "When set to <code>true</code> user utterances are sent to Amazon Comprehend for sentiment analysis. If you don't specify <code>detectSentiment</code>, the default is <code>false</code>.",
      })
      .exactOptional(),
    createVersion: z
      .boolean()
      .meta({
        description:
          "When set to <code>true</code> a new numbered version of the bot is created. This is the same as calling the <code>CreateBotVersion</code> operation. If you don't specify <code>createVersion</code>, the default is <code>false</code>.",
      })
      .exactOptional(),
    tags: z
      .array(TagSchema)
      .min(0)
      .max(200)
      .meta({
        description:
          "A list of tags to add to the bot. You can only add tags when you create a bot, you can't use the <code>PutBot</code> operation to update the tags on a bot. To update tags, use the <code>TagResource</code> operation.",
      })
      .exactOptional(),
  }),
  response: PutBotResponseSchema,
})

export const postIntentsNameVersionsHandler = defineHandler({
  param: z.object({
    name: z
      .string()
      .regex(/^([A-Za-z]_?)+$/)
      .min(1)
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
    checksum: z
      .string()
      .meta({
        description:
          "Checksum of the <code>$LATEST</code> version of the intent that should be used to create the new version. If you specify a checksum and the <code>$LATEST</code> version of the intent has a different checksum, Amazon Lex returns a <code>PreconditionFailedException</code> exception and doesn't publish a new version. If you don't specify a checksum, Amazon Lex publishes the <code>$LATEST</code> version.",
      })
      .exactOptional(),
  }),
  response: CreateIntentVersionResponseSchema,
})

export const deleteIntentsNameHandler = defineHandler({
  param: z.object({
    name: z
      .string()
      .regex(/^([A-Za-z]_?)+$/)
      .min(1)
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
})

export const getIntentsNameVersionsVersionHandler = defineHandler({
  param: z.object({
    name: z
      .string()
      .regex(/^([A-Za-z]_?)+$/)
      .min(1)
      .max(100),
    version: z
      .string()
      .regex(/\$LATEST|[0-9]+/)
      .min(1)
      .max(64),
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
  response: GetIntentResponseSchema,
})

export const deleteIntentsNameVersionsVersionHandler = defineHandler({
  param: z.object({
    name: z
      .string()
      .regex(/^([A-Za-z]_?)+$/)
      .min(1)
      .max(100),
    version: z
      .string()
      .regex(/[0-9]+/)
      .min(1)
      .max(64),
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
})

export const getIntentsNameVersionsIndexHandler = defineHandler({
  param: z.object({
    name: z
      .string()
      .regex(/^([A-Za-z]_?)+$/)
      .min(1)
      .max(100),
  }),
  query: z.object({
    nextToken: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(50),
      )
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
  response: GetIntentVersionsResponseSchema,
})

export const getIntentsIndexHandler = defineHandler({
  query: z.object({
    nextToken: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(50),
      )
      .exactOptional(),
    nameContains: z
      .string()
      .regex(/^([A-Za-z]_?)+$/)
      .min(1)
      .max(100)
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
  response: GetIntentsResponseSchema,
})

export const putIntentsNameVersionsLATESTHandler = defineHandler({
  param: z.object({
    name: z
      .string()
      .regex(/^([A-Za-z]_?)+$/)
      .min(1)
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
    description: z
      .string()
      .min(0)
      .max(200)
      .meta({ description: 'A description of the intent.' })
      .exactOptional(),
    slots: z
      .array(SlotSchema)
      .min(0)
      .max(100)
      .meta({
        description:
          'An array of intent slots. At runtime, Amazon Lex elicits required slot values from the user using prompts defined in the slots. For more information, see <a>how-it-works</a>. ',
      })
      .exactOptional(),
    sampleUtterances: z
      .array(UtteranceSchema)
      .min(0)
      .max(1500)
      .meta({
        description:
          '<p>An array of utterances (strings) that a user might say to signal the intent. For example, "I want {PizzaSize} pizza", "Order {Quantity} {PizzaSize} pizzas". </p> <p>In each utterance, a slot name is enclosed in curly braces. </p>',
      })
      .exactOptional(),
    confirmationPrompt: z
      .object({
        messages: z
          .intersection(
            MessageListSchema,
            z
              .any()
              .meta({
                description:
                  'An array of objects, each of which provides a message string and its type. You can specify the message string in plain text or in Speech Synthesis Markup Language (SSML).',
              }),
          )
          .exactOptional(),
        maxAttempts: z
          .intersection(
            PromptMaxAttemptsSchema,
            z
              .any()
              .meta({ description: 'The number of times to prompt the user for information.' }),
          )
          .exactOptional(),
        responseCard: z
          .intersection(
            ResponseCardSchema,
            z
              .any()
              .meta({
                description:
                  'A response card. Amazon Lex uses this prompt at runtime, in the <code>PostText</code> API response. It substitutes session attributes and slot values for placeholders in the response card. For more information, see <a>ex-resp-card</a>. ',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Obtains information from the user. To define a prompt, provide one or more messages and specify the number of attempts to get information from the user. If you provide more than one message, Amazon Lex chooses one of the messages to use to prompt the user. For more information, see <a>how-it-works</a>.',
      })
      .exactOptional(),
    rejectionStatement: z
      .object({
        messages: z
          .intersection(
            MessageListSchema,
            z.any().meta({ description: 'A collection of message objects.' }),
          )
          .exactOptional(),
        responseCard: z
          .intersection(
            ResponseCardSchema,
            z
              .any()
              .meta({
                description:
                  ' At runtime, if the client is using the <a href="http://docs.aws.amazon.com/lex/latest/dg/API_runtime_PostText.html">PostText</a> API, Amazon Lex includes the response card in the response. It substitutes all of the session attributes and slot values for placeholders in the response card. ',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'A collection of messages that convey information to the user. At runtime, Amazon Lex selects the message to convey. ',
      })
      .exactOptional(),
    followUpPrompt: z
      .object({
        prompt: z
          .intersection(
            PromptSchema,
            z.any().meta({ description: 'Prompts for information from the user. ' }),
          )
          .exactOptional(),
        rejectionStatement: z
          .intersection(
            StatementSchema,
            z
              .any()
              .meta({
                description:
                  'If the user answers "no" to the question defined in the <code>prompt</code> field, Amazon Lex responds with this statement to acknowledge that the intent was canceled. ',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'A prompt for additional activity after an intent is fulfilled. For example, after the <code>OrderPizza</code> intent is fulfilled, you might prompt the user to find out whether the user wants to order drinks.',
      })
      .exactOptional(),
    conclusionStatement: z
      .object({
        messages: z
          .intersection(
            MessageListSchema,
            z.any().meta({ description: 'A collection of message objects.' }),
          )
          .exactOptional(),
        responseCard: z
          .intersection(
            ResponseCardSchema,
            z
              .any()
              .meta({
                description:
                  ' At runtime, if the client is using the <a href="http://docs.aws.amazon.com/lex/latest/dg/API_runtime_PostText.html">PostText</a> API, Amazon Lex includes the response card in the response. It substitutes all of the session attributes and slot values for placeholders in the response card. ',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'A collection of messages that convey information to the user. At runtime, Amazon Lex selects the message to convey. ',
      })
      .exactOptional(),
    dialogCodeHook: z
      .object({
        uri: z
          .intersection(
            LambdaARNSchema,
            z.any().meta({ description: 'The Amazon Resource Name (ARN) of the Lambda function.' }),
          )
          .exactOptional(),
        messageVersion: z
          .intersection(
            MessageVersionSchema,
            z
              .any()
              .meta({
                description:
                  'The version of the request-response that you want Amazon Lex to use to invoke your Lambda function. For more information, see <a>using-lambda</a>.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          "Specifies a Lambda function that verifies requests to a bot or fulfills the user's request to a bot..",
      })
      .exactOptional(),
    fulfillmentActivity: z
      .object({
        type: z
          .intersection(
            FulfillmentActivityTypeSchema,
            z
              .any()
              .meta({
                description:
                  ' How the intent should be fulfilled, either by running a Lambda function or by returning the slot data to the client application. ',
              }),
          )
          .exactOptional(),
        codeHook: z
          .intersection(
            CodeHookSchema,
            z
              .any()
              .meta({
                description:
                  ' A description of the Lambda function that is run to fulfill the intent. ',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          '<p> Describes how the intent is fulfilled after the user provides all of the information required for the intent. You can provide a Lambda function to process the intent, or you can return the intent information to the client application. We recommend that you use a Lambda function so that the relevant logic lives in the Cloud and limit the client-side code primarily to presentation. If you need to update the logic, you only update the Lambda function; you don\'t need to upgrade your client application. </p> <p>Consider the following examples:</p> <ul> <li> <p>In a pizza ordering application, after the user provides all of the information for placing an order, you use a Lambda function to place an order with a pizzeria. </p> </li> <li> <p>In a gaming application, when a user says "pick up a rock," this information must go back to the client application so that it can perform the operation and update the graphics. In this case, you want Amazon Lex to return the intent data to the client. </p> </li> </ul>',
      })
      .exactOptional(),
    parentIntentSignature: z
      .string()
      .meta({
        description:
          'A unique identifier for the built-in intent to base this intent on. To find the signature for an intent, see <a href="https://developer.amazon.com/public/solutions/alexa/alexa-skills-kit/docs/built-in-intent-ref/standard-intents">Standard Built-in Intents</a> in the <i>Alexa Skills Kit</i>.',
      })
      .exactOptional(),
    checksum: z
      .string()
      .meta({
        description:
          "<p>Identifies a specific revision of the <code>$LATEST</code> version.</p> <p>When you create a new intent, leave the <code>checksum</code> field blank. If you specify a checksum you get a <code>BadRequestException</code> exception.</p> <p>When you want to update a intent, set the <code>checksum</code> field to the checksum of the most recent revision of the <code>$LATEST</code> version. If you don't specify the <code> checksum</code> field, or if the checksum does not match the <code>$LATEST</code> version, you get a <code>PreconditionFailedException</code> exception.</p>",
      })
      .exactOptional(),
    createVersion: z
      .boolean()
      .meta({
        description:
          'When set to <code>true</code> a new numbered version of the intent is created. This is the same as calling the <code>CreateIntentVersion</code> operation. If you do not specify <code>createVersion</code>, the default is <code>false</code>.',
      })
      .exactOptional(),
    kendraConfiguration: z
      .object({
        kendraIndex: z
          .intersection(
            KendraIndexArnSchema,
            z
              .any()
              .meta({
                description:
                  'The Amazon Resource Name (ARN) of the Amazon Kendra index that you want the AMAZON.KendraSearchIntent intent to search. The index must be in the same account and Region as the Amazon Lex bot. If the Amazon Kendra index does not exist, you get an exception when you call the <code>PutIntent</code> operation.',
              }),
          )
          .exactOptional(),
        queryFilterString: z
          .intersection(
            QueryFilterStringSchema,
            z
              .any()
              .meta({
                description:
                  '<p>A query filter that Amazon Lex sends to Amazon Kendra to filter the response from the query. The filter is in the format defined by Amazon Kendra. For more information, see <a href="http://docs.aws.amazon.com/kendra/latest/dg/filtering.html">Filtering queries</a>.</p> <p>You can override this filter string with a new filter string at runtime.</p>',
              }),
          )
          .exactOptional(),
        role: z
          .intersection(
            RoleArnSchema,
            z
              .any()
              .meta({
                description:
                  'The Amazon Resource Name (ARN) of an IAM role that has permission to search the Amazon Kendra index. The role must be in the same account and Region as the Amazon Lex bot. If the role does not exist, you get an exception when you call the <code>PutIntent</code> operation.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Provides configuration information for the AMAZON.KendraSearchIntent intent. When you use this intent, Amazon Lex searches the specified Amazon Kendra index and returns documents from the index that match the user\'s utterance. For more information, see <a href="http://docs.aws.amazon.com/lex/latest/dg/built-in-intent-kendra-search.html"> AMAZON.KendraSearchIntent</a>.',
      })
      .exactOptional(),
    inputContexts: z
      .array(InputContextSchema)
      .min(0)
      .max(5)
      .meta({
        description:
          'An array of <code>InputContext</code> objects that lists the contexts that must be active for Amazon Lex to choose the intent in a conversation with the user.',
      })
      .exactOptional(),
    outputContexts: z
      .array(OutputContextSchema)
      .min(0)
      .max(10)
      .meta({
        description:
          'An array of <code>OutputContext</code> objects that lists the contexts that the intent activates when the intent is fulfilled.',
      })
      .exactOptional(),
  }),
  response: PutIntentResponseSchema,
})

export const postSlottypesNameVersionsHandler = defineHandler({
  param: z.object({
    name: z
      .string()
      .regex(/^([A-Za-z]_?)+$/)
      .min(1)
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
    checksum: z
      .string()
      .meta({
        description:
          "Checksum for the <code>$LATEST</code> version of the slot type that you want to publish. If you specify a checksum and the <code>$LATEST</code> version of the slot type has a different checksum, Amazon Lex returns a <code>PreconditionFailedException</code> exception and doesn't publish the new version. If you don't specify a checksum, Amazon Lex publishes the <code>$LATEST</code> version.",
      })
      .exactOptional(),
  }),
  response: CreateSlotTypeVersionResponseSchema,
})

export const deleteSlottypesNameHandler = defineHandler({
  param: z.object({
    name: z
      .string()
      .regex(/^([A-Za-z]_?)+$/)
      .min(1)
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
})

export const deleteSlottypesNameVersionVersionHandler = defineHandler({
  param: z.object({
    name: z
      .string()
      .regex(/^([A-Za-z]_?)+$/)
      .min(1)
      .max(100),
    version: z
      .string()
      .regex(/[0-9]+/)
      .min(1)
      .max(64),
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
})

export const getSlottypesNameVersionsVersionHandler = defineHandler({
  param: z.object({
    name: z
      .string()
      .regex(/^([A-Za-z]_?)+$/)
      .min(1)
      .max(100),
    version: z
      .string()
      .regex(/\$LATEST|[0-9]+/)
      .min(1)
      .max(64),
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
  response: GetSlotTypeResponseSchema,
})

export const getSlottypesNameVersionsIndexHandler = defineHandler({
  param: z.object({
    name: z
      .string()
      .regex(/^([A-Za-z]_?)+$/)
      .min(1)
      .max(100),
  }),
  query: z.object({
    nextToken: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(50),
      )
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
  response: GetSlotTypeVersionsResponseSchema,
})

export const getSlottypesIndexHandler = defineHandler({
  query: z.object({
    nextToken: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(50),
      )
      .exactOptional(),
    nameContains: z
      .string()
      .regex(/^([A-Za-z]_?)+$/)
      .min(1)
      .max(100)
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
  response: GetSlotTypesResponseSchema,
})

export const putSlottypesNameVersionsLATESTHandler = defineHandler({
  param: z.object({
    name: z
      .string()
      .regex(/^([A-Za-z]_?)+$/)
      .min(1)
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
    description: z
      .string()
      .min(0)
      .max(200)
      .meta({ description: 'A description of the slot type.' })
      .exactOptional(),
    enumerationValues: z
      .array(EnumerationValueSchema)
      .min(0)
      .max(10000)
      .meta({
        description:
          "<p>A list of <code>EnumerationValue</code> objects that defines the values that the slot type can take. Each value can have a list of <code>synonyms</code>, which are additional values that help train the machine learning model about the values that it resolves for a slot. </p> <p>A regular expression slot type doesn't require enumeration values. All other slot types require a list of enumeration values.</p> <p>When Amazon Lex resolves a slot value, it generates a resolution list that contains up to five possible values for the slot. If you are using a Lambda function, this resolution list is passed to the function. If you are not using a Lambda function you can choose to return the value that the user entered or the first value in the resolution list as the slot value. The <code>valueSelectionStrategy</code> field indicates the option to use. </p>",
      })
      .exactOptional(),
    checksum: z
      .string()
      .meta({
        description:
          "<p>Identifies a specific revision of the <code>$LATEST</code> version.</p> <p>When you create a new slot type, leave the <code>checksum</code> field blank. If you specify a checksum you get a <code>BadRequestException</code> exception.</p> <p>When you want to update a slot type, set the <code>checksum</code> field to the checksum of the most recent revision of the <code>$LATEST</code> version. If you don't specify the <code> checksum</code> field, or if the checksum does not match the <code>$LATEST</code> version, you get a <code>PreconditionFailedException</code> exception.</p>",
      })
      .exactOptional(),
    valueSelectionStrategy: z
      .enum(['ORIGINAL_VALUE', 'TOP_RESOLUTION'])
      .meta({
        description:
          "<p>Determines the slot resolution strategy that Amazon Lex uses to return slot type values. The field can be set to one of the following values:</p> <ul> <li> <p> <code>ORIGINAL_VALUE</code> - Returns the value entered by the user, if the user value is similar to the slot value.</p> </li> <li> <p> <code>TOP_RESOLUTION</code> - If there is a resolution list for the slot, return the first value in the resolution list as the slot type value. If there is no resolution list, null is returned.</p> </li> </ul> <p>If you don't specify the <code>valueSelectionStrategy</code>, the default is <code>ORIGINAL_VALUE</code>.</p>",
      })
      .exactOptional(),
    createVersion: z
      .boolean()
      .meta({
        description:
          'When set to <code>true</code> a new numbered version of the slot type is created. This is the same as calling the <code>CreateSlotTypeVersion</code> operation. If you do not specify <code>createVersion</code>, the default is <code>false</code>.',
      })
      .exactOptional(),
    parentSlotTypeSignature: z
      .string()
      .regex(/^((AMAZON\.)_?|[A-Za-z]_?)+/)
      .min(1)
      .max(100)
      .meta({
        description:
          '<p>The built-in slot type used as the parent of the slot type. When you define a parent slot type, the new slot type has all of the same configuration as the parent.</p> <p>Only <code>AMAZON.AlphaNumeric</code> is supported.</p>',
      })
      .exactOptional(),
    slotTypeConfigurations: z
      .array(SlotTypeConfigurationSchema)
      .min(0)
      .max(10)
      .meta({
        description:
          'Configuration information that extends the parent built-in slot type. The configuration is added to the settings for the parent slot type.',
      })
      .exactOptional(),
  }),
  response: PutSlotTypeResponseSchema,
})

export const getBuiltinsIntentsSignatureHandler = defineHandler({
  param: z.object({ signature: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetBuiltinIntentResponseSchema,
})

export const getBuiltinsIntentsIndexHandler = defineHandler({
  query: z.object({
    locale: z
      .enum([
        'de-DE',
        'en-AU',
        'en-GB',
        'en-IN',
        'en-US',
        'es-419',
        'es-ES',
        'es-US',
        'fr-FR',
        'fr-CA',
        'it-IT',
        'ja-JP',
        'ko-KR',
      ])
      .exactOptional(),
    signatureContains: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(50),
      )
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
  response: GetBuiltinIntentsResponseSchema,
})

export const getBuiltinsSlottypesIndexHandler = defineHandler({
  query: z.object({
    locale: z
      .enum([
        'de-DE',
        'en-AU',
        'en-GB',
        'en-IN',
        'en-US',
        'es-419',
        'es-ES',
        'es-US',
        'fr-FR',
        'fr-CA',
        'it-IT',
        'ja-JP',
        'ko-KR',
      ])
      .exactOptional(),
    signatureContains: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(50),
      )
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
  response: GetBuiltinSlotTypesResponseSchema,
})

export const getExportsNameVersionResourceTypeExportTypeHandler = defineHandler({
  query: z.object({
    name: z
      .string()
      .regex(/[a-zA-Z_]+/)
      .min(1)
      .max(100),
    version: z
      .string()
      .regex(/[0-9]+/)
      .min(1)
      .max(64),
    resourceType: z.enum(['BOT', 'INTENT', 'SLOT_TYPE']),
    exportType: z.enum(['ALEXA_SKILLS_KIT', 'LEX']),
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
  response: GetExportResponseSchema,
})

export const getImportsImportIdHandler = defineHandler({
  param: z.object({ importId: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetImportResponseSchema,
})

export const postImportsIndexHandler = defineHandler({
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
    payload: z
      .string()
      .meta({
        description:
          'A zip archive in binary format. The archive should contain one file, a JSON file containing the resource to import. The resource should match the type specified in the <code>resourceType</code> field.',
      }),
    resourceType: z
      .enum(['BOT', 'INTENT', 'SLOT_TYPE'])
      .meta({
        description:
          '<p>Specifies the type of resource to export. Each resource also exports any resources that it depends on. </p> <ul> <li> <p>A bot exports dependent intents.</p> </li> <li> <p>An intent exports dependent slot types.</p> </li> </ul>',
      }),
    mergeStrategy: z
      .enum(['OVERWRITE_LATEST', 'FAIL_ON_CONFLICT'])
      .meta({
        description:
          '<p>Specifies the action that the <code>StartImport</code> operation should take when there is an existing resource with the same name.</p> <ul> <li> <p>FAIL_ON_CONFLICT - The import operation is stopped on the first conflict between a resource in the import file and an existing resource. The name of the resource causing the conflict is in the <code>failureReason</code> field of the response to the <code>GetImport</code> operation.</p> <p>OVERWRITE_LATEST - The import operation proceeds even if there is a conflict with an existing resource. The $LASTEST version of the existing resource is overwritten with the data from the import file.</p> </li> </ul>',
      }),
    tags: z
      .array(TagSchema)
      .min(0)
      .max(200)
      .meta({
        description:
          "A list of tags to add to the imported bot. You can only add tags when you import a bot, you can't add tags to an intent or slot type.",
      })
      .exactOptional(),
  }),
  response: StartImportResponseSchema,
})

export const getMigrationsMigrationIdHandler = defineHandler({
  param: z.object({
    migrationId: z
      .string()
      .regex(/^[0-9a-zA-Z]+$/)
      .length(10),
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
  response: GetMigrationResponseSchema,
})

export const getMigrationsHandler = defineHandler({
  query: z.object({
    sortByAttribute: z.enum(['V1_BOT_NAME', 'MIGRATION_DATE_TIME']).exactOptional(),
    sortByOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
    v1BotNameContains: z
      .string()
      .regex(/^([A-Za-z]_?)+$/)
      .min(2)
      .max(50)
      .exactOptional(),
    migrationStatusEquals: z.enum(['IN_PROGRESS', 'COMPLETED', 'FAILED']).exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(50),
      )
      .exactOptional(),
    nextToken: z.string().exactOptional(),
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
  response: GetMigrationsResponseSchema,
})

export const postMigrationsHandler = defineHandler({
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
    v1BotName: z
      .string()
      .regex(/^([A-Za-z]_?)+$/)
      .min(2)
      .max(50)
      .meta({
        description: 'The name of the Amazon Lex V1 bot that you are migrating to Amazon Lex V2.',
      }),
    v1BotVersion: z
      .string()
      .regex(/\$LATEST|[0-9]+/)
      .min(1)
      .max(64)
      .meta({
        description:
          'The version of the bot to migrate to Amazon Lex V2. You can migrate the <code>$LATEST</code> version as well as any numbered version.',
      }),
    v2BotName: z
      .string()
      .regex(/^([0-9a-zA-Z][_-]?)+$/)
      .min(1)
      .max(100)
      .meta({
        description:
          "<p>The name of the Amazon Lex V2 bot that you are migrating the Amazon Lex V1 bot to. </p> <ul> <li> <p>If the Amazon Lex V2 bot doesn't exist, you must use the <code>CREATE_NEW</code> migration strategy.</p> </li> <li> <p>If the Amazon Lex V2 bot exists, you must use the <code>UPDATE_EXISTING</code> migration strategy to change the contents of the Amazon Lex V2 bot.</p> </li> </ul>",
      }),
    v2BotRole: z
      .string()
      .regex(/^arn:[\w\-]+:iam::[\d]{12}:role\/.+$/)
      .min(20)
      .max(2048)
      .meta({ description: 'The IAM role that Amazon Lex uses to run the Amazon Lex V2 bot.' }),
    migrationStrategy: z
      .enum(['CREATE_NEW', 'UPDATE_EXISTING'])
      .meta({
        description:
          "<p>The strategy used to conduct the migration.</p> <ul> <li> <p> <code>CREATE_NEW</code> - Creates a new Amazon Lex V2 bot and migrates the Amazon Lex V1 bot to the new bot.</p> </li> <li> <p> <code>UPDATE_EXISTING</code> - Overwrites the existing Amazon Lex V2 bot metadata and the locale being migrated. It doesn't change any other locales in the Amazon Lex V2 bot. If the locale doesn't exist, a new locale is created in the Amazon Lex V2 bot.</p> </li> </ul>",
      }),
  }),
  response: StartMigrationResponseSchema,
})

export const getTagsResourceArnHandler = defineHandler({
  param: z.object({ resourceArn: z.string().min(1).max(1011) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListTagsForResourceResponseSchema,
})

export const postTagsResourceArnHandler = defineHandler({
  param: z.object({ resourceArn: z.string().min(1).max(1011) }),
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
    tags: z
      .array(TagSchema)
      .min(0)
      .max(200)
      .meta({
        description:
          'A list of tag keys to add to the resource. If a tag key already exists, the existing value is replaced with the new value.',
      }),
  }),
  response: TagResourceResponseSchema,
})

export const deleteTagsResourceArnTagKeysHandler = defineHandler({
  param: z.object({ resourceArn: z.string().min(1).max(1011) }),
  query: z.object({
    tagKeys: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(TagKeySchema).min(0).max(200),
    ),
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
  response: UntagResourceResponseSchema,
})
