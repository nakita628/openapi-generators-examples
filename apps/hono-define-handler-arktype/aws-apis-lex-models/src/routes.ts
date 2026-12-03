import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const BotNameSchema = type('string')
  .and(/^([A-Za-z]_?)+$/)
  .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))

export type BotName = typeof BotNameSchema.infer

export const DescriptionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))

export type Description = typeof DescriptionSchema.infer

export const IntentNameSchema = type('string')
  .and(/^([A-Za-z]_?)+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type IntentName = typeof IntentNameSchema.infer

export const VersionSchema = type('string')
  .and(/\$LATEST|[0-9]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type Version = typeof VersionSchema.infer

export const IntentSchema = type({
  intentName: type(IntentNameSchema).and(type('unknown').describe('The name of the intent.')),
  intentVersion: type(VersionSchema).and(type('unknown').describe('The version of the intent.')),
}).describe('Identifies the specific version of an intent.')

export type Intent = typeof IntentSchema.infer

export const IntentListSchema = type(IntentSchema).array()

export type IntentList = typeof IntentListSchema.infer

export const ContentTypeSchema = type("'PlainText' | 'SSML' | 'CustomPayload'")

export type ContentType = typeof ContentTypeSchema.infer

export const ContentStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))

export type ContentString = typeof ContentStringSchema.infer

export const GroupNumberSchema = type('number.integer >= 1 & number.integer <= 5')

export type GroupNumber = typeof GroupNumberSchema.infer

export const MessageSchema = type({
  contentType: type(ContentTypeSchema).and(
    type('unknown').describe('The content type of the message string.'),
  ),
  content: type(ContentStringSchema).and(type('unknown').describe('The text of the message.')),
  'groupNumber?': type(GroupNumberSchema).and(
    type('unknown').describe(
      'Identifies the message group that the message belongs to. When a group is assigned to a message, Amazon Lex returns one message from each group in the response.',
    ),
  ),
}).describe('The message object that provides the message text and its type.')

export type Message = typeof MessageSchema.infer

export const MessageListSchema = type(type(MessageSchema).array()).and(type('1 <= unknown[] <= 15'))

export type MessageList = typeof MessageListSchema.infer

export const PromptMaxAttemptsSchema = type('number.integer >= 1 & number.integer <= 5')

export type PromptMaxAttempts = typeof PromptMaxAttemptsSchema.infer

export const ResponseCardSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 50000 || ctx.mustBe('at most 50000 characters'))

export type ResponseCard = typeof ResponseCardSchema.infer

export const PromptSchema = type({
  messages: type(MessageListSchema).and(
    type('unknown').describe(
      'An array of objects, each of which provides a message string and its type. You can specify the message string in plain text or in Speech Synthesis Markup Language (SSML).',
    ),
  ),
  maxAttempts: type(PromptMaxAttemptsSchema).and(
    type('unknown').describe('The number of times to prompt the user for information.'),
  ),
  'responseCard?': type(ResponseCardSchema).and(
    type('unknown').describe(
      'A response card. Amazon Lex uses this prompt at runtime, in the <code>PostText</code> API response. It substitutes session attributes and slot values for placeholders in the response card. For more information, see <a>ex-resp-card</a>. ',
    ),
  ),
}).describe(
  'Obtains information from the user. To define a prompt, provide one or more messages and specify the number of attempts to get information from the user. If you provide more than one message, Amazon Lex chooses one of the messages to use to prompt the user. For more information, see <a>how-it-works</a>.',
)

export type Prompt = typeof PromptSchema.infer

export const StatementSchema = type({
  messages: type(MessageListSchema).and(
    type('unknown').describe('A collection of message objects.'),
  ),
  'responseCard?': type(ResponseCardSchema).and(
    type('unknown').describe(
      ' At runtime, if the client is using the <a href="http://docs.aws.amazon.com/lex/latest/dg/API_runtime_PostText.html">PostText</a> API, Amazon Lex includes the response card in the response. It substitutes all of the session attributes and slot values for placeholders in the response card. ',
    ),
  ),
}).describe(
  'A collection of messages that convey information to the user. At runtime, Amazon Lex selects the message to convey. ',
)

export type Statement = typeof StatementSchema.infer

export const StatusSchema = type(
  "'BUILDING' | 'READY' | 'READY_BASIC_TESTING' | 'FAILED' | 'NOT_BUILT'",
)

export type Status = typeof StatusSchema.infer

export const StringSchema = type('string')

export type String = typeof StringSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type Timestamp = typeof TimestampSchema.infer

export const SessionTTLSchema = type('number.integer >= 60 & number.integer <= 86400')

export type SessionTTL = typeof SessionTTLSchema.infer

export const LocaleSchema = type(
  "'de-DE' | 'en-AU' | 'en-GB' | 'en-IN' | 'en-US' | 'es-419' | 'es-ES' | 'es-US' | 'fr-FR' | 'fr-CA' | 'it-IT' | 'ja-JP' | 'ko-KR'",
)

export type Locale = typeof LocaleSchema.infer

export const BooleanSchema = type('boolean')

export type Boolean = typeof BooleanSchema.infer

export const CreateBotVersionResponseSchema = type({
  'name?': type(BotNameSchema).and(type('unknown').describe('The name of the bot.')),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('A description of the bot.'),
  ),
  'intents?': type(IntentListSchema).and(
    type('unknown').describe(
      'An array of <code>Intent</code> objects. For more information, see <a>PutBot</a>.',
    ),
  ),
  'clarificationPrompt?': type(PromptSchema).and(
    type('unknown').describe(
      "The message that Amazon Lex uses when it doesn't understand the user's request. For more information, see <a>PutBot</a>. ",
    ),
  ),
  'abortStatement?': type(StatementSchema).and(
    type('unknown').describe(
      'The message that Amazon Lex uses to cancel a conversation. For more information, see <a>PutBot</a>.',
    ),
  ),
  'status?': type(StatusSchema).and(
    type('unknown').describe(
      " When you send a request to create or update a bot, Amazon Lex sets the <code>status</code> response element to <code>BUILDING</code>. After Amazon Lex builds the bot, it sets <code>status</code> to <code>READY</code>. If Amazon Lex can't build the bot, it sets <code>status</code> to <code>FAILED</code>. Amazon Lex returns the reason for the failure in the <code>failureReason</code> response element. ",
    ),
  ),
  'failureReason?': type(StringSchema).and(
    type('unknown').describe(
      'If <code>status</code> is <code>FAILED</code>, Amazon Lex provides the reason that it failed to build the bot.',
    ),
  ),
  'lastUpdatedDate?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date when the <code>$LATEST</code> version of this bot was updated. ',
    ),
  ),
  'createdDate?': type(TimestampSchema).and(
    type('unknown').describe('The date when the bot version was created.'),
  ),
  'idleSessionTTLInSeconds?': type(SessionTTLSchema).and(
    type('unknown').describe(
      'The maximum time in seconds that Amazon Lex retains the data gathered in a conversation. For more information, see <a>PutBot</a>.',
    ),
  ),
  'voiceId?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Polly voice ID that Amazon Lex uses for voice interactions with the user.',
    ),
  ),
  'checksum?': type(StringSchema).and(
    type('unknown').describe('Checksum identifying the version of the bot that was created.'),
  ),
  'version?': type(VersionSchema).and(type('unknown').describe('The version of the bot. ')),
  'locale?': type(LocaleSchema).and(
    type('unknown').describe(' Specifies the target locale for the bot. '),
  ),
  'childDirected?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>For each Amazon Lex bot created with the Amazon Lex Model Building Service, you must specify whether your use of Amazon Lex is related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to the Children\'s Online Privacy Protection Act (COPPA) by specifying <code>true</code> or <code>false</code> in the <code>childDirected</code> field. By specifying <code>true</code> in the <code>childDirected</code> field, you confirm that your use of Amazon Lex <b>is</b> related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA. By specifying <code>false</code> in the <code>childDirected</code> field, you confirm that your use of Amazon Lex <b>is not</b> related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA. You may not specify a default value for the <code>childDirected</code> field that does not accurately reflect whether your use of Amazon Lex is related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA.</p> <p>If your use of Amazon Lex relates to a website, program, or other application that is directed in whole or in part, to children under age 13, you must obtain any required verifiable parental consent under COPPA. For information regarding the use of Amazon Lex in connection with websites, programs, or other applications that are directed or targeted, in whole or in part, to children under age 13, see the <a href="https://aws.amazon.com/lex/faqs#data-security">Amazon Lex FAQ.</a> </p>',
    ),
  ),
  'enableModelImprovements?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether the bot uses accuracy improvements. <code>true</code> indicates that the bot is using the improvements, otherwise, <code>false</code>.',
    ),
  ),
  'detectSentiment?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether utterances entered by the user should be sent to Amazon Comprehend for sentiment analysis.',
    ),
  ),
})

export type CreateBotVersionResponse = typeof CreateBotVersionResponseSchema.infer

export const NotFoundExceptionSchema = type('unknown')

export type NotFoundException = typeof NotFoundExceptionSchema.infer

export const ConflictExceptionSchema = type('unknown')

export type ConflictException = typeof ConflictExceptionSchema.infer

export const LimitExceededExceptionSchema = type('unknown')

export type LimitExceededException = typeof LimitExceededExceptionSchema.infer

export const InternalFailureExceptionSchema = type('unknown')

export type InternalFailureException = typeof InternalFailureExceptionSchema.infer

export const BadRequestExceptionSchema = type('unknown')

export type BadRequestException = typeof BadRequestExceptionSchema.infer

export const PreconditionFailedExceptionSchema = type('unknown')

export type PreconditionFailedException = typeof PreconditionFailedExceptionSchema.infer

export const SlotNameSchema = type('string')
  .and(/^([A-Za-z](-|_|.)?)+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type SlotName = typeof SlotNameSchema.infer

export const SlotConstraintSchema = type("'Required' | 'Optional'")

export type SlotConstraint = typeof SlotConstraintSchema.infer

export const CustomOrBuiltinSlotTypeNameSchema = type('string')
  .and(/^((AMAZON\.)_?|[A-Za-z]_?)+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type CustomOrBuiltinSlotTypeName = typeof CustomOrBuiltinSlotTypeNameSchema.infer

export const PrioritySchema = type('number.integer >= 0 & number.integer <= 100')

export type Priority = typeof PrioritySchema.infer

export const UtteranceSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))

export type Utterance = typeof UtteranceSchema.infer

export const SlotUtteranceListSchema = type(type(UtteranceSchema).array()).and(
  type('0 <= unknown[] <= 10'),
)

export type SlotUtteranceList = typeof SlotUtteranceListSchema.infer

export const ObfuscationSettingSchema = type("'NONE' | 'DEFAULT_OBFUSCATION'")

export type ObfuscationSetting = typeof ObfuscationSettingSchema.infer

export const SlotDefaultValueStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 202 || ctx.mustBe('at most 202 characters'))

export type SlotDefaultValueString = typeof SlotDefaultValueStringSchema.infer

export const SlotDefaultValueSchema = type({
  defaultValue: type(SlotDefaultValueStringSchema).and(
    type('unknown').describe(
      '<p>The default value for the slot. You can specify one of the following:</p> <ul> <li> <p> <code>#context-name.slot-name</code> - The slot value "slot-name" in the context "context-name."</p> </li> <li> <p> <code>{attribute}</code> - The slot value of the session attribute "attribute."</p> </li> <li> <p> <code>\'value\'</code> - The discrete value "value."</p> </li> </ul>',
    ),
  ),
}).describe('A default value for a slot.')

export type SlotDefaultValue = typeof SlotDefaultValueSchema.infer

export const SlotDefaultValueListSchema = type(type(SlotDefaultValueSchema).array()).and(
  type('0 <= unknown[] <= 10'),
)

export type SlotDefaultValueList = typeof SlotDefaultValueListSchema.infer

export const SlotDefaultValueSpecSchema = type({
  defaultValueList: type(SlotDefaultValueListSchema).and(
    type('unknown').describe(
      '<p>The default values for a slot. You can specify more than one default. For example, you can specify a default value to use from a matching context variable, a session attribute, or a fixed value.</p> <p>The default value chosen is selected based on the order that you specify them in the list. For example, if you specify a context variable and a fixed value in that order, Amazon Lex uses the context variable if it is available, else it uses the fixed value.</p>',
    ),
  ),
}).describe(
  "Contains the default values for a slot. Default values are used when Amazon Lex hasn't determined a value for a slot.",
)

export type SlotDefaultValueSpec = typeof SlotDefaultValueSpecSchema.infer

export const SlotSchema = type({
  name: type(SlotNameSchema).and(type('unknown').describe('The name of the slot.')),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('A description of the slot.'),
  ),
  slotConstraint: type(SlotConstraintSchema).and(
    type('unknown').describe('Specifies whether the slot is required or optional. '),
  ),
  'slotType?': type(CustomOrBuiltinSlotTypeNameSchema).and(
    type('unknown').describe(
      'The type of the slot, either a custom slot type that you defined or one of the built-in slot types.',
    ),
  ),
  'slotTypeVersion?': type(VersionSchema).and(
    type('unknown').describe('The version of the slot type.'),
  ),
  'valueElicitationPrompt?': type(PromptSchema).and(
    type('unknown').describe(
      'The prompt that Amazon Lex uses to elicit the slot value from the user.',
    ),
  ),
  'priority?': type(PrioritySchema).and(
    type('unknown').describe(
      '<p> Directs Amazon Lex the order in which to elicit this slot value from the user. For example, if the intent has two slots with priorities 1 and 2, AWS Amazon Lex first elicits a value for the slot with priority 1.</p> <p>If multiple slots share the same priority, the order in which Amazon Lex elicits values is arbitrary.</p>',
    ),
  ),
  'sampleUtterances?': type(SlotUtteranceListSchema).and(
    type('unknown').describe(
      ' If you know a specific pattern with which users might respond to an Amazon Lex request for a slot value, you can provide those utterances to improve accuracy. This is optional. In most cases, Amazon Lex is capable of understanding user utterances. ',
    ),
  ),
  'responseCard?': type(ResponseCardSchema).and(
    type('unknown').describe(
      ' A set of possible responses for the slot type used by text-based clients. A user chooses an option from the response card, instead of using text to reply. ',
    ),
  ),
  'obfuscationSetting?': type(ObfuscationSettingSchema).and(
    type('unknown').describe(
      'Determines whether a slot is obfuscated in conversation logs and stored utterances. When you obfuscate a slot, the value is replaced by the slot name in curly braces ({}). For example, if the slot name is "full_name", obfuscated values are replaced with "{full_name}". For more information, see <a href="https://docs.aws.amazon.com/lex/latest/dg/how-obfuscate.html"> Slot Obfuscation </a>. ',
    ),
  ),
  'defaultValueSpec?': type(SlotDefaultValueSpecSchema).and(
    type('unknown').describe(
      "A list of default values for the slot. Default values are used when Amazon Lex hasn't determined a value for a slot. You can specify default values from context variables, session attributes, and defined values.",
    ),
  ),
}).describe('Identifies the version of a specific slot.')

export type Slot = typeof SlotSchema.infer

export const SlotListSchema = type(type(SlotSchema).array()).and(type('0 <= unknown[] <= 100'))

export type SlotList = typeof SlotListSchema.infer

export const IntentUtteranceListSchema = type(type(UtteranceSchema).array()).and(
  type('0 <= unknown[] <= 1500'),
)

export type IntentUtteranceList = typeof IntentUtteranceListSchema.infer

export const FollowUpPromptSchema = type({
  prompt: type(PromptSchema).and(
    type('unknown').describe('Prompts for information from the user. '),
  ),
  rejectionStatement: type(StatementSchema).and(
    type('unknown').describe(
      'If the user answers "no" to the question defined in the <code>prompt</code> field, Amazon Lex responds with this statement to acknowledge that the intent was canceled. ',
    ),
  ),
}).describe(
  'A prompt for additional activity after an intent is fulfilled. For example, after the <code>OrderPizza</code> intent is fulfilled, you might prompt the user to find out whether the user wants to order drinks.',
)

export type FollowUpPrompt = typeof FollowUpPromptSchema.infer

export const LambdaARNSchema = type('string')
  .and(
    /arn:aws[a-zA-Z-]*:lambda:[a-z]+-[a-z]+(-[a-z]+)*-[0-9]:[0-9]{12}:function:[a-zA-Z0-9-_]+(\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})?(:[a-zA-Z0-9-_]+)?/,
  )
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type LambdaARN = typeof LambdaARNSchema.infer

export const MessageVersionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 5 || ctx.mustBe('at most 5 characters'))

export type MessageVersion = typeof MessageVersionSchema.infer

export const CodeHookSchema = type({
  uri: type(LambdaARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the Lambda function.'),
  ),
  messageVersion: type(MessageVersionSchema).and(
    type('unknown').describe(
      'The version of the request-response that you want Amazon Lex to use to invoke your Lambda function. For more information, see <a>using-lambda</a>.',
    ),
  ),
}).describe(
  "Specifies a Lambda function that verifies requests to a bot or fulfills the user's request to a bot..",
)

export type CodeHook = typeof CodeHookSchema.infer

export const FulfillmentActivityTypeSchema = type("'ReturnIntent' | 'CodeHook'")

export type FulfillmentActivityType = typeof FulfillmentActivityTypeSchema.infer

export const FulfillmentActivitySchema = type({
  type: type(FulfillmentActivityTypeSchema).and(
    type('unknown').describe(
      ' How the intent should be fulfilled, either by running a Lambda function or by returning the slot data to the client application. ',
    ),
  ),
  'codeHook?': type(CodeHookSchema).and(
    type('unknown').describe(
      ' A description of the Lambda function that is run to fulfill the intent. ',
    ),
  ),
}).describe(
  '<p> Describes how the intent is fulfilled after the user provides all of the information required for the intent. You can provide a Lambda function to process the intent, or you can return the intent information to the client application. We recommend that you use a Lambda function so that the relevant logic lives in the Cloud and limit the client-side code primarily to presentation. If you need to update the logic, you only update the Lambda function; you don\'t need to upgrade your client application. </p> <p>Consider the following examples:</p> <ul> <li> <p>In a pizza ordering application, after the user provides all of the information for placing an order, you use a Lambda function to place an order with a pizzeria. </p> </li> <li> <p>In a gaming application, when a user says "pick up a rock," this information must go back to the client application so that it can perform the operation and update the graphics. In this case, you want Amazon Lex to return the intent data to the client. </p> </li> </ul>',
)

export type FulfillmentActivity = typeof FulfillmentActivitySchema.infer

export const BuiltinIntentSignatureSchema = type('string')

export type BuiltinIntentSignature = typeof BuiltinIntentSignatureSchema.infer

export const KendraIndexArnSchema = type('string')
  .and(/arn:aws:kendra:[a-z]+-[a-z]+-[0-9]:[0-9]{12}:index\/[a-zA-Z0-9][a-zA-Z0-9_-]*/)
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type KendraIndexArn = typeof KendraIndexArnSchema.infer

export const QueryFilterStringSchema = type('string').narrow(
  (data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
)

export type QueryFilterString = typeof QueryFilterStringSchema.infer

export const RoleArnSchema = type('string')
  .and(/arn:aws:iam::[0-9]{12}:role\/.*/)
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type RoleArn = typeof RoleArnSchema.infer

export const KendraConfigurationSchema = type({
  kendraIndex: type(KendraIndexArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Amazon Kendra index that you want the AMAZON.KendraSearchIntent intent to search. The index must be in the same account and Region as the Amazon Lex bot. If the Amazon Kendra index does not exist, you get an exception when you call the <code>PutIntent</code> operation.',
    ),
  ),
  'queryFilterString?': type(QueryFilterStringSchema).and(
    type('unknown').describe(
      '<p>A query filter that Amazon Lex sends to Amazon Kendra to filter the response from the query. The filter is in the format defined by Amazon Kendra. For more information, see <a href="http://docs.aws.amazon.com/kendra/latest/dg/filtering.html">Filtering queries</a>.</p> <p>You can override this filter string with a new filter string at runtime.</p>',
    ),
  ),
  role: type(RoleArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of an IAM role that has permission to search the Amazon Kendra index. The role must be in the same account and Region as the Amazon Lex bot. If the role does not exist, you get an exception when you call the <code>PutIntent</code> operation.',
    ),
  ),
}).describe(
  'Provides configuration information for the AMAZON.KendraSearchIntent intent. When you use this intent, Amazon Lex searches the specified Amazon Kendra index and returns documents from the index that match the user\'s utterance. For more information, see <a href="http://docs.aws.amazon.com/lex/latest/dg/built-in-intent-kendra-search.html"> AMAZON.KendraSearchIntent</a>.',
)

export type KendraConfiguration = typeof KendraConfigurationSchema.infer

export const InputContextNameSchema = type('string')
  .and(/^([A-Za-z]_?)+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type InputContextName = typeof InputContextNameSchema.infer

export const InputContextSchema = type({
  name: type(InputContextNameSchema).and(type('unknown').describe('The name of the context.')),
}).describe('The name of a context that must be active for an intent to be selected by Amazon Lex.')

export type InputContext = typeof InputContextSchema.infer

export const InputContextListSchema = type(type(InputContextSchema).array()).and(
  type('0 <= unknown[] <= 5'),
)

export type InputContextList = typeof InputContextListSchema.infer

export const OutputContextNameSchema = type('string')
  .and(/^([A-Za-z]_?)+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type OutputContextName = typeof OutputContextNameSchema.infer

export const ContextTimeToLiveInSecondsSchema = type(
  'number.integer >= 5 & number.integer <= 86400',
)

export type ContextTimeToLiveInSeconds = typeof ContextTimeToLiveInSecondsSchema.infer

export const ContextTurnsToLiveSchema = type('number.integer >= 1 & number.integer <= 20')

export type ContextTurnsToLive = typeof ContextTurnsToLiveSchema.infer

export const OutputContextSchema = type({
  name: type(OutputContextNameSchema).and(type('unknown').describe('The name of the context.')),
  timeToLiveInSeconds: type(ContextTimeToLiveInSecondsSchema).and(
    type('unknown').describe(
      'The number of seconds that the context should be active after it is first sent in a <code>PostContent</code> or <code>PostText</code> response. You can set the value between 5 and 86,400 seconds (24 hours).',
    ),
  ),
  turnsToLive: type(ContextTurnsToLiveSchema).and(
    type('unknown').describe(
      'The number of conversation turns that the context should be active. A conversation turn is one <code>PostContent</code> or <code>PostText</code> request and the corresponding response from Amazon Lex.',
    ),
  ),
}).describe('The specification of an output context that is set when an intent is fulfilled.')

export type OutputContext = typeof OutputContextSchema.infer

export const OutputContextListSchema = type(type(OutputContextSchema).array()).and(
  type('0 <= unknown[] <= 10'),
)

export type OutputContextList = typeof OutputContextListSchema.infer

export const CreateIntentVersionResponseSchema = type({
  'name?': type(IntentNameSchema).and(type('unknown').describe('The name of the intent.')),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('A description of the intent.'),
  ),
  'slots?': type(SlotListSchema).and(
    type('unknown').describe(
      'An array of slot types that defines the information required to fulfill the intent.',
    ),
  ),
  'sampleUtterances?': type(IntentUtteranceListSchema).and(
    type('unknown').describe('An array of sample utterances configured for the intent. '),
  ),
  'confirmationPrompt?': type(PromptSchema).and(
    type('unknown').describe(
      "If defined, the prompt that Amazon Lex uses to confirm the user's intent before fulfilling it. ",
    ),
  ),
  'rejectionStatement?': type(StatementSchema).and(
    type('unknown').describe(
      'If the user answers "no" to the question defined in <code>confirmationPrompt</code>, Amazon Lex responds with this statement to acknowledge that the intent was canceled. ',
    ),
  ),
  'followUpPrompt?': type(FollowUpPromptSchema).and(
    type('unknown').describe(
      'If defined, Amazon Lex uses this prompt to solicit additional user activity after the intent is fulfilled. ',
    ),
  ),
  'conclusionStatement?': type(StatementSchema).and(
    type('unknown').describe(
      'After the Lambda function specified in the <code>fulfillmentActivity</code> field fulfills the intent, Amazon Lex conveys this statement to the user. ',
    ),
  ),
  'dialogCodeHook?': type(CodeHookSchema).and(
    type('unknown').describe(
      'If defined, Amazon Lex invokes this Lambda function for each user input.',
    ),
  ),
  'fulfillmentActivity?': type(FulfillmentActivitySchema).and(
    type('unknown').describe(' Describes how the intent is fulfilled. '),
  ),
  'parentIntentSignature?': type(BuiltinIntentSignatureSchema).and(
    type('unknown').describe('A unique identifier for a built-in intent.'),
  ),
  'lastUpdatedDate?': type(TimestampSchema).and(
    type('unknown').describe('The date that the intent was updated. '),
  ),
  'createdDate?': type(TimestampSchema).and(
    type('unknown').describe('The date that the intent was created.'),
  ),
  'version?': type(VersionSchema).and(
    type('unknown').describe('The version number assigned to the new version of the intent.'),
  ),
  'checksum?': type(StringSchema).and(
    type('unknown').describe('Checksum of the intent version created.'),
  ),
  'kendraConfiguration?': type(KendraConfigurationSchema).and(
    type('unknown').describe(
      'Configuration information, if any, for connecting an Amazon Kendra index with the <code>AMAZON.KendraSearchIntent</code> intent.',
    ),
  ),
  'inputContexts?': type(InputContextListSchema).and(
    type('unknown').describe(
      'An array of <code>InputContext</code> objects that lists the contexts that must be active for Amazon Lex to choose the intent in a conversation with the user.',
    ),
  ),
  'outputContexts?': type(OutputContextListSchema).and(
    type('unknown').describe(
      'An array of <code>OutputContext</code> objects that lists the contexts that the intent activates when the intent is fulfilled.',
    ),
  ),
})

export type CreateIntentVersionResponse = typeof CreateIntentVersionResponseSchema.infer

export const SlotTypeNameSchema = type('string')
  .and(/^([A-Za-z]_?)+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type SlotTypeName = typeof SlotTypeNameSchema.infer

export const ValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))

export type Value = typeof ValueSchema.infer

export const SynonymListSchema = type(ValueSchema).array()

export type SynonymList = typeof SynonymListSchema.infer

export const EnumerationValueSchema = type({
  value: type(ValueSchema).and(type('unknown').describe('The value of the slot type.')),
  'synonyms?': type(SynonymListSchema).and(
    type('unknown').describe('Additional values related to the slot type value.'),
  ),
}).describe(
  '<p>Each slot type can have a set of values. Each enumeration value represents a value the slot type can take. </p> <p>For example, a pizza ordering bot could have a slot type that specifies the type of crust that the pizza should have. The slot type could include the values </p> <ul> <li> <p>thick</p> </li> <li> <p>thin</p> </li> <li> <p>stuffed</p> </li> </ul>',
)

export type EnumerationValue = typeof EnumerationValueSchema.infer

export const EnumerationValuesSchema = type(type(EnumerationValueSchema).array()).and(
  type('0 <= unknown[] <= 10000'),
)

export type EnumerationValues = typeof EnumerationValuesSchema.infer

export const SlotValueSelectionStrategySchema = type("'ORIGINAL_VALUE' | 'TOP_RESOLUTION'")

export type SlotValueSelectionStrategy = typeof SlotValueSelectionStrategySchema.infer

export const RegexPatternSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type RegexPattern = typeof RegexPatternSchema.infer

export const SlotTypeRegexConfigurationSchema = type({
  pattern: type(RegexPatternSchema).and(
    type('unknown').describe(
      '<p>A regular expression used to validate the value of a slot. </p> <p>Use a standard regular expression. Amazon Lex supports the following characters in the regular expression:</p> <ul> <li> <p>A-Z, a-z</p> </li> <li> <p>0-9</p> </li> <li> <p>Unicode characters ("\\ u&lt;Unicode&gt;")</p> </li> </ul> <p>Represent Unicode characters with four digits, for example "\\u0041" or "\\u005A".</p> <p>The following regular expression operators are not supported:</p> <ul> <li> <p>Infinite repeaters: *, +, or {x,} with no upper bound.</p> </li> <li> <p>Wild card (.)</p> </li> </ul>',
    ),
  ),
}).describe('Provides a regular expression used to validate the value of a slot.')

export type SlotTypeRegexConfiguration = typeof SlotTypeRegexConfigurationSchema.infer

export const SlotTypeConfigurationSchema = type({
  'regexConfiguration?': type(SlotTypeRegexConfigurationSchema).and(
    type('unknown').describe('A regular expression used to validate the value of a slot.'),
  ),
}).describe('Provides configuration information for a slot type.')

export type SlotTypeConfiguration = typeof SlotTypeConfigurationSchema.infer

export const SlotTypeConfigurationsSchema = type(type(SlotTypeConfigurationSchema).array()).and(
  type('0 <= unknown[] <= 10'),
)

export type SlotTypeConfigurations = typeof SlotTypeConfigurationsSchema.infer

export const CreateSlotTypeVersionResponseSchema = type({
  'name?': type(SlotTypeNameSchema).and(type('unknown').describe('The name of the slot type.')),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('A description of the slot type.'),
  ),
  'enumerationValues?': type(EnumerationValuesSchema).and(
    type('unknown').describe(
      'A list of <code>EnumerationValue</code> objects that defines the values that the slot type can take.',
    ),
  ),
  'lastUpdatedDate?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date that the slot type was updated. When you create a resource, the creation date and last update date are the same.',
    ),
  ),
  'createdDate?': type(TimestampSchema).and(
    type('unknown').describe('The date that the slot type was created.'),
  ),
  'version?': type(VersionSchema).and(
    type('unknown').describe('The version assigned to the new slot type version. '),
  ),
  'checksum?': type(StringSchema).and(
    type('unknown').describe('Checksum of the <code>$LATEST</code> version of the slot type.'),
  ),
  'valueSelectionStrategy?': type(SlotValueSelectionStrategySchema).and(
    type('unknown').describe(
      'The strategy that Amazon Lex uses to determine the value of the slot. For more information, see <a>PutSlotType</a>.',
    ),
  ),
  'parentSlotTypeSignature?': type(CustomOrBuiltinSlotTypeNameSchema).and(
    type('unknown').describe('The built-in slot type used a the parent of the slot type.'),
  ),
  'slotTypeConfigurations?': type(SlotTypeConfigurationsSchema).and(
    type('unknown').describe(
      'Configuration information that extends the parent built-in slot type.',
    ),
  ),
})

export type CreateSlotTypeVersionResponse = typeof CreateSlotTypeVersionResponseSchema.infer

export const ResourceInUseExceptionSchema = type('unknown')

export type ResourceInUseException = typeof ResourceInUseExceptionSchema.infer

export const ConfidenceThresholdSchema = type('number >= 0 & number <= 1')

export type ConfidenceThreshold = typeof ConfidenceThresholdSchema.infer

export const GetBotResponseSchema = type({
  'name?': type(BotNameSchema).and(type('unknown').describe('The name of the bot.')),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('A description of the bot.'),
  ),
  'intents?': type(IntentListSchema).and(
    type('unknown').describe(
      'An array of <code>intent</code> objects. For more information, see <a>PutBot</a>.',
    ),
  ),
  'enableModelImprovements?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether the bot uses accuracy improvements. <code>true</code> indicates that the bot is using the improvements, otherwise, <code>false</code>.',
    ),
  ),
  'nluIntentConfidenceThreshold?': type(ConfidenceThresholdSchema).and(
    type('unknown').describe(
      'The score that determines where Amazon Lex inserts the <code>AMAZON.FallbackIntent</code>, <code>AMAZON.KendraSearchIntent</code>, or both when returning alternative intents in a <a href="https://docs.aws.amazon.com/lex/latest/dg/API_runtime_PostContent.html">PostContent</a> or <a href="https://docs.aws.amazon.com/lex/latest/dg/API_runtime_PostText.html">PostText</a> response. <code>AMAZON.FallbackIntent</code> is inserted if the confidence score for all intents is below this value. <code>AMAZON.KendraSearchIntent</code> is only inserted if it is configured for the bot.',
    ),
  ),
  'clarificationPrompt?': type(PromptSchema).and(
    type('unknown').describe(
      "The message Amazon Lex uses when it doesn't understand the user's request. For more information, see <a>PutBot</a>. ",
    ),
  ),
  'abortStatement?': type(StatementSchema).and(
    type('unknown').describe(
      'The message that Amazon Lex returns when the user elects to end the conversation without completing it. For more information, see <a>PutBot</a>.',
    ),
  ),
  'status?': type(StatusSchema).and(
    type('unknown').describe(
      "<p>The status of the bot. </p> <p>When the status is <code>BUILDING</code> Amazon Lex is building the bot for testing and use.</p> <p>If the status of the bot is <code>READY_BASIC_TESTING</code>, you can test the bot using the exact utterances specified in the bot's intents. When the bot is ready for full testing or to run, the status is <code>READY</code>.</p> <p>If there was a problem with building the bot, the status is <code>FAILED</code> and the <code>failureReason</code> field explains why the bot did not build.</p> <p>If the bot was saved but not built, the status is <code>NOT_BUILT</code>.</p>",
    ),
  ),
  'failureReason?': type(StringSchema).and(
    type('unknown').describe(
      'If <code>status</code> is <code>FAILED</code>, Amazon Lex explains why it failed to build the bot.',
    ),
  ),
  'lastUpdatedDate?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date that the bot was updated. When you create a resource, the creation date and last updated date are the same. ',
    ),
  ),
  'createdDate?': type(TimestampSchema).and(
    type('unknown').describe('The date that the bot was created.'),
  ),
  'idleSessionTTLInSeconds?': type(SessionTTLSchema).and(
    type('unknown').describe(
      'The maximum time in seconds that Amazon Lex retains the data gathered in a conversation. For more information, see <a>PutBot</a>.',
    ),
  ),
  'voiceId?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Polly voice ID that Amazon Lex uses for voice interaction with the user. For more information, see <a>PutBot</a>.',
    ),
  ),
  'checksum?': type(StringSchema).and(
    type('unknown').describe(
      "Checksum of the bot used to identify a specific revision of the bot's <code>$LATEST</code> version.",
    ),
  ),
  'version?': type(VersionSchema).and(
    type('unknown').describe(
      'The version of the bot. For a new bot, the version is always <code>$LATEST</code>.',
    ),
  ),
  'locale?': type(LocaleSchema).and(type('unknown').describe(' The target locale for the bot. ')),
  'childDirected?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>For each Amazon Lex bot created with the Amazon Lex Model Building Service, you must specify whether your use of Amazon Lex is related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to the Children\'s Online Privacy Protection Act (COPPA) by specifying <code>true</code> or <code>false</code> in the <code>childDirected</code> field. By specifying <code>true</code> in the <code>childDirected</code> field, you confirm that your use of Amazon Lex <b>is</b> related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA. By specifying <code>false</code> in the <code>childDirected</code> field, you confirm that your use of Amazon Lex <b>is not</b> related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA. You may not specify a default value for the <code>childDirected</code> field that does not accurately reflect whether your use of Amazon Lex is related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA.</p> <p>If your use of Amazon Lex relates to a website, program, or other application that is directed in whole or in part, to children under age 13, you must obtain any required verifiable parental consent under COPPA. For information regarding the use of Amazon Lex in connection with websites, programs, or other applications that are directed or targeted, in whole or in part, to children under age 13, see the <a href="https://aws.amazon.com/lex/faqs#data-security">Amazon Lex FAQ.</a> </p>',
    ),
  ),
  'detectSentiment?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether user utterances should be sent to Amazon Comprehend for sentiment analysis.',
    ),
  ),
})

export type GetBotResponse = typeof GetBotResponseSchema.infer

export const AliasNameSchema = type('string')
  .and(/^([A-Za-z]_?)+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type AliasName = typeof AliasNameSchema.infer

export const LogTypeSchema = type("'AUDIO' | 'TEXT'")

export type LogType = typeof LogTypeSchema.infer

export const DestinationSchema = type("'CLOUDWATCH_LOGS' | 'S3'")

export type Destination = typeof DestinationSchema.infer

export const KmsKeyArnSchema = type('string')
  .and(/^arn:[\w\-]+:kms:[\w\-]+:[\d]{12}:(?:key\/[\w\-]+|alias\/[a-zA-Z0-9:\/_\-]{1,256})$/)
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type KmsKeyArn = typeof KmsKeyArnSchema.infer

export const ResourceArnSchema = type('string')
  .and(
    /^arn:[\w\-]+:(?:logs:[\w\-]+:[\d]{12}:log-group:[\.\-_\/#A-Za-z0-9]{1,512}(?::\*)?|s3:::[a-z0-9][\.\-a-z0-9]{1,61}[a-z0-9])$/,
  )
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type ResourceArn = typeof ResourceArnSchema.infer

export const ResourcePrefixSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
)

export type ResourcePrefix = typeof ResourcePrefixSchema.infer

export const LogSettingsResponseSchema = type({
  'logType?': type(LogTypeSchema).and(
    type('unknown').describe('The type of logging that is enabled.'),
  ),
  'destination?': type(DestinationSchema).and(
    type('unknown').describe('The destination where logs are delivered.'),
  ),
  'kmsKeyArn?': type(KmsKeyArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the key used to encrypt audio logs in an S3 bucket.',
    ),
  ),
  'resourceArn?': type(ResourceArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the CloudWatch Logs log group or S3 bucket where the logs are delivered.',
    ),
  ),
  'resourcePrefix?': type(ResourcePrefixSchema).and(
    type('unknown').describe(
      'The resource prefix is the first part of the S3 object key within the S3 bucket that you specified to contain audio logs. For CloudWatch Logs it is the prefix of the log stream name within the log group that you specified. ',
    ),
  ),
}).describe('The settings for conversation logs.')

export type LogSettingsResponse = typeof LogSettingsResponseSchema.infer

export const LogSettingsResponseListSchema = type(LogSettingsResponseSchema).array()

export type LogSettingsResponseList = typeof LogSettingsResponseListSchema.infer

export const IamRoleArnSchema = type('string')
  .and(/^arn:[\w\-]+:iam::[\d]{12}:role\/.+$/)
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type IamRoleArn = typeof IamRoleArnSchema.infer

export const ConversationLogsResponseSchema = type({
  'logSettings?': type(LogSettingsResponseListSchema).and(
    type('unknown').describe(
      'The settings for your conversation logs. You can log text, audio, or both.',
    ),
  ),
  'iamRoleArn?': type(IamRoleArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the IAM role used to write your logs to CloudWatch Logs or an S3 bucket.',
    ),
  ),
}).describe('Contains information about conversation log settings.')

export type ConversationLogsResponse = typeof ConversationLogsResponseSchema.infer

export const GetBotAliasResponseSchema = type({
  'name?': type(AliasNameSchema).and(type('unknown').describe('The name of the bot alias.')),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('A description of the bot alias.'),
  ),
  'botVersion?': type(VersionSchema).and(
    type('unknown').describe('The version of the bot that the alias points to.'),
  ),
  'botName?': type(BotNameSchema).and(
    type('unknown').describe('The name of the bot that the alias points to.'),
  ),
  'lastUpdatedDate?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date that the bot alias was updated. When you create a resource, the creation date and the last updated date are the same.',
    ),
  ),
  'createdDate?': type(TimestampSchema).and(
    type('unknown').describe('The date that the bot alias was created.'),
  ),
  'checksum?': type(StringSchema).and(type('unknown').describe('Checksum of the bot alias.')),
  'conversationLogs?': type(ConversationLogsResponseSchema).and(
    type('unknown').describe(
      'The settings that determine how Amazon Lex uses conversation logs for the alias.',
    ),
  ),
})

export type GetBotAliasResponse = typeof GetBotAliasResponseSchema.infer

export const BotAliasMetadataSchema = type({
  'name?': type(AliasNameSchema).and(type('unknown').describe('The name of the bot alias.')),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('A description of the bot alias.'),
  ),
  'botVersion?': type(VersionSchema).and(
    type('unknown').describe('The version of the Amazon Lex bot to which the alias points.'),
  ),
  'botName?': type(BotNameSchema).and(
    type('unknown').describe('The name of the bot to which the alias points.'),
  ),
  'lastUpdatedDate?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date that the bot alias was updated. When you create a resource, the creation date and last updated date are the same.',
    ),
  ),
  'createdDate?': type(TimestampSchema).and(
    type('unknown').describe('The date that the bot alias was created.'),
  ),
  'checksum?': type(StringSchema).and(type('unknown').describe('Checksum of the bot alias.')),
  'conversationLogs?': type(ConversationLogsResponseSchema).and(
    type('unknown').describe(
      'Settings that determine how Amazon Lex uses conversation logs for the alias.',
    ),
  ),
}).describe('Provides information about a bot alias.')

export type BotAliasMetadata = typeof BotAliasMetadataSchema.infer

export const BotAliasMetadataListSchema = type(BotAliasMetadataSchema).array()

export type BotAliasMetadataList = typeof BotAliasMetadataListSchema.infer

export const NextTokenSchema = type('string')

export type NextToken = typeof NextTokenSchema.infer

export const GetBotAliasesResponseSchema = type({
  'BotAliases?': type(BotAliasMetadataListSchema).and(
    type('unknown').describe(
      'An array of <code>BotAliasMetadata</code> objects, each describing a bot alias.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A pagination token for fetching next page of aliases. If the response to this call is truncated, Amazon Lex returns a pagination token in the response. To fetch the next page of aliases, specify the pagination token in the next request. ',
    ),
  ),
})

export type GetBotAliasesResponse = typeof GetBotAliasesResponseSchema.infer

export const BotChannelNameSchema = type('string')
  .and(/^([A-Za-z]_?)+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type BotChannelName = typeof BotChannelNameSchema.infer

export const ChannelTypeSchema = type("'Facebook' | 'Slack' | 'Twilio-Sms' | 'Kik'")

export type ChannelType = typeof ChannelTypeSchema.infer

export const ChannelConfigurationMapSchema = type({ '[string]': StringSchema })

export type ChannelConfigurationMap = typeof ChannelConfigurationMapSchema.infer

export const ChannelStatusSchema = type("'IN_PROGRESS' | 'CREATED' | 'FAILED'")

export type ChannelStatus = typeof ChannelStatusSchema.infer

export const GetBotChannelAssociationResponseSchema = type({
  'name?': type(BotChannelNameSchema).and(
    type('unknown').describe('The name of the association between the bot and the channel.'),
  ),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('A description of the association between the bot and the channel.'),
  ),
  'botAlias?': type(AliasNameSchema).and(
    type('unknown').describe(
      'An alias pointing to the specific version of the Amazon Lex bot to which this association is being made.',
    ),
  ),
  'botName?': type(BotNameSchema).and(type('unknown').describe('The name of the Amazon Lex bot.')),
  'createdDate?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date that the association between the bot and the channel was created.',
    ),
  ),
  'type?': type(ChannelTypeSchema).and(
    type('unknown').describe('The type of the messaging platform.'),
  ),
  'botConfiguration?': type(ChannelConfigurationMapSchema).and(
    type('unknown').describe(
      'Provides information that the messaging platform needs to communicate with the Amazon Lex bot.',
    ),
  ),
  'status?': type(ChannelStatusSchema).and(
    type('unknown').describe(
      '<p>The status of the bot channel. </p> <ul> <li> <p> <code>CREATED</code> - The channel has been created and is ready for use.</p> </li> <li> <p> <code>IN_PROGRESS</code> - Channel creation is in progress.</p> </li> <li> <p> <code>FAILED</code> - There was an error creating the channel. For information about the reason for the failure, see the <code>failureReason</code> field.</p> </li> </ul>',
    ),
  ),
  'failureReason?': type(StringSchema).and(
    type('unknown').describe(
      'If <code>status</code> is <code>FAILED</code>, Amazon Lex provides the reason that it failed to create the association.',
    ),
  ),
})

export type GetBotChannelAssociationResponse = typeof GetBotChannelAssociationResponseSchema.infer

export const BotChannelAssociationSchema = type({
  'name?': type(BotChannelNameSchema).and(
    type('unknown').describe('The name of the association between the bot and the channel. '),
  ),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('A text description of the association you are creating. '),
  ),
  'botAlias?': type(AliasNameSchema).and(
    type('unknown').describe(
      'An alias pointing to the specific version of the Amazon Lex bot to which this association is being made. ',
    ),
  ),
  'botName?': type(BotNameSchema).and(
    type('unknown').describe(
      '<p>The name of the Amazon Lex bot to which this association is being made. </p> <note> <p>Currently, Amazon Lex supports associations with Facebook and Slack, and Twilio.</p> </note>',
    ),
  ),
  'createdDate?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date that the association between the Amazon Lex bot and the channel was created. ',
    ),
  ),
  'type?': type(ChannelTypeSchema).and(
    type('unknown').describe(
      'Specifies the type of association by indicating the type of channel being established between the Amazon Lex bot and the external messaging platform.',
    ),
  ),
  'botConfiguration?': type(ChannelConfigurationMapSchema).and(
    type('unknown').describe(
      'Provides information necessary to communicate with the messaging platform. ',
    ),
  ),
  'status?': type(ChannelStatusSchema).and(
    type('unknown').describe(
      '<p>The status of the bot channel. </p> <ul> <li> <p> <code>CREATED</code> - The channel has been created and is ready for use.</p> </li> <li> <p> <code>IN_PROGRESS</code> - Channel creation is in progress.</p> </li> <li> <p> <code>FAILED</code> - There was an error creating the channel. For information about the reason for the failure, see the <code>failureReason</code> field.</p> </li> </ul>',
    ),
  ),
  'failureReason?': type(StringSchema).and(
    type('unknown').describe(
      'If <code>status</code> is <code>FAILED</code>, Amazon Lex provides the reason that it failed to create the association.',
    ),
  ),
}).describe(
  'Represents an association between an Amazon Lex bot and an external messaging platform.',
)

export type BotChannelAssociation = typeof BotChannelAssociationSchema.infer

export const BotChannelAssociationListSchema = type(BotChannelAssociationSchema).array()

export type BotChannelAssociationList = typeof BotChannelAssociationListSchema.infer

export const GetBotChannelAssociationsResponseSchema = type({
  'botChannelAssociations?': type(BotChannelAssociationListSchema).and(
    type('unknown').describe(
      'An array of objects, one for each association, that provides information about the Amazon Lex bot and its association with the channel. ',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A pagination token that fetches the next page of associations. If the response to this call is truncated, Amazon Lex returns a pagination token in the response. To fetch the next page of associations, specify the pagination token in the next request. ',
    ),
  ),
})

export type GetBotChannelAssociationsResponse = typeof GetBotChannelAssociationsResponseSchema.infer

export const BotMetadataSchema = type({
  'name?': type(BotNameSchema).and(type('unknown').describe('The name of the bot. ')),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('A description of the bot.'),
  ),
  'status?': type(StatusSchema).and(type('unknown').describe('The status of the bot.')),
  'lastUpdatedDate?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date that the bot was updated. When you create a bot, the creation date and last updated date are the same. ',
    ),
  ),
  'createdDate?': type(TimestampSchema).and(
    type('unknown').describe('The date that the bot was created.'),
  ),
  'version?': type(VersionSchema).and(
    type('unknown').describe(
      'The version of the bot. For a new bot, the version is always <code>$LATEST</code>.',
    ),
  ),
}).describe('Provides information about a bot. .')

export type BotMetadata = typeof BotMetadataSchema.infer

export const BotMetadataListSchema = type(BotMetadataSchema).array()

export type BotMetadataList = typeof BotMetadataListSchema.infer

export const GetBotVersionsResponseSchema = type({
  'bots?': type(BotMetadataListSchema).and(
    type('unknown').describe(
      'An array of <code>BotMetadata</code> objects, one for each numbered version of the bot plus one for the <code>$LATEST</code> version.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A pagination token for fetching the next page of bot versions. If the response to this call is truncated, Amazon Lex returns a pagination token in the response. To fetch the next page of versions, specify the pagination token in the next request. ',
    ),
  ),
})

export type GetBotVersionsResponse = typeof GetBotVersionsResponseSchema.infer

export const GetBotsResponseSchema = type({
  'bots?': type(BotMetadataListSchema).and(
    type('unknown').describe(
      'An array of <code>botMetadata</code> objects, with one entry for each bot. ',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If the response is truncated, it includes a pagination token that you can specify in your next request to fetch the next page of bots. ',
    ),
  ),
})

export type GetBotsResponse = typeof GetBotsResponseSchema.infer

export const LocaleListSchema = type(LocaleSchema).array()

export type LocaleList = typeof LocaleListSchema.infer

export const BuiltinIntentSlotSchema = type({
  'name?': type(StringSchema).and(
    type('unknown').describe('A list of the slots defined for the intent.'),
  ),
}).describe('Provides information about a slot used in a built-in intent.')

export type BuiltinIntentSlot = typeof BuiltinIntentSlotSchema.infer

export const BuiltinIntentSlotListSchema = type(BuiltinIntentSlotSchema).array()

export type BuiltinIntentSlotList = typeof BuiltinIntentSlotListSchema.infer

export const GetBuiltinIntentResponseSchema = type({
  'signature?': type(BuiltinIntentSignatureSchema).and(
    type('unknown').describe('The unique identifier for a built-in intent.'),
  ),
  'supportedLocales?': type(LocaleListSchema).and(
    type('unknown').describe('A list of locales that the intent supports.'),
  ),
  'slots?': type(BuiltinIntentSlotListSchema).and(
    type('unknown').describe(
      'An array of <code>BuiltinIntentSlot</code> objects, one entry for each slot type in the intent.',
    ),
  ),
})

export type GetBuiltinIntentResponse = typeof GetBuiltinIntentResponseSchema.infer

export const BuiltinIntentMetadataSchema = type({
  'signature?': type(BuiltinIntentSignatureSchema).and(
    type('unknown').describe(
      'A unique identifier for the built-in intent. To find the signature for an intent, see <a href="https://developer.amazon.com/public/solutions/alexa/alexa-skills-kit/docs/built-in-intent-ref/standard-intents">Standard Built-in Intents</a> in the <i>Alexa Skills Kit</i>.',
    ),
  ),
  'supportedLocales?': type(LocaleListSchema).and(
    type('unknown').describe('A list of identifiers for the locales that the intent supports.'),
  ),
}).describe('Provides metadata for a built-in intent.')

export type BuiltinIntentMetadata = typeof BuiltinIntentMetadataSchema.infer

export const BuiltinIntentMetadataListSchema = type(BuiltinIntentMetadataSchema).array()

export type BuiltinIntentMetadataList = typeof BuiltinIntentMetadataListSchema.infer

export const GetBuiltinIntentsResponseSchema = type({
  'intents?': type(BuiltinIntentMetadataListSchema).and(
    type('unknown').describe(
      'An array of <code>builtinIntentMetadata</code> objects, one for each intent in the response.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A pagination token that fetches the next page of intents. If the response to this API call is truncated, Amazon Lex returns a pagination token in the response. To fetch the next page of intents, specify the pagination token in the next request.',
    ),
  ),
})

export type GetBuiltinIntentsResponse = typeof GetBuiltinIntentsResponseSchema.infer

export const BuiltinSlotTypeSignatureSchema = type('string')

export type BuiltinSlotTypeSignature = typeof BuiltinSlotTypeSignatureSchema.infer

export const BuiltinSlotTypeMetadataSchema = type({
  'signature?': type(BuiltinSlotTypeSignatureSchema).and(
    type('unknown').describe(
      'A unique identifier for the built-in slot type. To find the signature for a slot type, see <a href="https://developer.amazon.com/public/solutions/alexa/alexa-skills-kit/docs/built-in-intent-ref/slot-type-reference">Slot Type Reference</a> in the <i>Alexa Skills Kit</i>.',
    ),
  ),
  'supportedLocales?': type(LocaleListSchema).and(
    type('unknown').describe('A list of target locales for the slot. '),
  ),
}).describe('Provides information about a built in slot type.')

export type BuiltinSlotTypeMetadata = typeof BuiltinSlotTypeMetadataSchema.infer

export const BuiltinSlotTypeMetadataListSchema = type(BuiltinSlotTypeMetadataSchema).array()

export type BuiltinSlotTypeMetadataList = typeof BuiltinSlotTypeMetadataListSchema.infer

export const GetBuiltinSlotTypesResponseSchema = type({
  'slotTypes?': type(BuiltinSlotTypeMetadataListSchema).and(
    type('unknown').describe(
      'An array of <code>BuiltInSlotTypeMetadata</code> objects, one entry for each slot type returned.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If the response is truncated, the response includes a pagination token that you can use in your next request to fetch the next page of slot types.',
    ),
  ),
})

export type GetBuiltinSlotTypesResponse = typeof GetBuiltinSlotTypesResponseSchema.infer

export const NameSchema = type('string')
  .and(/[a-zA-Z_]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type Name = typeof NameSchema.infer

export const NumericalVersionSchema = type('string')
  .and(/[0-9]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type NumericalVersion = typeof NumericalVersionSchema.infer

export const ResourceTypeSchema = type("'BOT' | 'INTENT' | 'SLOT_TYPE'")

export type ResourceType = typeof ResourceTypeSchema.infer

export const ExportTypeSchema = type("'ALEXA_SKILLS_KIT' | 'LEX'")

export type ExportType = typeof ExportTypeSchema.infer

export const ExportStatusSchema = type("'IN_PROGRESS' | 'READY' | 'FAILED'")

export type ExportStatus = typeof ExportStatusSchema.infer

export const GetExportResponseSchema = type({
  'name?': type(NameSchema).and(type('unknown').describe('The name of the bot being exported.')),
  'version?': type(NumericalVersionSchema).and(
    type('unknown').describe('The version of the bot being exported.'),
  ),
  'resourceType?': type(ResourceTypeSchema).and(
    type('unknown').describe('The type of the exported resource.'),
  ),
  'exportType?': type(ExportTypeSchema).and(
    type('unknown').describe('The format of the exported data.'),
  ),
  'exportStatus?': type(ExportStatusSchema).and(
    type('unknown').describe(
      '<p>The status of the export. </p> <ul> <li> <p> <code>IN_PROGRESS</code> - The export is in progress.</p> </li> <li> <p> <code>READY</code> - The export is complete.</p> </li> <li> <p> <code>FAILED</code> - The export could not be completed.</p> </li> </ul>',
    ),
  ),
  'failureReason?': type(StringSchema).and(
    type('unknown').describe(
      'If <code>status</code> is <code>FAILED</code>, Amazon Lex provides the reason that it failed to export the resource.',
    ),
  ),
  'url?': type(StringSchema).and(
    type('unknown').describe(
      'An S3 pre-signed URL that provides the location of the exported resource. The exported resource is a ZIP archive that contains the exported resource in JSON format. The structure of the archive may change. Your code should not rely on the archive structure.',
    ),
  ),
})

export type GetExportResponse = typeof GetExportResponseSchema.infer

export const MergeStrategySchema = type("'OVERWRITE_LATEST' | 'FAIL_ON_CONFLICT'")

export type MergeStrategy = typeof MergeStrategySchema.infer

export const ImportStatusSchema = type("'IN_PROGRESS' | 'COMPLETE' | 'FAILED'")

export type ImportStatus = typeof ImportStatusSchema.infer

export const StringListSchema = type(StringSchema).array()

export type StringList = typeof StringListSchema.infer

export const GetImportResponseSchema = type({
  'name?': type(NameSchema).and(type('unknown').describe('The name given to the import job.')),
  'resourceType?': type(ResourceTypeSchema).and(
    type('unknown').describe('The type of resource imported.'),
  ),
  'mergeStrategy?': type(MergeStrategySchema).and(
    type('unknown').describe(
      'The action taken when there was a conflict between an existing resource and a resource in the import file.',
    ),
  ),
  'importId?': type(StringSchema).and(
    type('unknown').describe('The identifier for the specific import job.'),
  ),
  'importStatus?': type(ImportStatusSchema).and(
    type('unknown').describe(
      'The status of the import job. If the status is <code>FAILED</code>, you can get the reason for the failure from the <code>failureReason</code> field.',
    ),
  ),
  'failureReason?': type(StringListSchema).and(
    type('unknown').describe('A string that describes why an import job failed to complete.'),
  ),
  'createdDate?': type(TimestampSchema).and(
    type('unknown').describe('A timestamp for the date and time that the import job was created.'),
  ),
})

export type GetImportResponse = typeof GetImportResponseSchema.infer

export const GetIntentResponseSchema = type({
  'name?': type(IntentNameSchema).and(type('unknown').describe('The name of the intent.')),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('A description of the intent.'),
  ),
  'slots?': type(SlotListSchema).and(
    type('unknown').describe('An array of intent slots configured for the intent.'),
  ),
  'sampleUtterances?': type(IntentUtteranceListSchema).and(
    type('unknown').describe('An array of sample utterances configured for the intent.'),
  ),
  'confirmationPrompt?': type(PromptSchema).and(
    type('unknown').describe(
      "If defined in the bot, Amazon Lex uses prompt to confirm the intent before fulfilling the user's request. For more information, see <a>PutIntent</a>. ",
    ),
  ),
  'rejectionStatement?': type(StatementSchema).and(
    type('unknown').describe(
      'If the user answers "no" to the question defined in <code>confirmationPrompt</code>, Amazon Lex responds with this statement to acknowledge that the intent was canceled. ',
    ),
  ),
  'followUpPrompt?': type(FollowUpPromptSchema).and(
    type('unknown').describe(
      'If defined in the bot, Amazon Lex uses this prompt to solicit additional user activity after the intent is fulfilled. For more information, see <a>PutIntent</a>.',
    ),
  ),
  'conclusionStatement?': type(StatementSchema).and(
    type('unknown').describe(
      'After the Lambda function specified in the <code>fulfillmentActivity</code> element fulfills the intent, Amazon Lex conveys this statement to the user.',
    ),
  ),
  'dialogCodeHook?': type(CodeHookSchema).and(
    type('unknown').describe(
      'If defined in the bot, Amazon Amazon Lex invokes this Lambda function for each user input. For more information, see <a>PutIntent</a>. ',
    ),
  ),
  'fulfillmentActivity?': type(FulfillmentActivitySchema).and(
    type('unknown').describe(
      'Describes how the intent is fulfilled. For more information, see <a>PutIntent</a>. ',
    ),
  ),
  'parentIntentSignature?': type(BuiltinIntentSignatureSchema).and(
    type('unknown').describe('A unique identifier for a built-in intent.'),
  ),
  'lastUpdatedDate?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date that the intent was updated. When you create a resource, the creation date and the last updated date are the same. ',
    ),
  ),
  'createdDate?': type(TimestampSchema).and(
    type('unknown').describe('The date that the intent was created.'),
  ),
  'version?': type(VersionSchema).and(type('unknown').describe('The version of the intent.')),
  'checksum?': type(StringSchema).and(type('unknown').describe('Checksum of the intent.')),
  'kendraConfiguration?': type(KendraConfigurationSchema).and(
    type('unknown').describe(
      'Configuration information, if any, to connect to an Amazon Kendra index with the <code>AMAZON.KendraSearchIntent</code> intent.',
    ),
  ),
  'inputContexts?': type(InputContextListSchema).and(
    type('unknown').describe(
      'An array of <code>InputContext</code> objects that lists the contexts that must be active for Amazon Lex to choose the intent in a conversation with the user.',
    ),
  ),
  'outputContexts?': type(OutputContextListSchema).and(
    type('unknown').describe(
      'An array of <code>OutputContext</code> objects that lists the contexts that the intent activates when the intent is fulfilled.',
    ),
  ),
})

export type GetIntentResponse = typeof GetIntentResponseSchema.infer

export const IntentMetadataSchema = type({
  'name?': type(IntentNameSchema).and(type('unknown').describe('The name of the intent.')),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('A description of the intent.'),
  ),
  'lastUpdatedDate?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date that the intent was updated. When you create an intent, the creation date and last updated date are the same.',
    ),
  ),
  'createdDate?': type(TimestampSchema).and(
    type('unknown').describe('The date that the intent was created.'),
  ),
  'version?': type(VersionSchema).and(type('unknown').describe('The version of the intent.')),
}).describe('Provides information about an intent.')

export type IntentMetadata = typeof IntentMetadataSchema.infer

export const IntentMetadataListSchema = type(IntentMetadataSchema).array()

export type IntentMetadataList = typeof IntentMetadataListSchema.infer

export const GetIntentVersionsResponseSchema = type({
  'intents?': type(IntentMetadataListSchema).and(
    type('unknown').describe(
      'An array of <code>IntentMetadata</code> objects, one for each numbered version of the intent plus one for the <code>$LATEST</code> version.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A pagination token for fetching the next page of intent versions. If the response to this call is truncated, Amazon Lex returns a pagination token in the response. To fetch the next page of versions, specify the pagination token in the next request. ',
    ),
  ),
})

export type GetIntentVersionsResponse = typeof GetIntentVersionsResponseSchema.infer

export const GetIntentsResponseSchema = type({
  'intents?': type(IntentMetadataListSchema).and(
    type('unknown').describe(
      'An array of <code>Intent</code> objects. For more information, see <a>PutBot</a>.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If the response is truncated, the response includes a pagination token that you can specify in your next request to fetch the next page of intents. ',
    ),
  ),
})

export type GetIntentsResponse = typeof GetIntentsResponseSchema.infer

export const MigrationIdSchema = type('string')
  .and(/^[0-9a-zA-Z]+$/)
  .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters'))

export type MigrationId = typeof MigrationIdSchema.infer

export const V2BotIdSchema = type('string')
  .and(/^[0-9a-zA-Z]+$/)
  .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters'))

export type V2BotId = typeof V2BotIdSchema.infer

export const MigrationStatusSchema = type("'IN_PROGRESS' | 'COMPLETED' | 'FAILED'")

export type MigrationStatus = typeof MigrationStatusSchema.infer

export const MigrationStrategySchema = type("'CREATE_NEW' | 'UPDATE_EXISTING'")

export type MigrationStrategy = typeof MigrationStrategySchema.infer

export const MigrationAlertTypeSchema = type("'ERROR' | 'WARN'")

export type MigrationAlertType = typeof MigrationAlertTypeSchema.infer

export const MigrationAlertMessageSchema = type('string')

export type MigrationAlertMessage = typeof MigrationAlertMessageSchema.infer

export const MigrationAlertDetailSchema = type('string')

export type MigrationAlertDetail = typeof MigrationAlertDetailSchema.infer

export const MigrationAlertDetailsSchema = type(MigrationAlertDetailSchema).array()

export type MigrationAlertDetails = typeof MigrationAlertDetailsSchema.infer

export const MigrationAlertReferenceURLSchema = type('string')

export type MigrationAlertReferenceURL = typeof MigrationAlertReferenceURLSchema.infer

export const MigrationAlertReferenceURLsSchema = type(MigrationAlertReferenceURLSchema).array()

export type MigrationAlertReferenceURLs = typeof MigrationAlertReferenceURLsSchema.infer

export const MigrationAlertSchema = type({
  'type?': type(MigrationAlertTypeSchema).and(
    type('unknown').describe(
      "<p>The type of alert. There are two kinds of alerts:</p> <ul> <li> <p> <code>ERROR</code> - There was an issue with the migration that can't be resolved. The migration stops.</p> </li> <li> <p> <code>WARN</code> - There was an issue with the migration that requires manual changes to the new Amazon Lex V2 bot. The migration continues.</p> </li> </ul>",
    ),
  ),
  'message?': type(MigrationAlertMessageSchema).and(
    type('unknown').describe('A message that describes why the alert was issued.'),
  ),
  'details?': type(MigrationAlertDetailsSchema).and(
    type('unknown').describe('Additional details about the alert.'),
  ),
  'referenceURLs?': type(MigrationAlertReferenceURLsSchema).and(
    type('unknown').describe(
      'A link to the Amazon Lex documentation that describes how to resolve the alert.',
    ),
  ),
}).describe(
  'Provides information about alerts and warnings that Amazon Lex sends during a migration. The alerts include information about how to resolve the issue.',
)

export type MigrationAlert = typeof MigrationAlertSchema.infer

export const MigrationAlertsSchema = type(MigrationAlertSchema).array()

export type MigrationAlerts = typeof MigrationAlertsSchema.infer

export const GetMigrationResponseSchema = type({
  'migrationId?': type(MigrationIdSchema).and(
    type('unknown').describe(
      'The unique identifier of the migration. This is the same as the identifier used when calling the <code>GetMigration</code> operation.',
    ),
  ),
  'v1BotName?': type(BotNameSchema).and(
    type('unknown').describe('The name of the Amazon Lex V1 bot migrated to Amazon Lex V2.'),
  ),
  'v1BotVersion?': type(VersionSchema).and(
    type('unknown').describe('The version of the Amazon Lex V1 bot migrated to Amazon Lex V2.'),
  ),
  'v1BotLocale?': type(LocaleSchema).and(
    type('unknown').describe('The locale of the Amazon Lex V1 bot migrated to Amazon Lex V2.'),
  ),
  'v2BotId?': type(V2BotIdSchema).and(
    type('unknown').describe(
      'The unique identifier of the Amazon Lex V2 bot that the Amazon Lex V1 is being migrated to.',
    ),
  ),
  'v2BotRole?': type(IamRoleArnSchema).and(
    type('unknown').describe('The IAM role that Amazon Lex uses to run the Amazon Lex V2 bot.'),
  ),
  'migrationStatus?': type(MigrationStatusSchema).and(
    type('unknown').describe(
      'Indicates the status of the migration. When the status is <code>COMPLETE</code> the migration is finished and the bot is available in Amazon Lex V2. There may be alerts and warnings that need to be resolved to complete the migration.',
    ),
  ),
  'migrationStrategy?': type(MigrationStrategySchema).and(
    type('unknown').describe(
      "<p>The strategy used to conduct the migration.</p> <ul> <li> <p> <code>CREATE_NEW</code> - Creates a new Amazon Lex V2 bot and migrates the Amazon Lex V1 bot to the new bot.</p> </li> <li> <p> <code>UPDATE_EXISTING</code> - Overwrites the existing Amazon Lex V2 bot metadata and the locale being migrated. It doesn't change any other locales in the Amazon Lex V2 bot. If the locale doesn't exist, a new locale is created in the Amazon Lex V2 bot.</p> </li> </ul>",
    ),
  ),
  'migrationTimestamp?': type(TimestampSchema).and(
    type('unknown').describe('The date and time that the migration started.'),
  ),
  'alerts?': type(MigrationAlertsSchema).and(
    type('unknown').describe(
      '<p>A list of alerts and warnings that indicate issues with the migration for the Amazon Lex V1 bot to Amazon Lex V2. You receive a warning when an Amazon Lex V1 feature has a different implementation if Amazon Lex V2.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/lexv2/latest/dg/migrate.html">Migrating a bot</a> in the <i>Amazon Lex V2 developer guide</i>.</p>',
    ),
  ),
})

export type GetMigrationResponse = typeof GetMigrationResponseSchema.infer

export const MigrationSummarySchema = type({
  'migrationId?': type(MigrationIdSchema).and(
    type('unknown').describe('The unique identifier that Amazon Lex assigned to the migration.'),
  ),
  'v1BotName?': type(BotNameSchema).and(
    type('unknown').describe(
      'The name of the Amazon Lex V1 bot that is the source of the migration.',
    ),
  ),
  'v1BotVersion?': type(VersionSchema).and(
    type('unknown').describe(
      'The version of the Amazon Lex V1 bot that is the source of the migration.',
    ),
  ),
  'v1BotLocale?': type(LocaleSchema).and(
    type('unknown').describe(
      'The locale of the Amazon Lex V1 bot that is the source of the migration.',
    ),
  ),
  'v2BotId?': type(V2BotIdSchema).and(
    type('unknown').describe(
      'The unique identifier of the Amazon Lex V2 that is the destination of the migration.',
    ),
  ),
  'v2BotRole?': type(IamRoleArnSchema).and(
    type('unknown').describe('The IAM role that Amazon Lex uses to run the Amazon Lex V2 bot.'),
  ),
  'migrationStatus?': type(MigrationStatusSchema).and(
    type('unknown').describe(
      'The status of the operation. When the status is <code>COMPLETE</code> the bot is available in Amazon Lex V2. There may be alerts and warnings that need to be resolved to complete the migration.',
    ),
  ),
  'migrationStrategy?': type(MigrationStrategySchema).and(
    type('unknown').describe('The strategy used to conduct the migration.'),
  ),
  'migrationTimestamp?': type(TimestampSchema).and(
    type('unknown').describe('The date and time that the migration started.'),
  ),
}).describe('Provides information about migrating a bot from Amazon Lex V1 to Amazon Lex V2.')

export type MigrationSummary = typeof MigrationSummarySchema.infer

export const MigrationSummaryListSchema = type(MigrationSummarySchema).array()

export type MigrationSummaryList = typeof MigrationSummaryListSchema.infer

export const GetMigrationsResponseSchema = type({
  'migrationSummaries?': type(MigrationSummaryListSchema).and(
    type('unknown').describe(
      'An array of summaries for migrations from Amazon Lex V1 to Amazon Lex V2. To see details of the migration, use the <code>migrationId</code> from the summary in a call to the operation.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If the response is truncated, it includes a pagination token that you can specify in your next request to fetch the next page of migrations.',
    ),
  ),
})

export type GetMigrationsResponse = typeof GetMigrationsResponseSchema.infer

export const GetSlotTypeResponseSchema = type({
  'name?': type(SlotTypeNameSchema).and(type('unknown').describe('The name of the slot type.')),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('A description of the slot type.'),
  ),
  'enumerationValues?': type(EnumerationValuesSchema).and(
    type('unknown').describe(
      'A list of <code>EnumerationValue</code> objects that defines the values that the slot type can take.',
    ),
  ),
  'lastUpdatedDate?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date that the slot type was updated. When you create a resource, the creation date and last update date are the same.',
    ),
  ),
  'createdDate?': type(TimestampSchema).and(
    type('unknown').describe('The date that the slot type was created.'),
  ),
  'version?': type(VersionSchema).and(type('unknown').describe('The version of the slot type.')),
  'checksum?': type(StringSchema).and(
    type('unknown').describe('Checksum of the <code>$LATEST</code> version of the slot type.'),
  ),
  'valueSelectionStrategy?': type(SlotValueSelectionStrategySchema).and(
    type('unknown').describe(
      'The strategy that Amazon Lex uses to determine the value of the slot. For more information, see <a>PutSlotType</a>.',
    ),
  ),
  'parentSlotTypeSignature?': type(CustomOrBuiltinSlotTypeNameSchema).and(
    type('unknown').describe('The built-in slot type used as a parent for the slot type.'),
  ),
  'slotTypeConfigurations?': type(SlotTypeConfigurationsSchema).and(
    type('unknown').describe(
      'Configuration information that extends the parent built-in slot type.',
    ),
  ),
})

export type GetSlotTypeResponse = typeof GetSlotTypeResponseSchema.infer

export const SlotTypeMetadataSchema = type({
  'name?': type(SlotTypeNameSchema).and(type('unknown').describe('The name of the slot type.')),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('A description of the slot type.'),
  ),
  'lastUpdatedDate?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date that the slot type was updated. When you create a resource, the creation date and last updated date are the same. ',
    ),
  ),
  'createdDate?': type(TimestampSchema).and(
    type('unknown').describe('The date that the slot type was created.'),
  ),
  'version?': type(VersionSchema).and(type('unknown').describe('The version of the slot type.')),
}).describe('Provides information about a slot type..')

export type SlotTypeMetadata = typeof SlotTypeMetadataSchema.infer

export const SlotTypeMetadataListSchema = type(SlotTypeMetadataSchema).array()

export type SlotTypeMetadataList = typeof SlotTypeMetadataListSchema.infer

export const GetSlotTypeVersionsResponseSchema = type({
  'slotTypes?': type(SlotTypeMetadataListSchema).and(
    type('unknown').describe(
      'An array of <code>SlotTypeMetadata</code> objects, one for each numbered version of the slot type plus one for the <code>$LATEST</code> version.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A pagination token for fetching the next page of slot type versions. If the response to this call is truncated, Amazon Lex returns a pagination token in the response. To fetch the next page of versions, specify the pagination token in the next request. ',
    ),
  ),
})

export type GetSlotTypeVersionsResponse = typeof GetSlotTypeVersionsResponseSchema.infer

export const GetSlotTypesResponseSchema = type({
  'slotTypes?': type(SlotTypeMetadataListSchema).and(
    type('unknown').describe(
      'An array of objects, one for each slot type, that provides information such as the name of the slot type, the version, and a description.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If the response is truncated, it includes a pagination token that you can specify in your next request to fetch the next page of slot types.',
    ),
  ),
})

export type GetSlotTypesResponse = typeof GetSlotTypesResponseSchema.infer

export const UtteranceStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))

export type UtteranceString = typeof UtteranceStringSchema.infer

export const CountSchema = type('number.integer')

export type Count = typeof CountSchema.infer

export const UtteranceDataSchema = type({
  'utteranceString?': type(UtteranceStringSchema).and(
    type('unknown').describe(
      'The text that was entered by the user or the text representation of an audio clip.',
    ),
  ),
  'count?': type(CountSchema).and(
    type('unknown').describe('The number of times that the utterance was processed.'),
  ),
  'distinctUsers?': type(CountSchema).and(
    type('unknown').describe('The total number of individuals that used the utterance.'),
  ),
  'firstUtteredDate?': type(TimestampSchema).and(
    type('unknown').describe('The date that the utterance was first recorded.'),
  ),
  'lastUtteredDate?': type(TimestampSchema).and(
    type('unknown').describe('The date that the utterance was last recorded.'),
  ),
}).describe('Provides information about a single utterance that was made to your bot. ')

export type UtteranceData = typeof UtteranceDataSchema.infer

export const ListOfUtteranceSchema = type(UtteranceDataSchema).array()

export type ListOfUtterance = typeof ListOfUtteranceSchema.infer

export const UtteranceListSchema = type({
  'botVersion?': type(VersionSchema).and(
    type('unknown').describe('The version of the bot that processed the list.'),
  ),
  'utterances?': type(ListOfUtteranceSchema).and(
    type('unknown').describe(
      'One or more <a>UtteranceData</a> objects that contain information about the utterances that have been made to a bot. The maximum number of object is 100.',
    ),
  ),
}).describe(
  'Provides a list of utterances that have been made to a specific version of your bot. The list contains a maximum of 100 utterances.',
)

export type UtteranceList = typeof UtteranceListSchema.infer

export const ListsOfUtterancesSchema = type(UtteranceListSchema).array()

export type ListsOfUtterances = typeof ListsOfUtterancesSchema.infer

export const GetUtterancesViewResponseSchema = type({
  'botName?': type(BotNameSchema).and(
    type('unknown').describe('The name of the bot for which utterance information was returned.'),
  ),
  'utterances?': type(ListsOfUtterancesSchema).and(
    type('unknown').describe(
      'An array of <a>UtteranceList</a> objects, each containing a list of <a>UtteranceData</a> objects describing the utterances that were processed by your bot. The response contains a maximum of 100 <code>UtteranceData</code> objects for each version. Amazon Lex returns the most frequent utterances received by the bot in the last 15 days.',
    ),
  ),
})

export type GetUtterancesViewResponse = typeof GetUtterancesViewResponseSchema.infer

export const TagKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKey = typeof TagKeySchema.infer

export const TagValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TagValue = typeof TagValueSchema.infer

export const TagSchema = type({
  key: type(TagKeySchema).and(
    type('unknown').describe(
      'The key for the tag. Keys are not case-sensitive and must be unique.',
    ),
  ),
  value: type(TagValueSchema).and(
    type('unknown').describe(
      "The value associated with a key. The value may be an empty string but it can't be null.",
    ),
  ),
}).describe(
  'A list of key/value pairs that identify a bot, bot alias, or bot channel. Tag keys and values can consist of Unicode letters, digits, white space, and any of the following symbols: _ . : / = + - @. ',
)

export type Tag = typeof TagSchema.infer

export const TagListSchema = type(type(TagSchema).array()).and(type('0 <= unknown[] <= 200'))

export type TagList = typeof TagListSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'tags?': type(TagListSchema).and(
    type('unknown').describe('The tags associated with a resource.'),
  ),
})

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const PutBotResponseSchema = type({
  'name?': type(BotNameSchema).and(type('unknown').describe('The name of the bot.')),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('A description of the bot.'),
  ),
  'intents?': type(IntentListSchema).and(
    type('unknown').describe(
      'An array of <code>Intent</code> objects. For more information, see <a>PutBot</a>.',
    ),
  ),
  'enableModelImprovements?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether the bot uses accuracy improvements. <code>true</code> indicates that the bot is using the improvements, otherwise, <code>false</code>.',
    ),
  ),
  'nluIntentConfidenceThreshold?': type(ConfidenceThresholdSchema).and(
    type('unknown').describe(
      'The score that determines where Amazon Lex inserts the <code>AMAZON.FallbackIntent</code>, <code>AMAZON.KendraSearchIntent</code>, or both when returning alternative intents in a <a href="https://docs.aws.amazon.com/lex/latest/dg/API_runtime_PostContent.html">PostContent</a> or <a href="https://docs.aws.amazon.com/lex/latest/dg/API_runtime_PostText.html">PostText</a> response. <code>AMAZON.FallbackIntent</code> is inserted if the confidence score for all intents is below this value. <code>AMAZON.KendraSearchIntent</code> is only inserted if it is configured for the bot.',
    ),
  ),
  'clarificationPrompt?': type(PromptSchema).and(
    type('unknown').describe(
      " The prompts that Amazon Lex uses when it doesn't understand the user's intent. For more information, see <a>PutBot</a>. ",
    ),
  ),
  'abortStatement?': type(StatementSchema).and(
    type('unknown').describe(
      'The message that Amazon Lex uses to cancel a conversation. For more information, see <a>PutBot</a>.',
    ),
  ),
  'status?': type(StatusSchema).and(
    type('unknown').describe(
      "<p> When you send a request to create a bot with <code>processBehavior</code> set to <code>BUILD</code>, Amazon Lex sets the <code>status</code> response element to <code>BUILDING</code>.</p> <p>In the <code>READY_BASIC_TESTING</code> state you can test the bot with user inputs that exactly match the utterances configured for the bot's intents and values in the slot types.</p> <p>If Amazon Lex can't build the bot, Amazon Lex sets <code>status</code> to <code>FAILED</code>. Amazon Lex returns the reason for the failure in the <code>failureReason</code> response element. </p> <p>When you set <code>processBehavior</code> to <code>SAVE</code>, Amazon Lex sets the status code to <code>NOT BUILT</code>.</p> <p>When the bot is in the <code>READY</code> state you can test and publish the bot.</p>",
    ),
  ),
  'failureReason?': type(StringSchema).and(
    type('unknown').describe(
      'If <code>status</code> is <code>FAILED</code>, Amazon Lex provides the reason that it failed to build the bot.',
    ),
  ),
  'lastUpdatedDate?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date that the bot was updated. When you create a resource, the creation date and last updated date are the same.',
    ),
  ),
  'createdDate?': type(TimestampSchema).and(
    type('unknown').describe('The date that the bot was created.'),
  ),
  'idleSessionTTLInSeconds?': type(SessionTTLSchema).and(
    type('unknown').describe(
      'The maximum length of time that Amazon Lex retains the data gathered in a conversation. For more information, see <a>PutBot</a>.',
    ),
  ),
  'voiceId?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Polly voice ID that Amazon Lex uses for voice interaction with the user. For more information, see <a>PutBot</a>.',
    ),
  ),
  'checksum?': type(StringSchema).and(
    type('unknown').describe('Checksum of the bot that you created.'),
  ),
  'version?': type(VersionSchema).and(
    type('unknown').describe(
      'The version of the bot. For a new bot, the version is always <code>$LATEST</code>.',
    ),
  ),
  'locale?': type(LocaleSchema).and(type('unknown').describe(' The target locale for the bot. ')),
  'childDirected?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>For each Amazon Lex bot created with the Amazon Lex Model Building Service, you must specify whether your use of Amazon Lex is related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to the Children\'s Online Privacy Protection Act (COPPA) by specifying <code>true</code> or <code>false</code> in the <code>childDirected</code> field. By specifying <code>true</code> in the <code>childDirected</code> field, you confirm that your use of Amazon Lex <b>is</b> related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA. By specifying <code>false</code> in the <code>childDirected</code> field, you confirm that your use of Amazon Lex <b>is not</b> related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA. You may not specify a default value for the <code>childDirected</code> field that does not accurately reflect whether your use of Amazon Lex is related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA.</p> <p>If your use of Amazon Lex relates to a website, program, or other application that is directed in whole or in part, to children under age 13, you must obtain any required verifiable parental consent under COPPA. For information regarding the use of Amazon Lex in connection with websites, programs, or other applications that are directed or targeted, in whole or in part, to children under age 13, see the <a href="https://aws.amazon.com/lex/faqs#data-security">Amazon Lex FAQ.</a> </p>',
    ),
  ),
  'createVersion?': type(BooleanSchema).and(
    type('unknown').describe(
      ' <code>True</code> if a new version of the bot was created. If the <code>createVersion</code> field was not specified in the request, the <code>createVersion</code> field is set to false in the response.',
    ),
  ),
  'detectSentiment?': type(BooleanSchema).and(
    type('unknown').describe(
      ' <code>true</code> if the bot is configured to send user utterances to Amazon Comprehend for sentiment analysis. If the <code>detectSentiment</code> field was not specified in the request, the <code>detectSentiment</code> field is <code>false</code> in the response.',
    ),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe('A list of tags associated with the bot.'),
  ),
})

export type PutBotResponse = typeof PutBotResponseSchema.infer

export const PutBotAliasResponseSchema = type({
  'name?': type(AliasNameSchema).and(type('unknown').describe('The name of the alias.')),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('A description of the alias.'),
  ),
  'botVersion?': type(VersionSchema).and(
    type('unknown').describe('The version of the bot that the alias points to.'),
  ),
  'botName?': type(BotNameSchema).and(
    type('unknown').describe('The name of the bot that the alias points to.'),
  ),
  'lastUpdatedDate?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date that the bot alias was updated. When you create a resource, the creation date and the last updated date are the same.',
    ),
  ),
  'createdDate?': type(TimestampSchema).and(
    type('unknown').describe('The date that the bot alias was created.'),
  ),
  'checksum?': type(StringSchema).and(
    type('unknown').describe('The checksum for the current version of the alias.'),
  ),
  'conversationLogs?': type(ConversationLogsResponseSchema).and(
    type('unknown').describe(
      'The settings that determine how Amazon Lex uses conversation logs for the alias.',
    ),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe('A list of tags associated with a bot.'),
  ),
})

export type PutBotAliasResponse = typeof PutBotAliasResponseSchema.infer

export const LogSettingsRequestSchema = type({
  logType: type(LogTypeSchema).and(
    type('unknown').describe(
      'The type of logging to enable. Text logs are delivered to a CloudWatch Logs log group. Audio logs are delivered to an S3 bucket.',
    ),
  ),
  destination: type(DestinationSchema).and(
    type('unknown').describe(
      'Where the logs will be delivered. Text logs are delivered to a CloudWatch Logs log group. Audio logs are delivered to an S3 bucket.',
    ),
  ),
  'kmsKeyArn?': type(KmsKeyArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the AWS KMS customer managed key for encrypting audio logs delivered to an S3 bucket. The key does not apply to CloudWatch Logs and is optional for S3 buckets.',
    ),
  ),
  resourceArn: type(ResourceArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the CloudWatch Logs log group or S3 bucket where the logs should be delivered.',
    ),
  ),
}).describe('Settings used to configure delivery mode and destination for conversation logs.')

export type LogSettingsRequest = typeof LogSettingsRequestSchema.infer

export const LogSettingsRequestListSchema = type(LogSettingsRequestSchema).array()

export type LogSettingsRequestList = typeof LogSettingsRequestListSchema.infer

export const PutIntentResponseSchema = type({
  'name?': type(IntentNameSchema).and(type('unknown').describe('The name of the intent.')),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('A description of the intent.'),
  ),
  'slots?': type(SlotListSchema).and(
    type('unknown').describe('An array of intent slots that are configured for the intent.'),
  ),
  'sampleUtterances?': type(IntentUtteranceListSchema).and(
    type('unknown').describe(' An array of sample utterances that are configured for the intent. '),
  ),
  'confirmationPrompt?': type(PromptSchema).and(
    type('unknown').describe(
      'If defined in the intent, Amazon Lex prompts the user to confirm the intent before fulfilling it.',
    ),
  ),
  'rejectionStatement?': type(StatementSchema).and(
    type('unknown').describe(
      'If the user answers "no" to the question defined in <code>confirmationPrompt</code> Amazon Lex responds with this statement to acknowledge that the intent was canceled. ',
    ),
  ),
  'followUpPrompt?': type(FollowUpPromptSchema).and(
    type('unknown').describe(
      'If defined in the intent, Amazon Lex uses this prompt to solicit additional user activity after the intent is fulfilled.',
    ),
  ),
  'conclusionStatement?': type(StatementSchema).and(
    type('unknown').describe(
      'After the Lambda function specified in the<code>fulfillmentActivity</code>intent fulfills the intent, Amazon Lex conveys this statement to the user.',
    ),
  ),
  'dialogCodeHook?': type(CodeHookSchema).and(
    type('unknown').describe(
      'If defined in the intent, Amazon Lex invokes this Lambda function for each user input.',
    ),
  ),
  'fulfillmentActivity?': type(FulfillmentActivitySchema).and(
    type('unknown').describe(
      'If defined in the intent, Amazon Lex invokes this Lambda function to fulfill the intent after the user provides all of the information required by the intent.',
    ),
  ),
  'parentIntentSignature?': type(BuiltinIntentSignatureSchema).and(
    type('unknown').describe(
      'A unique identifier for the built-in intent that this intent is based on.',
    ),
  ),
  'lastUpdatedDate?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date that the intent was updated. When you create a resource, the creation date and last update dates are the same.',
    ),
  ),
  'createdDate?': type(TimestampSchema).and(
    type('unknown').describe('The date that the intent was created.'),
  ),
  'version?': type(VersionSchema).and(
    type('unknown').describe(
      'The version of the intent. For a new intent, the version is always <code>$LATEST</code>.',
    ),
  ),
  'checksum?': type(StringSchema).and(
    type('unknown').describe(
      'Checksum of the <code>$LATEST</code>version of the intent created or updated.',
    ),
  ),
  'createVersion?': type(BooleanSchema).and(
    type('unknown').describe(
      ' <code>True</code> if a new version of the intent was created. If the <code>createVersion</code> field was not specified in the request, the <code>createVersion</code> field is set to false in the response.',
    ),
  ),
  'kendraConfiguration?': type(KendraConfigurationSchema).and(
    type('unknown').describe(
      'Configuration information, if any, required to connect to an Amazon Kendra index and use the <code>AMAZON.KendraSearchIntent</code> intent.',
    ),
  ),
  'inputContexts?': type(InputContextListSchema).and(
    type('unknown').describe(
      'An array of <code>InputContext</code> objects that lists the contexts that must be active for Amazon Lex to choose the intent in a conversation with the user.',
    ),
  ),
  'outputContexts?': type(OutputContextListSchema).and(
    type('unknown').describe(
      'An array of <code>OutputContext</code> objects that lists the contexts that the intent activates when the intent is fulfilled.',
    ),
  ),
})

export type PutIntentResponse = typeof PutIntentResponseSchema.infer

export const PutSlotTypeResponseSchema = type({
  'name?': type(SlotTypeNameSchema).and(type('unknown').describe('The name of the slot type.')),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('A description of the slot type.'),
  ),
  'enumerationValues?': type(EnumerationValuesSchema).and(
    type('unknown').describe(
      'A list of <code>EnumerationValue</code> objects that defines the values that the slot type can take.',
    ),
  ),
  'lastUpdatedDate?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date that the slot type was updated. When you create a slot type, the creation date and last update date are the same.',
    ),
  ),
  'createdDate?': type(TimestampSchema).and(
    type('unknown').describe('The date that the slot type was created.'),
  ),
  'version?': type(VersionSchema).and(
    type('unknown').describe(
      'The version of the slot type. For a new slot type, the version is always <code>$LATEST</code>. ',
    ),
  ),
  'checksum?': type(StringSchema).and(
    type('unknown').describe('Checksum of the <code>$LATEST</code> version of the slot type.'),
  ),
  'valueSelectionStrategy?': type(SlotValueSelectionStrategySchema).and(
    type('unknown').describe(
      'The slot resolution strategy that Amazon Lex uses to determine the value of the slot. For more information, see <a>PutSlotType</a>.',
    ),
  ),
  'createVersion?': type(BooleanSchema).and(
    type('unknown').describe(
      ' <code>True</code> if a new version of the slot type was created. If the <code>createVersion</code> field was not specified in the request, the <code>createVersion</code> field is set to false in the response.',
    ),
  ),
  'parentSlotTypeSignature?': type(CustomOrBuiltinSlotTypeNameSchema).and(
    type('unknown').describe('The built-in slot type used as the parent of the slot type.'),
  ),
  'slotTypeConfigurations?': type(SlotTypeConfigurationsSchema).and(
    type('unknown').describe(
      'Configuration information that extends the parent built-in slot type.',
    ),
  ),
})

export type PutSlotTypeResponse = typeof PutSlotTypeResponseSchema.infer

export const StartImportResponseSchema = type({
  'name?': type(NameSchema).and(type('unknown').describe('The name given to the import job.')),
  'resourceType?': type(ResourceTypeSchema).and(
    type('unknown').describe('The type of resource to import.'),
  ),
  'mergeStrategy?': type(MergeStrategySchema).and(
    type('unknown').describe('The action to take when there is a merge conflict.'),
  ),
  'importId?': type(StringSchema).and(
    type('unknown').describe('The identifier for the specific import job.'),
  ),
  'importStatus?': type(ImportStatusSchema).and(
    type('unknown').describe(
      'The status of the import job. If the status is <code>FAILED</code>, you can get the reason for the failure using the <code>GetImport</code> operation.',
    ),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe('A list of tags added to the imported bot.'),
  ),
  'createdDate?': type(TimestampSchema).and(
    type('unknown').describe(
      'A timestamp for the date and time that the import job was requested.',
    ),
  ),
})

export type StartImportResponse = typeof StartImportResponseSchema.infer

export const StartMigrationResponseSchema = type({
  'v1BotName?': type(BotNameSchema).and(
    type('unknown').describe(
      'The name of the Amazon Lex V1 bot that you are migrating to Amazon Lex V2.',
    ),
  ),
  'v1BotVersion?': type(VersionSchema).and(
    type('unknown').describe('The version of the bot to migrate to Amazon Lex V2. '),
  ),
  'v1BotLocale?': type(LocaleSchema).and(
    type('unknown').describe('The locale used for the Amazon Lex V1 bot. '),
  ),
  'v2BotId?': type(V2BotIdSchema).and(
    type('unknown').describe('The unique identifier for the Amazon Lex V2 bot. '),
  ),
  'v2BotRole?': type(IamRoleArnSchema).and(
    type('unknown').describe('The IAM role that Amazon Lex uses to run the Amazon Lex V2 bot.'),
  ),
  'migrationId?': type(MigrationIdSchema).and(
    type('unknown').describe('The unique identifier that Amazon Lex assigned to the migration.'),
  ),
  'migrationStrategy?': type(MigrationStrategySchema).and(
    type('unknown').describe('The strategy used to conduct the migration.'),
  ),
  'migrationTimestamp?': type(TimestampSchema).and(
    type('unknown').describe('The date and time that the migration started.'),
  ),
})

export type StartMigrationResponse = typeof StartMigrationResponseSchema.infer

export const AccessDeniedExceptionSchema = type('unknown')

export type AccessDeniedException = typeof AccessDeniedExceptionSchema.infer

export const TagResourceResponseSchema = type({})

export type TagResourceResponse = typeof TagResourceResponseSchema.infer

export const UntagResourceResponseSchema = type({})

export type UntagResourceResponse = typeof UntagResourceResponseSchema.infer

export const AliasNameOrListAllSchema = type('string')
  .and(/^(-|^([A-Za-z]_?)+$)$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type AliasNameOrListAll = typeof AliasNameOrListAllSchema.infer

export const AmazonResourceNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1011 || ctx.mustBe('at most 1011 characters'))

export type AmazonResourceName = typeof AmazonResourceNameSchema.infer

export const BlobSchema = type('string')

export type Blob = typeof BlobSchema.infer

export const BotVersionsSchema = type(type(VersionSchema).array()).and(type('1 <= unknown[] <= 5'))

export type BotVersions = typeof BotVersionsSchema.infer

export const ConversationLogsRequestSchema = type({
  logSettings: type(LogSettingsRequestListSchema).and(
    type('unknown').describe(
      'The settings for your conversation logs. You can log the conversation text, conversation audio, or both.',
    ),
  ),
  iamRoleArn: type(IamRoleArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of an IAM role with permission to write to your CloudWatch Logs for text logs and your S3 bucket for audio logs. If audio encryption is enabled, this role also provides access permission for the AWS KMS key used for encrypting audio logs. For more information, see <a href="https://docs.aws.amazon.com/lex/latest/dg/conversation-logs-role-and-policy.html">Creating an IAM Role and Policy for Conversation Logs</a>.',
    ),
  ),
}).describe('Provides the settings needed for conversation logs.')

export type ConversationLogsRequest = typeof ConversationLogsRequestSchema.infer

export const CreateBotVersionRequestSchema = type({
  'checksum?': type(StringSchema).and(
    type('unknown').describe(
      "Identifies a specific revision of the <code>$LATEST</code> version of the bot. If you specify a checksum and the <code>$LATEST</code> version of the bot has a different checksum, a <code>PreconditionFailedException</code> exception is returned and Amazon Lex doesn't publish a new version. If you don't specify a checksum, Amazon Lex publishes the <code>$LATEST</code> version.",
    ),
  ),
})

export type CreateBotVersionRequest = typeof CreateBotVersionRequestSchema.infer

export const CreateIntentVersionRequestSchema = type({
  'checksum?': type(StringSchema).and(
    type('unknown').describe(
      "Checksum of the <code>$LATEST</code> version of the intent that should be used to create the new version. If you specify a checksum and the <code>$LATEST</code> version of the intent has a different checksum, Amazon Lex returns a <code>PreconditionFailedException</code> exception and doesn't publish a new version. If you don't specify a checksum, Amazon Lex publishes the <code>$LATEST</code> version.",
    ),
  ),
})

export type CreateIntentVersionRequest = typeof CreateIntentVersionRequestSchema.infer

export const CreateSlotTypeVersionRequestSchema = type({
  'checksum?': type(StringSchema).and(
    type('unknown').describe(
      "Checksum for the <code>$LATEST</code> version of the slot type that you want to publish. If you specify a checksum and the <code>$LATEST</code> version of the slot type has a different checksum, Amazon Lex returns a <code>PreconditionFailedException</code> exception and doesn't publish the new version. If you don't specify a checksum, Amazon Lex publishes the <code>$LATEST</code> version.",
    ),
  ),
})

export type CreateSlotTypeVersionRequest = typeof CreateSlotTypeVersionRequestSchema.infer

export const DeleteBotAliasRequestSchema = type({})

export type DeleteBotAliasRequest = typeof DeleteBotAliasRequestSchema.infer

export const DeleteBotChannelAssociationRequestSchema = type({})

export type DeleteBotChannelAssociationRequest =
  typeof DeleteBotChannelAssociationRequestSchema.infer

export const DeleteBotRequestSchema = type({})

export type DeleteBotRequest = typeof DeleteBotRequestSchema.infer

export const DeleteBotVersionRequestSchema = type({})

export type DeleteBotVersionRequest = typeof DeleteBotVersionRequestSchema.infer

export const DeleteIntentRequestSchema = type({})

export type DeleteIntentRequest = typeof DeleteIntentRequestSchema.infer

export const DeleteIntentVersionRequestSchema = type({})

export type DeleteIntentVersionRequest = typeof DeleteIntentVersionRequestSchema.infer

export const DeleteSlotTypeRequestSchema = type({})

export type DeleteSlotTypeRequest = typeof DeleteSlotTypeRequestSchema.infer

export const DeleteSlotTypeVersionRequestSchema = type({})

export type DeleteSlotTypeVersionRequest = typeof DeleteSlotTypeVersionRequestSchema.infer

export const UserIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type UserId = typeof UserIdSchema.infer

export const DeleteUtterancesRequestSchema = type({})

export type DeleteUtterancesRequest = typeof DeleteUtterancesRequestSchema.infer

export const GetBotAliasRequestSchema = type({})

export type GetBotAliasRequest = typeof GetBotAliasRequestSchema.infer

export const MaxResultsSchema = type('number.integer >= 1 & number.integer <= 50')

export type MaxResults = typeof MaxResultsSchema.infer

export const GetBotAliasesRequestSchema = type({})

export type GetBotAliasesRequest = typeof GetBotAliasesRequestSchema.infer

export const GetBotChannelAssociationRequestSchema = type({})

export type GetBotChannelAssociationRequest = typeof GetBotChannelAssociationRequestSchema.infer

export const GetBotChannelAssociationsRequestSchema = type({})

export type GetBotChannelAssociationsRequest = typeof GetBotChannelAssociationsRequestSchema.infer

export const GetBotRequestSchema = type({})

export type GetBotRequest = typeof GetBotRequestSchema.infer

export const GetBotVersionsRequestSchema = type({})

export type GetBotVersionsRequest = typeof GetBotVersionsRequestSchema.infer

export const GetBotsRequestSchema = type({})

export type GetBotsRequest = typeof GetBotsRequestSchema.infer

export const GetBuiltinIntentRequestSchema = type({})

export type GetBuiltinIntentRequest = typeof GetBuiltinIntentRequestSchema.infer

export const GetBuiltinIntentsRequestSchema = type({})

export type GetBuiltinIntentsRequest = typeof GetBuiltinIntentsRequestSchema.infer

export const GetBuiltinSlotTypesRequestSchema = type({})

export type GetBuiltinSlotTypesRequest = typeof GetBuiltinSlotTypesRequestSchema.infer

export const GetExportRequestSchema = type({})

export type GetExportRequest = typeof GetExportRequestSchema.infer

export const GetImportRequestSchema = type({})

export type GetImportRequest = typeof GetImportRequestSchema.infer

export const GetIntentRequestSchema = type({})

export type GetIntentRequest = typeof GetIntentRequestSchema.infer

export const GetIntentVersionsRequestSchema = type({})

export type GetIntentVersionsRequest = typeof GetIntentVersionsRequestSchema.infer

export const GetIntentsRequestSchema = type({})

export type GetIntentsRequest = typeof GetIntentsRequestSchema.infer

export const GetMigrationRequestSchema = type({})

export type GetMigrationRequest = typeof GetMigrationRequestSchema.infer

export const MigrationSortAttributeSchema = type("'V1_BOT_NAME' | 'MIGRATION_DATE_TIME'")

export type MigrationSortAttribute = typeof MigrationSortAttributeSchema.infer

export const SortOrderSchema = type("'ASCENDING' | 'DESCENDING'")

export type SortOrder = typeof SortOrderSchema.infer

export const GetMigrationsRequestSchema = type({})

export type GetMigrationsRequest = typeof GetMigrationsRequestSchema.infer

export const GetSlotTypeRequestSchema = type({})

export type GetSlotTypeRequest = typeof GetSlotTypeRequestSchema.infer

export const GetSlotTypeVersionsRequestSchema = type({})

export type GetSlotTypeVersionsRequest = typeof GetSlotTypeVersionsRequestSchema.infer

export const GetSlotTypesRequestSchema = type({})

export type GetSlotTypesRequest = typeof GetSlotTypesRequestSchema.infer

export const StatusTypeSchema = type("'Detected' | 'Missed'")

export type StatusType = typeof StatusTypeSchema.infer

export const GetUtterancesViewRequestSchema = type({})

export type GetUtterancesViewRequest = typeof GetUtterancesViewRequestSchema.infer

export const ListTagsForResourceRequestSchema = type({})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const ProcessBehaviorSchema = type("'SAVE' | 'BUILD'")

export type ProcessBehavior = typeof ProcessBehaviorSchema.infer

export const PutBotAliasRequestSchema = type({
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('A description of the alias.'),
  ),
  botVersion: type(VersionSchema).and(type('unknown').describe('The version of the bot.')),
  'checksum?': type(StringSchema).and(
    type('unknown').describe(
      "<p>Identifies a specific revision of the <code>$LATEST</code> version.</p> <p>When you create a new bot alias, leave the <code>checksum</code> field blank. If you specify a checksum you get a <code>BadRequestException</code> exception.</p> <p>When you want to update a bot alias, set the <code>checksum</code> field to the checksum of the most recent revision of the <code>$LATEST</code> version. If you don't specify the <code> checksum</code> field, or if the checksum does not match the <code>$LATEST</code> version, you get a <code>PreconditionFailedException</code> exception.</p>",
    ),
  ),
  'conversationLogs?': type(ConversationLogsRequestSchema).and(
    type('unknown').describe('Settings for conversation logs for the alias.'),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe(
      "A list of tags to add to the bot alias. You can only add tags when you create an alias, you can't use the <code>PutBotAlias</code> operation to update the tags on a bot alias. To update tags, use the <code>TagResource</code> operation.",
    ),
  ),
})

export type PutBotAliasRequest = typeof PutBotAliasRequestSchema.infer

export const PutBotRequestSchema = type({
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('A description of the bot.'),
  ),
  'intents?': type(IntentListSchema).and(
    type('unknown').describe(
      'An array of <code>Intent</code> objects. Each intent represents a command that a user can express. For example, a pizza ordering bot might support an OrderPizza intent. For more information, see <a>how-it-works</a>.',
    ),
  ),
  'enableModelImprovements?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>Set to <code>true</code> to enable access to natural language understanding improvements. </p> <p>When you set the <code>enableModelImprovements</code> parameter to <code>true</code> you can use the <code>nluIntentConfidenceThreshold</code> parameter to configure confidence scores. For more information, see <a href="https://docs.aws.amazon.com/lex/latest/dg/confidence-scores.html">Confidence Scores</a>.</p> <p>You can only set the <code>enableModelImprovements</code> parameter in certain Regions. If you set the parameter to <code>true</code>, your bot has access to accuracy improvements.</p> <p>The Regions where you can set the <code>enableModelImprovements</code> parameter to <code>true</code> are:</p> <ul> <li> <p>US East (N. Virginia) (us-east-1)</p> </li> <li> <p>US West (Oregon) (us-west-2)</p> </li> <li> <p>Asia Pacific (Sydney) (ap-southeast-2)</p> </li> <li> <p>EU (Ireland) (eu-west-1)</p> </li> </ul> <p>In other Regions, the <code>enableModelImprovements</code> parameter is set to <code>true</code> by default. In these Regions setting the parameter to <code>false</code> throws a <code>ValidationException</code> exception.</p>',
    ),
  ),
  'nluIntentConfidenceThreshold?': type(ConfidenceThresholdSchema).and(
    type('unknown').describe(
      '<p>Determines the threshold where Amazon Lex will insert the <code>AMAZON.FallbackIntent</code>, <code>AMAZON.KendraSearchIntent</code>, or both when returning alternative intents in a <a href="https://docs.aws.amazon.com/lex/latest/dg/API_runtime_PostContent.html">PostContent</a> or <a href="https://docs.aws.amazon.com/lex/latest/dg/API_runtime_PostText.html">PostText</a> response. <code>AMAZON.FallbackIntent</code> and <code>AMAZON.KendraSearchIntent</code> are only inserted if they are configured for the bot.</p> <p>You must set the <code>enableModelImprovements</code> parameter to <code>true</code> to use confidence scores in the following regions.</p> <ul> <li> <p>US East (N. Virginia) (us-east-1)</p> </li> <li> <p>US West (Oregon) (us-west-2)</p> </li> <li> <p>Asia Pacific (Sydney) (ap-southeast-2)</p> </li> <li> <p>EU (Ireland) (eu-west-1)</p> </li> </ul> <p>In other Regions, the <code>enableModelImprovements</code> parameter is set to <code>true</code> by default.</p> <p>For example, suppose a bot is configured with the confidence threshold of 0.80 and the <code>AMAZON.FallbackIntent</code>. Amazon Lex returns three alternative intents with the following confidence scores: IntentA (0.70), IntentB (0.60), IntentC (0.50). The response from the <code>PostText</code> operation would be:</p> <ul> <li> <p>AMAZON.FallbackIntent</p> </li> <li> <p>IntentA</p> </li> <li> <p>IntentB</p> </li> <li> <p>IntentC</p> </li> </ul>',
    ),
  ),
  'clarificationPrompt?': type(PromptSchema).and(
    type('unknown').describe(
      '<p>When Amazon Lex doesn\'t understand the user\'s intent, it uses this message to get clarification. To specify how many times Amazon Lex should repeat the clarification prompt, use the <code>maxAttempts</code> field. If Amazon Lex still doesn\'t understand, it sends the message in the <code>abortStatement</code> field. </p> <p>When you create a clarification prompt, make sure that it suggests the correct response from the user. for example, for a bot that orders pizza and drinks, you might create this clarification prompt: "What would you like to do? You can say \'Order a pizza\' or \'Order a drink.\'"</p> <p>If you have defined a fallback intent, it will be invoked if the clarification prompt is repeated the number of times defined in the <code>maxAttempts</code> field. For more information, see <a href="https://docs.aws.amazon.com/lex/latest/dg/built-in-intent-fallback.html"> AMAZON.FallbackIntent</a>.</p> <p>If you don\'t define a clarification prompt, at runtime Amazon Lex will return a 400 Bad Request exception in three cases: </p> <ul> <li> <p>Follow-up prompt - When the user responds to a follow-up prompt but does not provide an intent. For example, in response to a follow-up prompt that says "Would you like anything else today?" the user says "Yes." Amazon Lex will return a 400 Bad Request exception because it does not have a clarification prompt to send to the user to get an intent.</p> </li> <li> <p>Lambda function - When using a Lambda function, you return an <code>ElicitIntent</code> dialog type. Since Amazon Lex does not have a clarification prompt to get an intent from the user, it returns a 400 Bad Request exception.</p> </li> <li> <p>PutSession operation - When using the <code>PutSession</code> operation, you send an <code>ElicitIntent</code> dialog type. Since Amazon Lex does not have a clarification prompt to get an intent from the user, it returns a 400 Bad Request exception.</p> </li> </ul>',
    ),
  ),
  'abortStatement?': type(StatementSchema).and(
    type('unknown').describe(
      '<p>When Amazon Lex can\'t understand the user\'s input in context, it tries to elicit the information a few times. After that, Amazon Lex sends the message defined in <code>abortStatement</code> to the user, and then cancels the conversation. To set the number of retries, use the <code>valueElicitationPrompt</code> field for the slot type. </p> <p>For example, in a pizza ordering bot, Amazon Lex might ask a user "What type of crust would you like?" If the user\'s response is not one of the expected responses (for example, "thin crust, "deep dish," etc.), Amazon Lex tries to elicit a correct response a few more times. </p> <p>For example, in a pizza ordering application, <code>OrderPizza</code> might be one of the intents. This intent might require the <code>CrustType</code> slot. You specify the <code>valueElicitationPrompt</code> field when you create the <code>CrustType</code> slot.</p> <p>If you have defined a fallback intent the cancel statement will not be sent to the user, the fallback intent is used instead. For more information, see <a href="https://docs.aws.amazon.com/lex/latest/dg/built-in-intent-fallback.html"> AMAZON.FallbackIntent</a>.</p>',
    ),
  ),
  'idleSessionTTLInSeconds?': type(SessionTTLSchema).and(
    type('unknown').describe(
      "<p>The maximum time in seconds that Amazon Lex retains the data gathered in a conversation.</p> <p>A user interaction session remains active for the amount of time specified. If no conversation occurs during this time, the session expires and Amazon Lex deletes any data provided before the timeout.</p> <p>For example, suppose that a user chooses the OrderPizza intent, but gets sidetracked halfway through placing an order. If the user doesn't complete the order within the specified time, Amazon Lex discards the slot information that it gathered, and the user must start over.</p> <p>If you don't include the <code>idleSessionTTLInSeconds</code> element in a <code>PutBot</code> operation request, Amazon Lex uses the default value. This is also true if the request replaces an existing bot.</p> <p>The default is 300 seconds (5 minutes).</p>",
    ),
  ),
  'voiceId?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Polly voice ID that you want Amazon Lex to use for voice interactions with the user. The locale configured for the voice must match the locale of the bot. For more information, see <a href="https://docs.aws.amazon.com/polly/latest/dg/voicelist.html">Voices in Amazon Polly</a> in the <i>Amazon Polly Developer Guide</i>.',
    ),
  ),
  'checksum?': type(StringSchema).and(
    type('unknown').describe(
      "<p>Identifies a specific revision of the <code>$LATEST</code> version.</p> <p>When you create a new bot, leave the <code>checksum</code> field blank. If you specify a checksum you get a <code>BadRequestException</code> exception.</p> <p>When you want to update a bot, set the <code>checksum</code> field to the checksum of the most recent revision of the <code>$LATEST</code> version. If you don't specify the <code> checksum</code> field, or if the checksum does not match the <code>$LATEST</code> version, you get a <code>PreconditionFailedException</code> exception.</p>",
    ),
  ),
  'processBehavior?': type(ProcessBehaviorSchema).and(
    type('unknown').describe(
      "<p>If you set the <code>processBehavior</code> element to <code>BUILD</code>, Amazon Lex builds the bot so that it can be run. If you set the element to <code>SAVE</code> Amazon Lex saves the bot, but doesn't build it. </p> <p>If you don't specify this value, the default value is <code>BUILD</code>.</p>",
    ),
  ),
  locale: type(LocaleSchema).and(
    type('unknown').describe(
      '<p> Specifies the target locale for the bot. Any intent used in the bot must be compatible with the locale of the bot. </p> <p>The default is <code>en-US</code>.</p>',
    ),
  ),
  childDirected: type(BooleanSchema).and(
    type('unknown').describe(
      '<p>For each Amazon Lex bot created with the Amazon Lex Model Building Service, you must specify whether your use of Amazon Lex is related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to the Children\'s Online Privacy Protection Act (COPPA) by specifying <code>true</code> or <code>false</code> in the <code>childDirected</code> field. By specifying <code>true</code> in the <code>childDirected</code> field, you confirm that your use of Amazon Lex <b>is</b> related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA. By specifying <code>false</code> in the <code>childDirected</code> field, you confirm that your use of Amazon Lex <b>is not</b> related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA. You may not specify a default value for the <code>childDirected</code> field that does not accurately reflect whether your use of Amazon Lex is related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA.</p> <p>If your use of Amazon Lex relates to a website, program, or other application that is directed in whole or in part, to children under age 13, you must obtain any required verifiable parental consent under COPPA. For information regarding the use of Amazon Lex in connection with websites, programs, or other applications that are directed or targeted, in whole or in part, to children under age 13, see the <a href="https://aws.amazon.com/lex/faqs#data-security">Amazon Lex FAQ.</a> </p>',
    ),
  ),
  'detectSentiment?': type(BooleanSchema).and(
    type('unknown').describe(
      "When set to <code>true</code> user utterances are sent to Amazon Comprehend for sentiment analysis. If you don't specify <code>detectSentiment</code>, the default is <code>false</code>.",
    ),
  ),
  'createVersion?': type(BooleanSchema).and(
    type('unknown').describe(
      "When set to <code>true</code> a new numbered version of the bot is created. This is the same as calling the <code>CreateBotVersion</code> operation. If you don't specify <code>createVersion</code>, the default is <code>false</code>.",
    ),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe(
      "A list of tags to add to the bot. You can only add tags when you create a bot, you can't use the <code>PutBot</code> operation to update the tags on a bot. To update tags, use the <code>TagResource</code> operation.",
    ),
  ),
})

export type PutBotRequest = typeof PutBotRequestSchema.infer

export const PutIntentRequestSchema = type({
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('A description of the intent.'),
  ),
  'slots?': type(SlotListSchema).and(
    type('unknown').describe(
      'An array of intent slots. At runtime, Amazon Lex elicits required slot values from the user using prompts defined in the slots. For more information, see <a>how-it-works</a>. ',
    ),
  ),
  'sampleUtterances?': type(IntentUtteranceListSchema).and(
    type('unknown').describe(
      '<p>An array of utterances (strings) that a user might say to signal the intent. For example, "I want {PizzaSize} pizza", "Order {Quantity} {PizzaSize} pizzas". </p> <p>In each utterance, a slot name is enclosed in curly braces. </p>',
    ),
  ),
  'confirmationPrompt?': type(PromptSchema).and(
    type('unknown').describe(
      '<p>Prompts the user to confirm the intent. This question should have a yes or no answer.</p> <p>Amazon Lex uses this prompt to ensure that the user acknowledges that the intent is ready for fulfillment. For example, with the <code>OrderPizza</code> intent, you might want to confirm that the order is correct before placing it. For other intents, such as intents that simply respond to user questions, you might not need to ask the user for confirmation before providing the information. </p> <note> <p>You you must provide both the <code>rejectionStatement</code> and the <code>confirmationPrompt</code>, or neither.</p> </note>',
    ),
  ),
  'rejectionStatement?': type(StatementSchema).and(
    type('unknown').describe(
      '<p>When the user answers "no" to the question defined in <code>confirmationPrompt</code>, Amazon Lex responds with this statement to acknowledge that the intent was canceled. </p> <note> <p>You must provide both the <code>rejectionStatement</code> and the <code>confirmationPrompt</code>, or neither.</p> </note>',
    ),
  ),
  'followUpPrompt?': type(FollowUpPromptSchema).and(
    type('unknown').describe(
      '<p>Amazon Lex uses this prompt to solicit additional activity after fulfilling an intent. For example, after the <code>OrderPizza</code> intent is fulfilled, you might prompt the user to order a drink.</p> <p>The action that Amazon Lex takes depends on the user\'s response, as follows:</p> <ul> <li> <p>If the user says "Yes" it responds with the clarification prompt that is configured for the bot.</p> </li> <li> <p>if the user says "Yes" and continues with an utterance that triggers an intent it starts a conversation for the intent.</p> </li> <li> <p>If the user says "No" it responds with the rejection statement configured for the the follow-up prompt.</p> </li> <li> <p>If it doesn\'t recognize the utterance it repeats the follow-up prompt again.</p> </li> </ul> <p>The <code>followUpPrompt</code> field and the <code>conclusionStatement</code> field are mutually exclusive. You can specify only one. </p>',
    ),
  ),
  'conclusionStatement?': type(StatementSchema).and(
    type('unknown').describe(
      "<p> The statement that you want Amazon Lex to convey to the user after the intent is successfully fulfilled by the Lambda function. </p> <p>This element is relevant only if you provide a Lambda function in the <code>fulfillmentActivity</code>. If you return the intent to the client application, you can't specify this element.</p> <note> <p>The <code>followUpPrompt</code> and <code>conclusionStatement</code> are mutually exclusive. You can specify only one.</p> </note>",
    ),
  ),
  'dialogCodeHook?': type(CodeHookSchema).and(
    type('unknown').describe(
      "<p> Specifies a Lambda function to invoke for each user input. You can invoke this Lambda function to personalize user interaction. </p> <p>For example, suppose your bot determines that the user is John. Your Lambda function might retrieve John's information from a backend database and prepopulate some of the values. For example, if you find that John is gluten intolerant, you might set the corresponding intent slot, <code>GlutenIntolerant</code>, to true. You might find John's phone number and set the corresponding session attribute. </p>",
    ),
  ),
  'fulfillmentActivity?': type(FulfillmentActivitySchema).and(
    type('unknown').describe(
      '<p>Required. Describes how the intent is fulfilled. For example, after a user provides all of the information for a pizza order, <code>fulfillmentActivity</code> defines how the bot places an order with a local pizza store. </p> <p> You might configure Amazon Lex to return all of the intent information to the client application, or direct it to invoke a Lambda function that can process the intent (for example, place an order with a pizzeria). </p>',
    ),
  ),
  'parentIntentSignature?': type(BuiltinIntentSignatureSchema).and(
    type('unknown').describe(
      'A unique identifier for the built-in intent to base this intent on. To find the signature for an intent, see <a href="https://developer.amazon.com/public/solutions/alexa/alexa-skills-kit/docs/built-in-intent-ref/standard-intents">Standard Built-in Intents</a> in the <i>Alexa Skills Kit</i>.',
    ),
  ),
  'checksum?': type(StringSchema).and(
    type('unknown').describe(
      "<p>Identifies a specific revision of the <code>$LATEST</code> version.</p> <p>When you create a new intent, leave the <code>checksum</code> field blank. If you specify a checksum you get a <code>BadRequestException</code> exception.</p> <p>When you want to update a intent, set the <code>checksum</code> field to the checksum of the most recent revision of the <code>$LATEST</code> version. If you don't specify the <code> checksum</code> field, or if the checksum does not match the <code>$LATEST</code> version, you get a <code>PreconditionFailedException</code> exception.</p>",
    ),
  ),
  'createVersion?': type(BooleanSchema).and(
    type('unknown').describe(
      'When set to <code>true</code> a new numbered version of the intent is created. This is the same as calling the <code>CreateIntentVersion</code> operation. If you do not specify <code>createVersion</code>, the default is <code>false</code>.',
    ),
  ),
  'kendraConfiguration?': type(KendraConfigurationSchema).and(
    type('unknown').describe(
      'Configuration information required to use the <code>AMAZON.KendraSearchIntent</code> intent to connect to an Amazon Kendra index. For more information, see <a href="http://docs.aws.amazon.com/lex/latest/dg/built-in-intent-kendra-search.html"> AMAZON.KendraSearchIntent</a>.',
    ),
  ),
  'inputContexts?': type(InputContextListSchema).and(
    type('unknown').describe(
      'An array of <code>InputContext</code> objects that lists the contexts that must be active for Amazon Lex to choose the intent in a conversation with the user.',
    ),
  ),
  'outputContexts?': type(OutputContextListSchema).and(
    type('unknown').describe(
      'An array of <code>OutputContext</code> objects that lists the contexts that the intent activates when the intent is fulfilled.',
    ),
  ),
})

export type PutIntentRequest = typeof PutIntentRequestSchema.infer

export const PutSlotTypeRequestSchema = type({
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('A description of the slot type.'),
  ),
  'enumerationValues?': type(EnumerationValuesSchema).and(
    type('unknown').describe(
      "<p>A list of <code>EnumerationValue</code> objects that defines the values that the slot type can take. Each value can have a list of <code>synonyms</code>, which are additional values that help train the machine learning model about the values that it resolves for a slot. </p> <p>A regular expression slot type doesn't require enumeration values. All other slot types require a list of enumeration values.</p> <p>When Amazon Lex resolves a slot value, it generates a resolution list that contains up to five possible values for the slot. If you are using a Lambda function, this resolution list is passed to the function. If you are not using a Lambda function you can choose to return the value that the user entered or the first value in the resolution list as the slot value. The <code>valueSelectionStrategy</code> field indicates the option to use. </p>",
    ),
  ),
  'checksum?': type(StringSchema).and(
    type('unknown').describe(
      "<p>Identifies a specific revision of the <code>$LATEST</code> version.</p> <p>When you create a new slot type, leave the <code>checksum</code> field blank. If you specify a checksum you get a <code>BadRequestException</code> exception.</p> <p>When you want to update a slot type, set the <code>checksum</code> field to the checksum of the most recent revision of the <code>$LATEST</code> version. If you don't specify the <code> checksum</code> field, or if the checksum does not match the <code>$LATEST</code> version, you get a <code>PreconditionFailedException</code> exception.</p>",
    ),
  ),
  'valueSelectionStrategy?': type(SlotValueSelectionStrategySchema).and(
    type('unknown').describe(
      "<p>Determines the slot resolution strategy that Amazon Lex uses to return slot type values. The field can be set to one of the following values:</p> <ul> <li> <p> <code>ORIGINAL_VALUE</code> - Returns the value entered by the user, if the user value is similar to the slot value.</p> </li> <li> <p> <code>TOP_RESOLUTION</code> - If there is a resolution list for the slot, return the first value in the resolution list as the slot type value. If there is no resolution list, null is returned.</p> </li> </ul> <p>If you don't specify the <code>valueSelectionStrategy</code>, the default is <code>ORIGINAL_VALUE</code>.</p>",
    ),
  ),
  'createVersion?': type(BooleanSchema).and(
    type('unknown').describe(
      'When set to <code>true</code> a new numbered version of the slot type is created. This is the same as calling the <code>CreateSlotTypeVersion</code> operation. If you do not specify <code>createVersion</code>, the default is <code>false</code>.',
    ),
  ),
  'parentSlotTypeSignature?': type(CustomOrBuiltinSlotTypeNameSchema).and(
    type('unknown').describe(
      '<p>The built-in slot type used as the parent of the slot type. When you define a parent slot type, the new slot type has all of the same configuration as the parent.</p> <p>Only <code>AMAZON.AlphaNumeric</code> is supported.</p>',
    ),
  ),
  'slotTypeConfigurations?': type(SlotTypeConfigurationsSchema).and(
    type('unknown').describe(
      'Configuration information that extends the parent built-in slot type. The configuration is added to the settings for the parent slot type.',
    ),
  ),
})

export type PutSlotTypeRequest = typeof PutSlotTypeRequestSchema.infer

export const StartImportRequestSchema = type({
  payload: type(BlobSchema).and(
    type('unknown').describe(
      'A zip archive in binary format. The archive should contain one file, a JSON file containing the resource to import. The resource should match the type specified in the <code>resourceType</code> field.',
    ),
  ),
  resourceType: type(ResourceTypeSchema).and(
    type('unknown').describe(
      '<p>Specifies the type of resource to export. Each resource also exports any resources that it depends on. </p> <ul> <li> <p>A bot exports dependent intents.</p> </li> <li> <p>An intent exports dependent slot types.</p> </li> </ul>',
    ),
  ),
  mergeStrategy: type(MergeStrategySchema).and(
    type('unknown').describe(
      '<p>Specifies the action that the <code>StartImport</code> operation should take when there is an existing resource with the same name.</p> <ul> <li> <p>FAIL_ON_CONFLICT - The import operation is stopped on the first conflict between a resource in the import file and an existing resource. The name of the resource causing the conflict is in the <code>failureReason</code> field of the response to the <code>GetImport</code> operation.</p> <p>OVERWRITE_LATEST - The import operation proceeds even if there is a conflict with an existing resource. The $LASTEST version of the existing resource is overwritten with the data from the import file.</p> </li> </ul>',
    ),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe(
      "A list of tags to add to the imported bot. You can only add tags when you import a bot, you can't add tags to an intent or slot type.",
    ),
  ),
})

export type StartImportRequest = typeof StartImportRequestSchema.infer

export const V2BotNameSchema = type('string')
  .and(/^([0-9a-zA-Z][_-]?)+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type V2BotName = typeof V2BotNameSchema.infer

export const StartMigrationRequestSchema = type({
  v1BotName: type(BotNameSchema).and(
    type('unknown').describe(
      'The name of the Amazon Lex V1 bot that you are migrating to Amazon Lex V2.',
    ),
  ),
  v1BotVersion: type(VersionSchema).and(
    type('unknown').describe(
      'The version of the bot to migrate to Amazon Lex V2. You can migrate the <code>$LATEST</code> version as well as any numbered version.',
    ),
  ),
  v2BotName: type(V2BotNameSchema).and(
    type('unknown').describe(
      "<p>The name of the Amazon Lex V2 bot that you are migrating the Amazon Lex V1 bot to. </p> <ul> <li> <p>If the Amazon Lex V2 bot doesn't exist, you must use the <code>CREATE_NEW</code> migration strategy.</p> </li> <li> <p>If the Amazon Lex V2 bot exists, you must use the <code>UPDATE_EXISTING</code> migration strategy to change the contents of the Amazon Lex V2 bot.</p> </li> </ul>",
    ),
  ),
  v2BotRole: type(IamRoleArnSchema).and(
    type('unknown').describe('The IAM role that Amazon Lex uses to run the Amazon Lex V2 bot.'),
  ),
  migrationStrategy: type(MigrationStrategySchema).and(
    type('unknown').describe(
      "<p>The strategy used to conduct the migration.</p> <ul> <li> <p> <code>CREATE_NEW</code> - Creates a new Amazon Lex V2 bot and migrates the Amazon Lex V1 bot to the new bot.</p> </li> <li> <p> <code>UPDATE_EXISTING</code> - Overwrites the existing Amazon Lex V2 bot metadata and the locale being migrated. It doesn't change any other locales in the Amazon Lex V2 bot. If the locale doesn't exist, a new locale is created in the Amazon Lex V2 bot.</p> </li> </ul>",
    ),
  ),
})

export type StartMigrationRequest = typeof StartMigrationRequestSchema.infer

export const TagKeyListSchema = type(type(TagKeySchema).array()).and(type('0 <= unknown[] <= 200'))

export type TagKeyList = typeof TagKeyListSchema.infer

export const TagResourceRequestSchema = type({
  tags: type(TagListSchema).and(
    type('unknown').describe(
      'A list of tag keys to add to the resource. If a tag key already exists, the existing value is replaced with the new value.',
    ),
  ),
})

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const UntagResourceRequestSchema = type({})

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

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

export const postBotsNameVersionsHandler = defineHandler({
  param: {
    '~standard': type({
      name: type('string')
        .and(/^([A-Za-z]_?)+$/)
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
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
      'checksum?': type('string').describe(
        "Identifies a specific revision of the <code>$LATEST</code> version of the bot. If you specify a checksum and the <code>$LATEST</code> version of the bot has a different checksum, a <code>PreconditionFailedException</code> exception is returned and Amazon Lex doesn't publish a new version. If you don't specify a checksum, Amazon Lex publishes the <code>$LATEST</code> version.",
      ),
    })['~standard'],
  },
  response: { '~standard': CreateBotVersionResponseSchema['~standard'] },
})

export const deleteBotsNameHandler = defineHandler({
  param: {
    '~standard': type({
      name: type('string')
        .and(/^([A-Za-z]_?)+$/)
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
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
})

export const getBotsBotNameAliasesNameHandler = defineHandler({
  param: {
    '~standard': type({
      name: type('string')
        .and(/^([A-Za-z]_?)+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      botName: type('string')
        .and(/^([A-Za-z]_?)+$/)
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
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
  response: { '~standard': GetBotAliasResponseSchema['~standard'] },
})

export const putBotsBotNameAliasesNameHandler = defineHandler({
  param: {
    '~standard': type({
      name: type('string')
        .and(/^([A-Za-z]_?)+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      botName: type('string')
        .and(/^([A-Za-z]_?)+$/)
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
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
      'description?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
        .describe('A description of the alias.'),
      botVersion: type('string')
        .and(/\$LATEST|[0-9]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('The version of the bot.'),
      'checksum?': type('string').describe(
        "<p>Identifies a specific revision of the <code>$LATEST</code> version.</p> <p>When you create a new bot alias, leave the <code>checksum</code> field blank. If you specify a checksum you get a <code>BadRequestException</code> exception.</p> <p>When you want to update a bot alias, set the <code>checksum</code> field to the checksum of the most recent revision of the <code>$LATEST</code> version. If you don't specify the <code> checksum</code> field, or if the checksum does not match the <code>$LATEST</code> version, you get a <code>PreconditionFailedException</code> exception.</p>",
      ),
      'conversationLogs?': type({
        'logSettings?': type(LogSettingsRequestListSchema).and(
          type('unknown').describe(
            'The settings for your conversation logs. You can log the conversation text, conversation audio, or both.',
          ),
        ),
        'iamRoleArn?': type(IamRoleArnSchema).and(
          type('unknown').describe(
            'The Amazon Resource Name (ARN) of an IAM role with permission to write to your CloudWatch Logs for text logs and your S3 bucket for audio logs. If audio encryption is enabled, this role also provides access permission for the AWS KMS key used for encrypting audio logs. For more information, see <a href="https://docs.aws.amazon.com/lex/latest/dg/conversation-logs-role-and-policy.html">Creating an IAM Role and Policy for Conversation Logs</a>.',
          ),
        ),
      }).describe('Provides the settings needed for conversation logs.'),
      'tags?': type(type(TagSchema).array())
        .and(type('0 <= unknown[] <= 200'))
        .describe(
          "A list of tags to add to the bot alias. You can only add tags when you create an alias, you can't use the <code>PutBotAlias</code> operation to update the tags on a bot alias. To update tags, use the <code>TagResource</code> operation.",
        ),
    })['~standard'],
  },
  response: { '~standard': PutBotAliasResponseSchema['~standard'] },
})

export const deleteBotsBotNameAliasesNameHandler = defineHandler({
  param: {
    '~standard': type({
      name: type('string')
        .and(/^([A-Za-z]_?)+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      botName: type('string')
        .and(/^([A-Za-z]_?)+$/)
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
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
})

export const getBotsBotNameAliasesAliasNameChannelsNameHandler = defineHandler({
  param: {
    '~standard': type({
      name: type('string')
        .and(/^([A-Za-z]_?)+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      botName: type('string')
        .and(/^([A-Za-z]_?)+$/)
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      aliasName: type('string')
        .and(/^([A-Za-z]_?)+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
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
  response: { '~standard': GetBotChannelAssociationResponseSchema['~standard'] },
})

export const deleteBotsBotNameAliasesAliasNameChannelsNameHandler = defineHandler({
  param: {
    '~standard': type({
      name: type('string')
        .and(/^([A-Za-z]_?)+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      botName: type('string')
        .and(/^([A-Za-z]_?)+$/)
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      aliasName: type('string')
        .and(/^([A-Za-z]_?)+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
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
})

export const deleteBotsNameVersionsVersionHandler = defineHandler({
  param: {
    '~standard': type({
      name: type('string')
        .and(/^([A-Za-z]_?)+$/)
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      version: type('string')
        .and(/[0-9]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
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
})

export const deleteBotsBotNameUtterancesUserIdHandler = defineHandler({
  param: {
    '~standard': type({
      botName: type('string')
        .and(/^([A-Za-z]_?)+$/)
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      userId: type('string')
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
})

export const getBotsNameVersionsVersionoraliasHandler = defineHandler({
  param: {
    '~standard': type({
      name: type('string')
        .and(/^([A-Za-z]_?)+$/)
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      versionoralias: 'string',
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
  response: { '~standard': GetBotResponseSchema['~standard'] },
})

export const getBotsBotNameAliasesIndexHandler = defineHandler({
  param: {
    '~standard': type({
      botName: type('string')
        .and(/^([A-Za-z]_?)+$/)
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'nextToken?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50'),
      'nameContains?': type('string')
        .and(/^([A-Za-z]_?)+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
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
  response: { '~standard': GetBotAliasesResponseSchema['~standard'] },
})

export const getBotsBotNameAliasesAliasNameChannelsIndexHandler = defineHandler({
  param: {
    '~standard': type({
      botName: type('string')
        .and(/^([A-Za-z]_?)+$/)
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      aliasName: type('string')
        .and(/^(-|^([A-Za-z]_?)+$)$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'nextToken?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50'),
      'nameContains?': type('string')
        .and(/^([A-Za-z]_?)+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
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
  response: { '~standard': GetBotChannelAssociationsResponseSchema['~standard'] },
})

export const getBotsNameVersionsIndexHandler = defineHandler({
  param: {
    '~standard': type({
      name: type('string')
        .and(/^([A-Za-z]_?)+$/)
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'nextToken?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50'),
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
  response: { '~standard': GetBotVersionsResponseSchema['~standard'] },
})

export const getBotsIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'nextToken?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50'),
      'nameContains?': type('string')
        .and(/^([A-Za-z]_?)+$/)
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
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
  response: { '~standard': GetBotsResponseSchema['~standard'] },
})

export const getBotsBotnameUtterancesViewAggregationBotVersionsStatusTypeHandler = defineHandler({
  param: {
    '~standard': type({
      botname: type('string')
        .and(/^([A-Za-z]_?)+$/)
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      bot_versions: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(VersionSchema).array()).and(type('1 <= unknown[] <= 5')),
      ),
      status_type: "'Detected' | 'Missed'",
      view: "'aggregation'",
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
  response: { '~standard': GetUtterancesViewResponseSchema['~standard'] },
})

export const putBotsNameVersionsLATESTHandler = defineHandler({
  param: {
    '~standard': type({
      name: type('string')
        .and(/^([A-Za-z]_?)+$/)
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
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
      'description?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
        .describe('A description of the bot.'),
      'intents?': type(IntentSchema)
        .array()
        .describe(
          'An array of <code>Intent</code> objects. Each intent represents a command that a user can express. For example, a pizza ordering bot might support an OrderPizza intent. For more information, see <a>how-it-works</a>.',
        ),
      'enableModelImprovements?': type('boolean').describe(
        '<p>Set to <code>true</code> to enable access to natural language understanding improvements. </p> <p>When you set the <code>enableModelImprovements</code> parameter to <code>true</code> you can use the <code>nluIntentConfidenceThreshold</code> parameter to configure confidence scores. For more information, see <a href="https://docs.aws.amazon.com/lex/latest/dg/confidence-scores.html">Confidence Scores</a>.</p> <p>You can only set the <code>enableModelImprovements</code> parameter in certain Regions. If you set the parameter to <code>true</code>, your bot has access to accuracy improvements.</p> <p>The Regions where you can set the <code>enableModelImprovements</code> parameter to <code>true</code> are:</p> <ul> <li> <p>US East (N. Virginia) (us-east-1)</p> </li> <li> <p>US West (Oregon) (us-west-2)</p> </li> <li> <p>Asia Pacific (Sydney) (ap-southeast-2)</p> </li> <li> <p>EU (Ireland) (eu-west-1)</p> </li> </ul> <p>In other Regions, the <code>enableModelImprovements</code> parameter is set to <code>true</code> by default. In these Regions setting the parameter to <code>false</code> throws a <code>ValidationException</code> exception.</p>',
      ),
      'nluIntentConfidenceThreshold?': type('number >= 0 & number <= 1').describe(
        '<p>Determines the threshold where Amazon Lex will insert the <code>AMAZON.FallbackIntent</code>, <code>AMAZON.KendraSearchIntent</code>, or both when returning alternative intents in a <a href="https://docs.aws.amazon.com/lex/latest/dg/API_runtime_PostContent.html">PostContent</a> or <a href="https://docs.aws.amazon.com/lex/latest/dg/API_runtime_PostText.html">PostText</a> response. <code>AMAZON.FallbackIntent</code> and <code>AMAZON.KendraSearchIntent</code> are only inserted if they are configured for the bot.</p> <p>You must set the <code>enableModelImprovements</code> parameter to <code>true</code> to use confidence scores in the following regions.</p> <ul> <li> <p>US East (N. Virginia) (us-east-1)</p> </li> <li> <p>US West (Oregon) (us-west-2)</p> </li> <li> <p>Asia Pacific (Sydney) (ap-southeast-2)</p> </li> <li> <p>EU (Ireland) (eu-west-1)</p> </li> </ul> <p>In other Regions, the <code>enableModelImprovements</code> parameter is set to <code>true</code> by default.</p> <p>For example, suppose a bot is configured with the confidence threshold of 0.80 and the <code>AMAZON.FallbackIntent</code>. Amazon Lex returns three alternative intents with the following confidence scores: IntentA (0.70), IntentB (0.60), IntentC (0.50). The response from the <code>PostText</code> operation would be:</p> <ul> <li> <p>AMAZON.FallbackIntent</p> </li> <li> <p>IntentA</p> </li> <li> <p>IntentB</p> </li> <li> <p>IntentC</p> </li> </ul>',
      ),
      'clarificationPrompt?': type({
        'messages?': type(MessageListSchema).and(
          type('unknown').describe(
            'An array of objects, each of which provides a message string and its type. You can specify the message string in plain text or in Speech Synthesis Markup Language (SSML).',
          ),
        ),
        'maxAttempts?': type(PromptMaxAttemptsSchema).and(
          type('unknown').describe('The number of times to prompt the user for information.'),
        ),
        'responseCard?': type(ResponseCardSchema).and(
          type('unknown').describe(
            'A response card. Amazon Lex uses this prompt at runtime, in the <code>PostText</code> API response. It substitutes session attributes and slot values for placeholders in the response card. For more information, see <a>ex-resp-card</a>. ',
          ),
        ),
      }).describe(
        'Obtains information from the user. To define a prompt, provide one or more messages and specify the number of attempts to get information from the user. If you provide more than one message, Amazon Lex chooses one of the messages to use to prompt the user. For more information, see <a>how-it-works</a>.',
      ),
      'abortStatement?': type({
        'messages?': type(MessageListSchema).and(
          type('unknown').describe('A collection of message objects.'),
        ),
        'responseCard?': type(ResponseCardSchema).and(
          type('unknown').describe(
            ' At runtime, if the client is using the <a href="http://docs.aws.amazon.com/lex/latest/dg/API_runtime_PostText.html">PostText</a> API, Amazon Lex includes the response card in the response. It substitutes all of the session attributes and slot values for placeholders in the response card. ',
          ),
        ),
      }).describe(
        'A collection of messages that convey information to the user. At runtime, Amazon Lex selects the message to convey. ',
      ),
      'idleSessionTTLInSeconds?': type('number.integer >= 60 & number.integer <= 86400').describe(
        "<p>The maximum time in seconds that Amazon Lex retains the data gathered in a conversation.</p> <p>A user interaction session remains active for the amount of time specified. If no conversation occurs during this time, the session expires and Amazon Lex deletes any data provided before the timeout.</p> <p>For example, suppose that a user chooses the OrderPizza intent, but gets sidetracked halfway through placing an order. If the user doesn't complete the order within the specified time, Amazon Lex discards the slot information that it gathered, and the user must start over.</p> <p>If you don't include the <code>idleSessionTTLInSeconds</code> element in a <code>PutBot</code> operation request, Amazon Lex uses the default value. This is also true if the request replaces an existing bot.</p> <p>The default is 300 seconds (5 minutes).</p>",
      ),
      'voiceId?': type('string').describe(
        'The Amazon Polly voice ID that you want Amazon Lex to use for voice interactions with the user. The locale configured for the voice must match the locale of the bot. For more information, see <a href="https://docs.aws.amazon.com/polly/latest/dg/voicelist.html">Voices in Amazon Polly</a> in the <i>Amazon Polly Developer Guide</i>.',
      ),
      'checksum?': type('string').describe(
        "<p>Identifies a specific revision of the <code>$LATEST</code> version.</p> <p>When you create a new bot, leave the <code>checksum</code> field blank. If you specify a checksum you get a <code>BadRequestException</code> exception.</p> <p>When you want to update a bot, set the <code>checksum</code> field to the checksum of the most recent revision of the <code>$LATEST</code> version. If you don't specify the <code> checksum</code> field, or if the checksum does not match the <code>$LATEST</code> version, you get a <code>PreconditionFailedException</code> exception.</p>",
      ),
      'processBehavior?': type("'SAVE' | 'BUILD'").describe(
        "<p>If you set the <code>processBehavior</code> element to <code>BUILD</code>, Amazon Lex builds the bot so that it can be run. If you set the element to <code>SAVE</code> Amazon Lex saves the bot, but doesn't build it. </p> <p>If you don't specify this value, the default value is <code>BUILD</code>.</p>",
      ),
      locale: type(
        "'de-DE' | 'en-AU' | 'en-GB' | 'en-IN' | 'en-US' | 'es-419' | 'es-ES' | 'es-US' | 'fr-FR' | 'fr-CA' | 'it-IT' | 'ja-JP' | 'ko-KR'",
      ).describe(
        '<p> Specifies the target locale for the bot. Any intent used in the bot must be compatible with the locale of the bot. </p> <p>The default is <code>en-US</code>.</p>',
      ),
      childDirected: type('boolean').describe(
        '<p>For each Amazon Lex bot created with the Amazon Lex Model Building Service, you must specify whether your use of Amazon Lex is related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to the Children\'s Online Privacy Protection Act (COPPA) by specifying <code>true</code> or <code>false</code> in the <code>childDirected</code> field. By specifying <code>true</code> in the <code>childDirected</code> field, you confirm that your use of Amazon Lex <b>is</b> related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA. By specifying <code>false</code> in the <code>childDirected</code> field, you confirm that your use of Amazon Lex <b>is not</b> related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA. You may not specify a default value for the <code>childDirected</code> field that does not accurately reflect whether your use of Amazon Lex is related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA.</p> <p>If your use of Amazon Lex relates to a website, program, or other application that is directed in whole or in part, to children under age 13, you must obtain any required verifiable parental consent under COPPA. For information regarding the use of Amazon Lex in connection with websites, programs, or other applications that are directed or targeted, in whole or in part, to children under age 13, see the <a href="https://aws.amazon.com/lex/faqs#data-security">Amazon Lex FAQ.</a> </p>',
      ),
      'detectSentiment?': type('boolean').describe(
        "When set to <code>true</code> user utterances are sent to Amazon Comprehend for sentiment analysis. If you don't specify <code>detectSentiment</code>, the default is <code>false</code>.",
      ),
      'createVersion?': type('boolean').describe(
        "When set to <code>true</code> a new numbered version of the bot is created. This is the same as calling the <code>CreateBotVersion</code> operation. If you don't specify <code>createVersion</code>, the default is <code>false</code>.",
      ),
      'tags?': type(type(TagSchema).array())
        .and(type('0 <= unknown[] <= 200'))
        .describe(
          "A list of tags to add to the bot. You can only add tags when you create a bot, you can't use the <code>PutBot</code> operation to update the tags on a bot. To update tags, use the <code>TagResource</code> operation.",
        ),
    })['~standard'],
  },
  response: { '~standard': PutBotResponseSchema['~standard'] },
})

export const postIntentsNameVersionsHandler = defineHandler({
  param: {
    '~standard': type({
      name: type('string')
        .and(/^([A-Za-z]_?)+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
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
      'checksum?': type('string').describe(
        "Checksum of the <code>$LATEST</code> version of the intent that should be used to create the new version. If you specify a checksum and the <code>$LATEST</code> version of the intent has a different checksum, Amazon Lex returns a <code>PreconditionFailedException</code> exception and doesn't publish a new version. If you don't specify a checksum, Amazon Lex publishes the <code>$LATEST</code> version.",
      ),
    })['~standard'],
  },
  response: { '~standard': CreateIntentVersionResponseSchema['~standard'] },
})

export const deleteIntentsNameHandler = defineHandler({
  param: {
    '~standard': type({
      name: type('string')
        .and(/^([A-Za-z]_?)+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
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
})

export const getIntentsNameVersionsVersionHandler = defineHandler({
  param: {
    '~standard': type({
      name: type('string')
        .and(/^([A-Za-z]_?)+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      version: type('string')
        .and(/\$LATEST|[0-9]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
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
  response: { '~standard': GetIntentResponseSchema['~standard'] },
})

export const deleteIntentsNameVersionsVersionHandler = defineHandler({
  param: {
    '~standard': type({
      name: type('string')
        .and(/^([A-Za-z]_?)+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      version: type('string')
        .and(/[0-9]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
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
})

export const getIntentsNameVersionsIndexHandler = defineHandler({
  param: {
    '~standard': type({
      name: type('string')
        .and(/^([A-Za-z]_?)+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'nextToken?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50'),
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
  response: { '~standard': GetIntentVersionsResponseSchema['~standard'] },
})

export const getIntentsIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'nextToken?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50'),
      'nameContains?': type('string')
        .and(/^([A-Za-z]_?)+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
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
  response: { '~standard': GetIntentsResponseSchema['~standard'] },
})

export const putIntentsNameVersionsLATESTHandler = defineHandler({
  param: {
    '~standard': type({
      name: type('string')
        .and(/^([A-Za-z]_?)+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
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
      'description?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
        .describe('A description of the intent.'),
      'slots?': type(type(SlotSchema).array())
        .and(type('0 <= unknown[] <= 100'))
        .describe(
          'An array of intent slots. At runtime, Amazon Lex elicits required slot values from the user using prompts defined in the slots. For more information, see <a>how-it-works</a>. ',
        ),
      'sampleUtterances?': type(type(UtteranceSchema).array())
        .and(type('0 <= unknown[] <= 1500'))
        .describe(
          '<p>An array of utterances (strings) that a user might say to signal the intent. For example, "I want {PizzaSize} pizza", "Order {Quantity} {PizzaSize} pizzas". </p> <p>In each utterance, a slot name is enclosed in curly braces. </p>',
        ),
      'confirmationPrompt?': type({
        'messages?': type(MessageListSchema).and(
          type('unknown').describe(
            'An array of objects, each of which provides a message string and its type. You can specify the message string in plain text or in Speech Synthesis Markup Language (SSML).',
          ),
        ),
        'maxAttempts?': type(PromptMaxAttemptsSchema).and(
          type('unknown').describe('The number of times to prompt the user for information.'),
        ),
        'responseCard?': type(ResponseCardSchema).and(
          type('unknown').describe(
            'A response card. Amazon Lex uses this prompt at runtime, in the <code>PostText</code> API response. It substitutes session attributes and slot values for placeholders in the response card. For more information, see <a>ex-resp-card</a>. ',
          ),
        ),
      }).describe(
        'Obtains information from the user. To define a prompt, provide one or more messages and specify the number of attempts to get information from the user. If you provide more than one message, Amazon Lex chooses one of the messages to use to prompt the user. For more information, see <a>how-it-works</a>.',
      ),
      'rejectionStatement?': type({
        'messages?': type(MessageListSchema).and(
          type('unknown').describe('A collection of message objects.'),
        ),
        'responseCard?': type(ResponseCardSchema).and(
          type('unknown').describe(
            ' At runtime, if the client is using the <a href="http://docs.aws.amazon.com/lex/latest/dg/API_runtime_PostText.html">PostText</a> API, Amazon Lex includes the response card in the response. It substitutes all of the session attributes and slot values for placeholders in the response card. ',
          ),
        ),
      }).describe(
        'A collection of messages that convey information to the user. At runtime, Amazon Lex selects the message to convey. ',
      ),
      'followUpPrompt?': type({
        'prompt?': type(PromptSchema).and(
          type('unknown').describe('Prompts for information from the user. '),
        ),
        'rejectionStatement?': type(StatementSchema).and(
          type('unknown').describe(
            'If the user answers "no" to the question defined in the <code>prompt</code> field, Amazon Lex responds with this statement to acknowledge that the intent was canceled. ',
          ),
        ),
      }).describe(
        'A prompt for additional activity after an intent is fulfilled. For example, after the <code>OrderPizza</code> intent is fulfilled, you might prompt the user to find out whether the user wants to order drinks.',
      ),
      'conclusionStatement?': type({
        'messages?': type(MessageListSchema).and(
          type('unknown').describe('A collection of message objects.'),
        ),
        'responseCard?': type(ResponseCardSchema).and(
          type('unknown').describe(
            ' At runtime, if the client is using the <a href="http://docs.aws.amazon.com/lex/latest/dg/API_runtime_PostText.html">PostText</a> API, Amazon Lex includes the response card in the response. It substitutes all of the session attributes and slot values for placeholders in the response card. ',
          ),
        ),
      }).describe(
        'A collection of messages that convey information to the user. At runtime, Amazon Lex selects the message to convey. ',
      ),
      'dialogCodeHook?': type({
        'uri?': type(LambdaARNSchema).and(
          type('unknown').describe('The Amazon Resource Name (ARN) of the Lambda function.'),
        ),
        'messageVersion?': type(MessageVersionSchema).and(
          type('unknown').describe(
            'The version of the request-response that you want Amazon Lex to use to invoke your Lambda function. For more information, see <a>using-lambda</a>.',
          ),
        ),
      }).describe(
        "Specifies a Lambda function that verifies requests to a bot or fulfills the user's request to a bot..",
      ),
      'fulfillmentActivity?': type({
        'type?': type(FulfillmentActivityTypeSchema).and(
          type('unknown').describe(
            ' How the intent should be fulfilled, either by running a Lambda function or by returning the slot data to the client application. ',
          ),
        ),
        'codeHook?': type(CodeHookSchema).and(
          type('unknown').describe(
            ' A description of the Lambda function that is run to fulfill the intent. ',
          ),
        ),
      }).describe(
        '<p> Describes how the intent is fulfilled after the user provides all of the information required for the intent. You can provide a Lambda function to process the intent, or you can return the intent information to the client application. We recommend that you use a Lambda function so that the relevant logic lives in the Cloud and limit the client-side code primarily to presentation. If you need to update the logic, you only update the Lambda function; you don\'t need to upgrade your client application. </p> <p>Consider the following examples:</p> <ul> <li> <p>In a pizza ordering application, after the user provides all of the information for placing an order, you use a Lambda function to place an order with a pizzeria. </p> </li> <li> <p>In a gaming application, when a user says "pick up a rock," this information must go back to the client application so that it can perform the operation and update the graphics. In this case, you want Amazon Lex to return the intent data to the client. </p> </li> </ul>',
      ),
      'parentIntentSignature?': type('string').describe(
        'A unique identifier for the built-in intent to base this intent on. To find the signature for an intent, see <a href="https://developer.amazon.com/public/solutions/alexa/alexa-skills-kit/docs/built-in-intent-ref/standard-intents">Standard Built-in Intents</a> in the <i>Alexa Skills Kit</i>.',
      ),
      'checksum?': type('string').describe(
        "<p>Identifies a specific revision of the <code>$LATEST</code> version.</p> <p>When you create a new intent, leave the <code>checksum</code> field blank. If you specify a checksum you get a <code>BadRequestException</code> exception.</p> <p>When you want to update a intent, set the <code>checksum</code> field to the checksum of the most recent revision of the <code>$LATEST</code> version. If you don't specify the <code> checksum</code> field, or if the checksum does not match the <code>$LATEST</code> version, you get a <code>PreconditionFailedException</code> exception.</p>",
      ),
      'createVersion?': type('boolean').describe(
        'When set to <code>true</code> a new numbered version of the intent is created. This is the same as calling the <code>CreateIntentVersion</code> operation. If you do not specify <code>createVersion</code>, the default is <code>false</code>.',
      ),
      'kendraConfiguration?': type({
        'kendraIndex?': type(KendraIndexArnSchema).and(
          type('unknown').describe(
            'The Amazon Resource Name (ARN) of the Amazon Kendra index that you want the AMAZON.KendraSearchIntent intent to search. The index must be in the same account and Region as the Amazon Lex bot. If the Amazon Kendra index does not exist, you get an exception when you call the <code>PutIntent</code> operation.',
          ),
        ),
        'queryFilterString?': type(QueryFilterStringSchema).and(
          type('unknown').describe(
            '<p>A query filter that Amazon Lex sends to Amazon Kendra to filter the response from the query. The filter is in the format defined by Amazon Kendra. For more information, see <a href="http://docs.aws.amazon.com/kendra/latest/dg/filtering.html">Filtering queries</a>.</p> <p>You can override this filter string with a new filter string at runtime.</p>',
          ),
        ),
        'role?': type(RoleArnSchema).and(
          type('unknown').describe(
            'The Amazon Resource Name (ARN) of an IAM role that has permission to search the Amazon Kendra index. The role must be in the same account and Region as the Amazon Lex bot. If the role does not exist, you get an exception when you call the <code>PutIntent</code> operation.',
          ),
        ),
      }).describe(
        'Provides configuration information for the AMAZON.KendraSearchIntent intent. When you use this intent, Amazon Lex searches the specified Amazon Kendra index and returns documents from the index that match the user\'s utterance. For more information, see <a href="http://docs.aws.amazon.com/lex/latest/dg/built-in-intent-kendra-search.html"> AMAZON.KendraSearchIntent</a>.',
      ),
      'inputContexts?': type(type(InputContextSchema).array())
        .and(type('0 <= unknown[] <= 5'))
        .describe(
          'An array of <code>InputContext</code> objects that lists the contexts that must be active for Amazon Lex to choose the intent in a conversation with the user.',
        ),
      'outputContexts?': type(type(OutputContextSchema).array())
        .and(type('0 <= unknown[] <= 10'))
        .describe(
          'An array of <code>OutputContext</code> objects that lists the contexts that the intent activates when the intent is fulfilled.',
        ),
    })['~standard'],
  },
  response: { '~standard': PutIntentResponseSchema['~standard'] },
})

export const postSlottypesNameVersionsHandler = defineHandler({
  param: {
    '~standard': type({
      name: type('string')
        .and(/^([A-Za-z]_?)+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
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
      'checksum?': type('string').describe(
        "Checksum for the <code>$LATEST</code> version of the slot type that you want to publish. If you specify a checksum and the <code>$LATEST</code> version of the slot type has a different checksum, Amazon Lex returns a <code>PreconditionFailedException</code> exception and doesn't publish the new version. If you don't specify a checksum, Amazon Lex publishes the <code>$LATEST</code> version.",
      ),
    })['~standard'],
  },
  response: { '~standard': CreateSlotTypeVersionResponseSchema['~standard'] },
})

export const deleteSlottypesNameHandler = defineHandler({
  param: {
    '~standard': type({
      name: type('string')
        .and(/^([A-Za-z]_?)+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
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
})

export const deleteSlottypesNameVersionVersionHandler = defineHandler({
  param: {
    '~standard': type({
      name: type('string')
        .and(/^([A-Za-z]_?)+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      version: type('string')
        .and(/[0-9]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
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
})

export const getSlottypesNameVersionsVersionHandler = defineHandler({
  param: {
    '~standard': type({
      name: type('string')
        .and(/^([A-Za-z]_?)+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      version: type('string')
        .and(/\$LATEST|[0-9]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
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
  response: { '~standard': GetSlotTypeResponseSchema['~standard'] },
})

export const getSlottypesNameVersionsIndexHandler = defineHandler({
  param: {
    '~standard': type({
      name: type('string')
        .and(/^([A-Za-z]_?)+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'nextToken?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50'),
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
  response: { '~standard': GetSlotTypeVersionsResponseSchema['~standard'] },
})

export const getSlottypesIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'nextToken?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50'),
      'nameContains?': type('string')
        .and(/^([A-Za-z]_?)+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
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
  response: { '~standard': GetSlotTypesResponseSchema['~standard'] },
})

export const putSlottypesNameVersionsLATESTHandler = defineHandler({
  param: {
    '~standard': type({
      name: type('string')
        .and(/^([A-Za-z]_?)+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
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
      'description?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
        .describe('A description of the slot type.'),
      'enumerationValues?': type(type(EnumerationValueSchema).array())
        .and(type('0 <= unknown[] <= 10000'))
        .describe(
          "<p>A list of <code>EnumerationValue</code> objects that defines the values that the slot type can take. Each value can have a list of <code>synonyms</code>, which are additional values that help train the machine learning model about the values that it resolves for a slot. </p> <p>A regular expression slot type doesn't require enumeration values. All other slot types require a list of enumeration values.</p> <p>When Amazon Lex resolves a slot value, it generates a resolution list that contains up to five possible values for the slot. If you are using a Lambda function, this resolution list is passed to the function. If you are not using a Lambda function you can choose to return the value that the user entered or the first value in the resolution list as the slot value. The <code>valueSelectionStrategy</code> field indicates the option to use. </p>",
        ),
      'checksum?': type('string').describe(
        "<p>Identifies a specific revision of the <code>$LATEST</code> version.</p> <p>When you create a new slot type, leave the <code>checksum</code> field blank. If you specify a checksum you get a <code>BadRequestException</code> exception.</p> <p>When you want to update a slot type, set the <code>checksum</code> field to the checksum of the most recent revision of the <code>$LATEST</code> version. If you don't specify the <code> checksum</code> field, or if the checksum does not match the <code>$LATEST</code> version, you get a <code>PreconditionFailedException</code> exception.</p>",
      ),
      'valueSelectionStrategy?': type("'ORIGINAL_VALUE' | 'TOP_RESOLUTION'").describe(
        "<p>Determines the slot resolution strategy that Amazon Lex uses to return slot type values. The field can be set to one of the following values:</p> <ul> <li> <p> <code>ORIGINAL_VALUE</code> - Returns the value entered by the user, if the user value is similar to the slot value.</p> </li> <li> <p> <code>TOP_RESOLUTION</code> - If there is a resolution list for the slot, return the first value in the resolution list as the slot type value. If there is no resolution list, null is returned.</p> </li> </ul> <p>If you don't specify the <code>valueSelectionStrategy</code>, the default is <code>ORIGINAL_VALUE</code>.</p>",
      ),
      'createVersion?': type('boolean').describe(
        'When set to <code>true</code> a new numbered version of the slot type is created. This is the same as calling the <code>CreateSlotTypeVersion</code> operation. If you do not specify <code>createVersion</code>, the default is <code>false</code>.',
      ),
      'parentSlotTypeSignature?': type('string')
        .and(/^((AMAZON\.)_?|[A-Za-z]_?)+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe(
          '<p>The built-in slot type used as the parent of the slot type. When you define a parent slot type, the new slot type has all of the same configuration as the parent.</p> <p>Only <code>AMAZON.AlphaNumeric</code> is supported.</p>',
        ),
      'slotTypeConfigurations?': type(type(SlotTypeConfigurationSchema).array())
        .and(type('0 <= unknown[] <= 10'))
        .describe(
          'Configuration information that extends the parent built-in slot type. The configuration is added to the settings for the parent slot type.',
        ),
    })['~standard'],
  },
  response: { '~standard': PutSlotTypeResponseSchema['~standard'] },
})

export const getBuiltinsIntentsSignatureHandler = defineHandler({
  param: { '~standard': type({ signature: 'string' })['~standard'] },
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
  response: { '~standard': GetBuiltinIntentResponseSchema['~standard'] },
})

export const getBuiltinsIntentsIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'locale?':
        "'de-DE' | 'en-AU' | 'en-GB' | 'en-IN' | 'en-US' | 'es-419' | 'es-ES' | 'es-US' | 'fr-FR' | 'fr-CA' | 'it-IT' | 'ja-JP' | 'ko-KR'",
      'signatureContains?': 'string',
      'nextToken?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50'),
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
  response: { '~standard': GetBuiltinIntentsResponseSchema['~standard'] },
})

export const getBuiltinsSlottypesIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'locale?':
        "'de-DE' | 'en-AU' | 'en-GB' | 'en-IN' | 'en-US' | 'es-419' | 'es-ES' | 'es-US' | 'fr-FR' | 'fr-CA' | 'it-IT' | 'ja-JP' | 'ko-KR'",
      'signatureContains?': 'string',
      'nextToken?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50'),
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
  response: { '~standard': GetBuiltinSlotTypesResponseSchema['~standard'] },
})

export const getExportsNameVersionResourceTypeExportTypeHandler = defineHandler({
  query: {
    '~standard': type({
      name: type('string')
        .and(/[a-zA-Z_]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      version: type('string')
        .and(/[0-9]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      resourceType: "'BOT' | 'INTENT' | 'SLOT_TYPE'",
      exportType: "'ALEXA_SKILLS_KIT' | 'LEX'",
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
  response: { '~standard': GetExportResponseSchema['~standard'] },
})

export const getImportsImportIdHandler = defineHandler({
  param: { '~standard': type({ importId: 'string' })['~standard'] },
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
  response: { '~standard': GetImportResponseSchema['~standard'] },
})

export const postImportsIndexHandler = defineHandler({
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
      payload: type('string').describe(
        'A zip archive in binary format. The archive should contain one file, a JSON file containing the resource to import. The resource should match the type specified in the <code>resourceType</code> field.',
      ),
      resourceType: type("'BOT' | 'INTENT' | 'SLOT_TYPE'").describe(
        '<p>Specifies the type of resource to export. Each resource also exports any resources that it depends on. </p> <ul> <li> <p>A bot exports dependent intents.</p> </li> <li> <p>An intent exports dependent slot types.</p> </li> </ul>',
      ),
      mergeStrategy: type("'OVERWRITE_LATEST' | 'FAIL_ON_CONFLICT'").describe(
        '<p>Specifies the action that the <code>StartImport</code> operation should take when there is an existing resource with the same name.</p> <ul> <li> <p>FAIL_ON_CONFLICT - The import operation is stopped on the first conflict between a resource in the import file and an existing resource. The name of the resource causing the conflict is in the <code>failureReason</code> field of the response to the <code>GetImport</code> operation.</p> <p>OVERWRITE_LATEST - The import operation proceeds even if there is a conflict with an existing resource. The $LASTEST version of the existing resource is overwritten with the data from the import file.</p> </li> </ul>',
      ),
      'tags?': type(type(TagSchema).array())
        .and(type('0 <= unknown[] <= 200'))
        .describe(
          "A list of tags to add to the imported bot. You can only add tags when you import a bot, you can't add tags to an intent or slot type.",
        ),
    })['~standard'],
  },
  response: { '~standard': StartImportResponseSchema['~standard'] },
})

export const getMigrationsMigrationIdHandler = defineHandler({
  param: {
    '~standard': type({
      migrationId: type('string')
        .and(/^[0-9a-zA-Z]+$/)
        .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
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
  response: { '~standard': GetMigrationResponseSchema['~standard'] },
})

export const getMigrationsHandler = defineHandler({
  query: {
    '~standard': type({
      'sortByAttribute?': "'V1_BOT_NAME' | 'MIGRATION_DATE_TIME'",
      'sortByOrder?': "'ASCENDING' | 'DESCENDING'",
      'v1BotNameContains?': type('string')
        .and(/^([A-Za-z]_?)+$/)
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'migrationStatusEquals?': "'IN_PROGRESS' | 'COMPLETED' | 'FAILED'",
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50'),
      'nextToken?': 'string',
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
  response: { '~standard': GetMigrationsResponseSchema['~standard'] },
})

export const postMigrationsHandler = defineHandler({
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
      v1BotName: type('string')
        .and(/^([A-Za-z]_?)+$/)
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('The name of the Amazon Lex V1 bot that you are migrating to Amazon Lex V2.'),
      v1BotVersion: type('string')
        .and(/\$LATEST|[0-9]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          'The version of the bot to migrate to Amazon Lex V2. You can migrate the <code>$LATEST</code> version as well as any numbered version.',
        ),
      v2BotName: type('string')
        .and(/^([0-9a-zA-Z][_-]?)+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe(
          "<p>The name of the Amazon Lex V2 bot that you are migrating the Amazon Lex V1 bot to. </p> <ul> <li> <p>If the Amazon Lex V2 bot doesn't exist, you must use the <code>CREATE_NEW</code> migration strategy.</p> </li> <li> <p>If the Amazon Lex V2 bot exists, you must use the <code>UPDATE_EXISTING</code> migration strategy to change the contents of the Amazon Lex V2 bot.</p> </li> </ul>",
        ),
      v2BotRole: type('string')
        .and(/^arn:[\w\-]+:iam::[\d]{12}:role\/.+$/)
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('The IAM role that Amazon Lex uses to run the Amazon Lex V2 bot.'),
      migrationStrategy: type("'CREATE_NEW' | 'UPDATE_EXISTING'").describe(
        "<p>The strategy used to conduct the migration.</p> <ul> <li> <p> <code>CREATE_NEW</code> - Creates a new Amazon Lex V2 bot and migrates the Amazon Lex V1 bot to the new bot.</p> </li> <li> <p> <code>UPDATE_EXISTING</code> - Overwrites the existing Amazon Lex V2 bot metadata and the locale being migrated. It doesn't change any other locales in the Amazon Lex V2 bot. If the locale doesn't exist, a new locale is created in the Amazon Lex V2 bot.</p> </li> </ul>",
      ),
    })['~standard'],
  },
  response: { '~standard': StartMigrationResponseSchema['~standard'] },
})

export const getTagsResourceArnHandler = defineHandler({
  param: {
    '~standard': type({
      resourceArn: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1011 || ctx.mustBe('at most 1011 characters')),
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
  response: { '~standard': ListTagsForResourceResponseSchema['~standard'] },
})

export const postTagsResourceArnHandler = defineHandler({
  param: {
    '~standard': type({
      resourceArn: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1011 || ctx.mustBe('at most 1011 characters')),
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
      tags: type(type(TagSchema).array())
        .and(type('0 <= unknown[] <= 200'))
        .describe(
          'A list of tag keys to add to the resource. If a tag key already exists, the existing value is replaced with the new value.',
        ),
    })['~standard'],
  },
  response: { '~standard': TagResourceResponseSchema['~standard'] },
})

export const deleteTagsResourceArnTagKeysHandler = defineHandler({
  param: {
    '~standard': type({
      resourceArn: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1011 || ctx.mustBe('at most 1011 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      tagKeys: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagKeySchema).array()).and(type('0 <= unknown[] <= 200')),
      ),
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
  response: { '~standard': UntagResourceResponseSchema['~standard'] },
})
