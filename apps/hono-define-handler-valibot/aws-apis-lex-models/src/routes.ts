import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const BotNameSchema = v.pipe(
  v.string(),
  v.regex(/^([A-Za-z]_?)+$/),
  v.minCodePoints(2),
  v.maxCodePoints(50),
)

export type BotName = v.InferOutput<typeof BotNameSchema>

export const DescriptionSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(200))

export type Description = v.InferOutput<typeof DescriptionSchema>

export const IntentNameSchema = v.pipe(
  v.string(),
  v.regex(/^([A-Za-z]_?)+$/),
  v.minCodePoints(1),
  v.maxCodePoints(100),
)

export type IntentName = v.InferOutput<typeof IntentNameSchema>

export const VersionSchema = v.pipe(
  v.string(),
  v.regex(/\$LATEST|[0-9]+/),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type Version = v.InferOutput<typeof VersionSchema>

export const IntentSchema = v.pipe(
  v.object({
    intentName: v.intersect([
      IntentNameSchema,
      v.pipe(v.any(), v.description('The name of the intent.')),
    ]),
    intentVersion: v.intersect([
      VersionSchema,
      v.pipe(v.any(), v.description('The version of the intent.')),
    ]),
  }),
  v.description('Identifies the specific version of an intent.'),
)

export type Intent = v.InferOutput<typeof IntentSchema>

export const IntentListSchema = v.array(IntentSchema)

export type IntentList = v.InferOutput<typeof IntentListSchema>

export const ContentTypeSchema = v.picklist(['PlainText', 'SSML', 'CustomPayload'])

export type ContentType = v.InferOutput<typeof ContentTypeSchema>

export const ContentStringSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1000))

export type ContentString = v.InferOutput<typeof ContentStringSchema>

export const GroupNumberSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(5))

export type GroupNumber = v.InferOutput<typeof GroupNumberSchema>

export const MessageSchema = v.pipe(
  v.object({
    contentType: v.intersect([
      ContentTypeSchema,
      v.pipe(v.any(), v.description('The content type of the message string.')),
    ]),
    content: v.intersect([
      ContentStringSchema,
      v.pipe(v.any(), v.description('The text of the message.')),
    ]),
    groupNumber: v.optional(
      v.intersect([
        GroupNumberSchema,
        v.pipe(
          v.any(),
          v.description(
            'Identifies the message group that the message belongs to. When a group is assigned to a message, Amazon Lex returns one message from each group in the response.',
          ),
        ),
      ]),
    ),
  }),
  v.description('The message object that provides the message text and its type.'),
)

export type Message = v.InferOutput<typeof MessageSchema>

export const MessageListSchema = v.pipe(v.array(MessageSchema), v.minLength(1), v.maxLength(15))

export type MessageList = v.InferOutput<typeof MessageListSchema>

export const PromptMaxAttemptsSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(5))

export type PromptMaxAttempts = v.InferOutput<typeof PromptMaxAttemptsSchema>

export const ResponseCardSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50000))

export type ResponseCard = v.InferOutput<typeof ResponseCardSchema>

export const PromptSchema = v.pipe(
  v.object({
    messages: v.intersect([
      MessageListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects, each of which provides a message string and its type. You can specify the message string in plain text or in Speech Synthesis Markup Language (SSML).',
        ),
      ),
    ]),
    maxAttempts: v.intersect([
      PromptMaxAttemptsSchema,
      v.pipe(v.any(), v.description('The number of times to prompt the user for information.')),
    ]),
    responseCard: v.optional(
      v.intersect([
        ResponseCardSchema,
        v.pipe(
          v.any(),
          v.description(
            'A response card. Amazon Lex uses this prompt at runtime, in the <code>PostText</code> API response. It substitutes session attributes and slot values for placeholders in the response card. For more information, see <a>ex-resp-card</a>. ',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Obtains information from the user. To define a prompt, provide one or more messages and specify the number of attempts to get information from the user. If you provide more than one message, Amazon Lex chooses one of the messages to use to prompt the user. For more information, see <a>how-it-works</a>.',
  ),
)

export type Prompt = v.InferOutput<typeof PromptSchema>

export const StatementSchema = v.pipe(
  v.object({
    messages: v.intersect([
      MessageListSchema,
      v.pipe(v.any(), v.description('A collection of message objects.')),
    ]),
    responseCard: v.optional(
      v.intersect([
        ResponseCardSchema,
        v.pipe(
          v.any(),
          v.description(
            ' At runtime, if the client is using the <a href="http://docs.aws.amazon.com/lex/latest/dg/API_runtime_PostText.html">PostText</a> API, Amazon Lex includes the response card in the response. It substitutes all of the session attributes and slot values for placeholders in the response card. ',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'A collection of messages that convey information to the user. At runtime, Amazon Lex selects the message to convey. ',
  ),
)

export type Statement = v.InferOutput<typeof StatementSchema>

export const StatusSchema = v.picklist([
  'BUILDING',
  'READY',
  'READY_BASIC_TESTING',
  'FAILED',
  'NOT_BUILT',
])

export type Status = v.InferOutput<typeof StatusSchema>

export const StringSchema = v.string()

export type String = v.InferOutput<typeof StringSchema>

export const TimestampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const SessionTTLSchema = v.pipe(v.number(), v.integer(), v.minValue(60), v.maxValue(86400))

export type SessionTTL = v.InferOutput<typeof SessionTTLSchema>

export const LocaleSchema = v.picklist([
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

export type Locale = v.InferOutput<typeof LocaleSchema>

export const BooleanSchema = v.boolean()

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const CreateBotVersionResponseSchema = v.partial(
  v.object({
    name: v.intersect([BotNameSchema, v.pipe(v.any(), v.description('The name of the bot.'))]),
    description: v.intersect([
      DescriptionSchema,
      v.pipe(v.any(), v.description('A description of the bot.')),
    ]),
    intents: v.intersect([
      IntentListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of <code>Intent</code> objects. For more information, see <a>PutBot</a>.',
        ),
      ),
    ]),
    clarificationPrompt: v.intersect([
      PromptSchema,
      v.pipe(
        v.any(),
        v.description(
          "The message that Amazon Lex uses when it doesn't understand the user's request. For more information, see <a>PutBot</a>. ",
        ),
      ),
    ]),
    abortStatement: v.intersect([
      StatementSchema,
      v.pipe(
        v.any(),
        v.description(
          'The message that Amazon Lex uses to cancel a conversation. For more information, see <a>PutBot</a>.',
        ),
      ),
    ]),
    status: v.intersect([
      StatusSchema,
      v.pipe(
        v.any(),
        v.description(
          " When you send a request to create or update a bot, Amazon Lex sets the <code>status</code> response element to <code>BUILDING</code>. After Amazon Lex builds the bot, it sets <code>status</code> to <code>READY</code>. If Amazon Lex can't build the bot, it sets <code>status</code> to <code>FAILED</code>. Amazon Lex returns the reason for the failure in the <code>failureReason</code> response element. ",
        ),
      ),
    ]),
    failureReason: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'If <code>status</code> is <code>FAILED</code>, Amazon Lex provides the reason that it failed to build the bot.',
        ),
      ),
    ]),
    lastUpdatedDate: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description('The date when the <code>$LATEST</code> version of this bot was updated. '),
      ),
    ]),
    createdDate: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The date when the bot version was created.')),
    ]),
    idleSessionTTLInSeconds: v.intersect([
      SessionTTLSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum time in seconds that Amazon Lex retains the data gathered in a conversation. For more information, see <a>PutBot</a>.',
        ),
      ),
    ]),
    voiceId: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Polly voice ID that Amazon Lex uses for voice interactions with the user.',
        ),
      ),
    ]),
    checksum: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('Checksum identifying the version of the bot that was created.'),
      ),
    ]),
    version: v.intersect([
      VersionSchema,
      v.pipe(v.any(), v.description('The version of the bot. ')),
    ]),
    locale: v.intersect([
      LocaleSchema,
      v.pipe(v.any(), v.description(' Specifies the target locale for the bot. ')),
    ]),
    childDirected: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>For each Amazon Lex bot created with the Amazon Lex Model Building Service, you must specify whether your use of Amazon Lex is related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to the Children\'s Online Privacy Protection Act (COPPA) by specifying <code>true</code> or <code>false</code> in the <code>childDirected</code> field. By specifying <code>true</code> in the <code>childDirected</code> field, you confirm that your use of Amazon Lex <b>is</b> related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA. By specifying <code>false</code> in the <code>childDirected</code> field, you confirm that your use of Amazon Lex <b>is not</b> related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA. You may not specify a default value for the <code>childDirected</code> field that does not accurately reflect whether your use of Amazon Lex is related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA.</p> <p>If your use of Amazon Lex relates to a website, program, or other application that is directed in whole or in part, to children under age 13, you must obtain any required verifiable parental consent under COPPA. For information regarding the use of Amazon Lex in connection with websites, programs, or other applications that are directed or targeted, in whole or in part, to children under age 13, see the <a href="https://aws.amazon.com/lex/faqs#data-security">Amazon Lex FAQ.</a> </p>',
        ),
      ),
    ]),
    enableModelImprovements: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'Indicates whether the bot uses accuracy improvements. <code>true</code> indicates that the bot is using the improvements, otherwise, <code>false</code>.',
        ),
      ),
    ]),
    detectSentiment: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'Indicates whether utterances entered by the user should be sent to Amazon Comprehend for sentiment analysis.',
        ),
      ),
    ]),
  }),
)

export type CreateBotVersionResponse = v.InferOutput<typeof CreateBotVersionResponseSchema>

export const NotFoundExceptionSchema = v.any()

export type NotFoundException = v.InferOutput<typeof NotFoundExceptionSchema>

export const ConflictExceptionSchema = v.any()

export type ConflictException = v.InferOutput<typeof ConflictExceptionSchema>

export const LimitExceededExceptionSchema = v.any()

export type LimitExceededException = v.InferOutput<typeof LimitExceededExceptionSchema>

export const InternalFailureExceptionSchema = v.any()

export type InternalFailureException = v.InferOutput<typeof InternalFailureExceptionSchema>

export const BadRequestExceptionSchema = v.any()

export type BadRequestException = v.InferOutput<typeof BadRequestExceptionSchema>

export const PreconditionFailedExceptionSchema = v.any()

export type PreconditionFailedException = v.InferOutput<typeof PreconditionFailedExceptionSchema>

export const SlotNameSchema = v.pipe(
  v.string(),
  v.regex(/^([A-Za-z](-|_|.)?)+$/),
  v.minCodePoints(1),
  v.maxCodePoints(100),
)

export type SlotName = v.InferOutput<typeof SlotNameSchema>

export const SlotConstraintSchema = v.picklist(['Required', 'Optional'])

export type SlotConstraint = v.InferOutput<typeof SlotConstraintSchema>

export const CustomOrBuiltinSlotTypeNameSchema = v.pipe(
  v.string(),
  v.regex(/^((AMAZON\.)_?|[A-Za-z]_?)+/),
  v.minCodePoints(1),
  v.maxCodePoints(100),
)

export type CustomOrBuiltinSlotTypeName = v.InferOutput<typeof CustomOrBuiltinSlotTypeNameSchema>

export const PrioritySchema = v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100))

export type Priority = v.InferOutput<typeof PrioritySchema>

export const UtteranceSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200))

export type Utterance = v.InferOutput<typeof UtteranceSchema>

export const SlotUtteranceListSchema = v.pipe(
  v.array(UtteranceSchema),
  v.minLength(0),
  v.maxLength(10),
)

export type SlotUtteranceList = v.InferOutput<typeof SlotUtteranceListSchema>

export const ObfuscationSettingSchema = v.picklist(['NONE', 'DEFAULT_OBFUSCATION'])

export type ObfuscationSetting = v.InferOutput<typeof ObfuscationSettingSchema>

export const SlotDefaultValueStringSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(202),
)

export type SlotDefaultValueString = v.InferOutput<typeof SlotDefaultValueStringSchema>

export const SlotDefaultValueSchema = v.pipe(
  v.object({
    defaultValue: v.intersect([
      SlotDefaultValueStringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The default value for the slot. You can specify one of the following:</p> <ul> <li> <p> <code>#context-name.slot-name</code> - The slot value "slot-name" in the context "context-name."</p> </li> <li> <p> <code>{attribute}</code> - The slot value of the session attribute "attribute."</p> </li> <li> <p> <code>\'value\'</code> - The discrete value "value."</p> </li> </ul>',
        ),
      ),
    ]),
  }),
  v.description('A default value for a slot.'),
)

export type SlotDefaultValue = v.InferOutput<typeof SlotDefaultValueSchema>

export const SlotDefaultValueListSchema = v.pipe(
  v.array(SlotDefaultValueSchema),
  v.minLength(0),
  v.maxLength(10),
)

export type SlotDefaultValueList = v.InferOutput<typeof SlotDefaultValueListSchema>

export const SlotDefaultValueSpecSchema = v.pipe(
  v.object({
    defaultValueList: v.intersect([
      SlotDefaultValueListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The default values for a slot. You can specify more than one default. For example, you can specify a default value to use from a matching context variable, a session attribute, or a fixed value.</p> <p>The default value chosen is selected based on the order that you specify them in the list. For example, if you specify a context variable and a fixed value in that order, Amazon Lex uses the context variable if it is available, else it uses the fixed value.</p>',
        ),
      ),
    ]),
  }),
  v.description(
    "Contains the default values for a slot. Default values are used when Amazon Lex hasn't determined a value for a slot.",
  ),
)

export type SlotDefaultValueSpec = v.InferOutput<typeof SlotDefaultValueSpecSchema>

export const SlotSchema = v.pipe(
  v.object({
    name: v.intersect([SlotNameSchema, v.pipe(v.any(), v.description('The name of the slot.'))]),
    description: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('A description of the slot.')),
      ]),
    ),
    slotConstraint: v.intersect([
      SlotConstraintSchema,
      v.pipe(v.any(), v.description('Specifies whether the slot is required or optional. ')),
    ]),
    slotType: v.optional(
      v.intersect([
        CustomOrBuiltinSlotTypeNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of the slot, either a custom slot type that you defined or one of the built-in slot types.',
          ),
        ),
      ]),
    ),
    slotTypeVersion: v.optional(
      v.intersect([VersionSchema, v.pipe(v.any(), v.description('The version of the slot type.'))]),
    ),
    valueElicitationPrompt: v.optional(
      v.intersect([
        PromptSchema,
        v.pipe(
          v.any(),
          v.description('The prompt that Amazon Lex uses to elicit the slot value from the user.'),
        ),
      ]),
    ),
    priority: v.optional(
      v.intersect([
        PrioritySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> Directs Amazon Lex the order in which to elicit this slot value from the user. For example, if the intent has two slots with priorities 1 and 2, AWS Amazon Lex first elicits a value for the slot with priority 1.</p> <p>If multiple slots share the same priority, the order in which Amazon Lex elicits values is arbitrary.</p>',
          ),
        ),
      ]),
    ),
    sampleUtterances: v.optional(
      v.intersect([
        SlotUtteranceListSchema,
        v.pipe(
          v.any(),
          v.description(
            ' If you know a specific pattern with which users might respond to an Amazon Lex request for a slot value, you can provide those utterances to improve accuracy. This is optional. In most cases, Amazon Lex is capable of understanding user utterances. ',
          ),
        ),
      ]),
    ),
    responseCard: v.optional(
      v.intersect([
        ResponseCardSchema,
        v.pipe(
          v.any(),
          v.description(
            ' A set of possible responses for the slot type used by text-based clients. A user chooses an option from the response card, instead of using text to reply. ',
          ),
        ),
      ]),
    ),
    obfuscationSetting: v.optional(
      v.intersect([
        ObfuscationSettingSchema,
        v.pipe(
          v.any(),
          v.description(
            'Determines whether a slot is obfuscated in conversation logs and stored utterances. When you obfuscate a slot, the value is replaced by the slot name in curly braces ({}). For example, if the slot name is "full_name", obfuscated values are replaced with "{full_name}". For more information, see <a href="https://docs.aws.amazon.com/lex/latest/dg/how-obfuscate.html"> Slot Obfuscation </a>. ',
          ),
        ),
      ]),
    ),
    defaultValueSpec: v.optional(
      v.intersect([
        SlotDefaultValueSpecSchema,
        v.pipe(
          v.any(),
          v.description(
            "A list of default values for the slot. Default values are used when Amazon Lex hasn't determined a value for a slot. You can specify default values from context variables, session attributes, and defined values.",
          ),
        ),
      ]),
    ),
  }),
  v.description('Identifies the version of a specific slot.'),
)

export type Slot = v.InferOutput<typeof SlotSchema>

export const SlotListSchema = v.pipe(v.array(SlotSchema), v.minLength(0), v.maxLength(100))

export type SlotList = v.InferOutput<typeof SlotListSchema>

export const IntentUtteranceListSchema = v.pipe(
  v.array(UtteranceSchema),
  v.minLength(0),
  v.maxLength(1500),
)

export type IntentUtteranceList = v.InferOutput<typeof IntentUtteranceListSchema>

export const FollowUpPromptSchema = v.pipe(
  v.object({
    prompt: v.intersect([
      PromptSchema,
      v.pipe(v.any(), v.description('Prompts for information from the user. ')),
    ]),
    rejectionStatement: v.intersect([
      StatementSchema,
      v.pipe(
        v.any(),
        v.description(
          'If the user answers "no" to the question defined in the <code>prompt</code> field, Amazon Lex responds with this statement to acknowledge that the intent was canceled. ',
        ),
      ),
    ]),
  }),
  v.description(
    'A prompt for additional activity after an intent is fulfilled. For example, after the <code>OrderPizza</code> intent is fulfilled, you might prompt the user to find out whether the user wants to order drinks.',
  ),
)

export type FollowUpPrompt = v.InferOutput<typeof FollowUpPromptSchema>

export const LambdaARNSchema = v.pipe(
  v.string(),
  v.regex(
    /arn:aws[a-zA-Z-]*:lambda:[a-z]+-[a-z]+(-[a-z]+)*-[0-9]:[0-9]{12}:function:[a-zA-Z0-9-_]+(\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})?(:[a-zA-Z0-9-_]+)?/,
  ),
  v.minCodePoints(20),
  v.maxCodePoints(2048),
)

export type LambdaARN = v.InferOutput<typeof LambdaARNSchema>

export const MessageVersionSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(5))

export type MessageVersion = v.InferOutput<typeof MessageVersionSchema>

export const CodeHookSchema = v.pipe(
  v.object({
    uri: v.intersect([
      LambdaARNSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the Lambda function.')),
    ]),
    messageVersion: v.intersect([
      MessageVersionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The version of the request-response that you want Amazon Lex to use to invoke your Lambda function. For more information, see <a>using-lambda</a>.',
        ),
      ),
    ]),
  }),
  v.description(
    "Specifies a Lambda function that verifies requests to a bot or fulfills the user's request to a bot..",
  ),
)

export type CodeHook = v.InferOutput<typeof CodeHookSchema>

export const FulfillmentActivityTypeSchema = v.picklist(['ReturnIntent', 'CodeHook'])

export type FulfillmentActivityType = v.InferOutput<typeof FulfillmentActivityTypeSchema>

export const FulfillmentActivitySchema = v.pipe(
  v.object({
    type: v.intersect([
      FulfillmentActivityTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          ' How the intent should be fulfilled, either by running a Lambda function or by returning the slot data to the client application. ',
        ),
      ),
    ]),
    codeHook: v.optional(
      v.intersect([
        CodeHookSchema,
        v.pipe(
          v.any(),
          v.description(
            ' A description of the Lambda function that is run to fulfill the intent. ',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    '<p> Describes how the intent is fulfilled after the user provides all of the information required for the intent. You can provide a Lambda function to process the intent, or you can return the intent information to the client application. We recommend that you use a Lambda function so that the relevant logic lives in the Cloud and limit the client-side code primarily to presentation. If you need to update the logic, you only update the Lambda function; you don\'t need to upgrade your client application. </p> <p>Consider the following examples:</p> <ul> <li> <p>In a pizza ordering application, after the user provides all of the information for placing an order, you use a Lambda function to place an order with a pizzeria. </p> </li> <li> <p>In a gaming application, when a user says "pick up a rock," this information must go back to the client application so that it can perform the operation and update the graphics. In this case, you want Amazon Lex to return the intent data to the client. </p> </li> </ul>',
  ),
)

export type FulfillmentActivity = v.InferOutput<typeof FulfillmentActivitySchema>

export const BuiltinIntentSignatureSchema = v.string()

export type BuiltinIntentSignature = v.InferOutput<typeof BuiltinIntentSignatureSchema>

export const KendraIndexArnSchema = v.pipe(
  v.string(),
  v.regex(/arn:aws:kendra:[a-z]+-[a-z]+-[0-9]:[0-9]{12}:index\/[a-zA-Z0-9][a-zA-Z0-9_-]*/),
  v.minCodePoints(20),
  v.maxCodePoints(2048),
)

export type KendraIndexArn = v.InferOutput<typeof KendraIndexArnSchema>

export const QueryFilterStringSchema = v.pipe(v.string(), v.minCodePoints(0))

export type QueryFilterString = v.InferOutput<typeof QueryFilterStringSchema>

export const RoleArnSchema = v.pipe(
  v.string(),
  v.regex(/arn:aws:iam::[0-9]{12}:role\/.*/),
  v.minCodePoints(20),
  v.maxCodePoints(2048),
)

export type RoleArn = v.InferOutput<typeof RoleArnSchema>

export const KendraConfigurationSchema = v.pipe(
  v.object({
    kendraIndex: v.intersect([
      KendraIndexArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the Amazon Kendra index that you want the AMAZON.KendraSearchIntent intent to search. The index must be in the same account and Region as the Amazon Lex bot. If the Amazon Kendra index does not exist, you get an exception when you call the <code>PutIntent</code> operation.',
        ),
      ),
    ]),
    queryFilterString: v.optional(
      v.intersect([
        QueryFilterStringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A query filter that Amazon Lex sends to Amazon Kendra to filter the response from the query. The filter is in the format defined by Amazon Kendra. For more information, see <a href="http://docs.aws.amazon.com/kendra/latest/dg/filtering.html">Filtering queries</a>.</p> <p>You can override this filter string with a new filter string at runtime.</p>',
          ),
        ),
      ]),
    ),
    role: v.intersect([
      RoleArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of an IAM role that has permission to search the Amazon Kendra index. The role must be in the same account and Region as the Amazon Lex bot. If the role does not exist, you get an exception when you call the <code>PutIntent</code> operation.',
        ),
      ),
    ]),
  }),
  v.description(
    'Provides configuration information for the AMAZON.KendraSearchIntent intent. When you use this intent, Amazon Lex searches the specified Amazon Kendra index and returns documents from the index that match the user\'s utterance. For more information, see <a href="http://docs.aws.amazon.com/lex/latest/dg/built-in-intent-kendra-search.html"> AMAZON.KendraSearchIntent</a>.',
  ),
)

export type KendraConfiguration = v.InferOutput<typeof KendraConfigurationSchema>

export const InputContextNameSchema = v.pipe(
  v.string(),
  v.regex(/^([A-Za-z]_?)+$/),
  v.minCodePoints(1),
  v.maxCodePoints(100),
)

export type InputContextName = v.InferOutput<typeof InputContextNameSchema>

export const InputContextSchema = v.pipe(
  v.object({
    name: v.intersect([
      InputContextNameSchema,
      v.pipe(v.any(), v.description('The name of the context.')),
    ]),
  }),
  v.description(
    'The name of a context that must be active for an intent to be selected by Amazon Lex.',
  ),
)

export type InputContext = v.InferOutput<typeof InputContextSchema>

export const InputContextListSchema = v.pipe(
  v.array(InputContextSchema),
  v.minLength(0),
  v.maxLength(5),
)

export type InputContextList = v.InferOutput<typeof InputContextListSchema>

export const OutputContextNameSchema = v.pipe(
  v.string(),
  v.regex(/^([A-Za-z]_?)+$/),
  v.minCodePoints(1),
  v.maxCodePoints(100),
)

export type OutputContextName = v.InferOutput<typeof OutputContextNameSchema>

export const ContextTimeToLiveInSecondsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(5),
  v.maxValue(86400),
)

export type ContextTimeToLiveInSeconds = v.InferOutput<typeof ContextTimeToLiveInSecondsSchema>

export const ContextTurnsToLiveSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(20),
)

export type ContextTurnsToLive = v.InferOutput<typeof ContextTurnsToLiveSchema>

export const OutputContextSchema = v.pipe(
  v.object({
    name: v.intersect([
      OutputContextNameSchema,
      v.pipe(v.any(), v.description('The name of the context.')),
    ]),
    timeToLiveInSeconds: v.intersect([
      ContextTimeToLiveInSecondsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The number of seconds that the context should be active after it is first sent in a <code>PostContent</code> or <code>PostText</code> response. You can set the value between 5 and 86,400 seconds (24 hours).',
        ),
      ),
    ]),
    turnsToLive: v.intersect([
      ContextTurnsToLiveSchema,
      v.pipe(
        v.any(),
        v.description(
          'The number of conversation turns that the context should be active. A conversation turn is one <code>PostContent</code> or <code>PostText</code> request and the corresponding response from Amazon Lex.',
        ),
      ),
    ]),
  }),
  v.description('The specification of an output context that is set when an intent is fulfilled.'),
)

export type OutputContext = v.InferOutput<typeof OutputContextSchema>

export const OutputContextListSchema = v.pipe(
  v.array(OutputContextSchema),
  v.minLength(0),
  v.maxLength(10),
)

export type OutputContextList = v.InferOutput<typeof OutputContextListSchema>

export const CreateIntentVersionResponseSchema = v.partial(
  v.object({
    name: v.intersect([
      IntentNameSchema,
      v.pipe(v.any(), v.description('The name of the intent.')),
    ]),
    description: v.intersect([
      DescriptionSchema,
      v.pipe(v.any(), v.description('A description of the intent.')),
    ]),
    slots: v.intersect([
      SlotListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of slot types that defines the information required to fulfill the intent.',
        ),
      ),
    ]),
    sampleUtterances: v.intersect([
      IntentUtteranceListSchema,
      v.pipe(v.any(), v.description('An array of sample utterances configured for the intent. ')),
    ]),
    confirmationPrompt: v.intersect([
      PromptSchema,
      v.pipe(
        v.any(),
        v.description(
          "If defined, the prompt that Amazon Lex uses to confirm the user's intent before fulfilling it. ",
        ),
      ),
    ]),
    rejectionStatement: v.intersect([
      StatementSchema,
      v.pipe(
        v.any(),
        v.description(
          'If the user answers "no" to the question defined in <code>confirmationPrompt</code>, Amazon Lex responds with this statement to acknowledge that the intent was canceled. ',
        ),
      ),
    ]),
    followUpPrompt: v.intersect([
      FollowUpPromptSchema,
      v.pipe(
        v.any(),
        v.description(
          'If defined, Amazon Lex uses this prompt to solicit additional user activity after the intent is fulfilled. ',
        ),
      ),
    ]),
    conclusionStatement: v.intersect([
      StatementSchema,
      v.pipe(
        v.any(),
        v.description(
          'After the Lambda function specified in the <code>fulfillmentActivity</code> field fulfills the intent, Amazon Lex conveys this statement to the user. ',
        ),
      ),
    ]),
    dialogCodeHook: v.intersect([
      CodeHookSchema,
      v.pipe(
        v.any(),
        v.description('If defined, Amazon Lex invokes this Lambda function for each user input.'),
      ),
    ]),
    fulfillmentActivity: v.intersect([
      FulfillmentActivitySchema,
      v.pipe(v.any(), v.description(' Describes how the intent is fulfilled. ')),
    ]),
    parentIntentSignature: v.intersect([
      BuiltinIntentSignatureSchema,
      v.pipe(v.any(), v.description('A unique identifier for a built-in intent.')),
    ]),
    lastUpdatedDate: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The date that the intent was updated. ')),
    ]),
    createdDate: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The date that the intent was created.')),
    ]),
    version: v.intersect([
      VersionSchema,
      v.pipe(
        v.any(),
        v.description('The version number assigned to the new version of the intent.'),
      ),
    ]),
    checksum: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Checksum of the intent version created.')),
    ]),
    kendraConfiguration: v.intersect([
      KendraConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'Configuration information, if any, for connecting an Amazon Kendra index with the <code>AMAZON.KendraSearchIntent</code> intent.',
        ),
      ),
    ]),
    inputContexts: v.intersect([
      InputContextListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of <code>InputContext</code> objects that lists the contexts that must be active for Amazon Lex to choose the intent in a conversation with the user.',
        ),
      ),
    ]),
    outputContexts: v.intersect([
      OutputContextListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of <code>OutputContext</code> objects that lists the contexts that the intent activates when the intent is fulfilled.',
        ),
      ),
    ]),
  }),
)

export type CreateIntentVersionResponse = v.InferOutput<typeof CreateIntentVersionResponseSchema>

export const SlotTypeNameSchema = v.pipe(
  v.string(),
  v.regex(/^([A-Za-z]_?)+$/),
  v.minCodePoints(1),
  v.maxCodePoints(100),
)

export type SlotTypeName = v.InferOutput<typeof SlotTypeNameSchema>

export const ValueSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140))

export type Value = v.InferOutput<typeof ValueSchema>

export const SynonymListSchema = v.array(ValueSchema)

export type SynonymList = v.InferOutput<typeof SynonymListSchema>

export const EnumerationValueSchema = v.pipe(
  v.object({
    value: v.intersect([
      ValueSchema,
      v.pipe(v.any(), v.description('The value of the slot type.')),
    ]),
    synonyms: v.optional(
      v.intersect([
        SynonymListSchema,
        v.pipe(v.any(), v.description('Additional values related to the slot type value.')),
      ]),
    ),
  }),
  v.description(
    '<p>Each slot type can have a set of values. Each enumeration value represents a value the slot type can take. </p> <p>For example, a pizza ordering bot could have a slot type that specifies the type of crust that the pizza should have. The slot type could include the values </p> <ul> <li> <p>thick</p> </li> <li> <p>thin</p> </li> <li> <p>stuffed</p> </li> </ul>',
  ),
)

export type EnumerationValue = v.InferOutput<typeof EnumerationValueSchema>

export const EnumerationValuesSchema = v.pipe(
  v.array(EnumerationValueSchema),
  v.minLength(0),
  v.maxLength(10000),
)

export type EnumerationValues = v.InferOutput<typeof EnumerationValuesSchema>

export const SlotValueSelectionStrategySchema = v.picklist(['ORIGINAL_VALUE', 'TOP_RESOLUTION'])

export type SlotValueSelectionStrategy = v.InferOutput<typeof SlotValueSelectionStrategySchema>

export const RegexPatternSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100))

export type RegexPattern = v.InferOutput<typeof RegexPatternSchema>

export const SlotTypeRegexConfigurationSchema = v.pipe(
  v.object({
    pattern: v.intersect([
      RegexPatternSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A regular expression used to validate the value of a slot. </p> <p>Use a standard regular expression. Amazon Lex supports the following characters in the regular expression:</p> <ul> <li> <p>A-Z, a-z</p> </li> <li> <p>0-9</p> </li> <li> <p>Unicode characters ("\\ u&lt;Unicode&gt;")</p> </li> </ul> <p>Represent Unicode characters with four digits, for example "\\u0041" or "\\u005A".</p> <p>The following regular expression operators are not supported:</p> <ul> <li> <p>Infinite repeaters: *, +, or {x,} with no upper bound.</p> </li> <li> <p>Wild card (.)</p> </li> </ul>',
        ),
      ),
    ]),
  }),
  v.description('Provides a regular expression used to validate the value of a slot.'),
)

export type SlotTypeRegexConfiguration = v.InferOutput<typeof SlotTypeRegexConfigurationSchema>

export const SlotTypeConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      regexConfiguration: v.intersect([
        SlotTypeRegexConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('A regular expression used to validate the value of a slot.'),
        ),
      ]),
    }),
  ),
  v.description('Provides configuration information for a slot type.'),
)

export type SlotTypeConfiguration = v.InferOutput<typeof SlotTypeConfigurationSchema>

export const SlotTypeConfigurationsSchema = v.pipe(
  v.array(SlotTypeConfigurationSchema),
  v.minLength(0),
  v.maxLength(10),
)

export type SlotTypeConfigurations = v.InferOutput<typeof SlotTypeConfigurationsSchema>

export const CreateSlotTypeVersionResponseSchema = v.partial(
  v.object({
    name: v.intersect([
      SlotTypeNameSchema,
      v.pipe(v.any(), v.description('The name of the slot type.')),
    ]),
    description: v.intersect([
      DescriptionSchema,
      v.pipe(v.any(), v.description('A description of the slot type.')),
    ]),
    enumerationValues: v.intersect([
      EnumerationValuesSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of <code>EnumerationValue</code> objects that defines the values that the slot type can take.',
        ),
      ),
    ]),
    lastUpdatedDate: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'The date that the slot type was updated. When you create a resource, the creation date and last update date are the same.',
        ),
      ),
    ]),
    createdDate: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The date that the slot type was created.')),
    ]),
    version: v.intersect([
      VersionSchema,
      v.pipe(v.any(), v.description('The version assigned to the new slot type version. ')),
    ]),
    checksum: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('Checksum of the <code>$LATEST</code> version of the slot type.'),
      ),
    ]),
    valueSelectionStrategy: v.intersect([
      SlotValueSelectionStrategySchema,
      v.pipe(
        v.any(),
        v.description(
          'The strategy that Amazon Lex uses to determine the value of the slot. For more information, see <a>PutSlotType</a>.',
        ),
      ),
    ]),
    parentSlotTypeSignature: v.intersect([
      CustomOrBuiltinSlotTypeNameSchema,
      v.pipe(v.any(), v.description('The built-in slot type used a the parent of the slot type.')),
    ]),
    slotTypeConfigurations: v.intersect([
      SlotTypeConfigurationsSchema,
      v.pipe(
        v.any(),
        v.description('Configuration information that extends the parent built-in slot type.'),
      ),
    ]),
  }),
)

export type CreateSlotTypeVersionResponse = v.InferOutput<
  typeof CreateSlotTypeVersionResponseSchema
>

export const ResourceInUseExceptionSchema = v.any()

export type ResourceInUseException = v.InferOutput<typeof ResourceInUseExceptionSchema>

export const ConfidenceThresholdSchema = v.pipe(v.number(), v.minValue(0), v.maxValue(1))

export type ConfidenceThreshold = v.InferOutput<typeof ConfidenceThresholdSchema>

export const GetBotResponseSchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([BotNameSchema, v.pipe(v.any(), v.description('The name of the bot.'))]),
      description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('A description of the bot.')),
      ]),
      intents: v.intersect([
        IntentListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of <code>intent</code> objects. For more information, see <a>PutBot</a>.',
          ),
        ),
      ]),
      enableModelImprovements: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether the bot uses accuracy improvements. <code>true</code> indicates that the bot is using the improvements, otherwise, <code>false</code>.',
          ),
        ),
      ]),
      nluIntentConfidenceThreshold: v.intersect([
        ConfidenceThresholdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The score that determines where Amazon Lex inserts the <code>AMAZON.FallbackIntent</code>, <code>AMAZON.KendraSearchIntent</code>, or both when returning alternative intents in a <a href="https://docs.aws.amazon.com/lex/latest/dg/API_runtime_PostContent.html">PostContent</a> or <a href="https://docs.aws.amazon.com/lex/latest/dg/API_runtime_PostText.html">PostText</a> response. <code>AMAZON.FallbackIntent</code> is inserted if the confidence score for all intents is below this value. <code>AMAZON.KendraSearchIntent</code> is only inserted if it is configured for the bot.',
          ),
        ),
      ]),
      clarificationPrompt: v.intersect([
        PromptSchema,
        v.pipe(
          v.any(),
          v.description(
            "The message Amazon Lex uses when it doesn't understand the user's request. For more information, see <a>PutBot</a>. ",
          ),
        ),
      ]),
      abortStatement: v.intersect([
        StatementSchema,
        v.pipe(
          v.any(),
          v.description(
            'The message that Amazon Lex returns when the user elects to end the conversation without completing it. For more information, see <a>PutBot</a>.',
          ),
        ),
      ]),
      status: v.intersect([
        StatusSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The status of the bot. </p> <p>When the status is <code>BUILDING</code> Amazon Lex is building the bot for testing and use.</p> <p>If the status of the bot is <code>READY_BASIC_TESTING</code>, you can test the bot using the exact utterances specified in the bot's intents. When the bot is ready for full testing or to run, the status is <code>READY</code>.</p> <p>If there was a problem with building the bot, the status is <code>FAILED</code> and the <code>failureReason</code> field explains why the bot did not build.</p> <p>If the bot was saved but not built, the status is <code>NOT_BUILT</code>.</p>",
          ),
        ),
      ]),
      failureReason: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'If <code>status</code> is <code>FAILED</code>, Amazon Lex explains why it failed to build the bot.',
          ),
        ),
      ]),
      lastUpdatedDate: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date that the bot was updated. When you create a resource, the creation date and last updated date are the same. ',
          ),
        ),
      ]),
      createdDate: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The date that the bot was created.')),
      ]),
      idleSessionTTLInSeconds: v.intersect([
        SessionTTLSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum time in seconds that Amazon Lex retains the data gathered in a conversation. For more information, see <a>PutBot</a>.',
          ),
        ),
      ]),
      voiceId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Polly voice ID that Amazon Lex uses for voice interaction with the user. For more information, see <a>PutBot</a>.',
          ),
        ),
      ]),
      checksum: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "Checksum of the bot used to identify a specific revision of the bot's <code>$LATEST</code> version.",
          ),
        ),
      ]),
      version: v.intersect([
        VersionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The version of the bot. For a new bot, the version is always <code>$LATEST</code>.',
          ),
        ),
      ]),
      locale: v.intersect([
        LocaleSchema,
        v.pipe(v.any(), v.description(' The target locale for the bot. ')),
      ]),
      childDirected: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>For each Amazon Lex bot created with the Amazon Lex Model Building Service, you must specify whether your use of Amazon Lex is related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to the Children\'s Online Privacy Protection Act (COPPA) by specifying <code>true</code> or <code>false</code> in the <code>childDirected</code> field. By specifying <code>true</code> in the <code>childDirected</code> field, you confirm that your use of Amazon Lex <b>is</b> related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA. By specifying <code>false</code> in the <code>childDirected</code> field, you confirm that your use of Amazon Lex <b>is not</b> related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA. You may not specify a default value for the <code>childDirected</code> field that does not accurately reflect whether your use of Amazon Lex is related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA.</p> <p>If your use of Amazon Lex relates to a website, program, or other application that is directed in whole or in part, to children under age 13, you must obtain any required verifiable parental consent under COPPA. For information regarding the use of Amazon Lex in connection with websites, programs, or other applications that are directed or targeted, in whole or in part, to children under age 13, see the <a href="https://aws.amazon.com/lex/faqs#data-security">Amazon Lex FAQ.</a> </p>',
          ),
        ),
      ]),
      detectSentiment: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether user utterances should be sent to Amazon Comprehend for sentiment analysis.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({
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
  }),
)

export type GetBotResponse = v.InferOutput<typeof GetBotResponseSchema>

export const AliasNameSchema = v.pipe(
  v.string(),
  v.regex(/^([A-Za-z]_?)+$/),
  v.minCodePoints(1),
  v.maxCodePoints(100),
)

export type AliasName = v.InferOutput<typeof AliasNameSchema>

export const LogTypeSchema = v.picklist(['AUDIO', 'TEXT'])

export type LogType = v.InferOutput<typeof LogTypeSchema>

export const DestinationSchema = v.picklist(['CLOUDWATCH_LOGS', 'S3'])

export type Destination = v.InferOutput<typeof DestinationSchema>

export const KmsKeyArnSchema = v.pipe(
  v.string(),
  v.regex(/^arn:[\w\-]+:kms:[\w\-]+:[\d]{12}:(?:key\/[\w\-]+|alias\/[a-zA-Z0-9:\/_\-]{1,256})$/),
  v.minCodePoints(20),
  v.maxCodePoints(2048),
)

export type KmsKeyArn = v.InferOutput<typeof KmsKeyArnSchema>

export const ResourceArnSchema = v.pipe(
  v.string(),
  v.regex(
    /^arn:[\w\-]+:(?:logs:[\w\-]+:[\d]{12}:log-group:[\.\-_\/#A-Za-z0-9]{1,512}(?::\*)?|s3:::[a-z0-9][\.\-a-z0-9]{1,61}[a-z0-9])$/,
  ),
  v.minCodePoints(1),
  v.maxCodePoints(2048),
)

export type ResourceArn = v.InferOutput<typeof ResourceArnSchema>

export const ResourcePrefixSchema = v.pipe(v.string(), v.maxCodePoints(1024))

export type ResourcePrefix = v.InferOutput<typeof ResourcePrefixSchema>

export const LogSettingsResponseSchema = v.pipe(
  v.partial(
    v.object({
      logType: v.intersect([
        LogTypeSchema,
        v.pipe(v.any(), v.description('The type of logging that is enabled.')),
      ]),
      destination: v.intersect([
        DestinationSchema,
        v.pipe(v.any(), v.description('The destination where logs are delivered.')),
      ]),
      kmsKeyArn: v.intersect([
        KmsKeyArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the key used to encrypt audio logs in an S3 bucket.',
          ),
        ),
      ]),
      resourceArn: v.intersect([
        ResourceArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the CloudWatch Logs log group or S3 bucket where the logs are delivered.',
          ),
        ),
      ]),
      resourcePrefix: v.intersect([
        ResourcePrefixSchema,
        v.pipe(
          v.any(),
          v.description(
            'The resource prefix is the first part of the S3 object key within the S3 bucket that you specified to contain audio logs. For CloudWatch Logs it is the prefix of the log stream name within the log group that you specified. ',
          ),
        ),
      ]),
    }),
  ),
  v.description('The settings for conversation logs.'),
)

export type LogSettingsResponse = v.InferOutput<typeof LogSettingsResponseSchema>

export const LogSettingsResponseListSchema = v.array(LogSettingsResponseSchema)

export type LogSettingsResponseList = v.InferOutput<typeof LogSettingsResponseListSchema>

export const IamRoleArnSchema = v.pipe(
  v.string(),
  v.regex(/^arn:[\w\-]+:iam::[\d]{12}:role\/.+$/),
  v.minCodePoints(20),
  v.maxCodePoints(2048),
)

export type IamRoleArn = v.InferOutput<typeof IamRoleArnSchema>

export const ConversationLogsResponseSchema = v.pipe(
  v.partial(
    v.object({
      logSettings: v.intersect([
        LogSettingsResponseListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The settings for your conversation logs. You can log text, audio, or both.',
          ),
        ),
      ]),
      iamRoleArn: v.intersect([
        IamRoleArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the IAM role used to write your logs to CloudWatch Logs or an S3 bucket.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains information about conversation log settings.'),
)

export type ConversationLogsResponse = v.InferOutput<typeof ConversationLogsResponseSchema>

export const GetBotAliasResponseSchema = v.partial(
  v.object({
    name: v.intersect([
      AliasNameSchema,
      v.pipe(v.any(), v.description('The name of the bot alias.')),
    ]),
    description: v.intersect([
      DescriptionSchema,
      v.pipe(v.any(), v.description('A description of the bot alias.')),
    ]),
    botVersion: v.intersect([
      VersionSchema,
      v.pipe(v.any(), v.description('The version of the bot that the alias points to.')),
    ]),
    botName: v.intersect([
      BotNameSchema,
      v.pipe(v.any(), v.description('The name of the bot that the alias points to.')),
    ]),
    lastUpdatedDate: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'The date that the bot alias was updated. When you create a resource, the creation date and the last updated date are the same.',
        ),
      ),
    ]),
    createdDate: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The date that the bot alias was created.')),
    ]),
    checksum: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Checksum of the bot alias.')),
    ]),
    conversationLogs: v.intersect([
      ConversationLogsResponseSchema,
      v.pipe(
        v.any(),
        v.description(
          'The settings that determine how Amazon Lex uses conversation logs for the alias.',
        ),
      ),
    ]),
  }),
)

export type GetBotAliasResponse = v.InferOutput<typeof GetBotAliasResponseSchema>

export const BotAliasMetadataSchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([
        AliasNameSchema,
        v.pipe(v.any(), v.description('The name of the bot alias.')),
      ]),
      description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('A description of the bot alias.')),
      ]),
      botVersion: v.intersect([
        VersionSchema,
        v.pipe(
          v.any(),
          v.description('The version of the Amazon Lex bot to which the alias points.'),
        ),
      ]),
      botName: v.intersect([
        BotNameSchema,
        v.pipe(v.any(), v.description('The name of the bot to which the alias points.')),
      ]),
      lastUpdatedDate: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date that the bot alias was updated. When you create a resource, the creation date and last updated date are the same.',
          ),
        ),
      ]),
      createdDate: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The date that the bot alias was created.')),
      ]),
      checksum: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Checksum of the bot alias.')),
      ]),
      conversationLogs: v.intersect([
        ConversationLogsResponseSchema,
        v.pipe(
          v.any(),
          v.description(
            'Settings that determine how Amazon Lex uses conversation logs for the alias.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Provides information about a bot alias.'),
)

export type BotAliasMetadata = v.InferOutput<typeof BotAliasMetadataSchema>

export const BotAliasMetadataListSchema = v.array(BotAliasMetadataSchema)

export type BotAliasMetadataList = v.InferOutput<typeof BotAliasMetadataListSchema>

export const NextTokenSchema = v.string()

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const GetBotAliasesResponseSchema = v.partial(
  v.object({
    BotAliases: v.intersect([
      BotAliasMetadataListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of <code>BotAliasMetadata</code> objects, each describing a bot alias.',
        ),
      ),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A pagination token for fetching next page of aliases. If the response to this call is truncated, Amazon Lex returns a pagination token in the response. To fetch the next page of aliases, specify the pagination token in the next request. ',
        ),
      ),
    ]),
  }),
)

export type GetBotAliasesResponse = v.InferOutput<typeof GetBotAliasesResponseSchema>

export const BotChannelNameSchema = v.pipe(
  v.string(),
  v.regex(/^([A-Za-z]_?)+$/),
  v.minCodePoints(1),
  v.maxCodePoints(100),
)

export type BotChannelName = v.InferOutput<typeof BotChannelNameSchema>

export const ChannelTypeSchema = v.picklist(['Facebook', 'Slack', 'Twilio-Sms', 'Kik'])

export type ChannelType = v.InferOutput<typeof ChannelTypeSchema>

export const ChannelConfigurationMapSchema = v.record(v.string(), StringSchema)

export type ChannelConfigurationMap = v.InferOutput<typeof ChannelConfigurationMapSchema>

export const ChannelStatusSchema = v.picklist(['IN_PROGRESS', 'CREATED', 'FAILED'])

export type ChannelStatus = v.InferOutput<typeof ChannelStatusSchema>

export const GetBotChannelAssociationResponseSchema = v.partial(
  v.object({
    name: v.intersect([
      BotChannelNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the association between the bot and the channel.'),
      ),
    ]),
    description: v.intersect([
      DescriptionSchema,
      v.pipe(
        v.any(),
        v.description('A description of the association between the bot and the channel.'),
      ),
    ]),
    botAlias: v.intersect([
      AliasNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'An alias pointing to the specific version of the Amazon Lex bot to which this association is being made.',
        ),
      ),
    ]),
    botName: v.intersect([
      BotNameSchema,
      v.pipe(v.any(), v.description('The name of the Amazon Lex bot.')),
    ]),
    createdDate: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description('The date that the association between the bot and the channel was created.'),
      ),
    ]),
    type: v.intersect([
      ChannelTypeSchema,
      v.pipe(v.any(), v.description('The type of the messaging platform.')),
    ]),
    botConfiguration: v.intersect([
      ChannelConfigurationMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'Provides information that the messaging platform needs to communicate with the Amazon Lex bot.',
        ),
      ),
    ]),
    status: v.intersect([
      ChannelStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The status of the bot channel. </p> <ul> <li> <p> <code>CREATED</code> - The channel has been created and is ready for use.</p> </li> <li> <p> <code>IN_PROGRESS</code> - Channel creation is in progress.</p> </li> <li> <p> <code>FAILED</code> - There was an error creating the channel. For information about the reason for the failure, see the <code>failureReason</code> field.</p> </li> </ul>',
        ),
      ),
    ]),
    failureReason: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'If <code>status</code> is <code>FAILED</code>, Amazon Lex provides the reason that it failed to create the association.',
        ),
      ),
    ]),
  }),
)

export type GetBotChannelAssociationResponse = v.InferOutput<
  typeof GetBotChannelAssociationResponseSchema
>

export const BotChannelAssociationSchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([
        BotChannelNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the association between the bot and the channel. '),
        ),
      ]),
      description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('A text description of the association you are creating. ')),
      ]),
      botAlias: v.intersect([
        AliasNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'An alias pointing to the specific version of the Amazon Lex bot to which this association is being made. ',
          ),
        ),
      ]),
      botName: v.intersect([
        BotNameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of the Amazon Lex bot to which this association is being made. </p> <note> <p>Currently, Amazon Lex supports associations with Facebook and Slack, and Twilio.</p> </note>',
          ),
        ),
      ]),
      createdDate: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date that the association between the Amazon Lex bot and the channel was created. ',
          ),
        ),
      ]),
      type: v.intersect([
        ChannelTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the type of association by indicating the type of channel being established between the Amazon Lex bot and the external messaging platform.',
          ),
        ),
      ]),
      botConfiguration: v.intersect([
        ChannelConfigurationMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'Provides information necessary to communicate with the messaging platform. ',
          ),
        ),
      ]),
      status: v.intersect([
        ChannelStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The status of the bot channel. </p> <ul> <li> <p> <code>CREATED</code> - The channel has been created and is ready for use.</p> </li> <li> <p> <code>IN_PROGRESS</code> - Channel creation is in progress.</p> </li> <li> <p> <code>FAILED</code> - There was an error creating the channel. For information about the reason for the failure, see the <code>failureReason</code> field.</p> </li> </ul>',
          ),
        ),
      ]),
      failureReason: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'If <code>status</code> is <code>FAILED</code>, Amazon Lex provides the reason that it failed to create the association.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Represents an association between an Amazon Lex bot and an external messaging platform.',
  ),
)

export type BotChannelAssociation = v.InferOutput<typeof BotChannelAssociationSchema>

export const BotChannelAssociationListSchema = v.array(BotChannelAssociationSchema)

export type BotChannelAssociationList = v.InferOutput<typeof BotChannelAssociationListSchema>

export const GetBotChannelAssociationsResponseSchema = v.partial(
  v.object({
    botChannelAssociations: v.intersect([
      BotChannelAssociationListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects, one for each association, that provides information about the Amazon Lex bot and its association with the channel. ',
        ),
      ),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A pagination token that fetches the next page of associations. If the response to this call is truncated, Amazon Lex returns a pagination token in the response. To fetch the next page of associations, specify the pagination token in the next request. ',
        ),
      ),
    ]),
  }),
)

export type GetBotChannelAssociationsResponse = v.InferOutput<
  typeof GetBotChannelAssociationsResponseSchema
>

export const BotMetadataSchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([BotNameSchema, v.pipe(v.any(), v.description('The name of the bot. '))]),
      description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('A description of the bot.')),
      ]),
      status: v.intersect([StatusSchema, v.pipe(v.any(), v.description('The status of the bot.'))]),
      lastUpdatedDate: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date that the bot was updated. When you create a bot, the creation date and last updated date are the same. ',
          ),
        ),
      ]),
      createdDate: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The date that the bot was created.')),
      ]),
      version: v.intersect([
        VersionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The version of the bot. For a new bot, the version is always <code>$LATEST</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Provides information about a bot. .'),
)

export type BotMetadata = v.InferOutput<typeof BotMetadataSchema>

export const BotMetadataListSchema = v.array(BotMetadataSchema)

export type BotMetadataList = v.InferOutput<typeof BotMetadataListSchema>

export const GetBotVersionsResponseSchema = v.partial(
  v.object({
    bots: v.intersect([
      BotMetadataListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of <code>BotMetadata</code> objects, one for each numbered version of the bot plus one for the <code>$LATEST</code> version.',
        ),
      ),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A pagination token for fetching the next page of bot versions. If the response to this call is truncated, Amazon Lex returns a pagination token in the response. To fetch the next page of versions, specify the pagination token in the next request. ',
        ),
      ),
    ]),
  }),
)

export type GetBotVersionsResponse = v.InferOutput<typeof GetBotVersionsResponseSchema>

export const GetBotsResponseSchema = v.pipe(
  v.partial(
    v.object({
      bots: v.intersect([
        BotMetadataListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of <code>botMetadata</code> objects, with one entry for each bot. ',
          ),
        ),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the response is truncated, it includes a pagination token that you can specify in your next request to fetch the next page of bots. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({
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
  }),
)

export type GetBotsResponse = v.InferOutput<typeof GetBotsResponseSchema>

export const LocaleListSchema = v.array(LocaleSchema)

export type LocaleList = v.InferOutput<typeof LocaleListSchema>

export const BuiltinIntentSlotSchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A list of the slots defined for the intent.')),
      ]),
    }),
  ),
  v.description('Provides information about a slot used in a built-in intent.'),
)

export type BuiltinIntentSlot = v.InferOutput<typeof BuiltinIntentSlotSchema>

export const BuiltinIntentSlotListSchema = v.array(BuiltinIntentSlotSchema)

export type BuiltinIntentSlotList = v.InferOutput<typeof BuiltinIntentSlotListSchema>

export const GetBuiltinIntentResponseSchema = v.partial(
  v.object({
    signature: v.intersect([
      BuiltinIntentSignatureSchema,
      v.pipe(v.any(), v.description('The unique identifier for a built-in intent.')),
    ]),
    supportedLocales: v.intersect([
      LocaleListSchema,
      v.pipe(v.any(), v.description('A list of locales that the intent supports.')),
    ]),
    slots: v.intersect([
      BuiltinIntentSlotListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of <code>BuiltinIntentSlot</code> objects, one entry for each slot type in the intent.',
        ),
      ),
    ]),
  }),
)

export type GetBuiltinIntentResponse = v.InferOutput<typeof GetBuiltinIntentResponseSchema>

export const BuiltinIntentMetadataSchema = v.pipe(
  v.partial(
    v.object({
      signature: v.intersect([
        BuiltinIntentSignatureSchema,
        v.pipe(
          v.any(),
          v.description(
            'A unique identifier for the built-in intent. To find the signature for an intent, see <a href="https://developer.amazon.com/public/solutions/alexa/alexa-skills-kit/docs/built-in-intent-ref/standard-intents">Standard Built-in Intents</a> in the <i>Alexa Skills Kit</i>.',
          ),
        ),
      ]),
      supportedLocales: v.intersect([
        LocaleListSchema,
        v.pipe(
          v.any(),
          v.description('A list of identifiers for the locales that the intent supports.'),
        ),
      ]),
    }),
  ),
  v.description('Provides metadata for a built-in intent.'),
)

export type BuiltinIntentMetadata = v.InferOutput<typeof BuiltinIntentMetadataSchema>

export const BuiltinIntentMetadataListSchema = v.array(BuiltinIntentMetadataSchema)

export type BuiltinIntentMetadataList = v.InferOutput<typeof BuiltinIntentMetadataListSchema>

export const GetBuiltinIntentsResponseSchema = v.partial(
  v.object({
    intents: v.intersect([
      BuiltinIntentMetadataListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of <code>builtinIntentMetadata</code> objects, one for each intent in the response.',
        ),
      ),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A pagination token that fetches the next page of intents. If the response to this API call is truncated, Amazon Lex returns a pagination token in the response. To fetch the next page of intents, specify the pagination token in the next request.',
        ),
      ),
    ]),
  }),
)

export type GetBuiltinIntentsResponse = v.InferOutput<typeof GetBuiltinIntentsResponseSchema>

export const BuiltinSlotTypeSignatureSchema = v.string()

export type BuiltinSlotTypeSignature = v.InferOutput<typeof BuiltinSlotTypeSignatureSchema>

export const BuiltinSlotTypeMetadataSchema = v.pipe(
  v.partial(
    v.object({
      signature: v.intersect([
        BuiltinSlotTypeSignatureSchema,
        v.pipe(
          v.any(),
          v.description(
            'A unique identifier for the built-in slot type. To find the signature for a slot type, see <a href="https://developer.amazon.com/public/solutions/alexa/alexa-skills-kit/docs/built-in-intent-ref/slot-type-reference">Slot Type Reference</a> in the <i>Alexa Skills Kit</i>.',
          ),
        ),
      ]),
      supportedLocales: v.intersect([
        LocaleListSchema,
        v.pipe(v.any(), v.description('A list of target locales for the slot. ')),
      ]),
    }),
  ),
  v.description('Provides information about a built in slot type.'),
)

export type BuiltinSlotTypeMetadata = v.InferOutput<typeof BuiltinSlotTypeMetadataSchema>

export const BuiltinSlotTypeMetadataListSchema = v.array(BuiltinSlotTypeMetadataSchema)

export type BuiltinSlotTypeMetadataList = v.InferOutput<typeof BuiltinSlotTypeMetadataListSchema>

export const GetBuiltinSlotTypesResponseSchema = v.partial(
  v.object({
    slotTypes: v.intersect([
      BuiltinSlotTypeMetadataListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of <code>BuiltInSlotTypeMetadata</code> objects, one entry for each slot type returned.',
        ),
      ),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If the response is truncated, the response includes a pagination token that you can use in your next request to fetch the next page of slot types.',
        ),
      ),
    ]),
  }),
)

export type GetBuiltinSlotTypesResponse = v.InferOutput<typeof GetBuiltinSlotTypesResponseSchema>

export const NameSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z_]+/),
  v.minCodePoints(1),
  v.maxCodePoints(100),
)

export type Name = v.InferOutput<typeof NameSchema>

export const NumericalVersionSchema = v.pipe(
  v.string(),
  v.regex(/[0-9]+/),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type NumericalVersion = v.InferOutput<typeof NumericalVersionSchema>

export const ResourceTypeSchema = v.picklist(['BOT', 'INTENT', 'SLOT_TYPE'])

export type ResourceType = v.InferOutput<typeof ResourceTypeSchema>

export const ExportTypeSchema = v.picklist(['ALEXA_SKILLS_KIT', 'LEX'])

export type ExportType = v.InferOutput<typeof ExportTypeSchema>

export const ExportStatusSchema = v.picklist(['IN_PROGRESS', 'READY', 'FAILED'])

export type ExportStatus = v.InferOutput<typeof ExportStatusSchema>

export const GetExportResponseSchema = v.partial(
  v.object({
    name: v.intersect([
      NameSchema,
      v.pipe(v.any(), v.description('The name of the bot being exported.')),
    ]),
    version: v.intersect([
      NumericalVersionSchema,
      v.pipe(v.any(), v.description('The version of the bot being exported.')),
    ]),
    resourceType: v.intersect([
      ResourceTypeSchema,
      v.pipe(v.any(), v.description('The type of the exported resource.')),
    ]),
    exportType: v.intersect([
      ExportTypeSchema,
      v.pipe(v.any(), v.description('The format of the exported data.')),
    ]),
    exportStatus: v.intersect([
      ExportStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The status of the export. </p> <ul> <li> <p> <code>IN_PROGRESS</code> - The export is in progress.</p> </li> <li> <p> <code>READY</code> - The export is complete.</p> </li> <li> <p> <code>FAILED</code> - The export could not be completed.</p> </li> </ul>',
        ),
      ),
    ]),
    failureReason: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'If <code>status</code> is <code>FAILED</code>, Amazon Lex provides the reason that it failed to export the resource.',
        ),
      ),
    ]),
    url: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'An S3 pre-signed URL that provides the location of the exported resource. The exported resource is a ZIP archive that contains the exported resource in JSON format. The structure of the archive may change. Your code should not rely on the archive structure.',
        ),
      ),
    ]),
  }),
)

export type GetExportResponse = v.InferOutput<typeof GetExportResponseSchema>

export const MergeStrategySchema = v.picklist(['OVERWRITE_LATEST', 'FAIL_ON_CONFLICT'])

export type MergeStrategy = v.InferOutput<typeof MergeStrategySchema>

export const ImportStatusSchema = v.picklist(['IN_PROGRESS', 'COMPLETE', 'FAILED'])

export type ImportStatus = v.InferOutput<typeof ImportStatusSchema>

export const StringListSchema = v.array(StringSchema)

export type StringList = v.InferOutput<typeof StringListSchema>

export const GetImportResponseSchema = v.partial(
  v.object({
    name: v.intersect([
      NameSchema,
      v.pipe(v.any(), v.description('The name given to the import job.')),
    ]),
    resourceType: v.intersect([
      ResourceTypeSchema,
      v.pipe(v.any(), v.description('The type of resource imported.')),
    ]),
    mergeStrategy: v.intersect([
      MergeStrategySchema,
      v.pipe(
        v.any(),
        v.description(
          'The action taken when there was a conflict between an existing resource and a resource in the import file.',
        ),
      ),
    ]),
    importId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The identifier for the specific import job.')),
    ]),
    importStatus: v.intersect([
      ImportStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          'The status of the import job. If the status is <code>FAILED</code>, you can get the reason for the failure from the <code>failureReason</code> field.',
        ),
      ),
    ]),
    failureReason: v.intersect([
      StringListSchema,
      v.pipe(
        v.any(),
        v.description('A string that describes why an import job failed to complete.'),
      ),
    ]),
    createdDate: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description('A timestamp for the date and time that the import job was created.'),
      ),
    ]),
  }),
)

export type GetImportResponse = v.InferOutput<typeof GetImportResponseSchema>

export const GetIntentResponseSchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([
        IntentNameSchema,
        v.pipe(v.any(), v.description('The name of the intent.')),
      ]),
      description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('A description of the intent.')),
      ]),
      slots: v.intersect([
        SlotListSchema,
        v.pipe(v.any(), v.description('An array of intent slots configured for the intent.')),
      ]),
      sampleUtterances: v.intersect([
        IntentUtteranceListSchema,
        v.pipe(v.any(), v.description('An array of sample utterances configured for the intent.')),
      ]),
      confirmationPrompt: v.intersect([
        PromptSchema,
        v.pipe(
          v.any(),
          v.description(
            "If defined in the bot, Amazon Lex uses prompt to confirm the intent before fulfilling the user's request. For more information, see <a>PutIntent</a>. ",
          ),
        ),
      ]),
      rejectionStatement: v.intersect([
        StatementSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the user answers "no" to the question defined in <code>confirmationPrompt</code>, Amazon Lex responds with this statement to acknowledge that the intent was canceled. ',
          ),
        ),
      ]),
      followUpPrompt: v.intersect([
        FollowUpPromptSchema,
        v.pipe(
          v.any(),
          v.description(
            'If defined in the bot, Amazon Lex uses this prompt to solicit additional user activity after the intent is fulfilled. For more information, see <a>PutIntent</a>.',
          ),
        ),
      ]),
      conclusionStatement: v.intersect([
        StatementSchema,
        v.pipe(
          v.any(),
          v.description(
            'After the Lambda function specified in the <code>fulfillmentActivity</code> element fulfills the intent, Amazon Lex conveys this statement to the user.',
          ),
        ),
      ]),
      dialogCodeHook: v.intersect([
        CodeHookSchema,
        v.pipe(
          v.any(),
          v.description(
            'If defined in the bot, Amazon Amazon Lex invokes this Lambda function for each user input. For more information, see <a>PutIntent</a>. ',
          ),
        ),
      ]),
      fulfillmentActivity: v.intersect([
        FulfillmentActivitySchema,
        v.pipe(
          v.any(),
          v.description(
            'Describes how the intent is fulfilled. For more information, see <a>PutIntent</a>. ',
          ),
        ),
      ]),
      parentIntentSignature: v.intersect([
        BuiltinIntentSignatureSchema,
        v.pipe(v.any(), v.description('A unique identifier for a built-in intent.')),
      ]),
      lastUpdatedDate: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date that the intent was updated. When you create a resource, the creation date and the last updated date are the same. ',
          ),
        ),
      ]),
      createdDate: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The date that the intent was created.')),
      ]),
      version: v.intersect([
        VersionSchema,
        v.pipe(v.any(), v.description('The version of the intent.')),
      ]),
      checksum: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Checksum of the intent.')),
      ]),
      kendraConfiguration: v.intersect([
        KendraConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Configuration information, if any, to connect to an Amazon Kendra index with the <code>AMAZON.KendraSearchIntent</code> intent.',
          ),
        ),
      ]),
      inputContexts: v.intersect([
        InputContextListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of <code>InputContext</code> objects that lists the contexts that must be active for Amazon Lex to choose the intent in a conversation with the user.',
          ),
        ),
      ]),
      outputContexts: v.intersect([
        OutputContextListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of <code>OutputContext</code> objects that lists the contexts that the intent activates when the intent is fulfilled.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({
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
  }),
)

export type GetIntentResponse = v.InferOutput<typeof GetIntentResponseSchema>

export const IntentMetadataSchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([
        IntentNameSchema,
        v.pipe(v.any(), v.description('The name of the intent.')),
      ]),
      description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('A description of the intent.')),
      ]),
      lastUpdatedDate: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date that the intent was updated. When you create an intent, the creation date and last updated date are the same.',
          ),
        ),
      ]),
      createdDate: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The date that the intent was created.')),
      ]),
      version: v.intersect([
        VersionSchema,
        v.pipe(v.any(), v.description('The version of the intent.')),
      ]),
    }),
  ),
  v.description('Provides information about an intent.'),
)

export type IntentMetadata = v.InferOutput<typeof IntentMetadataSchema>

export const IntentMetadataListSchema = v.array(IntentMetadataSchema)

export type IntentMetadataList = v.InferOutput<typeof IntentMetadataListSchema>

export const GetIntentVersionsResponseSchema = v.partial(
  v.object({
    intents: v.intersect([
      IntentMetadataListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of <code>IntentMetadata</code> objects, one for each numbered version of the intent plus one for the <code>$LATEST</code> version.',
        ),
      ),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A pagination token for fetching the next page of intent versions. If the response to this call is truncated, Amazon Lex returns a pagination token in the response. To fetch the next page of versions, specify the pagination token in the next request. ',
        ),
      ),
    ]),
  }),
)

export type GetIntentVersionsResponse = v.InferOutput<typeof GetIntentVersionsResponseSchema>

export const GetIntentsResponseSchema = v.pipe(
  v.partial(
    v.object({
      intents: v.intersect([
        IntentMetadataListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of <code>Intent</code> objects. For more information, see <a>PutBot</a>.',
          ),
        ),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the response is truncated, the response includes a pagination token that you can specify in your next request to fetch the next page of intents. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({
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
  }),
)

export type GetIntentsResponse = v.InferOutput<typeof GetIntentsResponseSchema>

export const MigrationIdSchema = v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10))

export type MigrationId = v.InferOutput<typeof MigrationIdSchema>

export const V2BotIdSchema = v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10))

export type V2BotId = v.InferOutput<typeof V2BotIdSchema>

export const MigrationStatusSchema = v.picklist(['IN_PROGRESS', 'COMPLETED', 'FAILED'])

export type MigrationStatus = v.InferOutput<typeof MigrationStatusSchema>

export const MigrationStrategySchema = v.picklist(['CREATE_NEW', 'UPDATE_EXISTING'])

export type MigrationStrategy = v.InferOutput<typeof MigrationStrategySchema>

export const MigrationAlertTypeSchema = v.picklist(['ERROR', 'WARN'])

export type MigrationAlertType = v.InferOutput<typeof MigrationAlertTypeSchema>

export const MigrationAlertMessageSchema = v.string()

export type MigrationAlertMessage = v.InferOutput<typeof MigrationAlertMessageSchema>

export const MigrationAlertDetailSchema = v.string()

export type MigrationAlertDetail = v.InferOutput<typeof MigrationAlertDetailSchema>

export const MigrationAlertDetailsSchema = v.array(MigrationAlertDetailSchema)

export type MigrationAlertDetails = v.InferOutput<typeof MigrationAlertDetailsSchema>

export const MigrationAlertReferenceURLSchema = v.string()

export type MigrationAlertReferenceURL = v.InferOutput<typeof MigrationAlertReferenceURLSchema>

export const MigrationAlertReferenceURLsSchema = v.array(MigrationAlertReferenceURLSchema)

export type MigrationAlertReferenceURLs = v.InferOutput<typeof MigrationAlertReferenceURLsSchema>

export const MigrationAlertSchema = v.pipe(
  v.partial(
    v.object({
      type: v.intersect([
        MigrationAlertTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The type of alert. There are two kinds of alerts:</p> <ul> <li> <p> <code>ERROR</code> - There was an issue with the migration that can't be resolved. The migration stops.</p> </li> <li> <p> <code>WARN</code> - There was an issue with the migration that requires manual changes to the new Amazon Lex V2 bot. The migration continues.</p> </li> </ul>",
          ),
        ),
      ]),
      message: v.intersect([
        MigrationAlertMessageSchema,
        v.pipe(v.any(), v.description('A message that describes why the alert was issued.')),
      ]),
      details: v.intersect([
        MigrationAlertDetailsSchema,
        v.pipe(v.any(), v.description('Additional details about the alert.')),
      ]),
      referenceURLs: v.intersect([
        MigrationAlertReferenceURLsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A link to the Amazon Lex documentation that describes how to resolve the alert.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Provides information about alerts and warnings that Amazon Lex sends during a migration. The alerts include information about how to resolve the issue.',
  ),
)

export type MigrationAlert = v.InferOutput<typeof MigrationAlertSchema>

export const MigrationAlertsSchema = v.array(MigrationAlertSchema)

export type MigrationAlerts = v.InferOutput<typeof MigrationAlertsSchema>

export const GetMigrationResponseSchema = v.partial(
  v.object({
    migrationId: v.intersect([
      MigrationIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The unique identifier of the migration. This is the same as the identifier used when calling the <code>GetMigration</code> operation.',
        ),
      ),
    ]),
    v1BotName: v.intersect([
      BotNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the Amazon Lex V1 bot migrated to Amazon Lex V2.'),
      ),
    ]),
    v1BotVersion: v.intersect([
      VersionSchema,
      v.pipe(
        v.any(),
        v.description('The version of the Amazon Lex V1 bot migrated to Amazon Lex V2.'),
      ),
    ]),
    v1BotLocale: v.intersect([
      LocaleSchema,
      v.pipe(
        v.any(),
        v.description('The locale of the Amazon Lex V1 bot migrated to Amazon Lex V2.'),
      ),
    ]),
    v2BotId: v.intersect([
      V2BotIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The unique identifier of the Amazon Lex V2 bot that the Amazon Lex V1 is being migrated to.',
        ),
      ),
    ]),
    v2BotRole: v.intersect([
      IamRoleArnSchema,
      v.pipe(
        v.any(),
        v.description('The IAM role that Amazon Lex uses to run the Amazon Lex V2 bot.'),
      ),
    ]),
    migrationStatus: v.intersect([
      MigrationStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          'Indicates the status of the migration. When the status is <code>COMPLETE</code> the migration is finished and the bot is available in Amazon Lex V2. There may be alerts and warnings that need to be resolved to complete the migration.',
        ),
      ),
    ]),
    migrationStrategy: v.intersect([
      MigrationStrategySchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The strategy used to conduct the migration.</p> <ul> <li> <p> <code>CREATE_NEW</code> - Creates a new Amazon Lex V2 bot and migrates the Amazon Lex V1 bot to the new bot.</p> </li> <li> <p> <code>UPDATE_EXISTING</code> - Overwrites the existing Amazon Lex V2 bot metadata and the locale being migrated. It doesn't change any other locales in the Amazon Lex V2 bot. If the locale doesn't exist, a new locale is created in the Amazon Lex V2 bot.</p> </li> </ul>",
        ),
      ),
    ]),
    migrationTimestamp: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The date and time that the migration started.')),
    ]),
    alerts: v.intersect([
      MigrationAlertsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A list of alerts and warnings that indicate issues with the migration for the Amazon Lex V1 bot to Amazon Lex V2. You receive a warning when an Amazon Lex V1 feature has a different implementation if Amazon Lex V2.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/lexv2/latest/dg/migrate.html">Migrating a bot</a> in the <i>Amazon Lex V2 developer guide</i>.</p>',
        ),
      ),
    ]),
  }),
)

export type GetMigrationResponse = v.InferOutput<typeof GetMigrationResponseSchema>

export const MigrationSummarySchema = v.pipe(
  v.partial(
    v.object({
      migrationId: v.intersect([
        MigrationIdSchema,
        v.pipe(
          v.any(),
          v.description('The unique identifier that Amazon Lex assigned to the migration.'),
        ),
      ]),
      v1BotName: v.intersect([
        BotNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the Amazon Lex V1 bot that is the source of the migration.'),
        ),
      ]),
      v1BotVersion: v.intersect([
        VersionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The version of the Amazon Lex V1 bot that is the source of the migration.',
          ),
        ),
      ]),
      v1BotLocale: v.intersect([
        LocaleSchema,
        v.pipe(
          v.any(),
          v.description('The locale of the Amazon Lex V1 bot that is the source of the migration.'),
        ),
      ]),
      v2BotId: v.intersect([
        V2BotIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique identifier of the Amazon Lex V2 that is the destination of the migration.',
          ),
        ),
      ]),
      v2BotRole: v.intersect([
        IamRoleArnSchema,
        v.pipe(
          v.any(),
          v.description('The IAM role that Amazon Lex uses to run the Amazon Lex V2 bot.'),
        ),
      ]),
      migrationStatus: v.intersect([
        MigrationStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The status of the operation. When the status is <code>COMPLETE</code> the bot is available in Amazon Lex V2. There may be alerts and warnings that need to be resolved to complete the migration.',
          ),
        ),
      ]),
      migrationStrategy: v.intersect([
        MigrationStrategySchema,
        v.pipe(v.any(), v.description('The strategy used to conduct the migration.')),
      ]),
      migrationTimestamp: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The date and time that the migration started.')),
      ]),
    }),
  ),
  v.description('Provides information about migrating a bot from Amazon Lex V1 to Amazon Lex V2.'),
)

export type MigrationSummary = v.InferOutput<typeof MigrationSummarySchema>

export const MigrationSummaryListSchema = v.array(MigrationSummarySchema)

export type MigrationSummaryList = v.InferOutput<typeof MigrationSummaryListSchema>

export const GetMigrationsResponseSchema = v.partial(
  v.object({
    migrationSummaries: v.intersect([
      MigrationSummaryListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of summaries for migrations from Amazon Lex V1 to Amazon Lex V2. To see details of the migration, use the <code>migrationId</code> from the summary in a call to the operation.',
        ),
      ),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If the response is truncated, it includes a pagination token that you can specify in your next request to fetch the next page of migrations.',
        ),
      ),
    ]),
  }),
)

export type GetMigrationsResponse = v.InferOutput<typeof GetMigrationsResponseSchema>

export const GetSlotTypeResponseSchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([
        SlotTypeNameSchema,
        v.pipe(v.any(), v.description('The name of the slot type.')),
      ]),
      description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('A description of the slot type.')),
      ]),
      enumerationValues: v.intersect([
        EnumerationValuesSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of <code>EnumerationValue</code> objects that defines the values that the slot type can take.',
          ),
        ),
      ]),
      lastUpdatedDate: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date that the slot type was updated. When you create a resource, the creation date and last update date are the same.',
          ),
        ),
      ]),
      createdDate: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The date that the slot type was created.')),
      ]),
      version: v.intersect([
        VersionSchema,
        v.pipe(v.any(), v.description('The version of the slot type.')),
      ]),
      checksum: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('Checksum of the <code>$LATEST</code> version of the slot type.'),
        ),
      ]),
      valueSelectionStrategy: v.intersect([
        SlotValueSelectionStrategySchema,
        v.pipe(
          v.any(),
          v.description(
            'The strategy that Amazon Lex uses to determine the value of the slot. For more information, see <a>PutSlotType</a>.',
          ),
        ),
      ]),
      parentSlotTypeSignature: v.intersect([
        CustomOrBuiltinSlotTypeNameSchema,
        v.pipe(
          v.any(),
          v.description('The built-in slot type used as a parent for the slot type.'),
        ),
      ]),
      slotTypeConfigurations: v.intersect([
        SlotTypeConfigurationsSchema,
        v.pipe(
          v.any(),
          v.description('Configuration information that extends the parent built-in slot type.'),
        ),
      ]),
    }),
  ),
  v.metadata({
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
  }),
)

export type GetSlotTypeResponse = v.InferOutput<typeof GetSlotTypeResponseSchema>

export const SlotTypeMetadataSchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([
        SlotTypeNameSchema,
        v.pipe(v.any(), v.description('The name of the slot type.')),
      ]),
      description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('A description of the slot type.')),
      ]),
      lastUpdatedDate: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date that the slot type was updated. When you create a resource, the creation date and last updated date are the same. ',
          ),
        ),
      ]),
      createdDate: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The date that the slot type was created.')),
      ]),
      version: v.intersect([
        VersionSchema,
        v.pipe(v.any(), v.description('The version of the slot type.')),
      ]),
    }),
  ),
  v.description('Provides information about a slot type..'),
)

export type SlotTypeMetadata = v.InferOutput<typeof SlotTypeMetadataSchema>

export const SlotTypeMetadataListSchema = v.array(SlotTypeMetadataSchema)

export type SlotTypeMetadataList = v.InferOutput<typeof SlotTypeMetadataListSchema>

export const GetSlotTypeVersionsResponseSchema = v.partial(
  v.object({
    slotTypes: v.intersect([
      SlotTypeMetadataListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of <code>SlotTypeMetadata</code> objects, one for each numbered version of the slot type plus one for the <code>$LATEST</code> version.',
        ),
      ),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A pagination token for fetching the next page of slot type versions. If the response to this call is truncated, Amazon Lex returns a pagination token in the response. To fetch the next page of versions, specify the pagination token in the next request. ',
        ),
      ),
    ]),
  }),
)

export type GetSlotTypeVersionsResponse = v.InferOutput<typeof GetSlotTypeVersionsResponseSchema>

export const GetSlotTypesResponseSchema = v.pipe(
  v.partial(
    v.object({
      slotTypes: v.intersect([
        SlotTypeMetadataListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of objects, one for each slot type, that provides information such as the name of the slot type, the version, and a description.',
          ),
        ),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the response is truncated, it includes a pagination token that you can specify in your next request to fetch the next page of slot types.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({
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
  }),
)

export type GetSlotTypesResponse = v.InferOutput<typeof GetSlotTypesResponseSchema>

export const UtteranceStringSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000))

export type UtteranceString = v.InferOutput<typeof UtteranceStringSchema>

export const CountSchema = v.pipe(v.number(), v.integer())

export type Count = v.InferOutput<typeof CountSchema>

export const UtteranceDataSchema = v.pipe(
  v.partial(
    v.object({
      utteranceString: v.intersect([
        UtteranceStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The text that was entered by the user or the text representation of an audio clip.',
          ),
        ),
      ]),
      count: v.intersect([
        CountSchema,
        v.pipe(v.any(), v.description('The number of times that the utterance was processed.')),
      ]),
      distinctUsers: v.intersect([
        CountSchema,
        v.pipe(v.any(), v.description('The total number of individuals that used the utterance.')),
      ]),
      firstUtteredDate: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The date that the utterance was first recorded.')),
      ]),
      lastUtteredDate: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The date that the utterance was last recorded.')),
      ]),
    }),
  ),
  v.description('Provides information about a single utterance that was made to your bot. '),
)

export type UtteranceData = v.InferOutput<typeof UtteranceDataSchema>

export const ListOfUtteranceSchema = v.array(UtteranceDataSchema)

export type ListOfUtterance = v.InferOutput<typeof ListOfUtteranceSchema>

export const UtteranceListSchema = v.pipe(
  v.partial(
    v.object({
      botVersion: v.intersect([
        VersionSchema,
        v.pipe(v.any(), v.description('The version of the bot that processed the list.')),
      ]),
      utterances: v.intersect([
        ListOfUtteranceSchema,
        v.pipe(
          v.any(),
          v.description(
            'One or more <a>UtteranceData</a> objects that contain information about the utterances that have been made to a bot. The maximum number of object is 100.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Provides a list of utterances that have been made to a specific version of your bot. The list contains a maximum of 100 utterances.',
  ),
)

export type UtteranceList = v.InferOutput<typeof UtteranceListSchema>

export const ListsOfUtterancesSchema = v.array(UtteranceListSchema)

export type ListsOfUtterances = v.InferOutput<typeof ListsOfUtterancesSchema>

export const GetUtterancesViewResponseSchema = v.partial(
  v.object({
    botName: v.intersect([
      BotNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the bot for which utterance information was returned.'),
      ),
    ]),
    utterances: v.intersect([
      ListsOfUtterancesSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of <a>UtteranceList</a> objects, each containing a list of <a>UtteranceData</a> objects describing the utterances that were processed by your bot. The response contains a maximum of 100 <code>UtteranceData</code> objects for each version. Amazon Lex returns the most frequent utterances received by the bot in the last 15 days.',
        ),
      ),
    ]),
  }),
)

export type GetUtterancesViewResponse = v.InferOutput<typeof GetUtterancesViewResponseSchema>

export const TagKeySchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256))

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagSchema = v.pipe(
  v.object({
    key: v.intersect([
      TagKeySchema,
      v.pipe(
        v.any(),
        v.description('The key for the tag. Keys are not case-sensitive and must be unique.'),
      ),
    ]),
    value: v.intersect([
      TagValueSchema,
      v.pipe(
        v.any(),
        v.description(
          "The value associated with a key. The value may be an empty string but it can't be null.",
        ),
      ),
    ]),
  }),
  v.description(
    'A list of key/value pairs that identify a bot, bot alias, or bot channel. Tag keys and values can consist of Unicode letters, digits, white space, and any of the following symbols: _ . : / = + - @. ',
  ),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TagListSchema = v.pipe(v.array(TagSchema), v.minLength(0), v.maxLength(200))

export type TagList = v.InferOutput<typeof TagListSchema>

export const ListTagsForResourceResponseSchema = v.partial(
  v.object({
    tags: v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('The tags associated with a resource.')),
    ]),
  }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const PutBotResponseSchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([BotNameSchema, v.pipe(v.any(), v.description('The name of the bot.'))]),
      description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('A description of the bot.')),
      ]),
      intents: v.intersect([
        IntentListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of <code>Intent</code> objects. For more information, see <a>PutBot</a>.',
          ),
        ),
      ]),
      enableModelImprovements: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether the bot uses accuracy improvements. <code>true</code> indicates that the bot is using the improvements, otherwise, <code>false</code>.',
          ),
        ),
      ]),
      nluIntentConfidenceThreshold: v.intersect([
        ConfidenceThresholdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The score that determines where Amazon Lex inserts the <code>AMAZON.FallbackIntent</code>, <code>AMAZON.KendraSearchIntent</code>, or both when returning alternative intents in a <a href="https://docs.aws.amazon.com/lex/latest/dg/API_runtime_PostContent.html">PostContent</a> or <a href="https://docs.aws.amazon.com/lex/latest/dg/API_runtime_PostText.html">PostText</a> response. <code>AMAZON.FallbackIntent</code> is inserted if the confidence score for all intents is below this value. <code>AMAZON.KendraSearchIntent</code> is only inserted if it is configured for the bot.',
          ),
        ),
      ]),
      clarificationPrompt: v.intersect([
        PromptSchema,
        v.pipe(
          v.any(),
          v.description(
            " The prompts that Amazon Lex uses when it doesn't understand the user's intent. For more information, see <a>PutBot</a>. ",
          ),
        ),
      ]),
      abortStatement: v.intersect([
        StatementSchema,
        v.pipe(
          v.any(),
          v.description(
            'The message that Amazon Lex uses to cancel a conversation. For more information, see <a>PutBot</a>.',
          ),
        ),
      ]),
      status: v.intersect([
        StatusSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p> When you send a request to create a bot with <code>processBehavior</code> set to <code>BUILD</code>, Amazon Lex sets the <code>status</code> response element to <code>BUILDING</code>.</p> <p>In the <code>READY_BASIC_TESTING</code> state you can test the bot with user inputs that exactly match the utterances configured for the bot's intents and values in the slot types.</p> <p>If Amazon Lex can't build the bot, Amazon Lex sets <code>status</code> to <code>FAILED</code>. Amazon Lex returns the reason for the failure in the <code>failureReason</code> response element. </p> <p>When you set <code>processBehavior</code> to <code>SAVE</code>, Amazon Lex sets the status code to <code>NOT BUILT</code>.</p> <p>When the bot is in the <code>READY</code> state you can test and publish the bot.</p>",
          ),
        ),
      ]),
      failureReason: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'If <code>status</code> is <code>FAILED</code>, Amazon Lex provides the reason that it failed to build the bot.',
          ),
        ),
      ]),
      lastUpdatedDate: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date that the bot was updated. When you create a resource, the creation date and last updated date are the same.',
          ),
        ),
      ]),
      createdDate: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The date that the bot was created.')),
      ]),
      idleSessionTTLInSeconds: v.intersect([
        SessionTTLSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum length of time that Amazon Lex retains the data gathered in a conversation. For more information, see <a>PutBot</a>.',
          ),
        ),
      ]),
      voiceId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Polly voice ID that Amazon Lex uses for voice interaction with the user. For more information, see <a>PutBot</a>.',
          ),
        ),
      ]),
      checksum: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Checksum of the bot that you created.')),
      ]),
      version: v.intersect([
        VersionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The version of the bot. For a new bot, the version is always <code>$LATEST</code>.',
          ),
        ),
      ]),
      locale: v.intersect([
        LocaleSchema,
        v.pipe(v.any(), v.description(' The target locale for the bot. ')),
      ]),
      childDirected: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>For each Amazon Lex bot created with the Amazon Lex Model Building Service, you must specify whether your use of Amazon Lex is related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to the Children\'s Online Privacy Protection Act (COPPA) by specifying <code>true</code> or <code>false</code> in the <code>childDirected</code> field. By specifying <code>true</code> in the <code>childDirected</code> field, you confirm that your use of Amazon Lex <b>is</b> related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA. By specifying <code>false</code> in the <code>childDirected</code> field, you confirm that your use of Amazon Lex <b>is not</b> related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA. You may not specify a default value for the <code>childDirected</code> field that does not accurately reflect whether your use of Amazon Lex is related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA.</p> <p>If your use of Amazon Lex relates to a website, program, or other application that is directed in whole or in part, to children under age 13, you must obtain any required verifiable parental consent under COPPA. For information regarding the use of Amazon Lex in connection with websites, programs, or other applications that are directed or targeted, in whole or in part, to children under age 13, see the <a href="https://aws.amazon.com/lex/faqs#data-security">Amazon Lex FAQ.</a> </p>',
          ),
        ),
      ]),
      createVersion: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            ' <code>True</code> if a new version of the bot was created. If the <code>createVersion</code> field was not specified in the request, the <code>createVersion</code> field is set to false in the response.',
          ),
        ),
      ]),
      detectSentiment: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            ' <code>true</code> if the bot is configured to send user utterances to Amazon Comprehend for sentiment analysis. If the <code>detectSentiment</code> field was not specified in the request, the <code>detectSentiment</code> field is <code>false</code> in the response.',
          ),
        ),
      ]),
      tags: v.intersect([
        TagListSchema,
        v.pipe(v.any(), v.description('A list of tags associated with the bot.')),
      ]),
    }),
  ),
  v.metadata({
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
  }),
)

export type PutBotResponse = v.InferOutput<typeof PutBotResponseSchema>

export const PutBotAliasResponseSchema = v.partial(
  v.object({
    name: v.intersect([AliasNameSchema, v.pipe(v.any(), v.description('The name of the alias.'))]),
    description: v.intersect([
      DescriptionSchema,
      v.pipe(v.any(), v.description('A description of the alias.')),
    ]),
    botVersion: v.intersect([
      VersionSchema,
      v.pipe(v.any(), v.description('The version of the bot that the alias points to.')),
    ]),
    botName: v.intersect([
      BotNameSchema,
      v.pipe(v.any(), v.description('The name of the bot that the alias points to.')),
    ]),
    lastUpdatedDate: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'The date that the bot alias was updated. When you create a resource, the creation date and the last updated date are the same.',
        ),
      ),
    ]),
    createdDate: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The date that the bot alias was created.')),
    ]),
    checksum: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The checksum for the current version of the alias.')),
    ]),
    conversationLogs: v.intersect([
      ConversationLogsResponseSchema,
      v.pipe(
        v.any(),
        v.description(
          'The settings that determine how Amazon Lex uses conversation logs for the alias.',
        ),
      ),
    ]),
    tags: v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('A list of tags associated with a bot.')),
    ]),
  }),
)

export type PutBotAliasResponse = v.InferOutput<typeof PutBotAliasResponseSchema>

export const LogSettingsRequestSchema = v.pipe(
  v.object({
    logType: v.intersect([
      LogTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The type of logging to enable. Text logs are delivered to a CloudWatch Logs log group. Audio logs are delivered to an S3 bucket.',
        ),
      ),
    ]),
    destination: v.intersect([
      DestinationSchema,
      v.pipe(
        v.any(),
        v.description(
          'Where the logs will be delivered. Text logs are delivered to a CloudWatch Logs log group. Audio logs are delivered to an S3 bucket.',
        ),
      ),
    ]),
    kmsKeyArn: v.optional(
      v.intersect([
        KmsKeyArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the AWS KMS customer managed key for encrypting audio logs delivered to an S3 bucket. The key does not apply to CloudWatch Logs and is optional for S3 buckets.',
          ),
        ),
      ]),
    ),
    resourceArn: v.intersect([
      ResourceArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the CloudWatch Logs log group or S3 bucket where the logs should be delivered.',
        ),
      ),
    ]),
  }),
  v.description('Settings used to configure delivery mode and destination for conversation logs.'),
)

export type LogSettingsRequest = v.InferOutput<typeof LogSettingsRequestSchema>

export const LogSettingsRequestListSchema = v.array(LogSettingsRequestSchema)

export type LogSettingsRequestList = v.InferOutput<typeof LogSettingsRequestListSchema>

export const PutIntentResponseSchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([
        IntentNameSchema,
        v.pipe(v.any(), v.description('The name of the intent.')),
      ]),
      description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('A description of the intent.')),
      ]),
      slots: v.intersect([
        SlotListSchema,
        v.pipe(
          v.any(),
          v.description('An array of intent slots that are configured for the intent.'),
        ),
      ]),
      sampleUtterances: v.intersect([
        IntentUtteranceListSchema,
        v.pipe(
          v.any(),
          v.description(' An array of sample utterances that are configured for the intent. '),
        ),
      ]),
      confirmationPrompt: v.intersect([
        PromptSchema,
        v.pipe(
          v.any(),
          v.description(
            'If defined in the intent, Amazon Lex prompts the user to confirm the intent before fulfilling it.',
          ),
        ),
      ]),
      rejectionStatement: v.intersect([
        StatementSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the user answers "no" to the question defined in <code>confirmationPrompt</code> Amazon Lex responds with this statement to acknowledge that the intent was canceled. ',
          ),
        ),
      ]),
      followUpPrompt: v.intersect([
        FollowUpPromptSchema,
        v.pipe(
          v.any(),
          v.description(
            'If defined in the intent, Amazon Lex uses this prompt to solicit additional user activity after the intent is fulfilled.',
          ),
        ),
      ]),
      conclusionStatement: v.intersect([
        StatementSchema,
        v.pipe(
          v.any(),
          v.description(
            'After the Lambda function specified in the<code>fulfillmentActivity</code>intent fulfills the intent, Amazon Lex conveys this statement to the user.',
          ),
        ),
      ]),
      dialogCodeHook: v.intersect([
        CodeHookSchema,
        v.pipe(
          v.any(),
          v.description(
            'If defined in the intent, Amazon Lex invokes this Lambda function for each user input.',
          ),
        ),
      ]),
      fulfillmentActivity: v.intersect([
        FulfillmentActivitySchema,
        v.pipe(
          v.any(),
          v.description(
            'If defined in the intent, Amazon Lex invokes this Lambda function to fulfill the intent after the user provides all of the information required by the intent.',
          ),
        ),
      ]),
      parentIntentSignature: v.intersect([
        BuiltinIntentSignatureSchema,
        v.pipe(
          v.any(),
          v.description(
            'A unique identifier for the built-in intent that this intent is based on.',
          ),
        ),
      ]),
      lastUpdatedDate: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date that the intent was updated. When you create a resource, the creation date and last update dates are the same.',
          ),
        ),
      ]),
      createdDate: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The date that the intent was created.')),
      ]),
      version: v.intersect([
        VersionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The version of the intent. For a new intent, the version is always <code>$LATEST</code>.',
          ),
        ),
      ]),
      checksum: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Checksum of the <code>$LATEST</code>version of the intent created or updated.',
          ),
        ),
      ]),
      createVersion: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            ' <code>True</code> if a new version of the intent was created. If the <code>createVersion</code> field was not specified in the request, the <code>createVersion</code> field is set to false in the response.',
          ),
        ),
      ]),
      kendraConfiguration: v.intersect([
        KendraConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Configuration information, if any, required to connect to an Amazon Kendra index and use the <code>AMAZON.KendraSearchIntent</code> intent.',
          ),
        ),
      ]),
      inputContexts: v.intersect([
        InputContextListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of <code>InputContext</code> objects that lists the contexts that must be active for Amazon Lex to choose the intent in a conversation with the user.',
          ),
        ),
      ]),
      outputContexts: v.intersect([
        OutputContextListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of <code>OutputContext</code> objects that lists the contexts that the intent activates when the intent is fulfilled.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({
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
  }),
)

export type PutIntentResponse = v.InferOutput<typeof PutIntentResponseSchema>

export const PutSlotTypeResponseSchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([
        SlotTypeNameSchema,
        v.pipe(v.any(), v.description('The name of the slot type.')),
      ]),
      description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('A description of the slot type.')),
      ]),
      enumerationValues: v.intersect([
        EnumerationValuesSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of <code>EnumerationValue</code> objects that defines the values that the slot type can take.',
          ),
        ),
      ]),
      lastUpdatedDate: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date that the slot type was updated. When you create a slot type, the creation date and last update date are the same.',
          ),
        ),
      ]),
      createdDate: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The date that the slot type was created.')),
      ]),
      version: v.intersect([
        VersionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The version of the slot type. For a new slot type, the version is always <code>$LATEST</code>. ',
          ),
        ),
      ]),
      checksum: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('Checksum of the <code>$LATEST</code> version of the slot type.'),
        ),
      ]),
      valueSelectionStrategy: v.intersect([
        SlotValueSelectionStrategySchema,
        v.pipe(
          v.any(),
          v.description(
            'The slot resolution strategy that Amazon Lex uses to determine the value of the slot. For more information, see <a>PutSlotType</a>.',
          ),
        ),
      ]),
      createVersion: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            ' <code>True</code> if a new version of the slot type was created. If the <code>createVersion</code> field was not specified in the request, the <code>createVersion</code> field is set to false in the response.',
          ),
        ),
      ]),
      parentSlotTypeSignature: v.intersect([
        CustomOrBuiltinSlotTypeNameSchema,
        v.pipe(
          v.any(),
          v.description('The built-in slot type used as the parent of the slot type.'),
        ),
      ]),
      slotTypeConfigurations: v.intersect([
        SlotTypeConfigurationsSchema,
        v.pipe(
          v.any(),
          v.description('Configuration information that extends the parent built-in slot type.'),
        ),
      ]),
    }),
  ),
  v.metadata({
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
  }),
)

export type PutSlotTypeResponse = v.InferOutput<typeof PutSlotTypeResponseSchema>

export const StartImportResponseSchema = v.partial(
  v.object({
    name: v.intersect([
      NameSchema,
      v.pipe(v.any(), v.description('The name given to the import job.')),
    ]),
    resourceType: v.intersect([
      ResourceTypeSchema,
      v.pipe(v.any(), v.description('The type of resource to import.')),
    ]),
    mergeStrategy: v.intersect([
      MergeStrategySchema,
      v.pipe(v.any(), v.description('The action to take when there is a merge conflict.')),
    ]),
    importId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The identifier for the specific import job.')),
    ]),
    importStatus: v.intersect([
      ImportStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          'The status of the import job. If the status is <code>FAILED</code>, you can get the reason for the failure using the <code>GetImport</code> operation.',
        ),
      ),
    ]),
    tags: v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('A list of tags added to the imported bot.')),
    ]),
    createdDate: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description('A timestamp for the date and time that the import job was requested.'),
      ),
    ]),
  }),
)

export type StartImportResponse = v.InferOutput<typeof StartImportResponseSchema>

export const StartMigrationResponseSchema = v.partial(
  v.object({
    v1BotName: v.intersect([
      BotNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the Amazon Lex V1 bot that you are migrating to Amazon Lex V2.'),
      ),
    ]),
    v1BotVersion: v.intersect([
      VersionSchema,
      v.pipe(v.any(), v.description('The version of the bot to migrate to Amazon Lex V2. ')),
    ]),
    v1BotLocale: v.intersect([
      LocaleSchema,
      v.pipe(v.any(), v.description('The locale used for the Amazon Lex V1 bot. ')),
    ]),
    v2BotId: v.intersect([
      V2BotIdSchema,
      v.pipe(v.any(), v.description('The unique identifier for the Amazon Lex V2 bot. ')),
    ]),
    v2BotRole: v.intersect([
      IamRoleArnSchema,
      v.pipe(
        v.any(),
        v.description('The IAM role that Amazon Lex uses to run the Amazon Lex V2 bot.'),
      ),
    ]),
    migrationId: v.intersect([
      MigrationIdSchema,
      v.pipe(
        v.any(),
        v.description('The unique identifier that Amazon Lex assigned to the migration.'),
      ),
    ]),
    migrationStrategy: v.intersect([
      MigrationStrategySchema,
      v.pipe(v.any(), v.description('The strategy used to conduct the migration.')),
    ]),
    migrationTimestamp: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The date and time that the migration started.')),
    ]),
  }),
)

export type StartMigrationResponse = v.InferOutput<typeof StartMigrationResponseSchema>

export const AccessDeniedExceptionSchema = v.any()

export type AccessDeniedException = v.InferOutput<typeof AccessDeniedExceptionSchema>

export const TagResourceResponseSchema = v.partial(v.object({}))

export type TagResourceResponse = v.InferOutput<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = v.partial(v.object({}))

export type UntagResourceResponse = v.InferOutput<typeof UntagResourceResponseSchema>

export const AliasNameOrListAllSchema = v.pipe(
  v.string(),
  v.regex(/^(-|^([A-Za-z]_?)+$)$/),
  v.minCodePoints(1),
  v.maxCodePoints(100),
)

export type AliasNameOrListAll = v.InferOutput<typeof AliasNameOrListAllSchema>

export const AmazonResourceNameSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(1011),
)

export type AmazonResourceName = v.InferOutput<typeof AmazonResourceNameSchema>

export const BlobSchema = v.string()

export type Blob = v.InferOutput<typeof BlobSchema>

export const BotVersionsSchema = v.pipe(v.array(VersionSchema), v.minLength(1), v.maxLength(5))

export type BotVersions = v.InferOutput<typeof BotVersionsSchema>

export const ConversationLogsRequestSchema = v.pipe(
  v.object({
    logSettings: v.intersect([
      LogSettingsRequestListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The settings for your conversation logs. You can log the conversation text, conversation audio, or both.',
        ),
      ),
    ]),
    iamRoleArn: v.intersect([
      IamRoleArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of an IAM role with permission to write to your CloudWatch Logs for text logs and your S3 bucket for audio logs. If audio encryption is enabled, this role also provides access permission for the AWS KMS key used for encrypting audio logs. For more information, see <a href="https://docs.aws.amazon.com/lex/latest/dg/conversation-logs-role-and-policy.html">Creating an IAM Role and Policy for Conversation Logs</a>.',
        ),
      ),
    ]),
  }),
  v.description('Provides the settings needed for conversation logs.'),
)

export type ConversationLogsRequest = v.InferOutput<typeof ConversationLogsRequestSchema>

export const CreateBotVersionRequestSchema = v.partial(
  v.object({
    checksum: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "Identifies a specific revision of the <code>$LATEST</code> version of the bot. If you specify a checksum and the <code>$LATEST</code> version of the bot has a different checksum, a <code>PreconditionFailedException</code> exception is returned and Amazon Lex doesn't publish a new version. If you don't specify a checksum, Amazon Lex publishes the <code>$LATEST</code> version.",
        ),
      ),
    ]),
  }),
)

export type CreateBotVersionRequest = v.InferOutput<typeof CreateBotVersionRequestSchema>

export const CreateIntentVersionRequestSchema = v.partial(
  v.object({
    checksum: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "Checksum of the <code>$LATEST</code> version of the intent that should be used to create the new version. If you specify a checksum and the <code>$LATEST</code> version of the intent has a different checksum, Amazon Lex returns a <code>PreconditionFailedException</code> exception and doesn't publish a new version. If you don't specify a checksum, Amazon Lex publishes the <code>$LATEST</code> version.",
        ),
      ),
    ]),
  }),
)

export type CreateIntentVersionRequest = v.InferOutput<typeof CreateIntentVersionRequestSchema>

export const CreateSlotTypeVersionRequestSchema = v.partial(
  v.object({
    checksum: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "Checksum for the <code>$LATEST</code> version of the slot type that you want to publish. If you specify a checksum and the <code>$LATEST</code> version of the slot type has a different checksum, Amazon Lex returns a <code>PreconditionFailedException</code> exception and doesn't publish the new version. If you don't specify a checksum, Amazon Lex publishes the <code>$LATEST</code> version.",
        ),
      ),
    ]),
  }),
)

export type CreateSlotTypeVersionRequest = v.InferOutput<typeof CreateSlotTypeVersionRequestSchema>

export const DeleteBotAliasRequestSchema = v.partial(v.object({}))

export type DeleteBotAliasRequest = v.InferOutput<typeof DeleteBotAliasRequestSchema>

export const DeleteBotChannelAssociationRequestSchema = v.partial(v.object({}))

export type DeleteBotChannelAssociationRequest = v.InferOutput<
  typeof DeleteBotChannelAssociationRequestSchema
>

export const DeleteBotRequestSchema = v.partial(v.object({}))

export type DeleteBotRequest = v.InferOutput<typeof DeleteBotRequestSchema>

export const DeleteBotVersionRequestSchema = v.partial(v.object({}))

export type DeleteBotVersionRequest = v.InferOutput<typeof DeleteBotVersionRequestSchema>

export const DeleteIntentRequestSchema = v.partial(v.object({}))

export type DeleteIntentRequest = v.InferOutput<typeof DeleteIntentRequestSchema>

export const DeleteIntentVersionRequestSchema = v.partial(v.object({}))

export type DeleteIntentVersionRequest = v.InferOutput<typeof DeleteIntentVersionRequestSchema>

export const DeleteSlotTypeRequestSchema = v.partial(v.object({}))

export type DeleteSlotTypeRequest = v.InferOutput<typeof DeleteSlotTypeRequestSchema>

export const DeleteSlotTypeVersionRequestSchema = v.partial(v.object({}))

export type DeleteSlotTypeVersionRequest = v.InferOutput<typeof DeleteSlotTypeVersionRequestSchema>

export const UserIdSchema = v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(100))

export type UserId = v.InferOutput<typeof UserIdSchema>

export const DeleteUtterancesRequestSchema = v.partial(v.object({}))

export type DeleteUtterancesRequest = v.InferOutput<typeof DeleteUtterancesRequestSchema>

export const GetBotAliasRequestSchema = v.partial(v.object({}))

export type GetBotAliasRequest = v.InferOutput<typeof GetBotAliasRequestSchema>

export const MaxResultsSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50))

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const GetBotAliasesRequestSchema = v.partial(v.object({}))

export type GetBotAliasesRequest = v.InferOutput<typeof GetBotAliasesRequestSchema>

export const GetBotChannelAssociationRequestSchema = v.partial(v.object({}))

export type GetBotChannelAssociationRequest = v.InferOutput<
  typeof GetBotChannelAssociationRequestSchema
>

export const GetBotChannelAssociationsRequestSchema = v.partial(v.object({}))

export type GetBotChannelAssociationsRequest = v.InferOutput<
  typeof GetBotChannelAssociationsRequestSchema
>

export const GetBotRequestSchema = v.partial(v.object({}))

export type GetBotRequest = v.InferOutput<typeof GetBotRequestSchema>

export const GetBotVersionsRequestSchema = v.partial(v.object({}))

export type GetBotVersionsRequest = v.InferOutput<typeof GetBotVersionsRequestSchema>

export const GetBotsRequestSchema = v.partial(v.object({}))

export type GetBotsRequest = v.InferOutput<typeof GetBotsRequestSchema>

export const GetBuiltinIntentRequestSchema = v.partial(v.object({}))

export type GetBuiltinIntentRequest = v.InferOutput<typeof GetBuiltinIntentRequestSchema>

export const GetBuiltinIntentsRequestSchema = v.partial(v.object({}))

export type GetBuiltinIntentsRequest = v.InferOutput<typeof GetBuiltinIntentsRequestSchema>

export const GetBuiltinSlotTypesRequestSchema = v.partial(v.object({}))

export type GetBuiltinSlotTypesRequest = v.InferOutput<typeof GetBuiltinSlotTypesRequestSchema>

export const GetExportRequestSchema = v.partial(v.object({}))

export type GetExportRequest = v.InferOutput<typeof GetExportRequestSchema>

export const GetImportRequestSchema = v.partial(v.object({}))

export type GetImportRequest = v.InferOutput<typeof GetImportRequestSchema>

export const GetIntentRequestSchema = v.partial(v.object({}))

export type GetIntentRequest = v.InferOutput<typeof GetIntentRequestSchema>

export const GetIntentVersionsRequestSchema = v.partial(v.object({}))

export type GetIntentVersionsRequest = v.InferOutput<typeof GetIntentVersionsRequestSchema>

export const GetIntentsRequestSchema = v.partial(v.object({}))

export type GetIntentsRequest = v.InferOutput<typeof GetIntentsRequestSchema>

export const GetMigrationRequestSchema = v.partial(v.object({}))

export type GetMigrationRequest = v.InferOutput<typeof GetMigrationRequestSchema>

export const MigrationSortAttributeSchema = v.picklist(['V1_BOT_NAME', 'MIGRATION_DATE_TIME'])

export type MigrationSortAttribute = v.InferOutput<typeof MigrationSortAttributeSchema>

export const SortOrderSchema = v.picklist(['ASCENDING', 'DESCENDING'])

export type SortOrder = v.InferOutput<typeof SortOrderSchema>

export const GetMigrationsRequestSchema = v.partial(v.object({}))

export type GetMigrationsRequest = v.InferOutput<typeof GetMigrationsRequestSchema>

export const GetSlotTypeRequestSchema = v.partial(v.object({}))

export type GetSlotTypeRequest = v.InferOutput<typeof GetSlotTypeRequestSchema>

export const GetSlotTypeVersionsRequestSchema = v.partial(v.object({}))

export type GetSlotTypeVersionsRequest = v.InferOutput<typeof GetSlotTypeVersionsRequestSchema>

export const GetSlotTypesRequestSchema = v.partial(v.object({}))

export type GetSlotTypesRequest = v.InferOutput<typeof GetSlotTypesRequestSchema>

export const StatusTypeSchema = v.picklist(['Detected', 'Missed'])

export type StatusType = v.InferOutput<typeof StatusTypeSchema>

export const GetUtterancesViewRequestSchema = v.partial(v.object({}))

export type GetUtterancesViewRequest = v.InferOutput<typeof GetUtterancesViewRequestSchema>

export const ListTagsForResourceRequestSchema = v.partial(v.object({}))

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const ProcessBehaviorSchema = v.picklist(['SAVE', 'BUILD'])

export type ProcessBehavior = v.InferOutput<typeof ProcessBehaviorSchema>

export const PutBotAliasRequestSchema = v.object({
  description: v.optional(
    v.intersect([DescriptionSchema, v.pipe(v.any(), v.description('A description of the alias.'))]),
  ),
  botVersion: v.intersect([
    VersionSchema,
    v.pipe(v.any(), v.description('The version of the bot.')),
  ]),
  checksum: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>Identifies a specific revision of the <code>$LATEST</code> version.</p> <p>When you create a new bot alias, leave the <code>checksum</code> field blank. If you specify a checksum you get a <code>BadRequestException</code> exception.</p> <p>When you want to update a bot alias, set the <code>checksum</code> field to the checksum of the most recent revision of the <code>$LATEST</code> version. If you don't specify the <code> checksum</code> field, or if the checksum does not match the <code>$LATEST</code> version, you get a <code>PreconditionFailedException</code> exception.</p>",
        ),
      ),
    ]),
  ),
  conversationLogs: v.optional(
    v.intersect([
      ConversationLogsRequestSchema,
      v.pipe(v.any(), v.description('Settings for conversation logs for the alias.')),
    ]),
  ),
  tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          "A list of tags to add to the bot alias. You can only add tags when you create an alias, you can't use the <code>PutBotAlias</code> operation to update the tags on a bot alias. To update tags, use the <code>TagResource</code> operation.",
        ),
      ),
    ]),
  ),
})

export type PutBotAliasRequest = v.InferOutput<typeof PutBotAliasRequestSchema>

export const PutBotRequestSchema = v.object({
  description: v.optional(
    v.intersect([DescriptionSchema, v.pipe(v.any(), v.description('A description of the bot.'))]),
  ),
  intents: v.optional(
    v.intersect([
      IntentListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of <code>Intent</code> objects. Each intent represents a command that a user can express. For example, a pizza ordering bot might support an OrderPizza intent. For more information, see <a>how-it-works</a>.',
        ),
      ),
    ]),
  ),
  enableModelImprovements: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Set to <code>true</code> to enable access to natural language understanding improvements. </p> <p>When you set the <code>enableModelImprovements</code> parameter to <code>true</code> you can use the <code>nluIntentConfidenceThreshold</code> parameter to configure confidence scores. For more information, see <a href="https://docs.aws.amazon.com/lex/latest/dg/confidence-scores.html">Confidence Scores</a>.</p> <p>You can only set the <code>enableModelImprovements</code> parameter in certain Regions. If you set the parameter to <code>true</code>, your bot has access to accuracy improvements.</p> <p>The Regions where you can set the <code>enableModelImprovements</code> parameter to <code>true</code> are:</p> <ul> <li> <p>US East (N. Virginia) (us-east-1)</p> </li> <li> <p>US West (Oregon) (us-west-2)</p> </li> <li> <p>Asia Pacific (Sydney) (ap-southeast-2)</p> </li> <li> <p>EU (Ireland) (eu-west-1)</p> </li> </ul> <p>In other Regions, the <code>enableModelImprovements</code> parameter is set to <code>true</code> by default. In these Regions setting the parameter to <code>false</code> throws a <code>ValidationException</code> exception.</p>',
        ),
      ),
    ]),
  ),
  nluIntentConfidenceThreshold: v.optional(
    v.intersect([
      ConfidenceThresholdSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Determines the threshold where Amazon Lex will insert the <code>AMAZON.FallbackIntent</code>, <code>AMAZON.KendraSearchIntent</code>, or both when returning alternative intents in a <a href="https://docs.aws.amazon.com/lex/latest/dg/API_runtime_PostContent.html">PostContent</a> or <a href="https://docs.aws.amazon.com/lex/latest/dg/API_runtime_PostText.html">PostText</a> response. <code>AMAZON.FallbackIntent</code> and <code>AMAZON.KendraSearchIntent</code> are only inserted if they are configured for the bot.</p> <p>You must set the <code>enableModelImprovements</code> parameter to <code>true</code> to use confidence scores in the following regions.</p> <ul> <li> <p>US East (N. Virginia) (us-east-1)</p> </li> <li> <p>US West (Oregon) (us-west-2)</p> </li> <li> <p>Asia Pacific (Sydney) (ap-southeast-2)</p> </li> <li> <p>EU (Ireland) (eu-west-1)</p> </li> </ul> <p>In other Regions, the <code>enableModelImprovements</code> parameter is set to <code>true</code> by default.</p> <p>For example, suppose a bot is configured with the confidence threshold of 0.80 and the <code>AMAZON.FallbackIntent</code>. Amazon Lex returns three alternative intents with the following confidence scores: IntentA (0.70), IntentB (0.60), IntentC (0.50). The response from the <code>PostText</code> operation would be:</p> <ul> <li> <p>AMAZON.FallbackIntent</p> </li> <li> <p>IntentA</p> </li> <li> <p>IntentB</p> </li> <li> <p>IntentC</p> </li> </ul>',
        ),
      ),
    ]),
  ),
  clarificationPrompt: v.optional(
    v.intersect([
      PromptSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>When Amazon Lex doesn\'t understand the user\'s intent, it uses this message to get clarification. To specify how many times Amazon Lex should repeat the clarification prompt, use the <code>maxAttempts</code> field. If Amazon Lex still doesn\'t understand, it sends the message in the <code>abortStatement</code> field. </p> <p>When you create a clarification prompt, make sure that it suggests the correct response from the user. for example, for a bot that orders pizza and drinks, you might create this clarification prompt: "What would you like to do? You can say \'Order a pizza\' or \'Order a drink.\'"</p> <p>If you have defined a fallback intent, it will be invoked if the clarification prompt is repeated the number of times defined in the <code>maxAttempts</code> field. For more information, see <a href="https://docs.aws.amazon.com/lex/latest/dg/built-in-intent-fallback.html"> AMAZON.FallbackIntent</a>.</p> <p>If you don\'t define a clarification prompt, at runtime Amazon Lex will return a 400 Bad Request exception in three cases: </p> <ul> <li> <p>Follow-up prompt - When the user responds to a follow-up prompt but does not provide an intent. For example, in response to a follow-up prompt that says "Would you like anything else today?" the user says "Yes." Amazon Lex will return a 400 Bad Request exception because it does not have a clarification prompt to send to the user to get an intent.</p> </li> <li> <p>Lambda function - When using a Lambda function, you return an <code>ElicitIntent</code> dialog type. Since Amazon Lex does not have a clarification prompt to get an intent from the user, it returns a 400 Bad Request exception.</p> </li> <li> <p>PutSession operation - When using the <code>PutSession</code> operation, you send an <code>ElicitIntent</code> dialog type. Since Amazon Lex does not have a clarification prompt to get an intent from the user, it returns a 400 Bad Request exception.</p> </li> </ul>',
        ),
      ),
    ]),
  ),
  abortStatement: v.optional(
    v.intersect([
      StatementSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>When Amazon Lex can\'t understand the user\'s input in context, it tries to elicit the information a few times. After that, Amazon Lex sends the message defined in <code>abortStatement</code> to the user, and then cancels the conversation. To set the number of retries, use the <code>valueElicitationPrompt</code> field for the slot type. </p> <p>For example, in a pizza ordering bot, Amazon Lex might ask a user "What type of crust would you like?" If the user\'s response is not one of the expected responses (for example, "thin crust, "deep dish," etc.), Amazon Lex tries to elicit a correct response a few more times. </p> <p>For example, in a pizza ordering application, <code>OrderPizza</code> might be one of the intents. This intent might require the <code>CrustType</code> slot. You specify the <code>valueElicitationPrompt</code> field when you create the <code>CrustType</code> slot.</p> <p>If you have defined a fallback intent the cancel statement will not be sent to the user, the fallback intent is used instead. For more information, see <a href="https://docs.aws.amazon.com/lex/latest/dg/built-in-intent-fallback.html"> AMAZON.FallbackIntent</a>.</p>',
        ),
      ),
    ]),
  ),
  idleSessionTTLInSeconds: v.optional(
    v.intersect([
      SessionTTLSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The maximum time in seconds that Amazon Lex retains the data gathered in a conversation.</p> <p>A user interaction session remains active for the amount of time specified. If no conversation occurs during this time, the session expires and Amazon Lex deletes any data provided before the timeout.</p> <p>For example, suppose that a user chooses the OrderPizza intent, but gets sidetracked halfway through placing an order. If the user doesn't complete the order within the specified time, Amazon Lex discards the slot information that it gathered, and the user must start over.</p> <p>If you don't include the <code>idleSessionTTLInSeconds</code> element in a <code>PutBot</code> operation request, Amazon Lex uses the default value. This is also true if the request replaces an existing bot.</p> <p>The default is 300 seconds (5 minutes).</p>",
        ),
      ),
    ]),
  ),
  voiceId: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Polly voice ID that you want Amazon Lex to use for voice interactions with the user. The locale configured for the voice must match the locale of the bot. For more information, see <a href="https://docs.aws.amazon.com/polly/latest/dg/voicelist.html">Voices in Amazon Polly</a> in the <i>Amazon Polly Developer Guide</i>.',
        ),
      ),
    ]),
  ),
  checksum: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>Identifies a specific revision of the <code>$LATEST</code> version.</p> <p>When you create a new bot, leave the <code>checksum</code> field blank. If you specify a checksum you get a <code>BadRequestException</code> exception.</p> <p>When you want to update a bot, set the <code>checksum</code> field to the checksum of the most recent revision of the <code>$LATEST</code> version. If you don't specify the <code> checksum</code> field, or if the checksum does not match the <code>$LATEST</code> version, you get a <code>PreconditionFailedException</code> exception.</p>",
        ),
      ),
    ]),
  ),
  processBehavior: v.optional(
    v.intersect([
      ProcessBehaviorSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>If you set the <code>processBehavior</code> element to <code>BUILD</code>, Amazon Lex builds the bot so that it can be run. If you set the element to <code>SAVE</code> Amazon Lex saves the bot, but doesn't build it. </p> <p>If you don't specify this value, the default value is <code>BUILD</code>.</p>",
        ),
      ),
    ]),
  ),
  locale: v.intersect([
    LocaleSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p> Specifies the target locale for the bot. Any intent used in the bot must be compatible with the locale of the bot. </p> <p>The default is <code>en-US</code>.</p>',
      ),
    ),
  ]),
  childDirected: v.intersect([
    BooleanSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>For each Amazon Lex bot created with the Amazon Lex Model Building Service, you must specify whether your use of Amazon Lex is related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to the Children\'s Online Privacy Protection Act (COPPA) by specifying <code>true</code> or <code>false</code> in the <code>childDirected</code> field. By specifying <code>true</code> in the <code>childDirected</code> field, you confirm that your use of Amazon Lex <b>is</b> related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA. By specifying <code>false</code> in the <code>childDirected</code> field, you confirm that your use of Amazon Lex <b>is not</b> related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA. You may not specify a default value for the <code>childDirected</code> field that does not accurately reflect whether your use of Amazon Lex is related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA.</p> <p>If your use of Amazon Lex relates to a website, program, or other application that is directed in whole or in part, to children under age 13, you must obtain any required verifiable parental consent under COPPA. For information regarding the use of Amazon Lex in connection with websites, programs, or other applications that are directed or targeted, in whole or in part, to children under age 13, see the <a href="https://aws.amazon.com/lex/faqs#data-security">Amazon Lex FAQ.</a> </p>',
      ),
    ),
  ]),
  detectSentiment: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          "When set to <code>true</code> user utterances are sent to Amazon Comprehend for sentiment analysis. If you don't specify <code>detectSentiment</code>, the default is <code>false</code>.",
        ),
      ),
    ]),
  ),
  createVersion: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          "When set to <code>true</code> a new numbered version of the bot is created. This is the same as calling the <code>CreateBotVersion</code> operation. If you don't specify <code>createVersion</code>, the default is <code>false</code>.",
        ),
      ),
    ]),
  ),
  tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          "A list of tags to add to the bot. You can only add tags when you create a bot, you can't use the <code>PutBot</code> operation to update the tags on a bot. To update tags, use the <code>TagResource</code> operation.",
        ),
      ),
    ]),
  ),
})

export type PutBotRequest = v.InferOutput<typeof PutBotRequestSchema>

export const PutIntentRequestSchema = v.partial(
  v.object({
    description: v.intersect([
      DescriptionSchema,
      v.pipe(v.any(), v.description('A description of the intent.')),
    ]),
    slots: v.intersect([
      SlotListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of intent slots. At runtime, Amazon Lex elicits required slot values from the user using prompts defined in the slots. For more information, see <a>how-it-works</a>. ',
        ),
      ),
    ]),
    sampleUtterances: v.intersect([
      IntentUtteranceListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>An array of utterances (strings) that a user might say to signal the intent. For example, "I want {PizzaSize} pizza", "Order {Quantity} {PizzaSize} pizzas". </p> <p>In each utterance, a slot name is enclosed in curly braces. </p>',
        ),
      ),
    ]),
    confirmationPrompt: v.intersect([
      PromptSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Prompts the user to confirm the intent. This question should have a yes or no answer.</p> <p>Amazon Lex uses this prompt to ensure that the user acknowledges that the intent is ready for fulfillment. For example, with the <code>OrderPizza</code> intent, you might want to confirm that the order is correct before placing it. For other intents, such as intents that simply respond to user questions, you might not need to ask the user for confirmation before providing the information. </p> <note> <p>You you must provide both the <code>rejectionStatement</code> and the <code>confirmationPrompt</code>, or neither.</p> </note>',
        ),
      ),
    ]),
    rejectionStatement: v.intersect([
      StatementSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>When the user answers "no" to the question defined in <code>confirmationPrompt</code>, Amazon Lex responds with this statement to acknowledge that the intent was canceled. </p> <note> <p>You must provide both the <code>rejectionStatement</code> and the <code>confirmationPrompt</code>, or neither.</p> </note>',
        ),
      ),
    ]),
    followUpPrompt: v.intersect([
      FollowUpPromptSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Amazon Lex uses this prompt to solicit additional activity after fulfilling an intent. For example, after the <code>OrderPizza</code> intent is fulfilled, you might prompt the user to order a drink.</p> <p>The action that Amazon Lex takes depends on the user\'s response, as follows:</p> <ul> <li> <p>If the user says "Yes" it responds with the clarification prompt that is configured for the bot.</p> </li> <li> <p>if the user says "Yes" and continues with an utterance that triggers an intent it starts a conversation for the intent.</p> </li> <li> <p>If the user says "No" it responds with the rejection statement configured for the the follow-up prompt.</p> </li> <li> <p>If it doesn\'t recognize the utterance it repeats the follow-up prompt again.</p> </li> </ul> <p>The <code>followUpPrompt</code> field and the <code>conclusionStatement</code> field are mutually exclusive. You can specify only one. </p>',
        ),
      ),
    ]),
    conclusionStatement: v.intersect([
      StatementSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p> The statement that you want Amazon Lex to convey to the user after the intent is successfully fulfilled by the Lambda function. </p> <p>This element is relevant only if you provide a Lambda function in the <code>fulfillmentActivity</code>. If you return the intent to the client application, you can't specify this element.</p> <note> <p>The <code>followUpPrompt</code> and <code>conclusionStatement</code> are mutually exclusive. You can specify only one.</p> </note>",
        ),
      ),
    ]),
    dialogCodeHook: v.intersect([
      CodeHookSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p> Specifies a Lambda function to invoke for each user input. You can invoke this Lambda function to personalize user interaction. </p> <p>For example, suppose your bot determines that the user is John. Your Lambda function might retrieve John's information from a backend database and prepopulate some of the values. For example, if you find that John is gluten intolerant, you might set the corresponding intent slot, <code>GlutenIntolerant</code>, to true. You might find John's phone number and set the corresponding session attribute. </p>",
        ),
      ),
    ]),
    fulfillmentActivity: v.intersect([
      FulfillmentActivitySchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Required. Describes how the intent is fulfilled. For example, after a user provides all of the information for a pizza order, <code>fulfillmentActivity</code> defines how the bot places an order with a local pizza store. </p> <p> You might configure Amazon Lex to return all of the intent information to the client application, or direct it to invoke a Lambda function that can process the intent (for example, place an order with a pizzeria). </p>',
        ),
      ),
    ]),
    parentIntentSignature: v.intersect([
      BuiltinIntentSignatureSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique identifier for the built-in intent to base this intent on. To find the signature for an intent, see <a href="https://developer.amazon.com/public/solutions/alexa/alexa-skills-kit/docs/built-in-intent-ref/standard-intents">Standard Built-in Intents</a> in the <i>Alexa Skills Kit</i>.',
        ),
      ),
    ]),
    checksum: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>Identifies a specific revision of the <code>$LATEST</code> version.</p> <p>When you create a new intent, leave the <code>checksum</code> field blank. If you specify a checksum you get a <code>BadRequestException</code> exception.</p> <p>When you want to update a intent, set the <code>checksum</code> field to the checksum of the most recent revision of the <code>$LATEST</code> version. If you don't specify the <code> checksum</code> field, or if the checksum does not match the <code>$LATEST</code> version, you get a <code>PreconditionFailedException</code> exception.</p>",
        ),
      ),
    ]),
    createVersion: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'When set to <code>true</code> a new numbered version of the intent is created. This is the same as calling the <code>CreateIntentVersion</code> operation. If you do not specify <code>createVersion</code>, the default is <code>false</code>.',
        ),
      ),
    ]),
    kendraConfiguration: v.intersect([
      KendraConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'Configuration information required to use the <code>AMAZON.KendraSearchIntent</code> intent to connect to an Amazon Kendra index. For more information, see <a href="http://docs.aws.amazon.com/lex/latest/dg/built-in-intent-kendra-search.html"> AMAZON.KendraSearchIntent</a>.',
        ),
      ),
    ]),
    inputContexts: v.intersect([
      InputContextListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of <code>InputContext</code> objects that lists the contexts that must be active for Amazon Lex to choose the intent in a conversation with the user.',
        ),
      ),
    ]),
    outputContexts: v.intersect([
      OutputContextListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of <code>OutputContext</code> objects that lists the contexts that the intent activates when the intent is fulfilled.',
        ),
      ),
    ]),
  }),
)

export type PutIntentRequest = v.InferOutput<typeof PutIntentRequestSchema>

export const PutSlotTypeRequestSchema = v.partial(
  v.object({
    description: v.intersect([
      DescriptionSchema,
      v.pipe(v.any(), v.description('A description of the slot type.')),
    ]),
    enumerationValues: v.intersect([
      EnumerationValuesSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>A list of <code>EnumerationValue</code> objects that defines the values that the slot type can take. Each value can have a list of <code>synonyms</code>, which are additional values that help train the machine learning model about the values that it resolves for a slot. </p> <p>A regular expression slot type doesn't require enumeration values. All other slot types require a list of enumeration values.</p> <p>When Amazon Lex resolves a slot value, it generates a resolution list that contains up to five possible values for the slot. If you are using a Lambda function, this resolution list is passed to the function. If you are not using a Lambda function you can choose to return the value that the user entered or the first value in the resolution list as the slot value. The <code>valueSelectionStrategy</code> field indicates the option to use. </p>",
        ),
      ),
    ]),
    checksum: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>Identifies a specific revision of the <code>$LATEST</code> version.</p> <p>When you create a new slot type, leave the <code>checksum</code> field blank. If you specify a checksum you get a <code>BadRequestException</code> exception.</p> <p>When you want to update a slot type, set the <code>checksum</code> field to the checksum of the most recent revision of the <code>$LATEST</code> version. If you don't specify the <code> checksum</code> field, or if the checksum does not match the <code>$LATEST</code> version, you get a <code>PreconditionFailedException</code> exception.</p>",
        ),
      ),
    ]),
    valueSelectionStrategy: v.intersect([
      SlotValueSelectionStrategySchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>Determines the slot resolution strategy that Amazon Lex uses to return slot type values. The field can be set to one of the following values:</p> <ul> <li> <p> <code>ORIGINAL_VALUE</code> - Returns the value entered by the user, if the user value is similar to the slot value.</p> </li> <li> <p> <code>TOP_RESOLUTION</code> - If there is a resolution list for the slot, return the first value in the resolution list as the slot type value. If there is no resolution list, null is returned.</p> </li> </ul> <p>If you don't specify the <code>valueSelectionStrategy</code>, the default is <code>ORIGINAL_VALUE</code>.</p>",
        ),
      ),
    ]),
    createVersion: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'When set to <code>true</code> a new numbered version of the slot type is created. This is the same as calling the <code>CreateSlotTypeVersion</code> operation. If you do not specify <code>createVersion</code>, the default is <code>false</code>.',
        ),
      ),
    ]),
    parentSlotTypeSignature: v.intersect([
      CustomOrBuiltinSlotTypeNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The built-in slot type used as the parent of the slot type. When you define a parent slot type, the new slot type has all of the same configuration as the parent.</p> <p>Only <code>AMAZON.AlphaNumeric</code> is supported.</p>',
        ),
      ),
    ]),
    slotTypeConfigurations: v.intersect([
      SlotTypeConfigurationsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Configuration information that extends the parent built-in slot type. The configuration is added to the settings for the parent slot type.',
        ),
      ),
    ]),
  }),
)

export type PutSlotTypeRequest = v.InferOutput<typeof PutSlotTypeRequestSchema>

export const StartImportRequestSchema = v.object({
  payload: v.intersect([
    BlobSchema,
    v.pipe(
      v.any(),
      v.description(
        'A zip archive in binary format. The archive should contain one file, a JSON file containing the resource to import. The resource should match the type specified in the <code>resourceType</code> field.',
      ),
    ),
  ]),
  resourceType: v.intersect([
    ResourceTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>Specifies the type of resource to export. Each resource also exports any resources that it depends on. </p> <ul> <li> <p>A bot exports dependent intents.</p> </li> <li> <p>An intent exports dependent slot types.</p> </li> </ul>',
      ),
    ),
  ]),
  mergeStrategy: v.intersect([
    MergeStrategySchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>Specifies the action that the <code>StartImport</code> operation should take when there is an existing resource with the same name.</p> <ul> <li> <p>FAIL_ON_CONFLICT - The import operation is stopped on the first conflict between a resource in the import file and an existing resource. The name of the resource causing the conflict is in the <code>failureReason</code> field of the response to the <code>GetImport</code> operation.</p> <p>OVERWRITE_LATEST - The import operation proceeds even if there is a conflict with an existing resource. The $LASTEST version of the existing resource is overwritten with the data from the import file.</p> </li> </ul>',
      ),
    ),
  ]),
  tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          "A list of tags to add to the imported bot. You can only add tags when you import a bot, you can't add tags to an intent or slot type.",
        ),
      ),
    ]),
  ),
})

export type StartImportRequest = v.InferOutput<typeof StartImportRequestSchema>

export const V2BotNameSchema = v.pipe(
  v.string(),
  v.regex(/^([0-9a-zA-Z][_-]?)+$/),
  v.minCodePoints(1),
  v.maxCodePoints(100),
)

export type V2BotName = v.InferOutput<typeof V2BotNameSchema>

export const StartMigrationRequestSchema = v.object({
  v1BotName: v.intersect([
    BotNameSchema,
    v.pipe(
      v.any(),
      v.description('The name of the Amazon Lex V1 bot that you are migrating to Amazon Lex V2.'),
    ),
  ]),
  v1BotVersion: v.intersect([
    VersionSchema,
    v.pipe(
      v.any(),
      v.description(
        'The version of the bot to migrate to Amazon Lex V2. You can migrate the <code>$LATEST</code> version as well as any numbered version.',
      ),
    ),
  ]),
  v2BotName: v.intersect([
    V2BotNameSchema,
    v.pipe(
      v.any(),
      v.description(
        "<p>The name of the Amazon Lex V2 bot that you are migrating the Amazon Lex V1 bot to. </p> <ul> <li> <p>If the Amazon Lex V2 bot doesn't exist, you must use the <code>CREATE_NEW</code> migration strategy.</p> </li> <li> <p>If the Amazon Lex V2 bot exists, you must use the <code>UPDATE_EXISTING</code> migration strategy to change the contents of the Amazon Lex V2 bot.</p> </li> </ul>",
      ),
    ),
  ]),
  v2BotRole: v.intersect([
    IamRoleArnSchema,
    v.pipe(
      v.any(),
      v.description('The IAM role that Amazon Lex uses to run the Amazon Lex V2 bot.'),
    ),
  ]),
  migrationStrategy: v.intersect([
    MigrationStrategySchema,
    v.pipe(
      v.any(),
      v.description(
        "<p>The strategy used to conduct the migration.</p> <ul> <li> <p> <code>CREATE_NEW</code> - Creates a new Amazon Lex V2 bot and migrates the Amazon Lex V1 bot to the new bot.</p> </li> <li> <p> <code>UPDATE_EXISTING</code> - Overwrites the existing Amazon Lex V2 bot metadata and the locale being migrated. It doesn't change any other locales in the Amazon Lex V2 bot. If the locale doesn't exist, a new locale is created in the Amazon Lex V2 bot.</p> </li> </ul>",
      ),
    ),
  ]),
})

export type StartMigrationRequest = v.InferOutput<typeof StartMigrationRequestSchema>

export const TagKeyListSchema = v.pipe(v.array(TagKeySchema), v.minLength(0), v.maxLength(200))

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const TagResourceRequestSchema = v.object({
  tags: v.intersect([
    TagListSchema,
    v.pipe(
      v.any(),
      v.description(
        'A list of tag keys to add to the resource. If a tag key already exists, the existing value is replaced with the new value.',
      ),
    ),
  ]),
})

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = v.partial(v.object({}))

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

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

export const postBotsNameVersionsHandler = defineHandler({
  param: v.object({
    name: v.pipe(v.string(), v.regex(/^([A-Za-z]_?)+$/), v.minCodePoints(2), v.maxCodePoints(50)),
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
  json: v.partial(
    v.object({
      checksum: v.pipe(
        v.string(),
        v.description(
          "Identifies a specific revision of the <code>$LATEST</code> version of the bot. If you specify a checksum and the <code>$LATEST</code> version of the bot has a different checksum, a <code>PreconditionFailedException</code> exception is returned and Amazon Lex doesn't publish a new version. If you don't specify a checksum, Amazon Lex publishes the <code>$LATEST</code> version.",
        ),
      ),
    }),
  ),
  response: CreateBotVersionResponseSchema,
})

export const deleteBotsNameHandler = defineHandler({
  param: v.object({
    name: v.pipe(v.string(), v.regex(/^([A-Za-z]_?)+$/), v.minCodePoints(2), v.maxCodePoints(50)),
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
})

export const getBotsBotNameAliasesNameHandler = defineHandler({
  param: v.object({
    name: v.pipe(v.string(), v.regex(/^([A-Za-z]_?)+$/), v.minCodePoints(1), v.maxCodePoints(100)),
    botName: v.pipe(
      v.string(),
      v.regex(/^([A-Za-z]_?)+$/),
      v.minCodePoints(2),
      v.maxCodePoints(50),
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
  response: GetBotAliasResponseSchema,
})

export const putBotsBotNameAliasesNameHandler = defineHandler({
  param: v.object({
    name: v.pipe(v.string(), v.regex(/^([A-Za-z]_?)+$/), v.minCodePoints(1), v.maxCodePoints(100)),
    botName: v.pipe(
      v.string(),
      v.regex(/^([A-Za-z]_?)+$/),
      v.minCodePoints(2),
      v.maxCodePoints(50),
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
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(200)),
        v.description('A description of the alias.'),
      ),
    ),
    botVersion: v.pipe(
      v.pipe(v.string(), v.regex(/\$LATEST|[0-9]+/), v.minCodePoints(1), v.maxCodePoints(64)),
      v.description('The version of the bot.'),
    ),
    checksum: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "<p>Identifies a specific revision of the <code>$LATEST</code> version.</p> <p>When you create a new bot alias, leave the <code>checksum</code> field blank. If you specify a checksum you get a <code>BadRequestException</code> exception.</p> <p>When you want to update a bot alias, set the <code>checksum</code> field to the checksum of the most recent revision of the <code>$LATEST</code> version. If you don't specify the <code> checksum</code> field, or if the checksum does not match the <code>$LATEST</code> version, you get a <code>PreconditionFailedException</code> exception.</p>",
        ),
      ),
    ),
    conversationLogs: v.optional(
      v.pipe(
        v.partial(
          v.object({
            logSettings: v.intersect([
              LogSettingsRequestListSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The settings for your conversation logs. You can log the conversation text, conversation audio, or both.',
                ),
              ),
            ]),
            iamRoleArn: v.intersect([
              IamRoleArnSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The Amazon Resource Name (ARN) of an IAM role with permission to write to your CloudWatch Logs for text logs and your S3 bucket for audio logs. If audio encryption is enabled, this role also provides access permission for the AWS KMS key used for encrypting audio logs. For more information, see <a href="https://docs.aws.amazon.com/lex/latest/dg/conversation-logs-role-and-policy.html">Creating an IAM Role and Policy for Conversation Logs</a>.',
                ),
              ),
            ]),
          }),
        ),
        v.description('Provides the settings needed for conversation logs.'),
      ),
    ),
    tags: v.optional(
      v.pipe(
        v.pipe(v.array(TagSchema), v.minLength(0), v.maxLength(200)),
        v.description(
          "A list of tags to add to the bot alias. You can only add tags when you create an alias, you can't use the <code>PutBotAlias</code> operation to update the tags on a bot alias. To update tags, use the <code>TagResource</code> operation.",
        ),
      ),
    ),
  }),
  response: PutBotAliasResponseSchema,
})

export const deleteBotsBotNameAliasesNameHandler = defineHandler({
  param: v.object({
    name: v.pipe(v.string(), v.regex(/^([A-Za-z]_?)+$/), v.minCodePoints(1), v.maxCodePoints(100)),
    botName: v.pipe(
      v.string(),
      v.regex(/^([A-Za-z]_?)+$/),
      v.minCodePoints(2),
      v.maxCodePoints(50),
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
})

export const getBotsBotNameAliasesAliasNameChannelsNameHandler = defineHandler({
  param: v.object({
    name: v.pipe(v.string(), v.regex(/^([A-Za-z]_?)+$/), v.minCodePoints(1), v.maxCodePoints(100)),
    botName: v.pipe(
      v.string(),
      v.regex(/^([A-Za-z]_?)+$/),
      v.minCodePoints(2),
      v.maxCodePoints(50),
    ),
    aliasName: v.pipe(
      v.string(),
      v.regex(/^([A-Za-z]_?)+$/),
      v.minCodePoints(1),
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
  response: GetBotChannelAssociationResponseSchema,
})

export const deleteBotsBotNameAliasesAliasNameChannelsNameHandler = defineHandler({
  param: v.object({
    name: v.pipe(v.string(), v.regex(/^([A-Za-z]_?)+$/), v.minCodePoints(1), v.maxCodePoints(100)),
    botName: v.pipe(
      v.string(),
      v.regex(/^([A-Za-z]_?)+$/),
      v.minCodePoints(2),
      v.maxCodePoints(50),
    ),
    aliasName: v.pipe(
      v.string(),
      v.regex(/^([A-Za-z]_?)+$/),
      v.minCodePoints(1),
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
})

export const deleteBotsNameVersionsVersionHandler = defineHandler({
  param: v.object({
    name: v.pipe(v.string(), v.regex(/^([A-Za-z]_?)+$/), v.minCodePoints(2), v.maxCodePoints(50)),
    version: v.pipe(v.string(), v.regex(/[0-9]+/), v.minCodePoints(1), v.maxCodePoints(64)),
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
})

export const deleteBotsBotNameUtterancesUserIdHandler = defineHandler({
  param: v.object({
    botName: v.pipe(
      v.string(),
      v.regex(/^([A-Za-z]_?)+$/),
      v.minCodePoints(2),
      v.maxCodePoints(50),
    ),
    userId: v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(100)),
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
})

export const getBotsNameVersionsVersionoraliasHandler = defineHandler({
  param: v.object({
    name: v.pipe(v.string(), v.regex(/^([A-Za-z]_?)+$/), v.minCodePoints(2), v.maxCodePoints(50)),
    versionoralias: v.string(),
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
  response: GetBotResponseSchema,
})

export const getBotsBotNameAliasesIndexHandler = defineHandler({
  param: v.object({
    botName: v.pipe(
      v.string(),
      v.regex(/^([A-Za-z]_?)+$/),
      v.minCodePoints(2),
      v.maxCodePoints(50),
    ),
  }),
  query: v.partial(
    v.object({
      nextToken: v.string(),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(50),
      ),
      nameContains: v.pipe(
        v.string(),
        v.regex(/^([A-Za-z]_?)+$/),
        v.minCodePoints(1),
        v.maxCodePoints(100),
      ),
    }),
  ),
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
  response: GetBotAliasesResponseSchema,
})

export const getBotsBotNameAliasesAliasNameChannelsIndexHandler = defineHandler({
  param: v.object({
    botName: v.pipe(
      v.string(),
      v.regex(/^([A-Za-z]_?)+$/),
      v.minCodePoints(2),
      v.maxCodePoints(50),
    ),
    aliasName: v.pipe(
      v.string(),
      v.regex(/^(-|^([A-Za-z]_?)+$)$/),
      v.minCodePoints(1),
      v.maxCodePoints(100),
    ),
  }),
  query: v.partial(
    v.object({
      nextToken: v.string(),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(50),
      ),
      nameContains: v.pipe(
        v.string(),
        v.regex(/^([A-Za-z]_?)+$/),
        v.minCodePoints(1),
        v.maxCodePoints(100),
      ),
    }),
  ),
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
  response: GetBotChannelAssociationsResponseSchema,
})

export const getBotsNameVersionsIndexHandler = defineHandler({
  param: v.object({
    name: v.pipe(v.string(), v.regex(/^([A-Za-z]_?)+$/), v.minCodePoints(2), v.maxCodePoints(50)),
  }),
  query: v.partial(
    v.object({
      nextToken: v.string(),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(50),
      ),
    }),
  ),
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
  response: GetBotVersionsResponseSchema,
})

export const getBotsIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      nextToken: v.string(),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(50),
      ),
      nameContains: v.pipe(
        v.string(),
        v.regex(/^([A-Za-z]_?)+$/),
        v.minCodePoints(2),
        v.maxCodePoints(50),
      ),
    }),
  ),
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
  response: GetBotsResponseSchema,
})

export const getBotsBotnameUtterancesViewAggregationBotVersionsStatusTypeHandler = defineHandler({
  param: v.object({
    botname: v.pipe(
      v.string(),
      v.regex(/^([A-Za-z]_?)+$/),
      v.minCodePoints(2),
      v.maxCodePoints(50),
    ),
  }),
  query: v.object({
    bot_versions: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(VersionSchema),
      v.minLength(1),
      v.maxLength(5),
    ),
    status_type: v.picklist(['Detected', 'Missed']),
    view: v.literal('aggregation'),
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
  response: GetUtterancesViewResponseSchema,
})

export const putBotsNameVersionsLATESTHandler = defineHandler({
  param: v.object({
    name: v.pipe(v.string(), v.regex(/^([A-Za-z]_?)+$/), v.minCodePoints(2), v.maxCodePoints(50)),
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
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(200)),
        v.description('A description of the bot.'),
      ),
    ),
    intents: v.optional(
      v.pipe(
        v.array(IntentSchema),
        v.description(
          'An array of <code>Intent</code> objects. Each intent represents a command that a user can express. For example, a pizza ordering bot might support an OrderPizza intent. For more information, see <a>how-it-works</a>.',
        ),
      ),
    ),
    enableModelImprovements: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          '<p>Set to <code>true</code> to enable access to natural language understanding improvements. </p> <p>When you set the <code>enableModelImprovements</code> parameter to <code>true</code> you can use the <code>nluIntentConfidenceThreshold</code> parameter to configure confidence scores. For more information, see <a href="https://docs.aws.amazon.com/lex/latest/dg/confidence-scores.html">Confidence Scores</a>.</p> <p>You can only set the <code>enableModelImprovements</code> parameter in certain Regions. If you set the parameter to <code>true</code>, your bot has access to accuracy improvements.</p> <p>The Regions where you can set the <code>enableModelImprovements</code> parameter to <code>true</code> are:</p> <ul> <li> <p>US East (N. Virginia) (us-east-1)</p> </li> <li> <p>US West (Oregon) (us-west-2)</p> </li> <li> <p>Asia Pacific (Sydney) (ap-southeast-2)</p> </li> <li> <p>EU (Ireland) (eu-west-1)</p> </li> </ul> <p>In other Regions, the <code>enableModelImprovements</code> parameter is set to <code>true</code> by default. In these Regions setting the parameter to <code>false</code> throws a <code>ValidationException</code> exception.</p>',
        ),
      ),
    ),
    nluIntentConfidenceThreshold: v.optional(
      v.pipe(
        v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
        v.description(
          '<p>Determines the threshold where Amazon Lex will insert the <code>AMAZON.FallbackIntent</code>, <code>AMAZON.KendraSearchIntent</code>, or both when returning alternative intents in a <a href="https://docs.aws.amazon.com/lex/latest/dg/API_runtime_PostContent.html">PostContent</a> or <a href="https://docs.aws.amazon.com/lex/latest/dg/API_runtime_PostText.html">PostText</a> response. <code>AMAZON.FallbackIntent</code> and <code>AMAZON.KendraSearchIntent</code> are only inserted if they are configured for the bot.</p> <p>You must set the <code>enableModelImprovements</code> parameter to <code>true</code> to use confidence scores in the following regions.</p> <ul> <li> <p>US East (N. Virginia) (us-east-1)</p> </li> <li> <p>US West (Oregon) (us-west-2)</p> </li> <li> <p>Asia Pacific (Sydney) (ap-southeast-2)</p> </li> <li> <p>EU (Ireland) (eu-west-1)</p> </li> </ul> <p>In other Regions, the <code>enableModelImprovements</code> parameter is set to <code>true</code> by default.</p> <p>For example, suppose a bot is configured with the confidence threshold of 0.80 and the <code>AMAZON.FallbackIntent</code>. Amazon Lex returns three alternative intents with the following confidence scores: IntentA (0.70), IntentB (0.60), IntentC (0.50). The response from the <code>PostText</code> operation would be:</p> <ul> <li> <p>AMAZON.FallbackIntent</p> </li> <li> <p>IntentA</p> </li> <li> <p>IntentB</p> </li> <li> <p>IntentC</p> </li> </ul>',
        ),
      ),
    ),
    clarificationPrompt: v.optional(
      v.pipe(
        v.partial(
          v.object({
            messages: v.intersect([
              MessageListSchema,
              v.pipe(
                v.any(),
                v.description(
                  'An array of objects, each of which provides a message string and its type. You can specify the message string in plain text or in Speech Synthesis Markup Language (SSML).',
                ),
              ),
            ]),
            maxAttempts: v.intersect([
              PromptMaxAttemptsSchema,
              v.pipe(
                v.any(),
                v.description('The number of times to prompt the user for information.'),
              ),
            ]),
            responseCard: v.intersect([
              ResponseCardSchema,
              v.pipe(
                v.any(),
                v.description(
                  'A response card. Amazon Lex uses this prompt at runtime, in the <code>PostText</code> API response. It substitutes session attributes and slot values for placeholders in the response card. For more information, see <a>ex-resp-card</a>. ',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'Obtains information from the user. To define a prompt, provide one or more messages and specify the number of attempts to get information from the user. If you provide more than one message, Amazon Lex chooses one of the messages to use to prompt the user. For more information, see <a>how-it-works</a>.',
        ),
      ),
    ),
    abortStatement: v.optional(
      v.pipe(
        v.partial(
          v.object({
            messages: v.intersect([
              MessageListSchema,
              v.pipe(v.any(), v.description('A collection of message objects.')),
            ]),
            responseCard: v.intersect([
              ResponseCardSchema,
              v.pipe(
                v.any(),
                v.description(
                  ' At runtime, if the client is using the <a href="http://docs.aws.amazon.com/lex/latest/dg/API_runtime_PostText.html">PostText</a> API, Amazon Lex includes the response card in the response. It substitutes all of the session attributes and slot values for placeholders in the response card. ',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'A collection of messages that convey information to the user. At runtime, Amazon Lex selects the message to convey. ',
        ),
      ),
    ),
    idleSessionTTLInSeconds: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(60), v.maxValue(86400)),
        v.description(
          "<p>The maximum time in seconds that Amazon Lex retains the data gathered in a conversation.</p> <p>A user interaction session remains active for the amount of time specified. If no conversation occurs during this time, the session expires and Amazon Lex deletes any data provided before the timeout.</p> <p>For example, suppose that a user chooses the OrderPizza intent, but gets sidetracked halfway through placing an order. If the user doesn't complete the order within the specified time, Amazon Lex discards the slot information that it gathered, and the user must start over.</p> <p>If you don't include the <code>idleSessionTTLInSeconds</code> element in a <code>PutBot</code> operation request, Amazon Lex uses the default value. This is also true if the request replaces an existing bot.</p> <p>The default is 300 seconds (5 minutes).</p>",
        ),
      ),
    ),
    voiceId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The Amazon Polly voice ID that you want Amazon Lex to use for voice interactions with the user. The locale configured for the voice must match the locale of the bot. For more information, see <a href="https://docs.aws.amazon.com/polly/latest/dg/voicelist.html">Voices in Amazon Polly</a> in the <i>Amazon Polly Developer Guide</i>.',
        ),
      ),
    ),
    checksum: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "<p>Identifies a specific revision of the <code>$LATEST</code> version.</p> <p>When you create a new bot, leave the <code>checksum</code> field blank. If you specify a checksum you get a <code>BadRequestException</code> exception.</p> <p>When you want to update a bot, set the <code>checksum</code> field to the checksum of the most recent revision of the <code>$LATEST</code> version. If you don't specify the <code> checksum</code> field, or if the checksum does not match the <code>$LATEST</code> version, you get a <code>PreconditionFailedException</code> exception.</p>",
        ),
      ),
    ),
    processBehavior: v.optional(
      v.pipe(
        v.picklist(['SAVE', 'BUILD']),
        v.description(
          "<p>If you set the <code>processBehavior</code> element to <code>BUILD</code>, Amazon Lex builds the bot so that it can be run. If you set the element to <code>SAVE</code> Amazon Lex saves the bot, but doesn't build it. </p> <p>If you don't specify this value, the default value is <code>BUILD</code>.</p>",
        ),
      ),
    ),
    locale: v.pipe(
      v.picklist([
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
      ]),
      v.description(
        '<p> Specifies the target locale for the bot. Any intent used in the bot must be compatible with the locale of the bot. </p> <p>The default is <code>en-US</code>.</p>',
      ),
    ),
    childDirected: v.pipe(
      v.boolean(),
      v.description(
        '<p>For each Amazon Lex bot created with the Amazon Lex Model Building Service, you must specify whether your use of Amazon Lex is related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to the Children\'s Online Privacy Protection Act (COPPA) by specifying <code>true</code> or <code>false</code> in the <code>childDirected</code> field. By specifying <code>true</code> in the <code>childDirected</code> field, you confirm that your use of Amazon Lex <b>is</b> related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA. By specifying <code>false</code> in the <code>childDirected</code> field, you confirm that your use of Amazon Lex <b>is not</b> related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA. You may not specify a default value for the <code>childDirected</code> field that does not accurately reflect whether your use of Amazon Lex is related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA.</p> <p>If your use of Amazon Lex relates to a website, program, or other application that is directed in whole or in part, to children under age 13, you must obtain any required verifiable parental consent under COPPA. For information regarding the use of Amazon Lex in connection with websites, programs, or other applications that are directed or targeted, in whole or in part, to children under age 13, see the <a href="https://aws.amazon.com/lex/faqs#data-security">Amazon Lex FAQ.</a> </p>',
      ),
    ),
    detectSentiment: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "When set to <code>true</code> user utterances are sent to Amazon Comprehend for sentiment analysis. If you don't specify <code>detectSentiment</code>, the default is <code>false</code>.",
        ),
      ),
    ),
    createVersion: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "When set to <code>true</code> a new numbered version of the bot is created. This is the same as calling the <code>CreateBotVersion</code> operation. If you don't specify <code>createVersion</code>, the default is <code>false</code>.",
        ),
      ),
    ),
    tags: v.optional(
      v.pipe(
        v.pipe(v.array(TagSchema), v.minLength(0), v.maxLength(200)),
        v.description(
          "A list of tags to add to the bot. You can only add tags when you create a bot, you can't use the <code>PutBot</code> operation to update the tags on a bot. To update tags, use the <code>TagResource</code> operation.",
        ),
      ),
    ),
  }),
  response: PutBotResponseSchema,
})

export const postIntentsNameVersionsHandler = defineHandler({
  param: v.object({
    name: v.pipe(v.string(), v.regex(/^([A-Za-z]_?)+$/), v.minCodePoints(1), v.maxCodePoints(100)),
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
  json: v.partial(
    v.object({
      checksum: v.pipe(
        v.string(),
        v.description(
          "Checksum of the <code>$LATEST</code> version of the intent that should be used to create the new version. If you specify a checksum and the <code>$LATEST</code> version of the intent has a different checksum, Amazon Lex returns a <code>PreconditionFailedException</code> exception and doesn't publish a new version. If you don't specify a checksum, Amazon Lex publishes the <code>$LATEST</code> version.",
        ),
      ),
    }),
  ),
  response: CreateIntentVersionResponseSchema,
})

export const deleteIntentsNameHandler = defineHandler({
  param: v.object({
    name: v.pipe(v.string(), v.regex(/^([A-Za-z]_?)+$/), v.minCodePoints(1), v.maxCodePoints(100)),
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
})

export const getIntentsNameVersionsVersionHandler = defineHandler({
  param: v.object({
    name: v.pipe(v.string(), v.regex(/^([A-Za-z]_?)+$/), v.minCodePoints(1), v.maxCodePoints(100)),
    version: v.pipe(
      v.string(),
      v.regex(/\$LATEST|[0-9]+/),
      v.minCodePoints(1),
      v.maxCodePoints(64),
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
  response: GetIntentResponseSchema,
})

export const deleteIntentsNameVersionsVersionHandler = defineHandler({
  param: v.object({
    name: v.pipe(v.string(), v.regex(/^([A-Za-z]_?)+$/), v.minCodePoints(1), v.maxCodePoints(100)),
    version: v.pipe(v.string(), v.regex(/[0-9]+/), v.minCodePoints(1), v.maxCodePoints(64)),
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
})

export const getIntentsNameVersionsIndexHandler = defineHandler({
  param: v.object({
    name: v.pipe(v.string(), v.regex(/^([A-Za-z]_?)+$/), v.minCodePoints(1), v.maxCodePoints(100)),
  }),
  query: v.partial(
    v.object({
      nextToken: v.string(),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(50),
      ),
    }),
  ),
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
  response: GetIntentVersionsResponseSchema,
})

export const getIntentsIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      nextToken: v.string(),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(50),
      ),
      nameContains: v.pipe(
        v.string(),
        v.regex(/^([A-Za-z]_?)+$/),
        v.minCodePoints(1),
        v.maxCodePoints(100),
      ),
    }),
  ),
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
  response: GetIntentsResponseSchema,
})

export const putIntentsNameVersionsLATESTHandler = defineHandler({
  param: v.object({
    name: v.pipe(v.string(), v.regex(/^([A-Za-z]_?)+$/), v.minCodePoints(1), v.maxCodePoints(100)),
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
  json: v.partial(
    v.object({
      description: v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(200)),
        v.description('A description of the intent.'),
      ),
      slots: v.pipe(
        v.pipe(v.array(SlotSchema), v.minLength(0), v.maxLength(100)),
        v.description(
          'An array of intent slots. At runtime, Amazon Lex elicits required slot values from the user using prompts defined in the slots. For more information, see <a>how-it-works</a>. ',
        ),
      ),
      sampleUtterances: v.pipe(
        v.pipe(v.array(UtteranceSchema), v.minLength(0), v.maxLength(1500)),
        v.description(
          '<p>An array of utterances (strings) that a user might say to signal the intent. For example, "I want {PizzaSize} pizza", "Order {Quantity} {PizzaSize} pizzas". </p> <p>In each utterance, a slot name is enclosed in curly braces. </p>',
        ),
      ),
      confirmationPrompt: v.pipe(
        v.partial(
          v.object({
            messages: v.intersect([
              MessageListSchema,
              v.pipe(
                v.any(),
                v.description(
                  'An array of objects, each of which provides a message string and its type. You can specify the message string in plain text or in Speech Synthesis Markup Language (SSML).',
                ),
              ),
            ]),
            maxAttempts: v.intersect([
              PromptMaxAttemptsSchema,
              v.pipe(
                v.any(),
                v.description('The number of times to prompt the user for information.'),
              ),
            ]),
            responseCard: v.intersect([
              ResponseCardSchema,
              v.pipe(
                v.any(),
                v.description(
                  'A response card. Amazon Lex uses this prompt at runtime, in the <code>PostText</code> API response. It substitutes session attributes and slot values for placeholders in the response card. For more information, see <a>ex-resp-card</a>. ',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'Obtains information from the user. To define a prompt, provide one or more messages and specify the number of attempts to get information from the user. If you provide more than one message, Amazon Lex chooses one of the messages to use to prompt the user. For more information, see <a>how-it-works</a>.',
        ),
      ),
      rejectionStatement: v.pipe(
        v.partial(
          v.object({
            messages: v.intersect([
              MessageListSchema,
              v.pipe(v.any(), v.description('A collection of message objects.')),
            ]),
            responseCard: v.intersect([
              ResponseCardSchema,
              v.pipe(
                v.any(),
                v.description(
                  ' At runtime, if the client is using the <a href="http://docs.aws.amazon.com/lex/latest/dg/API_runtime_PostText.html">PostText</a> API, Amazon Lex includes the response card in the response. It substitutes all of the session attributes and slot values for placeholders in the response card. ',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'A collection of messages that convey information to the user. At runtime, Amazon Lex selects the message to convey. ',
        ),
      ),
      followUpPrompt: v.pipe(
        v.partial(
          v.object({
            prompt: v.intersect([
              PromptSchema,
              v.pipe(v.any(), v.description('Prompts for information from the user. ')),
            ]),
            rejectionStatement: v.intersect([
              StatementSchema,
              v.pipe(
                v.any(),
                v.description(
                  'If the user answers "no" to the question defined in the <code>prompt</code> field, Amazon Lex responds with this statement to acknowledge that the intent was canceled. ',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'A prompt for additional activity after an intent is fulfilled. For example, after the <code>OrderPizza</code> intent is fulfilled, you might prompt the user to find out whether the user wants to order drinks.',
        ),
      ),
      conclusionStatement: v.pipe(
        v.partial(
          v.object({
            messages: v.intersect([
              MessageListSchema,
              v.pipe(v.any(), v.description('A collection of message objects.')),
            ]),
            responseCard: v.intersect([
              ResponseCardSchema,
              v.pipe(
                v.any(),
                v.description(
                  ' At runtime, if the client is using the <a href="http://docs.aws.amazon.com/lex/latest/dg/API_runtime_PostText.html">PostText</a> API, Amazon Lex includes the response card in the response. It substitutes all of the session attributes and slot values for placeholders in the response card. ',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'A collection of messages that convey information to the user. At runtime, Amazon Lex selects the message to convey. ',
        ),
      ),
      dialogCodeHook: v.pipe(
        v.partial(
          v.object({
            uri: v.intersect([
              LambdaARNSchema,
              v.pipe(
                v.any(),
                v.description('The Amazon Resource Name (ARN) of the Lambda function.'),
              ),
            ]),
            messageVersion: v.intersect([
              MessageVersionSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The version of the request-response that you want Amazon Lex to use to invoke your Lambda function. For more information, see <a>using-lambda</a>.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          "Specifies a Lambda function that verifies requests to a bot or fulfills the user's request to a bot..",
        ),
      ),
      fulfillmentActivity: v.pipe(
        v.partial(
          v.object({
            type: v.intersect([
              FulfillmentActivityTypeSchema,
              v.pipe(
                v.any(),
                v.description(
                  ' How the intent should be fulfilled, either by running a Lambda function or by returning the slot data to the client application. ',
                ),
              ),
            ]),
            codeHook: v.intersect([
              CodeHookSchema,
              v.pipe(
                v.any(),
                v.description(
                  ' A description of the Lambda function that is run to fulfill the intent. ',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          '<p> Describes how the intent is fulfilled after the user provides all of the information required for the intent. You can provide a Lambda function to process the intent, or you can return the intent information to the client application. We recommend that you use a Lambda function so that the relevant logic lives in the Cloud and limit the client-side code primarily to presentation. If you need to update the logic, you only update the Lambda function; you don\'t need to upgrade your client application. </p> <p>Consider the following examples:</p> <ul> <li> <p>In a pizza ordering application, after the user provides all of the information for placing an order, you use a Lambda function to place an order with a pizzeria. </p> </li> <li> <p>In a gaming application, when a user says "pick up a rock," this information must go back to the client application so that it can perform the operation and update the graphics. In this case, you want Amazon Lex to return the intent data to the client. </p> </li> </ul>',
        ),
      ),
      parentIntentSignature: v.pipe(
        v.string(),
        v.description(
          'A unique identifier for the built-in intent to base this intent on. To find the signature for an intent, see <a href="https://developer.amazon.com/public/solutions/alexa/alexa-skills-kit/docs/built-in-intent-ref/standard-intents">Standard Built-in Intents</a> in the <i>Alexa Skills Kit</i>.',
        ),
      ),
      checksum: v.pipe(
        v.string(),
        v.description(
          "<p>Identifies a specific revision of the <code>$LATEST</code> version.</p> <p>When you create a new intent, leave the <code>checksum</code> field blank. If you specify a checksum you get a <code>BadRequestException</code> exception.</p> <p>When you want to update a intent, set the <code>checksum</code> field to the checksum of the most recent revision of the <code>$LATEST</code> version. If you don't specify the <code> checksum</code> field, or if the checksum does not match the <code>$LATEST</code> version, you get a <code>PreconditionFailedException</code> exception.</p>",
        ),
      ),
      createVersion: v.pipe(
        v.boolean(),
        v.description(
          'When set to <code>true</code> a new numbered version of the intent is created. This is the same as calling the <code>CreateIntentVersion</code> operation. If you do not specify <code>createVersion</code>, the default is <code>false</code>.',
        ),
      ),
      kendraConfiguration: v.pipe(
        v.partial(
          v.object({
            kendraIndex: v.intersect([
              KendraIndexArnSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The Amazon Resource Name (ARN) of the Amazon Kendra index that you want the AMAZON.KendraSearchIntent intent to search. The index must be in the same account and Region as the Amazon Lex bot. If the Amazon Kendra index does not exist, you get an exception when you call the <code>PutIntent</code> operation.',
                ),
              ),
            ]),
            queryFilterString: v.intersect([
              QueryFilterStringSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>A query filter that Amazon Lex sends to Amazon Kendra to filter the response from the query. The filter is in the format defined by Amazon Kendra. For more information, see <a href="http://docs.aws.amazon.com/kendra/latest/dg/filtering.html">Filtering queries</a>.</p> <p>You can override this filter string with a new filter string at runtime.</p>',
                ),
              ),
            ]),
            role: v.intersect([
              RoleArnSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The Amazon Resource Name (ARN) of an IAM role that has permission to search the Amazon Kendra index. The role must be in the same account and Region as the Amazon Lex bot. If the role does not exist, you get an exception when you call the <code>PutIntent</code> operation.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'Provides configuration information for the AMAZON.KendraSearchIntent intent. When you use this intent, Amazon Lex searches the specified Amazon Kendra index and returns documents from the index that match the user\'s utterance. For more information, see <a href="http://docs.aws.amazon.com/lex/latest/dg/built-in-intent-kendra-search.html"> AMAZON.KendraSearchIntent</a>.',
        ),
      ),
      inputContexts: v.pipe(
        v.pipe(v.array(InputContextSchema), v.minLength(0), v.maxLength(5)),
        v.description(
          'An array of <code>InputContext</code> objects that lists the contexts that must be active for Amazon Lex to choose the intent in a conversation with the user.',
        ),
      ),
      outputContexts: v.pipe(
        v.pipe(v.array(OutputContextSchema), v.minLength(0), v.maxLength(10)),
        v.description(
          'An array of <code>OutputContext</code> objects that lists the contexts that the intent activates when the intent is fulfilled.',
        ),
      ),
    }),
  ),
  response: PutIntentResponseSchema,
})

export const postSlottypesNameVersionsHandler = defineHandler({
  param: v.object({
    name: v.pipe(v.string(), v.regex(/^([A-Za-z]_?)+$/), v.minCodePoints(1), v.maxCodePoints(100)),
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
  json: v.partial(
    v.object({
      checksum: v.pipe(
        v.string(),
        v.description(
          "Checksum for the <code>$LATEST</code> version of the slot type that you want to publish. If you specify a checksum and the <code>$LATEST</code> version of the slot type has a different checksum, Amazon Lex returns a <code>PreconditionFailedException</code> exception and doesn't publish the new version. If you don't specify a checksum, Amazon Lex publishes the <code>$LATEST</code> version.",
        ),
      ),
    }),
  ),
  response: CreateSlotTypeVersionResponseSchema,
})

export const deleteSlottypesNameHandler = defineHandler({
  param: v.object({
    name: v.pipe(v.string(), v.regex(/^([A-Za-z]_?)+$/), v.minCodePoints(1), v.maxCodePoints(100)),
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
})

export const deleteSlottypesNameVersionVersionHandler = defineHandler({
  param: v.object({
    name: v.pipe(v.string(), v.regex(/^([A-Za-z]_?)+$/), v.minCodePoints(1), v.maxCodePoints(100)),
    version: v.pipe(v.string(), v.regex(/[0-9]+/), v.minCodePoints(1), v.maxCodePoints(64)),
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
})

export const getSlottypesNameVersionsVersionHandler = defineHandler({
  param: v.object({
    name: v.pipe(v.string(), v.regex(/^([A-Za-z]_?)+$/), v.minCodePoints(1), v.maxCodePoints(100)),
    version: v.pipe(
      v.string(),
      v.regex(/\$LATEST|[0-9]+/),
      v.minCodePoints(1),
      v.maxCodePoints(64),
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
  response: GetSlotTypeResponseSchema,
})

export const getSlottypesNameVersionsIndexHandler = defineHandler({
  param: v.object({
    name: v.pipe(v.string(), v.regex(/^([A-Za-z]_?)+$/), v.minCodePoints(1), v.maxCodePoints(100)),
  }),
  query: v.partial(
    v.object({
      nextToken: v.string(),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(50),
      ),
    }),
  ),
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
  response: GetSlotTypeVersionsResponseSchema,
})

export const getSlottypesIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      nextToken: v.string(),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(50),
      ),
      nameContains: v.pipe(
        v.string(),
        v.regex(/^([A-Za-z]_?)+$/),
        v.minCodePoints(1),
        v.maxCodePoints(100),
      ),
    }),
  ),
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
  response: GetSlotTypesResponseSchema,
})

export const putSlottypesNameVersionsLATESTHandler = defineHandler({
  param: v.object({
    name: v.pipe(v.string(), v.regex(/^([A-Za-z]_?)+$/), v.minCodePoints(1), v.maxCodePoints(100)),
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
  json: v.partial(
    v.object({
      description: v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(200)),
        v.description('A description of the slot type.'),
      ),
      enumerationValues: v.pipe(
        v.pipe(v.array(EnumerationValueSchema), v.minLength(0), v.maxLength(10000)),
        v.description(
          "<p>A list of <code>EnumerationValue</code> objects that defines the values that the slot type can take. Each value can have a list of <code>synonyms</code>, which are additional values that help train the machine learning model about the values that it resolves for a slot. </p> <p>A regular expression slot type doesn't require enumeration values. All other slot types require a list of enumeration values.</p> <p>When Amazon Lex resolves a slot value, it generates a resolution list that contains up to five possible values for the slot. If you are using a Lambda function, this resolution list is passed to the function. If you are not using a Lambda function you can choose to return the value that the user entered or the first value in the resolution list as the slot value. The <code>valueSelectionStrategy</code> field indicates the option to use. </p>",
        ),
      ),
      checksum: v.pipe(
        v.string(),
        v.description(
          "<p>Identifies a specific revision of the <code>$LATEST</code> version.</p> <p>When you create a new slot type, leave the <code>checksum</code> field blank. If you specify a checksum you get a <code>BadRequestException</code> exception.</p> <p>When you want to update a slot type, set the <code>checksum</code> field to the checksum of the most recent revision of the <code>$LATEST</code> version. If you don't specify the <code> checksum</code> field, or if the checksum does not match the <code>$LATEST</code> version, you get a <code>PreconditionFailedException</code> exception.</p>",
        ),
      ),
      valueSelectionStrategy: v.pipe(
        v.picklist(['ORIGINAL_VALUE', 'TOP_RESOLUTION']),
        v.description(
          "<p>Determines the slot resolution strategy that Amazon Lex uses to return slot type values. The field can be set to one of the following values:</p> <ul> <li> <p> <code>ORIGINAL_VALUE</code> - Returns the value entered by the user, if the user value is similar to the slot value.</p> </li> <li> <p> <code>TOP_RESOLUTION</code> - If there is a resolution list for the slot, return the first value in the resolution list as the slot type value. If there is no resolution list, null is returned.</p> </li> </ul> <p>If you don't specify the <code>valueSelectionStrategy</code>, the default is <code>ORIGINAL_VALUE</code>.</p>",
        ),
      ),
      createVersion: v.pipe(
        v.boolean(),
        v.description(
          'When set to <code>true</code> a new numbered version of the slot type is created. This is the same as calling the <code>CreateSlotTypeVersion</code> operation. If you do not specify <code>createVersion</code>, the default is <code>false</code>.',
        ),
      ),
      parentSlotTypeSignature: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^((AMAZON\.)_?|[A-Za-z]_?)+/),
          v.minCodePoints(1),
          v.maxCodePoints(100),
        ),
        v.description(
          '<p>The built-in slot type used as the parent of the slot type. When you define a parent slot type, the new slot type has all of the same configuration as the parent.</p> <p>Only <code>AMAZON.AlphaNumeric</code> is supported.</p>',
        ),
      ),
      slotTypeConfigurations: v.pipe(
        v.pipe(v.array(SlotTypeConfigurationSchema), v.minLength(0), v.maxLength(10)),
        v.description(
          'Configuration information that extends the parent built-in slot type. The configuration is added to the settings for the parent slot type.',
        ),
      ),
    }),
  ),
  response: PutSlotTypeResponseSchema,
})

export const getBuiltinsIntentsSignatureHandler = defineHandler({
  param: v.object({ signature: v.string() }),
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
  response: GetBuiltinIntentResponseSchema,
})

export const getBuiltinsIntentsIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      locale: v.picklist([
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
      ]),
      signatureContains: v.string(),
      nextToken: v.string(),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(50),
      ),
    }),
  ),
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
  response: GetBuiltinIntentsResponseSchema,
})

export const getBuiltinsSlottypesIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      locale: v.picklist([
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
      ]),
      signatureContains: v.string(),
      nextToken: v.string(),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(50),
      ),
    }),
  ),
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
  response: GetBuiltinSlotTypesResponseSchema,
})

export const getExportsNameVersionResourceTypeExportTypeHandler = defineHandler({
  query: v.object({
    name: v.pipe(v.string(), v.regex(/[a-zA-Z_]+/), v.minCodePoints(1), v.maxCodePoints(100)),
    version: v.pipe(v.string(), v.regex(/[0-9]+/), v.minCodePoints(1), v.maxCodePoints(64)),
    resourceType: v.picklist(['BOT', 'INTENT', 'SLOT_TYPE']),
    exportType: v.picklist(['ALEXA_SKILLS_KIT', 'LEX']),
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
  response: GetExportResponseSchema,
})

export const getImportsImportIdHandler = defineHandler({
  param: v.object({ importId: v.string() }),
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
  response: GetImportResponseSchema,
})

export const postImportsIndexHandler = defineHandler({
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
    payload: v.pipe(
      v.string(),
      v.description(
        'A zip archive in binary format. The archive should contain one file, a JSON file containing the resource to import. The resource should match the type specified in the <code>resourceType</code> field.',
      ),
    ),
    resourceType: v.pipe(
      v.picklist(['BOT', 'INTENT', 'SLOT_TYPE']),
      v.description(
        '<p>Specifies the type of resource to export. Each resource also exports any resources that it depends on. </p> <ul> <li> <p>A bot exports dependent intents.</p> </li> <li> <p>An intent exports dependent slot types.</p> </li> </ul>',
      ),
    ),
    mergeStrategy: v.pipe(
      v.picklist(['OVERWRITE_LATEST', 'FAIL_ON_CONFLICT']),
      v.description(
        '<p>Specifies the action that the <code>StartImport</code> operation should take when there is an existing resource with the same name.</p> <ul> <li> <p>FAIL_ON_CONFLICT - The import operation is stopped on the first conflict between a resource in the import file and an existing resource. The name of the resource causing the conflict is in the <code>failureReason</code> field of the response to the <code>GetImport</code> operation.</p> <p>OVERWRITE_LATEST - The import operation proceeds even if there is a conflict with an existing resource. The $LASTEST version of the existing resource is overwritten with the data from the import file.</p> </li> </ul>',
      ),
    ),
    tags: v.optional(
      v.pipe(
        v.pipe(v.array(TagSchema), v.minLength(0), v.maxLength(200)),
        v.description(
          "A list of tags to add to the imported bot. You can only add tags when you import a bot, you can't add tags to an intent or slot type.",
        ),
      ),
    ),
  }),
  response: StartImportResponseSchema,
})

export const getMigrationsMigrationIdHandler = defineHandler({
  param: v.object({ migrationId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)) }),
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
  response: GetMigrationResponseSchema,
})

export const getMigrationsHandler = defineHandler({
  query: v.partial(
    v.object({
      sortByAttribute: v.picklist(['V1_BOT_NAME', 'MIGRATION_DATE_TIME']),
      sortByOrder: v.picklist(['ASCENDING', 'DESCENDING']),
      v1BotNameContains: v.pipe(
        v.string(),
        v.regex(/^([A-Za-z]_?)+$/),
        v.minCodePoints(2),
        v.maxCodePoints(50),
      ),
      migrationStatusEquals: v.picklist(['IN_PROGRESS', 'COMPLETED', 'FAILED']),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(50),
      ),
      nextToken: v.string(),
    }),
  ),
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
  response: GetMigrationsResponseSchema,
})

export const postMigrationsHandler = defineHandler({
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
    v1BotName: v.pipe(
      v.pipe(v.string(), v.regex(/^([A-Za-z]_?)+$/), v.minCodePoints(2), v.maxCodePoints(50)),
      v.description('The name of the Amazon Lex V1 bot that you are migrating to Amazon Lex V2.'),
    ),
    v1BotVersion: v.pipe(
      v.pipe(v.string(), v.regex(/\$LATEST|[0-9]+/), v.minCodePoints(1), v.maxCodePoints(64)),
      v.description(
        'The version of the bot to migrate to Amazon Lex V2. You can migrate the <code>$LATEST</code> version as well as any numbered version.',
      ),
    ),
    v2BotName: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^([0-9a-zA-Z][_-]?)+$/),
        v.minCodePoints(1),
        v.maxCodePoints(100),
      ),
      v.description(
        "<p>The name of the Amazon Lex V2 bot that you are migrating the Amazon Lex V1 bot to. </p> <ul> <li> <p>If the Amazon Lex V2 bot doesn't exist, you must use the <code>CREATE_NEW</code> migration strategy.</p> </li> <li> <p>If the Amazon Lex V2 bot exists, you must use the <code>UPDATE_EXISTING</code> migration strategy to change the contents of the Amazon Lex V2 bot.</p> </li> </ul>",
      ),
    ),
    v2BotRole: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^arn:[\w\-]+:iam::[\d]{12}:role\/.+$/),
        v.minCodePoints(20),
        v.maxCodePoints(2048),
      ),
      v.description('The IAM role that Amazon Lex uses to run the Amazon Lex V2 bot.'),
    ),
    migrationStrategy: v.pipe(
      v.picklist(['CREATE_NEW', 'UPDATE_EXISTING']),
      v.description(
        "<p>The strategy used to conduct the migration.</p> <ul> <li> <p> <code>CREATE_NEW</code> - Creates a new Amazon Lex V2 bot and migrates the Amazon Lex V1 bot to the new bot.</p> </li> <li> <p> <code>UPDATE_EXISTING</code> - Overwrites the existing Amazon Lex V2 bot metadata and the locale being migrated. It doesn't change any other locales in the Amazon Lex V2 bot. If the locale doesn't exist, a new locale is created in the Amazon Lex V2 bot.</p> </li> </ul>",
      ),
    ),
  }),
  response: StartMigrationResponseSchema,
})

export const getTagsResourceArnHandler = defineHandler({
  param: v.object({ resourceArn: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1011)) }),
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
  response: ListTagsForResourceResponseSchema,
})

export const postTagsResourceArnHandler = defineHandler({
  param: v.object({ resourceArn: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1011)) }),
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
    tags: v.pipe(
      v.pipe(v.array(TagSchema), v.minLength(0), v.maxLength(200)),
      v.description(
        'A list of tag keys to add to the resource. If a tag key already exists, the existing value is replaced with the new value.',
      ),
    ),
  }),
  response: TagResourceResponseSchema,
})

export const deleteTagsResourceArnTagKeysHandler = defineHandler({
  param: v.object({ resourceArn: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1011)) }),
  query: v.object({
    tagKeys: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(TagKeySchema),
      v.minLength(0),
      v.maxLength(200),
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
  response: UntagResourceResponseSchema,
})
