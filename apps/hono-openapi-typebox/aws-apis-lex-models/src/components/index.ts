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

export const BotNameSchema = Type.String({
  ref: 'BotName',
  pattern: '^([A-Za-z]_?)+$',
  minLength: 2,
  maxLength: 50,
})

export type BotName = Static<typeof BotNameSchema>

export const DescriptionSchema = Type.String({ ref: 'Description', minLength: 0, maxLength: 200 })

export type Description = Static<typeof DescriptionSchema>

export const IntentNameSchema = Type.String({
  ref: 'IntentName',
  pattern: '^([A-Za-z]_?)+$',
  minLength: 1,
  maxLength: 100,
})

export type IntentName = Static<typeof IntentNameSchema>

export const VersionSchema = Type.String({
  ref: 'Version',
  pattern: '\\$LATEST|[0-9]+',
  minLength: 1,
  maxLength: 64,
})

export type Version = Static<typeof VersionSchema>

export const IntentSchema = Type.Object(
  {
    intentName: Type.Intersect([
      IntentNameSchema,
      Type.Any({ description: 'The name of the intent.' }),
    ]),
    intentVersion: Type.Intersect([
      VersionSchema,
      Type.Any({ description: 'The version of the intent.' }),
    ]),
  },
  { ref: 'Intent', description: 'Identifies the specific version of an intent.' },
)

export type Intent = Static<typeof IntentSchema>

export const IntentListSchema = Type.Array(IntentSchema, { ref: 'IntentList' })

export type IntentList = Static<typeof IntentListSchema>

export const ContentTypeSchema = Type.Union(
  [Type.Literal('PlainText'), Type.Literal('SSML'), Type.Literal('CustomPayload')],
  { ref: 'ContentType' },
)

export type ContentType = Static<typeof ContentTypeSchema>

export const ContentStringSchema = Type.String({
  ref: 'ContentString',
  minLength: 1,
  maxLength: 1000,
})

export type ContentString = Static<typeof ContentStringSchema>

export const GroupNumberSchema = Type.Integer({ ref: 'GroupNumber', minimum: 1, maximum: 5 })

export type GroupNumber = Static<typeof GroupNumberSchema>

export const MessageSchema = Type.Object(
  {
    contentType: Type.Intersect([
      ContentTypeSchema,
      Type.Any({ description: 'The content type of the message string.' }),
    ]),
    content: Type.Intersect([
      ContentStringSchema,
      Type.Any({ description: 'The text of the message.' }),
    ]),
    groupNumber: Type.Optional(
      Type.Intersect([
        GroupNumberSchema,
        Type.Any({
          description:
            'Identifies the message group that the message belongs to. When a group is assigned to a message, Amazon Lex returns one message from each group in the response.',
        }),
      ]),
    ),
  },
  {
    ref: 'Message',
    description: 'The message object that provides the message text and its type.',
  },
)

export type Message = Static<typeof MessageSchema>

export const MessageListSchema = Type.Array(MessageSchema, {
  ref: 'MessageList',
  minItems: 1,
  maxItems: 15,
})

export type MessageList = Static<typeof MessageListSchema>

export const PromptMaxAttemptsSchema = Type.Integer({
  ref: 'PromptMaxAttempts',
  minimum: 1,
  maximum: 5,
})

export type PromptMaxAttempts = Static<typeof PromptMaxAttemptsSchema>

export const ResponseCardSchema = Type.String({
  ref: 'ResponseCard',
  minLength: 1,
  maxLength: 50000,
})

export type ResponseCard = Static<typeof ResponseCardSchema>

export const PromptSchema = Type.Object(
  {
    messages: Type.Intersect([
      MessageListSchema,
      Type.Any({
        description:
          'An array of objects, each of which provides a message string and its type. You can specify the message string in plain text or in Speech Synthesis Markup Language (SSML).',
      }),
    ]),
    maxAttempts: Type.Intersect([
      PromptMaxAttemptsSchema,
      Type.Any({ description: 'The number of times to prompt the user for information.' }),
    ]),
    responseCard: Type.Optional(
      Type.Intersect([
        ResponseCardSchema,
        Type.Any({
          description:
            'A response card. Amazon Lex uses this prompt at runtime, in the <code>PostText</code> API response. It substitutes session attributes and slot values for placeholders in the response card. For more information, see <a>ex-resp-card</a>. ',
        }),
      ]),
    ),
  },
  {
    ref: 'Prompt',
    description:
      'Obtains information from the user. To define a prompt, provide one or more messages and specify the number of attempts to get information from the user. If you provide more than one message, Amazon Lex chooses one of the messages to use to prompt the user. For more information, see <a>how-it-works</a>.',
  },
)

export type Prompt = Static<typeof PromptSchema>

export const StatementSchema = Type.Object(
  {
    messages: Type.Intersect([
      MessageListSchema,
      Type.Any({ description: 'A collection of message objects.' }),
    ]),
    responseCard: Type.Optional(
      Type.Intersect([
        ResponseCardSchema,
        Type.Any({
          description:
            ' At runtime, if the client is using the <a href="http://docs.aws.amazon.com/lex/latest/dg/API_runtime_PostText.html">PostText</a> API, Amazon Lex includes the response card in the response. It substitutes all of the session attributes and slot values for placeholders in the response card. ',
        }),
      ]),
    ),
  },
  {
    ref: 'Statement',
    description:
      'A collection of messages that convey information to the user. At runtime, Amazon Lex selects the message to convey. ',
  },
)

export type Statement = Static<typeof StatementSchema>

export const StatusSchema = Type.Union(
  [
    Type.Literal('BUILDING'),
    Type.Literal('READY'),
    Type.Literal('READY_BASIC_TESTING'),
    Type.Literal('FAILED'),
    Type.Literal('NOT_BUILT'),
  ],
  { ref: 'Status' },
)

export type Status = Static<typeof StatusSchema>

export const StringSchema = Type.String({ ref: 'String' })

export type String = Static<typeof StringSchema>

export const TimestampSchema = Type.String({ ref: 'Timestamp', format: 'date-time' })

export type Timestamp = Static<typeof TimestampSchema>

export const SessionTTLSchema = Type.Integer({ ref: 'SessionTTL', minimum: 60, maximum: 86400 })

export type SessionTTL = Static<typeof SessionTTLSchema>

export const LocaleSchema = Type.Union(
  [
    Type.Literal('de-DE'),
    Type.Literal('en-AU'),
    Type.Literal('en-GB'),
    Type.Literal('en-IN'),
    Type.Literal('en-US'),
    Type.Literal('es-419'),
    Type.Literal('es-ES'),
    Type.Literal('es-US'),
    Type.Literal('fr-FR'),
    Type.Literal('fr-CA'),
    Type.Literal('it-IT'),
    Type.Literal('ja-JP'),
    Type.Literal('ko-KR'),
  ],
  { ref: 'Locale' },
)

export type Locale = Static<typeof LocaleSchema>

export const BooleanSchema = Type.Boolean({ ref: 'Boolean' })

export type Boolean = Static<typeof BooleanSchema>

export const CreateBotVersionResponseSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([BotNameSchema, Type.Any({ description: 'The name of the bot.' })]),
    ),
    description: Type.Optional(
      Type.Intersect([DescriptionSchema, Type.Any({ description: 'A description of the bot.' })]),
    ),
    intents: Type.Optional(
      Type.Intersect([
        IntentListSchema,
        Type.Any({
          description:
            'An array of <code>Intent</code> objects. For more information, see <a>PutBot</a>.',
        }),
      ]),
    ),
    clarificationPrompt: Type.Optional(
      Type.Intersect([
        PromptSchema,
        Type.Any({
          description:
            "The message that Amazon Lex uses when it doesn't understand the user's request. For more information, see <a>PutBot</a>. ",
        }),
      ]),
    ),
    abortStatement: Type.Optional(
      Type.Intersect([
        StatementSchema,
        Type.Any({
          description:
            'The message that Amazon Lex uses to cancel a conversation. For more information, see <a>PutBot</a>.',
        }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        StatusSchema,
        Type.Any({
          description:
            " When you send a request to create or update a bot, Amazon Lex sets the <code>status</code> response element to <code>BUILDING</code>. After Amazon Lex builds the bot, it sets <code>status</code> to <code>READY</code>. If Amazon Lex can't build the bot, it sets <code>status</code> to <code>FAILED</code>. Amazon Lex returns the reason for the failure in the <code>failureReason</code> response element. ",
        }),
      ]),
    ),
    failureReason: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'If <code>status</code> is <code>FAILED</code>, Amazon Lex provides the reason that it failed to build the bot.',
        }),
      ]),
    ),
    lastUpdatedDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The date when the <code>$LATEST</code> version of this bot was updated. ',
        }),
      ]),
    ),
    createdDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date when the bot version was created.' }),
      ]),
    ),
    idleSessionTTLInSeconds: Type.Optional(
      Type.Intersect([
        SessionTTLSchema,
        Type.Any({
          description:
            'The maximum time in seconds that Amazon Lex retains the data gathered in a conversation. For more information, see <a>PutBot</a>.',
        }),
      ]),
    ),
    voiceId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Polly voice ID that Amazon Lex uses for voice interactions with the user.',
        }),
      ]),
    ),
    checksum: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Checksum identifying the version of the bot that was created.' }),
      ]),
    ),
    version: Type.Optional(
      Type.Intersect([VersionSchema, Type.Any({ description: 'The version of the bot. ' })]),
    ),
    locale: Type.Optional(
      Type.Intersect([
        LocaleSchema,
        Type.Any({ description: ' Specifies the target locale for the bot. ' }),
      ]),
    ),
    childDirected: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>For each Amazon Lex bot created with the Amazon Lex Model Building Service, you must specify whether your use of Amazon Lex is related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to the Children\'s Online Privacy Protection Act (COPPA) by specifying <code>true</code> or <code>false</code> in the <code>childDirected</code> field. By specifying <code>true</code> in the <code>childDirected</code> field, you confirm that your use of Amazon Lex <b>is</b> related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA. By specifying <code>false</code> in the <code>childDirected</code> field, you confirm that your use of Amazon Lex <b>is not</b> related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA. You may not specify a default value for the <code>childDirected</code> field that does not accurately reflect whether your use of Amazon Lex is related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA.</p> <p>If your use of Amazon Lex relates to a website, program, or other application that is directed in whole or in part, to children under age 13, you must obtain any required verifiable parental consent under COPPA. For information regarding the use of Amazon Lex in connection with websites, programs, or other applications that are directed or targeted, in whole or in part, to children under age 13, see the <a href="https://aws.amazon.com/lex/faqs#data-security">Amazon Lex FAQ.</a> </p>',
        }),
      ]),
    ),
    enableModelImprovements: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Indicates whether the bot uses accuracy improvements. <code>true</code> indicates that the bot is using the improvements, otherwise, <code>false</code>.',
        }),
      ]),
    ),
    detectSentiment: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Indicates whether utterances entered by the user should be sent to Amazon Comprehend for sentiment analysis.',
        }),
      ]),
    ),
  },
  { ref: 'CreateBotVersionResponse' },
)

export type CreateBotVersionResponse = Static<typeof CreateBotVersionResponseSchema>

export const NotFoundExceptionSchema = Type.Any({ ref: 'NotFoundException' })

export type NotFoundException = Static<typeof NotFoundExceptionSchema>

export const ConflictExceptionSchema = Type.Any({ ref: 'ConflictException' })

export type ConflictException = Static<typeof ConflictExceptionSchema>

export const LimitExceededExceptionSchema = Type.Any({ ref: 'LimitExceededException' })

export type LimitExceededException = Static<typeof LimitExceededExceptionSchema>

export const InternalFailureExceptionSchema = Type.Any({ ref: 'InternalFailureException' })

export type InternalFailureException = Static<typeof InternalFailureExceptionSchema>

export const BadRequestExceptionSchema = Type.Any({ ref: 'BadRequestException' })

export type BadRequestException = Static<typeof BadRequestExceptionSchema>

export const PreconditionFailedExceptionSchema = Type.Any({ ref: 'PreconditionFailedException' })

export type PreconditionFailedException = Static<typeof PreconditionFailedExceptionSchema>

export const SlotNameSchema = Type.String({
  ref: 'SlotName',
  pattern: '^([A-Za-z](-|_|.)?)+$',
  minLength: 1,
  maxLength: 100,
})

export type SlotName = Static<typeof SlotNameSchema>

export const SlotConstraintSchema = Type.Union(
  [Type.Literal('Required'), Type.Literal('Optional')],
  { ref: 'SlotConstraint' },
)

export type SlotConstraint = Static<typeof SlotConstraintSchema>

export const CustomOrBuiltinSlotTypeNameSchema = Type.String({
  ref: 'CustomOrBuiltinSlotTypeName',
  pattern: '^((AMAZON\\.)_?|[A-Za-z]_?)+',
  minLength: 1,
  maxLength: 100,
})

export type CustomOrBuiltinSlotTypeName = Static<typeof CustomOrBuiltinSlotTypeNameSchema>

export const PrioritySchema = Type.Integer({ ref: 'Priority', minimum: 0, maximum: 100 })

export type Priority = Static<typeof PrioritySchema>

export const UtteranceSchema = Type.String({ ref: 'Utterance', minLength: 1, maxLength: 200 })

export type Utterance = Static<typeof UtteranceSchema>

export const SlotUtteranceListSchema = Type.Array(UtteranceSchema, {
  ref: 'SlotUtteranceList',
  minItems: 0,
  maxItems: 10,
})

export type SlotUtteranceList = Static<typeof SlotUtteranceListSchema>

export const ObfuscationSettingSchema = Type.Union(
  [Type.Literal('NONE'), Type.Literal('DEFAULT_OBFUSCATION')],
  { ref: 'ObfuscationSetting' },
)

export type ObfuscationSetting = Static<typeof ObfuscationSettingSchema>

export const SlotDefaultValueStringSchema = Type.String({
  ref: 'SlotDefaultValueString',
  minLength: 1,
  maxLength: 202,
})

export type SlotDefaultValueString = Static<typeof SlotDefaultValueStringSchema>

export const SlotDefaultValueSchema = Type.Object(
  {
    defaultValue: Type.Intersect([
      SlotDefaultValueStringSchema,
      Type.Any({
        description:
          '<p>The default value for the slot. You can specify one of the following:</p> <ul> <li> <p> <code>#context-name.slot-name</code> - The slot value "slot-name" in the context "context-name."</p> </li> <li> <p> <code>{attribute}</code> - The slot value of the session attribute "attribute."</p> </li> <li> <p> <code>\'value\'</code> - The discrete value "value."</p> </li> </ul>',
      }),
    ]),
  },
  { ref: 'SlotDefaultValue', description: 'A default value for a slot.' },
)

export type SlotDefaultValue = Static<typeof SlotDefaultValueSchema>

export const SlotDefaultValueListSchema = Type.Array(SlotDefaultValueSchema, {
  ref: 'SlotDefaultValueList',
  minItems: 0,
  maxItems: 10,
})

export type SlotDefaultValueList = Static<typeof SlotDefaultValueListSchema>

export const SlotDefaultValueSpecSchema = Type.Object(
  {
    defaultValueList: Type.Intersect([
      SlotDefaultValueListSchema,
      Type.Any({
        description:
          '<p>The default values for a slot. You can specify more than one default. For example, you can specify a default value to use from a matching context variable, a session attribute, or a fixed value.</p> <p>The default value chosen is selected based on the order that you specify them in the list. For example, if you specify a context variable and a fixed value in that order, Amazon Lex uses the context variable if it is available, else it uses the fixed value.</p>',
      }),
    ]),
  },
  {
    ref: 'SlotDefaultValueSpec',
    description:
      "Contains the default values for a slot. Default values are used when Amazon Lex hasn't determined a value for a slot.",
  },
)

export type SlotDefaultValueSpec = Static<typeof SlotDefaultValueSpecSchema>

export const SlotSchema = Type.Object(
  {
    name: Type.Intersect([SlotNameSchema, Type.Any({ description: 'The name of the slot.' })]),
    description: Type.Optional(
      Type.Intersect([DescriptionSchema, Type.Any({ description: 'A description of the slot.' })]),
    ),
    slotConstraint: Type.Intersect([
      SlotConstraintSchema,
      Type.Any({ description: 'Specifies whether the slot is required or optional. ' }),
    ]),
    slotType: Type.Optional(
      Type.Intersect([
        CustomOrBuiltinSlotTypeNameSchema,
        Type.Any({
          description:
            'The type of the slot, either a custom slot type that you defined or one of the built-in slot types.',
        }),
      ]),
    ),
    slotTypeVersion: Type.Optional(
      Type.Intersect([VersionSchema, Type.Any({ description: 'The version of the slot type.' })]),
    ),
    valueElicitationPrompt: Type.Optional(
      Type.Intersect([
        PromptSchema,
        Type.Any({
          description: 'The prompt that Amazon Lex uses to elicit the slot value from the user.',
        }),
      ]),
    ),
    priority: Type.Optional(
      Type.Intersect([
        PrioritySchema,
        Type.Any({
          description:
            '<p> Directs Amazon Lex the order in which to elicit this slot value from the user. For example, if the intent has two slots with priorities 1 and 2, AWS Amazon Lex first elicits a value for the slot with priority 1.</p> <p>If multiple slots share the same priority, the order in which Amazon Lex elicits values is arbitrary.</p>',
        }),
      ]),
    ),
    sampleUtterances: Type.Optional(
      Type.Intersect([
        SlotUtteranceListSchema,
        Type.Any({
          description:
            ' If you know a specific pattern with which users might respond to an Amazon Lex request for a slot value, you can provide those utterances to improve accuracy. This is optional. In most cases, Amazon Lex is capable of understanding user utterances. ',
        }),
      ]),
    ),
    responseCard: Type.Optional(
      Type.Intersect([
        ResponseCardSchema,
        Type.Any({
          description:
            ' A set of possible responses for the slot type used by text-based clients. A user chooses an option from the response card, instead of using text to reply. ',
        }),
      ]),
    ),
    obfuscationSetting: Type.Optional(
      Type.Intersect([
        ObfuscationSettingSchema,
        Type.Any({
          description:
            'Determines whether a slot is obfuscated in conversation logs and stored utterances. When you obfuscate a slot, the value is replaced by the slot name in curly braces ({}). For example, if the slot name is "full_name", obfuscated values are replaced with "{full_name}". For more information, see <a href="https://docs.aws.amazon.com/lex/latest/dg/how-obfuscate.html"> Slot Obfuscation </a>. ',
        }),
      ]),
    ),
    defaultValueSpec: Type.Optional(
      Type.Intersect([
        SlotDefaultValueSpecSchema,
        Type.Any({
          description:
            "A list of default values for the slot. Default values are used when Amazon Lex hasn't determined a value for a slot. You can specify default values from context variables, session attributes, and defined values.",
        }),
      ]),
    ),
  },
  { ref: 'Slot', description: 'Identifies the version of a specific slot.' },
)

export type Slot = Static<typeof SlotSchema>

export const SlotListSchema = Type.Array(SlotSchema, {
  ref: 'SlotList',
  minItems: 0,
  maxItems: 100,
})

export type SlotList = Static<typeof SlotListSchema>

export const IntentUtteranceListSchema = Type.Array(UtteranceSchema, {
  ref: 'IntentUtteranceList',
  minItems: 0,
  maxItems: 1500,
})

export type IntentUtteranceList = Static<typeof IntentUtteranceListSchema>

export const FollowUpPromptSchema = Type.Object(
  {
    prompt: Type.Intersect([
      PromptSchema,
      Type.Any({ description: 'Prompts for information from the user. ' }),
    ]),
    rejectionStatement: Type.Intersect([
      StatementSchema,
      Type.Any({
        description:
          'If the user answers "no" to the question defined in the <code>prompt</code> field, Amazon Lex responds with this statement to acknowledge that the intent was canceled. ',
      }),
    ]),
  },
  {
    ref: 'FollowUpPrompt',
    description:
      'A prompt for additional activity after an intent is fulfilled. For example, after the <code>OrderPizza</code> intent is fulfilled, you might prompt the user to find out whether the user wants to order drinks.',
  },
)

export type FollowUpPrompt = Static<typeof FollowUpPromptSchema>

export const LambdaARNSchema = Type.String({
  ref: 'LambdaARN',
  pattern:
    'arn:aws[a-zA-Z-]*:lambda:[a-z]+-[a-z]+(-[a-z]+)*-[0-9]:[0-9]{12}:function:[a-zA-Z0-9-_]+(\\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})?(:[a-zA-Z0-9-_]+)?',
  minLength: 20,
  maxLength: 2048,
})

export type LambdaARN = Static<typeof LambdaARNSchema>

export const MessageVersionSchema = Type.String({
  ref: 'MessageVersion',
  minLength: 1,
  maxLength: 5,
})

export type MessageVersion = Static<typeof MessageVersionSchema>

export const CodeHookSchema = Type.Object(
  {
    uri: Type.Intersect([
      LambdaARNSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the Lambda function.' }),
    ]),
    messageVersion: Type.Intersect([
      MessageVersionSchema,
      Type.Any({
        description:
          'The version of the request-response that you want Amazon Lex to use to invoke your Lambda function. For more information, see <a>using-lambda</a>.',
      }),
    ]),
  },
  {
    ref: 'CodeHook',
    description:
      "Specifies a Lambda function that verifies requests to a bot or fulfills the user's request to a bot..",
  },
)

export type CodeHook = Static<typeof CodeHookSchema>

export const FulfillmentActivityTypeSchema = Type.Union(
  [Type.Literal('ReturnIntent'), Type.Literal('CodeHook')],
  { ref: 'FulfillmentActivityType' },
)

export type FulfillmentActivityType = Static<typeof FulfillmentActivityTypeSchema>

export const FulfillmentActivitySchema = Type.Object(
  {
    type: Type.Intersect([
      FulfillmentActivityTypeSchema,
      Type.Any({
        description:
          ' How the intent should be fulfilled, either by running a Lambda function or by returning the slot data to the client application. ',
      }),
    ]),
    codeHook: Type.Optional(
      Type.Intersect([
        CodeHookSchema,
        Type.Any({
          description: ' A description of the Lambda function that is run to fulfill the intent. ',
        }),
      ]),
    ),
  },
  {
    ref: 'FulfillmentActivity',
    description:
      '<p> Describes how the intent is fulfilled after the user provides all of the information required for the intent. You can provide a Lambda function to process the intent, or you can return the intent information to the client application. We recommend that you use a Lambda function so that the relevant logic lives in the Cloud and limit the client-side code primarily to presentation. If you need to update the logic, you only update the Lambda function; you don\'t need to upgrade your client application. </p> <p>Consider the following examples:</p> <ul> <li> <p>In a pizza ordering application, after the user provides all of the information for placing an order, you use a Lambda function to place an order with a pizzeria. </p> </li> <li> <p>In a gaming application, when a user says "pick up a rock," this information must go back to the client application so that it can perform the operation and update the graphics. In this case, you want Amazon Lex to return the intent data to the client. </p> </li> </ul>',
  },
)

export type FulfillmentActivity = Static<typeof FulfillmentActivitySchema>

export const BuiltinIntentSignatureSchema = Type.String({ ref: 'BuiltinIntentSignature' })

export type BuiltinIntentSignature = Static<typeof BuiltinIntentSignatureSchema>

export const KendraIndexArnSchema = Type.String({
  ref: 'KendraIndexArn',
  pattern: 'arn:aws:kendra:[a-z]+-[a-z]+-[0-9]:[0-9]{12}:index\\/[a-zA-Z0-9][a-zA-Z0-9_-]*',
  minLength: 20,
  maxLength: 2048,
})

export type KendraIndexArn = Static<typeof KendraIndexArnSchema>

export const QueryFilterStringSchema = Type.String({ ref: 'QueryFilterString', minLength: 0 })

export type QueryFilterString = Static<typeof QueryFilterStringSchema>

export const RoleArnSchema = Type.String({
  ref: 'roleArn',
  pattern: 'arn:aws:iam::[0-9]{12}:role/.*',
  minLength: 20,
  maxLength: 2048,
})

export type RoleArn = Static<typeof RoleArnSchema>

export const KendraConfigurationSchema = Type.Object(
  {
    kendraIndex: Type.Intersect([
      KendraIndexArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the Amazon Kendra index that you want the AMAZON.KendraSearchIntent intent to search. The index must be in the same account and Region as the Amazon Lex bot. If the Amazon Kendra index does not exist, you get an exception when you call the <code>PutIntent</code> operation.',
      }),
    ]),
    queryFilterString: Type.Optional(
      Type.Intersect([
        QueryFilterStringSchema,
        Type.Any({
          description:
            '<p>A query filter that Amazon Lex sends to Amazon Kendra to filter the response from the query. The filter is in the format defined by Amazon Kendra. For more information, see <a href="http://docs.aws.amazon.com/kendra/latest/dg/filtering.html">Filtering queries</a>.</p> <p>You can override this filter string with a new filter string at runtime.</p>',
        }),
      ]),
    ),
    role: Type.Intersect([
      RoleArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of an IAM role that has permission to search the Amazon Kendra index. The role must be in the same account and Region as the Amazon Lex bot. If the role does not exist, you get an exception when you call the <code>PutIntent</code> operation.',
      }),
    ]),
  },
  {
    ref: 'KendraConfiguration',
    description:
      'Provides configuration information for the AMAZON.KendraSearchIntent intent. When you use this intent, Amazon Lex searches the specified Amazon Kendra index and returns documents from the index that match the user\'s utterance. For more information, see <a href="http://docs.aws.amazon.com/lex/latest/dg/built-in-intent-kendra-search.html"> AMAZON.KendraSearchIntent</a>.',
  },
)

export type KendraConfiguration = Static<typeof KendraConfigurationSchema>

export const InputContextNameSchema = Type.String({
  ref: 'InputContextName',
  pattern: '^([A-Za-z]_?)+$',
  minLength: 1,
  maxLength: 100,
})

export type InputContextName = Static<typeof InputContextNameSchema>

export const InputContextSchema = Type.Object(
  {
    name: Type.Intersect([
      InputContextNameSchema,
      Type.Any({ description: 'The name of the context.' }),
    ]),
  },
  {
    ref: 'InputContext',
    description:
      'The name of a context that must be active for an intent to be selected by Amazon Lex.',
  },
)

export type InputContext = Static<typeof InputContextSchema>

export const InputContextListSchema = Type.Array(InputContextSchema, {
  ref: 'InputContextList',
  minItems: 0,
  maxItems: 5,
})

export type InputContextList = Static<typeof InputContextListSchema>

export const OutputContextNameSchema = Type.String({
  ref: 'OutputContextName',
  pattern: '^([A-Za-z]_?)+$',
  minLength: 1,
  maxLength: 100,
})

export type OutputContextName = Static<typeof OutputContextNameSchema>

export const ContextTimeToLiveInSecondsSchema = Type.Integer({
  ref: 'ContextTimeToLiveInSeconds',
  minimum: 5,
  maximum: 86400,
})

export type ContextTimeToLiveInSeconds = Static<typeof ContextTimeToLiveInSecondsSchema>

export const ContextTurnsToLiveSchema = Type.Integer({
  ref: 'ContextTurnsToLive',
  minimum: 1,
  maximum: 20,
})

export type ContextTurnsToLive = Static<typeof ContextTurnsToLiveSchema>

export const OutputContextSchema = Type.Object(
  {
    name: Type.Intersect([
      OutputContextNameSchema,
      Type.Any({ description: 'The name of the context.' }),
    ]),
    timeToLiveInSeconds: Type.Intersect([
      ContextTimeToLiveInSecondsSchema,
      Type.Any({
        description:
          'The number of seconds that the context should be active after it is first sent in a <code>PostContent</code> or <code>PostText</code> response. You can set the value between 5 and 86,400 seconds (24 hours).',
      }),
    ]),
    turnsToLive: Type.Intersect([
      ContextTurnsToLiveSchema,
      Type.Any({
        description:
          'The number of conversation turns that the context should be active. A conversation turn is one <code>PostContent</code> or <code>PostText</code> request and the corresponding response from Amazon Lex.',
      }),
    ]),
  },
  {
    ref: 'OutputContext',
    description: 'The specification of an output context that is set when an intent is fulfilled.',
  },
)

export type OutputContext = Static<typeof OutputContextSchema>

export const OutputContextListSchema = Type.Array(OutputContextSchema, {
  ref: 'OutputContextList',
  minItems: 0,
  maxItems: 10,
})

export type OutputContextList = Static<typeof OutputContextListSchema>

export const CreateIntentVersionResponseSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([IntentNameSchema, Type.Any({ description: 'The name of the intent.' })]),
    ),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A description of the intent.' }),
      ]),
    ),
    slots: Type.Optional(
      Type.Intersect([
        SlotListSchema,
        Type.Any({
          description:
            'An array of slot types that defines the information required to fulfill the intent.',
        }),
      ]),
    ),
    sampleUtterances: Type.Optional(
      Type.Intersect([
        IntentUtteranceListSchema,
        Type.Any({ description: 'An array of sample utterances configured for the intent. ' }),
      ]),
    ),
    confirmationPrompt: Type.Optional(
      Type.Intersect([
        PromptSchema,
        Type.Any({
          description:
            "If defined, the prompt that Amazon Lex uses to confirm the user's intent before fulfilling it. ",
        }),
      ]),
    ),
    rejectionStatement: Type.Optional(
      Type.Intersect([
        StatementSchema,
        Type.Any({
          description:
            'If the user answers "no" to the question defined in <code>confirmationPrompt</code>, Amazon Lex responds with this statement to acknowledge that the intent was canceled. ',
        }),
      ]),
    ),
    followUpPrompt: Type.Optional(
      Type.Intersect([
        FollowUpPromptSchema,
        Type.Any({
          description:
            'If defined, Amazon Lex uses this prompt to solicit additional user activity after the intent is fulfilled. ',
        }),
      ]),
    ),
    conclusionStatement: Type.Optional(
      Type.Intersect([
        StatementSchema,
        Type.Any({
          description:
            'After the Lambda function specified in the <code>fulfillmentActivity</code> field fulfills the intent, Amazon Lex conveys this statement to the user. ',
        }),
      ]),
    ),
    dialogCodeHook: Type.Optional(
      Type.Intersect([
        CodeHookSchema,
        Type.Any({
          description: 'If defined, Amazon Lex invokes this Lambda function for each user input.',
        }),
      ]),
    ),
    fulfillmentActivity: Type.Optional(
      Type.Intersect([
        FulfillmentActivitySchema,
        Type.Any({ description: ' Describes how the intent is fulfilled. ' }),
      ]),
    ),
    parentIntentSignature: Type.Optional(
      Type.Intersect([
        BuiltinIntentSignatureSchema,
        Type.Any({ description: 'A unique identifier for a built-in intent.' }),
      ]),
    ),
    lastUpdatedDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date that the intent was updated. ' }),
      ]),
    ),
    createdDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date that the intent was created.' }),
      ]),
    ),
    version: Type.Optional(
      Type.Intersect([
        VersionSchema,
        Type.Any({ description: 'The version number assigned to the new version of the intent.' }),
      ]),
    ),
    checksum: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Checksum of the intent version created.' }),
      ]),
    ),
    kendraConfiguration: Type.Optional(
      Type.Intersect([
        KendraConfigurationSchema,
        Type.Any({
          description:
            'Configuration information, if any, for connecting an Amazon Kendra index with the <code>AMAZON.KendraSearchIntent</code> intent.',
        }),
      ]),
    ),
    inputContexts: Type.Optional(
      Type.Intersect([
        InputContextListSchema,
        Type.Any({
          description:
            'An array of <code>InputContext</code> objects that lists the contexts that must be active for Amazon Lex to choose the intent in a conversation with the user.',
        }),
      ]),
    ),
    outputContexts: Type.Optional(
      Type.Intersect([
        OutputContextListSchema,
        Type.Any({
          description:
            'An array of <code>OutputContext</code> objects that lists the contexts that the intent activates when the intent is fulfilled.',
        }),
      ]),
    ),
  },
  { ref: 'CreateIntentVersionResponse' },
)

export type CreateIntentVersionResponse = Static<typeof CreateIntentVersionResponseSchema>

export const SlotTypeNameSchema = Type.String({
  ref: 'SlotTypeName',
  pattern: '^([A-Za-z]_?)+$',
  minLength: 1,
  maxLength: 100,
})

export type SlotTypeName = Static<typeof SlotTypeNameSchema>

export const ValueSchema = Type.String({ ref: 'Value', minLength: 1, maxLength: 140 })

export type Value = Static<typeof ValueSchema>

export const SynonymListSchema = Type.Array(ValueSchema, { ref: 'SynonymList' })

export type SynonymList = Static<typeof SynonymListSchema>

export const EnumerationValueSchema = Type.Object(
  {
    value: Type.Intersect([ValueSchema, Type.Any({ description: 'The value of the slot type.' })]),
    synonyms: Type.Optional(
      Type.Intersect([
        SynonymListSchema,
        Type.Any({ description: 'Additional values related to the slot type value.' }),
      ]),
    ),
  },
  {
    ref: 'EnumerationValue',
    description:
      '<p>Each slot type can have a set of values. Each enumeration value represents a value the slot type can take. </p> <p>For example, a pizza ordering bot could have a slot type that specifies the type of crust that the pizza should have. The slot type could include the values </p> <ul> <li> <p>thick</p> </li> <li> <p>thin</p> </li> <li> <p>stuffed</p> </li> </ul>',
  },
)

export type EnumerationValue = Static<typeof EnumerationValueSchema>

export const EnumerationValuesSchema = Type.Array(EnumerationValueSchema, {
  ref: 'EnumerationValues',
  minItems: 0,
  maxItems: 10000,
})

export type EnumerationValues = Static<typeof EnumerationValuesSchema>

export const SlotValueSelectionStrategySchema = Type.Union(
  [Type.Literal('ORIGINAL_VALUE'), Type.Literal('TOP_RESOLUTION')],
  { ref: 'SlotValueSelectionStrategy' },
)

export type SlotValueSelectionStrategy = Static<typeof SlotValueSelectionStrategySchema>

export const RegexPatternSchema = Type.String({ ref: 'RegexPattern', minLength: 1, maxLength: 100 })

export type RegexPattern = Static<typeof RegexPatternSchema>

export const SlotTypeRegexConfigurationSchema = Type.Object(
  {
    pattern: Type.Intersect([
      RegexPatternSchema,
      Type.Any({
        description:
          '<p>A regular expression used to validate the value of a slot. </p> <p>Use a standard regular expression. Amazon Lex supports the following characters in the regular expression:</p> <ul> <li> <p>A-Z, a-z</p> </li> <li> <p>0-9</p> </li> <li> <p>Unicode characters ("\\ u&lt;Unicode&gt;")</p> </li> </ul> <p>Represent Unicode characters with four digits, for example "\\u0041" or "\\u005A".</p> <p>The following regular expression operators are not supported:</p> <ul> <li> <p>Infinite repeaters: *, +, or {x,} with no upper bound.</p> </li> <li> <p>Wild card (.)</p> </li> </ul>',
      }),
    ]),
  },
  {
    ref: 'SlotTypeRegexConfiguration',
    description: 'Provides a regular expression used to validate the value of a slot.',
  },
)

export type SlotTypeRegexConfiguration = Static<typeof SlotTypeRegexConfigurationSchema>

export const SlotTypeConfigurationSchema = Type.Object(
  {
    regexConfiguration: Type.Optional(
      Type.Intersect([
        SlotTypeRegexConfigurationSchema,
        Type.Any({ description: 'A regular expression used to validate the value of a slot.' }),
      ]),
    ),
  },
  {
    ref: 'SlotTypeConfiguration',
    description: 'Provides configuration information for a slot type.',
  },
)

export type SlotTypeConfiguration = Static<typeof SlotTypeConfigurationSchema>

export const SlotTypeConfigurationsSchema = Type.Array(SlotTypeConfigurationSchema, {
  ref: 'SlotTypeConfigurations',
  minItems: 0,
  maxItems: 10,
})

export type SlotTypeConfigurations = Static<typeof SlotTypeConfigurationsSchema>

export const CreateSlotTypeVersionResponseSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([SlotTypeNameSchema, Type.Any({ description: 'The name of the slot type.' })]),
    ),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A description of the slot type.' }),
      ]),
    ),
    enumerationValues: Type.Optional(
      Type.Intersect([
        EnumerationValuesSchema,
        Type.Any({
          description:
            'A list of <code>EnumerationValue</code> objects that defines the values that the slot type can take.',
        }),
      ]),
    ),
    lastUpdatedDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date that the slot type was updated. When you create a resource, the creation date and last update date are the same.',
        }),
      ]),
    ),
    createdDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date that the slot type was created.' }),
      ]),
    ),
    version: Type.Optional(
      Type.Intersect([
        VersionSchema,
        Type.Any({ description: 'The version assigned to the new slot type version. ' }),
      ]),
    ),
    checksum: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Checksum of the <code>$LATEST</code> version of the slot type.' }),
      ]),
    ),
    valueSelectionStrategy: Type.Optional(
      Type.Intersect([
        SlotValueSelectionStrategySchema,
        Type.Any({
          description:
            'The strategy that Amazon Lex uses to determine the value of the slot. For more information, see <a>PutSlotType</a>.',
        }),
      ]),
    ),
    parentSlotTypeSignature: Type.Optional(
      Type.Intersect([
        CustomOrBuiltinSlotTypeNameSchema,
        Type.Any({ description: 'The built-in slot type used a the parent of the slot type.' }),
      ]),
    ),
    slotTypeConfigurations: Type.Optional(
      Type.Intersect([
        SlotTypeConfigurationsSchema,
        Type.Any({
          description: 'Configuration information that extends the parent built-in slot type.',
        }),
      ]),
    ),
  },
  { ref: 'CreateSlotTypeVersionResponse' },
)

export type CreateSlotTypeVersionResponse = Static<typeof CreateSlotTypeVersionResponseSchema>

export const ResourceInUseExceptionSchema = Type.Any({ ref: 'ResourceInUseException' })

export type ResourceInUseException = Static<typeof ResourceInUseExceptionSchema>

export const ConfidenceThresholdSchema = Type.Number({
  ref: 'ConfidenceThreshold',
  minimum: 0,
  maximum: 1,
})

export type ConfidenceThreshold = Static<typeof ConfidenceThresholdSchema>

export const GetBotResponseSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([BotNameSchema, Type.Any({ description: 'The name of the bot.' })]),
    ),
    description: Type.Optional(
      Type.Intersect([DescriptionSchema, Type.Any({ description: 'A description of the bot.' })]),
    ),
    intents: Type.Optional(
      Type.Intersect([
        IntentListSchema,
        Type.Any({
          description:
            'An array of <code>intent</code> objects. For more information, see <a>PutBot</a>.',
        }),
      ]),
    ),
    enableModelImprovements: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Indicates whether the bot uses accuracy improvements. <code>true</code> indicates that the bot is using the improvements, otherwise, <code>false</code>.',
        }),
      ]),
    ),
    nluIntentConfidenceThreshold: Type.Optional(
      Type.Intersect([
        ConfidenceThresholdSchema,
        Type.Any({
          description:
            'The score that determines where Amazon Lex inserts the <code>AMAZON.FallbackIntent</code>, <code>AMAZON.KendraSearchIntent</code>, or both when returning alternative intents in a <a href="https://docs.aws.amazon.com/lex/latest/dg/API_runtime_PostContent.html">PostContent</a> or <a href="https://docs.aws.amazon.com/lex/latest/dg/API_runtime_PostText.html">PostText</a> response. <code>AMAZON.FallbackIntent</code> is inserted if the confidence score for all intents is below this value. <code>AMAZON.KendraSearchIntent</code> is only inserted if it is configured for the bot.',
        }),
      ]),
    ),
    clarificationPrompt: Type.Optional(
      Type.Intersect([
        PromptSchema,
        Type.Any({
          description:
            "The message Amazon Lex uses when it doesn't understand the user's request. For more information, see <a>PutBot</a>. ",
        }),
      ]),
    ),
    abortStatement: Type.Optional(
      Type.Intersect([
        StatementSchema,
        Type.Any({
          description:
            'The message that Amazon Lex returns when the user elects to end the conversation without completing it. For more information, see <a>PutBot</a>.',
        }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        StatusSchema,
        Type.Any({
          description:
            "<p>The status of the bot. </p> <p>When the status is <code>BUILDING</code> Amazon Lex is building the bot for testing and use.</p> <p>If the status of the bot is <code>READY_BASIC_TESTING</code>, you can test the bot using the exact utterances specified in the bot's intents. When the bot is ready for full testing or to run, the status is <code>READY</code>.</p> <p>If there was a problem with building the bot, the status is <code>FAILED</code> and the <code>failureReason</code> field explains why the bot did not build.</p> <p>If the bot was saved but not built, the status is <code>NOT_BUILT</code>.</p>",
        }),
      ]),
    ),
    failureReason: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'If <code>status</code> is <code>FAILED</code>, Amazon Lex explains why it failed to build the bot.',
        }),
      ]),
    ),
    lastUpdatedDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date that the bot was updated. When you create a resource, the creation date and last updated date are the same. ',
        }),
      ]),
    ),
    createdDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date that the bot was created.' }),
      ]),
    ),
    idleSessionTTLInSeconds: Type.Optional(
      Type.Intersect([
        SessionTTLSchema,
        Type.Any({
          description:
            'The maximum time in seconds that Amazon Lex retains the data gathered in a conversation. For more information, see <a>PutBot</a>.',
        }),
      ]),
    ),
    voiceId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Polly voice ID that Amazon Lex uses for voice interaction with the user. For more information, see <a>PutBot</a>.',
        }),
      ]),
    ),
    checksum: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "Checksum of the bot used to identify a specific revision of the bot's <code>$LATEST</code> version.",
        }),
      ]),
    ),
    version: Type.Optional(
      Type.Intersect([
        VersionSchema,
        Type.Any({
          description:
            'The version of the bot. For a new bot, the version is always <code>$LATEST</code>.',
        }),
      ]),
    ),
    locale: Type.Optional(
      Type.Intersect([LocaleSchema, Type.Any({ description: ' The target locale for the bot. ' })]),
    ),
    childDirected: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>For each Amazon Lex bot created with the Amazon Lex Model Building Service, you must specify whether your use of Amazon Lex is related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to the Children\'s Online Privacy Protection Act (COPPA) by specifying <code>true</code> or <code>false</code> in the <code>childDirected</code> field. By specifying <code>true</code> in the <code>childDirected</code> field, you confirm that your use of Amazon Lex <b>is</b> related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA. By specifying <code>false</code> in the <code>childDirected</code> field, you confirm that your use of Amazon Lex <b>is not</b> related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA. You may not specify a default value for the <code>childDirected</code> field that does not accurately reflect whether your use of Amazon Lex is related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA.</p> <p>If your use of Amazon Lex relates to a website, program, or other application that is directed in whole or in part, to children under age 13, you must obtain any required verifiable parental consent under COPPA. For information regarding the use of Amazon Lex in connection with websites, programs, or other applications that are directed or targeted, in whole or in part, to children under age 13, see the <a href="https://aws.amazon.com/lex/faqs#data-security">Amazon Lex FAQ.</a> </p>',
        }),
      ]),
    ),
    detectSentiment: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Indicates whether user utterances should be sent to Amazon Comprehend for sentiment analysis.',
        }),
      ]),
    ),
  },
  {
    ref: 'GetBotResponse',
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
  },
)

export type GetBotResponse = Static<typeof GetBotResponseSchema>

export const AliasNameSchema = Type.String({
  ref: 'AliasName',
  pattern: '^([A-Za-z]_?)+$',
  minLength: 1,
  maxLength: 100,
})

export type AliasName = Static<typeof AliasNameSchema>

export const LogTypeSchema = Type.Union([Type.Literal('AUDIO'), Type.Literal('TEXT')], {
  ref: 'LogType',
})

export type LogType = Static<typeof LogTypeSchema>

export const DestinationSchema = Type.Union([Type.Literal('CLOUDWATCH_LOGS'), Type.Literal('S3')], {
  ref: 'Destination',
})

export type Destination = Static<typeof DestinationSchema>

export const KmsKeyArnSchema = Type.String({
  ref: 'KmsKeyArn',
  pattern:
    '^arn:[\\w\\-]+:kms:[\\w\\-]+:[\\d]{12}:(?:key\\/[\\w\\-]+|alias\\/[a-zA-Z0-9:\\/_\\-]{1,256})$',
  minLength: 20,
  maxLength: 2048,
})

export type KmsKeyArn = Static<typeof KmsKeyArnSchema>

export const ResourceArnSchema = Type.String({
  ref: 'ResourceArn',
  pattern:
    '^arn:[\\w\\-]+:(?:logs:[\\w\\-]+:[\\d]{12}:log-group:[\\.\\-_/#A-Za-z0-9]{1,512}(?::\\*)?|s3:::[a-z0-9][\\.\\-a-z0-9]{1,61}[a-z0-9])$',
  minLength: 1,
  maxLength: 2048,
})

export type ResourceArn = Static<typeof ResourceArnSchema>

export const ResourcePrefixSchema = Type.String({ ref: 'ResourcePrefix', maxLength: 1024 })

export type ResourcePrefix = Static<typeof ResourcePrefixSchema>

export const LogSettingsResponseSchema = Type.Object(
  {
    logType: Type.Optional(
      Type.Intersect([
        LogTypeSchema,
        Type.Any({ description: 'The type of logging that is enabled.' }),
      ]),
    ),
    destination: Type.Optional(
      Type.Intersect([
        DestinationSchema,
        Type.Any({ description: 'The destination where logs are delivered.' }),
      ]),
    ),
    kmsKeyArn: Type.Optional(
      Type.Intersect([
        KmsKeyArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the key used to encrypt audio logs in an S3 bucket.',
        }),
      ]),
    ),
    resourceArn: Type.Optional(
      Type.Intersect([
        ResourceArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the CloudWatch Logs log group or S3 bucket where the logs are delivered.',
        }),
      ]),
    ),
    resourcePrefix: Type.Optional(
      Type.Intersect([
        ResourcePrefixSchema,
        Type.Any({
          description:
            'The resource prefix is the first part of the S3 object key within the S3 bucket that you specified to contain audio logs. For CloudWatch Logs it is the prefix of the log stream name within the log group that you specified. ',
        }),
      ]),
    ),
  },
  { ref: 'LogSettingsResponse', description: 'The settings for conversation logs.' },
)

export type LogSettingsResponse = Static<typeof LogSettingsResponseSchema>

export const LogSettingsResponseListSchema = Type.Array(LogSettingsResponseSchema, {
  ref: 'LogSettingsResponseList',
})

export type LogSettingsResponseList = Static<typeof LogSettingsResponseListSchema>

export const IamRoleArnSchema = Type.String({
  ref: 'IamRoleArn',
  pattern: '^arn:[\\w\\-]+:iam::[\\d]{12}:role/.+$',
  minLength: 20,
  maxLength: 2048,
})

export type IamRoleArn = Static<typeof IamRoleArnSchema>

export const ConversationLogsResponseSchema = Type.Object(
  {
    logSettings: Type.Optional(
      Type.Intersect([
        LogSettingsResponseListSchema,
        Type.Any({
          description: 'The settings for your conversation logs. You can log text, audio, or both.',
        }),
      ]),
    ),
    iamRoleArn: Type.Optional(
      Type.Intersect([
        IamRoleArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the IAM role used to write your logs to CloudWatch Logs or an S3 bucket.',
        }),
      ]),
    ),
  },
  {
    ref: 'ConversationLogsResponse',
    description: 'Contains information about conversation log settings.',
  },
)

export type ConversationLogsResponse = Static<typeof ConversationLogsResponseSchema>

export const GetBotAliasResponseSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([AliasNameSchema, Type.Any({ description: 'The name of the bot alias.' })]),
    ),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A description of the bot alias.' }),
      ]),
    ),
    botVersion: Type.Optional(
      Type.Intersect([
        VersionSchema,
        Type.Any({ description: 'The version of the bot that the alias points to.' }),
      ]),
    ),
    botName: Type.Optional(
      Type.Intersect([
        BotNameSchema,
        Type.Any({ description: 'The name of the bot that the alias points to.' }),
      ]),
    ),
    lastUpdatedDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date that the bot alias was updated. When you create a resource, the creation date and the last updated date are the same.',
        }),
      ]),
    ),
    createdDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date that the bot alias was created.' }),
      ]),
    ),
    checksum: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Checksum of the bot alias.' })]),
    ),
    conversationLogs: Type.Optional(
      Type.Intersect([
        ConversationLogsResponseSchema,
        Type.Any({
          description:
            'The settings that determine how Amazon Lex uses conversation logs for the alias.',
        }),
      ]),
    ),
  },
  { ref: 'GetBotAliasResponse' },
)

export type GetBotAliasResponse = Static<typeof GetBotAliasResponseSchema>

export const BotAliasMetadataSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([AliasNameSchema, Type.Any({ description: 'The name of the bot alias.' })]),
    ),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A description of the bot alias.' }),
      ]),
    ),
    botVersion: Type.Optional(
      Type.Intersect([
        VersionSchema,
        Type.Any({ description: 'The version of the Amazon Lex bot to which the alias points.' }),
      ]),
    ),
    botName: Type.Optional(
      Type.Intersect([
        BotNameSchema,
        Type.Any({ description: 'The name of the bot to which the alias points.' }),
      ]),
    ),
    lastUpdatedDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date that the bot alias was updated. When you create a resource, the creation date and last updated date are the same.',
        }),
      ]),
    ),
    createdDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date that the bot alias was created.' }),
      ]),
    ),
    checksum: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Checksum of the bot alias.' })]),
    ),
    conversationLogs: Type.Optional(
      Type.Intersect([
        ConversationLogsResponseSchema,
        Type.Any({
          description:
            'Settings that determine how Amazon Lex uses conversation logs for the alias.',
        }),
      ]),
    ),
  },
  { ref: 'BotAliasMetadata', description: 'Provides information about a bot alias.' },
)

export type BotAliasMetadata = Static<typeof BotAliasMetadataSchema>

export const BotAliasMetadataListSchema = Type.Array(BotAliasMetadataSchema, {
  ref: 'BotAliasMetadataList',
})

export type BotAliasMetadataList = Static<typeof BotAliasMetadataListSchema>

export const NextTokenSchema = Type.String({ ref: 'NextToken' })

export type NextToken = Static<typeof NextTokenSchema>

export const GetBotAliasesResponseSchema = Type.Object(
  {
    BotAliases: Type.Optional(
      Type.Intersect([
        BotAliasMetadataListSchema,
        Type.Any({
          description:
            'An array of <code>BotAliasMetadata</code> objects, each describing a bot alias.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A pagination token for fetching next page of aliases. If the response to this call is truncated, Amazon Lex returns a pagination token in the response. To fetch the next page of aliases, specify the pagination token in the next request. ',
        }),
      ]),
    ),
  },
  { ref: 'GetBotAliasesResponse' },
)

export type GetBotAliasesResponse = Static<typeof GetBotAliasesResponseSchema>

export const BotChannelNameSchema = Type.String({
  ref: 'BotChannelName',
  pattern: '^([A-Za-z]_?)+$',
  minLength: 1,
  maxLength: 100,
})

export type BotChannelName = Static<typeof BotChannelNameSchema>

export const ChannelTypeSchema = Type.Union(
  [
    Type.Literal('Facebook'),
    Type.Literal('Slack'),
    Type.Literal('Twilio-Sms'),
    Type.Literal('Kik'),
  ],
  { ref: 'ChannelType' },
)

export type ChannelType = Static<typeof ChannelTypeSchema>

export const ChannelConfigurationMapSchema = Type.Record(Type.String(), StringSchema, {
  ref: 'ChannelConfigurationMap',
  minProperties: 1,
  maxProperties: 10,
})

export type ChannelConfigurationMap = Static<typeof ChannelConfigurationMapSchema>

export const ChannelStatusSchema = Type.Union(
  [Type.Literal('IN_PROGRESS'), Type.Literal('CREATED'), Type.Literal('FAILED')],
  { ref: 'ChannelStatus' },
)

export type ChannelStatus = Static<typeof ChannelStatusSchema>

export const GetBotChannelAssociationResponseSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        BotChannelNameSchema,
        Type.Any({ description: 'The name of the association between the bot and the channel.' }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({
          description: 'A description of the association between the bot and the channel.',
        }),
      ]),
    ),
    botAlias: Type.Optional(
      Type.Intersect([
        AliasNameSchema,
        Type.Any({
          description:
            'An alias pointing to the specific version of the Amazon Lex bot to which this association is being made.',
        }),
      ]),
    ),
    botName: Type.Optional(
      Type.Intersect([BotNameSchema, Type.Any({ description: 'The name of the Amazon Lex bot.' })]),
    ),
    createdDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The date that the association between the bot and the channel was created.',
        }),
      ]),
    ),
    type: Type.Optional(
      Type.Intersect([
        ChannelTypeSchema,
        Type.Any({ description: 'The type of the messaging platform.' }),
      ]),
    ),
    botConfiguration: Type.Optional(
      Type.Intersect([
        ChannelConfigurationMapSchema,
        Type.Any({
          description:
            'Provides information that the messaging platform needs to communicate with the Amazon Lex bot.',
        }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        ChannelStatusSchema,
        Type.Any({
          description:
            '<p>The status of the bot channel. </p> <ul> <li> <p> <code>CREATED</code> - The channel has been created and is ready for use.</p> </li> <li> <p> <code>IN_PROGRESS</code> - Channel creation is in progress.</p> </li> <li> <p> <code>FAILED</code> - There was an error creating the channel. For information about the reason for the failure, see the <code>failureReason</code> field.</p> </li> </ul>',
        }),
      ]),
    ),
    failureReason: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'If <code>status</code> is <code>FAILED</code>, Amazon Lex provides the reason that it failed to create the association.',
        }),
      ]),
    ),
  },
  { ref: 'GetBotChannelAssociationResponse' },
)

export type GetBotChannelAssociationResponse = Static<typeof GetBotChannelAssociationResponseSchema>

export const BotChannelAssociationSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        BotChannelNameSchema,
        Type.Any({ description: 'The name of the association between the bot and the channel. ' }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A text description of the association you are creating. ' }),
      ]),
    ),
    botAlias: Type.Optional(
      Type.Intersect([
        AliasNameSchema,
        Type.Any({
          description:
            'An alias pointing to the specific version of the Amazon Lex bot to which this association is being made. ',
        }),
      ]),
    ),
    botName: Type.Optional(
      Type.Intersect([
        BotNameSchema,
        Type.Any({
          description:
            '<p>The name of the Amazon Lex bot to which this association is being made. </p> <note> <p>Currently, Amazon Lex supports associations with Facebook and Slack, and Twilio.</p> </note>',
        }),
      ]),
    ),
    createdDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date that the association between the Amazon Lex bot and the channel was created. ',
        }),
      ]),
    ),
    type: Type.Optional(
      Type.Intersect([
        ChannelTypeSchema,
        Type.Any({
          description:
            'Specifies the type of association by indicating the type of channel being established between the Amazon Lex bot and the external messaging platform.',
        }),
      ]),
    ),
    botConfiguration: Type.Optional(
      Type.Intersect([
        ChannelConfigurationMapSchema,
        Type.Any({
          description:
            'Provides information necessary to communicate with the messaging platform. ',
        }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        ChannelStatusSchema,
        Type.Any({
          description:
            '<p>The status of the bot channel. </p> <ul> <li> <p> <code>CREATED</code> - The channel has been created and is ready for use.</p> </li> <li> <p> <code>IN_PROGRESS</code> - Channel creation is in progress.</p> </li> <li> <p> <code>FAILED</code> - There was an error creating the channel. For information about the reason for the failure, see the <code>failureReason</code> field.</p> </li> </ul>',
        }),
      ]),
    ),
    failureReason: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'If <code>status</code> is <code>FAILED</code>, Amazon Lex provides the reason that it failed to create the association.',
        }),
      ]),
    ),
  },
  {
    ref: 'BotChannelAssociation',
    description:
      'Represents an association between an Amazon Lex bot and an external messaging platform.',
  },
)

export type BotChannelAssociation = Static<typeof BotChannelAssociationSchema>

export const BotChannelAssociationListSchema = Type.Array(BotChannelAssociationSchema, {
  ref: 'BotChannelAssociationList',
})

export type BotChannelAssociationList = Static<typeof BotChannelAssociationListSchema>

export const GetBotChannelAssociationsResponseSchema = Type.Object(
  {
    botChannelAssociations: Type.Optional(
      Type.Intersect([
        BotChannelAssociationListSchema,
        Type.Any({
          description:
            'An array of objects, one for each association, that provides information about the Amazon Lex bot and its association with the channel. ',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A pagination token that fetches the next page of associations. If the response to this call is truncated, Amazon Lex returns a pagination token in the response. To fetch the next page of associations, specify the pagination token in the next request. ',
        }),
      ]),
    ),
  },
  { ref: 'GetBotChannelAssociationsResponse' },
)

export type GetBotChannelAssociationsResponse = Static<
  typeof GetBotChannelAssociationsResponseSchema
>

export const BotMetadataSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([BotNameSchema, Type.Any({ description: 'The name of the bot. ' })]),
    ),
    description: Type.Optional(
      Type.Intersect([DescriptionSchema, Type.Any({ description: 'A description of the bot.' })]),
    ),
    status: Type.Optional(
      Type.Intersect([StatusSchema, Type.Any({ description: 'The status of the bot.' })]),
    ),
    lastUpdatedDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date that the bot was updated. When you create a bot, the creation date and last updated date are the same. ',
        }),
      ]),
    ),
    createdDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date that the bot was created.' }),
      ]),
    ),
    version: Type.Optional(
      Type.Intersect([
        VersionSchema,
        Type.Any({
          description:
            'The version of the bot. For a new bot, the version is always <code>$LATEST</code>.',
        }),
      ]),
    ),
  },
  { ref: 'BotMetadata', description: 'Provides information about a bot. .' },
)

export type BotMetadata = Static<typeof BotMetadataSchema>

export const BotMetadataListSchema = Type.Array(BotMetadataSchema, { ref: 'BotMetadataList' })

export type BotMetadataList = Static<typeof BotMetadataListSchema>

export const GetBotVersionsResponseSchema = Type.Object(
  {
    bots: Type.Optional(
      Type.Intersect([
        BotMetadataListSchema,
        Type.Any({
          description:
            'An array of <code>BotMetadata</code> objects, one for each numbered version of the bot plus one for the <code>$LATEST</code> version.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A pagination token for fetching the next page of bot versions. If the response to this call is truncated, Amazon Lex returns a pagination token in the response. To fetch the next page of versions, specify the pagination token in the next request. ',
        }),
      ]),
    ),
  },
  { ref: 'GetBotVersionsResponse' },
)

export type GetBotVersionsResponse = Static<typeof GetBotVersionsResponseSchema>

export const GetBotsResponseSchema = Type.Object(
  {
    bots: Type.Optional(
      Type.Intersect([
        BotMetadataListSchema,
        Type.Any({
          description:
            'An array of <code>botMetadata</code> objects, with one entry for each bot. ',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If the response is truncated, it includes a pagination token that you can specify in your next request to fetch the next page of bots. ',
        }),
      ]),
    ),
  },
  {
    ref: 'GetBotsResponse',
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
  },
)

export type GetBotsResponse = Static<typeof GetBotsResponseSchema>

export const LocaleListSchema = Type.Array(LocaleSchema, { ref: 'LocaleList' })

export type LocaleList = Static<typeof LocaleListSchema>

export const BuiltinIntentSlotSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A list of the slots defined for the intent.' }),
      ]),
    ),
  },
  {
    ref: 'BuiltinIntentSlot',
    description: 'Provides information about a slot used in a built-in intent.',
  },
)

export type BuiltinIntentSlot = Static<typeof BuiltinIntentSlotSchema>

export const BuiltinIntentSlotListSchema = Type.Array(BuiltinIntentSlotSchema, {
  ref: 'BuiltinIntentSlotList',
})

export type BuiltinIntentSlotList = Static<typeof BuiltinIntentSlotListSchema>

export const GetBuiltinIntentResponseSchema = Type.Object(
  {
    signature: Type.Optional(
      Type.Intersect([
        BuiltinIntentSignatureSchema,
        Type.Any({ description: 'The unique identifier for a built-in intent.' }),
      ]),
    ),
    supportedLocales: Type.Optional(
      Type.Intersect([
        LocaleListSchema,
        Type.Any({ description: 'A list of locales that the intent supports.' }),
      ]),
    ),
    slots: Type.Optional(
      Type.Intersect([
        BuiltinIntentSlotListSchema,
        Type.Any({
          description:
            'An array of <code>BuiltinIntentSlot</code> objects, one entry for each slot type in the intent.',
        }),
      ]),
    ),
  },
  { ref: 'GetBuiltinIntentResponse' },
)

export type GetBuiltinIntentResponse = Static<typeof GetBuiltinIntentResponseSchema>

export const BuiltinIntentMetadataSchema = Type.Object(
  {
    signature: Type.Optional(
      Type.Intersect([
        BuiltinIntentSignatureSchema,
        Type.Any({
          description:
            'A unique identifier for the built-in intent. To find the signature for an intent, see <a href="https://developer.amazon.com/public/solutions/alexa/alexa-skills-kit/docs/built-in-intent-ref/standard-intents">Standard Built-in Intents</a> in the <i>Alexa Skills Kit</i>.',
        }),
      ]),
    ),
    supportedLocales: Type.Optional(
      Type.Intersect([
        LocaleListSchema,
        Type.Any({
          description: 'A list of identifiers for the locales that the intent supports.',
        }),
      ]),
    ),
  },
  { ref: 'BuiltinIntentMetadata', description: 'Provides metadata for a built-in intent.' },
)

export type BuiltinIntentMetadata = Static<typeof BuiltinIntentMetadataSchema>

export const BuiltinIntentMetadataListSchema = Type.Array(BuiltinIntentMetadataSchema, {
  ref: 'BuiltinIntentMetadataList',
})

export type BuiltinIntentMetadataList = Static<typeof BuiltinIntentMetadataListSchema>

export const GetBuiltinIntentsResponseSchema = Type.Object(
  {
    intents: Type.Optional(
      Type.Intersect([
        BuiltinIntentMetadataListSchema,
        Type.Any({
          description:
            'An array of <code>builtinIntentMetadata</code> objects, one for each intent in the response.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A pagination token that fetches the next page of intents. If the response to this API call is truncated, Amazon Lex returns a pagination token in the response. To fetch the next page of intents, specify the pagination token in the next request.',
        }),
      ]),
    ),
  },
  { ref: 'GetBuiltinIntentsResponse' },
)

export type GetBuiltinIntentsResponse = Static<typeof GetBuiltinIntentsResponseSchema>

export const BuiltinSlotTypeSignatureSchema = Type.String({ ref: 'BuiltinSlotTypeSignature' })

export type BuiltinSlotTypeSignature = Static<typeof BuiltinSlotTypeSignatureSchema>

export const BuiltinSlotTypeMetadataSchema = Type.Object(
  {
    signature: Type.Optional(
      Type.Intersect([
        BuiltinSlotTypeSignatureSchema,
        Type.Any({
          description:
            'A unique identifier for the built-in slot type. To find the signature for a slot type, see <a href="https://developer.amazon.com/public/solutions/alexa/alexa-skills-kit/docs/built-in-intent-ref/slot-type-reference">Slot Type Reference</a> in the <i>Alexa Skills Kit</i>.',
        }),
      ]),
    ),
    supportedLocales: Type.Optional(
      Type.Intersect([
        LocaleListSchema,
        Type.Any({ description: 'A list of target locales for the slot. ' }),
      ]),
    ),
  },
  {
    ref: 'BuiltinSlotTypeMetadata',
    description: 'Provides information about a built in slot type.',
  },
)

export type BuiltinSlotTypeMetadata = Static<typeof BuiltinSlotTypeMetadataSchema>

export const BuiltinSlotTypeMetadataListSchema = Type.Array(BuiltinSlotTypeMetadataSchema, {
  ref: 'BuiltinSlotTypeMetadataList',
})

export type BuiltinSlotTypeMetadataList = Static<typeof BuiltinSlotTypeMetadataListSchema>

export const GetBuiltinSlotTypesResponseSchema = Type.Object(
  {
    slotTypes: Type.Optional(
      Type.Intersect([
        BuiltinSlotTypeMetadataListSchema,
        Type.Any({
          description:
            'An array of <code>BuiltInSlotTypeMetadata</code> objects, one entry for each slot type returned.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If the response is truncated, the response includes a pagination token that you can use in your next request to fetch the next page of slot types.',
        }),
      ]),
    ),
  },
  { ref: 'GetBuiltinSlotTypesResponse' },
)

export type GetBuiltinSlotTypesResponse = Static<typeof GetBuiltinSlotTypesResponseSchema>

export const NameSchema = Type.String({
  ref: 'Name',
  pattern: '[a-zA-Z_]+',
  minLength: 1,
  maxLength: 100,
})

export type Name = Static<typeof NameSchema>

export const NumericalVersionSchema = Type.String({
  ref: 'NumericalVersion',
  pattern: '[0-9]+',
  minLength: 1,
  maxLength: 64,
})

export type NumericalVersion = Static<typeof NumericalVersionSchema>

export const ResourceTypeSchema = Type.Union(
  [Type.Literal('BOT'), Type.Literal('INTENT'), Type.Literal('SLOT_TYPE')],
  { ref: 'ResourceType' },
)

export type ResourceType = Static<typeof ResourceTypeSchema>

export const ExportTypeSchema = Type.Union(
  [Type.Literal('ALEXA_SKILLS_KIT'), Type.Literal('LEX')],
  { ref: 'ExportType' },
)

export type ExportType = Static<typeof ExportTypeSchema>

export const ExportStatusSchema = Type.Union(
  [Type.Literal('IN_PROGRESS'), Type.Literal('READY'), Type.Literal('FAILED')],
  { ref: 'ExportStatus' },
)

export type ExportStatus = Static<typeof ExportStatusSchema>

export const GetExportResponseSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        NameSchema,
        Type.Any({ description: 'The name of the bot being exported.' }),
      ]),
    ),
    version: Type.Optional(
      Type.Intersect([
        NumericalVersionSchema,
        Type.Any({ description: 'The version of the bot being exported.' }),
      ]),
    ),
    resourceType: Type.Optional(
      Type.Intersect([
        ResourceTypeSchema,
        Type.Any({ description: 'The type of the exported resource.' }),
      ]),
    ),
    exportType: Type.Optional(
      Type.Intersect([
        ExportTypeSchema,
        Type.Any({ description: 'The format of the exported data.' }),
      ]),
    ),
    exportStatus: Type.Optional(
      Type.Intersect([
        ExportStatusSchema,
        Type.Any({
          description:
            '<p>The status of the export. </p> <ul> <li> <p> <code>IN_PROGRESS</code> - The export is in progress.</p> </li> <li> <p> <code>READY</code> - The export is complete.</p> </li> <li> <p> <code>FAILED</code> - The export could not be completed.</p> </li> </ul>',
        }),
      ]),
    ),
    failureReason: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'If <code>status</code> is <code>FAILED</code>, Amazon Lex provides the reason that it failed to export the resource.',
        }),
      ]),
    ),
    url: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An S3 pre-signed URL that provides the location of the exported resource. The exported resource is a ZIP archive that contains the exported resource in JSON format. The structure of the archive may change. Your code should not rely on the archive structure.',
        }),
      ]),
    ),
  },
  { ref: 'GetExportResponse' },
)

export type GetExportResponse = Static<typeof GetExportResponseSchema>

export const MergeStrategySchema = Type.Union(
  [Type.Literal('OVERWRITE_LATEST'), Type.Literal('FAIL_ON_CONFLICT')],
  { ref: 'MergeStrategy' },
)

export type MergeStrategy = Static<typeof MergeStrategySchema>

export const ImportStatusSchema = Type.Union(
  [Type.Literal('IN_PROGRESS'), Type.Literal('COMPLETE'), Type.Literal('FAILED')],
  { ref: 'ImportStatus' },
)

export type ImportStatus = Static<typeof ImportStatusSchema>

export const StringListSchema = Type.Array(StringSchema, { ref: 'StringList' })

export type StringList = Static<typeof StringListSchema>

export const GetImportResponseSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name given to the import job.' })]),
    ),
    resourceType: Type.Optional(
      Type.Intersect([
        ResourceTypeSchema,
        Type.Any({ description: 'The type of resource imported.' }),
      ]),
    ),
    mergeStrategy: Type.Optional(
      Type.Intersect([
        MergeStrategySchema,
        Type.Any({
          description:
            'The action taken when there was a conflict between an existing resource and a resource in the import file.',
        }),
      ]),
    ),
    importId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The identifier for the specific import job.' }),
      ]),
    ),
    importStatus: Type.Optional(
      Type.Intersect([
        ImportStatusSchema,
        Type.Any({
          description:
            'The status of the import job. If the status is <code>FAILED</code>, you can get the reason for the failure from the <code>failureReason</code> field.',
        }),
      ]),
    ),
    failureReason: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({ description: 'A string that describes why an import job failed to complete.' }),
      ]),
    ),
    createdDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'A timestamp for the date and time that the import job was created.',
        }),
      ]),
    ),
  },
  { ref: 'GetImportResponse' },
)

export type GetImportResponse = Static<typeof GetImportResponseSchema>

export const GetIntentResponseSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([IntentNameSchema, Type.Any({ description: 'The name of the intent.' })]),
    ),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A description of the intent.' }),
      ]),
    ),
    slots: Type.Optional(
      Type.Intersect([
        SlotListSchema,
        Type.Any({ description: 'An array of intent slots configured for the intent.' }),
      ]),
    ),
    sampleUtterances: Type.Optional(
      Type.Intersect([
        IntentUtteranceListSchema,
        Type.Any({ description: 'An array of sample utterances configured for the intent.' }),
      ]),
    ),
    confirmationPrompt: Type.Optional(
      Type.Intersect([
        PromptSchema,
        Type.Any({
          description:
            "If defined in the bot, Amazon Lex uses prompt to confirm the intent before fulfilling the user's request. For more information, see <a>PutIntent</a>. ",
        }),
      ]),
    ),
    rejectionStatement: Type.Optional(
      Type.Intersect([
        StatementSchema,
        Type.Any({
          description:
            'If the user answers "no" to the question defined in <code>confirmationPrompt</code>, Amazon Lex responds with this statement to acknowledge that the intent was canceled. ',
        }),
      ]),
    ),
    followUpPrompt: Type.Optional(
      Type.Intersect([
        FollowUpPromptSchema,
        Type.Any({
          description:
            'If defined in the bot, Amazon Lex uses this prompt to solicit additional user activity after the intent is fulfilled. For more information, see <a>PutIntent</a>.',
        }),
      ]),
    ),
    conclusionStatement: Type.Optional(
      Type.Intersect([
        StatementSchema,
        Type.Any({
          description:
            'After the Lambda function specified in the <code>fulfillmentActivity</code> element fulfills the intent, Amazon Lex conveys this statement to the user.',
        }),
      ]),
    ),
    dialogCodeHook: Type.Optional(
      Type.Intersect([
        CodeHookSchema,
        Type.Any({
          description:
            'If defined in the bot, Amazon Amazon Lex invokes this Lambda function for each user input. For more information, see <a>PutIntent</a>. ',
        }),
      ]),
    ),
    fulfillmentActivity: Type.Optional(
      Type.Intersect([
        FulfillmentActivitySchema,
        Type.Any({
          description:
            'Describes how the intent is fulfilled. For more information, see <a>PutIntent</a>. ',
        }),
      ]),
    ),
    parentIntentSignature: Type.Optional(
      Type.Intersect([
        BuiltinIntentSignatureSchema,
        Type.Any({ description: 'A unique identifier for a built-in intent.' }),
      ]),
    ),
    lastUpdatedDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date that the intent was updated. When you create a resource, the creation date and the last updated date are the same. ',
        }),
      ]),
    ),
    createdDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date that the intent was created.' }),
      ]),
    ),
    version: Type.Optional(
      Type.Intersect([VersionSchema, Type.Any({ description: 'The version of the intent.' })]),
    ),
    checksum: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Checksum of the intent.' })]),
    ),
    kendraConfiguration: Type.Optional(
      Type.Intersect([
        KendraConfigurationSchema,
        Type.Any({
          description:
            'Configuration information, if any, to connect to an Amazon Kendra index with the <code>AMAZON.KendraSearchIntent</code> intent.',
        }),
      ]),
    ),
    inputContexts: Type.Optional(
      Type.Intersect([
        InputContextListSchema,
        Type.Any({
          description:
            'An array of <code>InputContext</code> objects that lists the contexts that must be active for Amazon Lex to choose the intent in a conversation with the user.',
        }),
      ]),
    ),
    outputContexts: Type.Optional(
      Type.Intersect([
        OutputContextListSchema,
        Type.Any({
          description:
            'An array of <code>OutputContext</code> objects that lists the contexts that the intent activates when the intent is fulfilled.',
        }),
      ]),
    ),
  },
  {
    ref: 'GetIntentResponse',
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
  },
)

export type GetIntentResponse = Static<typeof GetIntentResponseSchema>

export const IntentMetadataSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([IntentNameSchema, Type.Any({ description: 'The name of the intent.' })]),
    ),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A description of the intent.' }),
      ]),
    ),
    lastUpdatedDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date that the intent was updated. When you create an intent, the creation date and last updated date are the same.',
        }),
      ]),
    ),
    createdDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date that the intent was created.' }),
      ]),
    ),
    version: Type.Optional(
      Type.Intersect([VersionSchema, Type.Any({ description: 'The version of the intent.' })]),
    ),
  },
  { ref: 'IntentMetadata', description: 'Provides information about an intent.' },
)

export type IntentMetadata = Static<typeof IntentMetadataSchema>

export const IntentMetadataListSchema = Type.Array(IntentMetadataSchema, {
  ref: 'IntentMetadataList',
})

export type IntentMetadataList = Static<typeof IntentMetadataListSchema>

export const GetIntentVersionsResponseSchema = Type.Object(
  {
    intents: Type.Optional(
      Type.Intersect([
        IntentMetadataListSchema,
        Type.Any({
          description:
            'An array of <code>IntentMetadata</code> objects, one for each numbered version of the intent plus one for the <code>$LATEST</code> version.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A pagination token for fetching the next page of intent versions. If the response to this call is truncated, Amazon Lex returns a pagination token in the response. To fetch the next page of versions, specify the pagination token in the next request. ',
        }),
      ]),
    ),
  },
  { ref: 'GetIntentVersionsResponse' },
)

export type GetIntentVersionsResponse = Static<typeof GetIntentVersionsResponseSchema>

export const GetIntentsResponseSchema = Type.Object(
  {
    intents: Type.Optional(
      Type.Intersect([
        IntentMetadataListSchema,
        Type.Any({
          description:
            'An array of <code>Intent</code> objects. For more information, see <a>PutBot</a>.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If the response is truncated, the response includes a pagination token that you can specify in your next request to fetch the next page of intents. ',
        }),
      ]),
    ),
  },
  {
    ref: 'GetIntentsResponse',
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
  },
)

export type GetIntentsResponse = Static<typeof GetIntentsResponseSchema>

export const MigrationIdSchema = Type.String({
  ref: 'MigrationId',
  pattern: '^[0-9a-zA-Z]+$',
  minLength: 10,
  maxLength: 10,
})

export type MigrationId = Static<typeof MigrationIdSchema>

export const V2BotIdSchema = Type.String({
  ref: 'V2BotId',
  pattern: '^[0-9a-zA-Z]+$',
  minLength: 10,
  maxLength: 10,
})

export type V2BotId = Static<typeof V2BotIdSchema>

export const MigrationStatusSchema = Type.Union(
  [Type.Literal('IN_PROGRESS'), Type.Literal('COMPLETED'), Type.Literal('FAILED')],
  { ref: 'MigrationStatus' },
)

export type MigrationStatus = Static<typeof MigrationStatusSchema>

export const MigrationStrategySchema = Type.Union(
  [Type.Literal('CREATE_NEW'), Type.Literal('UPDATE_EXISTING')],
  { ref: 'MigrationStrategy' },
)

export type MigrationStrategy = Static<typeof MigrationStrategySchema>

export const MigrationAlertTypeSchema = Type.Union([Type.Literal('ERROR'), Type.Literal('WARN')], {
  ref: 'MigrationAlertType',
})

export type MigrationAlertType = Static<typeof MigrationAlertTypeSchema>

export const MigrationAlertMessageSchema = Type.String({ ref: 'MigrationAlertMessage' })

export type MigrationAlertMessage = Static<typeof MigrationAlertMessageSchema>

export const MigrationAlertDetailSchema = Type.String({ ref: 'MigrationAlertDetail' })

export type MigrationAlertDetail = Static<typeof MigrationAlertDetailSchema>

export const MigrationAlertDetailsSchema = Type.Array(MigrationAlertDetailSchema, {
  ref: 'MigrationAlertDetails',
})

export type MigrationAlertDetails = Static<typeof MigrationAlertDetailsSchema>

export const MigrationAlertReferenceURLSchema = Type.String({ ref: 'MigrationAlertReferenceURL' })

export type MigrationAlertReferenceURL = Static<typeof MigrationAlertReferenceURLSchema>

export const MigrationAlertReferenceURLsSchema = Type.Array(MigrationAlertReferenceURLSchema, {
  ref: 'MigrationAlertReferenceURLs',
})

export type MigrationAlertReferenceURLs = Static<typeof MigrationAlertReferenceURLsSchema>

export const MigrationAlertSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Intersect([
        MigrationAlertTypeSchema,
        Type.Any({
          description:
            "<p>The type of alert. There are two kinds of alerts:</p> <ul> <li> <p> <code>ERROR</code> - There was an issue with the migration that can't be resolved. The migration stops.</p> </li> <li> <p> <code>WARN</code> - There was an issue with the migration that requires manual changes to the new Amazon Lex V2 bot. The migration continues.</p> </li> </ul>",
        }),
      ]),
    ),
    message: Type.Optional(
      Type.Intersect([
        MigrationAlertMessageSchema,
        Type.Any({ description: 'A message that describes why the alert was issued.' }),
      ]),
    ),
    details: Type.Optional(
      Type.Intersect([
        MigrationAlertDetailsSchema,
        Type.Any({ description: 'Additional details about the alert.' }),
      ]),
    ),
    referenceURLs: Type.Optional(
      Type.Intersect([
        MigrationAlertReferenceURLsSchema,
        Type.Any({
          description:
            'A link to the Amazon Lex documentation that describes how to resolve the alert.',
        }),
      ]),
    ),
  },
  {
    ref: 'MigrationAlert',
    description:
      'Provides information about alerts and warnings that Amazon Lex sends during a migration. The alerts include information about how to resolve the issue.',
  },
)

export type MigrationAlert = Static<typeof MigrationAlertSchema>

export const MigrationAlertsSchema = Type.Array(MigrationAlertSchema, { ref: 'MigrationAlerts' })

export type MigrationAlerts = Static<typeof MigrationAlertsSchema>

export const GetMigrationResponseSchema = Type.Object(
  {
    migrationId: Type.Optional(
      Type.Intersect([
        MigrationIdSchema,
        Type.Any({
          description:
            'The unique identifier of the migration. This is the same as the identifier used when calling the <code>GetMigration</code> operation.',
        }),
      ]),
    ),
    v1BotName: Type.Optional(
      Type.Intersect([
        BotNameSchema,
        Type.Any({ description: 'The name of the Amazon Lex V1 bot migrated to Amazon Lex V2.' }),
      ]),
    ),
    v1BotVersion: Type.Optional(
      Type.Intersect([
        VersionSchema,
        Type.Any({
          description: 'The version of the Amazon Lex V1 bot migrated to Amazon Lex V2.',
        }),
      ]),
    ),
    v1BotLocale: Type.Optional(
      Type.Intersect([
        LocaleSchema,
        Type.Any({ description: 'The locale of the Amazon Lex V1 bot migrated to Amazon Lex V2.' }),
      ]),
    ),
    v2BotId: Type.Optional(
      Type.Intersect([
        V2BotIdSchema,
        Type.Any({
          description:
            'The unique identifier of the Amazon Lex V2 bot that the Amazon Lex V1 is being migrated to.',
        }),
      ]),
    ),
    v2BotRole: Type.Optional(
      Type.Intersect([
        IamRoleArnSchema,
        Type.Any({
          description: 'The IAM role that Amazon Lex uses to run the Amazon Lex V2 bot.',
        }),
      ]),
    ),
    migrationStatus: Type.Optional(
      Type.Intersect([
        MigrationStatusSchema,
        Type.Any({
          description:
            'Indicates the status of the migration. When the status is <code>COMPLETE</code> the migration is finished and the bot is available in Amazon Lex V2. There may be alerts and warnings that need to be resolved to complete the migration.',
        }),
      ]),
    ),
    migrationStrategy: Type.Optional(
      Type.Intersect([
        MigrationStrategySchema,
        Type.Any({
          description:
            "<p>The strategy used to conduct the migration.</p> <ul> <li> <p> <code>CREATE_NEW</code> - Creates a new Amazon Lex V2 bot and migrates the Amazon Lex V1 bot to the new bot.</p> </li> <li> <p> <code>UPDATE_EXISTING</code> - Overwrites the existing Amazon Lex V2 bot metadata and the locale being migrated. It doesn't change any other locales in the Amazon Lex V2 bot. If the locale doesn't exist, a new locale is created in the Amazon Lex V2 bot.</p> </li> </ul>",
        }),
      ]),
    ),
    migrationTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time that the migration started.' }),
      ]),
    ),
    alerts: Type.Optional(
      Type.Intersect([
        MigrationAlertsSchema,
        Type.Any({
          description:
            '<p>A list of alerts and warnings that indicate issues with the migration for the Amazon Lex V1 bot to Amazon Lex V2. You receive a warning when an Amazon Lex V1 feature has a different implementation if Amazon Lex V2.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/lexv2/latest/dg/migrate.html">Migrating a bot</a> in the <i>Amazon Lex V2 developer guide</i>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'GetMigrationResponse' },
)

export type GetMigrationResponse = Static<typeof GetMigrationResponseSchema>

export const MigrationSummarySchema = Type.Object(
  {
    migrationId: Type.Optional(
      Type.Intersect([
        MigrationIdSchema,
        Type.Any({
          description: 'The unique identifier that Amazon Lex assigned to the migration.',
        }),
      ]),
    ),
    v1BotName: Type.Optional(
      Type.Intersect([
        BotNameSchema,
        Type.Any({
          description: 'The name of the Amazon Lex V1 bot that is the source of the migration.',
        }),
      ]),
    ),
    v1BotVersion: Type.Optional(
      Type.Intersect([
        VersionSchema,
        Type.Any({
          description: 'The version of the Amazon Lex V1 bot that is the source of the migration.',
        }),
      ]),
    ),
    v1BotLocale: Type.Optional(
      Type.Intersect([
        LocaleSchema,
        Type.Any({
          description: 'The locale of the Amazon Lex V1 bot that is the source of the migration.',
        }),
      ]),
    ),
    v2BotId: Type.Optional(
      Type.Intersect([
        V2BotIdSchema,
        Type.Any({
          description:
            'The unique identifier of the Amazon Lex V2 that is the destination of the migration.',
        }),
      ]),
    ),
    v2BotRole: Type.Optional(
      Type.Intersect([
        IamRoleArnSchema,
        Type.Any({
          description: 'The IAM role that Amazon Lex uses to run the Amazon Lex V2 bot.',
        }),
      ]),
    ),
    migrationStatus: Type.Optional(
      Type.Intersect([
        MigrationStatusSchema,
        Type.Any({
          description:
            'The status of the operation. When the status is <code>COMPLETE</code> the bot is available in Amazon Lex V2. There may be alerts and warnings that need to be resolved to complete the migration.',
        }),
      ]),
    ),
    migrationStrategy: Type.Optional(
      Type.Intersect([
        MigrationStrategySchema,
        Type.Any({ description: 'The strategy used to conduct the migration.' }),
      ]),
    ),
    migrationTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time that the migration started.' }),
      ]),
    ),
  },
  {
    ref: 'MigrationSummary',
    description: 'Provides information about migrating a bot from Amazon Lex V1 to Amazon Lex V2.',
  },
)

export type MigrationSummary = Static<typeof MigrationSummarySchema>

export const MigrationSummaryListSchema = Type.Array(MigrationSummarySchema, {
  ref: 'MigrationSummaryList',
})

export type MigrationSummaryList = Static<typeof MigrationSummaryListSchema>

export const GetMigrationsResponseSchema = Type.Object(
  {
    migrationSummaries: Type.Optional(
      Type.Intersect([
        MigrationSummaryListSchema,
        Type.Any({
          description:
            'An array of summaries for migrations from Amazon Lex V1 to Amazon Lex V2. To see details of the migration, use the <code>migrationId</code> from the summary in a call to the operation.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If the response is truncated, it includes a pagination token that you can specify in your next request to fetch the next page of migrations.',
        }),
      ]),
    ),
  },
  { ref: 'GetMigrationsResponse' },
)

export type GetMigrationsResponse = Static<typeof GetMigrationsResponseSchema>

export const GetSlotTypeResponseSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([SlotTypeNameSchema, Type.Any({ description: 'The name of the slot type.' })]),
    ),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A description of the slot type.' }),
      ]),
    ),
    enumerationValues: Type.Optional(
      Type.Intersect([
        EnumerationValuesSchema,
        Type.Any({
          description:
            'A list of <code>EnumerationValue</code> objects that defines the values that the slot type can take.',
        }),
      ]),
    ),
    lastUpdatedDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date that the slot type was updated. When you create a resource, the creation date and last update date are the same.',
        }),
      ]),
    ),
    createdDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date that the slot type was created.' }),
      ]),
    ),
    version: Type.Optional(
      Type.Intersect([VersionSchema, Type.Any({ description: 'The version of the slot type.' })]),
    ),
    checksum: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Checksum of the <code>$LATEST</code> version of the slot type.' }),
      ]),
    ),
    valueSelectionStrategy: Type.Optional(
      Type.Intersect([
        SlotValueSelectionStrategySchema,
        Type.Any({
          description:
            'The strategy that Amazon Lex uses to determine the value of the slot. For more information, see <a>PutSlotType</a>.',
        }),
      ]),
    ),
    parentSlotTypeSignature: Type.Optional(
      Type.Intersect([
        CustomOrBuiltinSlotTypeNameSchema,
        Type.Any({ description: 'The built-in slot type used as a parent for the slot type.' }),
      ]),
    ),
    slotTypeConfigurations: Type.Optional(
      Type.Intersect([
        SlotTypeConfigurationsSchema,
        Type.Any({
          description: 'Configuration information that extends the parent built-in slot type.',
        }),
      ]),
    ),
  },
  {
    ref: 'GetSlotTypeResponse',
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
  },
)

export type GetSlotTypeResponse = Static<typeof GetSlotTypeResponseSchema>

export const SlotTypeMetadataSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([SlotTypeNameSchema, Type.Any({ description: 'The name of the slot type.' })]),
    ),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A description of the slot type.' }),
      ]),
    ),
    lastUpdatedDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date that the slot type was updated. When you create a resource, the creation date and last updated date are the same. ',
        }),
      ]),
    ),
    createdDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date that the slot type was created.' }),
      ]),
    ),
    version: Type.Optional(
      Type.Intersect([VersionSchema, Type.Any({ description: 'The version of the slot type.' })]),
    ),
  },
  { ref: 'SlotTypeMetadata', description: 'Provides information about a slot type..' },
)

export type SlotTypeMetadata = Static<typeof SlotTypeMetadataSchema>

export const SlotTypeMetadataListSchema = Type.Array(SlotTypeMetadataSchema, {
  ref: 'SlotTypeMetadataList',
})

export type SlotTypeMetadataList = Static<typeof SlotTypeMetadataListSchema>

export const GetSlotTypeVersionsResponseSchema = Type.Object(
  {
    slotTypes: Type.Optional(
      Type.Intersect([
        SlotTypeMetadataListSchema,
        Type.Any({
          description:
            'An array of <code>SlotTypeMetadata</code> objects, one for each numbered version of the slot type plus one for the <code>$LATEST</code> version.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A pagination token for fetching the next page of slot type versions. If the response to this call is truncated, Amazon Lex returns a pagination token in the response. To fetch the next page of versions, specify the pagination token in the next request. ',
        }),
      ]),
    ),
  },
  { ref: 'GetSlotTypeVersionsResponse' },
)

export type GetSlotTypeVersionsResponse = Static<typeof GetSlotTypeVersionsResponseSchema>

export const GetSlotTypesResponseSchema = Type.Object(
  {
    slotTypes: Type.Optional(
      Type.Intersect([
        SlotTypeMetadataListSchema,
        Type.Any({
          description:
            'An array of objects, one for each slot type, that provides information such as the name of the slot type, the version, and a description.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If the response is truncated, it includes a pagination token that you can specify in your next request to fetch the next page of slot types.',
        }),
      ]),
    ),
  },
  {
    ref: 'GetSlotTypesResponse',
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
  },
)

export type GetSlotTypesResponse = Static<typeof GetSlotTypesResponseSchema>

export const UtteranceStringSchema = Type.String({
  ref: 'UtteranceString',
  minLength: 1,
  maxLength: 2000,
})

export type UtteranceString = Static<typeof UtteranceStringSchema>

export const CountSchema = Type.Integer({ ref: 'Count' })

export type Count = Static<typeof CountSchema>

export const UtteranceDataSchema = Type.Object(
  {
    utteranceString: Type.Optional(
      Type.Intersect([
        UtteranceStringSchema,
        Type.Any({
          description:
            'The text that was entered by the user or the text representation of an audio clip.',
        }),
      ]),
    ),
    count: Type.Optional(
      Type.Intersect([
        CountSchema,
        Type.Any({ description: 'The number of times that the utterance was processed.' }),
      ]),
    ),
    distinctUsers: Type.Optional(
      Type.Intersect([
        CountSchema,
        Type.Any({ description: 'The total number of individuals that used the utterance.' }),
      ]),
    ),
    firstUtteredDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date that the utterance was first recorded.' }),
      ]),
    ),
    lastUtteredDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date that the utterance was last recorded.' }),
      ]),
    ),
  },
  {
    ref: 'UtteranceData',
    description: 'Provides information about a single utterance that was made to your bot. ',
  },
)

export type UtteranceData = Static<typeof UtteranceDataSchema>

export const ListOfUtteranceSchema = Type.Array(UtteranceDataSchema, { ref: 'ListOfUtterance' })

export type ListOfUtterance = Static<typeof ListOfUtteranceSchema>

export const UtteranceListSchema = Type.Object(
  {
    botVersion: Type.Optional(
      Type.Intersect([
        VersionSchema,
        Type.Any({ description: 'The version of the bot that processed the list.' }),
      ]),
    ),
    utterances: Type.Optional(
      Type.Intersect([
        ListOfUtteranceSchema,
        Type.Any({
          description:
            'One or more <a>UtteranceData</a> objects that contain information about the utterances that have been made to a bot. The maximum number of object is 100.',
        }),
      ]),
    ),
  },
  {
    ref: 'UtteranceList',
    description:
      'Provides a list of utterances that have been made to a specific version of your bot. The list contains a maximum of 100 utterances.',
  },
)

export type UtteranceList = Static<typeof UtteranceListSchema>

export const ListsOfUtterancesSchema = Type.Array(UtteranceListSchema, { ref: 'ListsOfUtterances' })

export type ListsOfUtterances = Static<typeof ListsOfUtterancesSchema>

export const GetUtterancesViewResponseSchema = Type.Object(
  {
    botName: Type.Optional(
      Type.Intersect([
        BotNameSchema,
        Type.Any({
          description: 'The name of the bot for which utterance information was returned.',
        }),
      ]),
    ),
    utterances: Type.Optional(
      Type.Intersect([
        ListsOfUtterancesSchema,
        Type.Any({
          description:
            'An array of <a>UtteranceList</a> objects, each containing a list of <a>UtteranceData</a> objects describing the utterances that were processed by your bot. The response contains a maximum of 100 <code>UtteranceData</code> objects for each version. Amazon Lex returns the most frequent utterances received by the bot in the last 15 days.',
        }),
      ]),
    ),
  },
  { ref: 'GetUtterancesViewResponse' },
)

export type GetUtterancesViewResponse = Static<typeof GetUtterancesViewResponseSchema>

export const TagKeySchema = Type.String({ ref: 'TagKey', minLength: 1, maxLength: 128 })

export type TagKey = Static<typeof TagKeySchema>

export const TagValueSchema = Type.String({ ref: 'TagValue', minLength: 0, maxLength: 256 })

export type TagValue = Static<typeof TagValueSchema>

export const TagSchema = Type.Object(
  {
    key: Type.Intersect([
      TagKeySchema,
      Type.Any({
        description: 'The key for the tag. Keys are not case-sensitive and must be unique.',
      }),
    ]),
    value: Type.Intersect([
      TagValueSchema,
      Type.Any({
        description:
          "The value associated with a key. The value may be an empty string but it can't be null.",
      }),
    ]),
  },
  {
    ref: 'Tag',
    description:
      'A list of key/value pairs that identify a bot, bot alias, or bot channel. Tag keys and values can consist of Unicode letters, digits, white space, and any of the following symbols: _ . : / = + - @. ',
  },
)

export type Tag = Static<typeof TagSchema>

export const TagListSchema = Type.Array(TagSchema, { ref: 'TagList', minItems: 0, maxItems: 200 })

export type TagList = Static<typeof TagListSchema>

export const ListTagsForResourceResponseSchema = Type.Object(
  {
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The tags associated with a resource.' }),
      ]),
    ),
  },
  { ref: 'ListTagsForResourceResponse' },
)

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const PutBotResponseSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([BotNameSchema, Type.Any({ description: 'The name of the bot.' })]),
    ),
    description: Type.Optional(
      Type.Intersect([DescriptionSchema, Type.Any({ description: 'A description of the bot.' })]),
    ),
    intents: Type.Optional(
      Type.Intersect([
        IntentListSchema,
        Type.Any({
          description:
            'An array of <code>Intent</code> objects. For more information, see <a>PutBot</a>.',
        }),
      ]),
    ),
    enableModelImprovements: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Indicates whether the bot uses accuracy improvements. <code>true</code> indicates that the bot is using the improvements, otherwise, <code>false</code>.',
        }),
      ]),
    ),
    nluIntentConfidenceThreshold: Type.Optional(
      Type.Intersect([
        ConfidenceThresholdSchema,
        Type.Any({
          description:
            'The score that determines where Amazon Lex inserts the <code>AMAZON.FallbackIntent</code>, <code>AMAZON.KendraSearchIntent</code>, or both when returning alternative intents in a <a href="https://docs.aws.amazon.com/lex/latest/dg/API_runtime_PostContent.html">PostContent</a> or <a href="https://docs.aws.amazon.com/lex/latest/dg/API_runtime_PostText.html">PostText</a> response. <code>AMAZON.FallbackIntent</code> is inserted if the confidence score for all intents is below this value. <code>AMAZON.KendraSearchIntent</code> is only inserted if it is configured for the bot.',
        }),
      ]),
    ),
    clarificationPrompt: Type.Optional(
      Type.Intersect([
        PromptSchema,
        Type.Any({
          description:
            " The prompts that Amazon Lex uses when it doesn't understand the user's intent. For more information, see <a>PutBot</a>. ",
        }),
      ]),
    ),
    abortStatement: Type.Optional(
      Type.Intersect([
        StatementSchema,
        Type.Any({
          description:
            'The message that Amazon Lex uses to cancel a conversation. For more information, see <a>PutBot</a>.',
        }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        StatusSchema,
        Type.Any({
          description:
            "<p> When you send a request to create a bot with <code>processBehavior</code> set to <code>BUILD</code>, Amazon Lex sets the <code>status</code> response element to <code>BUILDING</code>.</p> <p>In the <code>READY_BASIC_TESTING</code> state you can test the bot with user inputs that exactly match the utterances configured for the bot's intents and values in the slot types.</p> <p>If Amazon Lex can't build the bot, Amazon Lex sets <code>status</code> to <code>FAILED</code>. Amazon Lex returns the reason for the failure in the <code>failureReason</code> response element. </p> <p>When you set <code>processBehavior</code> to <code>SAVE</code>, Amazon Lex sets the status code to <code>NOT BUILT</code>.</p> <p>When the bot is in the <code>READY</code> state you can test and publish the bot.</p>",
        }),
      ]),
    ),
    failureReason: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'If <code>status</code> is <code>FAILED</code>, Amazon Lex provides the reason that it failed to build the bot.',
        }),
      ]),
    ),
    lastUpdatedDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date that the bot was updated. When you create a resource, the creation date and last updated date are the same.',
        }),
      ]),
    ),
    createdDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date that the bot was created.' }),
      ]),
    ),
    idleSessionTTLInSeconds: Type.Optional(
      Type.Intersect([
        SessionTTLSchema,
        Type.Any({
          description:
            'The maximum length of time that Amazon Lex retains the data gathered in a conversation. For more information, see <a>PutBot</a>.',
        }),
      ]),
    ),
    voiceId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Polly voice ID that Amazon Lex uses for voice interaction with the user. For more information, see <a>PutBot</a>.',
        }),
      ]),
    ),
    checksum: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Checksum of the bot that you created.' }),
      ]),
    ),
    version: Type.Optional(
      Type.Intersect([
        VersionSchema,
        Type.Any({
          description:
            'The version of the bot. For a new bot, the version is always <code>$LATEST</code>.',
        }),
      ]),
    ),
    locale: Type.Optional(
      Type.Intersect([LocaleSchema, Type.Any({ description: ' The target locale for the bot. ' })]),
    ),
    childDirected: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>For each Amazon Lex bot created with the Amazon Lex Model Building Service, you must specify whether your use of Amazon Lex is related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to the Children\'s Online Privacy Protection Act (COPPA) by specifying <code>true</code> or <code>false</code> in the <code>childDirected</code> field. By specifying <code>true</code> in the <code>childDirected</code> field, you confirm that your use of Amazon Lex <b>is</b> related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA. By specifying <code>false</code> in the <code>childDirected</code> field, you confirm that your use of Amazon Lex <b>is not</b> related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA. You may not specify a default value for the <code>childDirected</code> field that does not accurately reflect whether your use of Amazon Lex is related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA.</p> <p>If your use of Amazon Lex relates to a website, program, or other application that is directed in whole or in part, to children under age 13, you must obtain any required verifiable parental consent under COPPA. For information regarding the use of Amazon Lex in connection with websites, programs, or other applications that are directed or targeted, in whole or in part, to children under age 13, see the <a href="https://aws.amazon.com/lex/faqs#data-security">Amazon Lex FAQ.</a> </p>',
        }),
      ]),
    ),
    createVersion: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            ' <code>True</code> if a new version of the bot was created. If the <code>createVersion</code> field was not specified in the request, the <code>createVersion</code> field is set to false in the response.',
        }),
      ]),
    ),
    detectSentiment: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            ' <code>true</code> if the bot is configured to send user utterances to Amazon Comprehend for sentiment analysis. If the <code>detectSentiment</code> field was not specified in the request, the <code>detectSentiment</code> field is <code>false</code> in the response.',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'A list of tags associated with the bot.' }),
      ]),
    ),
  },
  {
    ref: 'PutBotResponse',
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
  },
)

export type PutBotResponse = Static<typeof PutBotResponseSchema>

export const PutBotAliasResponseSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([AliasNameSchema, Type.Any({ description: 'The name of the alias.' })]),
    ),
    description: Type.Optional(
      Type.Intersect([DescriptionSchema, Type.Any({ description: 'A description of the alias.' })]),
    ),
    botVersion: Type.Optional(
      Type.Intersect([
        VersionSchema,
        Type.Any({ description: 'The version of the bot that the alias points to.' }),
      ]),
    ),
    botName: Type.Optional(
      Type.Intersect([
        BotNameSchema,
        Type.Any({ description: 'The name of the bot that the alias points to.' }),
      ]),
    ),
    lastUpdatedDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date that the bot alias was updated. When you create a resource, the creation date and the last updated date are the same.',
        }),
      ]),
    ),
    createdDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date that the bot alias was created.' }),
      ]),
    ),
    checksum: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The checksum for the current version of the alias.' }),
      ]),
    ),
    conversationLogs: Type.Optional(
      Type.Intersect([
        ConversationLogsResponseSchema,
        Type.Any({
          description:
            'The settings that determine how Amazon Lex uses conversation logs for the alias.',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'A list of tags associated with a bot.' }),
      ]),
    ),
  },
  { ref: 'PutBotAliasResponse' },
)

export type PutBotAliasResponse = Static<typeof PutBotAliasResponseSchema>

export const LogSettingsRequestSchema = Type.Object(
  {
    logType: Type.Intersect([
      LogTypeSchema,
      Type.Any({
        description:
          'The type of logging to enable. Text logs are delivered to a CloudWatch Logs log group. Audio logs are delivered to an S3 bucket.',
      }),
    ]),
    destination: Type.Intersect([
      DestinationSchema,
      Type.Any({
        description:
          'Where the logs will be delivered. Text logs are delivered to a CloudWatch Logs log group. Audio logs are delivered to an S3 bucket.',
      }),
    ]),
    kmsKeyArn: Type.Optional(
      Type.Intersect([
        KmsKeyArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the AWS KMS customer managed key for encrypting audio logs delivered to an S3 bucket. The key does not apply to CloudWatch Logs and is optional for S3 buckets.',
        }),
      ]),
    ),
    resourceArn: Type.Intersect([
      ResourceArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the CloudWatch Logs log group or S3 bucket where the logs should be delivered.',
      }),
    ]),
  },
  {
    ref: 'LogSettingsRequest',
    description: 'Settings used to configure delivery mode and destination for conversation logs.',
  },
)

export type LogSettingsRequest = Static<typeof LogSettingsRequestSchema>

export const LogSettingsRequestListSchema = Type.Array(LogSettingsRequestSchema, {
  ref: 'LogSettingsRequestList',
})

export type LogSettingsRequestList = Static<typeof LogSettingsRequestListSchema>

export const PutIntentResponseSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([IntentNameSchema, Type.Any({ description: 'The name of the intent.' })]),
    ),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A description of the intent.' }),
      ]),
    ),
    slots: Type.Optional(
      Type.Intersect([
        SlotListSchema,
        Type.Any({ description: 'An array of intent slots that are configured for the intent.' }),
      ]),
    ),
    sampleUtterances: Type.Optional(
      Type.Intersect([
        IntentUtteranceListSchema,
        Type.Any({
          description: ' An array of sample utterances that are configured for the intent. ',
        }),
      ]),
    ),
    confirmationPrompt: Type.Optional(
      Type.Intersect([
        PromptSchema,
        Type.Any({
          description:
            'If defined in the intent, Amazon Lex prompts the user to confirm the intent before fulfilling it.',
        }),
      ]),
    ),
    rejectionStatement: Type.Optional(
      Type.Intersect([
        StatementSchema,
        Type.Any({
          description:
            'If the user answers "no" to the question defined in <code>confirmationPrompt</code> Amazon Lex responds with this statement to acknowledge that the intent was canceled. ',
        }),
      ]),
    ),
    followUpPrompt: Type.Optional(
      Type.Intersect([
        FollowUpPromptSchema,
        Type.Any({
          description:
            'If defined in the intent, Amazon Lex uses this prompt to solicit additional user activity after the intent is fulfilled.',
        }),
      ]),
    ),
    conclusionStatement: Type.Optional(
      Type.Intersect([
        StatementSchema,
        Type.Any({
          description:
            'After the Lambda function specified in the<code>fulfillmentActivity</code>intent fulfills the intent, Amazon Lex conveys this statement to the user.',
        }),
      ]),
    ),
    dialogCodeHook: Type.Optional(
      Type.Intersect([
        CodeHookSchema,
        Type.Any({
          description:
            'If defined in the intent, Amazon Lex invokes this Lambda function for each user input.',
        }),
      ]),
    ),
    fulfillmentActivity: Type.Optional(
      Type.Intersect([
        FulfillmentActivitySchema,
        Type.Any({
          description:
            'If defined in the intent, Amazon Lex invokes this Lambda function to fulfill the intent after the user provides all of the information required by the intent.',
        }),
      ]),
    ),
    parentIntentSignature: Type.Optional(
      Type.Intersect([
        BuiltinIntentSignatureSchema,
        Type.Any({
          description: 'A unique identifier for the built-in intent that this intent is based on.',
        }),
      ]),
    ),
    lastUpdatedDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date that the intent was updated. When you create a resource, the creation date and last update dates are the same.',
        }),
      ]),
    ),
    createdDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date that the intent was created.' }),
      ]),
    ),
    version: Type.Optional(
      Type.Intersect([
        VersionSchema,
        Type.Any({
          description:
            'The version of the intent. For a new intent, the version is always <code>$LATEST</code>.',
        }),
      ]),
    ),
    checksum: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Checksum of the <code>$LATEST</code>version of the intent created or updated.',
        }),
      ]),
    ),
    createVersion: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            ' <code>True</code> if a new version of the intent was created. If the <code>createVersion</code> field was not specified in the request, the <code>createVersion</code> field is set to false in the response.',
        }),
      ]),
    ),
    kendraConfiguration: Type.Optional(
      Type.Intersect([
        KendraConfigurationSchema,
        Type.Any({
          description:
            'Configuration information, if any, required to connect to an Amazon Kendra index and use the <code>AMAZON.KendraSearchIntent</code> intent.',
        }),
      ]),
    ),
    inputContexts: Type.Optional(
      Type.Intersect([
        InputContextListSchema,
        Type.Any({
          description:
            'An array of <code>InputContext</code> objects that lists the contexts that must be active for Amazon Lex to choose the intent in a conversation with the user.',
        }),
      ]),
    ),
    outputContexts: Type.Optional(
      Type.Intersect([
        OutputContextListSchema,
        Type.Any({
          description:
            'An array of <code>OutputContext</code> objects that lists the contexts that the intent activates when the intent is fulfilled.',
        }),
      ]),
    ),
  },
  {
    ref: 'PutIntentResponse',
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
  },
)

export type PutIntentResponse = Static<typeof PutIntentResponseSchema>

export const PutSlotTypeResponseSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([SlotTypeNameSchema, Type.Any({ description: 'The name of the slot type.' })]),
    ),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A description of the slot type.' }),
      ]),
    ),
    enumerationValues: Type.Optional(
      Type.Intersect([
        EnumerationValuesSchema,
        Type.Any({
          description:
            'A list of <code>EnumerationValue</code> objects that defines the values that the slot type can take.',
        }),
      ]),
    ),
    lastUpdatedDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date that the slot type was updated. When you create a slot type, the creation date and last update date are the same.',
        }),
      ]),
    ),
    createdDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date that the slot type was created.' }),
      ]),
    ),
    version: Type.Optional(
      Type.Intersect([
        VersionSchema,
        Type.Any({
          description:
            'The version of the slot type. For a new slot type, the version is always <code>$LATEST</code>. ',
        }),
      ]),
    ),
    checksum: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Checksum of the <code>$LATEST</code> version of the slot type.' }),
      ]),
    ),
    valueSelectionStrategy: Type.Optional(
      Type.Intersect([
        SlotValueSelectionStrategySchema,
        Type.Any({
          description:
            'The slot resolution strategy that Amazon Lex uses to determine the value of the slot. For more information, see <a>PutSlotType</a>.',
        }),
      ]),
    ),
    createVersion: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            ' <code>True</code> if a new version of the slot type was created. If the <code>createVersion</code> field was not specified in the request, the <code>createVersion</code> field is set to false in the response.',
        }),
      ]),
    ),
    parentSlotTypeSignature: Type.Optional(
      Type.Intersect([
        CustomOrBuiltinSlotTypeNameSchema,
        Type.Any({ description: 'The built-in slot type used as the parent of the slot type.' }),
      ]),
    ),
    slotTypeConfigurations: Type.Optional(
      Type.Intersect([
        SlotTypeConfigurationsSchema,
        Type.Any({
          description: 'Configuration information that extends the parent built-in slot type.',
        }),
      ]),
    ),
  },
  {
    ref: 'PutSlotTypeResponse',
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
  },
)

export type PutSlotTypeResponse = Static<typeof PutSlotTypeResponseSchema>

export const StartImportResponseSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name given to the import job.' })]),
    ),
    resourceType: Type.Optional(
      Type.Intersect([
        ResourceTypeSchema,
        Type.Any({ description: 'The type of resource to import.' }),
      ]),
    ),
    mergeStrategy: Type.Optional(
      Type.Intersect([
        MergeStrategySchema,
        Type.Any({ description: 'The action to take when there is a merge conflict.' }),
      ]),
    ),
    importId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The identifier for the specific import job.' }),
      ]),
    ),
    importStatus: Type.Optional(
      Type.Intersect([
        ImportStatusSchema,
        Type.Any({
          description:
            'The status of the import job. If the status is <code>FAILED</code>, you can get the reason for the failure using the <code>GetImport</code> operation.',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'A list of tags added to the imported bot.' }),
      ]),
    ),
    createdDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'A timestamp for the date and time that the import job was requested.',
        }),
      ]),
    ),
  },
  { ref: 'StartImportResponse' },
)

export type StartImportResponse = Static<typeof StartImportResponseSchema>

export const StartMigrationResponseSchema = Type.Object(
  {
    v1BotName: Type.Optional(
      Type.Intersect([
        BotNameSchema,
        Type.Any({
          description: 'The name of the Amazon Lex V1 bot that you are migrating to Amazon Lex V2.',
        }),
      ]),
    ),
    v1BotVersion: Type.Optional(
      Type.Intersect([
        VersionSchema,
        Type.Any({ description: 'The version of the bot to migrate to Amazon Lex V2. ' }),
      ]),
    ),
    v1BotLocale: Type.Optional(
      Type.Intersect([
        LocaleSchema,
        Type.Any({ description: 'The locale used for the Amazon Lex V1 bot. ' }),
      ]),
    ),
    v2BotId: Type.Optional(
      Type.Intersect([
        V2BotIdSchema,
        Type.Any({ description: 'The unique identifier for the Amazon Lex V2 bot. ' }),
      ]),
    ),
    v2BotRole: Type.Optional(
      Type.Intersect([
        IamRoleArnSchema,
        Type.Any({
          description: 'The IAM role that Amazon Lex uses to run the Amazon Lex V2 bot.',
        }),
      ]),
    ),
    migrationId: Type.Optional(
      Type.Intersect([
        MigrationIdSchema,
        Type.Any({
          description: 'The unique identifier that Amazon Lex assigned to the migration.',
        }),
      ]),
    ),
    migrationStrategy: Type.Optional(
      Type.Intersect([
        MigrationStrategySchema,
        Type.Any({ description: 'The strategy used to conduct the migration.' }),
      ]),
    ),
    migrationTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time that the migration started.' }),
      ]),
    ),
  },
  { ref: 'StartMigrationResponse' },
)

export type StartMigrationResponse = Static<typeof StartMigrationResponseSchema>

export const AccessDeniedExceptionSchema = Type.Any({ ref: 'AccessDeniedException' })

export type AccessDeniedException = Static<typeof AccessDeniedExceptionSchema>

export const TagResourceResponseSchema = Type.Object({}, { ref: 'TagResourceResponse' })

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = Type.Object({}, { ref: 'UntagResourceResponse' })

export type UntagResourceResponse = Static<typeof UntagResourceResponseSchema>

export const AliasNameOrListAllSchema = Type.String({
  ref: 'AliasNameOrListAll',
  pattern: '^(-|^([A-Za-z]_?)+$)$',
  minLength: 1,
  maxLength: 100,
})

export type AliasNameOrListAll = Static<typeof AliasNameOrListAllSchema>

export const AmazonResourceNameSchema = Type.String({
  ref: 'AmazonResourceName',
  minLength: 1,
  maxLength: 1011,
})

export type AmazonResourceName = Static<typeof AmazonResourceNameSchema>

export const BlobSchema = Type.String({ ref: 'Blob' })

export type Blob = Static<typeof BlobSchema>

export const BotVersionsSchema = Type.Array(VersionSchema, {
  ref: 'BotVersions',
  minItems: 1,
  maxItems: 5,
})

export type BotVersions = Static<typeof BotVersionsSchema>

export const ConversationLogsRequestSchema = Type.Object(
  {
    logSettings: Type.Intersect([
      LogSettingsRequestListSchema,
      Type.Any({
        description:
          'The settings for your conversation logs. You can log the conversation text, conversation audio, or both.',
      }),
    ]),
    iamRoleArn: Type.Intersect([
      IamRoleArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of an IAM role with permission to write to your CloudWatch Logs for text logs and your S3 bucket for audio logs. If audio encryption is enabled, this role also provides access permission for the AWS KMS key used for encrypting audio logs. For more information, see <a href="https://docs.aws.amazon.com/lex/latest/dg/conversation-logs-role-and-policy.html">Creating an IAM Role and Policy for Conversation Logs</a>.',
      }),
    ]),
  },
  {
    ref: 'ConversationLogsRequest',
    description: 'Provides the settings needed for conversation logs.',
  },
)

export type ConversationLogsRequest = Static<typeof ConversationLogsRequestSchema>

export const CreateBotVersionRequestSchema = Type.Object(
  {
    checksum: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "Identifies a specific revision of the <code>$LATEST</code> version of the bot. If you specify a checksum and the <code>$LATEST</code> version of the bot has a different checksum, a <code>PreconditionFailedException</code> exception is returned and Amazon Lex doesn't publish a new version. If you don't specify a checksum, Amazon Lex publishes the <code>$LATEST</code> version.",
        }),
      ]),
    ),
  },
  { ref: 'CreateBotVersionRequest' },
)

export type CreateBotVersionRequest = Static<typeof CreateBotVersionRequestSchema>

export const CreateIntentVersionRequestSchema = Type.Object(
  {
    checksum: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "Checksum of the <code>$LATEST</code> version of the intent that should be used to create the new version. If you specify a checksum and the <code>$LATEST</code> version of the intent has a different checksum, Amazon Lex returns a <code>PreconditionFailedException</code> exception and doesn't publish a new version. If you don't specify a checksum, Amazon Lex publishes the <code>$LATEST</code> version.",
        }),
      ]),
    ),
  },
  { ref: 'CreateIntentVersionRequest' },
)

export type CreateIntentVersionRequest = Static<typeof CreateIntentVersionRequestSchema>

export const CreateSlotTypeVersionRequestSchema = Type.Object(
  {
    checksum: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "Checksum for the <code>$LATEST</code> version of the slot type that you want to publish. If you specify a checksum and the <code>$LATEST</code> version of the slot type has a different checksum, Amazon Lex returns a <code>PreconditionFailedException</code> exception and doesn't publish the new version. If you don't specify a checksum, Amazon Lex publishes the <code>$LATEST</code> version.",
        }),
      ]),
    ),
  },
  { ref: 'CreateSlotTypeVersionRequest' },
)

export type CreateSlotTypeVersionRequest = Static<typeof CreateSlotTypeVersionRequestSchema>

export const DeleteBotAliasRequestSchema = Type.Object({}, { ref: 'DeleteBotAliasRequest' })

export type DeleteBotAliasRequest = Static<typeof DeleteBotAliasRequestSchema>

export const DeleteBotChannelAssociationRequestSchema = Type.Object(
  {},
  { ref: 'DeleteBotChannelAssociationRequest' },
)

export type DeleteBotChannelAssociationRequest = Static<
  typeof DeleteBotChannelAssociationRequestSchema
>

export const DeleteBotRequestSchema = Type.Object({}, { ref: 'DeleteBotRequest' })

export type DeleteBotRequest = Static<typeof DeleteBotRequestSchema>

export const DeleteBotVersionRequestSchema = Type.Object({}, { ref: 'DeleteBotVersionRequest' })

export type DeleteBotVersionRequest = Static<typeof DeleteBotVersionRequestSchema>

export const DeleteIntentRequestSchema = Type.Object({}, { ref: 'DeleteIntentRequest' })

export type DeleteIntentRequest = Static<typeof DeleteIntentRequestSchema>

export const DeleteIntentVersionRequestSchema = Type.Object(
  {},
  { ref: 'DeleteIntentVersionRequest' },
)

export type DeleteIntentVersionRequest = Static<typeof DeleteIntentVersionRequestSchema>

export const DeleteSlotTypeRequestSchema = Type.Object({}, { ref: 'DeleteSlotTypeRequest' })

export type DeleteSlotTypeRequest = Static<typeof DeleteSlotTypeRequestSchema>

export const DeleteSlotTypeVersionRequestSchema = Type.Object(
  {},
  { ref: 'DeleteSlotTypeVersionRequest' },
)

export type DeleteSlotTypeVersionRequest = Static<typeof DeleteSlotTypeVersionRequestSchema>

export const UserIdSchema = Type.String({ ref: 'UserId', minLength: 2, maxLength: 100 })

export type UserId = Static<typeof UserIdSchema>

export const DeleteUtterancesRequestSchema = Type.Object({}, { ref: 'DeleteUtterancesRequest' })

export type DeleteUtterancesRequest = Static<typeof DeleteUtterancesRequestSchema>

export const GetBotAliasRequestSchema = Type.Object({}, { ref: 'GetBotAliasRequest' })

export type GetBotAliasRequest = Static<typeof GetBotAliasRequestSchema>

export const MaxResultsSchema = Type.Integer({ ref: 'MaxResults', minimum: 1, maximum: 50 })

export type MaxResults = Static<typeof MaxResultsSchema>

export const GetBotAliasesRequestSchema = Type.Object({}, { ref: 'GetBotAliasesRequest' })

export type GetBotAliasesRequest = Static<typeof GetBotAliasesRequestSchema>

export const GetBotChannelAssociationRequestSchema = Type.Object(
  {},
  { ref: 'GetBotChannelAssociationRequest' },
)

export type GetBotChannelAssociationRequest = Static<typeof GetBotChannelAssociationRequestSchema>

export const GetBotChannelAssociationsRequestSchema = Type.Object(
  {},
  { ref: 'GetBotChannelAssociationsRequest' },
)

export type GetBotChannelAssociationsRequest = Static<typeof GetBotChannelAssociationsRequestSchema>

export const GetBotRequestSchema = Type.Object({}, { ref: 'GetBotRequest' })

export type GetBotRequest = Static<typeof GetBotRequestSchema>

export const GetBotVersionsRequestSchema = Type.Object({}, { ref: 'GetBotVersionsRequest' })

export type GetBotVersionsRequest = Static<typeof GetBotVersionsRequestSchema>

export const GetBotsRequestSchema = Type.Object({}, { ref: 'GetBotsRequest' })

export type GetBotsRequest = Static<typeof GetBotsRequestSchema>

export const GetBuiltinIntentRequestSchema = Type.Object({}, { ref: 'GetBuiltinIntentRequest' })

export type GetBuiltinIntentRequest = Static<typeof GetBuiltinIntentRequestSchema>

export const GetBuiltinIntentsRequestSchema = Type.Object({}, { ref: 'GetBuiltinIntentsRequest' })

export type GetBuiltinIntentsRequest = Static<typeof GetBuiltinIntentsRequestSchema>

export const GetBuiltinSlotTypesRequestSchema = Type.Object(
  {},
  { ref: 'GetBuiltinSlotTypesRequest' },
)

export type GetBuiltinSlotTypesRequest = Static<typeof GetBuiltinSlotTypesRequestSchema>

export const GetExportRequestSchema = Type.Object({}, { ref: 'GetExportRequest' })

export type GetExportRequest = Static<typeof GetExportRequestSchema>

export const GetImportRequestSchema = Type.Object({}, { ref: 'GetImportRequest' })

export type GetImportRequest = Static<typeof GetImportRequestSchema>

export const GetIntentRequestSchema = Type.Object({}, { ref: 'GetIntentRequest' })

export type GetIntentRequest = Static<typeof GetIntentRequestSchema>

export const GetIntentVersionsRequestSchema = Type.Object({}, { ref: 'GetIntentVersionsRequest' })

export type GetIntentVersionsRequest = Static<typeof GetIntentVersionsRequestSchema>

export const GetIntentsRequestSchema = Type.Object({}, { ref: 'GetIntentsRequest' })

export type GetIntentsRequest = Static<typeof GetIntentsRequestSchema>

export const GetMigrationRequestSchema = Type.Object({}, { ref: 'GetMigrationRequest' })

export type GetMigrationRequest = Static<typeof GetMigrationRequestSchema>

export const MigrationSortAttributeSchema = Type.Union(
  [Type.Literal('V1_BOT_NAME'), Type.Literal('MIGRATION_DATE_TIME')],
  { ref: 'MigrationSortAttribute' },
)

export type MigrationSortAttribute = Static<typeof MigrationSortAttributeSchema>

export const SortOrderSchema = Type.Union([Type.Literal('ASCENDING'), Type.Literal('DESCENDING')], {
  ref: 'SortOrder',
})

export type SortOrder = Static<typeof SortOrderSchema>

export const GetMigrationsRequestSchema = Type.Object({}, { ref: 'GetMigrationsRequest' })

export type GetMigrationsRequest = Static<typeof GetMigrationsRequestSchema>

export const GetSlotTypeRequestSchema = Type.Object({}, { ref: 'GetSlotTypeRequest' })

export type GetSlotTypeRequest = Static<typeof GetSlotTypeRequestSchema>

export const GetSlotTypeVersionsRequestSchema = Type.Object(
  {},
  { ref: 'GetSlotTypeVersionsRequest' },
)

export type GetSlotTypeVersionsRequest = Static<typeof GetSlotTypeVersionsRequestSchema>

export const GetSlotTypesRequestSchema = Type.Object({}, { ref: 'GetSlotTypesRequest' })

export type GetSlotTypesRequest = Static<typeof GetSlotTypesRequestSchema>

export const StatusTypeSchema = Type.Union([Type.Literal('Detected'), Type.Literal('Missed')], {
  ref: 'StatusType',
})

export type StatusType = Static<typeof StatusTypeSchema>

export const GetUtterancesViewRequestSchema = Type.Object({}, { ref: 'GetUtterancesViewRequest' })

export type GetUtterancesViewRequest = Static<typeof GetUtterancesViewRequestSchema>

export const ListTagsForResourceRequestSchema = Type.Object(
  {},
  { ref: 'ListTagsForResourceRequest' },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const ProcessBehaviorSchema = Type.Union([Type.Literal('SAVE'), Type.Literal('BUILD')], {
  ref: 'ProcessBehavior',
})

export type ProcessBehavior = Static<typeof ProcessBehaviorSchema>

export const PutBotAliasRequestSchema = Type.Object(
  {
    description: Type.Optional(
      Type.Intersect([DescriptionSchema, Type.Any({ description: 'A description of the alias.' })]),
    ),
    botVersion: Type.Intersect([
      VersionSchema,
      Type.Any({ description: 'The version of the bot.' }),
    ]),
    checksum: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>Identifies a specific revision of the <code>$LATEST</code> version.</p> <p>When you create a new bot alias, leave the <code>checksum</code> field blank. If you specify a checksum you get a <code>BadRequestException</code> exception.</p> <p>When you want to update a bot alias, set the <code>checksum</code> field to the checksum of the most recent revision of the <code>$LATEST</code> version. If you don't specify the <code> checksum</code> field, or if the checksum does not match the <code>$LATEST</code> version, you get a <code>PreconditionFailedException</code> exception.</p>",
        }),
      ]),
    ),
    conversationLogs: Type.Optional(
      Type.Intersect([
        ConversationLogsRequestSchema,
        Type.Any({ description: 'Settings for conversation logs for the alias.' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            "A list of tags to add to the bot alias. You can only add tags when you create an alias, you can't use the <code>PutBotAlias</code> operation to update the tags on a bot alias. To update tags, use the <code>TagResource</code> operation.",
        }),
      ]),
    ),
  },
  { ref: 'PutBotAliasRequest' },
)

export type PutBotAliasRequest = Static<typeof PutBotAliasRequestSchema>

export const PutBotRequestSchema = Type.Object(
  {
    description: Type.Optional(
      Type.Intersect([DescriptionSchema, Type.Any({ description: 'A description of the bot.' })]),
    ),
    intents: Type.Optional(
      Type.Intersect([
        IntentListSchema,
        Type.Any({
          description:
            'An array of <code>Intent</code> objects. Each intent represents a command that a user can express. For example, a pizza ordering bot might support an OrderPizza intent. For more information, see <a>how-it-works</a>.',
        }),
      ]),
    ),
    enableModelImprovements: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>Set to <code>true</code> to enable access to natural language understanding improvements. </p> <p>When you set the <code>enableModelImprovements</code> parameter to <code>true</code> you can use the <code>nluIntentConfidenceThreshold</code> parameter to configure confidence scores. For more information, see <a href="https://docs.aws.amazon.com/lex/latest/dg/confidence-scores.html">Confidence Scores</a>.</p> <p>You can only set the <code>enableModelImprovements</code> parameter in certain Regions. If you set the parameter to <code>true</code>, your bot has access to accuracy improvements.</p> <p>The Regions where you can set the <code>enableModelImprovements</code> parameter to <code>true</code> are:</p> <ul> <li> <p>US East (N. Virginia) (us-east-1)</p> </li> <li> <p>US West (Oregon) (us-west-2)</p> </li> <li> <p>Asia Pacific (Sydney) (ap-southeast-2)</p> </li> <li> <p>EU (Ireland) (eu-west-1)</p> </li> </ul> <p>In other Regions, the <code>enableModelImprovements</code> parameter is set to <code>true</code> by default. In these Regions setting the parameter to <code>false</code> throws a <code>ValidationException</code> exception.</p>',
        }),
      ]),
    ),
    nluIntentConfidenceThreshold: Type.Optional(
      Type.Intersect([
        ConfidenceThresholdSchema,
        Type.Any({
          description:
            '<p>Determines the threshold where Amazon Lex will insert the <code>AMAZON.FallbackIntent</code>, <code>AMAZON.KendraSearchIntent</code>, or both when returning alternative intents in a <a href="https://docs.aws.amazon.com/lex/latest/dg/API_runtime_PostContent.html">PostContent</a> or <a href="https://docs.aws.amazon.com/lex/latest/dg/API_runtime_PostText.html">PostText</a> response. <code>AMAZON.FallbackIntent</code> and <code>AMAZON.KendraSearchIntent</code> are only inserted if they are configured for the bot.</p> <p>You must set the <code>enableModelImprovements</code> parameter to <code>true</code> to use confidence scores in the following regions.</p> <ul> <li> <p>US East (N. Virginia) (us-east-1)</p> </li> <li> <p>US West (Oregon) (us-west-2)</p> </li> <li> <p>Asia Pacific (Sydney) (ap-southeast-2)</p> </li> <li> <p>EU (Ireland) (eu-west-1)</p> </li> </ul> <p>In other Regions, the <code>enableModelImprovements</code> parameter is set to <code>true</code> by default.</p> <p>For example, suppose a bot is configured with the confidence threshold of 0.80 and the <code>AMAZON.FallbackIntent</code>. Amazon Lex returns three alternative intents with the following confidence scores: IntentA (0.70), IntentB (0.60), IntentC (0.50). The response from the <code>PostText</code> operation would be:</p> <ul> <li> <p>AMAZON.FallbackIntent</p> </li> <li> <p>IntentA</p> </li> <li> <p>IntentB</p> </li> <li> <p>IntentC</p> </li> </ul>',
        }),
      ]),
    ),
    clarificationPrompt: Type.Optional(
      Type.Intersect([
        PromptSchema,
        Type.Any({
          description:
            '<p>When Amazon Lex doesn\'t understand the user\'s intent, it uses this message to get clarification. To specify how many times Amazon Lex should repeat the clarification prompt, use the <code>maxAttempts</code> field. If Amazon Lex still doesn\'t understand, it sends the message in the <code>abortStatement</code> field. </p> <p>When you create a clarification prompt, make sure that it suggests the correct response from the user. for example, for a bot that orders pizza and drinks, you might create this clarification prompt: "What would you like to do? You can say \'Order a pizza\' or \'Order a drink.\'"</p> <p>If you have defined a fallback intent, it will be invoked if the clarification prompt is repeated the number of times defined in the <code>maxAttempts</code> field. For more information, see <a href="https://docs.aws.amazon.com/lex/latest/dg/built-in-intent-fallback.html"> AMAZON.FallbackIntent</a>.</p> <p>If you don\'t define a clarification prompt, at runtime Amazon Lex will return a 400 Bad Request exception in three cases: </p> <ul> <li> <p>Follow-up prompt - When the user responds to a follow-up prompt but does not provide an intent. For example, in response to a follow-up prompt that says "Would you like anything else today?" the user says "Yes." Amazon Lex will return a 400 Bad Request exception because it does not have a clarification prompt to send to the user to get an intent.</p> </li> <li> <p>Lambda function - When using a Lambda function, you return an <code>ElicitIntent</code> dialog type. Since Amazon Lex does not have a clarification prompt to get an intent from the user, it returns a 400 Bad Request exception.</p> </li> <li> <p>PutSession operation - When using the <code>PutSession</code> operation, you send an <code>ElicitIntent</code> dialog type. Since Amazon Lex does not have a clarification prompt to get an intent from the user, it returns a 400 Bad Request exception.</p> </li> </ul>',
        }),
      ]),
    ),
    abortStatement: Type.Optional(
      Type.Intersect([
        StatementSchema,
        Type.Any({
          description:
            '<p>When Amazon Lex can\'t understand the user\'s input in context, it tries to elicit the information a few times. After that, Amazon Lex sends the message defined in <code>abortStatement</code> to the user, and then cancels the conversation. To set the number of retries, use the <code>valueElicitationPrompt</code> field for the slot type. </p> <p>For example, in a pizza ordering bot, Amazon Lex might ask a user "What type of crust would you like?" If the user\'s response is not one of the expected responses (for example, "thin crust, "deep dish," etc.), Amazon Lex tries to elicit a correct response a few more times. </p> <p>For example, in a pizza ordering application, <code>OrderPizza</code> might be one of the intents. This intent might require the <code>CrustType</code> slot. You specify the <code>valueElicitationPrompt</code> field when you create the <code>CrustType</code> slot.</p> <p>If you have defined a fallback intent the cancel statement will not be sent to the user, the fallback intent is used instead. For more information, see <a href="https://docs.aws.amazon.com/lex/latest/dg/built-in-intent-fallback.html"> AMAZON.FallbackIntent</a>.</p>',
        }),
      ]),
    ),
    idleSessionTTLInSeconds: Type.Optional(
      Type.Intersect([
        SessionTTLSchema,
        Type.Any({
          description:
            "<p>The maximum time in seconds that Amazon Lex retains the data gathered in a conversation.</p> <p>A user interaction session remains active for the amount of time specified. If no conversation occurs during this time, the session expires and Amazon Lex deletes any data provided before the timeout.</p> <p>For example, suppose that a user chooses the OrderPizza intent, but gets sidetracked halfway through placing an order. If the user doesn't complete the order within the specified time, Amazon Lex discards the slot information that it gathered, and the user must start over.</p> <p>If you don't include the <code>idleSessionTTLInSeconds</code> element in a <code>PutBot</code> operation request, Amazon Lex uses the default value. This is also true if the request replaces an existing bot.</p> <p>The default is 300 seconds (5 minutes).</p>",
        }),
      ]),
    ),
    voiceId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Polly voice ID that you want Amazon Lex to use for voice interactions with the user. The locale configured for the voice must match the locale of the bot. For more information, see <a href="https://docs.aws.amazon.com/polly/latest/dg/voicelist.html">Voices in Amazon Polly</a> in the <i>Amazon Polly Developer Guide</i>.',
        }),
      ]),
    ),
    checksum: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>Identifies a specific revision of the <code>$LATEST</code> version.</p> <p>When you create a new bot, leave the <code>checksum</code> field blank. If you specify a checksum you get a <code>BadRequestException</code> exception.</p> <p>When you want to update a bot, set the <code>checksum</code> field to the checksum of the most recent revision of the <code>$LATEST</code> version. If you don't specify the <code> checksum</code> field, or if the checksum does not match the <code>$LATEST</code> version, you get a <code>PreconditionFailedException</code> exception.</p>",
        }),
      ]),
    ),
    processBehavior: Type.Optional(
      Type.Intersect([
        ProcessBehaviorSchema,
        Type.Any({
          description:
            "<p>If you set the <code>processBehavior</code> element to <code>BUILD</code>, Amazon Lex builds the bot so that it can be run. If you set the element to <code>SAVE</code> Amazon Lex saves the bot, but doesn't build it. </p> <p>If you don't specify this value, the default value is <code>BUILD</code>.</p>",
        }),
      ]),
    ),
    locale: Type.Intersect([
      LocaleSchema,
      Type.Any({
        description:
          '<p> Specifies the target locale for the bot. Any intent used in the bot must be compatible with the locale of the bot. </p> <p>The default is <code>en-US</code>.</p>',
      }),
    ]),
    childDirected: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          '<p>For each Amazon Lex bot created with the Amazon Lex Model Building Service, you must specify whether your use of Amazon Lex is related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to the Children\'s Online Privacy Protection Act (COPPA) by specifying <code>true</code> or <code>false</code> in the <code>childDirected</code> field. By specifying <code>true</code> in the <code>childDirected</code> field, you confirm that your use of Amazon Lex <b>is</b> related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA. By specifying <code>false</code> in the <code>childDirected</code> field, you confirm that your use of Amazon Lex <b>is not</b> related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA. You may not specify a default value for the <code>childDirected</code> field that does not accurately reflect whether your use of Amazon Lex is related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA.</p> <p>If your use of Amazon Lex relates to a website, program, or other application that is directed in whole or in part, to children under age 13, you must obtain any required verifiable parental consent under COPPA. For information regarding the use of Amazon Lex in connection with websites, programs, or other applications that are directed or targeted, in whole or in part, to children under age 13, see the <a href="https://aws.amazon.com/lex/faqs#data-security">Amazon Lex FAQ.</a> </p>',
      }),
    ]),
    detectSentiment: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "When set to <code>true</code> user utterances are sent to Amazon Comprehend for sentiment analysis. If you don't specify <code>detectSentiment</code>, the default is <code>false</code>.",
        }),
      ]),
    ),
    createVersion: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "When set to <code>true</code> a new numbered version of the bot is created. This is the same as calling the <code>CreateBotVersion</code> operation. If you don't specify <code>createVersion</code>, the default is <code>false</code>.",
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            "A list of tags to add to the bot. You can only add tags when you create a bot, you can't use the <code>PutBot</code> operation to update the tags on a bot. To update tags, use the <code>TagResource</code> operation.",
        }),
      ]),
    ),
  },
  { ref: 'PutBotRequest' },
)

export type PutBotRequest = Static<typeof PutBotRequestSchema>

export const PutIntentRequestSchema = Type.Object(
  {
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A description of the intent.' }),
      ]),
    ),
    slots: Type.Optional(
      Type.Intersect([
        SlotListSchema,
        Type.Any({
          description:
            'An array of intent slots. At runtime, Amazon Lex elicits required slot values from the user using prompts defined in the slots. For more information, see <a>how-it-works</a>. ',
        }),
      ]),
    ),
    sampleUtterances: Type.Optional(
      Type.Intersect([
        IntentUtteranceListSchema,
        Type.Any({
          description:
            '<p>An array of utterances (strings) that a user might say to signal the intent. For example, "I want {PizzaSize} pizza", "Order {Quantity} {PizzaSize} pizzas". </p> <p>In each utterance, a slot name is enclosed in curly braces. </p>',
        }),
      ]),
    ),
    confirmationPrompt: Type.Optional(
      Type.Intersect([
        PromptSchema,
        Type.Any({
          description:
            '<p>Prompts the user to confirm the intent. This question should have a yes or no answer.</p> <p>Amazon Lex uses this prompt to ensure that the user acknowledges that the intent is ready for fulfillment. For example, with the <code>OrderPizza</code> intent, you might want to confirm that the order is correct before placing it. For other intents, such as intents that simply respond to user questions, you might not need to ask the user for confirmation before providing the information. </p> <note> <p>You you must provide both the <code>rejectionStatement</code> and the <code>confirmationPrompt</code>, or neither.</p> </note>',
        }),
      ]),
    ),
    rejectionStatement: Type.Optional(
      Type.Intersect([
        StatementSchema,
        Type.Any({
          description:
            '<p>When the user answers "no" to the question defined in <code>confirmationPrompt</code>, Amazon Lex responds with this statement to acknowledge that the intent was canceled. </p> <note> <p>You must provide both the <code>rejectionStatement</code> and the <code>confirmationPrompt</code>, or neither.</p> </note>',
        }),
      ]),
    ),
    followUpPrompt: Type.Optional(
      Type.Intersect([
        FollowUpPromptSchema,
        Type.Any({
          description:
            '<p>Amazon Lex uses this prompt to solicit additional activity after fulfilling an intent. For example, after the <code>OrderPizza</code> intent is fulfilled, you might prompt the user to order a drink.</p> <p>The action that Amazon Lex takes depends on the user\'s response, as follows:</p> <ul> <li> <p>If the user says "Yes" it responds with the clarification prompt that is configured for the bot.</p> </li> <li> <p>if the user says "Yes" and continues with an utterance that triggers an intent it starts a conversation for the intent.</p> </li> <li> <p>If the user says "No" it responds with the rejection statement configured for the the follow-up prompt.</p> </li> <li> <p>If it doesn\'t recognize the utterance it repeats the follow-up prompt again.</p> </li> </ul> <p>The <code>followUpPrompt</code> field and the <code>conclusionStatement</code> field are mutually exclusive. You can specify only one. </p>',
        }),
      ]),
    ),
    conclusionStatement: Type.Optional(
      Type.Intersect([
        StatementSchema,
        Type.Any({
          description:
            "<p> The statement that you want Amazon Lex to convey to the user after the intent is successfully fulfilled by the Lambda function. </p> <p>This element is relevant only if you provide a Lambda function in the <code>fulfillmentActivity</code>. If you return the intent to the client application, you can't specify this element.</p> <note> <p>The <code>followUpPrompt</code> and <code>conclusionStatement</code> are mutually exclusive. You can specify only one.</p> </note>",
        }),
      ]),
    ),
    dialogCodeHook: Type.Optional(
      Type.Intersect([
        CodeHookSchema,
        Type.Any({
          description:
            "<p> Specifies a Lambda function to invoke for each user input. You can invoke this Lambda function to personalize user interaction. </p> <p>For example, suppose your bot determines that the user is John. Your Lambda function might retrieve John's information from a backend database and prepopulate some of the values. For example, if you find that John is gluten intolerant, you might set the corresponding intent slot, <code>GlutenIntolerant</code>, to true. You might find John's phone number and set the corresponding session attribute. </p>",
        }),
      ]),
    ),
    fulfillmentActivity: Type.Optional(
      Type.Intersect([
        FulfillmentActivitySchema,
        Type.Any({
          description:
            '<p>Required. Describes how the intent is fulfilled. For example, after a user provides all of the information for a pizza order, <code>fulfillmentActivity</code> defines how the bot places an order with a local pizza store. </p> <p> You might configure Amazon Lex to return all of the intent information to the client application, or direct it to invoke a Lambda function that can process the intent (for example, place an order with a pizzeria). </p>',
        }),
      ]),
    ),
    parentIntentSignature: Type.Optional(
      Type.Intersect([
        BuiltinIntentSignatureSchema,
        Type.Any({
          description:
            'A unique identifier for the built-in intent to base this intent on. To find the signature for an intent, see <a href="https://developer.amazon.com/public/solutions/alexa/alexa-skills-kit/docs/built-in-intent-ref/standard-intents">Standard Built-in Intents</a> in the <i>Alexa Skills Kit</i>.',
        }),
      ]),
    ),
    checksum: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>Identifies a specific revision of the <code>$LATEST</code> version.</p> <p>When you create a new intent, leave the <code>checksum</code> field blank. If you specify a checksum you get a <code>BadRequestException</code> exception.</p> <p>When you want to update a intent, set the <code>checksum</code> field to the checksum of the most recent revision of the <code>$LATEST</code> version. If you don't specify the <code> checksum</code> field, or if the checksum does not match the <code>$LATEST</code> version, you get a <code>PreconditionFailedException</code> exception.</p>",
        }),
      ]),
    ),
    createVersion: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'When set to <code>true</code> a new numbered version of the intent is created. This is the same as calling the <code>CreateIntentVersion</code> operation. If you do not specify <code>createVersion</code>, the default is <code>false</code>.',
        }),
      ]),
    ),
    kendraConfiguration: Type.Optional(
      Type.Intersect([
        KendraConfigurationSchema,
        Type.Any({
          description:
            'Configuration information required to use the <code>AMAZON.KendraSearchIntent</code> intent to connect to an Amazon Kendra index. For more information, see <a href="http://docs.aws.amazon.com/lex/latest/dg/built-in-intent-kendra-search.html"> AMAZON.KendraSearchIntent</a>.',
        }),
      ]),
    ),
    inputContexts: Type.Optional(
      Type.Intersect([
        InputContextListSchema,
        Type.Any({
          description:
            'An array of <code>InputContext</code> objects that lists the contexts that must be active for Amazon Lex to choose the intent in a conversation with the user.',
        }),
      ]),
    ),
    outputContexts: Type.Optional(
      Type.Intersect([
        OutputContextListSchema,
        Type.Any({
          description:
            'An array of <code>OutputContext</code> objects that lists the contexts that the intent activates when the intent is fulfilled.',
        }),
      ]),
    ),
  },
  { ref: 'PutIntentRequest' },
)

export type PutIntentRequest = Static<typeof PutIntentRequestSchema>

export const PutSlotTypeRequestSchema = Type.Object(
  {
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A description of the slot type.' }),
      ]),
    ),
    enumerationValues: Type.Optional(
      Type.Intersect([
        EnumerationValuesSchema,
        Type.Any({
          description:
            "<p>A list of <code>EnumerationValue</code> objects that defines the values that the slot type can take. Each value can have a list of <code>synonyms</code>, which are additional values that help train the machine learning model about the values that it resolves for a slot. </p> <p>A regular expression slot type doesn't require enumeration values. All other slot types require a list of enumeration values.</p> <p>When Amazon Lex resolves a slot value, it generates a resolution list that contains up to five possible values for the slot. If you are using a Lambda function, this resolution list is passed to the function. If you are not using a Lambda function you can choose to return the value that the user entered or the first value in the resolution list as the slot value. The <code>valueSelectionStrategy</code> field indicates the option to use. </p>",
        }),
      ]),
    ),
    checksum: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>Identifies a specific revision of the <code>$LATEST</code> version.</p> <p>When you create a new slot type, leave the <code>checksum</code> field blank. If you specify a checksum you get a <code>BadRequestException</code> exception.</p> <p>When you want to update a slot type, set the <code>checksum</code> field to the checksum of the most recent revision of the <code>$LATEST</code> version. If you don't specify the <code> checksum</code> field, or if the checksum does not match the <code>$LATEST</code> version, you get a <code>PreconditionFailedException</code> exception.</p>",
        }),
      ]),
    ),
    valueSelectionStrategy: Type.Optional(
      Type.Intersect([
        SlotValueSelectionStrategySchema,
        Type.Any({
          description:
            "<p>Determines the slot resolution strategy that Amazon Lex uses to return slot type values. The field can be set to one of the following values:</p> <ul> <li> <p> <code>ORIGINAL_VALUE</code> - Returns the value entered by the user, if the user value is similar to the slot value.</p> </li> <li> <p> <code>TOP_RESOLUTION</code> - If there is a resolution list for the slot, return the first value in the resolution list as the slot type value. If there is no resolution list, null is returned.</p> </li> </ul> <p>If you don't specify the <code>valueSelectionStrategy</code>, the default is <code>ORIGINAL_VALUE</code>.</p>",
        }),
      ]),
    ),
    createVersion: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'When set to <code>true</code> a new numbered version of the slot type is created. This is the same as calling the <code>CreateSlotTypeVersion</code> operation. If you do not specify <code>createVersion</code>, the default is <code>false</code>.',
        }),
      ]),
    ),
    parentSlotTypeSignature: Type.Optional(
      Type.Intersect([
        CustomOrBuiltinSlotTypeNameSchema,
        Type.Any({
          description:
            '<p>The built-in slot type used as the parent of the slot type. When you define a parent slot type, the new slot type has all of the same configuration as the parent.</p> <p>Only <code>AMAZON.AlphaNumeric</code> is supported.</p>',
        }),
      ]),
    ),
    slotTypeConfigurations: Type.Optional(
      Type.Intersect([
        SlotTypeConfigurationsSchema,
        Type.Any({
          description:
            'Configuration information that extends the parent built-in slot type. The configuration is added to the settings for the parent slot type.',
        }),
      ]),
    ),
  },
  { ref: 'PutSlotTypeRequest' },
)

export type PutSlotTypeRequest = Static<typeof PutSlotTypeRequestSchema>

export const StartImportRequestSchema = Type.Object(
  {
    payload: Type.Intersect([
      BlobSchema,
      Type.Any({
        description:
          'A zip archive in binary format. The archive should contain one file, a JSON file containing the resource to import. The resource should match the type specified in the <code>resourceType</code> field.',
      }),
    ]),
    resourceType: Type.Intersect([
      ResourceTypeSchema,
      Type.Any({
        description:
          '<p>Specifies the type of resource to export. Each resource also exports any resources that it depends on. </p> <ul> <li> <p>A bot exports dependent intents.</p> </li> <li> <p>An intent exports dependent slot types.</p> </li> </ul>',
      }),
    ]),
    mergeStrategy: Type.Intersect([
      MergeStrategySchema,
      Type.Any({
        description:
          '<p>Specifies the action that the <code>StartImport</code> operation should take when there is an existing resource with the same name.</p> <ul> <li> <p>FAIL_ON_CONFLICT - The import operation is stopped on the first conflict between a resource in the import file and an existing resource. The name of the resource causing the conflict is in the <code>failureReason</code> field of the response to the <code>GetImport</code> operation.</p> <p>OVERWRITE_LATEST - The import operation proceeds even if there is a conflict with an existing resource. The $LASTEST version of the existing resource is overwritten with the data from the import file.</p> </li> </ul>',
      }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            "A list of tags to add to the imported bot. You can only add tags when you import a bot, you can't add tags to an intent or slot type.",
        }),
      ]),
    ),
  },
  { ref: 'StartImportRequest' },
)

export type StartImportRequest = Static<typeof StartImportRequestSchema>

export const V2BotNameSchema = Type.String({
  ref: 'V2BotName',
  pattern: '^([0-9a-zA-Z][_-]?)+$',
  minLength: 1,
  maxLength: 100,
})

export type V2BotName = Static<typeof V2BotNameSchema>

export const StartMigrationRequestSchema = Type.Object(
  {
    v1BotName: Type.Intersect([
      BotNameSchema,
      Type.Any({
        description: 'The name of the Amazon Lex V1 bot that you are migrating to Amazon Lex V2.',
      }),
    ]),
    v1BotVersion: Type.Intersect([
      VersionSchema,
      Type.Any({
        description:
          'The version of the bot to migrate to Amazon Lex V2. You can migrate the <code>$LATEST</code> version as well as any numbered version.',
      }),
    ]),
    v2BotName: Type.Intersect([
      V2BotNameSchema,
      Type.Any({
        description:
          "<p>The name of the Amazon Lex V2 bot that you are migrating the Amazon Lex V1 bot to. </p> <ul> <li> <p>If the Amazon Lex V2 bot doesn't exist, you must use the <code>CREATE_NEW</code> migration strategy.</p> </li> <li> <p>If the Amazon Lex V2 bot exists, you must use the <code>UPDATE_EXISTING</code> migration strategy to change the contents of the Amazon Lex V2 bot.</p> </li> </ul>",
      }),
    ]),
    v2BotRole: Type.Intersect([
      IamRoleArnSchema,
      Type.Any({ description: 'The IAM role that Amazon Lex uses to run the Amazon Lex V2 bot.' }),
    ]),
    migrationStrategy: Type.Intersect([
      MigrationStrategySchema,
      Type.Any({
        description:
          "<p>The strategy used to conduct the migration.</p> <ul> <li> <p> <code>CREATE_NEW</code> - Creates a new Amazon Lex V2 bot and migrates the Amazon Lex V1 bot to the new bot.</p> </li> <li> <p> <code>UPDATE_EXISTING</code> - Overwrites the existing Amazon Lex V2 bot metadata and the locale being migrated. It doesn't change any other locales in the Amazon Lex V2 bot. If the locale doesn't exist, a new locale is created in the Amazon Lex V2 bot.</p> </li> </ul>",
      }),
    ]),
  },
  { ref: 'StartMigrationRequest' },
)

export type StartMigrationRequest = Static<typeof StartMigrationRequestSchema>

export const TagKeyListSchema = Type.Array(TagKeySchema, {
  ref: 'TagKeyList',
  minItems: 0,
  maxItems: 200,
})

export type TagKeyList = Static<typeof TagKeyListSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    tags: Type.Intersect([
      TagListSchema,
      Type.Any({
        description:
          'A list of tag keys to add to the resource. If a tag key already exists, the existing value is replaced with the new value.',
      }),
    ]),
  },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = Type.Object({}, { ref: 'UntagResourceRequest' })

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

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
