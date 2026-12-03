import { t } from 'elysia'

export const IdSchema = t.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 })

export const BotVersionSchema = t.String({
  pattern: '^(DRAFT|[0-9]+)$',
  minLength: 1,
  maxLength: 5,
})

export const LocaleIdSchema = t.String()

export const ItemIdSchema = t.String({ minLength: 1, maxLength: 32 })

export const ErrorMessageSchema = t.String()

export const ErrorCodeSchema = t.UnionEnum(
  [
    'DUPLICATE_INPUT',
    'RESOURCE_DOES_NOT_EXIST',
    'RESOURCE_ALREADY_EXISTS',
    'INTERNAL_SERVER_FAILURE',
  ],
  { default: undefined },
)

export const FailedCustomVocabularyItemSchema = t.Object(
  {
    itemId: t.Optional(t.Intersect([ItemIdSchema, t.Unknown()])),
    errorMessage: t.Optional(t.Intersect([ErrorMessageSchema, t.Unknown()])),
    errorCode: t.Optional(t.Intersect([ErrorCodeSchema, t.Unknown()])),
  },
  { description: 'The unique failed custom vocabulary item from the custom vocabulary list.' },
)

export const FailedCustomVocabularyItemsSchema = t.Array(FailedCustomVocabularyItemSchema)

export const PhraseSchema = t.String({ minLength: 1, maxLength: 100 })

export const WeightSchema = t.Integer({ minimum: 1, maximum: 3 })

export const CustomVocabularyItemSchema = t.Object(
  {
    itemId: t.Intersect([ItemIdSchema, t.Unknown()]),
    phrase: t.Intersect([PhraseSchema, t.Unknown()]),
    weight: t.Optional(t.Intersect([WeightSchema, t.Unknown()])),
    displayAs: t.Optional(t.Intersect([PhraseSchema, t.Unknown()])),
  },
  { description: 'The unique custom vocabulary item from the custom vocabulary list.' },
)

export const CustomVocabularyItemsSchema = t.Array(CustomVocabularyItemSchema)

export const BatchCreateCustomVocabularyItemResponseSchema = t.Object({
  botId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  botVersion: t.Optional(t.Intersect([BotVersionSchema, t.Unknown()])),
  localeId: t.Optional(t.Intersect([LocaleIdSchema, t.Unknown()])),
  errors: t.Optional(t.Intersect([FailedCustomVocabularyItemsSchema, t.Unknown()])),
  resources: t.Optional(t.Intersect([CustomVocabularyItemsSchema, t.Unknown()])),
})

export const NewCustomVocabularyItemSchema = t.Object(
  {
    phrase: t.Intersect([PhraseSchema, t.Unknown()]),
    weight: t.Optional(t.Intersect([WeightSchema, t.Unknown()])),
    displayAs: t.Optional(t.Intersect([PhraseSchema, t.Unknown()])),
  },
  { description: 'The new custom vocabulary item from the custom vocabulary list.' },
)

export const ThrottlingExceptionSchema = t.Unknown()

export const ServiceQuotaExceededExceptionSchema = t.Unknown()

export const ValidationExceptionSchema = t.Unknown()

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const InternalServerExceptionSchema = t.Unknown()

export const BatchDeleteCustomVocabularyItemResponseSchema = t.Object({
  botId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  botVersion: t.Optional(t.Intersect([BotVersionSchema, t.Unknown()])),
  localeId: t.Optional(t.Intersect([LocaleIdSchema, t.Unknown()])),
  errors: t.Optional(t.Intersect([FailedCustomVocabularyItemsSchema, t.Unknown()])),
  resources: t.Optional(t.Intersect([CustomVocabularyItemsSchema, t.Unknown()])),
})

export const CustomVocabularyEntryIdSchema = t.Object(
  { itemId: t.Intersect([ItemIdSchema, t.Unknown()]) },
  { description: 'The unique entry identifier for the custom vocabulary items.' },
)

export const BatchUpdateCustomVocabularyItemResponseSchema = t.Object({
  botId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  botVersion: t.Optional(t.Intersect([BotVersionSchema, t.Unknown()])),
  localeId: t.Optional(t.Intersect([LocaleIdSchema, t.Unknown()])),
  errors: t.Optional(t.Intersect([FailedCustomVocabularyItemsSchema, t.Unknown()])),
  resources: t.Optional(t.Intersect([CustomVocabularyItemsSchema, t.Unknown()])),
})

export const DraftBotVersionSchema = t.String({ pattern: '^DRAFT$', minLength: 5, maxLength: 5 })

export const BotLocaleStatusSchema = t.UnionEnum(
  [
    'Creating',
    'Building',
    'Built',
    'ReadyExpressTesting',
    'Failed',
    'Deleting',
    'NotBuilt',
    'Importing',
    'Processing',
  ],
  { default: undefined },
)

export const TimestampSchema = t.Date()

export const BuildBotLocaleResponseSchema = t.Object({
  botId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  botVersion: t.Optional(t.Intersect([DraftBotVersionSchema, t.Unknown()])),
  localeId: t.Optional(t.Intersect([LocaleIdSchema, t.Unknown()])),
  botLocaleStatus: t.Optional(t.Intersect([BotLocaleStatusSchema, t.Unknown()])),
  lastBuildSubmittedDateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
})

export const PreconditionFailedExceptionSchema = t.Unknown()

export const ConflictExceptionSchema = t.Unknown()

export const NameSchema = t.String({
  pattern: '^([0-9a-zA-Z][_-]?)+$',
  minLength: 1,
  maxLength: 100,
})

export const DescriptionSchema = t.String({ minLength: 0, maxLength: 200 })

export const RoleArnSchema = t.String({
  pattern: '^arn:aws:iam::[0-9]{12}:role/.*$',
  minLength: 32,
  maxLength: 2048,
})

export const ChildDirectedSchema = t.Boolean()

export const DataPrivacySchema = t.Object(
  { childDirected: t.Intersect([ChildDirectedSchema, t.Unknown()]) },
  {
    description:
      'By default, data stored by Amazon Lex is encrypted. The <code>DataPrivacy</code> structure provides settings that determine how Amazon Lex handles special cases of securing the data for your bot. ',
  },
)

export const SessionTTLSchema = t.Integer({ minimum: 60, maximum: 86400 })

export const BotStatusSchema = t.UnionEnum(
  [
    'Creating',
    'Available',
    'Inactive',
    'Deleting',
    'Failed',
    'Versioning',
    'Importing',
    'Updating',
  ],
  { default: undefined },
)

export const TagValueSchema = t.String({ minLength: 0, maxLength: 256 })

export const TagMapSchema = t.Record(t.String(), TagValueSchema, {
  minProperties: 0,
  maxProperties: 200,
})

export const BotTypeSchema = t.UnionEnum(['Bot', 'BotNetwork'], { default: undefined })

export const BotAliasIdSchema = t.String({
  pattern: '^(\\bTSTALIASID\\b|[0-9a-zA-Z]+)$',
  minLength: 10,
  maxLength: 10,
})

export const BotAliasNameSchema = t.String({
  pattern: '^(\\bAmazonLexTestAlias\\b|[0-9a-zA-Z][_-]?)+$',
  minLength: 1,
  maxLength: 100,
})

export const BotMemberSchema = t.Object(
  {
    botMemberId: t.Intersect([IdSchema, t.Unknown()]),
    botMemberName: t.Intersect([NameSchema, t.Unknown()]),
    botMemberAliasId: t.Intersect([BotAliasIdSchema, t.Unknown()]),
    botMemberAliasName: t.Intersect([BotAliasNameSchema, t.Unknown()]),
    botMemberVersion: t.Intersect([BotVersionSchema, t.Unknown()]),
  },
  { description: 'A bot that is a member of a network of bots.' },
)

export const BotMembersSchema = t.Array(BotMemberSchema, { minItems: 0, maxItems: 10 })

export const CreateBotResponseSchema = t.Object({
  botId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  botName: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
  description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
  roleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
  dataPrivacy: t.Optional(t.Intersect([DataPrivacySchema, t.Unknown()])),
  idleSessionTTLInSeconds: t.Optional(t.Intersect([SessionTTLSchema, t.Unknown()])),
  botStatus: t.Optional(t.Intersect([BotStatusSchema, t.Unknown()])),
  creationDateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  botTags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  testBotAliasTags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  botType: t.Optional(t.Intersect([BotTypeSchema, t.Unknown()])),
  botMembers: t.Optional(t.Intersect([BotMembersSchema, t.Unknown()])),
})

export const NumericalBotVersionSchema = t.String({
  pattern: '^[0-9]+$',
  minLength: 1,
  maxLength: 5,
})

export const BooleanSchema = t.Boolean()

export const LambdaARNSchema = t.String({
  pattern:
    'arn:aws:lambda:[a-z]+-[a-z]+-[0-9]:[0-9]{12}:function:[a-zA-Z0-9-_]+(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})?(:[a-zA-Z0-9-_]+)?',
  minLength: 20,
  maxLength: 2048,
})

export const CodeHookInterfaceVersionSchema = t.String({ minLength: 1, maxLength: 5 })

export const LambdaCodeHookSchema = t.Object(
  {
    lambdaARN: t.Intersect([LambdaARNSchema, t.Unknown()]),
    codeHookInterfaceVersion: t.Intersect([CodeHookInterfaceVersionSchema, t.Unknown()]),
  },
  {
    description:
      "Specifies a Lambda function that verifies requests to a bot or fulfills the user's request to a bot.",
  },
)

export const CodeHookSpecificationSchema = t.Object(
  { lambdaCodeHook: LambdaCodeHookSchema },
  {
    description:
      'Contains information about code hooks that Amazon Lex calls during a conversation.',
  },
)

export const BotAliasLocaleSettingsSchema = t.Object(
  {
    enabled: t.Intersect([BooleanSchema, t.Unknown()]),
    codeHookSpecification: t.Optional(t.Intersect([CodeHookSpecificationSchema, t.Unknown()])),
  },
  {
    description:
      "Specifies settings that are unique to a locale. For example, you can use different Lambda function depending on the bot's locale.",
  },
)

export const BotAliasLocaleSettingsMapSchema = t.Record(t.String(), BotAliasLocaleSettingsSchema, {
  minProperties: 1,
})

export const CloudWatchLogGroupArnSchema = t.String({
  pattern:
    '^arn:[\\w\\-]+:logs:[\\w\\-]+:[\\d]{12}:log-group:[\\.\\-_/#A-Za-z0-9]{1,512}(?::\\*)?$',
  minLength: 1,
  maxLength: 2048,
})

export const LogPrefixSchema = t.String({ maxLength: 1024 })

export const CloudWatchLogGroupLogDestinationSchema = t.Object(
  {
    cloudWatchLogGroupArn: t.Intersect([CloudWatchLogGroupArnSchema, t.Unknown()]),
    logPrefix: t.Intersect([LogPrefixSchema, t.Unknown()]),
  },
  {
    description:
      'The Amazon CloudWatch Logs log group where the text and metadata logs are delivered. The log group must exist before you enable logging.',
  },
)

export const TextLogDestinationSchema = t.Object(
  { cloudWatch: t.Intersect([CloudWatchLogGroupLogDestinationSchema, t.Unknown()]) },
  {
    description:
      'Defines the Amazon CloudWatch Logs destination log group for conversation text logs.',
  },
)

export const TextLogSettingSchema = t.Object(
  { enabled: t.Intersect([BooleanSchema, t.Unknown()]), destination: TextLogDestinationSchema },
  { description: 'Defines settings to enable text conversation logs.' },
)

export const TextLogSettingsListSchema = t.Array(TextLogSettingSchema, { minItems: 1, maxItems: 1 })

export const KmsKeyArnSchema = t.String({
  pattern:
    '^arn:[\\w\\-]+:kms:[\\w\\-]+:[\\d]{12}:(?:key\\/[\\w\\-]+|alias\\/[a-zA-Z0-9:\\/_\\-]{1,256})$',
  minLength: 20,
  maxLength: 2048,
})

export const S3BucketArnSchema = t.String({
  pattern: '^arn:[\\w\\-]+:s3:::[a-z0-9][\\.\\-a-z0-9]{1,61}[a-z0-9]$',
  minLength: 1,
  maxLength: 2048,
})

export const S3BucketLogDestinationSchema = t.Object(
  {
    kmsKeyArn: t.Optional(t.Intersect([KmsKeyArnSchema, t.Unknown()])),
    s3BucketArn: t.Intersect([S3BucketArnSchema, t.Unknown()]),
    logPrefix: t.Intersect([LogPrefixSchema, t.Unknown()]),
  },
  { description: 'Specifies an Amazon S3 bucket for logging audio conversations' },
)

export const AudioLogDestinationSchema = t.Object(
  { s3Bucket: t.Intersect([S3BucketLogDestinationSchema, t.Unknown()]) },
  {
    description:
      'The location of audio log files collected when conversation logging is enabled for a bot.',
  },
)

export const AudioLogSettingSchema = t.Object(
  { enabled: t.Intersect([BooleanSchema, t.Unknown()]), destination: AudioLogDestinationSchema },
  {
    description:
      'Settings for logging audio of conversations between Amazon Lex and a user. You specify whether to log audio and the Amazon S3 bucket where the audio file is stored.',
  },
)

export const AudioLogSettingsListSchema = t.Array(AudioLogSettingSchema, {
  minItems: 1,
  maxItems: 1,
})

export const ConversationLogSettingsSchema = t.Object(
  {
    textLogSettings: t.Optional(t.Intersect([TextLogSettingsListSchema, t.Unknown()])),
    audioLogSettings: t.Optional(t.Intersect([AudioLogSettingsListSchema, t.Unknown()])),
  },
  {
    description:
      'Configures conversation logging that saves audio, text, and metadata for the conversations with your users.',
  },
)

export const SentimentAnalysisSettingsSchema = t.Object(
  { detectSentiment: t.Intersect([BooleanSchema, t.Unknown()]) },
  {
    description:
      'Determines whether Amazon Lex will use Amazon Comprehend to detect the sentiment of user utterances.',
  },
)

export const BotAliasStatusSchema = t.UnionEnum(['Creating', 'Available', 'Deleting', 'Failed'], {
  default: undefined,
})

export const CreateBotAliasResponseSchema = t.Object({
  botAliasId: t.Optional(t.Intersect([BotAliasIdSchema, t.Unknown()])),
  botAliasName: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
  description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
  botVersion: t.Optional(t.Intersect([NumericalBotVersionSchema, t.Unknown()])),
  botAliasLocaleSettings: t.Optional(t.Intersect([BotAliasLocaleSettingsMapSchema, t.Unknown()])),
  conversationLogSettings: t.Optional(t.Intersect([ConversationLogSettingsSchema, t.Unknown()])),
  sentimentAnalysisSettings: t.Optional(SentimentAnalysisSettingsSchema),
  botAliasStatus: t.Optional(t.Intersect([BotAliasStatusSchema, t.Unknown()])),
  botId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  creationDateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
})

export const LocaleNameSchema = t.String()

export const ConfidenceThresholdSchema = t.Number({ format: 'double', minimum: 0, maximum: 1 })

export const VoiceIdSchema = t.String()

export const VoiceEngineSchema = t.UnionEnum(['standard', 'neural'], { default: undefined })

export const VoiceSettingsSchema = t.Object(
  {
    voiceId: t.Intersect([VoiceIdSchema, t.Unknown()]),
    engine: t.Optional(t.Intersect([VoiceEngineSchema, t.Unknown()])),
  },
  { description: 'Defines settings for using an Amazon Polly voice to communicate with a user.' },
)

export const CreateBotLocaleResponseSchema = t.Object({
  botId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  botVersion: t.Optional(t.Intersect([DraftBotVersionSchema, t.Unknown()])),
  localeName: t.Optional(t.Intersect([LocaleNameSchema, t.Unknown()])),
  localeId: t.Optional(t.Intersect([LocaleIdSchema, t.Unknown()])),
  description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
  nluIntentConfidenceThreshold: t.Optional(t.Intersect([ConfidenceThresholdSchema, t.Unknown()])),
  voiceSettings: t.Optional(t.Intersect([VoiceSettingsSchema, t.Unknown()])),
  botLocaleStatus: t.Optional(t.Intersect([BotLocaleStatusSchema, t.Unknown()])),
  creationDateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
})

export const BotVersionLocaleDetailsSchema = t.Object(
  { sourceBotVersion: t.Intersect([BotVersionSchema, t.Unknown()]) },
  { description: 'The version of a bot used for a bot locale.' },
)

export const BotVersionLocaleSpecificationSchema = t.Record(
  t.String(),
  BotVersionLocaleDetailsSchema,
  { minProperties: 1 },
)

export const CreateBotVersionResponseSchema = t.Object({
  botId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
  botVersion: t.Optional(t.Intersect([NumericalBotVersionSchema, t.Unknown()])),
  botVersionLocaleSpecification: t.Optional(
    t.Intersect([BotVersionLocaleSpecificationSchema, t.Unknown()]),
  ),
  botStatus: t.Optional(t.Intersect([BotStatusSchema, t.Unknown()])),
  creationDateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
})

export const BotExportSpecificationSchema = t.Object(
  {
    botId: t.Intersect([IdSchema, t.Unknown()]),
    botVersion: t.Intersect([BotVersionSchema, t.Unknown()]),
  },
  { description: 'Provides the identity of a the bot that was exported.' },
)

export const BotLocaleExportSpecificationSchema = t.Object(
  {
    botId: t.Intersect([IdSchema, t.Unknown()]),
    botVersion: t.Intersect([BotVersionSchema, t.Unknown()]),
    localeId: t.Intersect([LocaleIdSchema, t.Unknown()]),
  },
  { description: 'Provides the bot locale parameters required for exporting a bot locale.' },
)

export const CustomVocabularyExportSpecificationSchema = t.Object(
  {
    botId: t.Intersect([IdSchema, t.Unknown()]),
    botVersion: t.Intersect([BotVersionSchema, t.Unknown()]),
    localeId: t.Intersect([LocaleIdSchema, t.Unknown()]),
  },
  { description: 'Provides the parameters required for exporting a custom vocabulary.' },
)

export const ExportResourceSpecificationSchema = t.Object(
  {
    botExportSpecification: t.Optional(t.Intersect([BotExportSpecificationSchema, t.Unknown()])),
    botLocaleExportSpecification: t.Optional(
      t.Intersect([BotLocaleExportSpecificationSchema, t.Unknown()]),
    ),
    customVocabularyExportSpecification: t.Optional(
      t.Intersect([CustomVocabularyExportSpecificationSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Provides information about the bot or bot locale that you want to export. You can specify the <code>botExportSpecification</code> or the <code>botLocaleExportSpecification</code>, but not both.',
  },
)

export const ImportExportFileFormatSchema = t.UnionEnum(['LexJson', 'TSV'], { default: undefined })

export const ExportStatusSchema = t.UnionEnum(['InProgress', 'Completed', 'Failed', 'Deleting'], {
  default: undefined,
})

export const CreateExportResponseSchema = t.Object({
  exportId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  resourceSpecification: t.Optional(t.Intersect([ExportResourceSpecificationSchema, t.Unknown()])),
  fileFormat: t.Optional(t.Intersect([ImportExportFileFormatSchema, t.Unknown()])),
  exportStatus: t.Optional(t.Intersect([ExportStatusSchema, t.Unknown()])),
  creationDateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
})

export const IntentSignatureSchema = t.String()

export const UtteranceSchema = t.String()

export const SampleUtteranceSchema = t.Object(
  { utterance: t.Intersect([UtteranceSchema, t.Unknown()]) },
  {
    description:
      'A sample utterance that invokes an intent or respond to a slot elicitation prompt.',
  },
)

export const SampleUtterancesListSchema = t.Array(SampleUtteranceSchema)

export const DialogCodeHookSettingsSchema = t.Object(
  { enabled: t.Intersect([BooleanSchema, t.Unknown()]) },
  {
    description:
      'Settings that determine the Lambda function that Amazon Lex uses for processing user responses.',
  },
)

export const PlainTextMessageValueSchema = t.String({ minLength: 1, maxLength: 1000 })

export const PlainTextMessageSchema = t.Object(
  { value: t.Intersect([PlainTextMessageValueSchema, t.Unknown()]) },
  { description: 'Defines an ASCII text message to send to the user.' },
)

export const CustomPayloadValueSchema = t.String({ minLength: 1, maxLength: 1000 })

export const CustomPayloadSchema = t.Object(
  { value: t.Intersect([CustomPayloadValueSchema, t.Unknown()]) },
  {
    description:
      'A custom response string that Amazon Lex sends to your application. You define the content and structure the string.',
  },
)

export const SSMLMessageValueSchema = t.String({ minLength: 1, maxLength: 1000 })

export const SSMLMessageSchema = t.Object(
  { value: t.Intersect([SSMLMessageValueSchema, t.Unknown()]) },
  { description: 'Defines a Speech Synthesis Markup Language (SSML) prompt.' },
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
  {
    description:
      'Describes a button to use on a response card used to gather slot values from a user.',
  },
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
    plainTextMessage: t.Optional(t.Intersect([PlainTextMessageSchema, t.Unknown()])),
    customPayload: t.Optional(t.Intersect([CustomPayloadSchema, t.Unknown()])),
    ssmlMessage: t.Optional(t.Intersect([SSMLMessageSchema, t.Unknown()])),
    imageResponseCard: t.Optional(t.Intersect([ImageResponseCardSchema, t.Unknown()])),
  },
  { description: "The object that provides message text and it's type." },
)

export const MessageVariationsListSchema = t.Array(MessageSchema, { minItems: 0, maxItems: 2 })

export const MessageGroupSchema = t.Object(
  {
    message: t.Intersect([MessageSchema, t.Unknown()]),
    variations: t.Optional(t.Intersect([MessageVariationsListSchema, t.Unknown()])),
  },
  { description: 'Provides one or more messages that Amazon Lex should send to the user.' },
)

export const MessageGroupsListSchema = t.Array(MessageGroupSchema, { minItems: 1, maxItems: 5 })

export const BoxedBooleanSchema = t.Boolean()

export const ResponseSpecificationSchema = t.Object(
  {
    messageGroups: t.Intersect([MessageGroupsListSchema, t.Unknown()]),
    allowInterrupt: t.Optional(t.Intersect([BoxedBooleanSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies a list of message groups that Amazon Lex uses to respond the user input.',
  },
)

export const DialogActionTypeSchema = t.UnionEnum(
  [
    'ElicitIntent',
    'StartIntent',
    'ElicitSlot',
    'EvaluateConditional',
    'InvokeDialogCodeHook',
    'ConfirmIntent',
    'FulfillIntent',
    'CloseIntent',
    'EndConversation',
  ],
  { default: undefined },
)

export const DialogActionSchema = t.Object(
  {
    type: t.Intersect([DialogActionTypeSchema, t.Unknown()]),
    slotToElicit: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    suppressNextMessage: t.Optional(t.Intersect([BoxedBooleanSchema, t.Unknown()])),
  },
  {
    description:
      ' Defines the action that the bot executes at runtime when the conversation reaches this step.',
  },
)

export const NonEmptyStringSchema = t.String({ minLength: 1 })

export const SlotValueSchema = t.Object(
  { interpretedValue: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])) },
  { description: 'The value to set in a slot.' },
)

export const SlotValueOverrideSchema = t.Recursive((Self) =>
  t.Object(
    {
      value: t.Optional(t.Intersect([SlotValueSchema, t.Unknown()])),
      values: t.Optional(t.Intersect([t.Array(Self), t.Unknown()])),
    },
    {
      description:
        'The slot values that Amazon Lex uses when it sets slot values in a dialog step.',
    },
  ),
)

export const SlotValuesSchema = t.Array(SlotValueOverrideSchema)

export const SlotValueOverrideMapSchema = t.Record(t.String(), SlotValueOverrideSchema)

export const IntentOverrideSchema = t.Object(
  {
    name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    slots: t.Optional(t.Intersect([SlotValueOverrideMapSchema, t.Unknown()])),
  },
  { description: 'Override settings to configure the intent state.' },
)

export const StringSchema = t.String()

export const StringMapSchema = t.Record(t.String(), StringSchema)

export const DialogStateSchema = t.Object(
  {
    dialogAction: t.Optional(DialogActionSchema),
    intent: t.Optional(IntentOverrideSchema),
    sessionAttributes: t.Optional(t.Intersect([StringMapSchema, t.Unknown()])),
  },
  { description: 'The current state of the conversation with the user.' },
)

export const ConditionExpressionSchema = t.String({ minLength: 1, maxLength: 1024 })

export const ConditionSchema = t.Object(
  { expressionString: t.Intersect([ConditionExpressionSchema, t.Unknown()]) },
  { description: 'Provides an expression that evaluates to true or false. ' },
)

export const ConditionalBranchSchema = t.Object(
  {
    name: t.Intersect([NameSchema, t.Unknown()]),
    condition: t.Intersect([ConditionSchema, t.Unknown()]),
    nextStep: t.Intersect([DialogStateSchema, t.Unknown()]),
    response: t.Optional(ResponseSpecificationSchema),
  },
  { description: 'A set of actions that Amazon Lex should run if the condition is matched.' },
)

export const ConditionalBranchesSchema = t.Array(ConditionalBranchSchema, {
  minItems: 1,
  maxItems: 4,
})

export const DefaultConditionalBranchSchema = t.Object(
  {
    nextStep: t.Optional(t.Intersect([DialogStateSchema, t.Unknown()])),
    response: t.Optional(ResponseSpecificationSchema),
  },
  {
    description:
      'A set of actions that Amazon Lex should run if none of the other conditions are met.',
  },
)

export const ConditionalSpecificationSchema = t.Object(
  {
    active: t.Intersect([BoxedBooleanSchema, t.Unknown()]),
    conditionalBranches: t.Intersect([ConditionalBranchesSchema, t.Unknown()]),
    defaultBranch: t.Intersect([DefaultConditionalBranchSchema, t.Unknown()]),
  },
  {
    description:
      'Provides a list of conditional branches. Branches are evaluated in the order that they are entered in the list. The first branch with a condition that evaluates to true is executed. The last branch in the list is the default branch. The default branch should not have any condition expression. The default branch is executed if no other branch has a matching condition.',
  },
)

export const PostFulfillmentStatusSpecificationSchema = t.Object(
  {
    successResponse: t.Optional(ResponseSpecificationSchema),
    failureResponse: t.Optional(ResponseSpecificationSchema),
    timeoutResponse: t.Optional(ResponseSpecificationSchema),
    successNextStep: t.Optional(t.Intersect([DialogStateSchema, t.Unknown()])),
    successConditional: t.Optional(t.Intersect([ConditionalSpecificationSchema, t.Unknown()])),
    failureNextStep: t.Optional(t.Intersect([DialogStateSchema, t.Unknown()])),
    failureConditional: t.Optional(t.Intersect([ConditionalSpecificationSchema, t.Unknown()])),
    timeoutNextStep: t.Optional(t.Intersect([DialogStateSchema, t.Unknown()])),
    timeoutConditional: t.Optional(t.Intersect([ConditionalSpecificationSchema, t.Unknown()])),
  },
  {
    description:
      'Provides a setting that determines whether the post-fulfillment response is sent to the user. For more information, see <a href="https://docs.aws.amazon.com/lexv2/latest/dg/streaming-progress.html#progress-complete">https://docs.aws.amazon.com/lexv2/latest/dg/streaming-progress.html#progress-complete</a> ',
  },
)

export const FulfillmentStartResponseDelaySchema = t.Integer({ minimum: 1, maximum: 900 })

export const FulfillmentStartResponseSpecificationSchema = t.Object(
  {
    delayInSeconds: t.Intersect([FulfillmentStartResponseDelaySchema, t.Unknown()]),
    messageGroups: t.Intersect([MessageGroupsListSchema, t.Unknown()]),
    allowInterrupt: t.Optional(t.Intersect([BoxedBooleanSchema, t.Unknown()])),
  },
  {
    description:
      'Provides settings for a message that is sent to the user when a fulfillment Lambda function starts running.',
  },
)

export const FulfillmentUpdateResponseFrequencySchema = t.Integer({ minimum: 1, maximum: 900 })

export const FulfillmentUpdateResponseSpecificationSchema = t.Object(
  {
    frequencyInSeconds: t.Intersect([FulfillmentUpdateResponseFrequencySchema, t.Unknown()]),
    messageGroups: t.Intersect([MessageGroupsListSchema, t.Unknown()]),
    allowInterrupt: t.Optional(t.Intersect([BoxedBooleanSchema, t.Unknown()])),
  },
  {
    description:
      'Provides settings for a message that is sent periodically to the user while a fulfillment Lambda function is running.',
  },
)

export const FulfillmentTimeoutSchema = t.Integer({ minimum: 1, maximum: 900 })

export const FulfillmentUpdatesSpecificationSchema = t.Object(
  {
    active: t.Intersect([BoxedBooleanSchema, t.Unknown()]),
    startResponse: t.Optional(
      t.Intersect([FulfillmentStartResponseSpecificationSchema, t.Unknown()]),
    ),
    updateResponse: t.Optional(
      t.Intersect([FulfillmentUpdateResponseSpecificationSchema, t.Unknown()]),
    ),
    timeoutInSeconds: t.Optional(t.Intersect([FulfillmentTimeoutSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information for updating the user on the progress of fulfilling an intent.',
  },
)

export const FulfillmentCodeHookSettingsSchema = t.Object(
  {
    enabled: t.Intersect([BooleanSchema, t.Unknown()]),
    postFulfillmentStatusSpecification: t.Optional(
      t.Intersect([PostFulfillmentStatusSpecificationSchema, t.Unknown()]),
    ),
    fulfillmentUpdatesSpecification: t.Optional(
      t.Intersect([FulfillmentUpdatesSpecificationSchema, t.Unknown()]),
    ),
    active: t.Optional(t.Intersect([BoxedBooleanSchema, t.Unknown()])),
  },
  { description: 'Determines if a Lambda function should be invoked for a specific intent.' },
)

export const PromptMaxRetriesSchema = t.Integer({ minimum: 0, maximum: 5 })

export const MessageSelectionStrategySchema = t.UnionEnum(['Random', 'Ordered'], {
  default: undefined,
})

export const AllowedInputTypesSchema = t.Object(
  {
    allowAudioInput: t.Intersect([BoxedBooleanSchema, t.Unknown()]),
    allowDTMFInput: t.Intersect([BoxedBooleanSchema, t.Unknown()]),
  },
  { description: 'Specifies the allowed input types.' },
)

export const TimeInMilliSecondsSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const AudioSpecificationSchema = t.Object(
  {
    maxLengthMs: t.Intersect([TimeInMilliSecondsSchema, t.Unknown()]),
    endTimeoutMs: t.Intersect([TimeInMilliSecondsSchema, t.Unknown()]),
  },
  { description: 'Specifies the audio input specifications.' },
)

export const MaxUtteranceDigitsSchema = t.Integer({ minimum: 1, maximum: 1024 })

export const DTMFCharacterSchema = t.String({ pattern: '^[A-D0-9#*]{1}$' })

export const DTMFSpecificationSchema = t.Object(
  {
    maxLength: t.Intersect([MaxUtteranceDigitsSchema, t.Unknown()]),
    endTimeoutMs: t.Intersect([TimeInMilliSecondsSchema, t.Unknown()]),
    deletionCharacter: t.Intersect([DTMFCharacterSchema, t.Unknown()]),
    endCharacter: t.Intersect([DTMFCharacterSchema, t.Unknown()]),
  },
  { description: 'Specifies the DTMF input specifications.' },
)

export const AudioAndDTMFInputSpecificationSchema = t.Object(
  {
    startTimeoutMs: t.Intersect([TimeInMilliSecondsSchema, t.Unknown()]),
    audioSpecification: t.Optional(t.Intersect([AudioSpecificationSchema, t.Unknown()])),
    dtmfSpecification: t.Optional(t.Intersect([DTMFSpecificationSchema, t.Unknown()])),
  },
  { description: 'Specifies the audio and DTMF input specification.' },
)

export const TextInputSpecificationSchema = t.Object(
  { startTimeoutMs: t.Intersect([TimeInMilliSecondsSchema, t.Unknown()]) },
  { description: 'Specifies the text input specifications.' },
)

export const PromptAttemptSpecificationSchema = t.Object(
  {
    allowInterrupt: t.Optional(t.Intersect([BoxedBooleanSchema, t.Unknown()])),
    allowedInputTypes: t.Intersect([AllowedInputTypesSchema, t.Unknown()]),
    audioAndDTMFInputSpecification: t.Optional(
      t.Intersect([AudioAndDTMFInputSpecificationSchema, t.Unknown()]),
    ),
    textInputSpecification: t.Optional(t.Intersect([TextInputSpecificationSchema, t.Unknown()])),
  },
  { description: 'Specifies the settings on a prompt attempt.' },
)

export const PromptAttemptsSpecificationMapSchema = t.Record(
  t.String(),
  PromptAttemptSpecificationSchema,
)

export const PromptSpecificationSchema = t.Object(
  {
    messageGroups: t.Intersect([MessageGroupsListSchema, t.Unknown()]),
    maxRetries: t.Intersect([PromptMaxRetriesSchema, t.Unknown()]),
    allowInterrupt: t.Optional(t.Intersect([BoxedBooleanSchema, t.Unknown()])),
    messageSelectionStrategy: t.Optional(
      t.Intersect([MessageSelectionStrategySchema, t.Unknown()]),
    ),
    promptAttemptsSpecification: t.Optional(
      t.Intersect([PromptAttemptsSpecificationMapSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Specifies a list of message groups that Amazon Lex sends to a user to elicit a response.',
  },
)

export const PostDialogCodeHookInvocationSpecificationSchema = t.Object(
  {
    successResponse: t.Optional(ResponseSpecificationSchema),
    successNextStep: t.Optional(t.Intersect([DialogStateSchema, t.Unknown()])),
    successConditional: t.Optional(t.Intersect([ConditionalSpecificationSchema, t.Unknown()])),
    failureResponse: t.Optional(ResponseSpecificationSchema),
    failureNextStep: t.Optional(t.Intersect([DialogStateSchema, t.Unknown()])),
    failureConditional: t.Optional(t.Intersect([ConditionalSpecificationSchema, t.Unknown()])),
    timeoutResponse: t.Optional(ResponseSpecificationSchema),
    timeoutNextStep: t.Optional(t.Intersect([DialogStateSchema, t.Unknown()])),
    timeoutConditional: t.Optional(t.Intersect([ConditionalSpecificationSchema, t.Unknown()])),
  },
  { description: 'Specifies next steps to run after the dialog code hook finishes.' },
)

export const DialogCodeHookInvocationSettingSchema = t.Object(
  {
    enableCodeHookInvocation: t.Intersect([BoxedBooleanSchema, t.Unknown()]),
    active: t.Intersect([BoxedBooleanSchema, t.Unknown()]),
    invocationLabel: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    postCodeHookSpecification: t.Intersect([
      PostDialogCodeHookInvocationSpecificationSchema,
      t.Unknown(),
    ]),
  },
  {
    description:
      ' Settings that specify the dialog code hook that is called by Amazon Lex at a step of the conversation. ',
  },
)

export const ElicitationCodeHookInvocationSettingSchema = t.Object(
  {
    enableCodeHookInvocation: t.Intersect([BoxedBooleanSchema, t.Unknown()]),
    invocationLabel: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
  },
  {
    description:
      'Settings that specify the dialog code hook that is called by Amazon Lex between eliciting slot values.',
  },
)

export const IntentConfirmationSettingSchema = t.Object(
  {
    promptSpecification: t.Intersect([PromptSpecificationSchema, t.Unknown()]),
    declinationResponse: t.Optional(t.Intersect([ResponseSpecificationSchema, t.Unknown()])),
    active: t.Optional(t.Intersect([BoxedBooleanSchema, t.Unknown()])),
    confirmationResponse: t.Optional(ResponseSpecificationSchema),
    confirmationNextStep: t.Optional(t.Intersect([DialogStateSchema, t.Unknown()])),
    confirmationConditional: t.Optional(t.Intersect([ConditionalSpecificationSchema, t.Unknown()])),
    declinationNextStep: t.Optional(t.Intersect([DialogStateSchema, t.Unknown()])),
    declinationConditional: t.Optional(t.Intersect([ConditionalSpecificationSchema, t.Unknown()])),
    failureResponse: t.Optional(ResponseSpecificationSchema),
    failureNextStep: t.Optional(t.Intersect([DialogStateSchema, t.Unknown()])),
    failureConditional: t.Optional(ConditionalSpecificationSchema),
    codeHook: t.Optional(t.Intersect([DialogCodeHookInvocationSettingSchema, t.Unknown()])),
    elicitationCodeHook: t.Optional(
      t.Intersect([ElicitationCodeHookInvocationSettingSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Provides a prompt for making sure that the user is ready for the intent to be fulfilled.',
  },
)

export const IntentClosingSettingSchema = t.Object(
  {
    closingResponse: t.Optional(t.Intersect([ResponseSpecificationSchema, t.Unknown()])),
    active: t.Optional(t.Intersect([BoxedBooleanSchema, t.Unknown()])),
    nextStep: t.Optional(t.Intersect([DialogStateSchema, t.Unknown()])),
    conditional: t.Optional(t.Intersect([ConditionalSpecificationSchema, t.Unknown()])),
  },
  {
    description:
      'Provides a statement the Amazon Lex conveys to the user when the intent is successfully fulfilled.',
  },
)

export const InputContextSchema = t.Object(
  { name: t.Intersect([NameSchema, t.Unknown()]) },
  {
    description:
      'The name of a context that must be active for an intent to be selected by Amazon Lex.',
  },
)

export const InputContextsListSchema = t.Array(InputContextSchema, { minItems: 0, maxItems: 5 })

export const ContextTimeToLiveInSecondsSchema = t.Integer({ minimum: 5, maximum: 86400 })

export const ContextTurnsToLiveSchema = t.Integer({ minimum: 1, maximum: 20 })

export const OutputContextSchema = t.Object(
  {
    name: t.Intersect([NameSchema, t.Unknown()]),
    timeToLiveInSeconds: t.Intersect([ContextTimeToLiveInSecondsSchema, t.Unknown()]),
    turnsToLive: t.Intersect([ContextTurnsToLiveSchema, t.Unknown()]),
  },
  { description: 'Describes a session context that is activated when an intent is fulfilled.' },
)

export const OutputContextsListSchema = t.Array(OutputContextSchema, { minItems: 0, maxItems: 10 })

export const KendraIndexArnSchema = t.String({
  pattern: '^arn:aws:kendra:[a-z]+-[a-z]+-[0-9]:[0-9]{12}:index\\/[a-zA-Z0-9][a-zA-Z0-9_-]*$',
  minLength: 32,
  maxLength: 2048,
})

export const QueryFilterStringSchema = t.String({ minLength: 1, maxLength: 5000 })

export const KendraConfigurationSchema = t.Object(
  {
    kendraIndex: t.Intersect([KendraIndexArnSchema, t.Unknown()]),
    queryFilterStringEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    queryFilterString: t.Optional(t.Intersect([QueryFilterStringSchema, t.Unknown()])),
  },
  {
    description:
      "Provides configuration information for the AMAZON.KendraSearchIntent intent. When you use this intent, Amazon Lex searches the specified Amazon Kendra index and returns documents from the index that match the user's utterance.",
  },
)

export const InitialResponseSettingSchema = t.Object(
  {
    initialResponse: t.Optional(ResponseSpecificationSchema),
    nextStep: t.Optional(t.Intersect([DialogStateSchema, t.Unknown()])),
    conditional: t.Optional(ConditionalSpecificationSchema),
    codeHook: t.Optional(DialogCodeHookInvocationSettingSchema),
  },
  {
    description:
      'Configuration setting for a response sent to the user before Amazon Lex starts eliciting slots.',
  },
)

export const CreateIntentResponseSchema = t.Object({
  intentId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  intentName: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
  description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
  parentIntentSignature: t.Optional(t.Intersect([IntentSignatureSchema, t.Unknown()])),
  sampleUtterances: t.Optional(t.Intersect([SampleUtterancesListSchema, t.Unknown()])),
  dialogCodeHook: t.Optional(t.Intersect([DialogCodeHookSettingsSchema, t.Unknown()])),
  fulfillmentCodeHook: t.Optional(t.Intersect([FulfillmentCodeHookSettingsSchema, t.Unknown()])),
  intentConfirmationSetting: t.Optional(
    t.Intersect([IntentConfirmationSettingSchema, t.Unknown()]),
  ),
  intentClosingSetting: t.Optional(t.Intersect([IntentClosingSettingSchema, t.Unknown()])),
  inputContexts: t.Optional(t.Intersect([InputContextsListSchema, t.Unknown()])),
  outputContexts: t.Optional(t.Intersect([OutputContextsListSchema, t.Unknown()])),
  kendraConfiguration: t.Optional(t.Intersect([KendraConfigurationSchema, t.Unknown()])),
  botId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  botVersion: t.Optional(t.Intersect([DraftBotVersionSchema, t.Unknown()])),
  localeId: t.Optional(t.Intersect([LocaleIdSchema, t.Unknown()])),
  creationDateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  initialResponseSetting: t.Optional(t.Intersect([InitialResponseSettingSchema, t.Unknown()])),
})

export const AmazonResourceNameSchema = t.String({ minLength: 1, maxLength: 1011 })

export const RevisionIdSchema = t.String({ pattern: '^[0-9]+$', minLength: 1, maxLength: 5 })

export const CreateResourcePolicyResponseSchema = t.Object({
  resourceArn: t.Optional(t.Intersect([AmazonResourceNameSchema, t.Unknown()])),
  revisionId: t.Optional(t.Intersect([RevisionIdSchema, t.Unknown()])),
})

export const CreateResourcePolicyStatementResponseSchema = t.Object({
  resourceArn: t.Optional(t.Intersect([AmazonResourceNameSchema, t.Unknown()])),
  revisionId: t.Optional(t.Intersect([RevisionIdSchema, t.Unknown()])),
})

export const ServicePrincipalSchema = t.String({
  pattern: '^[0-9a-zA-Z_.]+$',
  minLength: 15,
  maxLength: 1024,
})

export const PrincipalArnSchema = t.String({
  pattern: '^arn:aws:iam::[0-9]{12}:(root|(user|role)/.*)$',
  minLength: 30,
  maxLength: 1024,
})

export const PrincipalSchema = t.Object(
  {
    service: t.Optional(t.Intersect([ServicePrincipalSchema, t.Unknown()])),
    arn: t.Optional(t.Intersect([PrincipalArnSchema, t.Unknown()])),
  },
  {
    description:
      'The IAM principal that you allowing or denying access to an Amazon Lex action. You must provide a <code>service</code> or an <code>arn</code>, but not both in the same statement. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_principal.html"> AWS JSON policy elements: Principal </a>.',
  },
)

export const OperationSchema = t.String({ pattern: 'lex:[a-zA-Z*]+$', minLength: 5, maxLength: 50 })

export const ConditionValueSchema = t.String({ minLength: 1, maxLength: 1024 })

export const ConditionKeyValueMapSchema = t.Record(t.String(), ConditionValueSchema, {
  minProperties: 0,
  maxProperties: 10,
})

export const BuiltInOrCustomSlotTypeIdSchema = t.String({
  pattern: '^((AMAZON\\.)[a-zA-Z_]+?|[0-9a-zA-Z]+)$',
  minLength: 1,
  maxLength: 25,
})

export const SlotDefaultValueStringSchema = t.String({ minLength: 1, maxLength: 202 })

export const SlotDefaultValueSchema = t.Object(
  { defaultValue: t.Intersect([SlotDefaultValueStringSchema, t.Unknown()]) },
  {
    description:
      "Specifies the default value to use when a user doesn't provide a value for a slot.",
  },
)

export const SlotDefaultValueListSchema = t.Array(SlotDefaultValueSchema, {
  minItems: 0,
  maxItems: 10,
})

export const SlotDefaultValueSpecificationSchema = t.Object(
  { defaultValueList: t.Intersect([SlotDefaultValueListSchema, t.Unknown()]) },
  {
    description:
      'Defines a list of values that Amazon Lex should use as the default value for a slot.',
  },
)

export const SlotConstraintSchema = t.UnionEnum(['Required', 'Optional'], { default: undefined })

export const StillWaitingResponseFrequencySchema = t.Integer({ minimum: 1, maximum: 300 })

export const StillWaitingResponseTimeoutSchema = t.Integer({ minimum: 1, maximum: 900 })

export const StillWaitingResponseSpecificationSchema = t.Object(
  {
    messageGroups: t.Intersect([MessageGroupsListSchema, t.Unknown()]),
    frequencyInSeconds: t.Intersect([StillWaitingResponseFrequencySchema, t.Unknown()]),
    timeoutInSeconds: t.Intersect([StillWaitingResponseTimeoutSchema, t.Unknown()]),
    allowInterrupt: t.Optional(t.Intersect([BoxedBooleanSchema, t.Unknown()])),
  },
  {
    description:
      'Defines the messages that Amazon Lex sends to a user to remind them that the bot is waiting for a response.',
  },
)

export const WaitAndContinueSpecificationSchema = t.Object(
  {
    waitingResponse: t.Intersect([ResponseSpecificationSchema, t.Unknown()]),
    continueResponse: t.Intersect([ResponseSpecificationSchema, t.Unknown()]),
    stillWaitingResponse: t.Optional(
      t.Intersect([StillWaitingResponseSpecificationSchema, t.Unknown()]),
    ),
    active: t.Optional(t.Intersect([BoxedBooleanSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies the prompts that Amazon Lex uses while a bot is waiting for customer input. ',
  },
)

export const SlotCaptureSettingSchema = t.Object(
  {
    captureResponse: t.Optional(ResponseSpecificationSchema),
    captureNextStep: t.Optional(t.Intersect([DialogStateSchema, t.Unknown()])),
    captureConditional: t.Optional(t.Intersect([ConditionalSpecificationSchema, t.Unknown()])),
    failureResponse: t.Optional(ResponseSpecificationSchema),
    failureNextStep: t.Optional(t.Intersect([DialogStateSchema, t.Unknown()])),
    failureConditional: t.Optional(t.Intersect([ConditionalSpecificationSchema, t.Unknown()])),
    codeHook: t.Optional(t.Intersect([DialogCodeHookInvocationSettingSchema, t.Unknown()])),
    elicitationCodeHook: t.Optional(
      t.Intersect([ElicitationCodeHookInvocationSettingSchema, t.Unknown()]),
    ),
  },
  { description: 'Settings used when Amazon Lex successfully captures a slot value from a user.' },
)

export const SlotValueElicitationSettingSchema = t.Object(
  {
    defaultValueSpecification: t.Optional(
      t.Intersect([SlotDefaultValueSpecificationSchema, t.Unknown()]),
    ),
    slotConstraint: t.Intersect([SlotConstraintSchema, t.Unknown()]),
    promptSpecification: t.Optional(t.Intersect([PromptSpecificationSchema, t.Unknown()])),
    sampleUtterances: t.Optional(t.Intersect([SampleUtterancesListSchema, t.Unknown()])),
    waitAndContinueSpecification: t.Optional(WaitAndContinueSpecificationSchema),
    slotCaptureSetting: t.Optional(t.Intersect([SlotCaptureSettingSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies the elicitation setting details for constituent sub slots of a composite slot.',
  },
)

export const ObfuscationSettingTypeSchema = t.UnionEnum(['None', 'DefaultObfuscation'], {
  default: undefined,
})

export const ObfuscationSettingSchema = t.Object(
  { obfuscationSettingType: t.Intersect([ObfuscationSettingTypeSchema, t.Unknown()]) },
  { description: 'Determines whether Amazon Lex obscures slot values in conversation logs. ' },
)

export const MultipleValuesSettingSchema = t.Object(
  { allowMultipleValues: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
  { description: 'Indicates whether a slot can return multiple values.' },
)

export const SubSlotExpressionSchema = t.String({
  pattern: '[0-9A-Za-z_\\-\\s\\(\\)]+',
  minLength: 0,
  maxLength: 640,
})

export const SubSlotValueElicitationSettingSchema = t.Object(
  {
    defaultValueSpecification: t.Optional(SlotDefaultValueSpecificationSchema),
    promptSpecification: PromptSpecificationSchema,
    sampleUtterances: t.Optional(t.Intersect([SampleUtterancesListSchema, t.Unknown()])),
    waitAndContinueSpecification: t.Optional(WaitAndContinueSpecificationSchema),
  },
  {
    description:
      "<p>Subslot elicitation settings.</p> <p> <code>DefaultValueSpecification</code> is a list of default values for a constituent sub slot in a composite slot. Default values are used when Amazon Lex hasn't determined a value for a slot. You can specify default values from context variables, session attributes, and defined values. This is similar to <code>DefaultValueSpecification</code> for slots.</p> <p> <code>PromptSpecification</code> is the prompt that Amazon Lex uses to elicit the sub slot value from the user. This is similar to <code>PromptSpecification</code> for slots.</p>",
  },
)

export const SpecificationsSchema = t.Object(
  {
    slotTypeId: t.Intersect([BuiltInOrCustomSlotTypeIdSchema, t.Unknown()]),
    valueElicitationSetting: t.Intersect([SubSlotValueElicitationSettingSchema, t.Unknown()]),
  },
  { description: 'Subslot specifications.' },
)

export const SubSlotSpecificationMapSchema = t.Record(t.String(), SpecificationsSchema, {
  minProperties: 0,
  maxProperties: 6,
})

export const SubSlotSettingSchema = t.Object(
  {
    expression: t.Optional(t.Intersect([SubSlotExpressionSchema, t.Unknown()])),
    slotSpecifications: t.Optional(t.Intersect([SubSlotSpecificationMapSchema, t.Unknown()])),
  },
  {
    description:
      'Specifications for the constituent sub slots and the expression for the composite slot.',
  },
)

export const CreateSlotResponseSchema = t.Object({
  slotId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  slotName: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
  description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
  slotTypeId: t.Optional(t.Intersect([BuiltInOrCustomSlotTypeIdSchema, t.Unknown()])),
  valueElicitationSetting: t.Optional(
    t.Intersect([SlotValueElicitationSettingSchema, t.Unknown()]),
  ),
  obfuscationSetting: t.Optional(t.Intersect([ObfuscationSettingSchema, t.Unknown()])),
  botId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  botVersion: t.Optional(t.Intersect([DraftBotVersionSchema, t.Unknown()])),
  localeId: t.Optional(t.Intersect([LocaleIdSchema, t.Unknown()])),
  intentId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  creationDateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  multipleValuesSetting: t.Optional(t.Intersect([MultipleValuesSettingSchema, t.Unknown()])),
  subSlotSetting: t.Optional(t.Intersect([SubSlotSettingSchema, t.Unknown()])),
})

export const ValueSchema = t.String({ minLength: 1, maxLength: 140 })

export const SampleValueSchema = t.Object(
  { value: t.Intersect([ValueSchema, t.Unknown()]) },
  { description: 'Defines one of the values for a slot type.' },
)

export const SynonymListSchema = t.Array(SampleValueSchema, { minItems: 1, maxItems: 10000 })

export const SlotTypeValueSchema = t.Object(
  {
    sampleValue: t.Optional(t.Intersect([SampleValueSchema, t.Unknown()])),
    synonyms: t.Optional(t.Intersect([SynonymListSchema, t.Unknown()])),
  },
  {
    description:
      'Each slot type can have a set of values. Each <code>SlotTypeValue</code> represents a value that the slot type can take.',
  },
)

export const SlotTypeValuesSchema = t.Array(SlotTypeValueSchema, { minItems: 1, maxItems: 10000 })

export const SlotValueResolutionStrategySchema = t.UnionEnum(
  ['OriginalValue', 'TopResolution', 'Concatenation'],
  { default: undefined },
)

export const RegexPatternSchema = t.String({ minLength: 1, maxLength: 300 })

export const SlotValueRegexFilterSchema = t.Object(
  { pattern: t.Intersect([RegexPatternSchema, t.Unknown()]) },
  { description: 'Provides a regular expression used to validate the value of a slot.' },
)

export const AudioRecognitionStrategySchema = t.Literal('UseSlotValuesAsCustomVocabulary')

export const AdvancedRecognitionSettingSchema = t.Object(
  {
    audioRecognitionStrategy: t.Optional(
      t.Intersect([AudioRecognitionStrategySchema, t.Unknown()]),
    ),
  },
  { description: 'Provides settings that enable advanced recognition settings for slot values.' },
)

export const SlotValueSelectionSettingSchema = t.Object(
  {
    resolutionStrategy: t.Intersect([SlotValueResolutionStrategySchema, t.Unknown()]),
    regexFilter: t.Optional(t.Intersect([SlotValueRegexFilterSchema, t.Unknown()])),
    advancedRecognitionSetting: t.Optional(
      t.Intersect([AdvancedRecognitionSettingSchema, t.Unknown()]),
    ),
  },
  { description: 'Contains settings used by Amazon Lex to select a slot value.' },
)

export const SlotTypeSignatureSchema = t.String()

export const S3BucketNameSchema = t.String({
  pattern: '^[a-z0-9][\\.\\-a-z0-9]{1,61}[a-z0-9]$',
  minLength: 3,
  maxLength: 63,
})

export const S3ObjectPathSchema = t.String({
  pattern: "[\\.\\-\\!\\*\\_\\'\\(\\)a-zA-Z0-9][\\.\\-\\!\\*\\_\\'\\(\\)\\/a-zA-Z0-9]*$",
  minLength: 1,
  maxLength: 1024,
})

export const GrammarSlotTypeSourceSchema = t.Object(
  {
    s3BucketName: t.Intersect([S3BucketNameSchema, t.Unknown()]),
    s3ObjectKey: t.Intersect([S3ObjectPathSchema, t.Unknown()]),
    kmsKeyArn: t.Optional(t.Intersect([KmsKeyArnSchema, t.Unknown()])),
  },
  {
    description:
      'Describes the Amazon S3 bucket name and location for the grammar that is the source for the slot type.',
  },
)

export const GrammarSlotTypeSettingSchema = t.Object(
  { source: t.Optional(t.Intersect([GrammarSlotTypeSourceSchema, t.Unknown()])) },
  { description: 'Settings requried for a slot type based on a grammar that you provide.' },
)

export const ExternalSourceSettingSchema = t.Object(
  { grammarSlotTypeSetting: t.Optional(t.Intersect([GrammarSlotTypeSettingSchema, t.Unknown()])) },
  { description: "Provides information about the external source of the slot type's definition." },
)

export const SubSlotTypeCompositionSchema = t.Object(
  {
    name: t.Intersect([NameSchema, t.Unknown()]),
    slotTypeId: t.Intersect([BuiltInOrCustomSlotTypeIdSchema, t.Unknown()]),
  },
  { description: 'Subslot type composition.' },
)

export const SubSlotTypeListSchema = t.Array(SubSlotTypeCompositionSchema, {
  minItems: 0,
  maxItems: 6,
})

export const CompositeSlotTypeSettingSchema = t.Object(
  { subSlots: t.Optional(t.Intersect([SubSlotTypeListSchema, t.Unknown()])) },
  {
    description:
      'A composite slot is a combination of two or more slots that capture multiple pieces of information in a single user input.',
  },
)

export const CreateSlotTypeResponseSchema = t.Object({
  slotTypeId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  slotTypeName: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
  description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
  slotTypeValues: t.Optional(t.Intersect([SlotTypeValuesSchema, t.Unknown()])),
  valueSelectionSetting: t.Optional(t.Intersect([SlotValueSelectionSettingSchema, t.Unknown()])),
  parentSlotTypeSignature: t.Optional(t.Intersect([SlotTypeSignatureSchema, t.Unknown()])),
  botId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  botVersion: t.Optional(t.Intersect([DraftBotVersionSchema, t.Unknown()])),
  localeId: t.Optional(t.Intersect([LocaleIdSchema, t.Unknown()])),
  creationDateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  externalSourceSetting: t.Optional(t.Intersect([ExternalSourceSettingSchema, t.Unknown()])),
  compositeSlotTypeSetting: t.Optional(t.Intersect([CompositeSlotTypeSettingSchema, t.Unknown()])),
})

export const PresignedS3UrlSchema = t.String({ minLength: 1, maxLength: 1024 })

export const CreateUploadUrlResponseSchema = t.Object({
  importId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  uploadUrl: t.Optional(t.Intersect([PresignedS3UrlSchema, t.Unknown()])),
})

export const DeleteBotResponseSchema = t.Object({
  botId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  botStatus: t.Optional(t.Intersect([BotStatusSchema, t.Unknown()])),
})

export const DeleteBotAliasResponseSchema = t.Object({
  botAliasId: t.Optional(t.Intersect([BotAliasIdSchema, t.Unknown()])),
  botId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  botAliasStatus: t.Optional(t.Intersect([BotAliasStatusSchema, t.Unknown()])),
})

export const DeleteBotLocaleResponseSchema = t.Object({
  botId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  botVersion: t.Optional(t.Intersect([DraftBotVersionSchema, t.Unknown()])),
  localeId: t.Optional(t.Intersect([LocaleIdSchema, t.Unknown()])),
  botLocaleStatus: t.Optional(t.Intersect([BotLocaleStatusSchema, t.Unknown()])),
})

export const DeleteBotVersionResponseSchema = t.Object({
  botId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  botVersion: t.Optional(t.Intersect([NumericalBotVersionSchema, t.Unknown()])),
  botStatus: t.Optional(t.Intersect([BotStatusSchema, t.Unknown()])),
})

export const CustomVocabularyStatusSchema = t.UnionEnum(
  ['Ready', 'Deleting', 'Exporting', 'Importing', 'Creating'],
  { default: undefined },
)

export const DeleteCustomVocabularyResponseSchema = t.Object({
  botId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  botVersion: t.Optional(t.Intersect([DraftBotVersionSchema, t.Unknown()])),
  localeId: t.Optional(t.Intersect([LocaleIdSchema, t.Unknown()])),
  customVocabularyStatus: t.Optional(t.Intersect([CustomVocabularyStatusSchema, t.Unknown()])),
})

export const DeleteExportResponseSchema = t.Object({
  exportId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  exportStatus: t.Optional(t.Intersect([ExportStatusSchema, t.Unknown()])),
})

export const ImportStatusSchema = t.UnionEnum(['InProgress', 'Completed', 'Failed', 'Deleting'], {
  default: undefined,
})

export const DeleteImportResponseSchema = t.Object({
  importId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  importStatus: t.Optional(t.Intersect([ImportStatusSchema, t.Unknown()])),
})

export const DeleteResourcePolicyResponseSchema = t.Object({
  resourceArn: t.Optional(t.Intersect([AmazonResourceNameSchema, t.Unknown()])),
  revisionId: t.Optional(t.Intersect([RevisionIdSchema, t.Unknown()])),
})

export const DeleteResourcePolicyStatementResponseSchema = t.Object({
  resourceArn: t.Optional(t.Intersect([AmazonResourceNameSchema, t.Unknown()])),
  revisionId: t.Optional(t.Intersect([RevisionIdSchema, t.Unknown()])),
})

export const DeleteUtterancesResponseSchema = t.Object({})

export const FailureReasonSchema = t.String()

export const FailureReasonsSchema = t.Array(FailureReasonSchema)

export const DescribeBotResponseSchema = t.Object({
  botId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  botName: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
  description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
  roleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
  dataPrivacy: t.Optional(t.Intersect([DataPrivacySchema, t.Unknown()])),
  idleSessionTTLInSeconds: t.Optional(t.Intersect([SessionTTLSchema, t.Unknown()])),
  botStatus: t.Optional(t.Intersect([BotStatusSchema, t.Unknown()])),
  creationDateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  lastUpdatedDateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  botType: t.Optional(t.Intersect([BotTypeSchema, t.Unknown()])),
  botMembers: t.Optional(t.Intersect([BotMembersSchema, t.Unknown()])),
  failureReasons: t.Optional(t.Intersect([FailureReasonsSchema, t.Unknown()])),
})

export const BotAliasHistoryEventSchema = t.Object(
  {
    botVersion: t.Optional(t.Intersect([BotVersionSchema, t.Unknown()])),
    startDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    endDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      'Provides a record of an event that affects a bot alias. For example, when the version of a bot that the alias points to changes.',
  },
)

export const BotAliasHistoryEventsListSchema = t.Array(BotAliasHistoryEventSchema)

export const ParentBotNetworkSchema = t.Object(
  {
    botId: t.Intersect([IdSchema, t.Unknown()]),
    botVersion: t.Intersect([BotVersionSchema, t.Unknown()]),
  },
  { description: 'A network of bots.' },
)

export const ParentBotNetworksSchema = t.Array(ParentBotNetworkSchema, {
  minItems: 0,
  maxItems: 30,
})

export const DescribeBotAliasResponseSchema = t.Object({
  botAliasId: t.Optional(t.Intersect([BotAliasIdSchema, t.Unknown()])),
  botAliasName: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
  description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
  botVersion: t.Optional(t.Intersect([BotVersionSchema, t.Unknown()])),
  botAliasLocaleSettings: t.Optional(t.Intersect([BotAliasLocaleSettingsMapSchema, t.Unknown()])),
  conversationLogSettings: t.Optional(t.Intersect([ConversationLogSettingsSchema, t.Unknown()])),
  sentimentAnalysisSettings: t.Optional(SentimentAnalysisSettingsSchema),
  botAliasHistoryEvents: t.Optional(t.Intersect([BotAliasHistoryEventsListSchema, t.Unknown()])),
  botAliasStatus: t.Optional(t.Intersect([BotAliasStatusSchema, t.Unknown()])),
  botId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  creationDateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  lastUpdatedDateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  parentBotNetworks: t.Optional(t.Intersect([ParentBotNetworksSchema, t.Unknown()])),
})

export const ResourceCountSchema = t.Integer({ maximum: 9007199254740991 })

export const BotLocaleHistoryEventDescriptionSchema = t.String()

export const BotLocaleHistoryEventSchema = t.Object(
  {
    event: t.Intersect([BotLocaleHistoryEventDescriptionSchema, t.Unknown()]),
    eventDate: t.Intersect([TimestampSchema, t.Unknown()]),
  },
  { description: 'Provides information about an event that occurred affecting the bot locale.' },
)

export const BotLocaleHistoryEventsListSchema = t.Array(BotLocaleHistoryEventSchema)

export const RecommendedActionSchema = t.String()

export const RecommendedActionsSchema = t.Array(RecommendedActionSchema)

export const DescribeBotLocaleResponseSchema = t.Object({
  botId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  botVersion: t.Optional(t.Intersect([BotVersionSchema, t.Unknown()])),
  localeId: t.Optional(t.Intersect([LocaleIdSchema, t.Unknown()])),
  localeName: t.Optional(t.Intersect([LocaleNameSchema, t.Unknown()])),
  description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
  nluIntentConfidenceThreshold: t.Optional(t.Intersect([ConfidenceThresholdSchema, t.Unknown()])),
  voiceSettings: t.Optional(t.Intersect([VoiceSettingsSchema, t.Unknown()])),
  intentsCount: t.Optional(t.Intersect([ResourceCountSchema, t.Unknown()])),
  slotTypesCount: t.Optional(t.Intersect([ResourceCountSchema, t.Unknown()])),
  botLocaleStatus: t.Optional(t.Intersect([BotLocaleStatusSchema, t.Unknown()])),
  failureReasons: t.Optional(t.Intersect([FailureReasonsSchema, t.Unknown()])),
  creationDateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  lastUpdatedDateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  lastBuildSubmittedDateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  botLocaleHistoryEvents: t.Optional(t.Intersect([BotLocaleHistoryEventsListSchema, t.Unknown()])),
  recommendedActions: t.Optional(t.Intersect([RecommendedActionsSchema, t.Unknown()])),
})

export const BotRecommendationStatusSchema = t.UnionEnum(
  [
    'Processing',
    'Deleting',
    'Deleted',
    'Downloading',
    'Updating',
    'Available',
    'Failed',
    'Stopping',
    'Stopped',
  ],
  { default: undefined },
)

export const ObjectPrefixSchema = t.String({
  pattern: "^[\\/]\\?\\+[a-zA-Z0-9!_.*'\\(\\)-]\\+\\(\\/[a-zA-Z0-9!_.*'\\(\\)-]\\+\\)*$",
  minLength: 1,
})

export const ObjectPrefixesSchema = t.Array(ObjectPrefixSchema, { minItems: 1, maxItems: 2 })

export const PathFormatSchema = t.Object(
  { objectPrefixes: t.Optional(t.Intersect([ObjectPrefixesSchema, t.Unknown()])) },
  {
    description:
      'The object that contains a path format that will be applied when Amazon Lex reads the transcript file in the bucket you provide. Specify this object if you only want Lex to read a subset of files in your Amazon S3 bucket.',
  },
)

export const TranscriptFormatSchema = t.Literal('Lex')

export const DateRangeFilterSchema = t.Object(
  {
    startDateTime: t.Intersect([TimestampSchema, t.Unknown()]),
    endDateTime: t.Intersect([TimestampSchema, t.Unknown()]),
  },
  {
    description:
      'The object used for specifying the data range that the customer wants Amazon Lex to read through in the input transcripts.',
  },
)

export const LexTranscriptFilterSchema = t.Object(
  { dateRangeFilter: t.Optional(t.Intersect([DateRangeFilterSchema, t.Unknown()])) },
  {
    description:
      'The object that contains transcript filter details that are associated with a bot recommendation.',
  },
)

export const TranscriptFilterSchema = t.Object(
  { lexTranscriptFilter: t.Optional(t.Intersect([LexTranscriptFilterSchema, t.Unknown()])) },
  {
    description:
      'The object representing the filter that Amazon Lex will use to select the appropriate transcript.',
  },
)

export const S3BucketTranscriptSourceSchema = t.Object(
  {
    s3BucketName: t.Intersect([S3BucketNameSchema, t.Unknown()]),
    pathFormat: t.Optional(t.Intersect([PathFormatSchema, t.Unknown()])),
    transcriptFormat: t.Intersect([TranscriptFormatSchema, t.Unknown()]),
    transcriptFilter: t.Optional(t.Intersect([TranscriptFilterSchema, t.Unknown()])),
    kmsKeyArn: t.Optional(t.Intersect([KmsKeyArnSchema, t.Unknown()])),
  },
  {
    description:
      'The object representing the Amazon S3 bucket containing the transcript, as well as the associated metadata.',
  },
)

export const TranscriptSourceSettingSchema = t.Object(
  {
    s3BucketTranscriptSource: t.Optional(
      t.Intersect([S3BucketTranscriptSourceSchema, t.Unknown()]),
    ),
  },
  { description: 'Indicates the setting of the location where the transcript is stored.' },
)

export const FilePasswordSchema = t.String({ minLength: 0, maxLength: 1024 })

export const EncryptionSettingSchema = t.Object(
  {
    kmsKeyArn: t.Optional(t.Intersect([KmsKeyArnSchema, t.Unknown()])),
    botLocaleExportPassword: t.Optional(t.Intersect([FilePasswordSchema, t.Unknown()])),
    associatedTranscriptsPassword: t.Optional(t.Intersect([FilePasswordSchema, t.Unknown()])),
  },
  {
    description:
      'The object representing the passwords that were used to encrypt the data related to the bot recommendation, as well as the KMS key ARN used to encrypt the associated metadata.',
  },
)

export const CountSchema = t.Integer({ maximum: 9007199254740991 })

export const IntentStatisticsSchema = t.Object(
  { discoveredIntentCount: t.Optional(t.Intersect([CountSchema, t.Unknown()])) },
  {
    description:
      'The object that contains the statistical summary of recommended intents associated with the bot recommendation.',
  },
)

export const SlotTypeStatisticsSchema = t.Object(
  { discoveredSlotTypeCount: t.Optional(t.Intersect([CountSchema, t.Unknown()])) },
  {
    description:
      'The object that contains the statistical summary of the recommended slot type associated with the bot recommendation.',
  },
)

export const BotRecommendationResultStatisticsSchema = t.Object(
  {
    intents: t.Optional(t.Intersect([IntentStatisticsSchema, t.Unknown()])),
    slotTypes: t.Optional(t.Intersect([SlotTypeStatisticsSchema, t.Unknown()])),
  },
  { description: 'A statistical summary of the bot recommendation results.' },
)

export const BotRecommendationResultsSchema = t.Object(
  {
    botLocaleExportUrl: t.Optional(t.Intersect([PresignedS3UrlSchema, t.Unknown()])),
    associatedTranscriptsUrl: t.Optional(t.Intersect([PresignedS3UrlSchema, t.Unknown()])),
    statistics: t.Optional(t.Intersect([BotRecommendationResultStatisticsSchema, t.Unknown()])),
  },
  {
    description:
      'The object representing the URL of the bot definition, the URL of the associated transcript, and a statistical summary of the bot recommendation results.',
  },
)

export const DescribeBotRecommendationResponseSchema = t.Object({
  botId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  botVersion: t.Optional(t.Intersect([DraftBotVersionSchema, t.Unknown()])),
  localeId: t.Optional(t.Intersect([LocaleIdSchema, t.Unknown()])),
  botRecommendationStatus: t.Optional(t.Intersect([BotRecommendationStatusSchema, t.Unknown()])),
  botRecommendationId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  failureReasons: t.Optional(t.Intersect([FailureReasonsSchema, t.Unknown()])),
  creationDateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  lastUpdatedDateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  transcriptSourceSetting: t.Optional(t.Intersect([TranscriptSourceSettingSchema, t.Unknown()])),
  encryptionSetting: t.Optional(t.Intersect([EncryptionSettingSchema, t.Unknown()])),
  botRecommendationResults: t.Optional(t.Intersect([BotRecommendationResultsSchema, t.Unknown()])),
})

export const DescribeBotVersionResponseSchema = t.Object({
  botId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  botName: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
  botVersion: t.Optional(t.Intersect([NumericalBotVersionSchema, t.Unknown()])),
  description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
  roleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
  dataPrivacy: t.Optional(t.Intersect([DataPrivacySchema, t.Unknown()])),
  idleSessionTTLInSeconds: t.Optional(t.Intersect([SessionTTLSchema, t.Unknown()])),
  botStatus: t.Optional(t.Intersect([BotStatusSchema, t.Unknown()])),
  failureReasons: t.Optional(t.Intersect([FailureReasonsSchema, t.Unknown()])),
  creationDateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  parentBotNetworks: t.Optional(t.Intersect([ParentBotNetworksSchema, t.Unknown()])),
  botType: t.Optional(t.Intersect([BotTypeSchema, t.Unknown()])),
  botMembers: t.Optional(t.Intersect([BotMembersSchema, t.Unknown()])),
})

export const DescribeCustomVocabularyMetadataResponseSchema = t.Object({
  botId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  botVersion: t.Optional(t.Intersect([BotVersionSchema, t.Unknown()])),
  localeId: t.Optional(t.Intersect([LocaleIdSchema, t.Unknown()])),
  customVocabularyStatus: t.Optional(t.Intersect([CustomVocabularyStatusSchema, t.Unknown()])),
  creationDateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  lastUpdatedDateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
})

export const DescribeExportResponseSchema = t.Object({
  exportId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  resourceSpecification: t.Optional(t.Intersect([ExportResourceSpecificationSchema, t.Unknown()])),
  fileFormat: t.Optional(t.Intersect([ImportExportFileFormatSchema, t.Unknown()])),
  exportStatus: t.Optional(t.Intersect([ExportStatusSchema, t.Unknown()])),
  failureReasons: t.Optional(t.Intersect([FailureReasonsSchema, t.Unknown()])),
  downloadUrl: t.Optional(t.Intersect([PresignedS3UrlSchema, t.Unknown()])),
  creationDateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  lastUpdatedDateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
})

export const BotImportSpecificationSchema = t.Object(
  {
    botName: t.Intersect([NameSchema, t.Unknown()]),
    roleArn: t.Intersect([RoleArnSchema, t.Unknown()]),
    dataPrivacy: DataPrivacySchema,
    idleSessionTTLInSeconds: t.Optional(t.Intersect([SessionTTLSchema, t.Unknown()])),
    botTags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
    testBotAliasTags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { description: 'Provides the bot parameters required for importing a bot.' },
)

export const BotLocaleImportSpecificationSchema = t.Object(
  {
    botId: t.Intersect([IdSchema, t.Unknown()]),
    botVersion: t.Intersect([DraftBotVersionSchema, t.Unknown()]),
    localeId: t.Intersect([LocaleIdSchema, t.Unknown()]),
    nluIntentConfidenceThreshold: t.Optional(t.Intersect([ConfidenceThresholdSchema, t.Unknown()])),
    voiceSettings: t.Optional(VoiceSettingsSchema),
  },
  { description: 'Provides the bot locale parameters required for importing a bot locale.' },
)

export const CustomVocabularyImportSpecificationSchema = t.Object(
  {
    botId: t.Intersect([IdSchema, t.Unknown()]),
    botVersion: t.Intersect([DraftBotVersionSchema, t.Unknown()]),
    localeId: t.Intersect([LocaleIdSchema, t.Unknown()]),
  },
  { description: 'Provides the parameters required for importing a custom vocabulary.' },
)

export const ImportResourceSpecificationSchema = t.Object(
  {
    botImportSpecification: t.Optional(t.Intersect([BotImportSpecificationSchema, t.Unknown()])),
    botLocaleImportSpecification: t.Optional(
      t.Intersect([BotLocaleImportSpecificationSchema, t.Unknown()]),
    ),
    customVocabularyImportSpecification: t.Optional(CustomVocabularyImportSpecificationSchema),
  },
  {
    description:
      'Provides information about the bot or bot locale that you want to import. You can specify the <code>botImportSpecification</code> or the <code>botLocaleImportSpecification</code>, but not both.',
  },
)

export const ImportedResourceIdSchema = t.String({
  pattern: '^([0-9a-zA-Z_])+$',
  minLength: 5,
  maxLength: 10,
})

export const MergeStrategySchema = t.UnionEnum(['Overwrite', 'FailOnConflict', 'Append'], {
  default: undefined,
})

export const DescribeImportResponseSchema = t.Object({
  importId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  resourceSpecification: t.Optional(t.Intersect([ImportResourceSpecificationSchema, t.Unknown()])),
  importedResourceId: t.Optional(t.Intersect([ImportedResourceIdSchema, t.Unknown()])),
  importedResourceName: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
  mergeStrategy: t.Optional(t.Intersect([MergeStrategySchema, t.Unknown()])),
  importStatus: t.Optional(t.Intersect([ImportStatusSchema, t.Unknown()])),
  failureReasons: t.Optional(t.Intersect([FailureReasonsSchema, t.Unknown()])),
  creationDateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  lastUpdatedDateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
})

export const PriorityValueSchema = t.Integer({ minimum: 0, maximum: 100 })

export const SlotPrioritySchema = t.Object(
  {
    priority: t.Intersect([PriorityValueSchema, t.Unknown()]),
    slotId: t.Intersect([IdSchema, t.Unknown()]),
  },
  {
    description:
      'Sets the priority that Amazon Lex should use when eliciting slot values from a user.',
  },
)

export const SlotPrioritiesListSchema = t.Array(SlotPrioritySchema)

export const DescribeIntentResponseSchema = t.Object({
  intentId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  intentName: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
  description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
  parentIntentSignature: t.Optional(t.Intersect([IntentSignatureSchema, t.Unknown()])),
  sampleUtterances: t.Optional(t.Intersect([SampleUtterancesListSchema, t.Unknown()])),
  dialogCodeHook: t.Optional(t.Intersect([DialogCodeHookSettingsSchema, t.Unknown()])),
  fulfillmentCodeHook: t.Optional(t.Intersect([FulfillmentCodeHookSettingsSchema, t.Unknown()])),
  slotPriorities: t.Optional(t.Intersect([SlotPrioritiesListSchema, t.Unknown()])),
  intentConfirmationSetting: t.Optional(
    t.Intersect([IntentConfirmationSettingSchema, t.Unknown()]),
  ),
  intentClosingSetting: t.Optional(t.Intersect([IntentClosingSettingSchema, t.Unknown()])),
  inputContexts: t.Optional(t.Intersect([InputContextsListSchema, t.Unknown()])),
  outputContexts: t.Optional(t.Intersect([OutputContextsListSchema, t.Unknown()])),
  kendraConfiguration: t.Optional(t.Intersect([KendraConfigurationSchema, t.Unknown()])),
  botId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  botVersion: t.Optional(t.Intersect([DraftBotVersionSchema, t.Unknown()])),
  localeId: t.Optional(t.Intersect([LocaleIdSchema, t.Unknown()])),
  creationDateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  lastUpdatedDateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  initialResponseSetting: t.Optional(t.Intersect([InitialResponseSettingSchema, t.Unknown()])),
})

export const PolicySchema = t.String({ minLength: 2 })

export const DescribeResourcePolicyResponseSchema = t.Object({
  resourceArn: t.Optional(t.Intersect([AmazonResourceNameSchema, t.Unknown()])),
  policy: t.Optional(t.Intersect([PolicySchema, t.Unknown()])),
  revisionId: t.Optional(t.Intersect([RevisionIdSchema, t.Unknown()])),
})

export const DescribeSlotResponseSchema = t.Object({
  slotId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  slotName: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
  description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
  slotTypeId: t.Optional(t.Intersect([BuiltInOrCustomSlotTypeIdSchema, t.Unknown()])),
  valueElicitationSetting: t.Optional(
    t.Intersect([SlotValueElicitationSettingSchema, t.Unknown()]),
  ),
  obfuscationSetting: t.Optional(t.Intersect([ObfuscationSettingSchema, t.Unknown()])),
  botId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  botVersion: t.Optional(t.Intersect([BotVersionSchema, t.Unknown()])),
  localeId: t.Optional(t.Intersect([LocaleIdSchema, t.Unknown()])),
  intentId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  creationDateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  lastUpdatedDateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  multipleValuesSetting: t.Optional(t.Intersect([MultipleValuesSettingSchema, t.Unknown()])),
  subSlotSetting: t.Optional(t.Intersect([SubSlotSettingSchema, t.Unknown()])),
})

export const DescribeSlotTypeResponseSchema = t.Object({
  slotTypeId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  slotTypeName: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
  description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
  slotTypeValues: t.Optional(t.Intersect([SlotTypeValuesSchema, t.Unknown()])),
  valueSelectionSetting: t.Optional(t.Intersect([SlotValueSelectionSettingSchema, t.Unknown()])),
  parentSlotTypeSignature: t.Optional(t.Intersect([SlotTypeSignatureSchema, t.Unknown()])),
  botId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  botVersion: t.Optional(t.Intersect([BotVersionSchema, t.Unknown()])),
  localeId: t.Optional(t.Intersect([LocaleIdSchema, t.Unknown()])),
  creationDateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  lastUpdatedDateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  externalSourceSetting: t.Optional(ExternalSourceSettingSchema),
  compositeSlotTypeSetting: t.Optional(t.Intersect([CompositeSlotTypeSettingSchema, t.Unknown()])),
})

export const TimeDimensionSchema = t.UnionEnum(['Hours', 'Days', 'Weeks'], { default: undefined })

export const TimeValueSchema = t.Integer({ minimum: 1, maximum: 24 })

export const RelativeAggregationDurationSchema = t.Object(
  {
    timeDimension: t.Intersect([TimeDimensionSchema, t.Unknown()]),
    timeValue: t.Intersect([TimeValueSchema, t.Unknown()]),
  },
  {
    description:
      '<p>Specifies the time window that utterance statistics are returned for. The time window is always relative to the last time that the that utterances were aggregated. For example, if the <code>ListAggregatedUtterances</code> operation is called at 1600, the time window is set to 1 hour, and the last refresh time was 1530, only utterances made between 1430 and 1530 are returned.</p> <p>You can choose the time window that statistics should be returned for.</p> <ul> <li> <p> <b>Hours</b> - You can request utterance statistics for 1, 3, 6, 12, or 24 hour time windows. Statistics are refreshed every half hour for 1 hour time windows, and hourly for the other time windows.</p> </li> <li> <p> <b>Days</b> - You can request utterance statistics for 3 days. Statistics are refreshed every 6 hours.</p> </li> <li> <p> <b>Weeks</b> - You can see statistics for one or two weeks. Statistics are refreshed every 12 hours for one week time windows, and once per day for two week time windows.</p> </li> </ul>',
  },
)

export const UtteranceAggregationDurationSchema = t.Object(
  { relativeAggregationDuration: t.Intersect([RelativeAggregationDurationSchema, t.Unknown()]) },
  {
    description:
      'Provides parameters for setting the time window and duration for aggregating utterance data.',
  },
)

export const HitCountSchema = t.Integer({ maximum: 9007199254740991 })

export const MissedCountSchema = t.Integer({ maximum: 9007199254740991 })

export const AggregatedUtterancesSummarySchema = t.Object(
  {
    utterance: t.Optional(t.Intersect([UtteranceSchema, t.Unknown()])),
    hitCount: t.Optional(t.Intersect([HitCountSchema, t.Unknown()])),
    missedCount: t.Optional(t.Intersect([MissedCountSchema, t.Unknown()])),
    utteranceFirstRecordedInAggregationDuration: t.Optional(
      t.Intersect([TimestampSchema, t.Unknown()]),
    ),
    utteranceLastRecordedInAggregationDuration: t.Optional(
      t.Intersect([TimestampSchema, t.Unknown()]),
    ),
    containsDataFromDeletedResources: t.Optional(t.Intersect([BoxedBooleanSchema, t.Unknown()])),
  },
  {
    description:
      'Provides summary information for aggregated utterances. The <code>ListAggregatedUtterances</code> operations combines all instances of the same utterance into a single aggregated summary.',
  },
)

export const AggregatedUtterancesSummaryListSchema = t.Array(AggregatedUtterancesSummarySchema)

export const NextTokenSchema = t.String()

export const ListAggregatedUtterancesResponseSchema = t.Object({
  botId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  botAliasId: t.Optional(t.Intersect([BotAliasIdSchema, t.Unknown()])),
  botVersion: t.Optional(t.Intersect([BotVersionSchema, t.Unknown()])),
  localeId: t.Optional(t.Intersect([LocaleIdSchema, t.Unknown()])),
  aggregationDuration: t.Optional(t.Intersect([UtteranceAggregationDurationSchema, t.Unknown()])),
  aggregationWindowStartTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  aggregationWindowEndTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  aggregationLastRefreshedDateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  aggregatedUtterancesSummaries: t.Optional(
    t.Intersect([AggregatedUtterancesSummaryListSchema, t.Unknown()]),
  ),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const AggregatedUtterancesSortAttributeSchema = t.UnionEnum(['HitCount', 'MissedCount'], {
  default: undefined,
})

export const SortOrderSchema = t.UnionEnum(['Ascending', 'Descending'], { default: undefined })

export const AggregatedUtterancesFilterNameSchema = t.Literal('Utterance')

export const FilterValueSchema = t.String({
  pattern: '^[0-9a-zA-Z_()\\s-]+$',
  minLength: 1,
  maxLength: 100,
})

export const FilterValuesSchema = t.Array(FilterValueSchema, { minItems: 1, maxItems: 1 })

export const AggregatedUtterancesFilterOperatorSchema = t.UnionEnum(['CO', 'EQ'], {
  default: undefined,
})

export const AggregatedUtterancesFilterSchema = t.Object(
  {
    name: t.Intersect([AggregatedUtterancesFilterNameSchema, t.Unknown()]),
    values: t.Intersect([FilterValuesSchema, t.Unknown()]),
    operator: t.Intersect([AggregatedUtterancesFilterOperatorSchema, t.Unknown()]),
  },
  {
    description:
      'Filters responses returned by the <code>ListAggregatedUtterances</code> operation.',
  },
)

export const BotAliasSummarySchema = t.Object(
  {
    botAliasId: t.Optional(t.Intersect([BotAliasIdSchema, t.Unknown()])),
    botAliasName: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    botVersion: t.Optional(t.Intersect([BotVersionSchema, t.Unknown()])),
    botAliasStatus: t.Optional(t.Intersect([BotAliasStatusSchema, t.Unknown()])),
    creationDateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    lastUpdatedDateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      'Summary information about bot aliases returned from the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_ListBotAliases.html">ListBotAliases</a> operation.',
  },
)

export const BotAliasSummaryListSchema = t.Array(BotAliasSummarySchema)

export const ListBotAliasesResponseSchema = t.Object({
  botAliasSummaries: t.Optional(t.Intersect([BotAliasSummaryListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  botId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
})

export const BotLocaleSummarySchema = t.Object(
  {
    localeId: t.Optional(t.Intersect([LocaleIdSchema, t.Unknown()])),
    localeName: t.Optional(t.Intersect([LocaleNameSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    botLocaleStatus: t.Optional(t.Intersect([BotLocaleStatusSchema, t.Unknown()])),
    lastUpdatedDateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    lastBuildSubmittedDateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      'Summary information about bot locales returned by the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_ListBotLocales.html">ListBotLocales</a> operation.',
  },
)

export const BotLocaleSummaryListSchema = t.Array(BotLocaleSummarySchema)

export const ListBotLocalesResponseSchema = t.Object({
  botId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  botVersion: t.Optional(t.Intersect([BotVersionSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  botLocaleSummaries: t.Optional(t.Intersect([BotLocaleSummaryListSchema, t.Unknown()])),
})

export const BotLocaleSortAttributeSchema = t.Literal('BotLocaleName')

export const BotLocaleFilterNameSchema = t.Literal('BotLocaleName')

export const BotLocaleFilterOperatorSchema = t.UnionEnum(['CO', 'EQ'], { default: undefined })

export const BotLocaleFilterSchema = t.Object(
  {
    name: t.Intersect([BotLocaleFilterNameSchema, t.Unknown()]),
    values: t.Intersect([FilterValuesSchema, t.Unknown()]),
    operator: t.Intersect([BotLocaleFilterOperatorSchema, t.Unknown()]),
  },
  { description: 'Filters responses returned by the <code>ListBotLocales</code> operation.' },
)

export const BotRecommendationSummarySchema = t.Object(
  {
    botRecommendationStatus: t.Intersect([BotRecommendationStatusSchema, t.Unknown()]),
    botRecommendationId: t.Intersect([IdSchema, t.Unknown()]),
    creationDateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    lastUpdatedDateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'A summary of the bot recommendation.' },
)

export const BotRecommendationSummaryListSchema = t.Array(BotRecommendationSummarySchema)

export const ListBotRecommendationsResponseSchema = t.Object({
  botId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  botVersion: t.Optional(t.Intersect([DraftBotVersionSchema, t.Unknown()])),
  localeId: t.Optional(t.Intersect([LocaleIdSchema, t.Unknown()])),
  botRecommendationSummaries: t.Optional(
    t.Intersect([BotRecommendationSummaryListSchema, t.Unknown()]),
  ),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const BotVersionSummarySchema = t.Object(
  {
    botName: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    botVersion: t.Optional(t.Intersect([BotVersionSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    botStatus: t.Optional(t.Intersect([BotStatusSchema, t.Unknown()])),
    creationDateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      'Summary information about a bot version returned by the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_ListBotVersions.html">ListBotVersions</a> operation.',
  },
)

export const BotVersionSummaryListSchema = t.Array(BotVersionSummarySchema)

export const ListBotVersionsResponseSchema = t.Object({
  botId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  botVersionSummaries: t.Optional(t.Intersect([BotVersionSummaryListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const BotVersionSortAttributeSchema = t.Literal('BotVersion')

export const BotSummarySchema = t.Object(
  {
    botId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    botName: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    botStatus: t.Optional(t.Intersect([BotStatusSchema, t.Unknown()])),
    latestBotVersion: t.Optional(t.Intersect([NumericalBotVersionSchema, t.Unknown()])),
    lastUpdatedDateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    botType: t.Optional(t.Intersect([BotTypeSchema, t.Unknown()])),
  },
  {
    description:
      'Summary information about a bot returned by the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_ListBots.html">ListBots</a> operation.',
  },
)

export const BotSummaryListSchema = t.Array(BotSummarySchema)

export const ListBotsResponseSchema = t.Object({
  botSummaries: t.Optional(t.Intersect([BotSummaryListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const BotSortAttributeSchema = t.Literal('BotName')

export const BotFilterNameSchema = t.UnionEnum(['BotName', 'BotType'], { default: undefined })

export const BotFilterOperatorSchema = t.UnionEnum(['CO', 'EQ', 'NE'], { default: undefined })

export const BotFilterSchema = t.Object(
  {
    name: t.Intersect([BotFilterNameSchema, t.Unknown()]),
    values: t.Intersect([FilterValuesSchema, t.Unknown()]),
    operator: t.Intersect([BotFilterOperatorSchema, t.Unknown()]),
  },
  { description: 'Filters the responses returned by the <code>ListBots</code> operation.' },
)

export const BuiltInIntentSummarySchema = t.Object(
  {
    intentSignature: t.Optional(t.Intersect([IntentSignatureSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
  },
  {
    description:
      'Provides summary information about a built-in intent for the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_ListBuiltInIntents.html"> ListBuiltInIntents </a> operation.',
  },
)

export const BuiltInIntentSummaryListSchema = t.Array(BuiltInIntentSummarySchema)

export const ListBuiltInIntentsResponseSchema = t.Object({
  builtInIntentSummaries: t.Optional(t.Intersect([BuiltInIntentSummaryListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  localeId: t.Optional(t.Intersect([LocaleIdSchema, t.Unknown()])),
})

export const BuiltInIntentSortAttributeSchema = t.Literal('IntentSignature')

export const BuiltInSlotTypeSummarySchema = t.Object(
  {
    slotTypeSignature: t.Optional(t.Intersect([SlotTypeSignatureSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
  },
  {
    description:
      'Provides summary information about a built-in slot type for the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_ListBuiltInSlotTypes.html"> ListBuiltInSlotTypes </a> operation.',
  },
)

export const BuiltInSlotTypeSummaryListSchema = t.Array(BuiltInSlotTypeSummarySchema)

export const ListBuiltInSlotTypesResponseSchema = t.Object({
  builtInSlotTypeSummaries: t.Optional(
    t.Intersect([BuiltInSlotTypeSummaryListSchema, t.Unknown()]),
  ),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  localeId: t.Optional(t.Intersect([LocaleIdSchema, t.Unknown()])),
})

export const BuiltInSlotTypeSortAttributeSchema = t.Literal('SlotTypeSignature')

export const ListCustomVocabularyItemsResponseSchema = t.Object({
  botId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  botVersion: t.Optional(t.Intersect([BotVersionSchema, t.Unknown()])),
  localeId: t.Optional(t.Intersect([LocaleIdSchema, t.Unknown()])),
  customVocabularyItems: t.Optional(t.Intersect([CustomVocabularyItemsSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ExportSummarySchema = t.Object(
  {
    exportId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    resourceSpecification: t.Optional(
      t.Intersect([ExportResourceSpecificationSchema, t.Unknown()]),
    ),
    fileFormat: t.Optional(t.Intersect([ImportExportFileFormatSchema, t.Unknown()])),
    exportStatus: t.Optional(t.Intersect([ExportStatusSchema, t.Unknown()])),
    creationDateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    lastUpdatedDateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'Provides summary information about an export in an export list. ' },
)

export const ExportSummaryListSchema = t.Array(ExportSummarySchema)

export const ListExportsResponseSchema = t.Object({
  botId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  botVersion: t.Optional(t.Intersect([BotVersionSchema, t.Unknown()])),
  exportSummaries: t.Optional(t.Intersect([ExportSummaryListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  localeId: t.Optional(t.Intersect([LocaleIdSchema, t.Unknown()])),
})

export const ExportSortAttributeSchema = t.Literal('LastUpdatedDateTime')

export const ExportFilterNameSchema = t.Literal('ExportResourceType')

export const ExportFilterOperatorSchema = t.UnionEnum(['CO', 'EQ'], { default: undefined })

export const ExportFilterSchema = t.Object(
  {
    name: t.Intersect([ExportFilterNameSchema, t.Unknown()]),
    values: t.Intersect([FilterValuesSchema, t.Unknown()]),
    operator: t.Intersect([ExportFilterOperatorSchema, t.Unknown()]),
  },
  {
    description:
      'Filters the response form the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_ListExports.html">ListExports</a> operation',
  },
)

export const ImportResourceTypeSchema = t.UnionEnum(['Bot', 'BotLocale', 'CustomVocabulary'], {
  default: undefined,
})

export const ImportSummarySchema = t.Object(
  {
    importId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    importedResourceId: t.Optional(t.Intersect([ImportedResourceIdSchema, t.Unknown()])),
    importedResourceName: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    importStatus: t.Optional(t.Intersect([ImportStatusSchema, t.Unknown()])),
    mergeStrategy: t.Optional(t.Intersect([MergeStrategySchema, t.Unknown()])),
    creationDateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    lastUpdatedDateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    importedResourceType: t.Optional(t.Intersect([ImportResourceTypeSchema, t.Unknown()])),
  },
  { description: 'Provides summary information about an import in an import list.' },
)

export const ImportSummaryListSchema = t.Array(ImportSummarySchema)

export const ListImportsResponseSchema = t.Object({
  botId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  botVersion: t.Optional(t.Intersect([DraftBotVersionSchema, t.Unknown()])),
  importSummaries: t.Optional(t.Intersect([ImportSummaryListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  localeId: t.Optional(t.Intersect([LocaleIdSchema, t.Unknown()])),
})

export const ImportSortAttributeSchema = t.Literal('LastUpdatedDateTime')

export const ImportFilterNameSchema = t.Literal('ImportResourceType')

export const ImportFilterOperatorSchema = t.UnionEnum(['CO', 'EQ'], { default: undefined })

export const ImportFilterSchema = t.Object(
  {
    name: t.Intersect([ImportFilterNameSchema, t.Unknown()]),
    values: t.Intersect([FilterValuesSchema, t.Unknown()]),
    operator: t.Intersect([ImportFilterOperatorSchema, t.Unknown()]),
  },
  {
    description:
      'Filters the response from the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_ListImports.html">ListImports</a> operation.',
  },
)

export const IntentSummarySchema = t.Object(
  {
    intentId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    intentName: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    parentIntentSignature: t.Optional(t.Intersect([IntentSignatureSchema, t.Unknown()])),
    inputContexts: t.Optional(t.Intersect([InputContextsListSchema, t.Unknown()])),
    outputContexts: t.Optional(t.Intersect([OutputContextsListSchema, t.Unknown()])),
    lastUpdatedDateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      'Summary information about an intent returned by the <code>ListIntents</code> operation.',
  },
)

export const IntentSummaryListSchema = t.Array(IntentSummarySchema)

export const ListIntentsResponseSchema = t.Object({
  botId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  botVersion: t.Optional(t.Intersect([BotVersionSchema, t.Unknown()])),
  localeId: t.Optional(t.Intersect([LocaleIdSchema, t.Unknown()])),
  intentSummaries: t.Optional(t.Intersect([IntentSummaryListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const IntentSortAttributeSchema = t.UnionEnum(['IntentName', 'LastUpdatedDateTime'], {
  default: undefined,
})

export const IntentFilterNameSchema = t.Literal('IntentName')

export const IntentFilterOperatorSchema = t.UnionEnum(['CO', 'EQ'], { default: undefined })

export const IntentFilterSchema = t.Object(
  {
    name: t.Intersect([IntentFilterNameSchema, t.Unknown()]),
    values: t.Intersect([FilterValuesSchema, t.Unknown()]),
    operator: t.Intersect([IntentFilterOperatorSchema, t.Unknown()]),
  },
  { description: 'Filters the response from the <code>ListIntents</code> operation.' },
)

export const SampleUtterancesCountSchema = t.Integer({ maximum: 9007199254740991 })

export const RecommendedIntentSummarySchema = t.Object(
  {
    intentId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    intentName: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    sampleUtterancesCount: t.Optional(t.Intersect([SampleUtterancesCountSchema, t.Unknown()])),
  },
  { description: 'An object that contains a summary of a recommended intent.' },
)

export const RecommendedIntentSummaryListSchema = t.Array(RecommendedIntentSummarySchema)

export const ListRecommendedIntentsResponseSchema = t.Object({
  botId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  botVersion: t.Optional(t.Intersect([DraftBotVersionSchema, t.Unknown()])),
  localeId: t.Optional(t.Intersect([LocaleIdSchema, t.Unknown()])),
  botRecommendationId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  summaryList: t.Optional(t.Intersect([RecommendedIntentSummaryListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const SlotTypeCategorySchema = t.UnionEnum(
  ['Custom', 'Extended', 'ExternalGrammar', 'Composite'],
  { default: undefined },
)

export const SlotTypeSummarySchema = t.Object(
  {
    slotTypeId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    slotTypeName: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    parentSlotTypeSignature: t.Optional(t.Intersect([SlotTypeSignatureSchema, t.Unknown()])),
    lastUpdatedDateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    slotTypeCategory: t.Optional(t.Intersect([SlotTypeCategorySchema, t.Unknown()])),
  },
  { description: 'Provides summary information about a slot type.' },
)

export const SlotTypeSummaryListSchema = t.Array(SlotTypeSummarySchema)

export const ListSlotTypesResponseSchema = t.Object({
  botId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  botVersion: t.Optional(t.Intersect([BotVersionSchema, t.Unknown()])),
  localeId: t.Optional(t.Intersect([LocaleIdSchema, t.Unknown()])),
  slotTypeSummaries: t.Optional(t.Intersect([SlotTypeSummaryListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const SlotTypeSortAttributeSchema = t.UnionEnum(['SlotTypeName', 'LastUpdatedDateTime'], {
  default: undefined,
})

export const SlotTypeFilterNameSchema = t.UnionEnum(['SlotTypeName', 'ExternalSourceType'], {
  default: undefined,
})

export const SlotTypeFilterOperatorSchema = t.UnionEnum(['CO', 'EQ'], { default: undefined })

export const SlotTypeFilterSchema = t.Object(
  {
    name: t.Intersect([SlotTypeFilterNameSchema, t.Unknown()]),
    values: t.Intersect([FilterValuesSchema, t.Unknown()]),
    operator: t.Intersect([SlotTypeFilterOperatorSchema, t.Unknown()]),
  },
  { description: 'Filters the response from the <code>ListSlotTypes</code> operation.' },
)

export const SlotSummarySchema = t.Object(
  {
    slotId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    slotName: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    slotConstraint: t.Optional(t.Intersect([SlotConstraintSchema, t.Unknown()])),
    slotTypeId: t.Optional(t.Intersect([BuiltInOrCustomSlotTypeIdSchema, t.Unknown()])),
    valueElicitationPromptSpecification: t.Optional(
      t.Intersect([PromptSpecificationSchema, t.Unknown()]),
    ),
    lastUpdatedDateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'Summary information about a slot, a value that the bot elicits from the user.' },
)

export const SlotSummaryListSchema = t.Array(SlotSummarySchema)

export const ListSlotsResponseSchema = t.Object({
  botId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  botVersion: t.Optional(t.Intersect([BotVersionSchema, t.Unknown()])),
  localeId: t.Optional(t.Intersect([LocaleIdSchema, t.Unknown()])),
  intentId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  slotSummaries: t.Optional(t.Intersect([SlotSummaryListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const SlotSortAttributeSchema = t.UnionEnum(['SlotName', 'LastUpdatedDateTime'], {
  default: undefined,
})

export const SlotFilterNameSchema = t.Literal('SlotName')

export const SlotFilterOperatorSchema = t.UnionEnum(['CO', 'EQ'], { default: undefined })

export const SlotFilterSchema = t.Object(
  {
    name: t.Intersect([SlotFilterNameSchema, t.Unknown()]),
    values: t.Intersect([FilterValuesSchema, t.Unknown()]),
    operator: t.Intersect([SlotFilterOperatorSchema, t.Unknown()]),
  },
  { description: 'Filters the response from the <code>ListSlots</code> operation.' },
)

export const ListTagsForResourceResponseSchema = t.Object({
  tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
})

export const NextIndexSchema = t.Integer({ minimum: 0, maximum: 10000000 })

export const TranscriptSchema = t.String({ pattern: '.*', minLength: 1, maxLength: 6000000 })

export const AssociatedTranscriptSchema = t.Object(
  { transcript: t.Optional(t.Intersect([TranscriptSchema, t.Unknown()])) },
  {
    description:
      'The object containing information that associates the recommended intent/slot type with a conversation.',
  },
)

export const AssociatedTranscriptListSchema = t.Array(AssociatedTranscriptSchema)

export const MaxResultsSchema = t.Integer({ minimum: 1, maximum: 1000 })

export const SearchAssociatedTranscriptsResponseSchema = t.Object({
  botId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  botVersion: t.Optional(t.Intersect([BotVersionSchema, t.Unknown()])),
  localeId: t.Optional(t.Intersect([LocaleIdSchema, t.Unknown()])),
  botRecommendationId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  nextIndex: t.Optional(t.Intersect([NextIndexSchema, t.Unknown()])),
  associatedTranscripts: t.Optional(t.Intersect([AssociatedTranscriptListSchema, t.Unknown()])),
  totalResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
})

export const AssociatedTranscriptFilterNameSchema = t.UnionEnum(['IntentId', 'SlotTypeId'], {
  default: undefined,
})

export const AssociatedTranscriptFilterSchema = t.Object(
  {
    name: t.Intersect([AssociatedTranscriptFilterNameSchema, t.Unknown()]),
    values: t.Intersect([FilterValuesSchema, t.Unknown()]),
  },
  { description: 'Filters to search for the associated transcript.' },
)

export const StartBotRecommendationResponseSchema = t.Object({
  botId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  botVersion: t.Optional(t.Intersect([DraftBotVersionSchema, t.Unknown()])),
  localeId: t.Optional(t.Intersect([LocaleIdSchema, t.Unknown()])),
  botRecommendationStatus: t.Optional(t.Intersect([BotRecommendationStatusSchema, t.Unknown()])),
  botRecommendationId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  creationDateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  transcriptSourceSetting: t.Optional(t.Intersect([TranscriptSourceSettingSchema, t.Unknown()])),
  encryptionSetting: t.Optional(t.Intersect([EncryptionSettingSchema, t.Unknown()])),
})

export const StartImportResponseSchema = t.Object({
  importId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  resourceSpecification: t.Optional(t.Intersect([ImportResourceSpecificationSchema, t.Unknown()])),
  mergeStrategy: t.Optional(t.Intersect([MergeStrategySchema, t.Unknown()])),
  importStatus: t.Optional(t.Intersect([ImportStatusSchema, t.Unknown()])),
  creationDateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
})

export const StopBotRecommendationResponseSchema = t.Object({
  botId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  botVersion: t.Optional(t.Intersect([DraftBotVersionSchema, t.Unknown()])),
  localeId: t.Optional(t.Intersect([LocaleIdSchema, t.Unknown()])),
  botRecommendationStatus: t.Optional(t.Intersect([BotRecommendationStatusSchema, t.Unknown()])),
  botRecommendationId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
})

export const TagResourceResponseSchema = t.Object({})

export const UntagResourceResponseSchema = t.Object({})

export const TagKeySchema = t.String({ minLength: 1, maxLength: 128 })

export const UpdateBotResponseSchema = t.Object({
  botId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  botName: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
  description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
  roleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
  dataPrivacy: t.Optional(t.Intersect([DataPrivacySchema, t.Unknown()])),
  idleSessionTTLInSeconds: t.Optional(t.Intersect([SessionTTLSchema, t.Unknown()])),
  botStatus: t.Optional(t.Intersect([BotStatusSchema, t.Unknown()])),
  creationDateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  lastUpdatedDateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  botType: t.Optional(t.Intersect([BotTypeSchema, t.Unknown()])),
  botMembers: t.Optional(t.Intersect([BotMembersSchema, t.Unknown()])),
})

export const UpdateBotAliasResponseSchema = t.Object({
  botAliasId: t.Optional(t.Intersect([BotAliasIdSchema, t.Unknown()])),
  botAliasName: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
  description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
  botVersion: t.Optional(t.Intersect([BotVersionSchema, t.Unknown()])),
  botAliasLocaleSettings: t.Optional(t.Intersect([BotAliasLocaleSettingsMapSchema, t.Unknown()])),
  conversationLogSettings: t.Optional(t.Intersect([ConversationLogSettingsSchema, t.Unknown()])),
  sentimentAnalysisSettings: t.Optional(SentimentAnalysisSettingsSchema),
  botAliasStatus: t.Optional(t.Intersect([BotAliasStatusSchema, t.Unknown()])),
  botId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  creationDateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  lastUpdatedDateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
})

export const UpdateBotLocaleResponseSchema = t.Object({
  botId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  botVersion: t.Optional(t.Intersect([DraftBotVersionSchema, t.Unknown()])),
  localeId: t.Optional(t.Intersect([LocaleIdSchema, t.Unknown()])),
  localeName: t.Optional(t.Intersect([LocaleNameSchema, t.Unknown()])),
  description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
  nluIntentConfidenceThreshold: t.Optional(t.Intersect([ConfidenceThresholdSchema, t.Unknown()])),
  voiceSettings: t.Optional(t.Intersect([VoiceSettingsSchema, t.Unknown()])),
  botLocaleStatus: t.Optional(t.Intersect([BotLocaleStatusSchema, t.Unknown()])),
  failureReasons: t.Optional(t.Intersect([FailureReasonsSchema, t.Unknown()])),
  creationDateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  lastUpdatedDateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  recommendedActions: t.Optional(t.Intersect([RecommendedActionsSchema, t.Unknown()])),
})

export const UpdateBotRecommendationResponseSchema = t.Object({
  botId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  botVersion: t.Optional(t.Intersect([DraftBotVersionSchema, t.Unknown()])),
  localeId: t.Optional(t.Intersect([LocaleIdSchema, t.Unknown()])),
  botRecommendationStatus: t.Optional(t.Intersect([BotRecommendationStatusSchema, t.Unknown()])),
  botRecommendationId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  creationDateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  lastUpdatedDateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  transcriptSourceSetting: t.Optional(t.Intersect([TranscriptSourceSettingSchema, t.Unknown()])),
  encryptionSetting: t.Optional(t.Intersect([EncryptionSettingSchema, t.Unknown()])),
})

export const UpdateExportResponseSchema = t.Object({
  exportId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  resourceSpecification: t.Optional(t.Intersect([ExportResourceSpecificationSchema, t.Unknown()])),
  fileFormat: t.Optional(t.Intersect([ImportExportFileFormatSchema, t.Unknown()])),
  exportStatus: t.Optional(t.Intersect([ExportStatusSchema, t.Unknown()])),
  creationDateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  lastUpdatedDateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
})

export const UpdateIntentResponseSchema = t.Object({
  intentId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  intentName: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
  description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
  parentIntentSignature: t.Optional(t.Intersect([IntentSignatureSchema, t.Unknown()])),
  sampleUtterances: t.Optional(t.Intersect([SampleUtterancesListSchema, t.Unknown()])),
  dialogCodeHook: t.Optional(t.Intersect([DialogCodeHookSettingsSchema, t.Unknown()])),
  fulfillmentCodeHook: t.Optional(t.Intersect([FulfillmentCodeHookSettingsSchema, t.Unknown()])),
  slotPriorities: t.Optional(t.Intersect([SlotPrioritiesListSchema, t.Unknown()])),
  intentConfirmationSetting: t.Optional(
    t.Intersect([IntentConfirmationSettingSchema, t.Unknown()]),
  ),
  intentClosingSetting: t.Optional(t.Intersect([IntentClosingSettingSchema, t.Unknown()])),
  inputContexts: t.Optional(t.Intersect([InputContextsListSchema, t.Unknown()])),
  outputContexts: t.Optional(t.Intersect([OutputContextsListSchema, t.Unknown()])),
  kendraConfiguration: t.Optional(t.Intersect([KendraConfigurationSchema, t.Unknown()])),
  botId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  botVersion: t.Optional(t.Intersect([DraftBotVersionSchema, t.Unknown()])),
  localeId: t.Optional(t.Intersect([LocaleIdSchema, t.Unknown()])),
  creationDateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  lastUpdatedDateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  initialResponseSetting: t.Optional(t.Intersect([InitialResponseSettingSchema, t.Unknown()])),
})

export const UpdateResourcePolicyResponseSchema = t.Object({
  resourceArn: t.Optional(t.Intersect([AmazonResourceNameSchema, t.Unknown()])),
  revisionId: t.Optional(t.Intersect([RevisionIdSchema, t.Unknown()])),
})

export const UpdateSlotResponseSchema = t.Object({
  slotId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  slotName: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
  description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
  slotTypeId: t.Optional(t.Intersect([BuiltInOrCustomSlotTypeIdSchema, t.Unknown()])),
  valueElicitationSetting: t.Optional(
    t.Intersect([SlotValueElicitationSettingSchema, t.Unknown()]),
  ),
  obfuscationSetting: t.Optional(t.Intersect([ObfuscationSettingSchema, t.Unknown()])),
  botId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  botVersion: t.Optional(t.Intersect([DraftBotVersionSchema, t.Unknown()])),
  localeId: t.Optional(t.Intersect([LocaleIdSchema, t.Unknown()])),
  intentId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  creationDateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  lastUpdatedDateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  multipleValuesSetting: t.Optional(t.Intersect([MultipleValuesSettingSchema, t.Unknown()])),
  subSlotSetting: t.Optional(t.Intersect([SubSlotSettingSchema, t.Unknown()])),
})

export const UpdateSlotTypeResponseSchema = t.Object({
  slotTypeId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  slotTypeName: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
  description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
  slotTypeValues: t.Optional(t.Intersect([SlotTypeValuesSchema, t.Unknown()])),
  valueSelectionSetting: t.Optional(t.Intersect([SlotValueSelectionSettingSchema, t.Unknown()])),
  parentSlotTypeSignature: t.Optional(t.Intersect([SlotTypeSignatureSchema, t.Unknown()])),
  botId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  botVersion: t.Optional(t.Intersect([DraftBotVersionSchema, t.Unknown()])),
  localeId: t.Optional(t.Intersect([LocaleIdSchema, t.Unknown()])),
  creationDateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  lastUpdatedDateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  externalSourceSetting: t.Optional(ExternalSourceSettingSchema),
  compositeSlotTypeSetting: t.Optional(t.Intersect([CompositeSlotTypeSettingSchema, t.Unknown()])),
})

export const AggregatedUtterancesFiltersSchema = t.Array(AggregatedUtterancesFilterSchema, {
  minItems: 1,
  maxItems: 1,
})

export const AggregatedUtterancesSortBySchema = t.Object(
  {
    attribute: t.Intersect([AggregatedUtterancesSortAttributeSchema, t.Unknown()]),
    order: t.Intersect([SortOrderSchema, t.Unknown()]),
  },
  { description: 'Specifies attributes for sorting a list of utterances.' },
)

export const AssociatedTranscriptFiltersSchema = t.Array(AssociatedTranscriptFilterSchema, {
  minItems: 1,
  maxItems: 1,
})

export const CreateCustomVocabularyItemsListSchema = t.Array(NewCustomVocabularyItemSchema, {
  minItems: 1,
  maxItems: 10,
})

export const BatchCreateCustomVocabularyItemRequestSchema = t.Object(
  { customVocabularyItemList: t.Intersect([CreateCustomVocabularyItemsListSchema, t.Unknown()]) },
  { title: 'BatchCreateCustomVocabularyItemRequest' },
)

export const DeleteCustomVocabularyItemsListSchema = t.Array(CustomVocabularyEntryIdSchema, {
  minItems: 1,
  maxItems: 10,
})

export const BatchDeleteCustomVocabularyItemRequestSchema = t.Object(
  { customVocabularyItemList: t.Intersect([DeleteCustomVocabularyItemsListSchema, t.Unknown()]) },
  { title: 'BatchDeleteCustomVocabularyItemRequest' },
)

export const UpdateCustomVocabularyItemsListSchema = t.Array(CustomVocabularyItemSchema, {
  minItems: 1,
  maxItems: 10,
})

export const BatchUpdateCustomVocabularyItemRequestSchema = t.Object(
  { customVocabularyItemList: t.Intersect([UpdateCustomVocabularyItemsListSchema, t.Unknown()]) },
  { title: 'BatchUpdateCustomVocabularyItemRequest' },
)

export const BotFiltersSchema = t.Array(BotFilterSchema, { minItems: 1, maxItems: 2 })

export const BotLocaleFiltersSchema = t.Array(BotLocaleFilterSchema, { minItems: 1, maxItems: 1 })

export const BotLocaleSortBySchema = t.Object(
  {
    attribute: t.Intersect([BotLocaleSortAttributeSchema, t.Unknown()]),
    order: t.Intersect([SortOrderSchema, t.Unknown()]),
  },
  { description: 'Specifies attributes for sorting a list of bot locales.' },
)

export const BotSortBySchema = t.Object(
  {
    attribute: t.Intersect([BotSortAttributeSchema, t.Unknown()]),
    order: t.Intersect([SortOrderSchema, t.Unknown()]),
  },
  { description: 'Specifies attributes for sorting a list of bots.' },
)

export const BotVersionSortBySchema = t.Object(
  {
    attribute: t.Intersect([BotVersionSortAttributeSchema, t.Unknown()]),
    order: t.Intersect([SortOrderSchema, t.Unknown()]),
  },
  { description: 'Specifies attributes for sorting a list of bot versions.' },
)

export const BuildBotLocaleRequestSchema = t.Object({}, { title: 'BuildBotLocaleRequest' })

export const BuiltInIntentSortBySchema = t.Object(
  {
    attribute: t.Intersect([BuiltInIntentSortAttributeSchema, t.Unknown()]),
    order: t.Intersect([SortOrderSchema, t.Unknown()]),
  },
  { description: 'Specifies attributes for sorting a list of built-in intents.' },
)

export const BuiltInSlotTypeSortBySchema = t.Object(
  {
    attribute: t.Intersect([BuiltInSlotTypeSortAttributeSchema, t.Unknown()]),
    order: t.Intersect([SortOrderSchema, t.Unknown()]),
  },
  { description: 'Specifies attributes for sorting a list of built-in slot types.' },
)

export const BuiltInsMaxResultsSchema = t.Integer({ minimum: 20, maximum: 20 })

export const ConditionKeySchema = t.String({ minLength: 1, maxLength: 1024 })

export const ConditionMapSchema = t.Record(t.String(), ConditionKeyValueMapSchema, {
  minProperties: 0,
  maxProperties: 10,
})

export const ConditionOperatorSchema = t.String({ minLength: 1 })

export const CreateBotAliasRequestSchema = t.Object(
  {
    botAliasName: t.Intersect([NameSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    botVersion: t.Optional(t.Intersect([NumericalBotVersionSchema, t.Unknown()])),
    botAliasLocaleSettings: t.Optional(t.Intersect([BotAliasLocaleSettingsMapSchema, t.Unknown()])),
    conversationLogSettings: t.Optional(t.Intersect([ConversationLogSettingsSchema, t.Unknown()])),
    sentimentAnalysisSettings: t.Optional(SentimentAnalysisSettingsSchema),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { title: 'CreateBotAliasRequest' },
)

export const CreateBotLocaleRequestSchema = t.Object(
  {
    localeId: t.Intersect([LocaleIdSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    nluIntentConfidenceThreshold: t.Intersect([ConfidenceThresholdSchema, t.Unknown()]),
    voiceSettings: t.Optional(t.Intersect([VoiceSettingsSchema, t.Unknown()])),
  },
  { title: 'CreateBotLocaleRequest' },
)

export const CreateBotRequestSchema = t.Object(
  {
    botName: t.Intersect([NameSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    roleArn: t.Intersect([RoleArnSchema, t.Unknown()]),
    dataPrivacy: t.Intersect([DataPrivacySchema, t.Unknown()]),
    idleSessionTTLInSeconds: t.Intersect([SessionTTLSchema, t.Unknown()]),
    botTags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
    testBotAliasTags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
    botType: t.Optional(t.Intersect([BotTypeSchema, t.Unknown()])),
    botMembers: t.Optional(t.Intersect([BotMembersSchema, t.Unknown()])),
  },
  { title: 'CreateBotRequest' },
)

export const CreateBotVersionRequestSchema = t.Object(
  {
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    botVersionLocaleSpecification: t.Intersect([BotVersionLocaleSpecificationSchema, t.Unknown()]),
  },
  { title: 'CreateBotVersionRequest' },
)

export const ImportExportFilePasswordSchema = t.String({ minLength: 1, maxLength: 1024 })

export const CreateExportRequestSchema = t.Object(
  {
    resourceSpecification: t.Intersect([ExportResourceSpecificationSchema, t.Unknown()]),
    fileFormat: t.Intersect([ImportExportFileFormatSchema, t.Unknown()]),
    filePassword: t.Optional(t.Intersect([ImportExportFilePasswordSchema, t.Unknown()])),
  },
  { title: 'CreateExportRequest' },
)

export const CreateIntentRequestSchema = t.Object(
  {
    intentName: t.Intersect([NameSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    parentIntentSignature: t.Optional(t.Intersect([IntentSignatureSchema, t.Unknown()])),
    sampleUtterances: t.Optional(t.Intersect([SampleUtterancesListSchema, t.Unknown()])),
    dialogCodeHook: t.Optional(t.Intersect([DialogCodeHookSettingsSchema, t.Unknown()])),
    fulfillmentCodeHook: t.Optional(t.Intersect([FulfillmentCodeHookSettingsSchema, t.Unknown()])),
    intentConfirmationSetting: t.Optional(
      t.Intersect([IntentConfirmationSettingSchema, t.Unknown()]),
    ),
    intentClosingSetting: t.Optional(t.Intersect([IntentClosingSettingSchema, t.Unknown()])),
    inputContexts: t.Optional(t.Intersect([InputContextsListSchema, t.Unknown()])),
    outputContexts: t.Optional(t.Intersect([OutputContextsListSchema, t.Unknown()])),
    kendraConfiguration: t.Optional(t.Intersect([KendraConfigurationSchema, t.Unknown()])),
    initialResponseSetting: t.Optional(t.Intersect([InitialResponseSettingSchema, t.Unknown()])),
  },
  { title: 'CreateIntentRequest' },
)

export const CreateResourcePolicyRequestSchema = t.Object(
  { policy: t.Intersect([PolicySchema, t.Unknown()]) },
  { title: 'CreateResourcePolicyRequest' },
)

export const EffectSchema = t.UnionEnum(['Allow', 'Deny'], { default: undefined })

export const PrincipalListSchema = t.Array(PrincipalSchema)

export const OperationListSchema = t.Array(OperationSchema)

export const CreateResourcePolicyStatementRequestSchema = t.Object(
  {
    statementId: t.Intersect([NameSchema, t.Unknown()]),
    effect: t.Intersect([EffectSchema, t.Unknown()]),
    principal: t.Intersect([PrincipalListSchema, t.Unknown()]),
    action: t.Intersect([OperationListSchema, t.Unknown()]),
    condition: t.Optional(t.Intersect([ConditionMapSchema, t.Unknown()])),
  },
  { title: 'CreateResourcePolicyStatementRequest' },
)

export const CreateSlotRequestSchema = t.Object(
  {
    slotName: t.Intersect([NameSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    slotTypeId: t.Optional(t.Intersect([BuiltInOrCustomSlotTypeIdSchema, t.Unknown()])),
    valueElicitationSetting: t.Intersect([SlotValueElicitationSettingSchema, t.Unknown()]),
    obfuscationSetting: t.Optional(t.Intersect([ObfuscationSettingSchema, t.Unknown()])),
    multipleValuesSetting: t.Optional(t.Intersect([MultipleValuesSettingSchema, t.Unknown()])),
    subSlotSetting: t.Optional(t.Intersect([SubSlotSettingSchema, t.Unknown()])),
  },
  { title: 'CreateSlotRequest' },
)

export const CreateSlotTypeRequestSchema = t.Object(
  {
    slotTypeName: t.Intersect([NameSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    slotTypeValues: t.Optional(t.Intersect([SlotTypeValuesSchema, t.Unknown()])),
    valueSelectionSetting: t.Optional(t.Intersect([SlotValueSelectionSettingSchema, t.Unknown()])),
    parentSlotTypeSignature: t.Optional(t.Intersect([SlotTypeSignatureSchema, t.Unknown()])),
    externalSourceSetting: t.Optional(t.Intersect([ExternalSourceSettingSchema, t.Unknown()])),
    compositeSlotTypeSetting: t.Optional(
      t.Intersect([CompositeSlotTypeSettingSchema, t.Unknown()]),
    ),
  },
  { title: 'CreateSlotTypeRequest' },
)

export const CreateUploadUrlRequestSchema = t.Object({}, { title: 'CreateUploadUrlRequest' })

export const SkipResourceInUseCheckSchema = t.Boolean()

export const DeleteBotAliasRequestSchema = t.Object({}, { title: 'DeleteBotAliasRequest' })

export const DeleteBotLocaleRequestSchema = t.Object({}, { title: 'DeleteBotLocaleRequest' })

export const DeleteBotRequestSchema = t.Object({}, { title: 'DeleteBotRequest' })

export const DeleteBotVersionRequestSchema = t.Object({}, { title: 'DeleteBotVersionRequest' })

export const DeleteCustomVocabularyRequestSchema = t.Object(
  {},
  { title: 'DeleteCustomVocabularyRequest' },
)

export const DeleteExportRequestSchema = t.Object({}, { title: 'DeleteExportRequest' })

export const DeleteImportRequestSchema = t.Object({}, { title: 'DeleteImportRequest' })

export const DeleteIntentRequestSchema = t.Object({}, { title: 'DeleteIntentRequest' })

export const DeleteResourcePolicyRequestSchema = t.Object(
  {},
  { title: 'DeleteResourcePolicyRequest' },
)

export const DeleteResourcePolicyStatementRequestSchema = t.Object(
  {},
  { title: 'DeleteResourcePolicyStatementRequest' },
)

export const DeleteSlotRequestSchema = t.Object({}, { title: 'DeleteSlotRequest' })

export const DeleteSlotTypeRequestSchema = t.Object({}, { title: 'DeleteSlotTypeRequest' })

export const SessionIdSchema = t.String({
  pattern: '[0-9a-zA-Z._:-]+',
  minLength: 2,
  maxLength: 100,
})

export const DeleteUtterancesRequestSchema = t.Object({}, { title: 'DeleteUtterancesRequest' })

export const DescribeBotAliasRequestSchema = t.Object({}, { title: 'DescribeBotAliasRequest' })

export const DescribeBotLocaleRequestSchema = t.Object({}, { title: 'DescribeBotLocaleRequest' })

export const DescribeBotRecommendationRequestSchema = t.Object(
  {},
  { title: 'DescribeBotRecommendationRequest' },
)

export const DescribeBotRequestSchema = t.Object({}, { title: 'DescribeBotRequest' })

export const DescribeBotVersionRequestSchema = t.Object({}, { title: 'DescribeBotVersionRequest' })

export const DescribeCustomVocabularyMetadataRequestSchema = t.Object(
  {},
  { title: 'DescribeCustomVocabularyMetadataRequest' },
)

export const DescribeExportRequestSchema = t.Object({}, { title: 'DescribeExportRequest' })

export const DescribeImportRequestSchema = t.Object({}, { title: 'DescribeImportRequest' })

export const DescribeIntentRequestSchema = t.Object({}, { title: 'DescribeIntentRequest' })

export const DescribeResourcePolicyRequestSchema = t.Object(
  {},
  { title: 'DescribeResourcePolicyRequest' },
)

export const DescribeSlotRequestSchema = t.Object({}, { title: 'DescribeSlotRequest' })

export const DescribeSlotTypeRequestSchema = t.Object({}, { title: 'DescribeSlotTypeRequest' })

export const ExportFiltersSchema = t.Array(ExportFilterSchema, { minItems: 1, maxItems: 1 })

export const ExportSortBySchema = t.Object(
  {
    attribute: t.Intersect([ExportSortAttributeSchema, t.Unknown()]),
    order: t.Intersect([SortOrderSchema, t.Unknown()]),
  },
  { description: 'Provides information about sorting a list of exports.' },
)

export const ImportFiltersSchema = t.Array(ImportFilterSchema, { minItems: 1, maxItems: 1 })

export const ImportSortBySchema = t.Object(
  {
    attribute: t.Intersect([ImportSortAttributeSchema, t.Unknown()]),
    order: t.Intersect([SortOrderSchema, t.Unknown()]),
  },
  { description: 'Provides information for sorting a list of imports.' },
)

export const IntentFiltersSchema = t.Array(IntentFilterSchema, { minItems: 1, maxItems: 1 })

export const IntentSortBySchema = t.Object(
  {
    attribute: t.Intersect([IntentSortAttributeSchema, t.Unknown()]),
    order: t.Intersect([SortOrderSchema, t.Unknown()]),
  },
  { description: 'Specifies attributes for sorting a list of intents.' },
)

export const ListAggregatedUtterancesRequestSchema = t.Object(
  {
    botAliasId: t.Optional(t.Intersect([BotAliasIdSchema, t.Unknown()])),
    botVersion: t.Optional(t.Intersect([BotVersionSchema, t.Unknown()])),
    localeId: t.Intersect([LocaleIdSchema, t.Unknown()]),
    aggregationDuration: t.Intersect([UtteranceAggregationDurationSchema, t.Unknown()]),
    sortBy: t.Optional(t.Intersect([AggregatedUtterancesSortBySchema, t.Unknown()])),
    filters: t.Optional(t.Intersect([AggregatedUtterancesFiltersSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'ListAggregatedUtterancesRequest' },
)

export const ListBotAliasesRequestSchema = t.Object(
  {
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'ListBotAliasesRequest' },
)

export const ListBotLocalesRequestSchema = t.Object(
  {
    sortBy: t.Optional(t.Intersect([BotLocaleSortBySchema, t.Unknown()])),
    filters: t.Optional(t.Intersect([BotLocaleFiltersSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'ListBotLocalesRequest' },
)

export const ListBotRecommendationsRequestSchema = t.Object(
  {
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'ListBotRecommendationsRequest' },
)

export const ListBotVersionsRequestSchema = t.Object(
  {
    sortBy: t.Optional(t.Intersect([BotVersionSortBySchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'ListBotVersionsRequest' },
)

export const ListBotsRequestSchema = t.Object(
  {
    sortBy: t.Optional(t.Intersect([BotSortBySchema, t.Unknown()])),
    filters: t.Optional(t.Intersect([BotFiltersSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'ListBotsRequest' },
)

export const ListBuiltInIntentsRequestSchema = t.Object(
  {
    sortBy: t.Optional(t.Intersect([BuiltInIntentSortBySchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([BuiltInsMaxResultsSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'ListBuiltInIntentsRequest' },
)

export const ListBuiltInSlotTypesRequestSchema = t.Object(
  {
    sortBy: t.Optional(t.Intersect([BuiltInSlotTypeSortBySchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([BuiltInsMaxResultsSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'ListBuiltInSlotTypesRequest' },
)

export const ListCustomVocabularyItemsRequestSchema = t.Object(
  {
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'ListCustomVocabularyItemsRequest' },
)

export const ListExportsRequestSchema = t.Object(
  {
    botId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    botVersion: t.Optional(t.Intersect([BotVersionSchema, t.Unknown()])),
    sortBy: t.Optional(t.Intersect([ExportSortBySchema, t.Unknown()])),
    filters: t.Optional(t.Intersect([ExportFiltersSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    localeId: t.Optional(t.Intersect([LocaleIdSchema, t.Unknown()])),
  },
  { title: 'ListExportsRequest' },
)

export const ListImportsRequestSchema = t.Object(
  {
    botId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    botVersion: t.Optional(t.Intersect([DraftBotVersionSchema, t.Unknown()])),
    sortBy: t.Optional(t.Intersect([ImportSortBySchema, t.Unknown()])),
    filters: t.Optional(t.Intersect([ImportFiltersSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    localeId: t.Optional(t.Intersect([LocaleIdSchema, t.Unknown()])),
  },
  { title: 'ListImportsRequest' },
)

export const ListIntentsRequestSchema = t.Object(
  {
    sortBy: t.Optional(t.Intersect([IntentSortBySchema, t.Unknown()])),
    filters: t.Optional(t.Intersect([IntentFiltersSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'ListIntentsRequest' },
)

export const ListRecommendedIntentsRequestSchema = t.Object(
  {
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListRecommendedIntentsRequest' },
)

export const SlotTypeSortBySchema = t.Object(
  {
    attribute: t.Intersect([SlotTypeSortAttributeSchema, t.Unknown()]),
    order: t.Intersect([SortOrderSchema, t.Unknown()]),
  },
  { description: 'Specifies attributes for sorting a list of slot types.' },
)

export const SlotTypeFiltersSchema = t.Array(SlotTypeFilterSchema, { minItems: 1, maxItems: 1 })

export const ListSlotTypesRequestSchema = t.Object(
  {
    sortBy: t.Optional(t.Intersect([SlotTypeSortBySchema, t.Unknown()])),
    filters: t.Optional(t.Intersect([SlotTypeFiltersSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'ListSlotTypesRequest' },
)

export const SlotSortBySchema = t.Object(
  {
    attribute: t.Intersect([SlotSortAttributeSchema, t.Unknown()]),
    order: t.Intersect([SortOrderSchema, t.Unknown()]),
  },
  { description: 'Specifies attributes for sorting a list of bots.' },
)

export const SlotFiltersSchema = t.Array(SlotFilterSchema, { minItems: 1, maxItems: 1 })

export const ListSlotsRequestSchema = t.Object(
  {
    sortBy: t.Optional(t.Intersect([SlotSortBySchema, t.Unknown()])),
    filters: t.Optional(t.Intersect([SlotFiltersSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'ListSlotsRequest' },
)

export const ListTagsForResourceRequestSchema = t.Object(
  {},
  { title: 'ListTagsForResourceRequest' },
)

export const PromptAttemptSchema = t.UnionEnum(
  ['Initial', 'Retry1', 'Retry2', 'Retry3', 'Retry4', 'Retry5'],
  { description: 'The attempt name of attempts of a prompt.', default: undefined },
)

export const SearchOrderSchema = t.UnionEnum(['Ascending', 'Descending'], { default: undefined })

export const SearchAssociatedTranscriptsRequestSchema = t.Object(
  {
    searchOrder: t.Optional(t.Intersect([SearchOrderSchema, t.Unknown()])),
    filters: t.Intersect([AssociatedTranscriptFiltersSchema, t.Unknown()]),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    nextIndex: t.Optional(t.Intersect([NextIndexSchema, t.Unknown()])),
  },
  { title: 'SearchAssociatedTranscriptsRequest' },
)

export const SlotShapeSchema = t.UnionEnum(['Scalar', 'List'], { default: undefined })

export const StartBotRecommendationRequestSchema = t.Object(
  {
    transcriptSourceSetting: t.Intersect([TranscriptSourceSettingSchema, t.Unknown()]),
    encryptionSetting: t.Optional(t.Intersect([EncryptionSettingSchema, t.Unknown()])),
  },
  { title: 'StartBotRecommendationRequest' },
)

export const StartImportRequestSchema = t.Object(
  {
    importId: t.Intersect([IdSchema, t.Unknown()]),
    resourceSpecification: t.Intersect([ImportResourceSpecificationSchema, t.Unknown()]),
    mergeStrategy: t.Intersect([MergeStrategySchema, t.Unknown()]),
    filePassword: t.Optional(t.Intersect([ImportExportFilePasswordSchema, t.Unknown()])),
  },
  { title: 'StartImportRequest' },
)

export const StopBotRecommendationRequestSchema = t.Object(
  {},
  { title: 'StopBotRecommendationRequest' },
)

export const TagKeyListSchema = t.Array(TagKeySchema, { minItems: 0, maxItems: 200 })

export const TagResourceRequestSchema = t.Object(
  { tags: t.Intersect([TagMapSchema, t.Unknown()]) },
  { title: 'TagResourceRequest' },
)

export const UntagResourceRequestSchema = t.Object({}, { title: 'UntagResourceRequest' })

export const UpdateBotAliasRequestSchema = t.Object(
  {
    botAliasName: t.Intersect([NameSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    botVersion: t.Optional(t.Intersect([BotVersionSchema, t.Unknown()])),
    botAliasLocaleSettings: t.Optional(t.Intersect([BotAliasLocaleSettingsMapSchema, t.Unknown()])),
    conversationLogSettings: t.Optional(t.Intersect([ConversationLogSettingsSchema, t.Unknown()])),
    sentimentAnalysisSettings: t.Optional(SentimentAnalysisSettingsSchema),
  },
  { title: 'UpdateBotAliasRequest' },
)

export const UpdateBotLocaleRequestSchema = t.Object(
  {
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    nluIntentConfidenceThreshold: t.Intersect([ConfidenceThresholdSchema, t.Unknown()]),
    voiceSettings: t.Optional(t.Intersect([VoiceSettingsSchema, t.Unknown()])),
  },
  { title: 'UpdateBotLocaleRequest' },
)

export const UpdateBotRecommendationRequestSchema = t.Object(
  { encryptionSetting: t.Intersect([EncryptionSettingSchema, t.Unknown()]) },
  { title: 'UpdateBotRecommendationRequest' },
)

export const UpdateBotRequestSchema = t.Object(
  {
    botName: t.Intersect([NameSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    roleArn: t.Intersect([RoleArnSchema, t.Unknown()]),
    dataPrivacy: t.Intersect([DataPrivacySchema, t.Unknown()]),
    idleSessionTTLInSeconds: t.Intersect([SessionTTLSchema, t.Unknown()]),
    botType: t.Optional(t.Intersect([BotTypeSchema, t.Unknown()])),
    botMembers: t.Optional(t.Intersect([BotMembersSchema, t.Unknown()])),
  },
  { title: 'UpdateBotRequest' },
)

export const UpdateExportRequestSchema = t.Object(
  { filePassword: t.Optional(t.Intersect([ImportExportFilePasswordSchema, t.Unknown()])) },
  { title: 'UpdateExportRequest' },
)

export const UpdateIntentRequestSchema = t.Object(
  {
    intentName: t.Intersect([NameSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    parentIntentSignature: t.Optional(t.Intersect([IntentSignatureSchema, t.Unknown()])),
    sampleUtterances: t.Optional(t.Intersect([SampleUtterancesListSchema, t.Unknown()])),
    dialogCodeHook: t.Optional(t.Intersect([DialogCodeHookSettingsSchema, t.Unknown()])),
    fulfillmentCodeHook: t.Optional(t.Intersect([FulfillmentCodeHookSettingsSchema, t.Unknown()])),
    slotPriorities: t.Optional(t.Intersect([SlotPrioritiesListSchema, t.Unknown()])),
    intentConfirmationSetting: t.Optional(
      t.Intersect([IntentConfirmationSettingSchema, t.Unknown()]),
    ),
    intentClosingSetting: t.Optional(t.Intersect([IntentClosingSettingSchema, t.Unknown()])),
    inputContexts: t.Optional(t.Intersect([InputContextsListSchema, t.Unknown()])),
    outputContexts: t.Optional(t.Intersect([OutputContextsListSchema, t.Unknown()])),
    kendraConfiguration: t.Optional(t.Intersect([KendraConfigurationSchema, t.Unknown()])),
    initialResponseSetting: t.Optional(t.Intersect([InitialResponseSettingSchema, t.Unknown()])),
  },
  { title: 'UpdateIntentRequest' },
)

export const UpdateResourcePolicyRequestSchema = t.Object(
  { policy: t.Intersect([PolicySchema, t.Unknown()]) },
  { title: 'UpdateResourcePolicyRequest' },
)

export const UpdateSlotRequestSchema = t.Object(
  {
    slotName: t.Intersect([NameSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    slotTypeId: t.Optional(t.Intersect([BuiltInOrCustomSlotTypeIdSchema, t.Unknown()])),
    valueElicitationSetting: t.Intersect([SlotValueElicitationSettingSchema, t.Unknown()]),
    obfuscationSetting: t.Optional(t.Intersect([ObfuscationSettingSchema, t.Unknown()])),
    multipleValuesSetting: t.Optional(t.Intersect([MultipleValuesSettingSchema, t.Unknown()])),
    subSlotSetting: t.Optional(t.Intersect([SubSlotSettingSchema, t.Unknown()])),
  },
  { title: 'UpdateSlotRequest' },
)

export const UpdateSlotTypeRequestSchema = t.Object(
  {
    slotTypeName: t.Intersect([NameSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    slotTypeValues: t.Optional(t.Intersect([SlotTypeValuesSchema, t.Unknown()])),
    valueSelectionSetting: t.Optional(t.Intersect([SlotValueSelectionSettingSchema, t.Unknown()])),
    parentSlotTypeSignature: t.Optional(t.Intersect([SlotTypeSignatureSchema, t.Unknown()])),
    externalSourceSetting: t.Optional(ExternalSourceSettingSchema),
    compositeSlotTypeSetting: t.Optional(
      t.Intersect([CompositeSlotTypeSettingSchema, t.Unknown()]),
    ),
  },
  { title: 'UpdateSlotTypeRequest' },
)
