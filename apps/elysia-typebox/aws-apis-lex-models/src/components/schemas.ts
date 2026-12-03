import { t } from 'elysia'

export const BotNameSchema = t.String({ pattern: '^([A-Za-z]_?)+$', minLength: 2, maxLength: 50 })

export const DescriptionSchema = t.String({ minLength: 0, maxLength: 200 })

export const IntentNameSchema = t.String({
  pattern: '^([A-Za-z]_?)+$',
  minLength: 1,
  maxLength: 100,
})

export const VersionSchema = t.String({ pattern: '\\$LATEST|[0-9]+', minLength: 1, maxLength: 64 })

export const IntentSchema = t.Object(
  {
    intentName: t.Intersect([IntentNameSchema, t.Unknown()]),
    intentVersion: t.Intersect([VersionSchema, t.Unknown()]),
  },
  { description: 'Identifies the specific version of an intent.' },
)

export const IntentListSchema = t.Array(IntentSchema)

export const ContentTypeSchema = t.UnionEnum(['PlainText', 'SSML', 'CustomPayload'], {
  default: undefined,
})

export const ContentStringSchema = t.String({ minLength: 1, maxLength: 1000 })

export const GroupNumberSchema = t.Integer({ minimum: 1, maximum: 5 })

export const MessageSchema = t.Object(
  {
    contentType: t.Intersect([ContentTypeSchema, t.Unknown()]),
    content: t.Intersect([ContentStringSchema, t.Unknown()]),
    groupNumber: t.Optional(t.Intersect([GroupNumberSchema, t.Unknown()])),
  },
  { description: 'The message object that provides the message text and its type.' },
)

export const MessageListSchema = t.Array(MessageSchema, { minItems: 1, maxItems: 15 })

export const PromptMaxAttemptsSchema = t.Integer({ minimum: 1, maximum: 5 })

export const ResponseCardSchema = t.String({ minLength: 1, maxLength: 50000 })

export const PromptSchema = t.Object(
  {
    messages: t.Intersect([MessageListSchema, t.Unknown()]),
    maxAttempts: t.Intersect([PromptMaxAttemptsSchema, t.Unknown()]),
    responseCard: t.Optional(t.Intersect([ResponseCardSchema, t.Unknown()])),
  },
  {
    description:
      'Obtains information from the user. To define a prompt, provide one or more messages and specify the number of attempts to get information from the user. If you provide more than one message, Amazon Lex chooses one of the messages to use to prompt the user. For more information, see <a>how-it-works</a>.',
  },
)

export const StatementSchema = t.Object(
  {
    messages: t.Intersect([MessageListSchema, t.Unknown()]),
    responseCard: t.Optional(t.Intersect([ResponseCardSchema, t.Unknown()])),
  },
  {
    description:
      'A collection of messages that convey information to the user. At runtime, Amazon Lex selects the message to convey. ',
  },
)

export const StatusSchema = t.UnionEnum(
  ['BUILDING', 'READY', 'READY_BASIC_TESTING', 'FAILED', 'NOT_BUILT'],
  { default: undefined },
)

export const StringSchema = t.String()

export const TimestampSchema = t.Date()

export const SessionTTLSchema = t.Integer({ minimum: 60, maximum: 86400 })

export const LocaleSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const BooleanSchema = t.Boolean()

export const CreateBotVersionResponseSchema = t.Object({
  name: t.Optional(t.Intersect([BotNameSchema, t.Unknown()])),
  description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
  intents: t.Optional(t.Intersect([IntentListSchema, t.Unknown()])),
  clarificationPrompt: t.Optional(t.Intersect([PromptSchema, t.Unknown()])),
  abortStatement: t.Optional(t.Intersect([StatementSchema, t.Unknown()])),
  status: t.Optional(t.Intersect([StatusSchema, t.Unknown()])),
  failureReason: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  lastUpdatedDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  createdDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  idleSessionTTLInSeconds: t.Optional(t.Intersect([SessionTTLSchema, t.Unknown()])),
  voiceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  checksum: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  version: t.Optional(t.Intersect([VersionSchema, t.Unknown()])),
  locale: t.Optional(t.Intersect([LocaleSchema, t.Unknown()])),
  childDirected: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  enableModelImprovements: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  detectSentiment: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
})

export const NotFoundExceptionSchema = t.Unknown()

export const ConflictExceptionSchema = t.Unknown()

export const LimitExceededExceptionSchema = t.Unknown()

export const InternalFailureExceptionSchema = t.Unknown()

export const BadRequestExceptionSchema = t.Unknown()

export const PreconditionFailedExceptionSchema = t.Unknown()

export const SlotNameSchema = t.String({
  pattern: '^([A-Za-z](-|_|.)?)+$',
  minLength: 1,
  maxLength: 100,
})

export const SlotConstraintSchema = t.UnionEnum(['Required', 'Optional'], { default: undefined })

export const CustomOrBuiltinSlotTypeNameSchema = t.String({
  pattern: '^((AMAZON\\.)_?|[A-Za-z]_?)+',
  minLength: 1,
  maxLength: 100,
})

export const PrioritySchema = t.Integer({ minimum: 0, maximum: 100 })

export const UtteranceSchema = t.String({ minLength: 1, maxLength: 200 })

export const SlotUtteranceListSchema = t.Array(UtteranceSchema, { minItems: 0, maxItems: 10 })

export const ObfuscationSettingSchema = t.UnionEnum(['NONE', 'DEFAULT_OBFUSCATION'], {
  default: undefined,
})

export const SlotDefaultValueStringSchema = t.String({ minLength: 1, maxLength: 202 })

export const SlotDefaultValueSchema = t.Object(
  { defaultValue: t.Intersect([SlotDefaultValueStringSchema, t.Unknown()]) },
  { description: 'A default value for a slot.' },
)

export const SlotDefaultValueListSchema = t.Array(SlotDefaultValueSchema, {
  minItems: 0,
  maxItems: 10,
})

export const SlotDefaultValueSpecSchema = t.Object(
  { defaultValueList: t.Intersect([SlotDefaultValueListSchema, t.Unknown()]) },
  {
    description:
      "Contains the default values for a slot. Default values are used when Amazon Lex hasn't determined a value for a slot.",
  },
)

export const SlotSchema = t.Object(
  {
    name: t.Intersect([SlotNameSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    slotConstraint: t.Intersect([SlotConstraintSchema, t.Unknown()]),
    slotType: t.Optional(t.Intersect([CustomOrBuiltinSlotTypeNameSchema, t.Unknown()])),
    slotTypeVersion: t.Optional(t.Intersect([VersionSchema, t.Unknown()])),
    valueElicitationPrompt: t.Optional(t.Intersect([PromptSchema, t.Unknown()])),
    priority: t.Optional(t.Intersect([PrioritySchema, t.Unknown()])),
    sampleUtterances: t.Optional(t.Intersect([SlotUtteranceListSchema, t.Unknown()])),
    responseCard: t.Optional(t.Intersect([ResponseCardSchema, t.Unknown()])),
    obfuscationSetting: t.Optional(t.Intersect([ObfuscationSettingSchema, t.Unknown()])),
    defaultValueSpec: t.Optional(t.Intersect([SlotDefaultValueSpecSchema, t.Unknown()])),
  },
  { description: 'Identifies the version of a specific slot.' },
)

export const SlotListSchema = t.Array(SlotSchema, { minItems: 0, maxItems: 100 })

export const IntentUtteranceListSchema = t.Array(UtteranceSchema, { minItems: 0, maxItems: 1500 })

export const FollowUpPromptSchema = t.Object(
  {
    prompt: t.Intersect([PromptSchema, t.Unknown()]),
    rejectionStatement: t.Intersect([StatementSchema, t.Unknown()]),
  },
  {
    description:
      'A prompt for additional activity after an intent is fulfilled. For example, after the <code>OrderPizza</code> intent is fulfilled, you might prompt the user to find out whether the user wants to order drinks.',
  },
)

export const LambdaARNSchema = t.String({
  pattern:
    'arn:aws[a-zA-Z-]*:lambda:[a-z]+-[a-z]+(-[a-z]+)*-[0-9]:[0-9]{12}:function:[a-zA-Z0-9-_]+(\\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})?(:[a-zA-Z0-9-_]+)?',
  minLength: 20,
  maxLength: 2048,
})

export const MessageVersionSchema = t.String({ minLength: 1, maxLength: 5 })

export const CodeHookSchema = t.Object(
  {
    uri: t.Intersect([LambdaARNSchema, t.Unknown()]),
    messageVersion: t.Intersect([MessageVersionSchema, t.Unknown()]),
  },
  {
    description:
      "Specifies a Lambda function that verifies requests to a bot or fulfills the user's request to a bot..",
  },
)

export const FulfillmentActivityTypeSchema = t.UnionEnum(['ReturnIntent', 'CodeHook'], {
  default: undefined,
})

export const FulfillmentActivitySchema = t.Object(
  {
    type: t.Intersect([FulfillmentActivityTypeSchema, t.Unknown()]),
    codeHook: t.Optional(t.Intersect([CodeHookSchema, t.Unknown()])),
  },
  {
    description:
      '<p> Describes how the intent is fulfilled after the user provides all of the information required for the intent. You can provide a Lambda function to process the intent, or you can return the intent information to the client application. We recommend that you use a Lambda function so that the relevant logic lives in the Cloud and limit the client-side code primarily to presentation. If you need to update the logic, you only update the Lambda function; you don\'t need to upgrade your client application. </p> <p>Consider the following examples:</p> <ul> <li> <p>In a pizza ordering application, after the user provides all of the information for placing an order, you use a Lambda function to place an order with a pizzeria. </p> </li> <li> <p>In a gaming application, when a user says "pick up a rock," this information must go back to the client application so that it can perform the operation and update the graphics. In this case, you want Amazon Lex to return the intent data to the client. </p> </li> </ul>',
  },
)

export const BuiltinIntentSignatureSchema = t.String()

export const KendraIndexArnSchema = t.String({
  pattern: 'arn:aws:kendra:[a-z]+-[a-z]+-[0-9]:[0-9]{12}:index\\/[a-zA-Z0-9][a-zA-Z0-9_-]*',
  minLength: 20,
  maxLength: 2048,
})

export const QueryFilterStringSchema = t.String({ minLength: 0 })

export const RoleArnSchema = t.String({
  pattern: 'arn:aws:iam::[0-9]{12}:role/.*',
  minLength: 20,
  maxLength: 2048,
})

export const KendraConfigurationSchema = t.Object(
  {
    kendraIndex: t.Intersect([KendraIndexArnSchema, t.Unknown()]),
    queryFilterString: t.Optional(t.Intersect([QueryFilterStringSchema, t.Unknown()])),
    role: t.Intersect([RoleArnSchema, t.Unknown()]),
  },
  {
    description:
      'Provides configuration information for the AMAZON.KendraSearchIntent intent. When you use this intent, Amazon Lex searches the specified Amazon Kendra index and returns documents from the index that match the user\'s utterance. For more information, see <a href="http://docs.aws.amazon.com/lex/latest/dg/built-in-intent-kendra-search.html"> AMAZON.KendraSearchIntent</a>.',
  },
)

export const InputContextNameSchema = t.String({
  pattern: '^([A-Za-z]_?)+$',
  minLength: 1,
  maxLength: 100,
})

export const InputContextSchema = t.Object(
  { name: t.Intersect([InputContextNameSchema, t.Unknown()]) },
  {
    description:
      'The name of a context that must be active for an intent to be selected by Amazon Lex.',
  },
)

export const InputContextListSchema = t.Array(InputContextSchema, { minItems: 0, maxItems: 5 })

export const OutputContextNameSchema = t.String({
  pattern: '^([A-Za-z]_?)+$',
  minLength: 1,
  maxLength: 100,
})

export const ContextTimeToLiveInSecondsSchema = t.Integer({ minimum: 5, maximum: 86400 })

export const ContextTurnsToLiveSchema = t.Integer({ minimum: 1, maximum: 20 })

export const OutputContextSchema = t.Object(
  {
    name: t.Intersect([OutputContextNameSchema, t.Unknown()]),
    timeToLiveInSeconds: t.Intersect([ContextTimeToLiveInSecondsSchema, t.Unknown()]),
    turnsToLive: t.Intersect([ContextTurnsToLiveSchema, t.Unknown()]),
  },
  {
    description: 'The specification of an output context that is set when an intent is fulfilled.',
  },
)

export const OutputContextListSchema = t.Array(OutputContextSchema, { minItems: 0, maxItems: 10 })

export const CreateIntentVersionResponseSchema = t.Object({
  name: t.Optional(t.Intersect([IntentNameSchema, t.Unknown()])),
  description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
  slots: t.Optional(t.Intersect([SlotListSchema, t.Unknown()])),
  sampleUtterances: t.Optional(t.Intersect([IntentUtteranceListSchema, t.Unknown()])),
  confirmationPrompt: t.Optional(t.Intersect([PromptSchema, t.Unknown()])),
  rejectionStatement: t.Optional(t.Intersect([StatementSchema, t.Unknown()])),
  followUpPrompt: t.Optional(t.Intersect([FollowUpPromptSchema, t.Unknown()])),
  conclusionStatement: t.Optional(t.Intersect([StatementSchema, t.Unknown()])),
  dialogCodeHook: t.Optional(t.Intersect([CodeHookSchema, t.Unknown()])),
  fulfillmentActivity: t.Optional(t.Intersect([FulfillmentActivitySchema, t.Unknown()])),
  parentIntentSignature: t.Optional(t.Intersect([BuiltinIntentSignatureSchema, t.Unknown()])),
  lastUpdatedDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  createdDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  version: t.Optional(t.Intersect([VersionSchema, t.Unknown()])),
  checksum: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  kendraConfiguration: t.Optional(t.Intersect([KendraConfigurationSchema, t.Unknown()])),
  inputContexts: t.Optional(t.Intersect([InputContextListSchema, t.Unknown()])),
  outputContexts: t.Optional(t.Intersect([OutputContextListSchema, t.Unknown()])),
})

export const SlotTypeNameSchema = t.String({
  pattern: '^([A-Za-z]_?)+$',
  minLength: 1,
  maxLength: 100,
})

export const ValueSchema = t.String({ minLength: 1, maxLength: 140 })

export const SynonymListSchema = t.Array(ValueSchema)

export const EnumerationValueSchema = t.Object(
  {
    value: t.Intersect([ValueSchema, t.Unknown()]),
    synonyms: t.Optional(t.Intersect([SynonymListSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Each slot type can have a set of values. Each enumeration value represents a value the slot type can take. </p> <p>For example, a pizza ordering bot could have a slot type that specifies the type of crust that the pizza should have. The slot type could include the values </p> <ul> <li> <p>thick</p> </li> <li> <p>thin</p> </li> <li> <p>stuffed</p> </li> </ul>',
  },
)

export const EnumerationValuesSchema = t.Array(EnumerationValueSchema, {
  minItems: 0,
  maxItems: 10000,
})

export const SlotValueSelectionStrategySchema = t.UnionEnum(['ORIGINAL_VALUE', 'TOP_RESOLUTION'], {
  default: undefined,
})

export const RegexPatternSchema = t.String({ minLength: 1, maxLength: 100 })

export const SlotTypeRegexConfigurationSchema = t.Object(
  { pattern: t.Intersect([RegexPatternSchema, t.Unknown()]) },
  { description: 'Provides a regular expression used to validate the value of a slot.' },
)

export const SlotTypeConfigurationSchema = t.Object(
  { regexConfiguration: t.Optional(t.Intersect([SlotTypeRegexConfigurationSchema, t.Unknown()])) },
  { description: 'Provides configuration information for a slot type.' },
)

export const SlotTypeConfigurationsSchema = t.Array(SlotTypeConfigurationSchema, {
  minItems: 0,
  maxItems: 10,
})

export const CreateSlotTypeVersionResponseSchema = t.Object({
  name: t.Optional(t.Intersect([SlotTypeNameSchema, t.Unknown()])),
  description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
  enumerationValues: t.Optional(t.Intersect([EnumerationValuesSchema, t.Unknown()])),
  lastUpdatedDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  createdDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  version: t.Optional(t.Intersect([VersionSchema, t.Unknown()])),
  checksum: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  valueSelectionStrategy: t.Optional(t.Intersect([SlotValueSelectionStrategySchema, t.Unknown()])),
  parentSlotTypeSignature: t.Optional(
    t.Intersect([CustomOrBuiltinSlotTypeNameSchema, t.Unknown()]),
  ),
  slotTypeConfigurations: t.Optional(t.Intersect([SlotTypeConfigurationsSchema, t.Unknown()])),
})

export const ResourceInUseExceptionSchema = t.Unknown()

export const ConfidenceThresholdSchema = t.Number({ format: 'double', minimum: 0, maximum: 1 })

export const GetBotResponseSchema = t.Object(
  {
    name: t.Optional(t.Intersect([BotNameSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    intents: t.Optional(t.Intersect([IntentListSchema, t.Unknown()])),
    enableModelImprovements: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    nluIntentConfidenceThreshold: t.Optional(t.Intersect([ConfidenceThresholdSchema, t.Unknown()])),
    clarificationPrompt: t.Optional(t.Intersect([PromptSchema, t.Unknown()])),
    abortStatement: t.Optional(t.Intersect([StatementSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([StatusSchema, t.Unknown()])),
    failureReason: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    lastUpdatedDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    createdDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    idleSessionTTLInSeconds: t.Optional(t.Intersect([SessionTTLSchema, t.Unknown()])),
    voiceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    checksum: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    version: t.Optional(t.Intersect([VersionSchema, t.Unknown()])),
    locale: t.Optional(t.Intersect([LocaleSchema, t.Unknown()])),
    childDirected: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    detectSentiment: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    example: {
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
  },
)

export const AliasNameSchema = t.String({
  pattern: '^([A-Za-z]_?)+$',
  minLength: 1,
  maxLength: 100,
})

export const LogTypeSchema = t.UnionEnum(['AUDIO', 'TEXT'], { default: undefined })

export const DestinationSchema = t.UnionEnum(['CLOUDWATCH_LOGS', 'S3'], { default: undefined })

export const KmsKeyArnSchema = t.String({
  pattern:
    '^arn:[\\w\\-]+:kms:[\\w\\-]+:[\\d]{12}:(?:key\\/[\\w\\-]+|alias\\/[a-zA-Z0-9:\\/_\\-]{1,256})$',
  minLength: 20,
  maxLength: 2048,
})

export const ResourceArnSchema = t.String({
  pattern:
    '^arn:[\\w\\-]+:(?:logs:[\\w\\-]+:[\\d]{12}:log-group:[\\.\\-_/#A-Za-z0-9]{1,512}(?::\\*)?|s3:::[a-z0-9][\\.\\-a-z0-9]{1,61}[a-z0-9])$',
  minLength: 1,
  maxLength: 2048,
})

export const ResourcePrefixSchema = t.String({ maxLength: 1024 })

export const LogSettingsResponseSchema = t.Object(
  {
    logType: t.Optional(t.Intersect([LogTypeSchema, t.Unknown()])),
    destination: t.Optional(t.Intersect([DestinationSchema, t.Unknown()])),
    kmsKeyArn: t.Optional(t.Intersect([KmsKeyArnSchema, t.Unknown()])),
    resourceArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
    resourcePrefix: t.Optional(t.Intersect([ResourcePrefixSchema, t.Unknown()])),
  },
  { description: 'The settings for conversation logs.' },
)

export const LogSettingsResponseListSchema = t.Array(LogSettingsResponseSchema)

export const IamRoleArnSchema = t.String({
  pattern: '^arn:[\\w\\-]+:iam::[\\d]{12}:role/.+$',
  minLength: 20,
  maxLength: 2048,
})

export const ConversationLogsResponseSchema = t.Object(
  {
    logSettings: t.Optional(t.Intersect([LogSettingsResponseListSchema, t.Unknown()])),
    iamRoleArn: t.Optional(t.Intersect([IamRoleArnSchema, t.Unknown()])),
  },
  { description: 'Contains information about conversation log settings.' },
)

export const GetBotAliasResponseSchema = t.Object({
  name: t.Optional(t.Intersect([AliasNameSchema, t.Unknown()])),
  description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
  botVersion: t.Optional(t.Intersect([VersionSchema, t.Unknown()])),
  botName: t.Optional(t.Intersect([BotNameSchema, t.Unknown()])),
  lastUpdatedDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  createdDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  checksum: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  conversationLogs: t.Optional(t.Intersect([ConversationLogsResponseSchema, t.Unknown()])),
})

export const BotAliasMetadataSchema = t.Object(
  {
    name: t.Optional(t.Intersect([AliasNameSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    botVersion: t.Optional(t.Intersect([VersionSchema, t.Unknown()])),
    botName: t.Optional(t.Intersect([BotNameSchema, t.Unknown()])),
    lastUpdatedDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    createdDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    checksum: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    conversationLogs: t.Optional(t.Intersect([ConversationLogsResponseSchema, t.Unknown()])),
  },
  { description: 'Provides information about a bot alias.' },
)

export const BotAliasMetadataListSchema = t.Array(BotAliasMetadataSchema)

export const NextTokenSchema = t.String()

export const GetBotAliasesResponseSchema = t.Object({
  BotAliases: t.Optional(t.Intersect([BotAliasMetadataListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const BotChannelNameSchema = t.String({
  pattern: '^([A-Za-z]_?)+$',
  minLength: 1,
  maxLength: 100,
})

export const ChannelTypeSchema = t.UnionEnum(['Facebook', 'Slack', 'Twilio-Sms', 'Kik'], {
  default: undefined,
})

export const ChannelConfigurationMapSchema = t.Record(t.String(), StringSchema, {
  minProperties: 1,
  maxProperties: 10,
})

export const ChannelStatusSchema = t.UnionEnum(['IN_PROGRESS', 'CREATED', 'FAILED'], {
  default: undefined,
})

export const GetBotChannelAssociationResponseSchema = t.Object({
  name: t.Optional(t.Intersect([BotChannelNameSchema, t.Unknown()])),
  description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
  botAlias: t.Optional(t.Intersect([AliasNameSchema, t.Unknown()])),
  botName: t.Optional(t.Intersect([BotNameSchema, t.Unknown()])),
  createdDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  type: t.Optional(t.Intersect([ChannelTypeSchema, t.Unknown()])),
  botConfiguration: t.Optional(t.Intersect([ChannelConfigurationMapSchema, t.Unknown()])),
  status: t.Optional(t.Intersect([ChannelStatusSchema, t.Unknown()])),
  failureReason: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const BotChannelAssociationSchema = t.Object(
  {
    name: t.Optional(t.Intersect([BotChannelNameSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    botAlias: t.Optional(t.Intersect([AliasNameSchema, t.Unknown()])),
    botName: t.Optional(t.Intersect([BotNameSchema, t.Unknown()])),
    createdDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    type: t.Optional(t.Intersect([ChannelTypeSchema, t.Unknown()])),
    botConfiguration: t.Optional(t.Intersect([ChannelConfigurationMapSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([ChannelStatusSchema, t.Unknown()])),
    failureReason: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Represents an association between an Amazon Lex bot and an external messaging platform.',
  },
)

export const BotChannelAssociationListSchema = t.Array(BotChannelAssociationSchema)

export const GetBotChannelAssociationsResponseSchema = t.Object({
  botChannelAssociations: t.Optional(t.Intersect([BotChannelAssociationListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const BotMetadataSchema = t.Object(
  {
    name: t.Optional(t.Intersect([BotNameSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([StatusSchema, t.Unknown()])),
    lastUpdatedDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    createdDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    version: t.Optional(t.Intersect([VersionSchema, t.Unknown()])),
  },
  { description: 'Provides information about a bot. .' },
)

export const BotMetadataListSchema = t.Array(BotMetadataSchema)

export const GetBotVersionsResponseSchema = t.Object({
  bots: t.Optional(t.Intersect([BotMetadataListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const GetBotsResponseSchema = t.Object(
  {
    bots: t.Optional(t.Intersect([BotMetadataListSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  {
    example: {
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
  },
)

export const LocaleListSchema = t.Array(LocaleSchema)

export const BuiltinIntentSlotSchema = t.Object(
  { name: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'Provides information about a slot used in a built-in intent.' },
)

export const BuiltinIntentSlotListSchema = t.Array(BuiltinIntentSlotSchema)

export const GetBuiltinIntentResponseSchema = t.Object({
  signature: t.Optional(t.Intersect([BuiltinIntentSignatureSchema, t.Unknown()])),
  supportedLocales: t.Optional(t.Intersect([LocaleListSchema, t.Unknown()])),
  slots: t.Optional(t.Intersect([BuiltinIntentSlotListSchema, t.Unknown()])),
})

export const BuiltinIntentMetadataSchema = t.Object(
  {
    signature: t.Optional(t.Intersect([BuiltinIntentSignatureSchema, t.Unknown()])),
    supportedLocales: t.Optional(t.Intersect([LocaleListSchema, t.Unknown()])),
  },
  { description: 'Provides metadata for a built-in intent.' },
)

export const BuiltinIntentMetadataListSchema = t.Array(BuiltinIntentMetadataSchema)

export const GetBuiltinIntentsResponseSchema = t.Object({
  intents: t.Optional(t.Intersect([BuiltinIntentMetadataListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const BuiltinSlotTypeSignatureSchema = t.String()

export const BuiltinSlotTypeMetadataSchema = t.Object(
  {
    signature: t.Optional(t.Intersect([BuiltinSlotTypeSignatureSchema, t.Unknown()])),
    supportedLocales: t.Optional(t.Intersect([LocaleListSchema, t.Unknown()])),
  },
  { description: 'Provides information about a built in slot type.' },
)

export const BuiltinSlotTypeMetadataListSchema = t.Array(BuiltinSlotTypeMetadataSchema)

export const GetBuiltinSlotTypesResponseSchema = t.Object({
  slotTypes: t.Optional(t.Intersect([BuiltinSlotTypeMetadataListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const NameSchema = t.String({ pattern: '[a-zA-Z_]+', minLength: 1, maxLength: 100 })

export const NumericalVersionSchema = t.String({ pattern: '[0-9]+', minLength: 1, maxLength: 64 })

export const ResourceTypeSchema = t.UnionEnum(['BOT', 'INTENT', 'SLOT_TYPE'], {
  default: undefined,
})

export const ExportTypeSchema = t.UnionEnum(['ALEXA_SKILLS_KIT', 'LEX'], { default: undefined })

export const ExportStatusSchema = t.UnionEnum(['IN_PROGRESS', 'READY', 'FAILED'], {
  default: undefined,
})

export const GetExportResponseSchema = t.Object({
  name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
  version: t.Optional(t.Intersect([NumericalVersionSchema, t.Unknown()])),
  resourceType: t.Optional(t.Intersect([ResourceTypeSchema, t.Unknown()])),
  exportType: t.Optional(t.Intersect([ExportTypeSchema, t.Unknown()])),
  exportStatus: t.Optional(t.Intersect([ExportStatusSchema, t.Unknown()])),
  failureReason: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  url: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const MergeStrategySchema = t.UnionEnum(['OVERWRITE_LATEST', 'FAIL_ON_CONFLICT'], {
  default: undefined,
})

export const ImportStatusSchema = t.UnionEnum(['IN_PROGRESS', 'COMPLETE', 'FAILED'], {
  default: undefined,
})

export const StringListSchema = t.Array(StringSchema)

export const GetImportResponseSchema = t.Object({
  name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
  resourceType: t.Optional(t.Intersect([ResourceTypeSchema, t.Unknown()])),
  mergeStrategy: t.Optional(t.Intersect([MergeStrategySchema, t.Unknown()])),
  importId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  importStatus: t.Optional(t.Intersect([ImportStatusSchema, t.Unknown()])),
  failureReason: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
  createdDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
})

export const GetIntentResponseSchema = t.Object(
  {
    name: t.Optional(t.Intersect([IntentNameSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    slots: t.Optional(t.Intersect([SlotListSchema, t.Unknown()])),
    sampleUtterances: t.Optional(t.Intersect([IntentUtteranceListSchema, t.Unknown()])),
    confirmationPrompt: t.Optional(t.Intersect([PromptSchema, t.Unknown()])),
    rejectionStatement: t.Optional(t.Intersect([StatementSchema, t.Unknown()])),
    followUpPrompt: t.Optional(t.Intersect([FollowUpPromptSchema, t.Unknown()])),
    conclusionStatement: t.Optional(t.Intersect([StatementSchema, t.Unknown()])),
    dialogCodeHook: t.Optional(t.Intersect([CodeHookSchema, t.Unknown()])),
    fulfillmentActivity: t.Optional(t.Intersect([FulfillmentActivitySchema, t.Unknown()])),
    parentIntentSignature: t.Optional(t.Intersect([BuiltinIntentSignatureSchema, t.Unknown()])),
    lastUpdatedDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    createdDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    version: t.Optional(t.Intersect([VersionSchema, t.Unknown()])),
    checksum: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    kendraConfiguration: t.Optional(t.Intersect([KendraConfigurationSchema, t.Unknown()])),
    inputContexts: t.Optional(t.Intersect([InputContextListSchema, t.Unknown()])),
    outputContexts: t.Optional(t.Intersect([OutputContextListSchema, t.Unknown()])),
  },
  {
    example: {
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
  },
)

export const IntentMetadataSchema = t.Object(
  {
    name: t.Optional(t.Intersect([IntentNameSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    lastUpdatedDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    createdDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    version: t.Optional(t.Intersect([VersionSchema, t.Unknown()])),
  },
  { description: 'Provides information about an intent.' },
)

export const IntentMetadataListSchema = t.Array(IntentMetadataSchema)

export const GetIntentVersionsResponseSchema = t.Object({
  intents: t.Optional(t.Intersect([IntentMetadataListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const GetIntentsResponseSchema = t.Object(
  {
    intents: t.Optional(t.Intersect([IntentMetadataListSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  {
    example: {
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
  },
)

export const MigrationIdSchema = t.String({
  pattern: '^[0-9a-zA-Z]+$',
  minLength: 10,
  maxLength: 10,
})

export const V2BotIdSchema = t.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 })

export const MigrationStatusSchema = t.UnionEnum(['IN_PROGRESS', 'COMPLETED', 'FAILED'], {
  default: undefined,
})

export const MigrationStrategySchema = t.UnionEnum(['CREATE_NEW', 'UPDATE_EXISTING'], {
  default: undefined,
})

export const MigrationAlertTypeSchema = t.UnionEnum(['ERROR', 'WARN'], { default: undefined })

export const MigrationAlertMessageSchema = t.String()

export const MigrationAlertDetailSchema = t.String()

export const MigrationAlertDetailsSchema = t.Array(MigrationAlertDetailSchema)

export const MigrationAlertReferenceURLSchema = t.String()

export const MigrationAlertReferenceURLsSchema = t.Array(MigrationAlertReferenceURLSchema)

export const MigrationAlertSchema = t.Object(
  {
    type: t.Optional(t.Intersect([MigrationAlertTypeSchema, t.Unknown()])),
    message: t.Optional(t.Intersect([MigrationAlertMessageSchema, t.Unknown()])),
    details: t.Optional(t.Intersect([MigrationAlertDetailsSchema, t.Unknown()])),
    referenceURLs: t.Optional(t.Intersect([MigrationAlertReferenceURLsSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information about alerts and warnings that Amazon Lex sends during a migration. The alerts include information about how to resolve the issue.',
  },
)

export const MigrationAlertsSchema = t.Array(MigrationAlertSchema)

export const GetMigrationResponseSchema = t.Object({
  migrationId: t.Optional(t.Intersect([MigrationIdSchema, t.Unknown()])),
  v1BotName: t.Optional(t.Intersect([BotNameSchema, t.Unknown()])),
  v1BotVersion: t.Optional(t.Intersect([VersionSchema, t.Unknown()])),
  v1BotLocale: t.Optional(t.Intersect([LocaleSchema, t.Unknown()])),
  v2BotId: t.Optional(t.Intersect([V2BotIdSchema, t.Unknown()])),
  v2BotRole: t.Optional(t.Intersect([IamRoleArnSchema, t.Unknown()])),
  migrationStatus: t.Optional(t.Intersect([MigrationStatusSchema, t.Unknown()])),
  migrationStrategy: t.Optional(t.Intersect([MigrationStrategySchema, t.Unknown()])),
  migrationTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  alerts: t.Optional(t.Intersect([MigrationAlertsSchema, t.Unknown()])),
})

export const MigrationSummarySchema = t.Object(
  {
    migrationId: t.Optional(t.Intersect([MigrationIdSchema, t.Unknown()])),
    v1BotName: t.Optional(t.Intersect([BotNameSchema, t.Unknown()])),
    v1BotVersion: t.Optional(t.Intersect([VersionSchema, t.Unknown()])),
    v1BotLocale: t.Optional(t.Intersect([LocaleSchema, t.Unknown()])),
    v2BotId: t.Optional(t.Intersect([V2BotIdSchema, t.Unknown()])),
    v2BotRole: t.Optional(t.Intersect([IamRoleArnSchema, t.Unknown()])),
    migrationStatus: t.Optional(t.Intersect([MigrationStatusSchema, t.Unknown()])),
    migrationStrategy: t.Optional(t.Intersect([MigrationStrategySchema, t.Unknown()])),
    migrationTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description: 'Provides information about migrating a bot from Amazon Lex V1 to Amazon Lex V2.',
  },
)

export const MigrationSummaryListSchema = t.Array(MigrationSummarySchema)

export const GetMigrationsResponseSchema = t.Object({
  migrationSummaries: t.Optional(t.Intersect([MigrationSummaryListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const GetSlotTypeResponseSchema = t.Object(
  {
    name: t.Optional(t.Intersect([SlotTypeNameSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    enumerationValues: t.Optional(t.Intersect([EnumerationValuesSchema, t.Unknown()])),
    lastUpdatedDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    createdDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    version: t.Optional(t.Intersect([VersionSchema, t.Unknown()])),
    checksum: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    valueSelectionStrategy: t.Optional(
      t.Intersect([SlotValueSelectionStrategySchema, t.Unknown()]),
    ),
    parentSlotTypeSignature: t.Optional(
      t.Intersect([CustomOrBuiltinSlotTypeNameSchema, t.Unknown()]),
    ),
    slotTypeConfigurations: t.Optional(t.Intersect([SlotTypeConfigurationsSchema, t.Unknown()])),
  },
  {
    example: {
      version: '$LATEST',
      name: 'DocPizzaCrustType',
      checksum: '210b3d5a-90a3-4b22-ac7e-f50c2c71095f',
      createdDate: 1494359274.403,
      description: 'Available crust types',
      enumerationValues: [{ value: 'thick' }, { value: 'thin' }],
      lastUpdatedDate: 1494359274.403,
    },
  },
)

export const SlotTypeMetadataSchema = t.Object(
  {
    name: t.Optional(t.Intersect([SlotTypeNameSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    lastUpdatedDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    createdDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    version: t.Optional(t.Intersect([VersionSchema, t.Unknown()])),
  },
  { description: 'Provides information about a slot type..' },
)

export const SlotTypeMetadataListSchema = t.Array(SlotTypeMetadataSchema)

export const GetSlotTypeVersionsResponseSchema = t.Object({
  slotTypes: t.Optional(t.Intersect([SlotTypeMetadataListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const GetSlotTypesResponseSchema = t.Object(
  {
    slotTypes: t.Optional(t.Intersect([SlotTypeMetadataListSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  {
    example: {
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
  },
)

export const UtteranceStringSchema = t.String({ minLength: 1, maxLength: 2000 })

export const CountSchema = t.Integer({ maximum: 9007199254740991 })

export const UtteranceDataSchema = t.Object(
  {
    utteranceString: t.Optional(t.Intersect([UtteranceStringSchema, t.Unknown()])),
    count: t.Optional(t.Intersect([CountSchema, t.Unknown()])),
    distinctUsers: t.Optional(t.Intersect([CountSchema, t.Unknown()])),
    firstUtteredDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    lastUtteredDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'Provides information about a single utterance that was made to your bot. ' },
)

export const ListOfUtteranceSchema = t.Array(UtteranceDataSchema)

export const UtteranceListSchema = t.Object(
  {
    botVersion: t.Optional(t.Intersect([VersionSchema, t.Unknown()])),
    utterances: t.Optional(t.Intersect([ListOfUtteranceSchema, t.Unknown()])),
  },
  {
    description:
      'Provides a list of utterances that have been made to a specific version of your bot. The list contains a maximum of 100 utterances.',
  },
)

export const ListsOfUtterancesSchema = t.Array(UtteranceListSchema)

export const GetUtterancesViewResponseSchema = t.Object({
  botName: t.Optional(t.Intersect([BotNameSchema, t.Unknown()])),
  utterances: t.Optional(t.Intersect([ListsOfUtterancesSchema, t.Unknown()])),
})

export const TagKeySchema = t.String({ minLength: 1, maxLength: 128 })

export const TagValueSchema = t.String({ minLength: 0, maxLength: 256 })

export const TagSchema = t.Object(
  {
    key: t.Intersect([TagKeySchema, t.Unknown()]),
    value: t.Intersect([TagValueSchema, t.Unknown()]),
  },
  {
    description:
      'A list of key/value pairs that identify a bot, bot alias, or bot channel. Tag keys and values can consist of Unicode letters, digits, white space, and any of the following symbols: _ . : / = + - @. ',
  },
)

export const TagListSchema = t.Array(TagSchema, { minItems: 0, maxItems: 200 })

export const ListTagsForResourceResponseSchema = t.Object({
  tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
})

export const PutBotResponseSchema = t.Object(
  {
    name: t.Optional(t.Intersect([BotNameSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    intents: t.Optional(t.Intersect([IntentListSchema, t.Unknown()])),
    enableModelImprovements: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    nluIntentConfidenceThreshold: t.Optional(t.Intersect([ConfidenceThresholdSchema, t.Unknown()])),
    clarificationPrompt: t.Optional(t.Intersect([PromptSchema, t.Unknown()])),
    abortStatement: t.Optional(t.Intersect([StatementSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([StatusSchema, t.Unknown()])),
    failureReason: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    lastUpdatedDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    createdDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    idleSessionTTLInSeconds: t.Optional(t.Intersect([SessionTTLSchema, t.Unknown()])),
    voiceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    checksum: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    version: t.Optional(t.Intersect([VersionSchema, t.Unknown()])),
    locale: t.Optional(t.Intersect([LocaleSchema, t.Unknown()])),
    childDirected: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    createVersion: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    detectSentiment: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  {
    example: {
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
  },
)

export const PutBotAliasResponseSchema = t.Object({
  name: t.Optional(t.Intersect([AliasNameSchema, t.Unknown()])),
  description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
  botVersion: t.Optional(t.Intersect([VersionSchema, t.Unknown()])),
  botName: t.Optional(t.Intersect([BotNameSchema, t.Unknown()])),
  lastUpdatedDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  createdDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  checksum: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  conversationLogs: t.Optional(t.Intersect([ConversationLogsResponseSchema, t.Unknown()])),
  tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
})

export const LogSettingsRequestSchema = t.Object(
  {
    logType: t.Intersect([LogTypeSchema, t.Unknown()]),
    destination: t.Intersect([DestinationSchema, t.Unknown()]),
    kmsKeyArn: t.Optional(t.Intersect([KmsKeyArnSchema, t.Unknown()])),
    resourceArn: t.Intersect([ResourceArnSchema, t.Unknown()]),
  },
  {
    description: 'Settings used to configure delivery mode and destination for conversation logs.',
  },
)

export const LogSettingsRequestListSchema = t.Array(LogSettingsRequestSchema)

export const PutIntentResponseSchema = t.Object(
  {
    name: t.Optional(t.Intersect([IntentNameSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    slots: t.Optional(t.Intersect([SlotListSchema, t.Unknown()])),
    sampleUtterances: t.Optional(t.Intersect([IntentUtteranceListSchema, t.Unknown()])),
    confirmationPrompt: t.Optional(t.Intersect([PromptSchema, t.Unknown()])),
    rejectionStatement: t.Optional(t.Intersect([StatementSchema, t.Unknown()])),
    followUpPrompt: t.Optional(t.Intersect([FollowUpPromptSchema, t.Unknown()])),
    conclusionStatement: t.Optional(t.Intersect([StatementSchema, t.Unknown()])),
    dialogCodeHook: t.Optional(t.Intersect([CodeHookSchema, t.Unknown()])),
    fulfillmentActivity: t.Optional(t.Intersect([FulfillmentActivitySchema, t.Unknown()])),
    parentIntentSignature: t.Optional(t.Intersect([BuiltinIntentSignatureSchema, t.Unknown()])),
    lastUpdatedDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    createdDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    version: t.Optional(t.Intersect([VersionSchema, t.Unknown()])),
    checksum: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    createVersion: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    kendraConfiguration: t.Optional(t.Intersect([KendraConfigurationSchema, t.Unknown()])),
    inputContexts: t.Optional(t.Intersect([InputContextListSchema, t.Unknown()])),
    outputContexts: t.Optional(t.Intersect([OutputContextListSchema, t.Unknown()])),
  },
  {
    example: {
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
  },
)

export const PutSlotTypeResponseSchema = t.Object(
  {
    name: t.Optional(t.Intersect([SlotTypeNameSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    enumerationValues: t.Optional(t.Intersect([EnumerationValuesSchema, t.Unknown()])),
    lastUpdatedDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    createdDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    version: t.Optional(t.Intersect([VersionSchema, t.Unknown()])),
    checksum: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    valueSelectionStrategy: t.Optional(
      t.Intersect([SlotValueSelectionStrategySchema, t.Unknown()]),
    ),
    createVersion: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    parentSlotTypeSignature: t.Optional(
      t.Intersect([CustomOrBuiltinSlotTypeNameSchema, t.Unknown()]),
    ),
    slotTypeConfigurations: t.Optional(t.Intersect([SlotTypeConfigurationsSchema, t.Unknown()])),
  },
  {
    example: {
      version: '$LATEST',
      name: 'DocPizzaSauceType',
      checksum: 'cfd00ed1-775d-4357-947c-aca7e73b44ba',
      createdDate: 1494356442.23,
      description: 'Available pizza sauces',
      enumerationValues: [{ value: 'red' }, { value: 'white' }],
      lastUpdatedDate: 1494356442.23,
    },
  },
)

export const StartImportResponseSchema = t.Object({
  name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
  resourceType: t.Optional(t.Intersect([ResourceTypeSchema, t.Unknown()])),
  mergeStrategy: t.Optional(t.Intersect([MergeStrategySchema, t.Unknown()])),
  importId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  importStatus: t.Optional(t.Intersect([ImportStatusSchema, t.Unknown()])),
  tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  createdDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
})

export const StartMigrationResponseSchema = t.Object({
  v1BotName: t.Optional(t.Intersect([BotNameSchema, t.Unknown()])),
  v1BotVersion: t.Optional(t.Intersect([VersionSchema, t.Unknown()])),
  v1BotLocale: t.Optional(t.Intersect([LocaleSchema, t.Unknown()])),
  v2BotId: t.Optional(t.Intersect([V2BotIdSchema, t.Unknown()])),
  v2BotRole: t.Optional(t.Intersect([IamRoleArnSchema, t.Unknown()])),
  migrationId: t.Optional(t.Intersect([MigrationIdSchema, t.Unknown()])),
  migrationStrategy: t.Optional(t.Intersect([MigrationStrategySchema, t.Unknown()])),
  migrationTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
})

export const AccessDeniedExceptionSchema = t.Unknown()

export const TagResourceResponseSchema = t.Object({})

export const UntagResourceResponseSchema = t.Object({})

export const AliasNameOrListAllSchema = t.String({
  pattern: '^(-|^([A-Za-z]_?)+$)$',
  minLength: 1,
  maxLength: 100,
})

export const AmazonResourceNameSchema = t.String({ minLength: 1, maxLength: 1011 })

export const BlobSchema = t.String()

export const BotVersionsSchema = t.Array(VersionSchema, { minItems: 1, maxItems: 5 })

export const ConversationLogsRequestSchema = t.Object(
  {
    logSettings: t.Intersect([LogSettingsRequestListSchema, t.Unknown()]),
    iamRoleArn: t.Intersect([IamRoleArnSchema, t.Unknown()]),
  },
  { description: 'Provides the settings needed for conversation logs.' },
)

export const CreateBotVersionRequestSchema = t.Object(
  { checksum: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { title: 'CreateBotVersionRequest' },
)

export const CreateIntentVersionRequestSchema = t.Object(
  { checksum: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { title: 'CreateIntentVersionRequest' },
)

export const CreateSlotTypeVersionRequestSchema = t.Object(
  { checksum: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { title: 'CreateSlotTypeVersionRequest' },
)

export const DeleteBotAliasRequestSchema = t.Object({}, { title: 'DeleteBotAliasRequest' })

export const DeleteBotChannelAssociationRequestSchema = t.Object(
  {},
  { title: 'DeleteBotChannelAssociationRequest' },
)

export const DeleteBotRequestSchema = t.Object({}, { title: 'DeleteBotRequest' })

export const DeleteBotVersionRequestSchema = t.Object({}, { title: 'DeleteBotVersionRequest' })

export const DeleteIntentRequestSchema = t.Object({}, { title: 'DeleteIntentRequest' })

export const DeleteIntentVersionRequestSchema = t.Object(
  {},
  { title: 'DeleteIntentVersionRequest' },
)

export const DeleteSlotTypeRequestSchema = t.Object({}, { title: 'DeleteSlotTypeRequest' })

export const DeleteSlotTypeVersionRequestSchema = t.Object(
  {},
  { title: 'DeleteSlotTypeVersionRequest' },
)

export const UserIdSchema = t.String({ minLength: 2, maxLength: 100 })

export const DeleteUtterancesRequestSchema = t.Object({}, { title: 'DeleteUtterancesRequest' })

export const GetBotAliasRequestSchema = t.Object({}, { title: 'GetBotAliasRequest' })

export const MaxResultsSchema = t.Integer({ minimum: 1, maximum: 50 })

export const GetBotAliasesRequestSchema = t.Object({}, { title: 'GetBotAliasesRequest' })

export const GetBotChannelAssociationRequestSchema = t.Object(
  {},
  { title: 'GetBotChannelAssociationRequest' },
)

export const GetBotChannelAssociationsRequestSchema = t.Object(
  {},
  { title: 'GetBotChannelAssociationsRequest' },
)

export const GetBotRequestSchema = t.Object({}, { title: 'GetBotRequest' })

export const GetBotVersionsRequestSchema = t.Object({}, { title: 'GetBotVersionsRequest' })

export const GetBotsRequestSchema = t.Object({}, { title: 'GetBotsRequest' })

export const GetBuiltinIntentRequestSchema = t.Object({}, { title: 'GetBuiltinIntentRequest' })

export const GetBuiltinIntentsRequestSchema = t.Object({}, { title: 'GetBuiltinIntentsRequest' })

export const GetBuiltinSlotTypesRequestSchema = t.Object(
  {},
  { title: 'GetBuiltinSlotTypesRequest' },
)

export const GetExportRequestSchema = t.Object({}, { title: 'GetExportRequest' })

export const GetImportRequestSchema = t.Object({}, { title: 'GetImportRequest' })

export const GetIntentRequestSchema = t.Object({}, { title: 'GetIntentRequest' })

export const GetIntentVersionsRequestSchema = t.Object({}, { title: 'GetIntentVersionsRequest' })

export const GetIntentsRequestSchema = t.Object({}, { title: 'GetIntentsRequest' })

export const GetMigrationRequestSchema = t.Object({}, { title: 'GetMigrationRequest' })

export const MigrationSortAttributeSchema = t.UnionEnum(['V1_BOT_NAME', 'MIGRATION_DATE_TIME'], {
  default: undefined,
})

export const SortOrderSchema = t.UnionEnum(['ASCENDING', 'DESCENDING'], { default: undefined })

export const GetMigrationsRequestSchema = t.Object({}, { title: 'GetMigrationsRequest' })

export const GetSlotTypeRequestSchema = t.Object({}, { title: 'GetSlotTypeRequest' })

export const GetSlotTypeVersionsRequestSchema = t.Object(
  {},
  { title: 'GetSlotTypeVersionsRequest' },
)

export const GetSlotTypesRequestSchema = t.Object({}, { title: 'GetSlotTypesRequest' })

export const StatusTypeSchema = t.UnionEnum(['Detected', 'Missed'], { default: undefined })

export const GetUtterancesViewRequestSchema = t.Object({}, { title: 'GetUtterancesViewRequest' })

export const ListTagsForResourceRequestSchema = t.Object(
  {},
  { title: 'ListTagsForResourceRequest' },
)

export const ProcessBehaviorSchema = t.UnionEnum(['SAVE', 'BUILD'], { default: undefined })

export const PutBotAliasRequestSchema = t.Object(
  {
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    botVersion: t.Intersect([VersionSchema, t.Unknown()]),
    checksum: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    conversationLogs: t.Optional(t.Intersect([ConversationLogsRequestSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'PutBotAliasRequest' },
)

export const PutBotRequestSchema = t.Object(
  {
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    intents: t.Optional(t.Intersect([IntentListSchema, t.Unknown()])),
    enableModelImprovements: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    nluIntentConfidenceThreshold: t.Optional(t.Intersect([ConfidenceThresholdSchema, t.Unknown()])),
    clarificationPrompt: t.Optional(t.Intersect([PromptSchema, t.Unknown()])),
    abortStatement: t.Optional(t.Intersect([StatementSchema, t.Unknown()])),
    idleSessionTTLInSeconds: t.Optional(t.Intersect([SessionTTLSchema, t.Unknown()])),
    voiceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    checksum: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    processBehavior: t.Optional(t.Intersect([ProcessBehaviorSchema, t.Unknown()])),
    locale: t.Intersect([LocaleSchema, t.Unknown()]),
    childDirected: t.Intersect([BooleanSchema, t.Unknown()]),
    detectSentiment: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    createVersion: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'PutBotRequest' },
)

export const PutIntentRequestSchema = t.Object(
  {
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    slots: t.Optional(t.Intersect([SlotListSchema, t.Unknown()])),
    sampleUtterances: t.Optional(t.Intersect([IntentUtteranceListSchema, t.Unknown()])),
    confirmationPrompt: t.Optional(t.Intersect([PromptSchema, t.Unknown()])),
    rejectionStatement: t.Optional(t.Intersect([StatementSchema, t.Unknown()])),
    followUpPrompt: t.Optional(t.Intersect([FollowUpPromptSchema, t.Unknown()])),
    conclusionStatement: t.Optional(t.Intersect([StatementSchema, t.Unknown()])),
    dialogCodeHook: t.Optional(t.Intersect([CodeHookSchema, t.Unknown()])),
    fulfillmentActivity: t.Optional(t.Intersect([FulfillmentActivitySchema, t.Unknown()])),
    parentIntentSignature: t.Optional(t.Intersect([BuiltinIntentSignatureSchema, t.Unknown()])),
    checksum: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    createVersion: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    kendraConfiguration: t.Optional(t.Intersect([KendraConfigurationSchema, t.Unknown()])),
    inputContexts: t.Optional(t.Intersect([InputContextListSchema, t.Unknown()])),
    outputContexts: t.Optional(t.Intersect([OutputContextListSchema, t.Unknown()])),
  },
  { title: 'PutIntentRequest' },
)

export const PutSlotTypeRequestSchema = t.Object(
  {
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    enumerationValues: t.Optional(t.Intersect([EnumerationValuesSchema, t.Unknown()])),
    checksum: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    valueSelectionStrategy: t.Optional(
      t.Intersect([SlotValueSelectionStrategySchema, t.Unknown()]),
    ),
    createVersion: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    parentSlotTypeSignature: t.Optional(
      t.Intersect([CustomOrBuiltinSlotTypeNameSchema, t.Unknown()]),
    ),
    slotTypeConfigurations: t.Optional(t.Intersect([SlotTypeConfigurationsSchema, t.Unknown()])),
  },
  { title: 'PutSlotTypeRequest' },
)

export const StartImportRequestSchema = t.Object(
  {
    payload: t.Intersect([BlobSchema, t.Unknown()]),
    resourceType: t.Intersect([ResourceTypeSchema, t.Unknown()]),
    mergeStrategy: t.Intersect([MergeStrategySchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'StartImportRequest' },
)

export const V2BotNameSchema = t.String({
  pattern: '^([0-9a-zA-Z][_-]?)+$',
  minLength: 1,
  maxLength: 100,
})

export const StartMigrationRequestSchema = t.Object(
  {
    v1BotName: t.Intersect([BotNameSchema, t.Unknown()]),
    v1BotVersion: t.Intersect([VersionSchema, t.Unknown()]),
    v2BotName: t.Intersect([V2BotNameSchema, t.Unknown()]),
    v2BotRole: t.Intersect([IamRoleArnSchema, t.Unknown()]),
    migrationStrategy: t.Intersect([MigrationStrategySchema, t.Unknown()]),
  },
  { title: 'StartMigrationRequest' },
)

export const TagKeyListSchema = t.Array(TagKeySchema, { minItems: 0, maxItems: 200 })

export const TagResourceRequestSchema = t.Object(
  { tags: t.Intersect([TagListSchema, t.Unknown()]) },
  { title: 'TagResourceRequest' },
)

export const UntagResourceRequestSchema = t.Object({}, { title: 'UntagResourceRequest' })
