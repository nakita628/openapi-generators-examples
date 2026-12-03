import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const IdSchema = type('string')
  .and(/^[0-9a-zA-Z]+$/)
  .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters'))

export type Id = typeof IdSchema.infer

export const BotVersionSchema = type('string')
  .and(/^(DRAFT|[0-9]+)$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 5 || ctx.mustBe('at most 5 characters'))

export type BotVersion = typeof BotVersionSchema.infer

export const LocaleIdSchema = type('string')

export type LocaleId = typeof LocaleIdSchema.infer

export const ItemIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))

export type ItemId = typeof ItemIdSchema.infer

export const ErrorMessageSchema = type('string')

export type ErrorMessage = typeof ErrorMessageSchema.infer

export const ErrorCodeSchema = type(
  "'DUPLICATE_INPUT' | 'RESOURCE_DOES_NOT_EXIST' | 'RESOURCE_ALREADY_EXISTS' | 'INTERNAL_SERVER_FAILURE'",
)

export type ErrorCode = typeof ErrorCodeSchema.infer

export const FailedCustomVocabularyItemSchema = type({
  'itemId?': type(ItemIdSchema).and(
    type('unknown').describe(
      'The unique item identifer for the failed custom vocabulary item from the custom vocabulary list.',
    ),
  ),
  'errorMessage?': type(ErrorMessageSchema).and(
    type('unknown').describe(
      'The error message for the failed custom vocabulary item from the custom vocabulary list.',
    ),
  ),
  'errorCode?': type(ErrorCodeSchema).and(
    type('unknown').describe(
      'The unique error code for the failed custom vocabulary item from the custom vocabulary list.',
    ),
  ),
}).describe('The unique failed custom vocabulary item from the custom vocabulary list.')

export type FailedCustomVocabularyItem = typeof FailedCustomVocabularyItemSchema.infer

export const FailedCustomVocabularyItemsSchema = type(FailedCustomVocabularyItemSchema).array()

export type FailedCustomVocabularyItems = typeof FailedCustomVocabularyItemsSchema.infer

export const PhraseSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type Phrase = typeof PhraseSchema.infer

export const WeightSchema = type('number.integer >= 1 & number.integer <= 3')

export type Weight = typeof WeightSchema.infer

export const CustomVocabularyItemSchema = type({
  itemId: type(ItemIdSchema).and(
    type('unknown').describe(
      'The unique item identifer for the custom vocabulary item from the custom vocabulary list.',
    ),
  ),
  phrase: type(PhraseSchema).and(
    type('unknown').describe(
      'The unique phrase for the custom vocabulary item from the custom vocabulary list.',
    ),
  ),
  'weight?': type(WeightSchema).and(
    type('unknown').describe(
      'The weight assigned for the custom vocabulary item from the custom vocabulary list.',
    ),
  ),
  'displayAs?': type(PhraseSchema).and(
    type('unknown').describe(
      'The DisplayAs value for the custom vocabulary item from the custom vocabulary list.',
    ),
  ),
}).describe('The unique custom vocabulary item from the custom vocabulary list.')

export type CustomVocabularyItem = typeof CustomVocabularyItemSchema.infer

export const CustomVocabularyItemsSchema = type(CustomVocabularyItemSchema).array()

export type CustomVocabularyItems = typeof CustomVocabularyItemsSchema.infer

export const BatchCreateCustomVocabularyItemResponseSchema = type({
  'botId?': type(IdSchema).and(
    type('unknown').describe('The identifier of the bot associated with this custom vocabulary.'),
  ),
  'botVersion?': type(BotVersionSchema).and(
    type('unknown').describe(
      'The identifier of the version of the bot associated with this custom vocabulary.',
    ),
  ),
  'localeId?': type(LocaleIdSchema).and(
    type('unknown').describe(
      'The identifier of the language and locale where this custom vocabulary is used. The string must match one of the supported locales. For more information, see <a href="https://docs.aws.amazon.com/lexv2/latest/dg/how-languages.html"> Supported Languages </a>.',
    ),
  ),
  'errors?': type(FailedCustomVocabularyItemsSchema).and(
    type('unknown').describe(
      'A list of custom vocabulary items that failed to create during the operation. The reason for the error is contained within each error object.',
    ),
  ),
  'resources?': type(CustomVocabularyItemsSchema).and(
    type('unknown').describe(
      'A list of custom vocabulary items that were successfully created during the operation.',
    ),
  ),
})

export type BatchCreateCustomVocabularyItemResponse =
  typeof BatchCreateCustomVocabularyItemResponseSchema.infer

export const NewCustomVocabularyItemSchema = type({
  phrase: type(PhraseSchema).and(
    type('unknown').describe(
      'The unique phrase for the new custom vocabulary item from the custom vocabulary list.',
    ),
  ),
  'weight?': type(WeightSchema).and(
    type('unknown').describe(
      'The weight assigned to the new custom vocabulary item from the custom vocabulary list.',
    ),
  ),
  'displayAs?': type(PhraseSchema).and(
    type('unknown').describe(
      'The display as value assigned to the new custom vocabulary item from the custom vocabulary list.',
    ),
  ),
}).describe('The new custom vocabulary item from the custom vocabulary list.')

export type NewCustomVocabularyItem = typeof NewCustomVocabularyItemSchema.infer

export const ThrottlingExceptionSchema = type('unknown')

export type ThrottlingException = typeof ThrottlingExceptionSchema.infer

export const ServiceQuotaExceededExceptionSchema = type('unknown')

export type ServiceQuotaExceededException = typeof ServiceQuotaExceededExceptionSchema.infer

export const ValidationExceptionSchema = type('unknown')

export type ValidationException = typeof ValidationExceptionSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const InternalServerExceptionSchema = type('unknown')

export type InternalServerException = typeof InternalServerExceptionSchema.infer

export const BatchDeleteCustomVocabularyItemResponseSchema = type({
  'botId?': type(IdSchema).and(
    type('unknown').describe('The identifier of the bot associated with this custom vocabulary.'),
  ),
  'botVersion?': type(BotVersionSchema).and(
    type('unknown').describe(
      'The identifier of the version of the bot associated with this custom vocabulary.',
    ),
  ),
  'localeId?': type(LocaleIdSchema).and(
    type('unknown').describe(
      'The identifier of the language and locale where this custom vocabulary is used. The string must match one of the supported locales. For more information, see Supported languages (https://docs.aws.amazon.com/lexv2/latest/dg/how-languages.html).',
    ),
  ),
  'errors?': type(FailedCustomVocabularyItemsSchema).and(
    type('unknown').describe(
      'A list of custom vocabulary items that failed to delete during the operation. The reason for the error is contained within each error object.',
    ),
  ),
  'resources?': type(CustomVocabularyItemsSchema).and(
    type('unknown').describe(
      'A list of custom vocabulary items that were successfully deleted during the operation.',
    ),
  ),
})

export type BatchDeleteCustomVocabularyItemResponse =
  typeof BatchDeleteCustomVocabularyItemResponseSchema.infer

export const CustomVocabularyEntryIdSchema = type({
  itemId: type(ItemIdSchema).and(
    type('unknown').describe('The unique item identifier for the custom vocabulary items.'),
  ),
}).describe('The unique entry identifier for the custom vocabulary items.')

export type CustomVocabularyEntryId = typeof CustomVocabularyEntryIdSchema.infer

export const BatchUpdateCustomVocabularyItemResponseSchema = type({
  'botId?': type(IdSchema).and(
    type('unknown').describe('The identifier of the bot associated with this custom vocabulary.'),
  ),
  'botVersion?': type(BotVersionSchema).and(
    type('unknown').describe(
      'The identifier of the version of the bot associated with this custom vocabulary.',
    ),
  ),
  'localeId?': type(LocaleIdSchema).and(
    type('unknown').describe(
      'The identifier of the language and locale where this custom vocabulary is used. The string must match one of the supported locales. For more information, see <a href="https://docs.aws.amazon.com/lexv2/latest/dg/how-languages.html"> Supported Languages </a>.',
    ),
  ),
  'errors?': type(FailedCustomVocabularyItemsSchema).and(
    type('unknown').describe(
      'A list of custom vocabulary items that failed to update during the operation. The reason for the error is contained within each error object.',
    ),
  ),
  'resources?': type(CustomVocabularyItemsSchema).and(
    type('unknown').describe(
      'A list of custom vocabulary items that were successfully updated during the operation.',
    ),
  ),
})

export type BatchUpdateCustomVocabularyItemResponse =
  typeof BatchUpdateCustomVocabularyItemResponseSchema.infer

export const DraftBotVersionSchema = type('string')
  .and(/^DRAFT$/)
  .narrow((data, ctx) => [...data].length === 5 || ctx.mustBe('exactly 5 characters'))

export type DraftBotVersion = typeof DraftBotVersionSchema.infer

export const BotLocaleStatusSchema = type(
  "'Creating' | 'Building' | 'Built' | 'ReadyExpressTesting' | 'Failed' | 'Deleting' | 'NotBuilt' | 'Importing' | 'Processing'",
)

export type BotLocaleStatus = typeof BotLocaleStatusSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type Timestamp = typeof TimestampSchema.infer

export const BuildBotLocaleResponseSchema = type({
  'botId?': type(IdSchema).and(type('unknown').describe('The identifier of the specified bot.')),
  'botVersion?': type(DraftBotVersionSchema).and(
    type('unknown').describe(
      'The version of the bot that was built. This is only the draft version of the bot.',
    ),
  ),
  'localeId?': type(LocaleIdSchema).and(
    type('unknown').describe('The language and locale specified of where the bot can be used.'),
  ),
  'botLocaleStatus?': type(BotLocaleStatusSchema).and(
    type('unknown').describe(
      "The bot's build status. When the status is <code>ReadyExpressTesting</code> you can test the bot using the utterances defined for the intents and slot types. When the status is <code>Built</code>, the bot is ready for use and can be tested using any utterance.",
    ),
  ),
  'lastBuildSubmittedDateTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'A timestamp indicating the date and time that the bot was last built for this locale.',
    ),
  ),
})

export type BuildBotLocaleResponse = typeof BuildBotLocaleResponseSchema.infer

export const PreconditionFailedExceptionSchema = type('unknown')

export type PreconditionFailedException = typeof PreconditionFailedExceptionSchema.infer

export const ConflictExceptionSchema = type('unknown')

export type ConflictException = typeof ConflictExceptionSchema.infer

export const NameSchema = type('string')
  .and(/^([0-9a-zA-Z][_-]?)+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type Name = typeof NameSchema.infer

export const DescriptionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))

export type Description = typeof DescriptionSchema.infer

export const RoleArnSchema = type('string')
  .and(/^arn:aws:iam::[0-9]{12}:role\/.*$/)
  .narrow((data, ctx) => [...data].length >= 32 || ctx.mustBe('at least 32 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type RoleArn = typeof RoleArnSchema.infer

export const ChildDirectedSchema = type('boolean')

export type ChildDirected = typeof ChildDirectedSchema.infer

export const DataPrivacySchema = type({
  childDirected: type(ChildDirectedSchema).and(
    type('unknown').describe(
      'For each Amazon Lex bot created with the Amazon Lex Model Building Service, you must specify whether your use of Amazon Lex is related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to the Children\'s Online Privacy Protection Act (COPPA) by specifying <code>true</code> or <code>false</code> in the <code>childDirected</code> field. By specifying <code>true</code> in the <code>childDirected</code> field, you confirm that your use of Amazon Lex <b>is</b> related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA. By specifying <code>false</code> in the <code>childDirected</code> field, you confirm that your use of Amazon Lex <b>is not</b> related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA. You may not specify a default value for the <code>childDirected</code> field that does not accurately reflect whether your use of Amazon Lex is related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA. If your use of Amazon Lex relates to a website, program, or other application that is directed in whole or in part, to children under age 13, you must obtain any required verifiable parental consent under COPPA. For information regarding the use of Amazon Lex in connection with websites, programs, or other applications that are directed or targeted, in whole or in part, to children under age 13, see the <a href="https://aws.amazon.com/lex/faqs#data-security">Amazon Lex FAQ</a>.',
    ),
  ),
}).describe(
  'By default, data stored by Amazon Lex is encrypted. The <code>DataPrivacy</code> structure provides settings that determine how Amazon Lex handles special cases of securing the data for your bot. ',
)

export type DataPrivacy = typeof DataPrivacySchema.infer

export const SessionTTLSchema = type('number.integer >= 60 & number.integer <= 86400')

export type SessionTTL = typeof SessionTTLSchema.infer

export const BotStatusSchema = type(
  "'Creating' | 'Available' | 'Inactive' | 'Deleting' | 'Failed' | 'Versioning' | 'Importing' | 'Updating'",
)

export type BotStatus = typeof BotStatusSchema.infer

export const TagValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TagValue = typeof TagValueSchema.infer

export const TagMapSchema = type({ '[string]': TagValueSchema })

export type TagMap = typeof TagMapSchema.infer

export const BotTypeSchema = type("'Bot' | 'BotNetwork'")

export type BotType = typeof BotTypeSchema.infer

export const BotAliasIdSchema = type('string')
  .and(/^(\bTSTALIASID\b|[0-9a-zA-Z]+)$/)
  .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters'))

export type BotAliasId = typeof BotAliasIdSchema.infer

export const BotAliasNameSchema = type('string')
  .and(/^(\bAmazonLexTestAlias\b|[0-9a-zA-Z][_-]?)+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type BotAliasName = typeof BotAliasNameSchema.infer

export const BotMemberSchema = type({
  botMemberId: type(IdSchema).and(
    type('unknown').describe('The unique ID of a bot that is a member of this network of bots.'),
  ),
  botMemberName: type(NameSchema).and(
    type('unknown').describe('The unique name of a bot that is a member of this network of bots.'),
  ),
  botMemberAliasId: type(BotAliasIdSchema).and(
    type('unknown').describe('The alias ID of a bot that is a member of this network of bots.'),
  ),
  botMemberAliasName: type(BotAliasNameSchema).and(
    type('unknown').describe('The alias name of a bot that is a member of this network of bots.'),
  ),
  botMemberVersion: type(BotVersionSchema).and(
    type('unknown').describe('The version of a bot that is a member of this network of bots.'),
  ),
}).describe('A bot that is a member of a network of bots.')

export type BotMember = typeof BotMemberSchema.infer

export const BotMembersSchema = type(type(BotMemberSchema).array()).and(
  type('0 <= unknown[] <= 10'),
)

export type BotMembers = typeof BotMembersSchema.infer

export const CreateBotResponseSchema = type({
  'botId?': type(IdSchema).and(
    type('unknown').describe(
      'A unique identifier for a particular bot. You use this to identify the bot when you call other Amazon Lex API operations.',
    ),
  ),
  'botName?': type(NameSchema).and(type('unknown').describe('The name specified for the bot.')),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('The description specified for the bot.'),
  ),
  'roleArn?': type(RoleArnSchema).and(
    type('unknown').describe('The IAM role specified for the bot.'),
  ),
  'dataPrivacy?': type(DataPrivacySchema).and(
    type('unknown').describe('The data privacy settings specified for the bot.'),
  ),
  'idleSessionTTLInSeconds?': type(SessionTTLSchema).and(
    type('unknown').describe('The session idle time specified for the bot.'),
  ),
  'botStatus?': type(BotStatusSchema).and(
    type('unknown').describe(
      'Shows the current status of the bot. The bot is first in the <code>Creating</code> status. Once the bot is read for use, it changes to the <code>Available</code> status. After the bot is created, you can use the <code>DRAFT</code> version of the bot.',
    ),
  ),
  'creationDateTime?': type(TimestampSchema).and(
    type('unknown').describe('A timestamp indicating the date and time that the bot was created.'),
  ),
  'botTags?': type(TagMapSchema).and(
    type('unknown').describe('A list of tags associated with the bot.'),
  ),
  'testBotAliasTags?': type(TagMapSchema).and(
    type('unknown').describe('A list of tags associated with the test alias for the bot.'),
  ),
  'botType?': type(BotTypeSchema).and(
    type('unknown').describe('The type of a bot that was created.'),
  ),
  'botMembers?': type(BotMembersSchema).and(
    type('unknown').describe('The list of bots in a network that was created.'),
  ),
})

export type CreateBotResponse = typeof CreateBotResponseSchema.infer

export const NumericalBotVersionSchema = type('string')
  .and(/^[0-9]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 5 || ctx.mustBe('at most 5 characters'))

export type NumericalBotVersion = typeof NumericalBotVersionSchema.infer

export const BooleanSchema = type('boolean')

export type Boolean = typeof BooleanSchema.infer

export const LambdaARNSchema = type('string')
  .and(
    /arn:aws:lambda:[a-z]+-[a-z]+-[0-9]:[0-9]{12}:function:[a-zA-Z0-9-_]+(\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})?(:[a-zA-Z0-9-_]+)?/,
  )
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type LambdaARN = typeof LambdaARNSchema.infer

export const CodeHookInterfaceVersionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 5 || ctx.mustBe('at most 5 characters'))

export type CodeHookInterfaceVersion = typeof CodeHookInterfaceVersionSchema.infer

export const LambdaCodeHookSchema = type({
  lambdaARN: type(LambdaARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the Lambda function.'),
  ),
  codeHookInterfaceVersion: type(CodeHookInterfaceVersionSchema).and(
    type('unknown').describe(
      'The version of the request-response that you want Amazon Lex to use to invoke your Lambda function.',
    ),
  ),
}).describe(
  "Specifies a Lambda function that verifies requests to a bot or fulfills the user's request to a bot.",
)

export type LambdaCodeHook = typeof LambdaCodeHookSchema.infer

export const CodeHookSpecificationSchema = type({ lambdaCodeHook: LambdaCodeHookSchema }).describe(
  'Contains information about code hooks that Amazon Lex calls during a conversation.',
)

export type CodeHookSpecification = typeof CodeHookSpecificationSchema.infer

export const BotAliasLocaleSettingsSchema = type({
  enabled: type(BooleanSchema).and(
    type('unknown').describe(
      "Determines whether the locale is enabled for the bot. If the value is <code>false</code>, the locale isn't available for use.",
    ),
  ),
  'codeHookSpecification?': type(CodeHookSpecificationSchema).and(
    type('unknown').describe('Specifies the Lambda function that should be used in the locale.'),
  ),
}).describe(
  "Specifies settings that are unique to a locale. For example, you can use different Lambda function depending on the bot's locale.",
)

export type BotAliasLocaleSettings = typeof BotAliasLocaleSettingsSchema.infer

export const BotAliasLocaleSettingsMapSchema = type({ '[string]': BotAliasLocaleSettingsSchema })

export type BotAliasLocaleSettingsMap = typeof BotAliasLocaleSettingsMapSchema.infer

export const CloudWatchLogGroupArnSchema = type('string')
  .and(/^arn:[\w\-]+:logs:[\w\-]+:[\d]{12}:log-group:[\.\-_\/#A-Za-z0-9]{1,512}(?::\*)?$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type CloudWatchLogGroupArn = typeof CloudWatchLogGroupArnSchema.infer

export const LogPrefixSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
)

export type LogPrefix = typeof LogPrefixSchema.infer

export const CloudWatchLogGroupLogDestinationSchema = type({
  cloudWatchLogGroupArn: type(CloudWatchLogGroupArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the log group where text and metadata logs are delivered.',
    ),
  ),
  logPrefix: type(LogPrefixSchema).and(
    type('unknown').describe(
      'The prefix of the log stream name within the log group that you specified ',
    ),
  ),
}).describe(
  'The Amazon CloudWatch Logs log group where the text and metadata logs are delivered. The log group must exist before you enable logging.',
)

export type CloudWatchLogGroupLogDestination = typeof CloudWatchLogGroupLogDestinationSchema.infer

export const TextLogDestinationSchema = type({
  cloudWatch: type(CloudWatchLogGroupLogDestinationSchema).and(
    type('unknown').describe(
      'Defines the Amazon CloudWatch Logs log group where text and metadata logs are delivered.',
    ),
  ),
}).describe('Defines the Amazon CloudWatch Logs destination log group for conversation text logs.')

export type TextLogDestination = typeof TextLogDestinationSchema.infer

export const TextLogSettingSchema = type({
  enabled: type(BooleanSchema).and(
    type('unknown').describe('Determines whether conversation logs should be stored for an alias.'),
  ),
  destination: TextLogDestinationSchema,
}).describe('Defines settings to enable text conversation logs.')

export type TextLogSetting = typeof TextLogSettingSchema.infer

export const TextLogSettingsListSchema = type(type(TextLogSettingSchema).array()).and(
  type('unknown[] == 1'),
)

export type TextLogSettingsList = typeof TextLogSettingsListSchema.infer

export const KmsKeyArnSchema = type('string')
  .and(/^arn:[\w\-]+:kms:[\w\-]+:[\d]{12}:(?:key\/[\w\-]+|alias\/[a-zA-Z0-9:\/_\-]{1,256})$/)
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type KmsKeyArn = typeof KmsKeyArnSchema.infer

export const S3BucketArnSchema = type('string')
  .and(/^arn:[\w\-]+:s3:::[a-z0-9][\.\-a-z0-9]{1,61}[a-z0-9]$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type S3BucketArn = typeof S3BucketArnSchema.infer

export const S3BucketLogDestinationSchema = type({
  'kmsKeyArn?': type(KmsKeyArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of an AWS Key Management Service (KMS) key for encrypting audio log files stored in an S3 bucket.',
    ),
  ),
  s3BucketArn: type(S3BucketArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of an Amazon S3 bucket where audio log files are stored.',
    ),
  ),
  logPrefix: type(LogPrefixSchema).and(
    type('unknown').describe('The S3 prefix to assign to audio log files.'),
  ),
}).describe('Specifies an Amazon S3 bucket for logging audio conversations')

export type S3BucketLogDestination = typeof S3BucketLogDestinationSchema.infer

export const AudioLogDestinationSchema = type({
  s3Bucket: type(S3BucketLogDestinationSchema).and(
    type('unknown').describe(
      'The Amazon S3 bucket where the audio log files are stored. The IAM role specified in the <code>roleArn</code> parameter of the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_CreateBot.html">CreateBot</a> operation must have permission to write to this bucket.',
    ),
  ),
}).describe(
  'The location of audio log files collected when conversation logging is enabled for a bot.',
)

export type AudioLogDestination = typeof AudioLogDestinationSchema.infer

export const AudioLogSettingSchema = type({
  enabled: type(BooleanSchema).and(
    type('unknown').describe('Determines whether audio logging in enabled for the bot.'),
  ),
  destination: AudioLogDestinationSchema,
}).describe(
  'Settings for logging audio of conversations between Amazon Lex and a user. You specify whether to log audio and the Amazon S3 bucket where the audio file is stored.',
)

export type AudioLogSetting = typeof AudioLogSettingSchema.infer

export const AudioLogSettingsListSchema = type(type(AudioLogSettingSchema).array()).and(
  type('unknown[] == 1'),
)

export type AudioLogSettingsList = typeof AudioLogSettingsListSchema.infer

export const ConversationLogSettingsSchema = type({
  'textLogSettings?': type(TextLogSettingsListSchema).and(
    type('unknown').describe('The Amazon CloudWatch Logs settings for logging text and metadata.'),
  ),
  'audioLogSettings?': type(AudioLogSettingsListSchema).and(
    type('unknown').describe('The Amazon S3 settings for logging audio to an S3 bucket.'),
  ),
}).describe(
  'Configures conversation logging that saves audio, text, and metadata for the conversations with your users.',
)

export type ConversationLogSettings = typeof ConversationLogSettingsSchema.infer

export const SentimentAnalysisSettingsSchema = type({
  detectSentiment: type(BooleanSchema).and(
    type('unknown').describe(
      'Sets whether Amazon Lex uses Amazon Comprehend to detect the sentiment of user utterances.',
    ),
  ),
}).describe(
  'Determines whether Amazon Lex will use Amazon Comprehend to detect the sentiment of user utterances.',
)

export type SentimentAnalysisSettings = typeof SentimentAnalysisSettingsSchema.infer

export const BotAliasStatusSchema = type("'Creating' | 'Available' | 'Deleting' | 'Failed'")

export type BotAliasStatus = typeof BotAliasStatusSchema.infer

export const CreateBotAliasResponseSchema = type({
  'botAliasId?': type(BotAliasIdSchema).and(
    type('unknown').describe('The unique identifier of the bot alias.'),
  ),
  'botAliasName?': type(NameSchema).and(
    type('unknown').describe('The name specified for the bot alias.'),
  ),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('The description specified for the bot alias.'),
  ),
  'botVersion?': type(NumericalBotVersionSchema).and(
    type('unknown').describe('The version of the bot associated with this alias.'),
  ),
  'botAliasLocaleSettings?': type(BotAliasLocaleSettingsMapSchema).and(
    type('unknown').describe('Configuration information for a specific locale.'),
  ),
  'conversationLogSettings?': type(ConversationLogSettingsSchema).and(
    type('unknown').describe('The conversation log settings specified for the alias.'),
  ),
  'sentimentAnalysisSettings?': SentimentAnalysisSettingsSchema,
  'botAliasStatus?': type(BotAliasStatusSchema).and(
    type('unknown').describe(
      'The current status of the alias. The alias is first put into the <code>Creating</code> state. When the alias is ready to be used, it is put into the <code>Available</code> state. You can use the <code>DescribeBotAlias</code> operation to get the current state of an alias.',
    ),
  ),
  'botId?': type(IdSchema).and(
    type('unknown').describe('The unique identifier of the bot that this alias applies to.'),
  ),
  'creationDateTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'A Unix timestamp indicating the date and time that the bot alias was created.',
    ),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe('A list of tags associated with the bot alias.'),
  ),
})

export type CreateBotAliasResponse = typeof CreateBotAliasResponseSchema.infer

export const LocaleNameSchema = type('string')

export type LocaleName = typeof LocaleNameSchema.infer

export const ConfidenceThresholdSchema = type('number >= 0 & number <= 1')

export type ConfidenceThreshold = typeof ConfidenceThresholdSchema.infer

export const VoiceIdSchema = type('string')

export type VoiceId = typeof VoiceIdSchema.infer

export const VoiceEngineSchema = type("'standard' | 'neural'")

export type VoiceEngine = typeof VoiceEngineSchema.infer

export const VoiceSettingsSchema = type({
  voiceId: type(VoiceIdSchema).and(
    type('unknown').describe('The identifier of the Amazon Polly voice to use.'),
  ),
  'engine?': type(VoiceEngineSchema).and(
    type('unknown').describe(
      '<p>Indicates the type of Amazon Polly voice that Amazon Lex should use for voice interaction with the user. For more information, see the <a href="https://docs.aws.amazon.com/polly/latest/dg/API_SynthesizeSpeech.html#polly-SynthesizeSpeech-request-Engine"> <code>engine</code> parameter of the <code>SynthesizeSpeech</code> operation</a> in the <i>Amazon Polly developer guide</i>.</p> <p>If you do not specify a value, the default is <code>standard</code>.</p>',
    ),
  ),
}).describe('Defines settings for using an Amazon Polly voice to communicate with a user.')

export type VoiceSettings = typeof VoiceSettingsSchema.infer

export const CreateBotLocaleResponseSchema = type({
  'botId?': type(IdSchema).and(type('unknown').describe('The specified bot identifier.')),
  'botVersion?': type(DraftBotVersionSchema).and(
    type('unknown').describe('The specified bot version.'),
  ),
  'localeName?': type(LocaleNameSchema).and(type('unknown').describe('The specified locale name.')),
  'localeId?': type(LocaleIdSchema).and(
    type('unknown').describe('The specified locale identifier.'),
  ),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('The specified description of the bot locale.'),
  ),
  'nluIntentConfidenceThreshold?': type(ConfidenceThresholdSchema).and(
    type('unknown').describe(
      'The specified confidence threshold for inserting the <code>AMAZON.FallbackIntent</code> and <code>AMAZON.KendraSearchIntent</code> intents.',
    ),
  ),
  'voiceSettings?': type(VoiceSettingsSchema).and(
    type('unknown').describe(
      'The Amazon Polly voice ID that Amazon Lex uses for voice interaction with the user.',
    ),
  ),
  'botLocaleStatus?': type(BotLocaleStatusSchema).and(
    type('unknown').describe(
      "<p>The status of the bot.</p> <p>When the status is <code>Creating</code> the bot locale is being configured. When the status is <code>Building</code> Amazon Lex is building the bot for testing and use.</p> <p>If the status of the bot is <code>ReadyExpressTesting</code>, you can test the bot using the exact utterances specified in the bots' intents. When the bot is ready for full testing or to run, the status is <code>Built</code>.</p> <p>If there was a problem with building the bot, the status is <code>Failed</code>. If the bot was saved but not built, the status is <code>NotBuilt</code>.</p>",
    ),
  ),
  'creationDateTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'A timestamp specifying the date and time that the bot locale was created.',
    ),
  ),
})

export type CreateBotLocaleResponse = typeof CreateBotLocaleResponseSchema.infer

export const BotVersionLocaleDetailsSchema = type({
  sourceBotVersion: type(BotVersionSchema).and(
    type('unknown').describe('The version of a bot used for a bot locale.'),
  ),
}).describe('The version of a bot used for a bot locale.')

export type BotVersionLocaleDetails = typeof BotVersionLocaleDetailsSchema.infer

export const BotVersionLocaleSpecificationSchema = type({
  '[string]': BotVersionLocaleDetailsSchema,
})

export type BotVersionLocaleSpecification = typeof BotVersionLocaleSpecificationSchema.infer

export const CreateBotVersionResponseSchema = type({
  'botId?': type(IdSchema).and(
    type('unknown').describe('The bot identifier specified in the request.'),
  ),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('The description of the version specified in the request.'),
  ),
  'botVersion?': type(NumericalBotVersionSchema).and(
    type('unknown').describe('The version number assigned to the version.'),
  ),
  'botVersionLocaleSpecification?': type(BotVersionLocaleSpecificationSchema).and(
    type('unknown').describe('The source versions used for each locale in the new version.'),
  ),
  'botStatus?': type(BotStatusSchema).and(
    type('unknown').describe(
      "When you send a request to create or update a bot, Amazon Lex sets the status response element to <code>Creating</code>. After Amazon Lex builds the bot, it sets status to <code>Available</code>. If Amazon Lex can't build the bot, it sets status to <code>Failed</code>.",
    ),
  ),
  'creationDateTime?': type(TimestampSchema).and(
    type('unknown').describe('A timestamp of the date and time that the version was created.'),
  ),
})

export type CreateBotVersionResponse = typeof CreateBotVersionResponseSchema.infer

export const BotExportSpecificationSchema = type({
  botId: type(IdSchema).and(
    type('unknown').describe('The identifier of the bot assigned by Amazon Lex.'),
  ),
  botVersion: type(BotVersionSchema).and(
    type('unknown').describe(
      'The version of the bot that was exported. This will be either <code>DRAFT</code> or the version number.',
    ),
  ),
}).describe('Provides the identity of a the bot that was exported.')

export type BotExportSpecification = typeof BotExportSpecificationSchema.infer

export const BotLocaleExportSpecificationSchema = type({
  botId: type(IdSchema).and(
    type('unknown').describe('The identifier of the bot to create the locale for.'),
  ),
  botVersion: type(BotVersionSchema).and(
    type('unknown').describe('The version of the bot to export.'),
  ),
  localeId: type(LocaleIdSchema).and(
    type('unknown').describe(
      'The identifier of the language and locale to export. The string must match one of the locales in the bot.',
    ),
  ),
}).describe('Provides the bot locale parameters required for exporting a bot locale.')

export type BotLocaleExportSpecification = typeof BotLocaleExportSpecificationSchema.infer

export const CustomVocabularyExportSpecificationSchema = type({
  botId: type(IdSchema).and(
    type('unknown').describe(
      'The identifier of the bot that contains the custom vocabulary to export.',
    ),
  ),
  botVersion: type(BotVersionSchema).and(
    type('unknown').describe(
      'The version of the bot that contains the custom vocabulary to export.',
    ),
  ),
  localeId: type(LocaleIdSchema).and(
    type('unknown').describe(
      'The locale of the bot that contains the custom vocabulary to export.',
    ),
  ),
}).describe('Provides the parameters required for exporting a custom vocabulary.')

export type CustomVocabularyExportSpecification =
  typeof CustomVocabularyExportSpecificationSchema.infer

export const ExportResourceSpecificationSchema = type({
  'botExportSpecification?': type(BotExportSpecificationSchema).and(
    type('unknown').describe('Parameters for exporting a bot.'),
  ),
  'botLocaleExportSpecification?': type(BotLocaleExportSpecificationSchema).and(
    type('unknown').describe('Parameters for exporting a bot locale.'),
  ),
  'customVocabularyExportSpecification?': type(CustomVocabularyExportSpecificationSchema).and(
    type('unknown').describe('The parameters required to export a custom vocabulary.'),
  ),
}).describe(
  'Provides information about the bot or bot locale that you want to export. You can specify the <code>botExportSpecification</code> or the <code>botLocaleExportSpecification</code>, but not both.',
)

export type ExportResourceSpecification = typeof ExportResourceSpecificationSchema.infer

export const ImportExportFileFormatSchema = type("'LexJson' | 'TSV'")

export type ImportExportFileFormat = typeof ImportExportFileFormatSchema.infer

export const ExportStatusSchema = type("'InProgress' | 'Completed' | 'Failed' | 'Deleting'")

export type ExportStatus = typeof ExportStatusSchema.infer

export const CreateExportResponseSchema = type({
  'exportId?': type(IdSchema).and(
    type('unknown').describe('An identifier for a specific request to create an export.'),
  ),
  'resourceSpecification?': type(ExportResourceSpecificationSchema).and(
    type('unknown').describe(
      'A description of the type of resource that was exported, either a bot or a bot locale.',
    ),
  ),
  'fileFormat?': type(ImportExportFileFormatSchema).and(
    type('unknown').describe('The file format used for the bot or bot locale definition files.'),
  ),
  'exportStatus?': type(ExportStatusSchema).and(
    type('unknown').describe(
      'The status of the export. When the status is <code>Completed</code>, you can use the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_DescribeExport.html">DescribeExport</a> operation to get the pre-signed S3 URL link to your exported bot or bot locale.',
    ),
  ),
  'creationDateTime?': type(TimestampSchema).and(
    type('unknown').describe('The date and time that the request to export a bot was created.'),
  ),
})

export type CreateExportResponse = typeof CreateExportResponseSchema.infer

export const IntentSignatureSchema = type('string')

export type IntentSignature = typeof IntentSignatureSchema.infer

export const UtteranceSchema = type('string')

export type Utterance = typeof UtteranceSchema.infer

export const SampleUtteranceSchema = type({
  utterance: type(UtteranceSchema).and(
    type('unknown').describe(
      'The sample utterance that Amazon Lex uses to build its machine-learning model to recognize intents.',
    ),
  ),
}).describe('A sample utterance that invokes an intent or respond to a slot elicitation prompt.')

export type SampleUtterance = typeof SampleUtteranceSchema.infer

export const SampleUtterancesListSchema = type(SampleUtteranceSchema).array()

export type SampleUtterancesList = typeof SampleUtterancesListSchema.infer

export const DialogCodeHookSettingsSchema = type({
  enabled: type(BooleanSchema).and(
    type('unknown').describe('Enables the dialog code hook so that it processes user requests.'),
  ),
}).describe(
  'Settings that determine the Lambda function that Amazon Lex uses for processing user responses.',
)

export type DialogCodeHookSettings = typeof DialogCodeHookSettingsSchema.infer

export const PlainTextMessageValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))

export type PlainTextMessageValue = typeof PlainTextMessageValueSchema.infer

export const PlainTextMessageSchema = type({
  value: type(PlainTextMessageValueSchema).and(
    type('unknown').describe('The message to send to the user.'),
  ),
}).describe('Defines an ASCII text message to send to the user.')

export type PlainTextMessage = typeof PlainTextMessageSchema.infer

export const CustomPayloadValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))

export type CustomPayloadValue = typeof CustomPayloadValueSchema.infer

export const CustomPayloadSchema = type({
  value: type(CustomPayloadValueSchema).and(
    type('unknown').describe('The string that is sent to your application.'),
  ),
}).describe(
  'A custom response string that Amazon Lex sends to your application. You define the content and structure the string.',
)

export type CustomPayload = typeof CustomPayloadSchema.infer

export const SSMLMessageValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))

export type SSMLMessageValue = typeof SSMLMessageValueSchema.infer

export const SSMLMessageSchema = type({
  value: type(SSMLMessageValueSchema).and(
    type('unknown').describe('The SSML text that defines the prompt.'),
  ),
}).describe('Defines a Speech Synthesis Markup Language (SSML) prompt.')

export type SSMLMessage = typeof SSMLMessageSchema.infer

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
    type('unknown').describe(
      'The text that appears on the button. Use this to tell the user what value is returned when they choose this button.',
    ),
  ),
  value: type(ButtonValueSchema).and(
    type('unknown').describe(
      'The value returned to Amazon Lex when the user chooses this button. This must be one of the slot values configured for the slot.',
    ),
  ),
}).describe('Describes a button to use on a response card used to gather slot values from a user.')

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
  'plainTextMessage?': type(PlainTextMessageSchema).and(
    type('unknown').describe('A message in plain text format.'),
  ),
  'customPayload?': type(CustomPayloadSchema).and(
    type('unknown').describe('A message in a custom format defined by the client application.'),
  ),
  'ssmlMessage?': type(SSMLMessageSchema).and(
    type('unknown').describe('A message in Speech Synthesis Markup Language (SSML).'),
  ),
  'imageResponseCard?': type(ImageResponseCardSchema).and(
    type('unknown').describe(
      'A message that defines a response card that the client application can show to the user.',
    ),
  ),
}).describe("The object that provides message text and it's type.")

export type Message = typeof MessageSchema.infer

export const MessageVariationsListSchema = type(type(MessageSchema).array()).and(
  type('0 <= unknown[] <= 2'),
)

export type MessageVariationsList = typeof MessageVariationsListSchema.infer

export const MessageGroupSchema = type({
  message: type(MessageSchema).and(
    type('unknown').describe('The primary message that Amazon Lex should send to the user.'),
  ),
  'variations?': type(MessageVariationsListSchema).and(
    type('unknown').describe(
      'Message variations to send to the user. When variations are defined, Amazon Lex chooses the primary message or one of the variations to send to the user.',
    ),
  ),
}).describe('Provides one or more messages that Amazon Lex should send to the user.')

export type MessageGroup = typeof MessageGroupSchema.infer

export const MessageGroupsListSchema = type(type(MessageGroupSchema).array()).and(
  type('1 <= unknown[] <= 5'),
)

export type MessageGroupsList = typeof MessageGroupsListSchema.infer

export const BoxedBooleanSchema = type('boolean')

export type BoxedBoolean = typeof BoxedBooleanSchema.infer

export const ResponseSpecificationSchema = type({
  messageGroups: type(MessageGroupsListSchema).and(
    type('unknown').describe(
      'A collection of responses that Amazon Lex can send to the user. Amazon Lex chooses the actual response to send at runtime.',
    ),
  ),
  'allowInterrupt?': type(BoxedBooleanSchema).and(
    type('unknown').describe(
      'Indicates whether the user can interrupt a speech response from Amazon Lex.',
    ),
  ),
}).describe('Specifies a list of message groups that Amazon Lex uses to respond the user input.')

export type ResponseSpecification = typeof ResponseSpecificationSchema.infer

export const DialogActionTypeSchema = type(
  "'ElicitIntent' | 'StartIntent' | 'ElicitSlot' | 'EvaluateConditional' | 'InvokeDialogCodeHook' | 'ConfirmIntent' | 'FulfillIntent' | 'CloseIntent' | 'EndConversation'",
)

export type DialogActionType = typeof DialogActionTypeSchema.infer

export const DialogActionSchema = type({
  type: type(DialogActionTypeSchema).and(
    type('unknown').describe('The action that the bot should execute. '),
  ),
  'slotToElicit?': type(NameSchema).and(
    type('unknown').describe(
      'If the dialog action is <code>ElicitSlot</code>, defines the slot to elicit from the user.',
    ),
  ),
  'suppressNextMessage?': type(BoxedBooleanSchema).and(
    type('unknown').describe('When true the next message for the intent is not used.'),
  ),
}).describe(
  ' Defines the action that the bot executes at runtime when the conversation reaches this step.',
)

export type DialogAction = typeof DialogActionSchema.infer

export const NonEmptyStringSchema = type('string').narrow(
  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
)

export type NonEmptyString = typeof NonEmptyStringSchema.infer

export const SlotValueSchema = type({
  'interpretedValue?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The value that Amazon Lex determines for the slot. The actual value depends on the setting of the value selection strategy for the bot. You can choose to use the value entered by the user, or you can have Amazon Lex choose the first value in the <code>resolvedValues</code> list.',
    ),
  ),
}).describe('The value to set in a slot.')

export type SlotValue = typeof SlotValueSchema.infer

export const SlotValueOverrideSchema = scope({
  SlotValueSchema: SlotValueSchema,
  SlotValuesSchema: 'SlotValueOverrideSchema[]',
  SlotValueOverrideSchema: [
    {
      'value?': ['SlotValueSchema', '&', ['unknown', '@', 'The current value of the slot.']],
      'values?': [
        'SlotValuesSchema',
        '&',
        [
          'unknown',
          '@',
          'A list of one or more values that the user provided for the slot. For example, for a slot that elicits pizza toppings, the values might be "pepperoni" and "pineapple."',
        ],
      ],
    },
    '@',
    'The slot values that Amazon Lex uses when it sets slot values in a dialog step.',
  ],
}).export().SlotValueOverrideSchema

export type SlotValueOverride = typeof SlotValueOverrideSchema.infer

export const SlotValuesSchema = scope({
  SlotValueSchema: SlotValueSchema,
  SlotValuesSchema: 'SlotValueOverrideSchema[]',
  SlotValueOverrideSchema: [
    {
      'value?': ['SlotValueSchema', '&', ['unknown', '@', 'The current value of the slot.']],
      'values?': [
        'SlotValuesSchema',
        '&',
        [
          'unknown',
          '@',
          'A list of one or more values that the user provided for the slot. For example, for a slot that elicits pizza toppings, the values might be "pepperoni" and "pineapple."',
        ],
      ],
    },
    '@',
    'The slot values that Amazon Lex uses when it sets slot values in a dialog step.',
  ],
}).export().SlotValuesSchema

export type SlotValues = typeof SlotValuesSchema.infer

export const SlotValueOverrideMapSchema = type({ '[string]': SlotValueOverrideSchema })

export type SlotValueOverrideMap = typeof SlotValueOverrideMapSchema.infer

export const IntentOverrideSchema = type({
  'name?': type(NameSchema).and(
    type('unknown').describe(
      "The name of the intent. Only required when you're switching intents.",
    ),
  ),
  'slots?': type(SlotValueOverrideMapSchema).and(
    type('unknown').describe(
      "A map of all of the slot value overrides for the intent. The name of the slot maps to the value of the slot. Slots that are not included in the map aren't overridden.,",
    ),
  ),
}).describe('Override settings to configure the intent state.')

export type IntentOverride = typeof IntentOverrideSchema.infer

export const StringSchema = type('string')

export type String = typeof StringSchema.infer

export const StringMapSchema = type({ '[string]': StringSchema })

export type StringMap = typeof StringMapSchema.infer

export const DialogStateSchema = type({
  'dialogAction?': DialogActionSchema,
  'intent?': IntentOverrideSchema,
  'sessionAttributes?': type(StringMapSchema).and(
    type('unknown').describe(
      'Map of key/value pairs representing session-specific context information. It contains application information passed between Amazon Lex and a client application.',
    ),
  ),
}).describe('The current state of the conversation with the user.')

export type DialogState = typeof DialogStateSchema.infer

export const ConditionExpressionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type ConditionExpression = typeof ConditionExpressionSchema.infer

export const ConditionSchema = type({
  expressionString: type(ConditionExpressionSchema).and(
    type('unknown').describe('The expression string that is evaluated. '),
  ),
}).describe('Provides an expression that evaluates to true or false. ')

export type Condition = typeof ConditionSchema.infer

export const ConditionalBranchSchema = type({
  name: type(NameSchema).and(type('unknown').describe('The name of the branch. ')),
  condition: type(ConditionSchema).and(
    type('unknown').describe(
      "Contains the expression to evaluate. If the condition is true, the branch's actions are taken.",
    ),
  ),
  nextStep: type(DialogStateSchema).and(
    type('unknown').describe('The next step in the conversation.'),
  ),
  'response?': ResponseSpecificationSchema,
}).describe('A set of actions that Amazon Lex should run if the condition is matched.')

export type ConditionalBranch = typeof ConditionalBranchSchema.infer

export const ConditionalBranchesSchema = type(type(ConditionalBranchSchema).array()).and(
  type('1 <= unknown[] <= 4'),
)

export type ConditionalBranches = typeof ConditionalBranchesSchema.infer

export const DefaultConditionalBranchSchema = type({
  'nextStep?': type(DialogStateSchema).and(
    type('unknown').describe('The next step in the conversation.'),
  ),
  'response?': ResponseSpecificationSchema,
}).describe('A set of actions that Amazon Lex should run if none of the other conditions are met.')

export type DefaultConditionalBranch = typeof DefaultConditionalBranchSchema.infer

export const ConditionalSpecificationSchema = type({
  active: type(BoxedBooleanSchema).and(
    type('unknown').describe(
      'Determines whether a conditional branch is active. When <code>active</code> is false, the conditions are not evaluated.',
    ),
  ),
  conditionalBranches: type(ConditionalBranchesSchema).and(
    type('unknown').describe(
      'A list of conditional branches. A conditional branch is made up of a condition, a response and a next step. The response and next step are executed when the condition is true.',
    ),
  ),
  defaultBranch: type(DefaultConditionalBranchSchema).and(
    type('unknown').describe(
      'The conditional branch that should be followed when the conditions for other branches are not satisfied. A conditional branch is made up of a condition, a response and a next step.',
    ),
  ),
}).describe(
  'Provides a list of conditional branches. Branches are evaluated in the order that they are entered in the list. The first branch with a condition that evaluates to true is executed. The last branch in the list is the default branch. The default branch should not have any condition expression. The default branch is executed if no other branch has a matching condition.',
)

export type ConditionalSpecification = typeof ConditionalSpecificationSchema.infer

export const PostFulfillmentStatusSpecificationSchema = type({
  'successResponse?': ResponseSpecificationSchema,
  'failureResponse?': ResponseSpecificationSchema,
  'timeoutResponse?': ResponseSpecificationSchema,
  'successNextStep?': type(DialogStateSchema).and(
    type('unknown').describe(
      'Specifies the next step in the conversation that Amazon Lex invokes when the fulfillment code hook completes successfully.',
    ),
  ),
  'successConditional?': type(ConditionalSpecificationSchema).and(
    type('unknown').describe(
      'A list of conditional branches to evaluate after the fulfillment code hook finishes successfully.',
    ),
  ),
  'failureNextStep?': type(DialogStateSchema).and(
    type('unknown').describe(
      'Specifies the next step the bot runs after the fulfillment code hook throws an exception or returns with the <code>State</code> field of the <code>Intent</code> object set to <code>Failed</code>.',
    ),
  ),
  'failureConditional?': type(ConditionalSpecificationSchema).and(
    type('unknown').describe(
      'A list of conditional branches to evaluate after the fulfillment code hook throws an exception or returns with the <code>State</code> field of the <code>Intent</code> object set to <code>Failed</code>.',
    ),
  ),
  'timeoutNextStep?': type(DialogStateSchema).and(
    type('unknown').describe(
      'Specifies the next step that the bot runs when the fulfillment code hook times out.',
    ),
  ),
  'timeoutConditional?': type(ConditionalSpecificationSchema).and(
    type('unknown').describe(
      'A list of conditional branches to evaluate if the fulfillment code hook times out.',
    ),
  ),
}).describe(
  'Provides a setting that determines whether the post-fulfillment response is sent to the user. For more information, see <a href="https://docs.aws.amazon.com/lexv2/latest/dg/streaming-progress.html#progress-complete">https://docs.aws.amazon.com/lexv2/latest/dg/streaming-progress.html#progress-complete</a> ',
)

export type PostFulfillmentStatusSpecification =
  typeof PostFulfillmentStatusSpecificationSchema.infer

export const FulfillmentStartResponseDelaySchema = type(
  'number.integer >= 1 & number.integer <= 900',
)

export type FulfillmentStartResponseDelay = typeof FulfillmentStartResponseDelaySchema.infer

export const FulfillmentStartResponseSpecificationSchema = type({
  delayInSeconds: type(FulfillmentStartResponseDelaySchema).and(
    type('unknown').describe(
      "The delay between when the Lambda fulfillment function starts running and the start message is played. If the Lambda function returns before the delay is over, the start message isn't played.",
    ),
  ),
  messageGroups: type(MessageGroupsListSchema).and(
    type('unknown').describe(
      'One to 5 message groups that contain start messages. Amazon Lex chooses one of the messages to play to the user.',
    ),
  ),
  'allowInterrupt?': type(BoxedBooleanSchema).and(
    type('unknown').describe(
      'Determines whether the user can interrupt the start message while it is playing.',
    ),
  ),
}).describe(
  'Provides settings for a message that is sent to the user when a fulfillment Lambda function starts running.',
)

export type FulfillmentStartResponseSpecification =
  typeof FulfillmentStartResponseSpecificationSchema.infer

export const FulfillmentUpdateResponseFrequencySchema = type(
  'number.integer >= 1 & number.integer <= 900',
)

export type FulfillmentUpdateResponseFrequency =
  typeof FulfillmentUpdateResponseFrequencySchema.infer

export const FulfillmentUpdateResponseSpecificationSchema = type({
  frequencyInSeconds: type(FulfillmentUpdateResponseFrequencySchema).and(
    type('unknown').describe(
      'The frequency that a message is sent to the user. When the period ends, Amazon Lex chooses a message from the message groups and plays it to the user. If the fulfillment Lambda returns before the first period ends, an update message is not played to the user.',
    ),
  ),
  messageGroups: type(MessageGroupsListSchema).and(
    type('unknown').describe(
      'One to 5 message groups that contain update messages. Amazon Lex chooses one of the messages to play to the user.',
    ),
  ),
  'allowInterrupt?': type(BoxedBooleanSchema).and(
    type('unknown').describe(
      'Determines whether the user can interrupt an update message while it is playing.',
    ),
  ),
}).describe(
  'Provides settings for a message that is sent periodically to the user while a fulfillment Lambda function is running.',
)

export type FulfillmentUpdateResponseSpecification =
  typeof FulfillmentUpdateResponseSpecificationSchema.infer

export const FulfillmentTimeoutSchema = type('number.integer >= 1 & number.integer <= 900')

export type FulfillmentTimeout = typeof FulfillmentTimeoutSchema.infer

export const FulfillmentUpdatesSpecificationSchema = type({
  active: type(BoxedBooleanSchema).and(
    type('unknown').describe(
      '<p>Determines whether fulfillment updates are sent to the user. When this field is true, updates are sent.</p> <p>If the <code>active</code> field is set to true, the <code>startResponse</code>, <code>updateResponse</code>, and <code>timeoutInSeconds</code> fields are required.</p>',
    ),
  ),
  'startResponse?': type(FulfillmentStartResponseSpecificationSchema).and(
    type('unknown').describe(
      'Provides configuration information for the message sent to users when the fulfillment Lambda functions starts running.',
    ),
  ),
  'updateResponse?': type(FulfillmentUpdateResponseSpecificationSchema).and(
    type('unknown').describe(
      'Provides configuration information for messages sent periodically to the user while the fulfillment Lambda function is running.',
    ),
  ),
  'timeoutInSeconds?': type(FulfillmentTimeoutSchema).and(
    type('unknown').describe(
      'The length of time that the fulfillment Lambda function should run before it times out.',
    ),
  ),
}).describe('Provides information for updating the user on the progress of fulfilling an intent.')

export type FulfillmentUpdatesSpecification = typeof FulfillmentUpdatesSpecificationSchema.infer

export const FulfillmentCodeHookSettingsSchema = type({
  enabled: type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether a Lambda function should be invoked to fulfill a specific intent.',
    ),
  ),
  'postFulfillmentStatusSpecification?': type(PostFulfillmentStatusSpecificationSchema).and(
    type('unknown').describe(
      'Provides settings for messages sent to the user for after the Lambda fulfillment function completes. Post-fulfillment messages can be sent for both streaming and non-streaming conversations.',
    ),
  ),
  'fulfillmentUpdatesSpecification?': type(FulfillmentUpdatesSpecificationSchema).and(
    type('unknown').describe(
      'Provides settings for update messages sent to the user for long-running Lambda fulfillment functions. Fulfillment updates can be used only with streaming conversations.',
    ),
  ),
  'active?': type(BoxedBooleanSchema).and(
    type('unknown').describe(
      "Determines whether the fulfillment code hook is used. When <code>active</code> is false, the code hook doesn't run.",
    ),
  ),
}).describe('Determines if a Lambda function should be invoked for a specific intent.')

export type FulfillmentCodeHookSettings = typeof FulfillmentCodeHookSettingsSchema.infer

export const PromptMaxRetriesSchema = type('number.integer >= 0 & number.integer <= 5')

export type PromptMaxRetries = typeof PromptMaxRetriesSchema.infer

export const MessageSelectionStrategySchema = type("'Random' | 'Ordered'")

export type MessageSelectionStrategy = typeof MessageSelectionStrategySchema.infer

export const AllowedInputTypesSchema = type({
  allowAudioInput: type(BoxedBooleanSchema).and(
    type('unknown').describe('Indicates whether audio input is allowed.'),
  ),
  allowDTMFInput: type(BoxedBooleanSchema).and(
    type('unknown').describe('Indicates whether DTMF input is allowed.'),
  ),
}).describe('Specifies the allowed input types.')

export type AllowedInputTypes = typeof AllowedInputTypesSchema.infer

export const TimeInMilliSecondsSchema = type('number.integer >= 1')

export type TimeInMilliSeconds = typeof TimeInMilliSecondsSchema.infer

export const AudioSpecificationSchema = type({
  maxLengthMs: type(TimeInMilliSecondsSchema).and(
    type('unknown').describe(
      'Time for how long Amazon Lex waits before speech input is truncated and the speech is returned to application.',
    ),
  ),
  endTimeoutMs: type(TimeInMilliSecondsSchema).and(
    type('unknown').describe(
      'Time for which a bot waits after the customer stops speaking to assume the utterance is finished.',
    ),
  ),
}).describe('Specifies the audio input specifications.')

export type AudioSpecification = typeof AudioSpecificationSchema.infer

export const MaxUtteranceDigitsSchema = type('number.integer >= 1 & number.integer <= 1024')

export type MaxUtteranceDigits = typeof MaxUtteranceDigitsSchema.infer

export const DTMFCharacterSchema = type('string').and(/^[A-D0-9#*]{1}$/)

export type DTMFCharacter = typeof DTMFCharacterSchema.infer

export const DTMFSpecificationSchema = type({
  maxLength: type(MaxUtteranceDigitsSchema).and(
    type('unknown').describe('The maximum number of DTMF digits allowed in an utterance.'),
  ),
  endTimeoutMs: type(TimeInMilliSecondsSchema).and(
    type('unknown').describe(
      'How long the bot should wait after the last DTMF character input before assuming that the input has concluded.',
    ),
  ),
  deletionCharacter: type(DTMFCharacterSchema).and(
    type('unknown').describe(
      'The DTMF character that clears the accumulated DTMF digits and immediately ends the input.',
    ),
  ),
  endCharacter: type(DTMFCharacterSchema).and(
    type('unknown').describe(
      'The DTMF character that immediately ends input. If the user does not press this character, the input ends after the end timeout.',
    ),
  ),
}).describe('Specifies the DTMF input specifications.')

export type DTMFSpecification = typeof DTMFSpecificationSchema.infer

export const AudioAndDTMFInputSpecificationSchema = type({
  startTimeoutMs: type(TimeInMilliSecondsSchema).and(
    type('unknown').describe(
      "Time for which a bot waits before assuming that the customer isn't going to speak or press a key. This timeout is shared between Audio and DTMF inputs.",
    ),
  ),
  'audioSpecification?': type(AudioSpecificationSchema).and(
    type('unknown').describe('Specifies the settings on audio input.'),
  ),
  'dtmfSpecification?': type(DTMFSpecificationSchema).and(
    type('unknown').describe('Specifies the settings on DTMF input.'),
  ),
}).describe('Specifies the audio and DTMF input specification.')

export type AudioAndDTMFInputSpecification = typeof AudioAndDTMFInputSpecificationSchema.infer

export const TextInputSpecificationSchema = type({
  startTimeoutMs: type(TimeInMilliSecondsSchema).and(
    type('unknown').describe(
      'Time for which a bot waits before re-prompting a customer for text input.',
    ),
  ),
}).describe('Specifies the text input specifications.')

export type TextInputSpecification = typeof TextInputSpecificationSchema.infer

export const PromptAttemptSpecificationSchema = type({
  'allowInterrupt?': type(BoxedBooleanSchema).and(
    type('unknown').describe(
      'Indicates whether the user can interrupt a speech prompt attempt from the bot.',
    ),
  ),
  allowedInputTypes: type(AllowedInputTypesSchema).and(
    type('unknown').describe('Indicates the allowed input types of the prompt attempt.'),
  ),
  'audioAndDTMFInputSpecification?': type(AudioAndDTMFInputSpecificationSchema).and(
    type('unknown').describe('Specifies the settings on audio and DTMF input.'),
  ),
  'textInputSpecification?': type(TextInputSpecificationSchema).and(
    type('unknown').describe('Specifies the settings on text input.'),
  ),
}).describe('Specifies the settings on a prompt attempt.')

export type PromptAttemptSpecification = typeof PromptAttemptSpecificationSchema.infer

export const PromptAttemptsSpecificationMapSchema = type({
  '[string]': PromptAttemptSpecificationSchema,
})

export type PromptAttemptsSpecificationMap = typeof PromptAttemptsSpecificationMapSchema.infer

export const PromptSpecificationSchema = type({
  messageGroups: type(MessageGroupsListSchema).and(
    type('unknown').describe(
      'A collection of messages that Amazon Lex can send to the user. Amazon Lex chooses the actual message to send at runtime.',
    ),
  ),
  maxRetries: type(PromptMaxRetriesSchema).and(
    type('unknown').describe(
      'The maximum number of times the bot tries to elicit a response from the user using this prompt.',
    ),
  ),
  'allowInterrupt?': type(BoxedBooleanSchema).and(
    type('unknown').describe(
      'Indicates whether the user can interrupt a speech prompt from the bot.',
    ),
  ),
  'messageSelectionStrategy?': type(MessageSelectionStrategySchema).and(
    type('unknown').describe(
      'Indicates how a message is selected from a message group among retries.',
    ),
  ),
  'promptAttemptsSpecification?': type(PromptAttemptsSpecificationMapSchema).and(
    type('unknown').describe('Specifies the advanced settings on each attempt of the prompt.'),
  ),
}).describe(
  'Specifies a list of message groups that Amazon Lex sends to a user to elicit a response.',
)

export type PromptSpecification = typeof PromptSpecificationSchema.infer

export const PostDialogCodeHookInvocationSpecificationSchema = type({
  'successResponse?': ResponseSpecificationSchema,
  'successNextStep?': type(DialogStateSchema).and(
    type('unknown').describe(
      'Specifics the next step the bot runs after the dialog code hook finishes successfully. ',
    ),
  ),
  'successConditional?': type(ConditionalSpecificationSchema).and(
    type('unknown').describe(
      'A list of conditional branches to evaluate after the dialog code hook finishes successfully.',
    ),
  ),
  'failureResponse?': ResponseSpecificationSchema,
  'failureNextStep?': type(DialogStateSchema).and(
    type('unknown').describe(
      'Specifies the next step the bot runs after the dialog code hook throws an exception or returns with the <code>State</code> field of the <code>Intent</code> object set to <code>Failed</code>.',
    ),
  ),
  'failureConditional?': type(ConditionalSpecificationSchema).and(
    type('unknown').describe(
      'A list of conditional branches to evaluate after the dialog code hook throws an exception or returns with the <code>State</code> field of the <code>Intent</code> object set to <code>Failed</code>.',
    ),
  ),
  'timeoutResponse?': ResponseSpecificationSchema,
  'timeoutNextStep?': type(DialogStateSchema).and(
    type('unknown').describe(
      'Specifies the next step that the bot runs when the code hook times out.',
    ),
  ),
  'timeoutConditional?': type(ConditionalSpecificationSchema).and(
    type('unknown').describe(
      'A list of conditional branches to evaluate if the code hook times out.',
    ),
  ),
}).describe('Specifies next steps to run after the dialog code hook finishes.')

export type PostDialogCodeHookInvocationSpecification =
  typeof PostDialogCodeHookInvocationSpecificationSchema.infer

export const DialogCodeHookInvocationSettingSchema = type({
  enableCodeHookInvocation: type(BoxedBooleanSchema).and(
    type('unknown').describe(
      'Indicates whether a Lambda function should be invoked for the dialog.',
    ),
  ),
  active: type(BoxedBooleanSchema).and(
    type('unknown').describe(
      'Determines whether a dialog code hook is used when the intent is activated.',
    ),
  ),
  'invocationLabel?': type(NameSchema).and(
    type('unknown').describe(
      'A label that indicates the dialog step from which the dialog code hook is happening.',
    ),
  ),
  postCodeHookSpecification: type(PostDialogCodeHookInvocationSpecificationSchema).and(
    type('unknown').describe(
      'Contains the responses and actions that Amazon Lex takes after the Lambda function is complete.',
    ),
  ),
}).describe(
  ' Settings that specify the dialog code hook that is called by Amazon Lex at a step of the conversation. ',
)

export type DialogCodeHookInvocationSetting = typeof DialogCodeHookInvocationSettingSchema.infer

export const ElicitationCodeHookInvocationSettingSchema = type({
  enableCodeHookInvocation: type(BoxedBooleanSchema).and(
    type('unknown').describe(
      'Indicates whether a Lambda function should be invoked for the dialog.',
    ),
  ),
  'invocationLabel?': type(NameSchema).and(
    type('unknown').describe(
      'A label that indicates the dialog step from which the dialog code hook is happening.',
    ),
  ),
}).describe(
  'Settings that specify the dialog code hook that is called by Amazon Lex between eliciting slot values.',
)

export type ElicitationCodeHookInvocationSetting =
  typeof ElicitationCodeHookInvocationSettingSchema.infer

export const IntentConfirmationSettingSchema = type({
  promptSpecification: type(PromptSpecificationSchema).and(
    type('unknown').describe(
      '<p>Prompts the user to confirm the intent. This question should have a yes or no answer.</p> <p>Amazon Lex uses this prompt to ensure that the user acknowledges that the intent is ready for fulfillment. For example, with the <code>OrderPizza</code> intent, you might want to confirm that the order is correct before placing it. For other intents, such as intents that simply respond to user questions, you might not need to ask the user for confirmation before providing the information. </p>',
    ),
  ),
  'declinationResponse?': type(ResponseSpecificationSchema).and(
    type('unknown').describe(
      'When the user answers "no" to the question defined in <code>promptSpecification</code>, Amazon Lex responds with this response to acknowledge that the intent was canceled. ',
    ),
  ),
  'active?': type(BoxedBooleanSchema).and(
    type('unknown').describe(
      "Specifies whether the intent's confirmation is sent to the user. When this field is false, confirmation and declination responses aren't sent. If the <code>active</code> field isn't specified, the default is true.",
    ),
  ),
  'confirmationResponse?': ResponseSpecificationSchema,
  'confirmationNextStep?': type(DialogStateSchema).and(
    type('unknown').describe(
      'Specifies the next step that the bot executes when the customer confirms the intent.',
    ),
  ),
  'confirmationConditional?': type(ConditionalSpecificationSchema).and(
    type('unknown').describe(
      'A list of conditional branches to evaluate after the intent is closed.',
    ),
  ),
  'declinationNextStep?': type(DialogStateSchema).and(
    type('unknown').describe(
      'Specifies the next step that the bot executes when the customer declines the intent.',
    ),
  ),
  'declinationConditional?': type(ConditionalSpecificationSchema).and(
    type('unknown').describe(
      'A list of conditional branches to evaluate after the intent is declined.',
    ),
  ),
  'failureResponse?': ResponseSpecificationSchema,
  'failureNextStep?': type(DialogStateSchema).and(
    type('unknown').describe(
      'The next step to take in the conversation if the confirmation step fails.',
    ),
  ),
  'failureConditional?': ConditionalSpecificationSchema,
  'codeHook?': type(DialogCodeHookInvocationSettingSchema).and(
    type('unknown').describe(
      "The <code>DialogCodeHookInvocationSetting</code> object associated with intent's confirmation step. The dialog code hook is triggered based on these invocation settings when the confirmation next step or declination next step or failure next step is <code>InvokeDialogCodeHook</code>. ",
    ),
  ),
  'elicitationCodeHook?': type(ElicitationCodeHookInvocationSettingSchema).and(
    type('unknown').describe(
      'The <code>DialogCodeHookInvocationSetting</code> used when the code hook is invoked during confirmation prompt retries.',
    ),
  ),
}).describe(
  'Provides a prompt for making sure that the user is ready for the intent to be fulfilled.',
)

export type IntentConfirmationSetting = typeof IntentConfirmationSettingSchema.infer

export const IntentClosingSettingSchema = type({
  'closingResponse?': type(ResponseSpecificationSchema).and(
    type('unknown').describe(
      'The response that Amazon Lex sends to the user when the intent is complete.',
    ),
  ),
  'active?': type(BoxedBooleanSchema).and(
    type('unknown').describe(
      "Specifies whether an intent's closing response is used. When this field is false, the closing response isn't sent to the user. If the <code>active</code> field isn't specified, the default is true.",
    ),
  ),
  'nextStep?': type(DialogStateSchema).and(
    type('unknown').describe(
      "Specifies the next step that the bot executes after playing the intent's closing response.",
    ),
  ),
  'conditional?': type(ConditionalSpecificationSchema).and(
    type('unknown').describe(
      "A list of conditional branches associated with the intent's closing response. These branches are executed when the <code>nextStep</code> attribute is set to <code>EvalutateConditional</code>.",
    ),
  ),
}).describe(
  'Provides a statement the Amazon Lex conveys to the user when the intent is successfully fulfilled.',
)

export type IntentClosingSetting = typeof IntentClosingSettingSchema.infer

export const InputContextSchema = type({
  name: type(NameSchema).and(type('unknown').describe('The name of the context.')),
}).describe('The name of a context that must be active for an intent to be selected by Amazon Lex.')

export type InputContext = typeof InputContextSchema.infer

export const InputContextsListSchema = type(type(InputContextSchema).array()).and(
  type('0 <= unknown[] <= 5'),
)

export type InputContextsList = typeof InputContextsListSchema.infer

export const ContextTimeToLiveInSecondsSchema = type(
  'number.integer >= 5 & number.integer <= 86400',
)

export type ContextTimeToLiveInSeconds = typeof ContextTimeToLiveInSecondsSchema.infer

export const ContextTurnsToLiveSchema = type('number.integer >= 1 & number.integer <= 20')

export type ContextTurnsToLive = typeof ContextTurnsToLiveSchema.infer

export const OutputContextSchema = type({
  name: type(NameSchema).and(type('unknown').describe('The name of the output context.')),
  timeToLiveInSeconds: type(ContextTimeToLiveInSecondsSchema).and(
    type('unknown').describe(
      'The amount of time, in seconds, that the output context should remain active. The time is figured from the first time the context is sent to the user.',
    ),
  ),
  turnsToLive: type(ContextTurnsToLiveSchema).and(
    type('unknown').describe(
      'The number of conversation turns that the output context should remain active. The number of turns is counted from the first time that the context is sent to the user.',
    ),
  ),
}).describe('Describes a session context that is activated when an intent is fulfilled.')

export type OutputContext = typeof OutputContextSchema.infer

export const OutputContextsListSchema = type(type(OutputContextSchema).array()).and(
  type('0 <= unknown[] <= 10'),
)

export type OutputContextsList = typeof OutputContextsListSchema.infer

export const KendraIndexArnSchema = type('string')
  .and(/^arn:aws:kendra:[a-z]+-[a-z]+-[0-9]:[0-9]{12}:index\/[a-zA-Z0-9][a-zA-Z0-9_-]*$/)
  .narrow((data, ctx) => [...data].length >= 32 || ctx.mustBe('at least 32 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type KendraIndexArn = typeof KendraIndexArnSchema.infer

export const QueryFilterStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))

export type QueryFilterString = typeof QueryFilterStringSchema.infer

export const KendraConfigurationSchema = type({
  kendraIndex: type(KendraIndexArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Amazon Kendra index that you want the AMAZON.KendraSearchIntent intent to search. The index must be in the same account and Region as the Amazon Lex bot.',
    ),
  ),
  'queryFilterStringEnabled?': type(BooleanSchema).and(
    type('unknown').describe(
      'Determines whether the AMAZON.KendraSearchIntent intent uses a custom query string to query the Amazon Kendra index.',
    ),
  ),
  'queryFilterString?': type(QueryFilterStringSchema).and(
    type('unknown').describe(
      'A query filter that Amazon Lex sends to Amazon Kendra to filter the response from a query. The filter is in the format defined by Amazon Kendra. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/filtering.html">Filtering queries</a>.',
    ),
  ),
}).describe(
  "Provides configuration information for the AMAZON.KendraSearchIntent intent. When you use this intent, Amazon Lex searches the specified Amazon Kendra index and returns documents from the index that match the user's utterance.",
)

export type KendraConfiguration = typeof KendraConfigurationSchema.infer

export const InitialResponseSettingSchema = type({
  'initialResponse?': ResponseSpecificationSchema,
  'nextStep?': type(DialogStateSchema).and(
    type('unknown').describe('The next step in the conversation.'),
  ),
  'conditional?': ConditionalSpecificationSchema,
  'codeHook?': DialogCodeHookInvocationSettingSchema,
}).describe(
  'Configuration setting for a response sent to the user before Amazon Lex starts eliciting slots.',
)

export type InitialResponseSetting = typeof InitialResponseSettingSchema.infer

export const CreateIntentResponseSchema = type({
  'intentId?': type(IdSchema).and(type('unknown').describe('A unique identifier for the intent.')),
  'intentName?': type(NameSchema).and(
    type('unknown').describe('The name specified for the intent.'),
  ),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('The description specified for the intent.'),
  ),
  'parentIntentSignature?': type(IntentSignatureSchema).and(
    type('unknown').describe('The signature of the parent intent specified for the intent.'),
  ),
  'sampleUtterances?': type(SampleUtterancesListSchema).and(
    type('unknown').describe('The sample utterances specified for the intent.'),
  ),
  'dialogCodeHook?': type(DialogCodeHookSettingsSchema).and(
    type('unknown').describe('The dialog Lambda function specified for the intent.'),
  ),
  'fulfillmentCodeHook?': type(FulfillmentCodeHookSettingsSchema).and(
    type('unknown').describe('The fulfillment Lambda function specified for the intent.'),
  ),
  'intentConfirmationSetting?': type(IntentConfirmationSettingSchema).and(
    type('unknown').describe('The confirmation setting specified for the intent.'),
  ),
  'intentClosingSetting?': type(IntentClosingSettingSchema).and(
    type('unknown').describe('The closing setting specified for the intent.'),
  ),
  'inputContexts?': type(InputContextsListSchema).and(
    type('unknown').describe('The list of input contexts specified for the intent.'),
  ),
  'outputContexts?': type(OutputContextsListSchema).and(
    type('unknown').describe('The list of output contexts specified for the intent.'),
  ),
  'kendraConfiguration?': type(KendraConfigurationSchema).and(
    type('unknown').describe(
      'Configuration for searching a Amazon Kendra index specified for the intent.',
    ),
  ),
  'botId?': type(IdSchema).and(
    type('unknown').describe('The identifier of the bot associated with the intent.'),
  ),
  'botVersion?': type(DraftBotVersionSchema).and(
    type('unknown').describe(
      'The identifier of the version of the bot associated with the intent.',
    ),
  ),
  'localeId?': type(LocaleIdSchema).and(
    type('unknown').describe('The locale that the intent is specified to use.'),
  ),
  'creationDateTime?': type(TimestampSchema).and(
    type('unknown').describe('A timestamp of the date and time that the intent was created.'),
  ),
  'initialResponseSetting?': type(InitialResponseSettingSchema).and(
    type('unknown').describe(
      'Configuration settings for the response that is sent to the user at the beginning of a conversation, before eliciting slot values.',
    ),
  ),
})

export type CreateIntentResponse = typeof CreateIntentResponseSchema.infer

export const AmazonResourceNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1011 || ctx.mustBe('at most 1011 characters'))

export type AmazonResourceName = typeof AmazonResourceNameSchema.infer

export const RevisionIdSchema = type('string')
  .and(/^[0-9]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 5 || ctx.mustBe('at most 5 characters'))

export type RevisionId = typeof RevisionIdSchema.infer

export const CreateResourcePolicyResponseSchema = type({
  'resourceArn?': type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the bot or bot alias that the resource policy was attached to.',
    ),
  ),
  'revisionId?': type(RevisionIdSchema).and(
    type('unknown').describe(
      'The current revision of the resource policy. Use the revision ID to make sure that you are updating the most current version of a resource policy when you add a policy statement to a resource, delete a resource, or update a resource.',
    ),
  ),
})

export type CreateResourcePolicyResponse = typeof CreateResourcePolicyResponseSchema.infer

export const CreateResourcePolicyStatementResponseSchema = type({
  'resourceArn?': type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the bot or bot alias that the resource policy is attached to.',
    ),
  ),
  'revisionId?': type(RevisionIdSchema).and(
    type('unknown').describe(
      'The current revision of the resource policy. Use the revision ID to make sure that you are updating the most current version of a resource policy when you add a policy statement to a resource, delete a resource, or update a resource.',
    ),
  ),
})

export type CreateResourcePolicyStatementResponse =
  typeof CreateResourcePolicyStatementResponseSchema.infer

export const ServicePrincipalSchema = type('string')
  .and(/^[0-9a-zA-Z_.]+$/)
  .narrow((data, ctx) => [...data].length >= 15 || ctx.mustBe('at least 15 characters'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type ServicePrincipal = typeof ServicePrincipalSchema.infer

export const PrincipalArnSchema = type('string')
  .and(/^arn:aws:iam::[0-9]{12}:(root|(user|role)\/.*)$/)
  .narrow((data, ctx) => [...data].length >= 30 || ctx.mustBe('at least 30 characters'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type PrincipalArn = typeof PrincipalArnSchema.infer

export const PrincipalSchema = type({
  'service?': type(ServicePrincipalSchema).and(
    type('unknown').describe(
      'The name of the AWS service that should allowed or denied access to an Amazon Lex action.',
    ),
  ),
  'arn?': type(PrincipalArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the principal.'),
  ),
}).describe(
  'The IAM principal that you allowing or denying access to an Amazon Lex action. You must provide a <code>service</code> or an <code>arn</code>, but not both in the same statement. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_principal.html"> AWS JSON policy elements: Principal </a>.',
)

export type Principal = typeof PrincipalSchema.infer

export const OperationSchema = type('string')
  .and(/lex:[a-zA-Z*]+$/)
  .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))

export type Operation = typeof OperationSchema.infer

export const ConditionValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type ConditionValue = typeof ConditionValueSchema.infer

export const ConditionKeyValueMapSchema = type({ '[string]': ConditionValueSchema })

export type ConditionKeyValueMap = typeof ConditionKeyValueMapSchema.infer

export const BuiltInOrCustomSlotTypeIdSchema = type('string')
  .and(/^((AMAZON\.)[a-zA-Z_]+?|[0-9a-zA-Z]+)$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters'))

export type BuiltInOrCustomSlotTypeId = typeof BuiltInOrCustomSlotTypeIdSchema.infer

export const SlotDefaultValueStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 202 || ctx.mustBe('at most 202 characters'))

export type SlotDefaultValueString = typeof SlotDefaultValueStringSchema.infer

export const SlotDefaultValueSchema = type({
  defaultValue: type(SlotDefaultValueStringSchema).and(
    type('unknown').describe(
      "The default value to use when a user doesn't provide a value for a slot.",
    ),
  ),
}).describe("Specifies the default value to use when a user doesn't provide a value for a slot.")

export type SlotDefaultValue = typeof SlotDefaultValueSchema.infer

export const SlotDefaultValueListSchema = type(type(SlotDefaultValueSchema).array()).and(
  type('0 <= unknown[] <= 10'),
)

export type SlotDefaultValueList = typeof SlotDefaultValueListSchema.infer

export const SlotDefaultValueSpecificationSchema = type({
  defaultValueList: type(SlotDefaultValueListSchema).and(
    type('unknown').describe(
      'A list of default values. Amazon Lex chooses the default value to use in the order that they are presented in the list.',
    ),
  ),
}).describe('Defines a list of values that Amazon Lex should use as the default value for a slot.')

export type SlotDefaultValueSpecification = typeof SlotDefaultValueSpecificationSchema.infer

export const SlotConstraintSchema = type("'Required' | 'Optional'")

export type SlotConstraint = typeof SlotConstraintSchema.infer

export const StillWaitingResponseFrequencySchema = type(
  'number.integer >= 1 & number.integer <= 300',
)

export type StillWaitingResponseFrequency = typeof StillWaitingResponseFrequencySchema.infer

export const StillWaitingResponseTimeoutSchema = type('number.integer >= 1 & number.integer <= 900')

export type StillWaitingResponseTimeout = typeof StillWaitingResponseTimeoutSchema.infer

export const StillWaitingResponseSpecificationSchema = type({
  messageGroups: type(MessageGroupsListSchema).and(
    type('unknown').describe(
      'One or more message groups, each containing one or more messages, that define the prompts that Amazon Lex sends to the user.',
    ),
  ),
  frequencyInSeconds: type(StillWaitingResponseFrequencySchema).and(
    type('unknown').describe(
      'How often a message should be sent to the user. Minimum of 1 second, maximum of 5 minutes.',
    ),
  ),
  timeoutInSeconds: type(StillWaitingResponseTimeoutSchema).and(
    type('unknown').describe(
      'If Amazon Lex waits longer than this length of time for a response, it will stop sending messages.',
    ),
  ),
  'allowInterrupt?': type(BoxedBooleanSchema).and(
    type('unknown').describe(
      'Indicates that the user can interrupt the response by speaking while the message is being played.',
    ),
  ),
}).describe(
  'Defines the messages that Amazon Lex sends to a user to remind them that the bot is waiting for a response.',
)

export type StillWaitingResponseSpecification = typeof StillWaitingResponseSpecificationSchema.infer

export const WaitAndContinueSpecificationSchema = type({
  waitingResponse: type(ResponseSpecificationSchema).and(
    type('unknown').describe(
      'The response that Amazon Lex sends to indicate that the bot is waiting for the conversation to continue.',
    ),
  ),
  continueResponse: type(ResponseSpecificationSchema).and(
    type('unknown').describe(
      'The response that Amazon Lex sends to indicate that the bot is ready to continue the conversation.',
    ),
  ),
  'stillWaitingResponse?': type(StillWaitingResponseSpecificationSchema).and(
    type('unknown').describe(
      'A response that Amazon Lex sends periodically to the user to indicate that the bot is still waiting for input from the user.',
    ),
  ),
  'active?': type(BoxedBooleanSchema).and(
    type('unknown').describe(
      "Specifies whether the bot will wait for a user to respond. When this field is false, wait and continue responses for a slot aren't used. If the <code>active</code> field isn't specified, the default is true.",
    ),
  ),
}).describe(
  'Specifies the prompts that Amazon Lex uses while a bot is waiting for customer input. ',
)

export type WaitAndContinueSpecification = typeof WaitAndContinueSpecificationSchema.infer

export const SlotCaptureSettingSchema = type({
  'captureResponse?': ResponseSpecificationSchema,
  'captureNextStep?': type(DialogStateSchema).and(
    type('unknown').describe(
      'Specifies the next step that the bot runs when the slot value is captured before the code hook times out.',
    ),
  ),
  'captureConditional?': type(ConditionalSpecificationSchema).and(
    type('unknown').describe(
      'A list of conditional branches to evaluate after the slot value is captured.',
    ),
  ),
  'failureResponse?': ResponseSpecificationSchema,
  'failureNextStep?': type(DialogStateSchema).and(
    type('unknown').describe(
      'Specifies the next step that the bot runs when the slot value code is not recognized.',
    ),
  ),
  'failureConditional?': type(ConditionalSpecificationSchema).and(
    type('unknown').describe(
      "A list of conditional branches to evaluate when the slot value isn't captured.",
    ),
  ),
  'codeHook?': type(DialogCodeHookInvocationSettingSchema).and(
    type('unknown').describe(
      'Code hook called after Amazon Lex successfully captures a slot value.',
    ),
  ),
  'elicitationCodeHook?': type(ElicitationCodeHookInvocationSettingSchema).and(
    type('unknown').describe("Code hook called when Amazon Lex doesn't capture a slot value."),
  ),
}).describe('Settings used when Amazon Lex successfully captures a slot value from a user.')

export type SlotCaptureSetting = typeof SlotCaptureSettingSchema.infer

export const SlotValueElicitationSettingSchema = type({
  'defaultValueSpecification?': type(SlotDefaultValueSpecificationSchema).and(
    type('unknown').describe(
      "A list of default values for a slot. Default values are used when Amazon Lex hasn't determined a value for a slot. You can specify default values from context variables, session attributes, and defined values.",
    ),
  ),
  slotConstraint: type(SlotConstraintSchema).and(
    type('unknown').describe('Specifies whether the slot is required or optional.'),
  ),
  'promptSpecification?': type(PromptSpecificationSchema).and(
    type('unknown').describe(
      'The prompt that Amazon Lex uses to elicit the slot value from the user.',
    ),
  ),
  'sampleUtterances?': type(SampleUtterancesListSchema).and(
    type('unknown').describe(
      'If you know a specific pattern that users might respond to an Amazon Lex request for a slot value, you can provide those utterances to improve accuracy. This is optional. In most cases, Amazon Lex is capable of understanding user utterances.',
    ),
  ),
  'waitAndContinueSpecification?': WaitAndContinueSpecificationSchema,
  'slotCaptureSetting?': type(SlotCaptureSettingSchema).and(
    type('unknown').describe(
      'Specifies the settings that Amazon Lex uses when a slot value is successfully entered by a user.',
    ),
  ),
}).describe(
  'Specifies the elicitation setting details for constituent sub slots of a composite slot.',
)

export type SlotValueElicitationSetting = typeof SlotValueElicitationSettingSchema.infer

export const ObfuscationSettingTypeSchema = type("'None' | 'DefaultObfuscation'")

export type ObfuscationSettingType = typeof ObfuscationSettingTypeSchema.infer

export const ObfuscationSettingSchema = type({
  obfuscationSettingType: type(ObfuscationSettingTypeSchema).and(
    type('unknown').describe(
      'Value that determines whether Amazon Lex obscures slot values in conversation logs. The default is to obscure the values.',
    ),
  ),
}).describe('Determines whether Amazon Lex obscures slot values in conversation logs. ')

export type ObfuscationSetting = typeof ObfuscationSettingSchema.infer

export const MultipleValuesSettingSchema = type({
  'allowMultipleValues?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>Indicates whether a slot can return multiple values. When <code>true</code>, the slot may return more than one value in a response. When <code>false</code>, the slot returns only a single value.</p> <p>Multi-value slots are only available in the en-US locale. If you set this value to <code>true</code> in any other locale, Amazon Lex throws a <code>ValidationException</code>.</p> <p>If the <code>allowMutlipleValues</code> is not set, the default value is <code>false</code>.</p>',
    ),
  ),
}).describe('Indicates whether a slot can return multiple values.')

export type MultipleValuesSetting = typeof MultipleValuesSettingSchema.infer

export const SubSlotExpressionSchema = type('string')
  .and(/[0-9A-Za-z_\-\s\(\)]+/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 640 || ctx.mustBe('at most 640 characters'))

export type SubSlotExpression = typeof SubSlotExpressionSchema.infer

export const SubSlotValueElicitationSettingSchema = type({
  'defaultValueSpecification?': SlotDefaultValueSpecificationSchema,
  promptSpecification: PromptSpecificationSchema,
  'sampleUtterances?': type(SampleUtterancesListSchema).and(
    type('unknown').describe(
      'If you know a specific pattern that users might respond to an Amazon Lex request for a sub slot value, you can provide those utterances to improve accuracy. This is optional. In most cases Amazon Lex is capable of understanding user utterances. This is similar to <code>SampleUtterances</code> for slots.',
    ),
  ),
  'waitAndContinueSpecification?': WaitAndContinueSpecificationSchema,
}).describe(
  "<p>Subslot elicitation settings.</p> <p> <code>DefaultValueSpecification</code> is a list of default values for a constituent sub slot in a composite slot. Default values are used when Amazon Lex hasn't determined a value for a slot. You can specify default values from context variables, session attributes, and defined values. This is similar to <code>DefaultValueSpecification</code> for slots.</p> <p> <code>PromptSpecification</code> is the prompt that Amazon Lex uses to elicit the sub slot value from the user. This is similar to <code>PromptSpecification</code> for slots.</p>",
)

export type SubSlotValueElicitationSetting = typeof SubSlotValueElicitationSettingSchema.infer

export const SpecificationsSchema = type({
  slotTypeId: type(BuiltInOrCustomSlotTypeIdSchema).and(
    type('unknown').describe('The unique identifier assigned to the slot type.'),
  ),
  valueElicitationSetting: type(SubSlotValueElicitationSettingSchema).and(
    type('unknown').describe(
      'Specifies the elicitation setting details for constituent sub slots of a composite slot.',
    ),
  ),
}).describe('Subslot specifications.')

export type Specifications = typeof SpecificationsSchema.infer

export const SubSlotSpecificationMapSchema = type({ '[string]': SpecificationsSchema })

export type SubSlotSpecificationMap = typeof SubSlotSpecificationMapSchema.infer

export const SubSlotSettingSchema = type({
  'expression?': type(SubSlotExpressionSchema).and(
    type('unknown').describe(
      'The expression text for defining the constituent sub slots in the composite slot using logical AND and OR operators.',
    ),
  ),
  'slotSpecifications?': type(SubSlotSpecificationMapSchema).and(
    type('unknown').describe('Specifications for the constituent sub slots of a composite slot.'),
  ),
}).describe(
  'Specifications for the constituent sub slots and the expression for the composite slot.',
)

export type SubSlotSetting = typeof SubSlotSettingSchema.infer

export const CreateSlotResponseSchema = type({
  'slotId?': type(IdSchema).and(
    type('unknown').describe(
      'The unique identifier associated with the slot. Use this to identify the slot when you update or delete it.',
    ),
  ),
  'slotName?': type(NameSchema).and(type('unknown').describe('The name specified for the slot.')),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('The description associated with the slot.'),
  ),
  'slotTypeId?': type(BuiltInOrCustomSlotTypeIdSchema).and(
    type('unknown').describe('The unique identifier of the slot type associated with this slot.'),
  ),
  'valueElicitationSetting?': type(SlotValueElicitationSettingSchema).and(
    type('unknown').describe('The value elicitation settings specified for the slot.'),
  ),
  'obfuscationSetting?': type(ObfuscationSettingSchema).and(
    type('unknown').describe(
      'Indicates whether the slot is configured to obfuscate values in Amazon CloudWatch logs.',
    ),
  ),
  'botId?': type(IdSchema).and(
    type('unknown').describe('The unique identifier of the bot associated with the slot.'),
  ),
  'botVersion?': type(DraftBotVersionSchema).and(
    type('unknown').describe('The version of the bot associated with the slot.'),
  ),
  'localeId?': type(LocaleIdSchema).and(
    type('unknown').describe('The language and local specified for the slot.'),
  ),
  'intentId?': type(IdSchema).and(
    type('unknown').describe('The unique identifier of the intent associated with the slot.'),
  ),
  'creationDateTime?': type(TimestampSchema).and(
    type('unknown').describe('The timestamp of the date and time that the slot was created.'),
  ),
  'multipleValuesSetting?': type(MultipleValuesSettingSchema).and(
    type('unknown').describe('Indicates whether the slot returns multiple values in one response.'),
  ),
  'subSlotSetting?': type(SubSlotSettingSchema).and(
    type('unknown').describe(
      'Specifications for the constituent sub slots and the expression for the composite slot.',
    ),
  ),
})

export type CreateSlotResponse = typeof CreateSlotResponseSchema.infer

export const ValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))

export type Value = typeof ValueSchema.infer

export const SampleValueSchema = type({
  value: type(ValueSchema).and(
    type('unknown').describe('The value that can be used for a slot type.'),
  ),
}).describe('Defines one of the values for a slot type.')

export type SampleValue = typeof SampleValueSchema.infer

export const SynonymListSchema = type(type(SampleValueSchema).array()).and(
  type('1 <= unknown[] <= 10000'),
)

export type SynonymList = typeof SynonymListSchema.infer

export const SlotTypeValueSchema = type({
  'sampleValue?': type(SampleValueSchema).and(
    type('unknown').describe('The value of the slot type entry.'),
  ),
  'synonyms?': type(SynonymListSchema).and(
    type('unknown').describe('Additional values related to the slot type entry.'),
  ),
}).describe(
  'Each slot type can have a set of values. Each <code>SlotTypeValue</code> represents a value that the slot type can take.',
)

export type SlotTypeValue = typeof SlotTypeValueSchema.infer

export const SlotTypeValuesSchema = type(type(SlotTypeValueSchema).array()).and(
  type('1 <= unknown[] <= 10000'),
)

export type SlotTypeValues = typeof SlotTypeValuesSchema.infer

export const SlotValueResolutionStrategySchema = type(
  "'OriginalValue' | 'TopResolution' | 'Concatenation'",
)

export type SlotValueResolutionStrategy = typeof SlotValueResolutionStrategySchema.infer

export const RegexPatternSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))

export type RegexPattern = typeof RegexPatternSchema.infer

export const SlotValueRegexFilterSchema = type({
  pattern: type(RegexPatternSchema).and(
    type('unknown').describe(
      '<p>A regular expression used to validate the value of a slot.</p> <p> Use a standard regular expression. Amazon Lex supports the following characters in the regular expression: </p> <ul> <li> <p>A-Z, a-z</p> </li> <li> <p>0-9</p> </li> <li> <p>Unicode characters ("\\ u&lt;Unicode&gt;")</p> </li> </ul> <p> Represent Unicode characters with four digits, for example "\\u0041" or "\\u005A". </p> <p> The following regular expression operators are not supported: </p> <ul> <li> <p>Infinite repeaters: *, +, or {x,} with no upper bound.</p> </li> <li> <p>Wild card (.)</p> </li> </ul>',
    ),
  ),
}).describe('Provides a regular expression used to validate the value of a slot.')

export type SlotValueRegexFilter = typeof SlotValueRegexFilterSchema.infer

export const AudioRecognitionStrategySchema = type("'UseSlotValuesAsCustomVocabulary'")

export type AudioRecognitionStrategy = typeof AudioRecognitionStrategySchema.infer

export const AdvancedRecognitionSettingSchema = type({
  'audioRecognitionStrategy?': type(AudioRecognitionStrategySchema).and(
    type('unknown').describe(
      'Enables using the slot values as a custom vocabulary for recognizing user utterances.',
    ),
  ),
}).describe('Provides settings that enable advanced recognition settings for slot values.')

export type AdvancedRecognitionSetting = typeof AdvancedRecognitionSettingSchema.infer

export const SlotValueSelectionSettingSchema = type({
  resolutionStrategy: type(SlotValueResolutionStrategySchema).and(
    type('unknown').describe(
      "<p>Determines the slot resolution strategy that Amazon Lex uses to return slot type values. The field can be set to one of the following values:</p> <ul> <li> <p>OriginalValue - Returns the value entered by the user, if the user value is similar to the slot value.</p> </li> <li> <p>TopResolution - If there is a resolution list for the slot, return the first value in the resolution list as the slot type value. If there is no resolution list, null is returned.</p> </li> </ul> <p>If you don't specify the valueSelectionStrategy, the default is OriginalValue. </p>",
    ),
  ),
  'regexFilter?': type(SlotValueRegexFilterSchema).and(
    type('unknown').describe('A regular expression used to validate the value of a slot.'),
  ),
  'advancedRecognitionSetting?': type(AdvancedRecognitionSettingSchema).and(
    type('unknown').describe(
      'Provides settings that enable advanced recognition settings for slot values.',
    ),
  ),
}).describe('Contains settings used by Amazon Lex to select a slot value.')

export type SlotValueSelectionSetting = typeof SlotValueSelectionSettingSchema.infer

export const SlotTypeSignatureSchema = type('string')

export type SlotTypeSignature = typeof SlotTypeSignatureSchema.infer

export const S3BucketNameSchema = type('string')
  .and(/^[a-z0-9][\.\-a-z0-9]{1,61}[a-z0-9]$/)
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))

export type S3BucketName = typeof S3BucketNameSchema.infer

export const S3ObjectPathSchema = type('string')
  .and(/[\.\-\!\*\_\'\(\)a-zA-Z0-9][\.\-\!\*\_\'\(\)\/a-zA-Z0-9]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type S3ObjectPath = typeof S3ObjectPathSchema.infer

export const GrammarSlotTypeSourceSchema = type({
  s3BucketName: type(S3BucketNameSchema).and(
    type('unknown').describe('The name of the S3 bucket that contains the grammar source.'),
  ),
  s3ObjectKey: type(S3ObjectPathSchema).and(
    type('unknown').describe('The path to the grammar in the S3 bucket.'),
  ),
  'kmsKeyArn?': type(KmsKeyArnSchema).and(
    type('unknown').describe(
      'The Amazon KMS key required to decrypt the contents of the grammar, if any.',
    ),
  ),
}).describe(
  'Describes the Amazon S3 bucket name and location for the grammar that is the source for the slot type.',
)

export type GrammarSlotTypeSource = typeof GrammarSlotTypeSourceSchema.infer

export const GrammarSlotTypeSettingSchema = type({
  'source?': type(GrammarSlotTypeSourceSchema).and(
    type('unknown').describe('The source of the grammar used to create the slot type.'),
  ),
}).describe('Settings requried for a slot type based on a grammar that you provide.')

export type GrammarSlotTypeSetting = typeof GrammarSlotTypeSettingSchema.infer

export const ExternalSourceSettingSchema = type({
  'grammarSlotTypeSetting?': type(GrammarSlotTypeSettingSchema).and(
    type('unknown').describe(
      'Settings required for a slot type based on a grammar that you provide.',
    ),
  ),
}).describe("Provides information about the external source of the slot type's definition.")

export type ExternalSourceSetting = typeof ExternalSourceSettingSchema.infer

export const SubSlotTypeCompositionSchema = type({
  name: type(NameSchema).and(
    type('unknown').describe('Name of a constituent sub slot inside a composite slot.'),
  ),
  slotTypeId: type(BuiltInOrCustomSlotTypeIdSchema).and(
    type('unknown').describe(
      'The unique identifier assigned to a slot type. This refers to either a built-in slot type or the unique slotTypeId of a custom slot type.',
    ),
  ),
}).describe('Subslot type composition.')

export type SubSlotTypeComposition = typeof SubSlotTypeCompositionSchema.infer

export const SubSlotTypeListSchema = type(type(SubSlotTypeCompositionSchema).array()).and(
  type('0 <= unknown[] <= 6'),
)

export type SubSlotTypeList = typeof SubSlotTypeListSchema.infer

export const CompositeSlotTypeSettingSchema = type({
  'subSlots?': type(SubSlotTypeListSchema).and(
    type('unknown').describe('Subslots in the composite slot.'),
  ),
}).describe(
  'A composite slot is a combination of two or more slots that capture multiple pieces of information in a single user input.',
)

export type CompositeSlotTypeSetting = typeof CompositeSlotTypeSettingSchema.infer

export const CreateSlotTypeResponseSchema = type({
  'slotTypeId?': type(IdSchema).and(
    type('unknown').describe(
      'The unique identifier assigned to the slot type. Use this to identify the slot type in the <code>UpdateSlotType</code> and <code>DeleteSlotType</code> operations.',
    ),
  ),
  'slotTypeName?': type(NameSchema).and(
    type('unknown').describe('The name specified for the slot type.'),
  ),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('The description specified for the slot type.'),
  ),
  'slotTypeValues?': type(SlotTypeValuesSchema).and(
    type('unknown').describe('The list of values that the slot type can assume.'),
  ),
  'valueSelectionSetting?': type(SlotValueSelectionSettingSchema).and(
    type('unknown').describe(
      'The strategy that Amazon Lex uses to select a value from the list of possible values.',
    ),
  ),
  'parentSlotTypeSignature?': type(SlotTypeSignatureSchema).and(
    type('unknown').describe('The signature of the base slot type specified for the slot type.'),
  ),
  'botId?': type(IdSchema).and(
    type('unknown').describe('The identifier for the bot associated with the slot type.'),
  ),
  'botVersion?': type(DraftBotVersionSchema).and(
    type('unknown').describe('The version of the bot associated with the slot type.'),
  ),
  'localeId?': type(LocaleIdSchema).and(
    type('unknown').describe('The specified language and local specified for the slot type.'),
  ),
  'creationDateTime?': type(TimestampSchema).and(
    type('unknown').describe('A timestamp of the date and time that the slot type was created.'),
  ),
  'externalSourceSetting?': type(ExternalSourceSettingSchema).and(
    type('unknown').describe('The type of external information used to create the slot type.'),
  ),
  'compositeSlotTypeSetting?': type(CompositeSlotTypeSettingSchema).and(
    type('unknown').describe('Specifications for a composite slot type.'),
  ),
})

export type CreateSlotTypeResponse = typeof CreateSlotTypeResponseSchema.infer

export const PresignedS3UrlSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type PresignedS3Url = typeof PresignedS3UrlSchema.infer

export const CreateUploadUrlResponseSchema = type({
  'importId?': type(IdSchema).and(
    type('unknown').describe(
      'An identifier for a unique import job. Use it when you call the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_StartImport.html">StartImport</a> operation.',
    ),
  ),
  'uploadUrl?': type(PresignedS3UrlSchema).and(
    type('unknown').describe(
      'A pre-signed S3 write URL. Upload the zip archive file that contains the definition of your bot or bot locale.',
    ),
  ),
})

export type CreateUploadUrlResponse = typeof CreateUploadUrlResponseSchema.infer

export const DeleteBotResponseSchema = type({
  'botId?': type(IdSchema).and(
    type('unknown').describe('The unique identifier of the bot that Amazon Lex is deleting.'),
  ),
  'botStatus?': type(BotStatusSchema).and(
    type('unknown').describe(
      'The current status of the bot. The status is <code>Deleting</code> while the bot and its associated resources are being deleted.',
    ),
  ),
})

export type DeleteBotResponse = typeof DeleteBotResponseSchema.infer

export const DeleteBotAliasResponseSchema = type({
  'botAliasId?': type(BotAliasIdSchema).and(
    type('unknown').describe('The unique identifier of the bot alias to delete.'),
  ),
  'botId?': type(IdSchema).and(
    type('unknown').describe('The unique identifier of the bot that contains the alias to delete.'),
  ),
  'botAliasStatus?': type(BotAliasStatusSchema).and(
    type('unknown').describe(
      'The current status of the alias. The status is <code>Deleting</code> while the alias is in the process of being deleted. Once the alias is deleted, it will no longer appear in the list of aliases returned by the <code>ListBotAliases</code> operation.',
    ),
  ),
})

export type DeleteBotAliasResponse = typeof DeleteBotAliasResponseSchema.infer

export const DeleteBotLocaleResponseSchema = type({
  'botId?': type(IdSchema).and(
    type('unknown').describe('The identifier of the bot that contained the deleted locale.'),
  ),
  'botVersion?': type(DraftBotVersionSchema).and(
    type('unknown').describe('The version of the bot that contained the deleted locale.'),
  ),
  'localeId?': type(LocaleIdSchema).and(
    type('unknown').describe('The language and locale of the deleted locale.'),
  ),
  'botLocaleStatus?': type(BotLocaleStatusSchema).and(
    type('unknown').describe(
      'The status of deleting the bot locale. The locale first enters the <code>Deleting</code> status. Once the locale is deleted it no longer appears in the list of locales for the bot.',
    ),
  ),
})

export type DeleteBotLocaleResponse = typeof DeleteBotLocaleResponseSchema.infer

export const DeleteBotVersionResponseSchema = type({
  'botId?': type(IdSchema).and(
    type('unknown').describe('The identifier of the bot that is being deleted.'),
  ),
  'botVersion?': type(NumericalBotVersionSchema).and(
    type('unknown').describe('The version of the bot that is being deleted.'),
  ),
  'botStatus?': type(BotStatusSchema).and(
    type('unknown').describe('The current status of the bot. '),
  ),
})

export type DeleteBotVersionResponse = typeof DeleteBotVersionResponseSchema.infer

export const CustomVocabularyStatusSchema = type(
  "'Ready' | 'Deleting' | 'Exporting' | 'Importing' | 'Creating'",
)

export type CustomVocabularyStatus = typeof CustomVocabularyStatusSchema.infer

export const DeleteCustomVocabularyResponseSchema = type({
  'botId?': type(IdSchema).and(
    type('unknown').describe(
      'The identifier of the bot that the custom vocabulary was removed from.',
    ),
  ),
  'botVersion?': type(DraftBotVersionSchema).and(
    type('unknown').describe('The version of the bot that the custom vocabulary was removed from.'),
  ),
  'localeId?': type(LocaleIdSchema).and(
    type('unknown').describe(
      'The locale identifier for the locale that the custom vocabulary was removed from.',
    ),
  ),
  'customVocabularyStatus?': type(CustomVocabularyStatusSchema).and(
    type('unknown').describe('The status of removing the custom vocabulary.'),
  ),
})

export type DeleteCustomVocabularyResponse = typeof DeleteCustomVocabularyResponseSchema.infer

export const DeleteExportResponseSchema = type({
  'exportId?': type(IdSchema).and(
    type('unknown').describe('The unique identifier of the deleted export.'),
  ),
  'exportStatus?': type(ExportStatusSchema).and(
    type('unknown').describe(
      'The current status of the deletion. When the deletion is complete, the export will no longer be returned by the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_ListExports.html">ListExports</a> operation and calls to the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_DescribeExport.html"> DescribeExport</a> operation with the export identifier will fail.',
    ),
  ),
})

export type DeleteExportResponse = typeof DeleteExportResponseSchema.infer

export const ImportStatusSchema = type("'InProgress' | 'Completed' | 'Failed' | 'Deleting'")

export type ImportStatus = typeof ImportStatusSchema.infer

export const DeleteImportResponseSchema = type({
  'importId?': type(IdSchema).and(
    type('unknown').describe('The unique identifier of the deleted import.'),
  ),
  'importStatus?': type(ImportStatusSchema).and(
    type('unknown').describe(
      'The current status of the deletion. When the deletion is complete, the import will no longer be returned by the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_ListImports.html">ListImports</a> operation and calls to the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_DescribeImport.html">DescribeImport</a> operation with the import identifier will fail.',
    ),
  ),
})

export type DeleteImportResponse = typeof DeleteImportResponseSchema.infer

export const DeleteResourcePolicyResponseSchema = type({
  'resourceArn?': type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the bot or bot alias that the resource policy was deleted from.',
    ),
  ),
  'revisionId?': type(RevisionIdSchema).and(
    type('unknown').describe(
      'The current revision of the resource policy. Use the revision ID to make sure that you are updating the most current version of a resource policy when you add a policy statement to a resource, delete a resource, or update a resource.',
    ),
  ),
})

export type DeleteResourcePolicyResponse = typeof DeleteResourcePolicyResponseSchema.infer

export const DeleteResourcePolicyStatementResponseSchema = type({
  'resourceArn?': type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the bot or bot alias that the resource policy statement was removed from.',
    ),
  ),
  'revisionId?': type(RevisionIdSchema).and(
    type('unknown').describe(
      'The current revision of the resource policy. Use the revision ID to make sure that you are updating the most current version of a resource policy when you add a policy statement to a resource, delete a resource, or update a resource.',
    ),
  ),
})

export type DeleteResourcePolicyStatementResponse =
  typeof DeleteResourcePolicyStatementResponseSchema.infer

export const DeleteUtterancesResponseSchema = type({})

export type DeleteUtterancesResponse = typeof DeleteUtterancesResponseSchema.infer

export const FailureReasonSchema = type('string')

export type FailureReason = typeof FailureReasonSchema.infer

export const FailureReasonsSchema = type(FailureReasonSchema).array()

export type FailureReasons = typeof FailureReasonsSchema.infer

export const DescribeBotResponseSchema = type({
  'botId?': type(IdSchema).and(type('unknown').describe('The unique identifier of the bot.')),
  'botName?': type(NameSchema).and(type('unknown').describe('The name of the bot.')),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('The description of the bot. '),
  ),
  'roleArn?': type(RoleArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of an IAM role that has permission to access the bot.',
    ),
  ),
  'dataPrivacy?': type(DataPrivacySchema).and(
    type('unknown').describe(
      'Settings for managing data privacy of the bot and its conversations with users.',
    ),
  ),
  'idleSessionTTLInSeconds?': type(SessionTTLSchema).and(
    type('unknown').describe(
      'The maximum time in seconds that Amazon Lex retains the data gathered in a conversation.',
    ),
  ),
  'botStatus?': type(BotStatusSchema).and(
    type('unknown').describe(
      'The current status of the bot. When the status is <code>Available</code> the bot is ready to be used in conversations with users.',
    ),
  ),
  'creationDateTime?': type(TimestampSchema).and(
    type('unknown').describe('A timestamp of the date and time that the bot was created.'),
  ),
  'lastUpdatedDateTime?': type(TimestampSchema).and(
    type('unknown').describe('A timestamp of the date and time that the bot was last updated.'),
  ),
  'botType?': type(BotTypeSchema).and(
    type('unknown').describe('The type of the bot that was described.'),
  ),
  'botMembers?': type(BotMembersSchema).and(
    type('unknown').describe('The list of bots in the network that was described.'),
  ),
  'failureReasons?': type(FailureReasonsSchema).and(
    type('unknown').describe(
      "If the <code>botStatus</code> is <code>Failed</code>, this contains a list of reasons that the bot couldn't be built.",
    ),
  ),
})

export type DescribeBotResponse = typeof DescribeBotResponseSchema.infer

export const BotAliasHistoryEventSchema = type({
  'botVersion?': type(BotVersionSchema).and(
    type('unknown').describe('The version of the bot that was used in the event. '),
  ),
  'startDate?': type(TimestampSchema).and(
    type('unknown').describe('The date and time that the event started.'),
  ),
  'endDate?': type(TimestampSchema).and(
    type('unknown').describe('The date and time that the event ended.'),
  ),
}).describe(
  'Provides a record of an event that affects a bot alias. For example, when the version of a bot that the alias points to changes.',
)

export type BotAliasHistoryEvent = typeof BotAliasHistoryEventSchema.infer

export const BotAliasHistoryEventsListSchema = type(BotAliasHistoryEventSchema).array()

export type BotAliasHistoryEventsList = typeof BotAliasHistoryEventsListSchema.infer

export const ParentBotNetworkSchema = type({
  botId: type(IdSchema).and(
    type('unknown').describe('The identifier of the network of bots assigned by Amazon Lex.'),
  ),
  botVersion: type(BotVersionSchema).and(
    type('unknown').describe('The version of the network of bots.'),
  ),
}).describe('A network of bots.')

export type ParentBotNetwork = typeof ParentBotNetworkSchema.infer

export const ParentBotNetworksSchema = type(type(ParentBotNetworkSchema).array()).and(
  type('0 <= unknown[] <= 30'),
)

export type ParentBotNetworks = typeof ParentBotNetworksSchema.infer

export const DescribeBotAliasResponseSchema = type({
  'botAliasId?': type(BotAliasIdSchema).and(
    type('unknown').describe('The identifier of the bot alias.'),
  ),
  'botAliasName?': type(NameSchema).and(type('unknown').describe('The name of the bot alias.')),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('The description of the bot alias.'),
  ),
  'botVersion?': type(BotVersionSchema).and(
    type('unknown').describe('The version of the bot associated with the bot alias.'),
  ),
  'botAliasLocaleSettings?': type(BotAliasLocaleSettingsMapSchema).and(
    type('unknown').describe('The locale settings that are unique to the alias.'),
  ),
  'conversationLogSettings?': type(ConversationLogSettingsSchema).and(
    type('unknown').describe(
      'Specifics of how Amazon Lex logs text and audio conversations with the bot associated with the alias.',
    ),
  ),
  'sentimentAnalysisSettings?': SentimentAnalysisSettingsSchema,
  'botAliasHistoryEvents?': type(BotAliasHistoryEventsListSchema).and(
    type('unknown').describe(
      'A list of events that affect a bot alias. For example, an event is recorded when the version that the alias points to changes.',
    ),
  ),
  'botAliasStatus?': type(BotAliasStatusSchema).and(
    type('unknown').describe(
      'The current status of the alias. When the alias is <code>Available</code>, the alias is ready for use with your bot.',
    ),
  ),
  'botId?': type(IdSchema).and(
    type('unknown').describe('The identifier of the bot associated with the bot alias.'),
  ),
  'creationDateTime?': type(TimestampSchema).and(
    type('unknown').describe('A timestamp of the date and time that the alias was created.'),
  ),
  'lastUpdatedDateTime?': type(TimestampSchema).and(
    type('unknown').describe('A timestamp of the date and time that the alias was last updated.'),
  ),
  'parentBotNetworks?': type(ParentBotNetworksSchema).and(
    type('unknown').describe(
      'A list of the networks to which the bot alias you described belongs.',
    ),
  ),
})

export type DescribeBotAliasResponse = typeof DescribeBotAliasResponseSchema.infer

export const ResourceCountSchema = type('number.integer')

export type ResourceCount = typeof ResourceCountSchema.infer

export const BotLocaleHistoryEventDescriptionSchema = type('string')

export type BotLocaleHistoryEventDescription = typeof BotLocaleHistoryEventDescriptionSchema.infer

export const BotLocaleHistoryEventSchema = type({
  event: type(BotLocaleHistoryEventDescriptionSchema).and(
    type('unknown').describe('A description of the event that occurred.'),
  ),
  eventDate: type(TimestampSchema).and(
    type('unknown').describe('A timestamp of the date and time that the event occurred.'),
  ),
}).describe('Provides information about an event that occurred affecting the bot locale.')

export type BotLocaleHistoryEvent = typeof BotLocaleHistoryEventSchema.infer

export const BotLocaleHistoryEventsListSchema = type(BotLocaleHistoryEventSchema).array()

export type BotLocaleHistoryEventsList = typeof BotLocaleHistoryEventsListSchema.infer

export const RecommendedActionSchema = type('string')

export type RecommendedAction = typeof RecommendedActionSchema.infer

export const RecommendedActionsSchema = type(RecommendedActionSchema).array()

export type RecommendedActions = typeof RecommendedActionsSchema.infer

export const DescribeBotLocaleResponseSchema = type({
  'botId?': type(IdSchema).and(
    type('unknown').describe('The identifier of the bot associated with the locale.'),
  ),
  'botVersion?': type(BotVersionSchema).and(
    type('unknown').describe(
      'The identifier of the version of the bot associated with the locale.',
    ),
  ),
  'localeId?': type(LocaleIdSchema).and(
    type('unknown').describe('The unique identifier of the described locale.'),
  ),
  'localeName?': type(LocaleNameSchema).and(type('unknown').describe('The name of the locale.')),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('The description of the locale.'),
  ),
  'nluIntentConfidenceThreshold?': type(ConfidenceThresholdSchema).and(
    type('unknown').describe(
      'The confidence threshold where Amazon Lex inserts the <code>AMAZON.FallbackIntent</code> and <code>AMAZON.KendraSearchIntent</code> intents in the list of possible intents for an utterance.',
    ),
  ),
  'voiceSettings?': type(VoiceSettingsSchema).and(
    type('unknown').describe(
      'The Amazon Polly voice Amazon Lex uses for voice interaction with the user.',
    ),
  ),
  'intentsCount?': type(ResourceCountSchema).and(
    type('unknown').describe('The number of intents defined for the locale.'),
  ),
  'slotTypesCount?': type(ResourceCountSchema).and(
    type('unknown').describe('The number of slot types defined for the locale.'),
  ),
  'botLocaleStatus?': type(BotLocaleStatusSchema).and(
    type('unknown').describe(
      'The status of the bot. If the status is <code>Failed</code>, the reasons for the failure are listed in the <code>failureReasons</code> field.',
    ),
  ),
  'failureReasons?': type(FailureReasonsSchema).and(
    type('unknown').describe(
      'if <code>botLocaleStatus</code> is <code>Failed</code>, Amazon Lex explains why it failed to build the bot.',
    ),
  ),
  'creationDateTime?': type(TimestampSchema).and(
    type('unknown').describe('The date and time that the locale was created.'),
  ),
  'lastUpdatedDateTime?': type(TimestampSchema).and(
    type('unknown').describe('The date and time that the locale was last updated.'),
  ),
  'lastBuildSubmittedDateTime?': type(TimestampSchema).and(
    type('unknown').describe('The date and time that the locale was last submitted for building.'),
  ),
  'botLocaleHistoryEvents?': type(BotLocaleHistoryEventsListSchema).and(
    type('unknown').describe(
      'History of changes, such as when a locale is used in an alias, that have taken place for the locale.',
    ),
  ),
  'recommendedActions?': type(RecommendedActionsSchema).and(
    type('unknown').describe(
      'Recommended actions to take to resolve an error in the <code>failureReasons</code> field.',
    ),
  ),
})

export type DescribeBotLocaleResponse = typeof DescribeBotLocaleResponseSchema.infer

export const BotRecommendationStatusSchema = type(
  "'Processing' | 'Deleting' | 'Deleted' | 'Downloading' | 'Updating' | 'Available' | 'Failed' | 'Stopping' | 'Stopped'",
)

export type BotRecommendationStatus = typeof BotRecommendationStatusSchema.infer

export const ObjectPrefixSchema = type('string')
  .and(/^[\/]\?\+[a-zA-Z0-9!_.*'\(\)-]\+\(\/[a-zA-Z0-9!_.*'\(\)-]\+\)*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))

export type ObjectPrefix = typeof ObjectPrefixSchema.infer

export const ObjectPrefixesSchema = type(type(ObjectPrefixSchema).array()).and(
  type('1 <= unknown[] <= 2'),
)

export type ObjectPrefixes = typeof ObjectPrefixesSchema.infer

export const PathFormatSchema = type({
  'objectPrefixes?': type(ObjectPrefixesSchema).and(
    type('unknown').describe(
      'A list of Amazon S3 prefixes that points to sub-folders in the Amazon S3 bucket. Specify this list if you only want Lex to read the files under this set of sub-folders.',
    ),
  ),
}).describe(
  'The object that contains a path format that will be applied when Amazon Lex reads the transcript file in the bucket you provide. Specify this object if you only want Lex to read a subset of files in your Amazon S3 bucket.',
)

export type PathFormat = typeof PathFormatSchema.infer

export const TranscriptFormatSchema = type("'Lex'")

export type TranscriptFormat = typeof TranscriptFormatSchema.infer

export const DateRangeFilterSchema = type({
  startDateTime: type(TimestampSchema).and(
    type('unknown').describe('A timestamp indicating the start date for the date range filter.'),
  ),
  endDateTime: type(TimestampSchema).and(
    type('unknown').describe('A timestamp indicating the end date for the date range filter.'),
  ),
}).describe(
  'The object used for specifying the data range that the customer wants Amazon Lex to read through in the input transcripts.',
)

export type DateRangeFilter = typeof DateRangeFilterSchema.infer

export const LexTranscriptFilterSchema = type({
  'dateRangeFilter?': type(DateRangeFilterSchema).and(
    type('unknown').describe(
      'The object that contains a date range filter that will be applied to the transcript. Specify this object if you want Amazon Lex to only read the files that are within the date range.',
    ),
  ),
}).describe(
  'The object that contains transcript filter details that are associated with a bot recommendation.',
)

export type LexTranscriptFilter = typeof LexTranscriptFilterSchema.infer

export const TranscriptFilterSchema = type({
  'lexTranscriptFilter?': type(LexTranscriptFilterSchema).and(
    type('unknown').describe(
      'The object representing the filter that Amazon Lex will use to select the appropriate transcript when the transcript format is the Amazon Lex format.',
    ),
  ),
}).describe(
  'The object representing the filter that Amazon Lex will use to select the appropriate transcript.',
)

export type TranscriptFilter = typeof TranscriptFilterSchema.infer

export const S3BucketTranscriptSourceSchema = type({
  s3BucketName: type(S3BucketNameSchema).and(
    type('unknown').describe(
      'The name of the bucket containing the transcript and the associated metadata.',
    ),
  ),
  'pathFormat?': type(PathFormatSchema).and(
    type('unknown').describe(
      'The object that contains a path format that will be applied when Amazon Lex reads the transcript file in the bucket you provide. Specify this object if you only want Lex to read a subset of files in your Amazon S3 bucket.',
    ),
  ),
  transcriptFormat: type(TranscriptFormatSchema).and(
    type('unknown').describe(
      'The format of the transcript content. Currently, Genie only supports the Amazon Lex transcript format.',
    ),
  ),
  'transcriptFilter?': type(TranscriptFilterSchema).and(
    type('unknown').describe(
      'The object that contains the filter which will be applied when Amazon Lex reads through the Amazon S3 bucket. Specify this object if you want Amazon Lex to read only a subset of the Amazon S3 bucket based on the filter you provide.',
    ),
  ),
  'kmsKeyArn?': type(KmsKeyArnSchema).and(
    type('unknown').describe(
      'The ARN of the KMS key that customer use to encrypt their Amazon S3 bucket. Only use this field if your bucket is encrypted using a customer managed KMS key.',
    ),
  ),
}).describe(
  'The object representing the Amazon S3 bucket containing the transcript, as well as the associated metadata.',
)

export type S3BucketTranscriptSource = typeof S3BucketTranscriptSourceSchema.infer

export const TranscriptSourceSettingSchema = type({
  's3BucketTranscriptSource?': type(S3BucketTranscriptSourceSchema).and(
    type('unknown').describe(
      'Indicates the setting of the Amazon S3 bucket where the transcript is stored.',
    ),
  ),
}).describe('Indicates the setting of the location where the transcript is stored.')

export type TranscriptSourceSetting = typeof TranscriptSourceSettingSchema.infer

export const FilePasswordSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type FilePassword = typeof FilePasswordSchema.infer

export const EncryptionSettingSchema = type({
  'kmsKeyArn?': type(KmsKeyArnSchema).and(
    type('unknown').describe(
      'The KMS key ARN used to encrypt the metadata associated with the bot recommendation.',
    ),
  ),
  'botLocaleExportPassword?': type(FilePasswordSchema).and(
    type('unknown').describe(
      'The password used to encrypt the recommended bot recommendation file.',
    ),
  ),
  'associatedTranscriptsPassword?': type(FilePasswordSchema).and(
    type('unknown').describe('The password used to encrypt the associated transcript file.'),
  ),
}).describe(
  'The object representing the passwords that were used to encrypt the data related to the bot recommendation, as well as the KMS key ARN used to encrypt the associated metadata.',
)

export type EncryptionSetting = typeof EncryptionSettingSchema.infer

export const CountSchema = type('number.integer')

export type Count = typeof CountSchema.infer

export const IntentStatisticsSchema = type({
  'discoveredIntentCount?': type(CountSchema).and(
    type('unknown').describe(
      'The number of recommended intents associated with the bot recommendation.',
    ),
  ),
}).describe(
  'The object that contains the statistical summary of recommended intents associated with the bot recommendation.',
)

export type IntentStatistics = typeof IntentStatisticsSchema.infer

export const SlotTypeStatisticsSchema = type({
  'discoveredSlotTypeCount?': type(CountSchema).and(
    type('unknown').describe(
      'The number of recommended slot types associated with the bot recommendation.',
    ),
  ),
}).describe(
  'The object that contains the statistical summary of the recommended slot type associated with the bot recommendation.',
)

export type SlotTypeStatistics = typeof SlotTypeStatisticsSchema.infer

export const BotRecommendationResultStatisticsSchema = type({
  'intents?': type(IntentStatisticsSchema).and(
    type('unknown').describe(
      'Statistical information about about the intents associated with the bot recommendation results.',
    ),
  ),
  'slotTypes?': type(SlotTypeStatisticsSchema).and(
    type('unknown').describe(
      'Statistical information about the slot types associated with the bot recommendation results.',
    ),
  ),
}).describe('A statistical summary of the bot recommendation results.')

export type BotRecommendationResultStatistics = typeof BotRecommendationResultStatisticsSchema.infer

export const BotRecommendationResultsSchema = type({
  'botLocaleExportUrl?': type(PresignedS3UrlSchema).and(
    type('unknown').describe('The presigned URL link of the recommended bot definition.'),
  ),
  'associatedTranscriptsUrl?': type(PresignedS3UrlSchema).and(
    type('unknown').describe('The presigned url link of the associated transcript.'),
  ),
  'statistics?': type(BotRecommendationResultStatisticsSchema).and(
    type('unknown').describe('The statistical summary of the bot recommendation results.'),
  ),
}).describe(
  'The object representing the URL of the bot definition, the URL of the associated transcript, and a statistical summary of the bot recommendation results.',
)

export type BotRecommendationResults = typeof BotRecommendationResultsSchema.infer

export const DescribeBotRecommendationResponseSchema = type({
  'botId?': type(IdSchema).and(
    type('unknown').describe('The identifier of the bot associated with the bot recommendation.'),
  ),
  'botVersion?': type(DraftBotVersionSchema).and(
    type('unknown').describe('The version of the bot associated with the bot recommendation.'),
  ),
  'localeId?': type(LocaleIdSchema).and(
    type('unknown').describe(
      'The identifier of the language and locale of the bot recommendation to describe.',
    ),
  ),
  'botRecommendationStatus?': type(BotRecommendationStatusSchema).and(
    type('unknown').describe(
      'The status of the bot recommendation. If the status is Failed, then the reasons for the failure are listed in the failureReasons field. ',
    ),
  ),
  'botRecommendationId?': type(IdSchema).and(
    type('unknown').describe('The identifier of the bot recommendation being described.'),
  ),
  'failureReasons?': type(FailureReasonsSchema).and(
    type('unknown').describe('If botRecommendationStatus is Failed, Amazon Lex explains why.'),
  ),
  'creationDateTime?': type(TimestampSchema).and(
    type('unknown').describe('The date and time that the bot recommendation was created.'),
  ),
  'lastUpdatedDateTime?': type(TimestampSchema).and(
    type('unknown').describe('The date and time that the bot recommendation was last updated.'),
  ),
  'transcriptSourceSetting?': type(TranscriptSourceSettingSchema).and(
    type('unknown').describe(
      'The object representing the Amazon S3 bucket containing the transcript, as well as the associated metadata.',
    ),
  ),
  'encryptionSetting?': type(EncryptionSettingSchema).and(
    type('unknown').describe(
      'The object representing the passwords that were used to encrypt the data related to the bot recommendation results, as well as the KMS key ARN used to encrypt the associated metadata.',
    ),
  ),
  'botRecommendationResults?': type(BotRecommendationResultsSchema).and(
    type('unknown').describe(
      'The object representing the URL of the bot definition, the URL of the associated transcript and a statistical summary of the bot recommendation results.',
    ),
  ),
})

export type DescribeBotRecommendationResponse = typeof DescribeBotRecommendationResponseSchema.infer

export const DescribeBotVersionResponseSchema = type({
  'botId?': type(IdSchema).and(
    type('unknown').describe('The identifier of the bot that contains the version.'),
  ),
  'botName?': type(NameSchema).and(
    type('unknown').describe('The name of the bot that contains the version.'),
  ),
  'botVersion?': type(NumericalBotVersionSchema).and(
    type('unknown').describe('The version of the bot that was described.'),
  ),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('The description specified for the bot.'),
  ),
  'roleArn?': type(RoleArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of an IAM role that has permission to access the bot version.',
    ),
  ),
  'dataPrivacy?': type(DataPrivacySchema).and(
    type('unknown').describe('Data privacy settings for the bot version.'),
  ),
  'idleSessionTTLInSeconds?': type(SessionTTLSchema).and(
    type('unknown').describe(
      'The number of seconds that a session with the bot remains active before it is discarded by Amazon Lex.',
    ),
  ),
  'botStatus?': type(BotStatusSchema).and(
    type('unknown').describe(
      'The current status of the bot. When the status is <code>Available</code>, the bot version is ready for use.',
    ),
  ),
  'failureReasons?': type(FailureReasonsSchema).and(
    type('unknown').describe(
      "If the <code>botStatus</code> is <code>Failed</code>, this contains a list of reasons that the version couldn't be built.",
    ),
  ),
  'creationDateTime?': type(TimestampSchema).and(
    type('unknown').describe('A timestamp of the date and time that the bot version was created.'),
  ),
  'parentBotNetworks?': type(ParentBotNetworksSchema).and(
    type('unknown').describe(
      'A list of the networks to which the bot version you described belongs.',
    ),
  ),
  'botType?': type(BotTypeSchema).and(
    type('unknown').describe('The type of the bot in the version that was described.'),
  ),
  'botMembers?': type(BotMembersSchema).and(
    type('unknown').describe('The members of bot network in the version that was described.'),
  ),
})

export type DescribeBotVersionResponse = typeof DescribeBotVersionResponseSchema.infer

export const DescribeCustomVocabularyMetadataResponseSchema = type({
  'botId?': type(IdSchema).and(
    type('unknown').describe('The identifier of the bot that contains the custom vocabulary.'),
  ),
  'botVersion?': type(BotVersionSchema).and(
    type('unknown').describe(
      'The version of the bot that contains the custom vocabulary to describe.',
    ),
  ),
  'localeId?': type(LocaleIdSchema).and(
    type('unknown').describe('The locale that contains the custom vocabulary to describe.'),
  ),
  'customVocabularyStatus?': type(CustomVocabularyStatusSchema).and(
    type('unknown').describe(
      'The status of the custom vocabulary. If the status is <code>Ready</code> the custom vocabulary is ready to use.',
    ),
  ),
  'creationDateTime?': type(TimestampSchema).and(
    type('unknown').describe('The date and time that the custom vocabulary was created.'),
  ),
  'lastUpdatedDateTime?': type(TimestampSchema).and(
    type('unknown').describe('The date and time that the custom vocabulary was last updated.'),
  ),
})

export type DescribeCustomVocabularyMetadataResponse =
  typeof DescribeCustomVocabularyMetadataResponseSchema.infer

export const DescribeExportResponseSchema = type({
  'exportId?': type(IdSchema).and(
    type('unknown').describe('The unique identifier of the described export.'),
  ),
  'resourceSpecification?': type(ExportResourceSpecificationSchema).and(
    type('unknown').describe(
      'The bot, bot ID, and optional locale ID of the exported bot or bot locale.',
    ),
  ),
  'fileFormat?': type(ImportExportFileFormatSchema).and(
    type('unknown').describe('The file format used in the files that describe the resource. '),
  ),
  'exportStatus?': type(ExportStatusSchema).and(
    type('unknown').describe(
      'The status of the export. When the status is <code>Complete</code> the export archive file is available for download.',
    ),
  ),
  'failureReasons?': type(FailureReasonsSchema).and(
    type('unknown').describe(
      'If the <code>exportStatus</code> is failed, contains one or more reasons why the export could not be completed.',
    ),
  ),
  'downloadUrl?': type(PresignedS3UrlSchema).and(
    type('unknown').describe(
      'A pre-signed S3 URL that points to the bot or bot locale archive. The URL is only available for 5 minutes after calling the <code>DescribeExport</code> operation.',
    ),
  ),
  'creationDateTime?': type(TimestampSchema).and(
    type('unknown').describe('The date and time that the export was created.'),
  ),
  'lastUpdatedDateTime?': type(TimestampSchema).and(
    type('unknown').describe('The last date and time that the export was updated.'),
  ),
})

export type DescribeExportResponse = typeof DescribeExportResponseSchema.infer

export const BotImportSpecificationSchema = type({
  botName: type(NameSchema).and(
    type('unknown').describe('The name that Amazon Lex should use for the bot.'),
  ),
  roleArn: type(RoleArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the IAM role used to build and run the bot.',
    ),
  ),
  dataPrivacy: DataPrivacySchema,
  'idleSessionTTLInSeconds?': type(SessionTTLSchema).and(
    type('unknown').describe(
      "<p>The time, in seconds, that Amazon Lex should keep information about a user's conversation with the bot. </p> <p>A user interaction remains active for the amount of time specified. If no conversation occurs during this time, the session expires and Amazon Lex deletes any data provided before the timeout.</p> <p>You can specify between 60 (1 minute) and 86,400 (24 hours) seconds.</p>",
    ),
  ),
  'botTags?': type(TagMapSchema).and(
    type('unknown').describe(
      "A list of tags to add to the bot. You can only add tags when you import a bot. You can't use the <code>UpdateBot</code> operation to update tags. To update tags, use the <code>TagResource</code> operation.",
    ),
  ),
  'testBotAliasTags?': type(TagMapSchema).and(
    type('unknown').describe(
      "A list of tags to add to the test alias for a bot. You can only add tags when you import a bot. You can't use the <code>UpdateAlias</code> operation to update tags. To update tags on the test alias, use the <code>TagResource</code> operation.",
    ),
  ),
}).describe('Provides the bot parameters required for importing a bot.')

export type BotImportSpecification = typeof BotImportSpecificationSchema.infer

export const BotLocaleImportSpecificationSchema = type({
  botId: type(IdSchema).and(
    type('unknown').describe('The identifier of the bot to import the locale to.'),
  ),
  botVersion: type(DraftBotVersionSchema).and(
    type('unknown').describe(
      'The version of the bot to import the locale to. This can only be the <code>DRAFT</code> version of the bot.',
    ),
  ),
  localeId: type(LocaleIdSchema).and(
    type('unknown').describe(
      'The identifier of the language and locale that the bot will be used in. The string must match one of the supported locales. All of the intents, slot types, and slots used in the bot must have the same locale. For more information, see <a href="https://docs.aws.amazon.com/lexv2/latest/dg/how-languages.html">Supported languages</a>.',
    ),
  ),
  'nluIntentConfidenceThreshold?': type(ConfidenceThresholdSchema).and(
    type('unknown').describe(
      '<p>Determines the threshold where Amazon Lex will insert the <code>AMAZON.FallbackIntent</code>, <code>AMAZON.KendraSearchIntent</code>, or both when returning alternative intents. <code>AMAZON.FallbackIntent</code> and <code>AMAZON.KendraSearchIntent</code> are only inserted if they are configured for the bot. </p> <p>For example, suppose a bot is configured with the confidence threshold of 0.80 and the <code>AMAZON.FallbackIntent</code>. Amazon Lex returns three alternative intents with the following confidence scores: IntentA (0.70), IntentB (0.60), IntentC (0.50). The response from the <code>PostText</code> operation would be:</p> <ul> <li> <p> <code>AMAZON.FallbackIntent</code> </p> </li> <li> <p> <code>IntentA</code> </p> </li> <li> <p> <code>IntentB</code> </p> </li> <li> <p> <code>IntentC</code> </p> </li> </ul>',
    ),
  ),
  'voiceSettings?': VoiceSettingsSchema,
}).describe('Provides the bot locale parameters required for importing a bot locale.')

export type BotLocaleImportSpecification = typeof BotLocaleImportSpecificationSchema.infer

export const CustomVocabularyImportSpecificationSchema = type({
  botId: type(IdSchema).and(
    type('unknown').describe('The identifier of the bot to import the custom vocabulary to.'),
  ),
  botVersion: type(DraftBotVersionSchema).and(
    type('unknown').describe('The version of the bot to import the custom vocabulary to.'),
  ),
  localeId: type(LocaleIdSchema).and(
    type('unknown').describe(
      'The identifier of the local to import the custom vocabulary to. The value must be <code>en_GB</code>.',
    ),
  ),
}).describe('Provides the parameters required for importing a custom vocabulary.')

export type CustomVocabularyImportSpecification =
  typeof CustomVocabularyImportSpecificationSchema.infer

export const ImportResourceSpecificationSchema = type({
  'botImportSpecification?': type(BotImportSpecificationSchema).and(
    type('unknown').describe('Parameters for importing a bot.'),
  ),
  'botLocaleImportSpecification?': type(BotLocaleImportSpecificationSchema).and(
    type('unknown').describe('Parameters for importing a bot locale.'),
  ),
  'customVocabularyImportSpecification?': CustomVocabularyImportSpecificationSchema,
}).describe(
  'Provides information about the bot or bot locale that you want to import. You can specify the <code>botImportSpecification</code> or the <code>botLocaleImportSpecification</code>, but not both.',
)

export type ImportResourceSpecification = typeof ImportResourceSpecificationSchema.infer

export const ImportedResourceIdSchema = type('string')
  .and(/^([0-9a-zA-Z_])+$/)
  .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))

export type ImportedResourceId = typeof ImportedResourceIdSchema.infer

export const MergeStrategySchema = type("'Overwrite' | 'FailOnConflict' | 'Append'")

export type MergeStrategy = typeof MergeStrategySchema.infer

export const DescribeImportResponseSchema = type({
  'importId?': type(IdSchema).and(
    type('unknown').describe('The unique identifier of the described import.'),
  ),
  'resourceSpecification?': type(ImportResourceSpecificationSchema).and(
    type('unknown').describe(
      'The specifications of the imported bot, bot locale, or custom vocabulary.',
    ),
  ),
  'importedResourceId?': type(ImportedResourceIdSchema).and(
    type('unknown').describe(
      'The unique identifier that Amazon Lex assigned to the resource created by the import.',
    ),
  ),
  'importedResourceName?': type(NameSchema).and(
    type('unknown').describe('The name of the imported resource.'),
  ),
  'mergeStrategy?': type(MergeStrategySchema).and(
    type('unknown').describe(
      'The strategy used when there was a name conflict between the imported resource and an existing resource. When the merge strategy is <code>FailOnConflict</code> existing resources are not overwritten and the import fails.',
    ),
  ),
  'importStatus?': type(ImportStatusSchema).and(
    type('unknown').describe(
      'The status of the import process. When the status is <code>Completed</code> the resource is imported and ready for use.',
    ),
  ),
  'failureReasons?': type(FailureReasonsSchema).and(
    type('unknown').describe(
      'If the <code>importStatus</code> field is <code>Failed</code>, this provides one or more reasons for the failure.',
    ),
  ),
  'creationDateTime?': type(TimestampSchema).and(
    type('unknown').describe('The date and time that the import was created.'),
  ),
  'lastUpdatedDateTime?': type(TimestampSchema).and(
    type('unknown').describe('The date and time that the import was last updated.'),
  ),
})

export type DescribeImportResponse = typeof DescribeImportResponseSchema.infer

export const PriorityValueSchema = type('number.integer >= 0 & number.integer <= 100')

export type PriorityValue = typeof PriorityValueSchema.infer

export const SlotPrioritySchema = type({
  priority: type(PriorityValueSchema).and(
    type('unknown').describe('The priority that a slot should be elicited.'),
  ),
  slotId: type(IdSchema).and(type('unknown').describe('The unique identifier of the slot.')),
}).describe('Sets the priority that Amazon Lex should use when eliciting slot values from a user.')

export type SlotPriority = typeof SlotPrioritySchema.infer

export const SlotPrioritiesListSchema = type(SlotPrioritySchema).array()

export type SlotPrioritiesList = typeof SlotPrioritiesListSchema.infer

export const DescribeIntentResponseSchema = type({
  'intentId?': type(IdSchema).and(
    type('unknown').describe('The unique identifier assigned to the intent when it was created.'),
  ),
  'intentName?': type(NameSchema).and(
    type('unknown').describe('The name specified for the intent.'),
  ),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('The description of the intent.'),
  ),
  'parentIntentSignature?': type(IntentSignatureSchema).and(
    type('unknown').describe(
      'The identifier of the built-in intent that this intent is derived from, if any.',
    ),
  ),
  'sampleUtterances?': type(SampleUtterancesListSchema).and(
    type('unknown').describe('User utterances that trigger this intent.'),
  ),
  'dialogCodeHook?': type(DialogCodeHookSettingsSchema).and(
    type('unknown').describe(
      'The Lambda function called during each turn of a conversation with the intent.',
    ),
  ),
  'fulfillmentCodeHook?': type(FulfillmentCodeHookSettingsSchema).and(
    type('unknown').describe(
      'The Lambda function called when the intent is complete and ready for fulfillment.',
    ),
  ),
  'slotPriorities?': type(SlotPrioritiesListSchema).and(
    type('unknown').describe(
      'The list that determines the priority that slots should be elicited from the user.',
    ),
  ),
  'intentConfirmationSetting?': type(IntentConfirmationSettingSchema).and(
    type('unknown').describe(
      'Prompts that Amazon Lex sends to the user to confirm completion of an intent.',
    ),
  ),
  'intentClosingSetting?': type(IntentClosingSettingSchema).and(
    type('unknown').describe('The response that Amazon Lex sends to when the intent is closed.'),
  ),
  'inputContexts?': type(InputContextsListSchema).and(
    type('unknown').describe(
      'A list of contexts that must be active for the intent to be considered for sending to the user.',
    ),
  ),
  'outputContexts?': type(OutputContextsListSchema).and(
    type('unknown').describe('A list of contexts that are activated when the intent is fulfilled.'),
  ),
  'kendraConfiguration?': type(KendraConfigurationSchema).and(
    type('unknown').describe(
      'Configuration information required to use the <code>AMAZON.KendraSearchIntent</code> intent.',
    ),
  ),
  'botId?': type(IdSchema).and(
    type('unknown').describe('The identifier of the bot associated with the intent.'),
  ),
  'botVersion?': type(DraftBotVersionSchema).and(
    type('unknown').describe('The version of the bot associated with the intent.'),
  ),
  'localeId?': type(LocaleIdSchema).and(
    type('unknown').describe('The language and locale specified for the intent.'),
  ),
  'creationDateTime?': type(TimestampSchema).and(
    type('unknown').describe('A timestamp of the date and time that the intent was created.'),
  ),
  'lastUpdatedDateTime?': type(TimestampSchema).and(
    type('unknown').describe('A timestamp of the date and time that the intent was last updated.'),
  ),
  'initialResponseSetting?': type(InitialResponseSettingSchema).and(
    type('unknown').describe('<p/>'),
  ),
})

export type DescribeIntentResponse = typeof DescribeIntentResponseSchema.infer

export const PolicySchema = type('string').narrow(
  (data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'),
)

export type Policy = typeof PolicySchema.infer

export const DescribeResourcePolicyResponseSchema = type({
  'resourceArn?': type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the bot or bot alias that the resource policy is attached to.',
    ),
  ),
  'policy?': type(PolicySchema).and(
    type('unknown').describe(
      'The JSON structure that contains the resource policy. For more information about the contents of a JSON policy document, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies.html"> IAM JSON policy reference </a>.',
    ),
  ),
  'revisionId?': type(RevisionIdSchema).and(
    type('unknown').describe(
      'The current revision of the resource policy. Use the revision ID to make sure that you are updating the most current version of a resource policy when you add a policy statement to a resource, delete a resource, or update a resource.',
    ),
  ),
})

export type DescribeResourcePolicyResponse = typeof DescribeResourcePolicyResponseSchema.infer

export const DescribeSlotResponseSchema = type({
  'slotId?': type(IdSchema).and(
    type('unknown').describe('The unique identifier generated for the slot.'),
  ),
  'slotName?': type(NameSchema).and(type('unknown').describe('The name specified for the slot.')),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('The description specified for the slot.'),
  ),
  'slotTypeId?': type(BuiltInOrCustomSlotTypeIdSchema).and(
    type('unknown').describe(
      'The identifier of the slot type that determines the values entered into the slot.',
    ),
  ),
  'valueElicitationSetting?': type(SlotValueElicitationSettingSchema).and(
    type('unknown').describe('Prompts that Amazon Lex uses to elicit a value for the slot.'),
  ),
  'obfuscationSetting?': type(ObfuscationSettingSchema).and(
    type('unknown').describe(
      'Whether slot values are shown in Amazon CloudWatch logs. If the value is <code>None</code>, the actual value of the slot is shown in logs.',
    ),
  ),
  'botId?': type(IdSchema).and(
    type('unknown').describe('The identifier of the bot associated with the slot.'),
  ),
  'botVersion?': type(BotVersionSchema).and(
    type('unknown').describe('The version of the bot associated with the slot.'),
  ),
  'localeId?': type(LocaleIdSchema).and(
    type('unknown').describe('The language and locale specified for the slot.'),
  ),
  'intentId?': type(IdSchema).and(
    type('unknown').describe('The identifier of the intent associated with the slot.'),
  ),
  'creationDateTime?': type(TimestampSchema).and(
    type('unknown').describe('A timestamp of the date and time that the slot was created.'),
  ),
  'lastUpdatedDateTime?': type(TimestampSchema).and(
    type('unknown').describe('A timestamp of the date and time that the slot was last updated.'),
  ),
  'multipleValuesSetting?': type(MultipleValuesSettingSchema).and(
    type('unknown').describe(
      '<p>Indicates whether the slot accepts multiple values in a single utterance.</p> <p>If the <code>multipleValuesSetting</code> is not set, the default value is <code>false</code>.</p>',
    ),
  ),
  'subSlotSetting?': type(SubSlotSettingSchema).and(
    type('unknown').describe(
      'Specifications for the constituent sub slots and the expression for the composite slot.',
    ),
  ),
})

export type DescribeSlotResponse = typeof DescribeSlotResponseSchema.infer

export const DescribeSlotTypeResponseSchema = type({
  'slotTypeId?': type(IdSchema).and(
    type('unknown').describe('The unique identifier for the slot type.'),
  ),
  'slotTypeName?': type(NameSchema).and(
    type('unknown').describe('The name specified for the slot type.'),
  ),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('The description specified for the slot type.'),
  ),
  'slotTypeValues?': type(SlotTypeValuesSchema).and(
    type('unknown').describe(
      'The values that the slot type can take. Includes any synonyms for the slot type values.',
    ),
  ),
  'valueSelectionSetting?': type(SlotValueSelectionSettingSchema).and(
    type('unknown').describe(
      'The strategy that Amazon Lex uses to choose a value from a list of possible values.',
    ),
  ),
  'parentSlotTypeSignature?': type(SlotTypeSignatureSchema).and(
    type('unknown').describe('The built in slot type used as a parent to this slot type.'),
  ),
  'botId?': type(IdSchema).and(
    type('unknown').describe('The identifier of the bot associated with the slot type.'),
  ),
  'botVersion?': type(BotVersionSchema).and(
    type('unknown').describe('The version of the bot associated with the slot type.'),
  ),
  'localeId?': type(LocaleIdSchema).and(
    type('unknown').describe('The language and locale specified for the slot type.'),
  ),
  'creationDateTime?': type(TimestampSchema).and(
    type('unknown').describe('A timestamp of the date and time that the slot type was created.'),
  ),
  'lastUpdatedDateTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'A timestamp of the date and time that the slot type was last updated.',
    ),
  ),
  'externalSourceSetting?': ExternalSourceSettingSchema,
  'compositeSlotTypeSetting?': type(CompositeSlotTypeSettingSchema).and(
    type('unknown').describe('Specifications for a composite slot type.'),
  ),
})

export type DescribeSlotTypeResponse = typeof DescribeSlotTypeResponseSchema.infer

export const TimeDimensionSchema = type("'Hours' | 'Days' | 'Weeks'")

export type TimeDimension = typeof TimeDimensionSchema.infer

export const TimeValueSchema = type('number.integer >= 1 & number.integer <= 24')

export type TimeValue = typeof TimeValueSchema.infer

export const RelativeAggregationDurationSchema = type({
  timeDimension: type(TimeDimensionSchema).and(
    type('unknown').describe(
      'The type of time period that the <code>timeValue</code> field represents. ',
    ),
  ),
  timeValue: type(TimeValueSchema).and(
    type('unknown').describe(
      '<p>The period of the time window to gather statistics for. The valid value depends on the setting of the <code>timeDimension</code> field.</p> <ul> <li> <p> <code>Hours</code> - 1/3/6/12/24</p> </li> <li> <p> <code>Days</code> - 3</p> </li> <li> <p> <code>Weeks</code> - 1/2</p> </li> </ul>',
    ),
  ),
}).describe(
  '<p>Specifies the time window that utterance statistics are returned for. The time window is always relative to the last time that the that utterances were aggregated. For example, if the <code>ListAggregatedUtterances</code> operation is called at 1600, the time window is set to 1 hour, and the last refresh time was 1530, only utterances made between 1430 and 1530 are returned.</p> <p>You can choose the time window that statistics should be returned for.</p> <ul> <li> <p> <b>Hours</b> - You can request utterance statistics for 1, 3, 6, 12, or 24 hour time windows. Statistics are refreshed every half hour for 1 hour time windows, and hourly for the other time windows.</p> </li> <li> <p> <b>Days</b> - You can request utterance statistics for 3 days. Statistics are refreshed every 6 hours.</p> </li> <li> <p> <b>Weeks</b> - You can see statistics for one or two weeks. Statistics are refreshed every 12 hours for one week time windows, and once per day for two week time windows.</p> </li> </ul>',
)

export type RelativeAggregationDuration = typeof RelativeAggregationDurationSchema.infer

export const UtteranceAggregationDurationSchema = type({
  relativeAggregationDuration: type(RelativeAggregationDurationSchema).and(
    type('unknown').describe('The desired time window for aggregating utterances. '),
  ),
}).describe(
  'Provides parameters for setting the time window and duration for aggregating utterance data.',
)

export type UtteranceAggregationDuration = typeof UtteranceAggregationDurationSchema.infer

export const HitCountSchema = type('number.integer')

export type HitCount = typeof HitCountSchema.infer

export const MissedCountSchema = type('number.integer')

export type MissedCount = typeof MissedCountSchema.infer

export const AggregatedUtterancesSummarySchema = type({
  'utterance?': type(UtteranceSchema).and(
    type('unknown').describe(
      'The text of the utterance. If the utterance was used with the <code>RecognizeUtterance</code> operation, the text is the transcription of the audio utterance.',
    ),
  ),
  'hitCount?': type(HitCountSchema).and(
    type('unknown').describe(
      'The number of times that the utterance was detected by Amazon Lex during the time period. When an utterance is detected, it activates an intent or a slot.',
    ),
  ),
  'missedCount?': type(MissedCountSchema).and(
    type('unknown').describe(
      "The number of times that the utterance was missed by Amazon Lex An utterance is missed when it doesn't activate an intent or slot.",
    ),
  ),
  'utteranceFirstRecordedInAggregationDuration?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time that the utterance was first recorded in the time window for aggregation. An utterance may have been sent to Amazon Lex before that time, but only utterances within the time window are counted.',
    ),
  ),
  'utteranceLastRecordedInAggregationDuration?': type(TimestampSchema).and(
    type('unknown').describe(
      'The last date and time that an utterance was recorded in the time window for aggregation. An utterance may be sent to Amazon Lex after that time, but only utterances within the time window are counted.',
    ),
  ),
  'containsDataFromDeletedResources?': type(BoxedBooleanSchema).and(
    type('unknown').describe(
      'Aggregated utterance data may contain utterances from versions of your bot that have since been deleted. When the aggregated contains this kind of data, this field is set to true.',
    ),
  ),
}).describe(
  'Provides summary information for aggregated utterances. The <code>ListAggregatedUtterances</code> operations combines all instances of the same utterance into a single aggregated summary.',
)

export type AggregatedUtterancesSummary = typeof AggregatedUtterancesSummarySchema.infer

export const AggregatedUtterancesSummaryListSchema = type(AggregatedUtterancesSummarySchema).array()

export type AggregatedUtterancesSummaryList = typeof AggregatedUtterancesSummaryListSchema.infer

export const NextTokenSchema = type('string')

export type NextToken = typeof NextTokenSchema.infer

export const ListAggregatedUtterancesResponseSchema = type({
  'botId?': type(IdSchema).and(
    type('unknown').describe('The identifier of the bot that contains the utterances.'),
  ),
  'botAliasId?': type(BotAliasIdSchema).and(
    type('unknown').describe(
      "The identifier of the bot alias that contains the utterances. If you specified the bot version, the bot alias ID isn't returned.",
    ),
  ),
  'botVersion?': type(BotVersionSchema).and(
    type('unknown').describe(
      "The identifier of the bot version that contains the utterances. If you specified the bot alias, the bot version isn't returned.",
    ),
  ),
  'localeId?': type(LocaleIdSchema).and(
    type('unknown').describe(
      'The identifier of the language and locale that the utterances are in.',
    ),
  ),
  'aggregationDuration?': type(UtteranceAggregationDurationSchema).and(
    type('unknown').describe('The time period used to aggregate the utterance data.'),
  ),
  'aggregationWindowStartTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time that the aggregation window begins. Only data collected after this time is returned in the results.',
    ),
  ),
  'aggregationWindowEndTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time that the aggregation window ends. Only data collected between the start time and the end time are returned in the results. ',
    ),
  ),
  'aggregationLastRefreshedDateTime?': type(TimestampSchema).and(
    type('unknown').describe(
      '<p>The last date and time that the aggregated data was collected. The time period depends on the length of the aggregation window.</p> <ul> <li> <p> <b>Hours</b> - for 1 hour time window, every half hour; otherwise every hour.</p> </li> <li> <p> <b>Days</b> - every 6 hours</p> </li> <li> <p> <b>Weeks</b> - for a one week time window, every 12 hours; otherwise, every day</p> </li> </ul>',
    ),
  ),
  'aggregatedUtterancesSummaries?': type(AggregatedUtterancesSummaryListSchema).and(
    type('unknown').describe(
      'Summaries of the aggregated utterance data. Each response contains information about the number of times that the utterance was seen during the time period, whether it was detected or missed, and when it was seen during the time period.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token that indicates whether there are more results to return in a response to the <code>ListAggregatedUtterances</code> operation. If the <code>nextToken</code> field is present, you send the contents as the <code>nextToken</code> parameter of a <code>ListAggregatedUtterances</code> operation request to get the next page of results.',
    ),
  ),
})

export type ListAggregatedUtterancesResponse = typeof ListAggregatedUtterancesResponseSchema.infer

export const AggregatedUtterancesSortAttributeSchema = type("'HitCount' | 'MissedCount'")

export type AggregatedUtterancesSortAttribute = typeof AggregatedUtterancesSortAttributeSchema.infer

export const SortOrderSchema = type("'Ascending' | 'Descending'")

export type SortOrder = typeof SortOrderSchema.infer

export const AggregatedUtterancesFilterNameSchema = type("'Utterance'")

export type AggregatedUtterancesFilterName = typeof AggregatedUtterancesFilterNameSchema.infer

export const FilterValueSchema = type('string')
  .and(/^[0-9a-zA-Z_()\s-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type FilterValue = typeof FilterValueSchema.infer

export const FilterValuesSchema = type(type(FilterValueSchema).array()).and(type('unknown[] == 1'))

export type FilterValues = typeof FilterValuesSchema.infer

export const AggregatedUtterancesFilterOperatorSchema = type("'CO' | 'EQ'")

export type AggregatedUtterancesFilterOperator =
  typeof AggregatedUtterancesFilterOperatorSchema.infer

export const AggregatedUtterancesFilterSchema = type({
  name: type(AggregatedUtterancesFilterNameSchema).and(
    type('unknown').describe('The name of the field to filter the utterance list.'),
  ),
  values: type(FilterValuesSchema).and(
    type('unknown').describe('The value to use for filtering the list of bots.'),
  ),
  operator: type(AggregatedUtterancesFilterOperatorSchema).and(
    type('unknown').describe(
      'The operator to use for the filter. Specify <code>EQ</code> when the <code>ListAggregatedUtterances</code> operation should return only utterances that equal the specified value. Specify <code>CO</code> when the <code>ListAggregatedUtterances</code> operation should return utterances that contain the specified value.',
    ),
  ),
}).describe('Filters responses returned by the <code>ListAggregatedUtterances</code> operation.')

export type AggregatedUtterancesFilter = typeof AggregatedUtterancesFilterSchema.infer

export const BotAliasSummarySchema = type({
  'botAliasId?': type(BotAliasIdSchema).and(
    type('unknown').describe(
      'The unique identifier assigned to the bot alias. You can use this ID to get detailed information about the alias using the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_DescribeBotAlias.html">DescribeBotAlias</a> operation.',
    ),
  ),
  'botAliasName?': type(NameSchema).and(type('unknown').describe('The name of the bot alias.')),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('The description of the bot alias.'),
  ),
  'botVersion?': type(BotVersionSchema).and(
    type('unknown').describe('The version of the bot that the bot alias references.'),
  ),
  'botAliasStatus?': type(BotAliasStatusSchema).and(
    type('unknown').describe(
      'The current state of the bot alias. If the status is <code>Available</code>, the alias is ready for use.',
    ),
  ),
  'creationDateTime?': type(TimestampSchema).and(
    type('unknown').describe('A timestamp of the date and time that the bot alias was created.'),
  ),
  'lastUpdatedDateTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'A timestamp of the date and time that the bot alias was last updated.',
    ),
  ),
}).describe(
  'Summary information about bot aliases returned from the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_ListBotAliases.html">ListBotAliases</a> operation.',
)

export type BotAliasSummary = typeof BotAliasSummarySchema.infer

export const BotAliasSummaryListSchema = type(BotAliasSummarySchema).array()

export type BotAliasSummaryList = typeof BotAliasSummaryListSchema.infer

export const ListBotAliasesResponseSchema = type({
  'botAliasSummaries?': type(BotAliasSummaryListSchema).and(
    type('unknown').describe(
      'Summary information for the bot aliases that meet the filter criteria specified in the request. The length of the list is specified in the <code>maxResults</code> parameter of the request. If there are more aliases available, the <code>nextToken</code> field contains a token to get the next page of results.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token that indicates whether there are more results to return in a response to the <code>ListBotAliases</code> operation. If the <code>nextToken</code> field is present, you send the contents as the <code>nextToken</code> parameter of a <code>ListBotAliases</code> operation request to get the next page of results.',
    ),
  ),
  'botId?': type(IdSchema).and(
    type('unknown').describe('The identifier of the bot associated with the aliases.'),
  ),
})

export type ListBotAliasesResponse = typeof ListBotAliasesResponseSchema.infer

export const BotLocaleSummarySchema = type({
  'localeId?': type(LocaleIdSchema).and(
    type('unknown').describe('The language and locale of the bot locale.'),
  ),
  'localeName?': type(LocaleNameSchema).and(
    type('unknown').describe('The name of the bot locale.'),
  ),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('The description of the bot locale.'),
  ),
  'botLocaleStatus?': type(BotLocaleStatusSchema).and(
    type('unknown').describe(
      'The current status of the bot locale. When the status is <code>Built</code> the locale is ready for use.',
    ),
  ),
  'lastUpdatedDateTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'A timestamp of the date and time that the bot locale was last updated.',
    ),
  ),
  'lastBuildSubmittedDateTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'A timestamp of the date and time that the bot locale was last built.',
    ),
  ),
}).describe(
  'Summary information about bot locales returned by the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_ListBotLocales.html">ListBotLocales</a> operation.',
)

export type BotLocaleSummary = typeof BotLocaleSummarySchema.infer

export const BotLocaleSummaryListSchema = type(BotLocaleSummarySchema).array()

export type BotLocaleSummaryList = typeof BotLocaleSummaryListSchema.infer

export const ListBotLocalesResponseSchema = type({
  'botId?': type(IdSchema).and(
    type('unknown').describe('The identifier of the bot to list locales for.'),
  ),
  'botVersion?': type(BotVersionSchema).and(type('unknown').describe('The version of the bot.')),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token that indicates whether there are more results to return in a response to the <code>ListBotLocales</code> operation. If the <code>nextToken</code> field is present, you send the contents as the <code>nextToken</code> parameter of a <code>ListBotLocales</code> operation request to get the next page of results.',
    ),
  ),
  'botLocaleSummaries?': type(BotLocaleSummaryListSchema).and(
    type('unknown').describe(
      'Summary information for the locales that meet the filter criteria specified in the request. The length of the list is specified in the <code>maxResults</code> parameter of the request. If there are more locales available, the <code>nextToken</code> field contains a token to get the next page of results.',
    ),
  ),
})

export type ListBotLocalesResponse = typeof ListBotLocalesResponseSchema.infer

export const BotLocaleSortAttributeSchema = type("'BotLocaleName'")

export type BotLocaleSortAttribute = typeof BotLocaleSortAttributeSchema.infer

export const BotLocaleFilterNameSchema = type("'BotLocaleName'")

export type BotLocaleFilterName = typeof BotLocaleFilterNameSchema.infer

export const BotLocaleFilterOperatorSchema = type("'CO' | 'EQ'")

export type BotLocaleFilterOperator = typeof BotLocaleFilterOperatorSchema.infer

export const BotLocaleFilterSchema = type({
  name: type(BotLocaleFilterNameSchema).and(
    type('unknown').describe('The name of the field to filter the list of bots.'),
  ),
  values: type(FilterValuesSchema).and(
    type('unknown').describe('The value to use for filtering the list of bots.'),
  ),
  operator: type(BotLocaleFilterOperatorSchema).and(
    type('unknown').describe(
      'The operator to use for the filter. Specify <code>EQ</code> when the <code>ListBotLocales</code> operation should return only aliases that equal the specified value. Specify <code>CO</code> when the <code>ListBotLocales</code> operation should return aliases that contain the specified value.',
    ),
  ),
}).describe('Filters responses returned by the <code>ListBotLocales</code> operation.')

export type BotLocaleFilter = typeof BotLocaleFilterSchema.infer

export const BotRecommendationSummarySchema = type({
  botRecommendationStatus: type(BotRecommendationStatusSchema).and(
    type('unknown').describe(
      '<p>The status of the bot recommendation.</p> <p>If the status is Failed, then the reasons for the failure are listed in the failureReasons field. </p>',
    ),
  ),
  botRecommendationId: type(IdSchema).and(
    type('unknown').describe('The unique identifier of the bot recommendation to be updated.'),
  ),
  'creationDateTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'A timestamp of the date and time that the bot recommendation was created.',
    ),
  ),
  'lastUpdatedDateTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'A timestamp of the date and time that the bot recommendation was last updated.',
    ),
  ),
}).describe('A summary of the bot recommendation.')

export type BotRecommendationSummary = typeof BotRecommendationSummarySchema.infer

export const BotRecommendationSummaryListSchema = type(BotRecommendationSummarySchema).array()

export type BotRecommendationSummaryList = typeof BotRecommendationSummaryListSchema.infer

export const ListBotRecommendationsResponseSchema = type({
  'botId?': type(IdSchema).and(
    type('unknown').describe(
      'The unique identifier of the bot that contains the bot recommendation list.',
    ),
  ),
  'botVersion?': type(DraftBotVersionSchema).and(
    type('unknown').describe('The version of the bot that contains the bot recommendation list.'),
  ),
  'localeId?': type(LocaleIdSchema).and(
    type('unknown').describe(
      'The identifier of the language and locale of the bot recommendation list.',
    ),
  ),
  'botRecommendationSummaries?': type(BotRecommendationSummaryListSchema).and(
    type('unknown').describe(
      'Summary information for the bot recommendations that meet the filter specified in this request. The length of the list is specified in the maxResults parameter of the request. If there are more bot recommendations available, the nextToken field contains a token to get the next page of results.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token that indicates whether there are more results to return in a response to the ListBotRecommendations operation. If the nextToken field is present, you send the contents as the nextToken parameter of a ListBotRecommendations operation request to get the next page of results. ',
    ),
  ),
})

export type ListBotRecommendationsResponse = typeof ListBotRecommendationsResponseSchema.infer

export const BotVersionSummarySchema = type({
  'botName?': type(NameSchema).and(
    type('unknown').describe('The name of the bot associated with the version.'),
  ),
  'botVersion?': type(BotVersionSchema).and(
    type('unknown').describe(
      'The numeric version of the bot, or <code>DRAFT</code> to indicate that this is the version of the bot that can be updated..',
    ),
  ),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('The description of the version.'),
  ),
  'botStatus?': type(BotStatusSchema).and(
    type('unknown').describe(
      'The status of the bot. When the status is available, the version of the bot is ready for use.',
    ),
  ),
  'creationDateTime?': type(TimestampSchema).and(
    type('unknown').describe('A timestamp of the date and time that the version was created.'),
  ),
}).describe(
  'Summary information about a bot version returned by the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_ListBotVersions.html">ListBotVersions</a> operation.',
)

export type BotVersionSummary = typeof BotVersionSummarySchema.infer

export const BotVersionSummaryListSchema = type(BotVersionSummarySchema).array()

export type BotVersionSummaryList = typeof BotVersionSummaryListSchema.infer

export const ListBotVersionsResponseSchema = type({
  'botId?': type(IdSchema).and(
    type('unknown').describe('The identifier of the bot to list versions for.'),
  ),
  'botVersionSummaries?': type(BotVersionSummaryListSchema).and(
    type('unknown').describe(
      'Summary information for the bot versions that meet the filter criteria specified in the request. The length of the list is specified in the <code>maxResults</code> parameter of the request. If there are more versions available, the <code>nextToken</code> field contains a token to get the next page of results.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token that indicates whether there are more results to return in a response to the <code>ListBotVersions</code> operation. If the <code>nextToken</code> field is present, you send the contents as the <code>nextToken</code> parameter of a <code>ListBotAliases</code> operation request to get the next page of results.',
    ),
  ),
})

export type ListBotVersionsResponse = typeof ListBotVersionsResponseSchema.infer

export const BotVersionSortAttributeSchema = type("'BotVersion'")

export type BotVersionSortAttribute = typeof BotVersionSortAttributeSchema.infer

export const BotSummarySchema = type({
  'botId?': type(IdSchema).and(
    type('unknown').describe(
      'The unique identifier assigned to the bot. Use this ID to get detailed information about the bot with the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_DescribeBot.html">DescribeBot</a> operation.',
    ),
  ),
  'botName?': type(NameSchema).and(type('unknown').describe('The name of the bot.')),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('The description of the bot.'),
  ),
  'botStatus?': type(BotStatusSchema).and(
    type('unknown').describe(
      'The current status of the bot. When the status is <code>Available</code> the bot is ready for use.',
    ),
  ),
  'latestBotVersion?': type(NumericalBotVersionSchema).and(
    type('unknown').describe('The latest numerical version in use for the bot.'),
  ),
  'lastUpdatedDateTime?': type(TimestampSchema).and(
    type('unknown').describe('The date and time that the bot was last updated.'),
  ),
  'botType?': type(BotTypeSchema).and(type('unknown').describe('The type of the bot.')),
}).describe(
  'Summary information about a bot returned by the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_ListBots.html">ListBots</a> operation.',
)

export type BotSummary = typeof BotSummarySchema.infer

export const BotSummaryListSchema = type(BotSummarySchema).array()

export type BotSummaryList = typeof BotSummaryListSchema.infer

export const ListBotsResponseSchema = type({
  'botSummaries?': type(BotSummaryListSchema).and(
    type('unknown').describe(
      'Summary information for the bots that meet the filter criteria specified in the request. The length of the list is specified in the <code>maxResults</code> parameter of the request. If there are more bots available, the <code>nextToken</code> field contains a token to the next page of results.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token that indicates whether there are more results to return in a response to the <code>ListBots</code> operation. If the <code>nextToken</code> field is present, you send the contents as the <code>nextToken</code> parameter of a <code>ListBots</code> operation request to get the next page of results.',
    ),
  ),
})

export type ListBotsResponse = typeof ListBotsResponseSchema.infer

export const BotSortAttributeSchema = type("'BotName'")

export type BotSortAttribute = typeof BotSortAttributeSchema.infer

export const BotFilterNameSchema = type("'BotName' | 'BotType'")

export type BotFilterName = typeof BotFilterNameSchema.infer

export const BotFilterOperatorSchema = type("'CO' | 'EQ' | 'NE'")

export type BotFilterOperator = typeof BotFilterOperatorSchema.infer

export const BotFilterSchema = type({
  name: type(BotFilterNameSchema).and(
    type('unknown').describe('The name of the field to filter the list of bots.'),
  ),
  values: type(FilterValuesSchema).and(
    type('unknown').describe('The value to use for filtering the list of bots.'),
  ),
  operator: type(BotFilterOperatorSchema).and(
    type('unknown').describe(
      'The operator to use for the filter. Specify <code>EQ</code> when the <code>ListBots</code> operation should return only aliases that equal the specified value. Specify <code>CO</code> when the <code>ListBots</code> operation should return aliases that contain the specified value.',
    ),
  ),
}).describe('Filters the responses returned by the <code>ListBots</code> operation.')

export type BotFilter = typeof BotFilterSchema.infer

export const BuiltInIntentSummarySchema = type({
  'intentSignature?': type(IntentSignatureSchema).and(
    type('unknown').describe(
      'The signature of the built-in intent. Use this to specify the parent intent of a derived intent.',
    ),
  ),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('The description of the intent.'),
  ),
}).describe(
  'Provides summary information about a built-in intent for the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_ListBuiltInIntents.html"> ListBuiltInIntents </a> operation.',
)

export type BuiltInIntentSummary = typeof BuiltInIntentSummarySchema.infer

export const BuiltInIntentSummaryListSchema = type(BuiltInIntentSummarySchema).array()

export type BuiltInIntentSummaryList = typeof BuiltInIntentSummaryListSchema.infer

export const ListBuiltInIntentsResponseSchema = type({
  'builtInIntentSummaries?': type(BuiltInIntentSummaryListSchema).and(
    type('unknown').describe(
      'Summary information for the built-in intents that meet the filter criteria specified in the request. The length of the list is specified in the <code>maxResults</code> parameter of the request. If there are more intents available, the <code>nextToken</code> field contains a token to get the next page of results.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token that indicates whether there are more results to return in a response to the <code>ListBuiltInIntents</code> operation. If the <code>nextToken</code> field is present, you send the contents as the <code>nextToken</code> parameter of a <code>ListBotAliases</code> operation request to get the next page of results.',
    ),
  ),
  'localeId?': type(LocaleIdSchema).and(
    type('unknown').describe('The language and locale of the intents in the list.'),
  ),
})

export type ListBuiltInIntentsResponse = typeof ListBuiltInIntentsResponseSchema.infer

export const BuiltInIntentSortAttributeSchema = type("'IntentSignature'")

export type BuiltInIntentSortAttribute = typeof BuiltInIntentSortAttributeSchema.infer

export const BuiltInSlotTypeSummarySchema = type({
  'slotTypeSignature?': type(SlotTypeSignatureSchema).and(
    type('unknown').describe(
      'The signature of the built-in slot type. Use this to specify the parent slot type of a derived slot type.',
    ),
  ),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('The description of the built-in slot type.'),
  ),
}).describe(
  'Provides summary information about a built-in slot type for the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_ListBuiltInSlotTypes.html"> ListBuiltInSlotTypes </a> operation.',
)

export type BuiltInSlotTypeSummary = typeof BuiltInSlotTypeSummarySchema.infer

export const BuiltInSlotTypeSummaryListSchema = type(BuiltInSlotTypeSummarySchema).array()

export type BuiltInSlotTypeSummaryList = typeof BuiltInSlotTypeSummaryListSchema.infer

export const ListBuiltInSlotTypesResponseSchema = type({
  'builtInSlotTypeSummaries?': type(BuiltInSlotTypeSummaryListSchema).and(
    type('unknown').describe(
      'Summary information for the built-in slot types that meet the filter criteria specified in the request. The length of the list is specified in the <code>maxResults</code> parameter of the request. If there are more slot types available, the <code>nextToken</code> field contains a token to get the next page of results.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token that indicates whether there are more results to return in a response to the <code>ListBuiltInSlotTypes</code> operation. If the <code>nextToken</code> field is present, you send the contents as the <code>nextToken</code> parameter of a <code>LIstBuiltInSlotTypes</code> operation request to get the next page of results.',
    ),
  ),
  'localeId?': type(LocaleIdSchema).and(
    type('unknown').describe('The language and locale of the slot types in the list.'),
  ),
})

export type ListBuiltInSlotTypesResponse = typeof ListBuiltInSlotTypesResponseSchema.infer

export const BuiltInSlotTypeSortAttributeSchema = type("'SlotTypeSignature'")

export type BuiltInSlotTypeSortAttribute = typeof BuiltInSlotTypeSortAttributeSchema.infer

export const ListCustomVocabularyItemsResponseSchema = type({
  'botId?': type(IdSchema).and(
    type('unknown').describe('The identifier of the bot associated with this custom vocabulary.'),
  ),
  'botVersion?': type(BotVersionSchema).and(
    type('unknown').describe(
      'The identifier of the version of the bot associated with this custom vocabulary.',
    ),
  ),
  'localeId?': type(LocaleIdSchema).and(
    type('unknown').describe(
      'The identifier of the language and locale where this custom vocabulary is used. The string must match one of the supported locales. For more information, see <a href="https://docs.aws.amazon.com/lexv2/latest/dg/how-languages.html"> Supported Languages </a>.',
    ),
  ),
  'customVocabularyItems?': type(CustomVocabularyItemsSchema).and(
    type('unknown').describe(
      'The custom vocabulary items from the list custom vocabulary response.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The nextToken identifier to the list custom vocabulary response.'),
  ),
})

export type ListCustomVocabularyItemsResponse = typeof ListCustomVocabularyItemsResponseSchema.infer

export const ExportSummarySchema = type({
  'exportId?': type(IdSchema).and(
    type('unknown').describe('The unique identifier that Amazon Lex assigned to the export.'),
  ),
  'resourceSpecification?': type(ExportResourceSpecificationSchema).and(
    type('unknown').describe('Information about the bot or bot locale that was exported.'),
  ),
  'fileFormat?': type(ImportExportFileFormatSchema).and(
    type('unknown').describe('The file format used in the export files.'),
  ),
  'exportStatus?': type(ExportStatusSchema).and(
    type('unknown').describe(
      'The status of the export. When the status is <code>Completed</code> the export is ready to download.',
    ),
  ),
  'creationDateTime?': type(TimestampSchema).and(
    type('unknown').describe('The date and time that the export was created.'),
  ),
  'lastUpdatedDateTime?': type(TimestampSchema).and(
    type('unknown').describe('The date and time that the export was last updated.'),
  ),
}).describe('Provides summary information about an export in an export list. ')

export type ExportSummary = typeof ExportSummarySchema.infer

export const ExportSummaryListSchema = type(ExportSummarySchema).array()

export type ExportSummaryList = typeof ExportSummaryListSchema.infer

export const ListExportsResponseSchema = type({
  'botId?': type(IdSchema).and(
    type('unknown').describe('The unique identifier assigned to the bot by Amazon Lex.'),
  ),
  'botVersion?': type(BotVersionSchema).and(
    type('unknown').describe('The version of the bot that was exported.'),
  ),
  'exportSummaries?': type(ExportSummaryListSchema).and(
    type('unknown').describe(
      'Summary information for the exports that meet the filter criteria specified in the request. The length of the list is specified in the <code>maxResults</code> parameter. If there are more exports available, the <code>nextToken</code> field contains a token to get the next page of results.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token that indicates whether there are more results to return in a response to the <code>ListExports</code> operation. If the <code>nextToken</code> field is present, you send the contents as the <code>nextToken</code> parameter of a <code>ListExports</code> operation request to get the next page of results.',
    ),
  ),
  'localeId?': type(LocaleIdSchema).and(
    type('unknown').describe('The locale specified in the request.'),
  ),
})

export type ListExportsResponse = typeof ListExportsResponseSchema.infer

export const ExportSortAttributeSchema = type("'LastUpdatedDateTime'")

export type ExportSortAttribute = typeof ExportSortAttributeSchema.infer

export const ExportFilterNameSchema = type("'ExportResourceType'")

export type ExportFilterName = typeof ExportFilterNameSchema.infer

export const ExportFilterOperatorSchema = type("'CO' | 'EQ'")

export type ExportFilterOperator = typeof ExportFilterOperatorSchema.infer

export const ExportFilterSchema = type({
  name: type(ExportFilterNameSchema).and(
    type('unknown').describe('The name of the field to use for filtering.'),
  ),
  values: type(FilterValuesSchema).and(
    type('unknown').describe(
      'The values to use to filter the response. The values must be <code>Bot</code>, <code>BotLocale</code>, or <code>CustomVocabulary</code>.',
    ),
  ),
  operator: type(ExportFilterOperatorSchema).and(
    type('unknown').describe(
      'The operator to use for the filter. Specify EQ when the <code>ListExports</code> operation should return only resource types that equal the specified value. Specify CO when the <code>ListExports</code> operation should return resource types that contain the specified value.',
    ),
  ),
}).describe(
  'Filters the response form the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_ListExports.html">ListExports</a> operation',
)

export type ExportFilter = typeof ExportFilterSchema.infer

export const ImportResourceTypeSchema = type("'Bot' | 'BotLocale' | 'CustomVocabulary'")

export type ImportResourceType = typeof ImportResourceTypeSchema.infer

export const ImportSummarySchema = type({
  'importId?': type(IdSchema).and(
    type('unknown').describe('The unique identifier that Amazon Lex assigned to the import.'),
  ),
  'importedResourceId?': type(ImportedResourceIdSchema).and(
    type('unknown').describe(
      'The unique identifier that Amazon Lex assigned to the imported resource.',
    ),
  ),
  'importedResourceName?': type(NameSchema).and(
    type('unknown').describe('The name that you gave the imported resource.'),
  ),
  'importStatus?': type(ImportStatusSchema).and(
    type('unknown').describe(
      'The status of the resource. When the status is <code>Completed</code> the resource is ready to build.',
    ),
  ),
  'mergeStrategy?': type(MergeStrategySchema).and(
    type('unknown').describe(
      'The strategy used to merge existing bot or bot locale definitions with the imported definition.',
    ),
  ),
  'creationDateTime?': type(TimestampSchema).and(
    type('unknown').describe('The date and time that the import was created.'),
  ),
  'lastUpdatedDateTime?': type(TimestampSchema).and(
    type('unknown').describe('The date and time that the import was last updated.'),
  ),
  'importedResourceType?': type(ImportResourceTypeSchema).and(
    type('unknown').describe('The type of resource that was imported.'),
  ),
}).describe('Provides summary information about an import in an import list.')

export type ImportSummary = typeof ImportSummarySchema.infer

export const ImportSummaryListSchema = type(ImportSummarySchema).array()

export type ImportSummaryList = typeof ImportSummaryListSchema.infer

export const ListImportsResponseSchema = type({
  'botId?': type(IdSchema).and(
    type('unknown').describe('The unique identifier assigned by Amazon Lex to the bot.'),
  ),
  'botVersion?': type(DraftBotVersionSchema).and(
    type('unknown').describe(
      'The version of the bot that was imported. It will always be <code>DRAFT</code>.',
    ),
  ),
  'importSummaries?': type(ImportSummaryListSchema).and(
    type('unknown').describe(
      'Summary information for the imports that meet the filter criteria specified in the request. The length of the list is specified in the <code>maxResults</code> parameter. If there are more imports available, the <code>nextToken</code> field contains a token to get the next page of results.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token that indicates whether there are more results to return in a response to the <code>ListImports</code> operation. If the <code>nextToken</code> field is present, you send the contents as the <code>nextToken</code> parameter of a <code>ListImports</code> operation request to get the next page of results.',
    ),
  ),
  'localeId?': type(LocaleIdSchema).and(
    type('unknown').describe('The locale specified in the request.'),
  ),
})

export type ListImportsResponse = typeof ListImportsResponseSchema.infer

export const ImportSortAttributeSchema = type("'LastUpdatedDateTime'")

export type ImportSortAttribute = typeof ImportSortAttributeSchema.infer

export const ImportFilterNameSchema = type("'ImportResourceType'")

export type ImportFilterName = typeof ImportFilterNameSchema.infer

export const ImportFilterOperatorSchema = type("'CO' | 'EQ'")

export type ImportFilterOperator = typeof ImportFilterOperatorSchema.infer

export const ImportFilterSchema = type({
  name: type(ImportFilterNameSchema).and(
    type('unknown').describe('The name of the field to use for filtering.'),
  ),
  values: type(FilterValuesSchema).and(
    type('unknown').describe(
      'The values to use to filter the response. The values must be <code>Bot</code>, <code>BotLocale</code>, or <code>CustomVocabulary</code>.',
    ),
  ),
  operator: type(ImportFilterOperatorSchema).and(
    type('unknown').describe(
      'The operator to use for the filter. Specify EQ when the <code>ListImports</code> operation should return only resource types that equal the specified value. Specify CO when the <code>ListImports</code> operation should return resource types that contain the specified value.',
    ),
  ),
}).describe(
  'Filters the response from the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_ListImports.html">ListImports</a> operation.',
)

export type ImportFilter = typeof ImportFilterSchema.infer

export const IntentSummarySchema = type({
  'intentId?': type(IdSchema).and(
    type('unknown').describe(
      'The unique identifier assigned to the intent. Use this ID to get detailed information about the intent with the <code>DescribeIntent</code> operation.',
    ),
  ),
  'intentName?': type(NameSchema).and(type('unknown').describe('The name of the intent.')),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('The description of the intent.'),
  ),
  'parentIntentSignature?': type(IntentSignatureSchema).and(
    type('unknown').describe(
      'If this intent is derived from a built-in intent, the name of the parent intent.',
    ),
  ),
  'inputContexts?': type(InputContextsListSchema).and(
    type('unknown').describe(
      'The input contexts that must be active for this intent to be considered for recognition.',
    ),
  ),
  'outputContexts?': type(OutputContextsListSchema).and(
    type('unknown').describe(
      'The output contexts that are activated when this intent is fulfilled.',
    ),
  ),
  'lastUpdatedDateTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The timestamp of the date and time that the intent was last updated.',
    ),
  ),
}).describe(
  'Summary information about an intent returned by the <code>ListIntents</code> operation.',
)

export type IntentSummary = typeof IntentSummarySchema.infer

export const IntentSummaryListSchema = type(IntentSummarySchema).array()

export type IntentSummaryList = typeof IntentSummaryListSchema.infer

export const ListIntentsResponseSchema = type({
  'botId?': type(IdSchema).and(
    type('unknown').describe('The identifier of the bot that contains the intent.'),
  ),
  'botVersion?': type(BotVersionSchema).and(
    type('unknown').describe('The version of the bot that contains the intent.'),
  ),
  'localeId?': type(LocaleIdSchema).and(
    type('unknown').describe('The language and locale of the intents in the list.'),
  ),
  'intentSummaries?': type(IntentSummaryListSchema).and(
    type('unknown').describe(
      'Summary information for the intents that meet the filter criteria specified in the request. The length of the list is specified in the <code>maxResults</code> parameter of the request. If there are more intents available, the <code>nextToken</code> field contains a token to get the next page of results.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token that indicates whether there are more results to return in a response to the <code>ListIntents</code> operation. If the <code>nextToken</code> field is present, you send the contents as the <code>nextToken</code> parameter of a <code>ListIntents</code> operation request to get the next page of results.',
    ),
  ),
})

export type ListIntentsResponse = typeof ListIntentsResponseSchema.infer

export const IntentSortAttributeSchema = type("'IntentName' | 'LastUpdatedDateTime'")

export type IntentSortAttribute = typeof IntentSortAttributeSchema.infer

export const IntentFilterNameSchema = type("'IntentName'")

export type IntentFilterName = typeof IntentFilterNameSchema.infer

export const IntentFilterOperatorSchema = type("'CO' | 'EQ'")

export type IntentFilterOperator = typeof IntentFilterOperatorSchema.infer

export const IntentFilterSchema = type({
  name: type(IntentFilterNameSchema).and(
    type('unknown').describe('The name of the field to use for the filter.'),
  ),
  values: type(FilterValuesSchema).and(
    type('unknown').describe('The value to use for the filter.'),
  ),
  operator: type(IntentFilterOperatorSchema).and(
    type('unknown').describe(
      'The operator to use for the filter. Specify <code>EQ</code> when the <code>ListIntents</code> operation should return only aliases that equal the specified value. Specify <code>CO</code> when the <code>ListIntents</code> operation should return aliases that contain the specified value.',
    ),
  ),
}).describe('Filters the response from the <code>ListIntents</code> operation.')

export type IntentFilter = typeof IntentFilterSchema.infer

export const SampleUtterancesCountSchema = type('number.integer')

export type SampleUtterancesCount = typeof SampleUtterancesCountSchema.infer

export const RecommendedIntentSummarySchema = type({
  'intentId?': type(IdSchema).and(
    type('unknown').describe(
      'The unique identifier of a recommended intent associated with the bot recommendation.',
    ),
  ),
  'intentName?': type(NameSchema).and(
    type('unknown').describe(
      'The name of a recommended intent associated with the bot recommendation.',
    ),
  ),
  'sampleUtterancesCount?': type(SampleUtterancesCountSchema).and(
    type('unknown').describe(
      'The count of sample utterances of a recommended intent that is associated with a bot recommendation.',
    ),
  ),
}).describe('An object that contains a summary of a recommended intent.')

export type RecommendedIntentSummary = typeof RecommendedIntentSummarySchema.infer

export const RecommendedIntentSummaryListSchema = type(RecommendedIntentSummarySchema).array()

export type RecommendedIntentSummaryList = typeof RecommendedIntentSummaryListSchema.infer

export const ListRecommendedIntentsResponseSchema = type({
  'botId?': type(IdSchema).and(
    type('unknown').describe(
      'The unique identifier of the bot associated with the recommended intent.',
    ),
  ),
  'botVersion?': type(DraftBotVersionSchema).and(
    type('unknown').describe('The version of the bot that contains the intent.'),
  ),
  'localeId?': type(LocaleIdSchema).and(
    type('unknown').describe(
      'The identifier of the language and locale of the intents to list. The string must match one of the supported locales. For more information, see <a href="https://docs.aws.amazon.com/lexv2/latest/dg/how-languages.html">Supported languages</a>.',
    ),
  ),
  'botRecommendationId?': type(IdSchema).and(
    type('unknown').describe(
      'The identifier of the bot recommendation that contains the recommended intent.',
    ),
  ),
  'summaryList?': type(RecommendedIntentSummaryListSchema).and(
    type('unknown').describe(
      'Summary information for the intents that meet the filter criteria specified in the request. The length of the list is specified in the maxResults parameter of the request. If there are more intents available, the nextToken field contains a token to get the next page of results.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token that indicates whether there are more results to return in a response to the ListRecommendedIntents operation. If the nextToken field is present, you send the contents as the nextToken parameter of a ListRecommendedIntents operation request to get the next page of results.',
    ),
  ),
})

export type ListRecommendedIntentsResponse = typeof ListRecommendedIntentsResponseSchema.infer

export const SlotTypeCategorySchema = type(
  "'Custom' | 'Extended' | 'ExternalGrammar' | 'Composite'",
)

export type SlotTypeCategory = typeof SlotTypeCategorySchema.infer

export const SlotTypeSummarySchema = type({
  'slotTypeId?': type(IdSchema).and(
    type('unknown').describe('The unique identifier assigned to the slot type.'),
  ),
  'slotTypeName?': type(NameSchema).and(type('unknown').describe('The name of the slot type.')),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('The description of the slot type.'),
  ),
  'parentSlotTypeSignature?': type(SlotTypeSignatureSchema).and(
    type('unknown').describe(
      'If the slot type is derived from a built-on slot type, the name of the parent slot type.',
    ),
  ),
  'lastUpdatedDateTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'A timestamp of the date and time that the slot type was last updated.',
    ),
  ),
  'slotTypeCategory?': type(SlotTypeCategorySchema).and(
    type('unknown').describe(
      '<p>Indicates the type of the slot type.</p> <ul> <li> <p> <code>Custom</code> - A slot type that you created using custom values. For more information, see <a href="https://docs.aws.amazon.com/lexv2/latest/dg/custom-slot-types.html">Creating custom slot types</a>.</p> </li> <li> <p> <code>Extended</code> - A slot type created by extending the AMAZON.AlphaNumeric built-in slot type. For more information, see <a href="https://docs.aws.amazon.com/lexv2/latest/dg/built-in-slot-alphanumerice.html">AMAZON.AlphaNumeric</a>.</p> </li> <li> <p> <code>ExternalGrammar</code> - A slot type using a custom GRXML grammar to define values. For more information, see <a href="https://docs.aws.amazon.com/lexv2/latest/dg/building-grxml.html">Using a custom grammar slot type</a>.</p> </li> </ul>',
    ),
  ),
}).describe('Provides summary information about a slot type.')

export type SlotTypeSummary = typeof SlotTypeSummarySchema.infer

export const SlotTypeSummaryListSchema = type(SlotTypeSummarySchema).array()

export type SlotTypeSummaryList = typeof SlotTypeSummaryListSchema.infer

export const ListSlotTypesResponseSchema = type({
  'botId?': type(IdSchema).and(
    type('unknown').describe('The identifier of the bot that contains the slot types.'),
  ),
  'botVersion?': type(BotVersionSchema).and(
    type('unknown').describe('The version of the bot that contains the slot types.'),
  ),
  'localeId?': type(LocaleIdSchema).and(
    type('unknown').describe('The language and local of the slot types in the list.'),
  ),
  'slotTypeSummaries?': type(SlotTypeSummaryListSchema).and(
    type('unknown').describe(
      'Summary information for the slot types that meet the filter criteria specified in the request. The length of the list is specified in the <code>maxResults</code> parameter of the request. If there are more slot types available, the <code>nextToken</code> field contains a token to get the next page of results.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token that indicates whether there are more results to return in a response to the <code>ListSlotTypes</code> operation. If the <code>nextToken</code> field is present, you send the contents as the <code>nextToken</code> parameter of a <code>ListSlotTypes</code> operation request to get the next page of results.',
    ),
  ),
})

export type ListSlotTypesResponse = typeof ListSlotTypesResponseSchema.infer

export const SlotTypeSortAttributeSchema = type("'SlotTypeName' | 'LastUpdatedDateTime'")

export type SlotTypeSortAttribute = typeof SlotTypeSortAttributeSchema.infer

export const SlotTypeFilterNameSchema = type("'SlotTypeName' | 'ExternalSourceType'")

export type SlotTypeFilterName = typeof SlotTypeFilterNameSchema.infer

export const SlotTypeFilterOperatorSchema = type("'CO' | 'EQ'")

export type SlotTypeFilterOperator = typeof SlotTypeFilterOperatorSchema.infer

export const SlotTypeFilterSchema = type({
  name: type(SlotTypeFilterNameSchema).and(
    type('unknown').describe('The name of the field to use for filtering.'),
  ),
  values: type(FilterValuesSchema).and(
    type('unknown').describe('The value to use to filter the response.'),
  ),
  operator: type(SlotTypeFilterOperatorSchema).and(
    type('unknown').describe(
      'The operator to use for the filter. Specify <code>EQ</code> when the <code>ListSlotTypes</code> operation should return only aliases that equal the specified value. Specify <code>CO</code> when the <code>ListSlotTypes</code> operation should return aliases that contain the specified value.',
    ),
  ),
}).describe('Filters the response from the <code>ListSlotTypes</code> operation.')

export type SlotTypeFilter = typeof SlotTypeFilterSchema.infer

export const SlotSummarySchema = type({
  'slotId?': type(IdSchema).and(type('unknown').describe('The unique identifier of the slot.')),
  'slotName?': type(NameSchema).and(type('unknown').describe('The name given to the slot.')),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('The description of the slot.'),
  ),
  'slotConstraint?': type(SlotConstraintSchema).and(
    type('unknown').describe(
      'Whether the slot is required or optional. An intent is complete when all required slots are filled.',
    ),
  ),
  'slotTypeId?': type(BuiltInOrCustomSlotTypeIdSchema).and(
    type('unknown').describe(
      'The unique identifier for the slot type that defines the values for the slot.',
    ),
  ),
  'valueElicitationPromptSpecification?': type(PromptSpecificationSchema).and(
    type('unknown').describe('Prompts that are sent to the user to elicit a value for the slot.'),
  ),
  'lastUpdatedDateTime?': type(TimestampSchema).and(
    type('unknown').describe('The timestamp of the last date and time that the slot was updated.'),
  ),
}).describe('Summary information about a slot, a value that the bot elicits from the user.')

export type SlotSummary = typeof SlotSummarySchema.infer

export const SlotSummaryListSchema = type(SlotSummarySchema).array()

export type SlotSummaryList = typeof SlotSummaryListSchema.infer

export const ListSlotsResponseSchema = type({
  'botId?': type(IdSchema).and(
    type('unknown').describe('The identifier of the bot that contains the slots.'),
  ),
  'botVersion?': type(BotVersionSchema).and(
    type('unknown').describe('The version of the bot that contains the slots.'),
  ),
  'localeId?': type(LocaleIdSchema).and(
    type('unknown').describe('The language and locale of the slots in the list.'),
  ),
  'intentId?': type(IdSchema).and(
    type('unknown').describe('The identifier of the intent that contains the slots.'),
  ),
  'slotSummaries?': type(SlotSummaryListSchema).and(
    type('unknown').describe(
      'Summary information for the slots that meet the filter criteria specified in the request. The length of the list is specified in the <code>maxResults</code> parameter of the request. If there are more slots available, the <code>nextToken</code> field contains a token to get the next page of results.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token that indicates whether there are more results to return in a response to the <code>ListSlots</code> operation. If the <code>nextToken</code> field is present, you send the contents as the <code>nextToken</code> parameter of a <code>ListSlots</code> operation request to get the next page of results.',
    ),
  ),
})

export type ListSlotsResponse = typeof ListSlotsResponseSchema.infer

export const SlotSortAttributeSchema = type("'SlotName' | 'LastUpdatedDateTime'")

export type SlotSortAttribute = typeof SlotSortAttributeSchema.infer

export const SlotFilterNameSchema = type("'SlotName'")

export type SlotFilterName = typeof SlotFilterNameSchema.infer

export const SlotFilterOperatorSchema = type("'CO' | 'EQ'")

export type SlotFilterOperator = typeof SlotFilterOperatorSchema.infer

export const SlotFilterSchema = type({
  name: type(SlotFilterNameSchema).and(
    type('unknown').describe('The name of the field to use for filtering.'),
  ),
  values: type(FilterValuesSchema).and(
    type('unknown').describe('The value to use to filter the response.'),
  ),
  operator: type(SlotFilterOperatorSchema).and(
    type('unknown').describe(
      'The operator to use for the filter. Specify <code>EQ</code> when the <code>ListSlots</code> operation should return only aliases that equal the specified value. Specify <code>CO</code> when the <code>ListSlots</code> operation should return aliases that contain the specified value.',
    ),
  ),
}).describe('Filters the response from the <code>ListSlots</code> operation.')

export type SlotFilter = typeof SlotFilterSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'tags?': type(TagMapSchema).and(type('unknown').describe('The tags associated with a resource.')),
})

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const NextIndexSchema = type('number.integer >= 0 & number.integer <= 10000000')

export type NextIndex = typeof NextIndexSchema.infer

export const TranscriptSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 6000000 || ctx.mustBe('at most 6000000 characters'))

export type Transcript = typeof TranscriptSchema.infer

export const AssociatedTranscriptSchema = type({
  'transcript?': type(TranscriptSchema).and(
    type('unknown').describe(
      'The content of the transcript that meets the search filter criteria. For the JSON format of the transcript, see <a href="https://docs.aws.amazon.com/lexv2/latest/dg/designing-output-format.html">Output transcript format</a>.',
    ),
  ),
}).describe(
  'The object containing information that associates the recommended intent/slot type with a conversation.',
)

export type AssociatedTranscript = typeof AssociatedTranscriptSchema.infer

export const AssociatedTranscriptListSchema = type(AssociatedTranscriptSchema).array()

export type AssociatedTranscriptList = typeof AssociatedTranscriptListSchema.infer

export const MaxResultsSchema = type('number.integer >= 1 & number.integer <= 1000')

export type MaxResults = typeof MaxResultsSchema.infer

export const SearchAssociatedTranscriptsResponseSchema = type({
  'botId?': type(IdSchema).and(
    type('unknown').describe(
      'The unique identifier of the bot associated with the transcripts that you are searching.',
    ),
  ),
  'botVersion?': type(BotVersionSchema).and(
    type('unknown').describe(
      'The version of the bot containing the transcripts that you are searching.',
    ),
  ),
  'localeId?': type(LocaleIdSchema).and(
    type('unknown').describe(
      'The identifier of the language and locale of the transcripts to search. The string must match one of the supported locales. For more information, see <a href="https://docs.aws.amazon.com/lexv2/latest/dg/how-languages.html">Supported languages</a> ',
    ),
  ),
  'botRecommendationId?': type(IdSchema).and(
    type('unknown').describe(
      ' The unique identifier of the bot recommendation associated with the transcripts to search.',
    ),
  ),
  'nextIndex?': type(NextIndexSchema).and(
    type('unknown').describe(
      'A index that indicates whether there are more results to return in a response to the SearchAssociatedTranscripts operation. If the nextIndex field is present, you send the contents as the nextIndex parameter of a SearchAssociatedTranscriptsRequest operation to get the next page of results.',
    ),
  ),
  'associatedTranscripts?': type(AssociatedTranscriptListSchema).and(
    type('unknown').describe(
      'The object that contains the associated transcript that meet the criteria you specified.',
    ),
  ),
  'totalResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The total number of transcripts returned by the search.'),
  ),
})

export type SearchAssociatedTranscriptsResponse =
  typeof SearchAssociatedTranscriptsResponseSchema.infer

export const AssociatedTranscriptFilterNameSchema = type("'IntentId' | 'SlotTypeId'")

export type AssociatedTranscriptFilterName = typeof AssociatedTranscriptFilterNameSchema.infer

export const AssociatedTranscriptFilterSchema = type({
  name: type(AssociatedTranscriptFilterNameSchema).and(
    type('unknown').describe(
      'The name of the field to use for filtering. The allowed names are IntentId and SlotTypeId.',
    ),
  ),
  values: type(FilterValuesSchema).and(
    type('unknown').describe('The values to use to filter the transcript.'),
  ),
}).describe('Filters to search for the associated transcript.')

export type AssociatedTranscriptFilter = typeof AssociatedTranscriptFilterSchema.infer

export const StartBotRecommendationResponseSchema = type({
  'botId?': type(IdSchema).and(
    type('unknown').describe('The unique identifier of the bot containing the bot recommendation.'),
  ),
  'botVersion?': type(DraftBotVersionSchema).and(
    type('unknown').describe('The version of the bot containing the bot recommendation.'),
  ),
  'localeId?': type(LocaleIdSchema).and(
    type('unknown').describe(
      'The identifier of the language and locale of the bot recommendation to start. The string must match one of the supported locales. For more information, see <a href="https://docs.aws.amazon.com/lexv2/latest/dg/how-languages.html">Supported languages</a> ',
    ),
  ),
  'botRecommendationStatus?': type(BotRecommendationStatusSchema).and(
    type('unknown').describe(
      '<p>The status of the bot recommendation.</p> <p>If the status is Failed, then the reasons for the failure are listed in the failureReasons field. </p>',
    ),
  ),
  'botRecommendationId?': type(IdSchema).and(
    type('unknown').describe('The identifier of the bot recommendation that you have created.'),
  ),
  'creationDateTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'A timestamp of the date and time that the bot recommendation was created.',
    ),
  ),
  'transcriptSourceSetting?': type(TranscriptSourceSettingSchema).and(
    type('unknown').describe(
      'The object representing the Amazon S3 bucket containing the transcript, as well as the associated metadata.',
    ),
  ),
  'encryptionSetting?': type(EncryptionSettingSchema).and(
    type('unknown').describe(
      'The object representing the passwords that were used to encrypt the data related to the bot recommendation results, as well as the KMS key ARN used to encrypt the associated metadata.',
    ),
  ),
})

export type StartBotRecommendationResponse = typeof StartBotRecommendationResponseSchema.infer

export const StartImportResponseSchema = type({
  'importId?': type(IdSchema).and(type('unknown').describe('A unique identifier for the import.')),
  'resourceSpecification?': type(ImportResourceSpecificationSchema).and(
    type('unknown').describe('The parameters used when importing the resource.'),
  ),
  'mergeStrategy?': type(MergeStrategySchema).and(
    type('unknown').describe(
      'The strategy used when there was a name conflict between the imported resource and an existing resource. When the merge strategy is <code>FailOnConflict</code> existing resources are not overwritten and the import fails.',
    ),
  ),
  'importStatus?': type(ImportStatusSchema).and(
    type('unknown').describe(
      'The current status of the import. When the status is <code>Complete</code> the bot, bot alias, or custom vocabulary is ready to use.',
    ),
  ),
  'creationDateTime?': type(TimestampSchema).and(
    type('unknown').describe('The date and time that the import request was created.'),
  ),
})

export type StartImportResponse = typeof StartImportResponseSchema.infer

export const StopBotRecommendationResponseSchema = type({
  'botId?': type(IdSchema).and(
    type('unknown').describe(
      'The unique identifier of the bot containing the bot recommendation that is being stopped.',
    ),
  ),
  'botVersion?': type(DraftBotVersionSchema).and(
    type('unknown').describe(
      'The version of the bot containing the recommendation that is being stopped.',
    ),
  ),
  'localeId?': type(LocaleIdSchema).and(
    type('unknown').describe(
      'The identifier of the language and locale of the bot response to stop. The string must match one of the supported locales. For more information, see <a href="https://docs.aws.amazon.com/lexv2/latest/dg/how-languages.html">Supported languages</a> ',
    ),
  ),
  'botRecommendationStatus?': type(BotRecommendationStatusSchema).and(
    type('unknown').describe(
      'The status of the bot recommendation. If the status is Failed, then the reasons for the failure are listed in the failureReasons field.',
    ),
  ),
  'botRecommendationId?': type(IdSchema).and(
    type('unknown').describe(
      'The unique identifier of the bot recommendation that is being stopped.',
    ),
  ),
})

export type StopBotRecommendationResponse = typeof StopBotRecommendationResponseSchema.infer

export const TagResourceResponseSchema = type({})

export type TagResourceResponse = typeof TagResourceResponseSchema.infer

export const UntagResourceResponseSchema = type({})

export type UntagResourceResponse = typeof UntagResourceResponseSchema.infer

export const TagKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKey = typeof TagKeySchema.infer

export const UpdateBotResponseSchema = type({
  'botId?': type(IdSchema).and(
    type('unknown').describe('The unique identifier of the bot that was updated.'),
  ),
  'botName?': type(NameSchema).and(
    type('unknown').describe('The name of the bot after the update.'),
  ),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('The description of the bot after the update.'),
  ),
  'roleArn?': type(RoleArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the IAM role used by the bot after the update.',
    ),
  ),
  'dataPrivacy?': type(DataPrivacySchema).and(
    type('unknown').describe('The data privacy settings for the bot after the update.'),
  ),
  'idleSessionTTLInSeconds?': type(SessionTTLSchema).and(
    type('unknown').describe('The session timeout, in seconds, for the bot after the update.'),
  ),
  'botStatus?': type(BotStatusSchema).and(
    type('unknown').describe(
      'Shows the current status of the bot. The bot is first in the <code>Creating</code> status. Once the bot is read for use, it changes to the <code>Available</code> status. After the bot is created, you can use the <code>DRAFT</code> version of the bot.',
    ),
  ),
  'creationDateTime?': type(TimestampSchema).and(
    type('unknown').describe('A timestamp of the date and time that the bot was created.'),
  ),
  'lastUpdatedDateTime?': type(TimestampSchema).and(
    type('unknown').describe('A timestamp of the date and time that the bot was last updated.'),
  ),
  'botType?': type(BotTypeSchema).and(
    type('unknown').describe('The type of the bot that was updated.'),
  ),
  'botMembers?': type(BotMembersSchema).and(
    type('unknown').describe('The list of bot members in the network that was updated.'),
  ),
})

export type UpdateBotResponse = typeof UpdateBotResponseSchema.infer

export const UpdateBotAliasResponseSchema = type({
  'botAliasId?': type(BotAliasIdSchema).and(
    type('unknown').describe('The identifier of the updated bot alias.'),
  ),
  'botAliasName?': type(NameSchema).and(
    type('unknown').describe('The updated name of the bot alias.'),
  ),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('The updated description of the bot alias.'),
  ),
  'botVersion?': type(BotVersionSchema).and(
    type('unknown').describe('The updated version of the bot that the alias points to.'),
  ),
  'botAliasLocaleSettings?': type(BotAliasLocaleSettingsMapSchema).and(
    type('unknown').describe(
      'The updated Lambda functions to use in each locale for the bot alias.',
    ),
  ),
  'conversationLogSettings?': type(ConversationLogSettingsSchema).and(
    type('unknown').describe(
      'The updated settings for storing conversation logs in Amazon CloudWatch Logs and Amazon S3 buckets.',
    ),
  ),
  'sentimentAnalysisSettings?': SentimentAnalysisSettingsSchema,
  'botAliasStatus?': type(BotAliasStatusSchema).and(
    type('unknown').describe(
      'The current status of the bot alias. When the status is <code>Available</code> the alias is ready for use.',
    ),
  ),
  'botId?': type(IdSchema).and(
    type('unknown').describe('The identifier of the bot with the updated alias.'),
  ),
  'creationDateTime?': type(TimestampSchema).and(
    type('unknown').describe('A timestamp of the date and time that the bot was created.'),
  ),
  'lastUpdatedDateTime?': type(TimestampSchema).and(
    type('unknown').describe('A timestamp of the date and time that the bot was last updated.'),
  ),
})

export type UpdateBotAliasResponse = typeof UpdateBotAliasResponseSchema.infer

export const UpdateBotLocaleResponseSchema = type({
  'botId?': type(IdSchema).and(
    type('unknown').describe('The identifier of the bot that contains the updated locale.'),
  ),
  'botVersion?': type(DraftBotVersionSchema).and(
    type('unknown').describe('The version of the bot that contains the updated locale.'),
  ),
  'localeId?': type(LocaleIdSchema).and(
    type('unknown').describe('The language and locale of the updated bot locale.'),
  ),
  'localeName?': type(LocaleNameSchema).and(
    type('unknown').describe('The updated locale name for the locale.'),
  ),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('The updated description of the locale.'),
  ),
  'nluIntentConfidenceThreshold?': type(ConfidenceThresholdSchema).and(
    type('unknown').describe(
      'The updated confidence threshold for inserting the <code>AMAZON.FallbackIntent</code> and <code>AMAZON.KendraSearchIntent</code> intents in the list of possible intents for an utterance.',
    ),
  ),
  'voiceSettings?': type(VoiceSettingsSchema).and(
    type('unknown').describe(
      'The updated Amazon Polly voice to use for voice interaction with the user.',
    ),
  ),
  'botLocaleStatus?': type(BotLocaleStatusSchema).and(
    type('unknown').describe(
      'The current status of the locale. When the bot status is <code>Built</code> the locale is ready for use.',
    ),
  ),
  'failureReasons?': type(FailureReasonsSchema).and(
    type('unknown').describe(
      'If the <code>botLocaleStatus</code> is <code>Failed</code>, the <code>failureReasons</code> field lists the errors that occurred while building the bot.',
    ),
  ),
  'creationDateTime?': type(TimestampSchema).and(
    type('unknown').describe('A timestamp of the date and time that the locale was created.'),
  ),
  'lastUpdatedDateTime?': type(TimestampSchema).and(
    type('unknown').describe('A timestamp of the date and time that the locale was last updated.'),
  ),
  'recommendedActions?': type(RecommendedActionsSchema).and(
    type('unknown').describe(
      'Recommended actions to take to resolve an error in the <code>failureReasons</code> field.',
    ),
  ),
})

export type UpdateBotLocaleResponse = typeof UpdateBotLocaleResponseSchema.infer

export const UpdateBotRecommendationResponseSchema = type({
  'botId?': type(IdSchema).and(
    type('unknown').describe(
      'The unique identifier of the bot containing the bot recommendation that has been updated.',
    ),
  ),
  'botVersion?': type(DraftBotVersionSchema).and(
    type('unknown').describe(
      'The version of the bot containing the bot recommendation that has been updated.',
    ),
  ),
  'localeId?': type(LocaleIdSchema).and(
    type('unknown').describe(
      'The identifier of the language and locale of the bot recommendation to update. The string must match one of the supported locales. For more information, see <a href="https://docs.aws.amazon.com/lexv2/latest/dg/how-languages.html">Supported languages</a> ',
    ),
  ),
  'botRecommendationStatus?': type(BotRecommendationStatusSchema).and(
    type('unknown').describe(
      '<p>The status of the bot recommendation.</p> <p>If the status is Failed, then the reasons for the failure are listed in the failureReasons field. </p>',
    ),
  ),
  'botRecommendationId?': type(IdSchema).and(
    type('unknown').describe('The unique identifier of the bot recommendation to be updated.'),
  ),
  'creationDateTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'A timestamp of the date and time that the bot recommendation was created.',
    ),
  ),
  'lastUpdatedDateTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'A timestamp of the date and time that the bot recommendation was last updated.',
    ),
  ),
  'transcriptSourceSetting?': type(TranscriptSourceSettingSchema).and(
    type('unknown').describe(
      'The object representing the Amazon S3 bucket containing the transcript, as well as the associated metadata.',
    ),
  ),
  'encryptionSetting?': type(EncryptionSettingSchema).and(
    type('unknown').describe(
      'The object representing the passwords that were used to encrypt the data related to the bot recommendation results, as well as the KMS key ARN used to encrypt the associated metadata.',
    ),
  ),
})

export type UpdateBotRecommendationResponse = typeof UpdateBotRecommendationResponseSchema.infer

export const UpdateExportResponseSchema = type({
  'exportId?': type(IdSchema).and(
    type('unknown').describe('The unique identifier Amazon Lex assigned to the export.'),
  ),
  'resourceSpecification?': type(ExportResourceSpecificationSchema).and(
    type('unknown').describe(
      'A description of the type of resource that was exported, either a bot or a bot locale.',
    ),
  ),
  'fileFormat?': type(ImportExportFileFormatSchema).and(
    type('unknown').describe(
      'The file format used for the files that define the resource. The <code>TSV</code> format is required to export a custom vocabulary only; otherwise use <code>LexJson</code> format.',
    ),
  ),
  'exportStatus?': type(ExportStatusSchema).and(
    type('unknown').describe(
      'The status of the export. When the status is <code>Completed</code> the export archive is available for download.',
    ),
  ),
  'creationDateTime?': type(TimestampSchema).and(
    type('unknown').describe('The date and time that the export was created.'),
  ),
  'lastUpdatedDateTime?': type(TimestampSchema).and(
    type('unknown').describe('The date and time that the export was last updated.'),
  ),
})

export type UpdateExportResponse = typeof UpdateExportResponseSchema.infer

export const UpdateIntentResponseSchema = type({
  'intentId?': type(IdSchema).and(
    type('unknown').describe('The identifier of the intent that was updated.'),
  ),
  'intentName?': type(NameSchema).and(type('unknown').describe('The updated name of the intent.')),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('The updated description of the intent.'),
  ),
  'parentIntentSignature?': type(IntentSignatureSchema).and(
    type('unknown').describe('The updated built-in intent that is the parent of this intent.'),
  ),
  'sampleUtterances?': type(SampleUtterancesListSchema).and(
    type('unknown').describe('The updated list of sample utterances for the intent.'),
  ),
  'dialogCodeHook?': type(DialogCodeHookSettingsSchema).and(
    type('unknown').describe(
      'The updated Lambda function called during each turn of the conversation with the user.',
    ),
  ),
  'fulfillmentCodeHook?': type(FulfillmentCodeHookSettingsSchema).and(
    type('unknown').describe(
      'The updated Lambda function called when the intent is ready for fulfillment.',
    ),
  ),
  'slotPriorities?': type(SlotPrioritiesListSchema).and(
    type('unknown').describe(
      'The updated list of slots and their priorities that are elicited from the user for the intent.',
    ),
  ),
  'intentConfirmationSetting?': type(IntentConfirmationSettingSchema).and(
    type('unknown').describe(
      'The updated prompts that Amazon Lex sends to the user to confirm the completion of an intent.',
    ),
  ),
  'intentClosingSetting?': type(IntentClosingSettingSchema).and(
    type('unknown').describe(
      'The updated response that Amazon Lex sends the user when the intent is closed.',
    ),
  ),
  'inputContexts?': type(InputContextsListSchema).and(
    type('unknown').describe(
      'The updated list of contexts that must be active for the intent to be considered by Amazon Lex.',
    ),
  ),
  'outputContexts?': type(OutputContextsListSchema).and(
    type('unknown').describe(
      'The updated list of contexts that Amazon Lex activates when the intent is fulfilled.',
    ),
  ),
  'kendraConfiguration?': type(KendraConfigurationSchema).and(
    type('unknown').describe(
      'The updated configuration for connecting to an Amazon Kendra index with the <code>AMAZON.KendraSearchIntent</code> intent.',
    ),
  ),
  'botId?': type(IdSchema).and(
    type('unknown').describe('The identifier of the bot that contains the intent.'),
  ),
  'botVersion?': type(DraftBotVersionSchema).and(
    type('unknown').describe(
      'The version of the bot that contains the intent. Will always be <code>DRAFT</code>.',
    ),
  ),
  'localeId?': type(LocaleIdSchema).and(
    type('unknown').describe('The updated language and locale of the intent.'),
  ),
  'creationDateTime?': type(TimestampSchema).and(
    type('unknown').describe('A timestamp of when the intent was created.'),
  ),
  'lastUpdatedDateTime?': type(TimestampSchema).and(
    type('unknown').describe('A timestamp of the last time that the intent was modified.'),
  ),
  'initialResponseSetting?': type(InitialResponseSettingSchema).and(
    type('unknown').describe('<p/>'),
  ),
})

export type UpdateIntentResponse = typeof UpdateIntentResponseSchema.infer

export const UpdateResourcePolicyResponseSchema = type({
  'resourceArn?': type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the bot or bot alias that the resource policy is attached to.',
    ),
  ),
  'revisionId?': type(RevisionIdSchema).and(
    type('unknown').describe(
      'The current revision of the resource policy. Use the revision ID to make sure that you are updating the most current version of a resource policy when you add a policy statement to a resource, delete a resource, or update a resource.',
    ),
  ),
})

export type UpdateResourcePolicyResponse = typeof UpdateResourcePolicyResponseSchema.infer

export const UpdateSlotResponseSchema = type({
  'slotId?': type(IdSchema).and(
    type('unknown').describe('The unique identifier of the slot that was updated.'),
  ),
  'slotName?': type(NameSchema).and(type('unknown').describe('The updated name of the slot.')),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('The updated description of the bot.'),
  ),
  'slotTypeId?': type(BuiltInOrCustomSlotTypeIdSchema).and(
    type('unknown').describe(
      'The updated identifier of the slot type that provides values for the slot.',
    ),
  ),
  'valueElicitationSetting?': type(SlotValueElicitationSettingSchema).and(
    type('unknown').describe(
      'The updated prompts that Amazon Lex sends to the user to elicit a response that provides a value for the slot.',
    ),
  ),
  'obfuscationSetting?': type(ObfuscationSettingSchema).and(
    type('unknown').describe(
      'The updated setting that determines whether the slot value is obfuscated in the Amazon CloudWatch logs.',
    ),
  ),
  'botId?': type(IdSchema).and(
    type('unknown').describe('The identifier of the bot that contains the slot.'),
  ),
  'botVersion?': type(DraftBotVersionSchema).and(
    type('unknown').describe(
      'The identifier of the slot version that contains the slot. Will always be <code>DRAFT</code>.',
    ),
  ),
  'localeId?': type(LocaleIdSchema).and(
    type('unknown').describe('The locale that contains the slot.'),
  ),
  'intentId?': type(IdSchema).and(type('unknown').describe('The intent that contains the slot.')),
  'creationDateTime?': type(TimestampSchema).and(
    type('unknown').describe('The timestamp of the date and time that the slot was created.'),
  ),
  'lastUpdatedDateTime?': type(TimestampSchema).and(
    type('unknown').describe('The timestamp of the date and time that the slot was last updated.'),
  ),
  'multipleValuesSetting?': type(MultipleValuesSettingSchema).and(
    type('unknown').describe('Indicates whether the slot accepts multiple values in one response.'),
  ),
  'subSlotSetting?': type(SubSlotSettingSchema).and(
    type('unknown').describe(
      'Specifications for the constituent sub slots and the expression for the composite slot.',
    ),
  ),
})

export type UpdateSlotResponse = typeof UpdateSlotResponseSchema.infer

export const UpdateSlotTypeResponseSchema = type({
  'slotTypeId?': type(IdSchema).and(
    type('unknown').describe('The unique identifier of the updated slot type.'),
  ),
  'slotTypeName?': type(NameSchema).and(
    type('unknown').describe('The updated name of the slot type.'),
  ),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('The updated description of the slot type.'),
  ),
  'slotTypeValues?': type(SlotTypeValuesSchema).and(
    type('unknown').describe('The updated values that the slot type provides.'),
  ),
  'valueSelectionSetting?': type(SlotValueSelectionSettingSchema).and(
    type('unknown').describe(
      'The updated strategy that Amazon Lex uses to determine which value to select from the slot type.',
    ),
  ),
  'parentSlotTypeSignature?': type(SlotTypeSignatureSchema).and(
    type('unknown').describe(
      'The updated signature of the built-in slot type that is the parent of this slot type.',
    ),
  ),
  'botId?': type(IdSchema).and(
    type('unknown').describe('The identifier of the bot that contains the slot type.'),
  ),
  'botVersion?': type(DraftBotVersionSchema).and(
    type('unknown').describe(
      'The version of the bot that contains the slot type. This is always <code>DRAFT</code>.',
    ),
  ),
  'localeId?': type(LocaleIdSchema).and(
    type('unknown').describe('The language and locale of the updated slot type.'),
  ),
  'creationDateTime?': type(TimestampSchema).and(
    type('unknown').describe('The timestamp of the date and time that the slot type was created.'),
  ),
  'lastUpdatedDateTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'A timestamp of the date and time that the slot type was last updated.',
    ),
  ),
  'externalSourceSetting?': ExternalSourceSettingSchema,
  'compositeSlotTypeSetting?': type(CompositeSlotTypeSettingSchema).and(
    type('unknown').describe('Specifications for a composite slot type.'),
  ),
})

export type UpdateSlotTypeResponse = typeof UpdateSlotTypeResponseSchema.infer

export const AggregatedUtterancesFiltersSchema = type(
  type(AggregatedUtterancesFilterSchema).array(),
).and(type('unknown[] == 1'))

export type AggregatedUtterancesFilters = typeof AggregatedUtterancesFiltersSchema.infer

export const AggregatedUtterancesSortBySchema = type({
  attribute: type(AggregatedUtterancesSortAttributeSchema).and(
    type('unknown').describe('The utterance attribute to sort by.'),
  ),
  order: type(SortOrderSchema).and(
    type('unknown').describe(
      'Specifies whether to sort the aggregated utterances in ascending or descending order.',
    ),
  ),
}).describe('Specifies attributes for sorting a list of utterances.')

export type AggregatedUtterancesSortBy = typeof AggregatedUtterancesSortBySchema.infer

export const AssociatedTranscriptFiltersSchema = type(
  type(AssociatedTranscriptFilterSchema).array(),
).and(type('unknown[] == 1'))

export type AssociatedTranscriptFilters = typeof AssociatedTranscriptFiltersSchema.infer

export const CreateCustomVocabularyItemsListSchema = type(
  type(NewCustomVocabularyItemSchema).array(),
).and(type('1 <= unknown[] <= 10'))

export type CreateCustomVocabularyItemsList = typeof CreateCustomVocabularyItemsListSchema.infer

export const BatchCreateCustomVocabularyItemRequestSchema = type({
  customVocabularyItemList: type(CreateCustomVocabularyItemsListSchema).and(
    type('unknown').describe(
      'A list of new custom vocabulary items. Each entry must contain a phrase and can optionally contain a displayAs and/or a weight.',
    ),
  ),
})

export type BatchCreateCustomVocabularyItemRequest =
  typeof BatchCreateCustomVocabularyItemRequestSchema.infer

export const DeleteCustomVocabularyItemsListSchema = type(
  type(CustomVocabularyEntryIdSchema).array(),
).and(type('1 <= unknown[] <= 10'))

export type DeleteCustomVocabularyItemsList = typeof DeleteCustomVocabularyItemsListSchema.infer

export const BatchDeleteCustomVocabularyItemRequestSchema = type({
  customVocabularyItemList: type(DeleteCustomVocabularyItemsListSchema).and(
    type('unknown').describe(
      'A list of custom vocabulary items requested to be deleted. Each entry must contain the unique custom vocabulary entry identifier.',
    ),
  ),
})

export type BatchDeleteCustomVocabularyItemRequest =
  typeof BatchDeleteCustomVocabularyItemRequestSchema.infer

export const UpdateCustomVocabularyItemsListSchema = type(
  type(CustomVocabularyItemSchema).array(),
).and(type('1 <= unknown[] <= 10'))

export type UpdateCustomVocabularyItemsList = typeof UpdateCustomVocabularyItemsListSchema.infer

export const BatchUpdateCustomVocabularyItemRequestSchema = type({
  customVocabularyItemList: type(UpdateCustomVocabularyItemsListSchema).and(
    type('unknown').describe(
      'A list of custom vocabulary items with updated fields. Each entry must contain a phrase and can optionally contain a displayAs and/or a weight.',
    ),
  ),
})

export type BatchUpdateCustomVocabularyItemRequest =
  typeof BatchUpdateCustomVocabularyItemRequestSchema.infer

export const BotFiltersSchema = type(type(BotFilterSchema).array()).and(type('1 <= unknown[] <= 2'))

export type BotFilters = typeof BotFiltersSchema.infer

export const BotLocaleFiltersSchema = type(type(BotLocaleFilterSchema).array()).and(
  type('unknown[] == 1'),
)

export type BotLocaleFilters = typeof BotLocaleFiltersSchema.infer

export const BotLocaleSortBySchema = type({
  attribute: type(BotLocaleSortAttributeSchema).and(
    type('unknown').describe('The bot locale attribute to sort by.'),
  ),
  order: type(SortOrderSchema).and(
    type('unknown').describe(
      'Specifies whether to sort the bot locales in ascending or descending order.',
    ),
  ),
}).describe('Specifies attributes for sorting a list of bot locales.')

export type BotLocaleSortBy = typeof BotLocaleSortBySchema.infer

export const BotSortBySchema = type({
  attribute: type(BotSortAttributeSchema).and(
    type('unknown').describe('The attribute to use to sort the list of bots.'),
  ),
  order: type(SortOrderSchema).and(
    type('unknown').describe('The order to sort the list. You can choose ascending or descending.'),
  ),
}).describe('Specifies attributes for sorting a list of bots.')

export type BotSortBy = typeof BotSortBySchema.infer

export const BotVersionSortBySchema = type({
  attribute: type(BotVersionSortAttributeSchema).and(
    type('unknown').describe('The attribute to use to sort the list of versions.'),
  ),
  order: type(SortOrderSchema).and(
    type('unknown').describe(
      'The order to sort the list. You can specify ascending or descending order.',
    ),
  ),
}).describe('Specifies attributes for sorting a list of bot versions.')

export type BotVersionSortBy = typeof BotVersionSortBySchema.infer

export const BuildBotLocaleRequestSchema = type({})

export type BuildBotLocaleRequest = typeof BuildBotLocaleRequestSchema.infer

export const BuiltInIntentSortBySchema = type({
  attribute: type(BuiltInIntentSortAttributeSchema).and(
    type('unknown').describe('The attribute to use to sort the list of built-in intents.'),
  ),
  order: type(SortOrderSchema).and(
    type('unknown').describe(
      'The order to sort the list. You can specify ascending or descending order.',
    ),
  ),
}).describe('Specifies attributes for sorting a list of built-in intents.')

export type BuiltInIntentSortBy = typeof BuiltInIntentSortBySchema.infer

export const BuiltInSlotTypeSortBySchema = type({
  attribute: type(BuiltInSlotTypeSortAttributeSchema).and(
    type('unknown').describe('The attribute to use to sort the list of built-in intents.'),
  ),
  order: type(SortOrderSchema).and(
    type('unknown').describe('The order to sort the list. You can choose ascending or descending.'),
  ),
}).describe('Specifies attributes for sorting a list of built-in slot types.')

export type BuiltInSlotTypeSortBy = typeof BuiltInSlotTypeSortBySchema.infer

export const BuiltInsMaxResultsSchema = type('number.integer >= 20 & number.integer <= 20')

export type BuiltInsMaxResults = typeof BuiltInsMaxResultsSchema.infer

export const ConditionKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type ConditionKey = typeof ConditionKeySchema.infer

export const ConditionMapSchema = type({ '[string]': ConditionKeyValueMapSchema })

export type ConditionMap = typeof ConditionMapSchema.infer

export const ConditionOperatorSchema = type('string').narrow(
  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
)

export type ConditionOperator = typeof ConditionOperatorSchema.infer

export const CreateBotAliasRequestSchema = type({
  botAliasName: type(NameSchema).and(
    type('unknown').describe('The alias to create. The name must be unique for the bot.'),
  ),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe(
      'A description of the alias. Use this description to help identify the alias.',
    ),
  ),
  'botVersion?': type(NumericalBotVersionSchema).and(
    type('unknown').describe(
      'The version of the bot that this alias points to. You can use the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_UpdateBotAlias.html">UpdateBotAlias</a> operation to change the bot version associated with the alias.',
    ),
  ),
  'botAliasLocaleSettings?': type(BotAliasLocaleSettingsMapSchema).and(
    type('unknown').describe(
      'Maps configuration information to a specific locale. You can use this parameter to specify a specific Lambda function to run different functions in different locales.',
    ),
  ),
  'conversationLogSettings?': type(ConversationLogSettingsSchema).and(
    type('unknown').describe(
      'Specifies whether Amazon Lex logs text and audio for a conversation with the bot. When you enable conversation logs, text logs store text input, transcripts of audio input, and associated metadata in Amazon CloudWatch Logs. Audio logs store audio input in Amazon S3.',
    ),
  ),
  'sentimentAnalysisSettings?': SentimentAnalysisSettingsSchema,
  'tags?': type(TagMapSchema).and(
    type('unknown').describe(
      "A list of tags to add to the bot alias. You can only add tags when you create an alias, you can't use the <code>UpdateBotAlias</code> operation to update the tags on a bot alias. To update tags, use the <code>TagResource</code> operation.",
    ),
  ),
})

export type CreateBotAliasRequest = typeof CreateBotAliasRequestSchema.infer

export const CreateBotLocaleRequestSchema = type({
  localeId: type(LocaleIdSchema).and(
    type('unknown').describe(
      'The identifier of the language and locale that the bot will be used in. The string must match one of the supported locales. All of the intents, slot types, and slots used in the bot must have the same locale. For more information, see <a href="https://docs.aws.amazon.com/lexv2/latest/dg/how-languages.html">Supported languages</a>.',
    ),
  ),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe(
      'A description of the bot locale. Use this to help identify the bot locale in lists.',
    ),
  ),
  nluIntentConfidenceThreshold: type(ConfidenceThresholdSchema).and(
    type('unknown').describe(
      '<p>Determines the threshold where Amazon Lex will insert the <code>AMAZON.FallbackIntent</code>, <code>AMAZON.KendraSearchIntent</code>, or both when returning alternative intents. <code>AMAZON.FallbackIntent</code> and <code>AMAZON.KendraSearchIntent</code> are only inserted if they are configured for the bot.</p> <p>For example, suppose a bot is configured with the confidence threshold of 0.80 and the <code>AMAZON.FallbackIntent</code>. Amazon Lex returns three alternative intents with the following confidence scores: IntentA (0.70), IntentB (0.60), IntentC (0.50). The response from the <code>RecognizeText</code> operation would be:</p> <ul> <li> <p>AMAZON.FallbackIntent</p> </li> <li> <p>IntentA</p> </li> <li> <p>IntentB</p> </li> <li> <p>IntentC</p> </li> </ul>',
    ),
  ),
  'voiceSettings?': type(VoiceSettingsSchema).and(
    type('unknown').describe(
      'The Amazon Polly voice ID that Amazon Lex uses for voice interaction with the user.',
    ),
  ),
})

export type CreateBotLocaleRequest = typeof CreateBotLocaleRequestSchema.infer

export const CreateBotRequestSchema = type({
  botName: type(NameSchema).and(
    type('unknown').describe(
      'The name of the bot. The bot name must be unique in the account that creates the bot.',
    ),
  ),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe(
      'A description of the bot. It appears in lists to help you identify a particular bot.',
    ),
  ),
  roleArn: type(RoleArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of an IAM role that has permission to access the bot.',
    ),
  ),
  dataPrivacy: type(DataPrivacySchema).and(
    type('unknown').describe(
      "Provides information on additional privacy protections Amazon Lex should use with the bot's data.",
    ),
  ),
  idleSessionTTLInSeconds: type(SessionTTLSchema).and(
    type('unknown').describe(
      "<p>The time, in seconds, that Amazon Lex should keep information about a user's conversation with the bot. </p> <p>A user interaction remains active for the amount of time specified. If no conversation occurs during this time, the session expires and Amazon Lex deletes any data provided before the timeout.</p> <p>You can specify between 60 (1 minute) and 86,400 (24 hours) seconds.</p>",
    ),
  ),
  'botTags?': type(TagMapSchema).and(
    type('unknown').describe(
      "A list of tags to add to the bot. You can only add tags when you create a bot. You can't use the <code>UpdateBot</code> operation to update tags. To update tags, use the <code>TagResource</code> operation.",
    ),
  ),
  'testBotAliasTags?': type(TagMapSchema).and(
    type('unknown').describe(
      "A list of tags to add to the test alias for a bot. You can only add tags when you create a bot. You can't use the <code>UpdateAlias</code> operation to update tags. To update tags on the test alias, use the <code>TagResource</code> operation.",
    ),
  ),
  'botType?': type(BotTypeSchema).and(type('unknown').describe('The type of a bot to create.')),
  'botMembers?': type(BotMembersSchema).and(
    type('unknown').describe('The list of bot members in a network to be created.'),
  ),
})

export type CreateBotRequest = typeof CreateBotRequestSchema.infer

export const CreateBotVersionRequestSchema = type({
  'description?': type(DescriptionSchema).and(
    type('unknown').describe(
      'A description of the version. Use the description to help identify the version in lists.',
    ),
  ),
  botVersionLocaleSpecification: type(BotVersionLocaleSpecificationSchema).and(
    type('unknown').describe(
      'Specifies the locales that Amazon Lex adds to this version. You can choose the <code>Draft</code> version or any other previously published version for each locale. When you specify a source version, the locale data is copied from the source version to the new version.',
    ),
  ),
})

export type CreateBotVersionRequest = typeof CreateBotVersionRequestSchema.infer

export const ImportExportFilePasswordSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type ImportExportFilePassword = typeof ImportExportFilePasswordSchema.infer

export const CreateExportRequestSchema = type({
  resourceSpecification: type(ExportResourceSpecificationSchema).and(
    type('unknown').describe(
      'Specifies the type of resource to export, either a bot or a bot locale. You can only specify one type of resource to export.',
    ),
  ),
  fileFormat: type(ImportExportFileFormatSchema).and(
    type('unknown').describe('The file format of the bot or bot locale definition files.'),
  ),
  'filePassword?': type(ImportExportFilePasswordSchema).and(
    type('unknown').describe(
      'An password to use to encrypt the exported archive. Using a password is optional, but you should encrypt the archive to protect the data in transit between Amazon Lex and your local computer.',
    ),
  ),
})

export type CreateExportRequest = typeof CreateExportRequestSchema.infer

export const CreateIntentRequestSchema = type({
  intentName: type(NameSchema).and(
    type('unknown').describe(
      'The name of the intent. Intent names must be unique in the locale that contains the intent and cannot match the name of any built-in intent.',
    ),
  ),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe(
      'A description of the intent. Use the description to help identify the intent in lists.',
    ),
  ),
  'parentIntentSignature?': type(IntentSignatureSchema).and(
    type('unknown').describe('A unique identifier for the built-in intent to base this intent on.'),
  ),
  'sampleUtterances?': type(SampleUtterancesListSchema).and(
    type('unknown').describe(
      '<p>An array of strings that a user might say to signal the intent. For example, "I want a pizza", or "I want a {PizzaSize} pizza". </p> <p>In an utterance, slot names are enclosed in curly braces ("{", "}") to indicate where they should be displayed in the utterance shown to the user.. </p>',
    ),
  ),
  'dialogCodeHook?': type(DialogCodeHookSettingsSchema).and(
    type('unknown').describe(
      "<p>Specifies that Amazon Lex invokes the alias Lambda function for each user input. You can invoke this Lambda function to personalize user interaction.</p> <p>For example, suppose that your bot determines that the user's name is John. You Lambda function might retrieve John's information from a backend database and prepopulate some of the values. For example, if you find that John is gluten intolerant, you might set the corresponding intent slot, <code>glutenIntolerant</code> to <code>true</code>. You might find John's phone number and set the corresponding session attribute.</p>",
    ),
  ),
  'fulfillmentCodeHook?': type(FulfillmentCodeHookSettingsSchema).and(
    type('unknown').describe(
      "<p>Specifies that Amazon Lex invokes the alias Lambda function when the intent is ready for fulfillment. You can invoke this function to complete the bot's transaction with the user.</p> <p>For example, in a pizza ordering bot, the Lambda function can look up the closest pizza restaurant to the customer's location and then place an order on the customer's behalf.</p>",
    ),
  ),
  'intentConfirmationSetting?': type(IntentConfirmationSettingSchema).and(
    type('unknown').describe(
      'Provides prompts that Amazon Lex sends to the user to confirm the completion of an intent. If the user answers "no," the settings contain a statement that is sent to the user to end the intent.',
    ),
  ),
  'intentClosingSetting?': type(IntentClosingSettingSchema).and(
    type('unknown').describe(
      'Sets the response that Amazon Lex sends to the user when the intent is closed.',
    ),
  ),
  'inputContexts?': type(InputContextsListSchema).and(
    type('unknown').describe(
      '<p>A list of contexts that must be active for this intent to be considered by Amazon Lex.</p> <p>When an intent has an input context list, Amazon Lex only considers using the intent in an interaction with the user when the specified contexts are included in the active context list for the session. If the contexts are not active, then Amazon Lex will not use the intent.</p> <p>A context can be automatically activated using the <code>outputContexts</code> property or it can be set at runtime.</p> <p> For example, if there are two intents with different input contexts that respond to the same utterances, only the intent with the active context will respond.</p> <p>An intent may have up to 5 input contexts. If an intent has multiple input contexts, all of the contexts must be active to consider the intent.</p>',
    ),
  ),
  'outputContexts?': type(OutputContextsListSchema).and(
    type('unknown').describe(
      '<p>A lists of contexts that the intent activates when it is fulfilled.</p> <p>You can use an output context to indicate the intents that Amazon Lex should consider for the next turn of the conversation with a customer. </p> <p>When you use the <code>outputContextsList</code> property, all of the contexts specified in the list are activated when the intent is fulfilled. You can set up to 10 output contexts. You can also set the number of conversation turns that the context should be active, or the length of time that the context should be active.</p>',
    ),
  ),
  'kendraConfiguration?': type(KendraConfigurationSchema).and(
    type('unknown').describe(
      "Configuration information required to use the <code>AMAZON.KendraSearchIntent</code> intent to connect to an Amazon Kendra index. The <code>AMAZON.KendraSearchIntent</code> intent is called when Amazon Lex can't determine another intent to invoke.",
    ),
  ),
  'initialResponseSetting?': type(InitialResponseSettingSchema).and(
    type('unknown').describe(
      'Configuration settings for the response that is sent to the user at the beginning of a conversation, before eliciting slot values.',
    ),
  ),
})

export type CreateIntentRequest = typeof CreateIntentRequestSchema.infer

export const CreateResourcePolicyRequestSchema = type({
  policy: type(PolicySchema).and(
    type('unknown').describe(
      '<p>A resource policy to add to the resource. The policy is a JSON structure that contains one or more statements that define the policy. The policy must follow the IAM syntax. For more information about the contents of a JSON policy document, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies.html"> IAM JSON policy reference </a>. </p> <p>If the policy isn\'t valid, Amazon Lex returns a validation exception.</p>',
    ),
  ),
})

export type CreateResourcePolicyRequest = typeof CreateResourcePolicyRequestSchema.infer

export const EffectSchema = type("'Allow' | 'Deny'")

export type Effect = typeof EffectSchema.infer

export const PrincipalListSchema = type(PrincipalSchema).array()

export type PrincipalList = typeof PrincipalListSchema.infer

export const OperationListSchema = type(OperationSchema).array()

export type OperationList = typeof OperationListSchema.infer

export const CreateResourcePolicyStatementRequestSchema = type({
  statementId: type(NameSchema).and(
    type('unknown').describe(
      'The name of the statement. The ID is the same as the <code>Sid</code> IAM property. The statement name must be unique within the policy. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_sid.html">IAM JSON policy elements: Sid</a>. ',
    ),
  ),
  effect: type(EffectSchema).and(
    type('unknown').describe(
      'Determines whether the statement allows or denies access to the resource.',
    ),
  ),
  principal: type(PrincipalListSchema).and(
    type('unknown').describe(
      'An IAM principal, such as an IAM users, IAM roles, or AWS services that is allowed or denied access to a resource. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_principal.html">AWS JSON policy elements: Principal</a>.',
    ),
  ),
  action: type(OperationListSchema).and(
    type('unknown').describe(
      'The Amazon Lex action that this policy either allows or denies. The action must apply to the resource type of the specified ARN. For more information, see <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_amazonlexv2.html"> Actions, resources, and condition keys for Amazon Lex V2</a>.',
    ),
  ),
  'condition?': type(ConditionMapSchema).and(
    type('unknown').describe(
      '<p>Specifies a condition when the policy is in effect. If the principal of the policy is a service principal, you must provide two condition blocks, one with a SourceAccount global condition key and one with a SourceArn global condition key.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_condition.html">IAM JSON policy elements: Condition </a>.</p>',
    ),
  ),
})

export type CreateResourcePolicyStatementRequest =
  typeof CreateResourcePolicyStatementRequestSchema.infer

export const CreateSlotRequestSchema = type({
  slotName: type(NameSchema).and(
    type('unknown').describe(
      'The name of the slot. Slot names must be unique within the bot that contains the slot.',
    ),
  ),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe(
      'A description of the slot. Use this to help identify the slot in lists.',
    ),
  ),
  'slotTypeId?': type(BuiltInOrCustomSlotTypeIdSchema).and(
    type('unknown').describe(
      'The unique identifier for the slot type associated with this slot. The slot type determines the values that can be entered into the slot.',
    ),
  ),
  valueElicitationSetting: type(SlotValueElicitationSettingSchema).and(
    type('unknown').describe(
      'Specifies prompts that Amazon Lex sends to the user to elicit a response that provides the value for the slot. ',
    ),
  ),
  'obfuscationSetting?': type(ObfuscationSettingSchema).and(
    type('unknown').describe(
      '<p>Determines how slot values are used in Amazon CloudWatch logs. If the value of the <code>obfuscationSetting</code> parameter is <code>DefaultObfuscation</code>, slot values are obfuscated in the log output. If the value is <code>None</code>, the actual value is present in the log output.</p> <p>The default is to obfuscate values in the CloudWatch logs.</p>',
    ),
  ),
  'multipleValuesSetting?': type(MultipleValuesSettingSchema).and(
    type('unknown').describe(
      '<p>Indicates whether the slot returns multiple values in one response. Multi-value slots are only available in the en-US locale. If you set this value to <code>true</code> in any other locale, Amazon Lex throws a <code>ValidationException</code>. </p> <p>If the <code>multipleValuesSetting</code> is not set, the default value is <code>false</code>.</p>',
    ),
  ),
  'subSlotSetting?': type(SubSlotSettingSchema).and(
    type('unknown').describe(
      'Specifications for the constituent sub slots and the expression for the composite slot.',
    ),
  ),
})

export type CreateSlotRequest = typeof CreateSlotRequestSchema.infer

export const CreateSlotTypeRequestSchema = type({
  slotTypeName: type(NameSchema).and(
    type('unknown').describe(
      'The name for the slot. A slot type name must be unique within the account.',
    ),
  ),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe(
      'A description of the slot type. Use the description to help identify the slot type in lists.',
    ),
  ),
  'slotTypeValues?': type(SlotTypeValuesSchema).and(
    type('unknown').describe(
      'A list of <code>SlotTypeValue</code> objects that defines the values that the slot type can take. Each value can have a list of synonyms, additional values that help train the machine learning model about the values that it resolves for a slot.',
    ),
  ),
  'valueSelectionSetting?': type(SlotValueSelectionSettingSchema).and(
    type('unknown').describe(
      "<p>Determines the strategy that Amazon Lex uses to select a value from the list of possible values. The field can be set to one of the following values:</p> <ul> <li> <p> <code>OriginalValue</code> - Returns the value entered by the user, if the user value is similar to the slot value.</p> </li> <li> <p> <code>TopResolution</code> - If there is a resolution list for the slot, return the first value in the resolution list. If there is no resolution list, return null.</p> </li> </ul> <p>If you don't specify the <code>valueSelectionSetting</code> parameter, the default is <code>OriginalValue</code>.</p>",
    ),
  ),
  'parentSlotTypeSignature?': type(SlotTypeSignatureSchema).and(
    type('unknown').describe(
      '<p>The built-in slot type used as a parent of this slot type. When you define a parent slot type, the new slot type has the configuration of the parent slot type.</p> <p>Only <code>AMAZON.AlphaNumeric</code> is supported.</p>',
    ),
  ),
  'externalSourceSetting?': type(ExternalSourceSettingSchema).and(
    type('unknown').describe('Sets the type of external information used to create the slot type.'),
  ),
  'compositeSlotTypeSetting?': type(CompositeSlotTypeSettingSchema).and(
    type('unknown').describe('Specifications for a composite slot type.'),
  ),
})

export type CreateSlotTypeRequest = typeof CreateSlotTypeRequestSchema.infer

export const CreateUploadUrlRequestSchema = type({})

export type CreateUploadUrlRequest = typeof CreateUploadUrlRequestSchema.infer

export const SkipResourceInUseCheckSchema = type('boolean')

export type SkipResourceInUseCheck = typeof SkipResourceInUseCheckSchema.infer

export const DeleteBotAliasRequestSchema = type({})

export type DeleteBotAliasRequest = typeof DeleteBotAliasRequestSchema.infer

export const DeleteBotLocaleRequestSchema = type({})

export type DeleteBotLocaleRequest = typeof DeleteBotLocaleRequestSchema.infer

export const DeleteBotRequestSchema = type({})

export type DeleteBotRequest = typeof DeleteBotRequestSchema.infer

export const DeleteBotVersionRequestSchema = type({})

export type DeleteBotVersionRequest = typeof DeleteBotVersionRequestSchema.infer

export const DeleteCustomVocabularyRequestSchema = type({})

export type DeleteCustomVocabularyRequest = typeof DeleteCustomVocabularyRequestSchema.infer

export const DeleteExportRequestSchema = type({})

export type DeleteExportRequest = typeof DeleteExportRequestSchema.infer

export const DeleteImportRequestSchema = type({})

export type DeleteImportRequest = typeof DeleteImportRequestSchema.infer

export const DeleteIntentRequestSchema = type({})

export type DeleteIntentRequest = typeof DeleteIntentRequestSchema.infer

export const DeleteResourcePolicyRequestSchema = type({})

export type DeleteResourcePolicyRequest = typeof DeleteResourcePolicyRequestSchema.infer

export const DeleteResourcePolicyStatementRequestSchema = type({})

export type DeleteResourcePolicyStatementRequest =
  typeof DeleteResourcePolicyStatementRequestSchema.infer

export const DeleteSlotRequestSchema = type({})

export type DeleteSlotRequest = typeof DeleteSlotRequestSchema.infer

export const DeleteSlotTypeRequestSchema = type({})

export type DeleteSlotTypeRequest = typeof DeleteSlotTypeRequestSchema.infer

export const SessionIdSchema = type('string')
  .and(/[0-9a-zA-Z._:-]+/)
  .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type SessionId = typeof SessionIdSchema.infer

export const DeleteUtterancesRequestSchema = type({})

export type DeleteUtterancesRequest = typeof DeleteUtterancesRequestSchema.infer

export const DescribeBotAliasRequestSchema = type({})

export type DescribeBotAliasRequest = typeof DescribeBotAliasRequestSchema.infer

export const DescribeBotLocaleRequestSchema = type({})

export type DescribeBotLocaleRequest = typeof DescribeBotLocaleRequestSchema.infer

export const DescribeBotRecommendationRequestSchema = type({})

export type DescribeBotRecommendationRequest = typeof DescribeBotRecommendationRequestSchema.infer

export const DescribeBotRequestSchema = type({})

export type DescribeBotRequest = typeof DescribeBotRequestSchema.infer

export const DescribeBotVersionRequestSchema = type({})

export type DescribeBotVersionRequest = typeof DescribeBotVersionRequestSchema.infer

export const DescribeCustomVocabularyMetadataRequestSchema = type({})

export type DescribeCustomVocabularyMetadataRequest =
  typeof DescribeCustomVocabularyMetadataRequestSchema.infer

export const DescribeExportRequestSchema = type({})

export type DescribeExportRequest = typeof DescribeExportRequestSchema.infer

export const DescribeImportRequestSchema = type({})

export type DescribeImportRequest = typeof DescribeImportRequestSchema.infer

export const DescribeIntentRequestSchema = type({})

export type DescribeIntentRequest = typeof DescribeIntentRequestSchema.infer

export const DescribeResourcePolicyRequestSchema = type({})

export type DescribeResourcePolicyRequest = typeof DescribeResourcePolicyRequestSchema.infer

export const DescribeSlotRequestSchema = type({})

export type DescribeSlotRequest = typeof DescribeSlotRequestSchema.infer

export const DescribeSlotTypeRequestSchema = type({})

export type DescribeSlotTypeRequest = typeof DescribeSlotTypeRequestSchema.infer

export const ExportFiltersSchema = type(type(ExportFilterSchema).array()).and(
  type('unknown[] == 1'),
)

export type ExportFilters = typeof ExportFiltersSchema.infer

export const ExportSortBySchema = type({
  attribute: type(ExportSortAttributeSchema).and(
    type('unknown').describe('The export field to use for sorting.'),
  ),
  order: type(SortOrderSchema).and(type('unknown').describe('The order to sort the list.')),
}).describe('Provides information about sorting a list of exports.')

export type ExportSortBy = typeof ExportSortBySchema.infer

export const ImportFiltersSchema = type(type(ImportFilterSchema).array()).and(
  type('unknown[] == 1'),
)

export type ImportFilters = typeof ImportFiltersSchema.infer

export const ImportSortBySchema = type({
  attribute: type(ImportSortAttributeSchema).and(
    type('unknown').describe('The export field to use for sorting.'),
  ),
  order: type(SortOrderSchema).and(type('unknown').describe('The order to sort the list.')),
}).describe('Provides information for sorting a list of imports.')

export type ImportSortBy = typeof ImportSortBySchema.infer

export const IntentFiltersSchema = type(type(IntentFilterSchema).array()).and(
  type('unknown[] == 1'),
)

export type IntentFilters = typeof IntentFiltersSchema.infer

export const IntentSortBySchema = type({
  attribute: type(IntentSortAttributeSchema).and(
    type('unknown').describe('The attribute to use to sort the list of intents.'),
  ),
  order: type(SortOrderSchema).and(
    type('unknown').describe('The order to sort the list. You can choose ascending or descending.'),
  ),
}).describe('Specifies attributes for sorting a list of intents.')

export type IntentSortBy = typeof IntentSortBySchema.infer

export const ListAggregatedUtterancesRequestSchema = type({
  'botAliasId?': type(BotAliasIdSchema).and(
    type('unknown').describe(
      "The identifier of the bot alias associated with this request. If you specify the bot alias, you can't specify the bot version.",
    ),
  ),
  'botVersion?': type(BotVersionSchema).and(
    type('unknown').describe(
      "The identifier of the bot version associated with this request. If you specify the bot version, you can't specify the bot alias.",
    ),
  ),
  localeId: type(LocaleIdSchema).and(
    type('unknown').describe(
      'The identifier of the language and locale where the utterances were collected. For more information, see <a href="https://docs.aws.amazon.com/lexv2/latest/dg/how-languages.html">Supported languages</a>.',
    ),
  ),
  aggregationDuration: type(UtteranceAggregationDurationSchema).and(
    type('unknown').describe(
      'The time window for aggregating the utterance information. You can specify a time between one hour and two weeks.',
    ),
  ),
  'sortBy?': type(AggregatedUtterancesSortBySchema).and(
    type('unknown').describe(
      'Specifies sorting parameters for the list of utterances. You can sort by the hit count, the missed count, or the number of distinct sessions the utterance appeared in.',
    ),
  ),
  'filters?': type(AggregatedUtterancesFiltersSchema).and(
    type('unknown').describe(
      'Provides the specification of a filter used to limit the utterances in the response to only those that match the filter specification. You can only specify one filter and one string to filter on.',
    ),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      "The maximum number of utterances to return in each page of results. If there are fewer results than the maximum page size, only the actual number of results are returned. If you don't specify the <code>maxResults</code> parameter, 1,000 results are returned.",
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If the response from the <code>ListAggregatedUtterances</code> operation contains more results that specified in the <code>maxResults</code> parameter, a token is returned in the response. Use that token in the <code>nextToken</code> parameter to return the next page of results.',
    ),
  ),
})

export type ListAggregatedUtterancesRequest = typeof ListAggregatedUtterancesRequestSchema.infer

export const ListBotAliasesRequestSchema = type({
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of aliases to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If the response from the <code>ListBotAliases</code> operation contains more results than specified in the <code>maxResults</code> parameter, a token is returned in the response. Use that token in the <code>nextToken</code> parameter to return the next page of results.',
    ),
  ),
})

export type ListBotAliasesRequest = typeof ListBotAliasesRequestSchema.infer

export const ListBotLocalesRequestSchema = type({
  'sortBy?': type(BotLocaleSortBySchema).and(
    type('unknown').describe(
      'Specifies sorting parameters for the list of locales. You can sort by locale name in ascending or descending order.',
    ),
  ),
  'filters?': type(BotLocaleFiltersSchema).and(
    type('unknown').describe(
      'Provides the specification for a filter used to limit the response to only those locales that match the filter specification. You can only specify one filter and one value to filter on.',
    ),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of aliases to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If the response from the <code>ListBotLocales</code> operation contains more results than specified in the <code>maxResults</code> parameter, a token is returned in the response. Use that token as the <code>nextToken</code> parameter to return the next page of results. ',
    ),
  ),
})

export type ListBotLocalesRequest = typeof ListBotLocalesRequestSchema.infer

export const ListBotRecommendationsRequestSchema = type({
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of bot recommendations to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If the response from the ListBotRecommendation operation contains more results than specified in the maxResults parameter, a token is returned in the response. Use that token in the nextToken parameter to return the next page of results.',
    ),
  ),
})

export type ListBotRecommendationsRequest = typeof ListBotRecommendationsRequestSchema.infer

export const ListBotVersionsRequestSchema = type({
  'sortBy?': type(BotVersionSortBySchema).and(
    type('unknown').describe(
      'Specifies sorting parameters for the list of versions. You can specify that the list be sorted by version name in either ascending or descending order.',
    ),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of versions to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If the response to the <code>ListBotVersion</code> operation contains more results than specified in the <code>maxResults</code> parameter, a token is returned in the response. Use that token in the <code>nextToken</code> parameter to return the next page of results.',
    ),
  ),
})

export type ListBotVersionsRequest = typeof ListBotVersionsRequestSchema.infer

export const ListBotsRequestSchema = type({
  'sortBy?': type(BotSortBySchema).and(
    type('unknown').describe(
      'Specifies sorting parameters for the list of bots. You can specify that the list be sorted by bot name in ascending or descending order.',
    ),
  ),
  'filters?': type(BotFiltersSchema).and(
    type('unknown').describe(
      'Provides the specification of a filter used to limit the bots in the response to only those that match the filter specification. You can only specify one filter and one string to filter on.',
    ),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of bots to return in each page of results. If there are fewer results than the maximum page size, only the actual number of results are returned.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      '<p>If the response from the <code>ListBots</code> operation contains more results than specified in the <code>maxResults</code> parameter, a token is returned in the response. </p> <p>Use the returned token in the <code>nextToken</code> parameter of a <code>ListBots</code> request to return the next page of results. For a complete set of results, call the <code>ListBots</code> operation until the <code>nextToken</code> returned in the response is null.</p>',
    ),
  ),
})

export type ListBotsRequest = typeof ListBotsRequestSchema.infer

export const ListBuiltInIntentsRequestSchema = type({
  'sortBy?': type(BuiltInIntentSortBySchema).and(
    type('unknown').describe(
      'Specifies sorting parameters for the list of built-in intents. You can specify that the list be sorted by the built-in intent signature in either ascending or descending order.',
    ),
  ),
  'maxResults?': type(BuiltInsMaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of built-in intents to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If the response from the <code>ListBuiltInIntents</code> operation contains more results than specified in the <code>maxResults</code> parameter, a token is returned in the response. Use that token in the <code>nextToken</code> parameter to return the next page of results.',
    ),
  ),
})

export type ListBuiltInIntentsRequest = typeof ListBuiltInIntentsRequestSchema.infer

export const ListBuiltInSlotTypesRequestSchema = type({
  'sortBy?': type(BuiltInSlotTypeSortBySchema).and(
    type('unknown').describe(
      'Determines the sort order for the response from the <code>ListBuiltInSlotTypes</code> operation. You can choose to sort by the slot type signature in either ascending or descending order.',
    ),
  ),
  'maxResults?': type(BuiltInsMaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of built-in slot types to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If the response from the <code>ListBuiltInSlotTypes</code> operation contains more results than specified in the <code>maxResults</code> parameter, a token is returned in the response. Use that token in the <code>nextToken</code> parameter to return the next page of results.',
    ),
  ),
})

export type ListBuiltInSlotTypesRequest = typeof ListBuiltInSlotTypesRequestSchema.infer

export const ListCustomVocabularyItemsRequestSchema = type({
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of items returned by the list operation.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The nextToken identifier to the list custom vocabulary request.'),
  ),
})

export type ListCustomVocabularyItemsRequest = typeof ListCustomVocabularyItemsRequestSchema.infer

export const ListExportsRequestSchema = type({
  'botId?': type(IdSchema).and(
    type('unknown').describe('The unique identifier that Amazon Lex assigned to the bot.'),
  ),
  'botVersion?': type(BotVersionSchema).and(
    type('unknown').describe('The version of the bot to list exports for. '),
  ),
  'sortBy?': type(ExportSortBySchema).and(
    type('unknown').describe(
      'Determines the field that the list of exports is sorted by. You can sort by the <code>LastUpdatedDateTime</code> field in ascending or descending order.',
    ),
  ),
  'filters?': type(ExportFiltersSchema).and(
    type('unknown').describe(
      'Provides the specification of a filter used to limit the exports in the response to only those that match the filter specification. You can only specify one filter and one string to filter on.',
    ),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of exports to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      '<p>If the response from the <code>ListExports</code> operation contains more results that specified in the <code>maxResults</code> parameter, a token is returned in the response. </p> <p>Use the returned token in the <code>nextToken</code> parameter of a <code>ListExports</code> request to return the next page of results. For a complete set of results, call the <code>ListExports</code> operation until the <code>nextToken</code> returned in the response is null.</p>',
    ),
  ),
  'localeId?': type(LocaleIdSchema).and(
    type('unknown').describe(
      "Specifies the resources that should be exported. If you don't specify a resource type in the <code>filters</code> parameter, both bot locales and custom vocabularies are exported.",
    ),
  ),
})

export type ListExportsRequest = typeof ListExportsRequestSchema.infer

export const ListImportsRequestSchema = type({
  'botId?': type(IdSchema).and(
    type('unknown').describe('The unique identifier that Amazon Lex assigned to the bot.'),
  ),
  'botVersion?': type(DraftBotVersionSchema).and(
    type('unknown').describe('The version of the bot to list imports for.'),
  ),
  'sortBy?': type(ImportSortBySchema).and(
    type('unknown').describe(
      'Determines the field that the list of imports is sorted by. You can sort by the <code>LastUpdatedDateTime</code> field in ascending or descending order.',
    ),
  ),
  'filters?': type(ImportFiltersSchema).and(
    type('unknown').describe(
      'Provides the specification of a filter used to limit the bots in the response to only those that match the filter specification. You can only specify one filter and one string to filter on.',
    ),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of imports to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      '<p>If the response from the <code>ListImports</code> operation contains more results than specified in the <code>maxResults</code> parameter, a token is returned in the response.</p> <p>Use the returned token in the <code>nextToken</code> parameter of a <code>ListImports</code> request to return the next page of results. For a complete set of results, call the <code>ListImports</code> operation until the <code>nextToken</code> returned in the response is null.</p>',
    ),
  ),
  'localeId?': type(LocaleIdSchema).and(
    type('unknown').describe(
      "Specifies the locale that should be present in the list. If you don't specify a resource type in the <code>filters</code> parameter, the list contains both bot locales and custom vocabularies.",
    ),
  ),
})

export type ListImportsRequest = typeof ListImportsRequestSchema.infer

export const ListIntentsRequestSchema = type({
  'sortBy?': type(IntentSortBySchema).and(
    type('unknown').describe(
      'Determines the sort order for the response from the <code>ListIntents</code> operation. You can choose to sort by the intent name or last updated date in either ascending or descending order.',
    ),
  ),
  'filters?': type(IntentFiltersSchema).and(
    type('unknown').describe(
      'Provides the specification of a filter used to limit the intents in the response to only those that match the filter specification. You can only specify one filter and only one string to filter on.',
    ),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of intents to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      '<p>If the response from the <code>ListIntents</code> operation contains more results than specified in the <code>maxResults</code> parameter, a token is returned in the response.</p> <p>Use the returned token in the <code>nextToken</code> parameter of a <code>ListIntents</code> request to return the next page of results. For a complete set of results, call the <code>ListIntents</code> operation until the <code>nextToken</code> returned in the response is null.</p>',
    ),
  ),
})

export type ListIntentsRequest = typeof ListIntentsRequestSchema.infer

export const ListRecommendedIntentsRequestSchema = type({
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If the response from the ListRecommendedIntents operation contains more results than specified in the maxResults parameter, a token is returned in the response. Use that token in the nextToken parameter to return the next page of results.',
    ),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of bot recommendations to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
    ),
  ),
})

export type ListRecommendedIntentsRequest = typeof ListRecommendedIntentsRequestSchema.infer

export const SlotTypeSortBySchema = type({
  attribute: type(SlotTypeSortAttributeSchema).and(
    type('unknown').describe('The attribute to use to sort the list of slot types.'),
  ),
  order: type(SortOrderSchema).and(
    type('unknown').describe('The order to sort the list. You can say ascending or descending.'),
  ),
}).describe('Specifies attributes for sorting a list of slot types.')

export type SlotTypeSortBy = typeof SlotTypeSortBySchema.infer

export const SlotTypeFiltersSchema = type(type(SlotTypeFilterSchema).array()).and(
  type('unknown[] == 1'),
)

export type SlotTypeFilters = typeof SlotTypeFiltersSchema.infer

export const ListSlotTypesRequestSchema = type({
  'sortBy?': type(SlotTypeSortBySchema).and(
    type('unknown').describe(
      'Determines the sort order for the response from the <code>ListSlotTypes</code> operation. You can choose to sort by the slot type name or last updated date in either ascending or descending order.',
    ),
  ),
  'filters?': type(SlotTypeFiltersSchema).and(
    type('unknown').describe(
      'Provides the specification of a filter used to limit the slot types in the response to only those that match the filter specification. You can only specify one filter and only one string to filter on.',
    ),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of slot types to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If the response from the <code>ListSlotTypes</code> operation contains more results than specified in the <code>maxResults</code> parameter, a token is returned in the response. Use that token in the <code>nextToken</code> parameter to return the next page of results.',
    ),
  ),
})

export type ListSlotTypesRequest = typeof ListSlotTypesRequestSchema.infer

export const SlotSortBySchema = type({
  attribute: type(SlotSortAttributeSchema).and(
    type('unknown').describe('The attribute to use to sort the list.'),
  ),
  order: type(SortOrderSchema).and(
    type('unknown').describe('The order to sort the list. You can choose ascending or descending.'),
  ),
}).describe('Specifies attributes for sorting a list of bots.')

export type SlotSortBy = typeof SlotSortBySchema.infer

export const SlotFiltersSchema = type(type(SlotFilterSchema).array()).and(type('unknown[] == 1'))

export type SlotFilters = typeof SlotFiltersSchema.infer

export const ListSlotsRequestSchema = type({
  'sortBy?': type(SlotSortBySchema).and(
    type('unknown').describe(
      'Determines the sort order for the response from the <code>ListSlots</code> operation. You can choose to sort by the slot name or last updated date in either ascending or descending order.',
    ),
  ),
  'filters?': type(SlotFiltersSchema).and(
    type('unknown').describe(
      'Provides the specification of a filter used to limit the slots in the response to only those that match the filter specification. You can only specify one filter and only one string to filter on.',
    ),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of slots to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If the response from the <code>ListSlots</code> operation contains more results than specified in the <code>maxResults</code> parameter, a token is returned in the response. Use that token in the <code>nextToken</code> parameter to return the next page of results.',
    ),
  ),
})

export type ListSlotsRequest = typeof ListSlotsRequestSchema.infer

export const ListTagsForResourceRequestSchema = type({})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const PromptAttemptSchema = type(
  "'Initial' | 'Retry1' | 'Retry2' | 'Retry3' | 'Retry4' | 'Retry5'",
).describe('The attempt name of attempts of a prompt.')

export type PromptAttempt = typeof PromptAttemptSchema.infer

export const SearchOrderSchema = type("'Ascending' | 'Descending'")

export type SearchOrder = typeof SearchOrderSchema.infer

export const SearchAssociatedTranscriptsRequestSchema = type({
  'searchOrder?': type(SearchOrderSchema).and(
    type('unknown').describe(
      'How SearchResults are ordered. Valid values are Ascending or Descending. The default is Descending.',
    ),
  ),
  filters: type(AssociatedTranscriptFiltersSchema).and(
    type('unknown').describe('A list of filter objects.'),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of bot recommendations to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
    ),
  ),
  'nextIndex?': type(NextIndexSchema).and(
    type('unknown').describe(
      'If the response from the SearchAssociatedTranscriptsRequest operation contains more results than specified in the maxResults parameter, an index is returned in the response. Use that index in the nextIndex parameter to return the next page of results.',
    ),
  ),
})

export type SearchAssociatedTranscriptsRequest =
  typeof SearchAssociatedTranscriptsRequestSchema.infer

export const SlotShapeSchema = type("'Scalar' | 'List'")

export type SlotShape = typeof SlotShapeSchema.infer

export const StartBotRecommendationRequestSchema = type({
  transcriptSourceSetting: type(TranscriptSourceSettingSchema).and(
    type('unknown').describe(
      'The object representing the Amazon S3 bucket containing the transcript, as well as the associated metadata.',
    ),
  ),
  'encryptionSetting?': type(EncryptionSettingSchema).and(
    type('unknown').describe(
      'The object representing the passwords that will be used to encrypt the data related to the bot recommendation results, as well as the KMS key ARN used to encrypt the associated metadata.',
    ),
  ),
})

export type StartBotRecommendationRequest = typeof StartBotRecommendationRequestSchema.infer

export const StartImportRequestSchema = type({
  importId: type(IdSchema).and(
    type('unknown').describe(
      'The unique identifier for the import. It is included in the response from the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_CreateUploadUrl.html">CreateUploadUrl</a> operation.',
    ),
  ),
  resourceSpecification: type(ImportResourceSpecificationSchema).and(
    type('unknown').describe('Parameters for creating the bot, bot locale or custom vocabulary.'),
  ),
  mergeStrategy: type(MergeStrategySchema).and(
    type('unknown').describe(
      'The strategy to use when there is a name conflict between the imported resource and an existing resource. When the merge strategy is <code>FailOnConflict</code> existing resources are not overwritten and the import fails.',
    ),
  ),
  'filePassword?': type(ImportExportFilePasswordSchema).and(
    type('unknown').describe(
      'The password used to encrypt the zip archive that contains the resource definition. You should always encrypt the zip archive to protect it during transit between your site and Amazon Lex.',
    ),
  ),
})

export type StartImportRequest = typeof StartImportRequestSchema.infer

export const StopBotRecommendationRequestSchema = type({})

export type StopBotRecommendationRequest = typeof StopBotRecommendationRequestSchema.infer

export const TagKeyListSchema = type(type(TagKeySchema).array()).and(type('0 <= unknown[] <= 200'))

export type TagKeyList = typeof TagKeyListSchema.infer

export const TagResourceRequestSchema = type({
  tags: type(TagMapSchema).and(
    type('unknown').describe(
      'A list of tag keys to add to the resource. If a tag key already exists, the existing value is replaced with the new value.',
    ),
  ),
})

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const UntagResourceRequestSchema = type({})

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const UpdateBotAliasRequestSchema = type({
  botAliasName: type(NameSchema).and(
    type('unknown').describe('The new name to assign to the bot alias.'),
  ),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('The new description to assign to the bot alias.'),
  ),
  'botVersion?': type(BotVersionSchema).and(
    type('unknown').describe('The new bot version to assign to the bot alias.'),
  ),
  'botAliasLocaleSettings?': type(BotAliasLocaleSettingsMapSchema).and(
    type('unknown').describe('The new Lambda functions to use in each locale for the bot alias.'),
  ),
  'conversationLogSettings?': type(ConversationLogSettingsSchema).and(
    type('unknown').describe(
      'The new settings for storing conversation logs in Amazon CloudWatch Logs and Amazon S3 buckets.',
    ),
  ),
  'sentimentAnalysisSettings?': SentimentAnalysisSettingsSchema,
})

export type UpdateBotAliasRequest = typeof UpdateBotAliasRequestSchema.infer

export const UpdateBotLocaleRequestSchema = type({
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('The new description of the locale.'),
  ),
  nluIntentConfidenceThreshold: type(ConfidenceThresholdSchema).and(
    type('unknown').describe(
      'The new confidence threshold where Amazon Lex inserts the <code>AMAZON.FallbackIntent</code> and <code>AMAZON.KendraSearchIntent</code> intents in the list of possible intents for an utterance.',
    ),
  ),
  'voiceSettings?': type(VoiceSettingsSchema).and(
    type('unknown').describe(
      'The new Amazon Polly voice Amazon Lex should use for voice interaction with the user.',
    ),
  ),
})

export type UpdateBotLocaleRequest = typeof UpdateBotLocaleRequestSchema.infer

export const UpdateBotRecommendationRequestSchema = type({
  encryptionSetting: type(EncryptionSettingSchema).and(
    type('unknown').describe(
      'The object representing the passwords that will be used to encrypt the data related to the bot recommendation results, as well as the KMS key ARN used to encrypt the associated metadata.',
    ),
  ),
})

export type UpdateBotRecommendationRequest = typeof UpdateBotRecommendationRequestSchema.infer

export const UpdateBotRequestSchema = type({
  botName: type(NameSchema).and(
    type('unknown').describe(
      'The new name of the bot. The name must be unique in the account that creates the bot.',
    ),
  ),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('A description of the bot.'),
  ),
  roleArn: type(RoleArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of an IAM role that has permissions to access the bot.',
    ),
  ),
  dataPrivacy: type(DataPrivacySchema).and(
    type('unknown').describe(
      "Provides information on additional privacy protections Amazon Lex should use with the bot's data.",
    ),
  ),
  idleSessionTTLInSeconds: type(SessionTTLSchema).and(
    type('unknown').describe(
      "<p>The time, in seconds, that Amazon Lex should keep information about a user's conversation with the bot.</p> <p>A user interaction remains active for the amount of time specified. If no conversation occurs during this time, the session expires and Amazon Lex deletes any data provided before the timeout.</p> <p>You can specify between 60 (1 minute) and 86,400 (24 hours) seconds.</p>",
    ),
  ),
  'botType?': type(BotTypeSchema).and(
    type('unknown').describe('The type of the bot to be updated.'),
  ),
  'botMembers?': type(BotMembersSchema).and(
    type('unknown').describe(
      'The list of bot members in the network associated with the update action.',
    ),
  ),
})

export type UpdateBotRequest = typeof UpdateBotRequestSchema.infer

export const UpdateExportRequestSchema = type({
  'filePassword?': type(ImportExportFilePasswordSchema).and(
    type('unknown').describe('The new password to use to encrypt the export zip archive.'),
  ),
})

export type UpdateExportRequest = typeof UpdateExportRequestSchema.infer

export const UpdateIntentRequestSchema = type({
  intentName: type(NameSchema).and(type('unknown').describe('The new name for the intent.')),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('The new description of the intent.'),
  ),
  'parentIntentSignature?': type(IntentSignatureSchema).and(
    type('unknown').describe(
      'The signature of the new built-in intent to use as the parent of this intent.',
    ),
  ),
  'sampleUtterances?': type(SampleUtterancesListSchema).and(
    type('unknown').describe('New utterances used to invoke the intent.'),
  ),
  'dialogCodeHook?': type(DialogCodeHookSettingsSchema).and(
    type('unknown').describe(
      'The new Lambda function to use between each turn of the conversation with the bot.',
    ),
  ),
  'fulfillmentCodeHook?': type(FulfillmentCodeHookSettingsSchema).and(
    type('unknown').describe(
      'The new Lambda function to call when all of the intents required slots are provided and the intent is ready for fulfillment.',
    ),
  ),
  'slotPriorities?': type(SlotPrioritiesListSchema).and(
    type('unknown').describe(
      'A new list of slots and their priorities that are contained by the intent.',
    ),
  ),
  'intentConfirmationSetting?': type(IntentConfirmationSettingSchema).and(
    type('unknown').describe(
      'New prompts that Amazon Lex sends to the user to confirm the completion of an intent.',
    ),
  ),
  'intentClosingSetting?': type(IntentClosingSettingSchema).and(
    type('unknown').describe(
      'The new response that Amazon Lex sends the user when the intent is closed.',
    ),
  ),
  'inputContexts?': type(InputContextsListSchema).and(
    type('unknown').describe(
      'A new list of contexts that must be active in order for Amazon Lex to consider the intent.',
    ),
  ),
  'outputContexts?': type(OutputContextsListSchema).and(
    type('unknown').describe(
      'A new list of contexts that Amazon Lex activates when the intent is fulfilled.',
    ),
  ),
  'kendraConfiguration?': type(KendraConfigurationSchema).and(
    type('unknown').describe(
      'New configuration settings for connecting to an Amazon Kendra index.',
    ),
  ),
  'initialResponseSetting?': type(InitialResponseSettingSchema).and(
    type('unknown').describe('<p/>'),
  ),
})

export type UpdateIntentRequest = typeof UpdateIntentRequestSchema.infer

export const UpdateResourcePolicyRequestSchema = type({
  policy: type(PolicySchema).and(
    type('unknown').describe(
      '<p>A resource policy to add to the resource. The policy is a JSON structure that contains one or more statements that define the policy. The policy must follow the IAM syntax. For more information about the contents of a JSON policy document, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies.html"> IAM JSON policy reference </a>. </p> <p>If the policy isn\'t valid, Amazon Lex returns a validation exception.</p>',
    ),
  ),
})

export type UpdateResourcePolicyRequest = typeof UpdateResourcePolicyRequestSchema.infer

export const UpdateSlotRequestSchema = type({
  slotName: type(NameSchema).and(type('unknown').describe('The new name for the slot.')),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('The new description for the slot.'),
  ),
  'slotTypeId?': type(BuiltInOrCustomSlotTypeIdSchema).and(
    type('unknown').describe(
      'The unique identifier of the new slot type to associate with this slot. ',
    ),
  ),
  valueElicitationSetting: type(SlotValueElicitationSettingSchema).and(
    type('unknown').describe(
      'A new set of prompts that Amazon Lex sends to the user to elicit a response the provides a value for the slot.',
    ),
  ),
  'obfuscationSetting?': type(ObfuscationSettingSchema).and(
    type('unknown').describe(
      'New settings that determine how slot values are formatted in Amazon CloudWatch logs. ',
    ),
  ),
  'multipleValuesSetting?': type(MultipleValuesSettingSchema).and(
    type('unknown').describe(
      '<p>Determines whether the slot accepts multiple values in one response. Multiple value slots are only available in the en-US locale. If you set this value to <code>true</code> in any other locale, Amazon Lex throws a <code>ValidationException</code>.</p> <p>If the <code>multipleValuesSetting</code> is not set, the default value is <code>false</code>.</p>',
    ),
  ),
  'subSlotSetting?': type(SubSlotSettingSchema).and(
    type('unknown').describe(
      'Specifications for the constituent sub slots and the expression for the composite slot.',
    ),
  ),
})

export type UpdateSlotRequest = typeof UpdateSlotRequestSchema.infer

export const UpdateSlotTypeRequestSchema = type({
  slotTypeName: type(NameSchema).and(type('unknown').describe('The new name of the slot type.')),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('The new description of the slot type.'),
  ),
  'slotTypeValues?': type(SlotTypeValuesSchema).and(
    type('unknown').describe(
      'A new list of values and their optional synonyms that define the values that the slot type can take.',
    ),
  ),
  'valueSelectionSetting?': type(SlotValueSelectionSettingSchema).and(
    type('unknown').describe(
      'The strategy that Amazon Lex should use when deciding on a value from the list of slot type values.',
    ),
  ),
  'parentSlotTypeSignature?': type(SlotTypeSignatureSchema).and(
    type('unknown').describe(
      'The new built-in slot type that should be used as the parent of this slot type.',
    ),
  ),
  'externalSourceSetting?': ExternalSourceSettingSchema,
  'compositeSlotTypeSetting?': type(CompositeSlotTypeSettingSchema).and(
    type('unknown').describe('Specifications for a composite slot type.'),
  ),
})

export type UpdateSlotTypeRequest = typeof UpdateSlotTypeRequestSchema.infer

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

export const putBotsBotIdBotversionsBotVersionBotlocalesLocaleIdCustomvocabularyDEFAULTBatchcreateHandler =
  defineHandler({
    param: {
      '~standard': type({
        botId: type('string')
          .and(/^[0-9a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
        botVersion: type('string')
          .and(/^(DRAFT|[0-9]+)$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 5 || ctx.mustBe('at most 5 characters')),
        localeId: 'string',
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
        customVocabularyItemList: type(type(NewCustomVocabularyItemSchema).array())
          .and(type('1 <= unknown[] <= 10'))
          .describe(
            'A list of new custom vocabulary items. Each entry must contain a phrase and can optionally contain a displayAs and/or a weight.',
          ),
      })['~standard'],
    },
    response: { '~standard': BatchCreateCustomVocabularyItemResponseSchema['~standard'] },
  })

export const postBotsBotIdBotversionsBotVersionBotlocalesLocaleIdCustomvocabularyDEFAULTBatchdeleteHandler =
  defineHandler({
    param: {
      '~standard': type({
        botId: type('string')
          .and(/^[0-9a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
        botVersion: type('string')
          .and(/^(DRAFT|[0-9]+)$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 5 || ctx.mustBe('at most 5 characters')),
        localeId: 'string',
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
        customVocabularyItemList: type(type(CustomVocabularyEntryIdSchema).array())
          .and(type('1 <= unknown[] <= 10'))
          .describe(
            'A list of custom vocabulary items requested to be deleted. Each entry must contain the unique custom vocabulary entry identifier.',
          ),
      })['~standard'],
    },
    response: { '~standard': BatchDeleteCustomVocabularyItemResponseSchema['~standard'] },
  })

export const putBotsBotIdBotversionsBotVersionBotlocalesLocaleIdCustomvocabularyDEFAULTBatchupdateHandler =
  defineHandler({
    param: {
      '~standard': type({
        botId: type('string')
          .and(/^[0-9a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
        botVersion: type('string')
          .and(/^(DRAFT|[0-9]+)$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 5 || ctx.mustBe('at most 5 characters')),
        localeId: 'string',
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
        customVocabularyItemList: type(type(CustomVocabularyItemSchema).array())
          .and(type('1 <= unknown[] <= 10'))
          .describe(
            'A list of custom vocabulary items with updated fields. Each entry must contain a phrase and can optionally contain a displayAs and/or a weight.',
          ),
      })['~standard'],
    },
    response: { '~standard': BatchUpdateCustomVocabularyItemResponseSchema['~standard'] },
  })

export const getBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      botId: type('string')
        .and(/^[0-9a-zA-Z]+$/)
        .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
      botVersion: type('string')
        .and(/^(DRAFT|[0-9]+)$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 5 || ctx.mustBe('at most 5 characters')),
      localeId: 'string',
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
  response: { '~standard': DescribeBotLocaleResponseSchema['~standard'] },
})

export const putBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      botId: type('string')
        .and(/^[0-9a-zA-Z]+$/)
        .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
      botVersion: type('string')
        .and(/^DRAFT$/)
        .narrow((data, ctx) => [...data].length === 5 || ctx.mustBe('exactly 5 characters')),
      localeId: 'string',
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
        .describe('The new description of the locale.'),
      nluIntentConfidenceThreshold: type('number >= 0 & number <= 1').describe(
        'The new confidence threshold where Amazon Lex inserts the <code>AMAZON.FallbackIntent</code> and <code>AMAZON.KendraSearchIntent</code> intents in the list of possible intents for an utterance.',
      ),
      'voiceSettings?': type({
        'voiceId?': type(VoiceIdSchema).and(
          type('unknown').describe('The identifier of the Amazon Polly voice to use.'),
        ),
        'engine?': type(VoiceEngineSchema).and(
          type('unknown').describe(
            '<p>Indicates the type of Amazon Polly voice that Amazon Lex should use for voice interaction with the user. For more information, see the <a href="https://docs.aws.amazon.com/polly/latest/dg/API_SynthesizeSpeech.html#polly-SynthesizeSpeech-request-Engine"> <code>engine</code> parameter of the <code>SynthesizeSpeech</code> operation</a> in the <i>Amazon Polly developer guide</i>.</p> <p>If you do not specify a value, the default is <code>standard</code>.</p>',
          ),
        ),
      }).describe('Defines settings for using an Amazon Polly voice to communicate with a user.'),
    })['~standard'],
  },
  response: { '~standard': UpdateBotLocaleResponseSchema['~standard'] },
})

export const postBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      botId: type('string')
        .and(/^[0-9a-zA-Z]+$/)
        .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
      botVersion: type('string')
        .and(/^DRAFT$/)
        .narrow((data, ctx) => [...data].length === 5 || ctx.mustBe('exactly 5 characters')),
      localeId: 'string',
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
  response: { '~standard': BuildBotLocaleResponseSchema['~standard'] },
})

export const deleteBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      botId: type('string')
        .and(/^[0-9a-zA-Z]+$/)
        .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
      botVersion: type('string')
        .and(/^DRAFT$/)
        .narrow((data, ctx) => [...data].length === 5 || ctx.mustBe('exactly 5 characters')),
      localeId: 'string',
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
  response: { '~standard': DeleteBotLocaleResponseSchema['~standard'] },
})

export const putBotsIndexHandler = defineHandler({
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
      botName: type('string')
        .and(/^([0-9a-zA-Z][_-]?)+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe(
          'The name of the bot. The bot name must be unique in the account that creates the bot.',
        ),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
        .describe(
          'A description of the bot. It appears in lists to help you identify a particular bot.',
        ),
      roleArn: type('string')
        .and(/^arn:aws:iam::[0-9]{12}:role\/.*$/)
        .narrow((data, ctx) => [...data].length >= 32 || ctx.mustBe('at least 32 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(
          'The Amazon Resource Name (ARN) of an IAM role that has permission to access the bot.',
        ),
      dataPrivacy: type({
        'childDirected?': type(ChildDirectedSchema).and(
          type('unknown').describe(
            'For each Amazon Lex bot created with the Amazon Lex Model Building Service, you must specify whether your use of Amazon Lex is related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to the Children\'s Online Privacy Protection Act (COPPA) by specifying <code>true</code> or <code>false</code> in the <code>childDirected</code> field. By specifying <code>true</code> in the <code>childDirected</code> field, you confirm that your use of Amazon Lex <b>is</b> related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA. By specifying <code>false</code> in the <code>childDirected</code> field, you confirm that your use of Amazon Lex <b>is not</b> related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA. You may not specify a default value for the <code>childDirected</code> field that does not accurately reflect whether your use of Amazon Lex is related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA. If your use of Amazon Lex relates to a website, program, or other application that is directed in whole or in part, to children under age 13, you must obtain any required verifiable parental consent under COPPA. For information regarding the use of Amazon Lex in connection with websites, programs, or other applications that are directed or targeted, in whole or in part, to children under age 13, see the <a href="https://aws.amazon.com/lex/faqs#data-security">Amazon Lex FAQ</a>.',
          ),
        ),
      }).describe(
        'By default, data stored by Amazon Lex is encrypted. The <code>DataPrivacy</code> structure provides settings that determine how Amazon Lex handles special cases of securing the data for your bot. ',
      ),
      idleSessionTTLInSeconds: type('number.integer >= 60 & number.integer <= 86400').describe(
        "<p>The time, in seconds, that Amazon Lex should keep information about a user's conversation with the bot. </p> <p>A user interaction remains active for the amount of time specified. If no conversation occurs during this time, the session expires and Amazon Lex deletes any data provided before the timeout.</p> <p>You can specify between 60 (1 minute) and 86,400 (24 hours) seconds.</p>",
      ),
      'botTags?': type({ '[string]': TagValueSchema }).describe(
        "A list of tags to add to the bot. You can only add tags when you create a bot. You can't use the <code>UpdateBot</code> operation to update tags. To update tags, use the <code>TagResource</code> operation.",
      ),
      'testBotAliasTags?': type({ '[string]': TagValueSchema }).describe(
        "A list of tags to add to the test alias for a bot. You can only add tags when you create a bot. You can't use the <code>UpdateAlias</code> operation to update tags. To update tags on the test alias, use the <code>TagResource</code> operation.",
      ),
      'botType?': type("'Bot' | 'BotNetwork'").describe('The type of a bot to create.'),
      'botMembers?': type(type(BotMemberSchema).array())
        .and(type('0 <= unknown[] <= 10'))
        .describe('The list of bot members in a network to be created.'),
    })['~standard'],
  },
  response: { '~standard': CreateBotResponseSchema['~standard'] },
})

export const postBotsIndexHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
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
      'sortBy?': type({
        'attribute?': type(BotSortAttributeSchema).and(
          type('unknown').describe('The attribute to use to sort the list of bots.'),
        ),
        'order?': type(SortOrderSchema).and(
          type('unknown').describe(
            'The order to sort the list. You can choose ascending or descending.',
          ),
        ),
      }).describe('Specifies attributes for sorting a list of bots.'),
      'filters?': type(type(BotFilterSchema).array())
        .and(type('1 <= unknown[] <= 2'))
        .describe(
          'Provides the specification of a filter used to limit the bots in the response to only those that match the filter specification. You can only specify one filter and one string to filter on.',
        ),
      'maxResults?': type('number.integer >= 1 & number.integer <= 1000').describe(
        'The maximum number of bots to return in each page of results. If there are fewer results than the maximum page size, only the actual number of results are returned.',
      ),
      'nextToken?': type('string').describe(
        '<p>If the response from the <code>ListBots</code> operation contains more results than specified in the <code>maxResults</code> parameter, a token is returned in the response. </p> <p>Use the returned token in the <code>nextToken</code> parameter of a <code>ListBots</code> request to return the next page of results. For a complete set of results, call the <code>ListBots</code> operation until the <code>nextToken</code> returned in the response is null.</p>',
      ),
    })['~standard'],
  },
  response: { '~standard': ListBotsResponseSchema['~standard'] },
})

export const putBotsBotIdBotaliasesIndexHandler = defineHandler({
  param: {
    '~standard': type({
      botId: type('string')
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
  json: {
    '~standard': type({
      botAliasName: type('string')
        .and(/^([0-9a-zA-Z][_-]?)+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('The alias to create. The name must be unique for the bot.'),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
        .describe('A description of the alias. Use this description to help identify the alias.'),
      'botVersion?': type('string')
        .and(/^[0-9]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 5 || ctx.mustBe('at most 5 characters'))
        .describe(
          'The version of the bot that this alias points to. You can use the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_UpdateBotAlias.html">UpdateBotAlias</a> operation to change the bot version associated with the alias.',
        ),
      'botAliasLocaleSettings?': type({ '[string]': BotAliasLocaleSettingsSchema }).describe(
        'Maps configuration information to a specific locale. You can use this parameter to specify a specific Lambda function to run different functions in different locales.',
      ),
      'conversationLogSettings?': type({
        'textLogSettings?': type(TextLogSettingsListSchema).and(
          type('unknown').describe(
            'The Amazon CloudWatch Logs settings for logging text and metadata.',
          ),
        ),
        'audioLogSettings?': type(AudioLogSettingsListSchema).and(
          type('unknown').describe('The Amazon S3 settings for logging audio to an S3 bucket.'),
        ),
      }).describe(
        'Configures conversation logging that saves audio, text, and metadata for the conversations with your users.',
      ),
      'sentimentAnalysisSettings?': type({
        'detectSentiment?': type(BooleanSchema).and(
          type('unknown').describe(
            'Sets whether Amazon Lex uses Amazon Comprehend to detect the sentiment of user utterances.',
          ),
        ),
      }).describe(
        'Determines whether Amazon Lex will use Amazon Comprehend to detect the sentiment of user utterances.',
      ),
      'tags?': type({ '[string]': TagValueSchema }).describe(
        "A list of tags to add to the bot alias. You can only add tags when you create an alias, you can't use the <code>UpdateBotAlias</code> operation to update the tags on a bot alias. To update tags, use the <code>TagResource</code> operation.",
      ),
    })['~standard'],
  },
  response: { '~standard': CreateBotAliasResponseSchema['~standard'] },
})

export const postBotsBotIdBotaliasesIndexHandler = defineHandler({
  param: {
    '~standard': type({
      botId: type('string')
        .and(/^[0-9a-zA-Z]+$/)
        .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
    })['~standard'],
  },
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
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
      'maxResults?': type('number.integer >= 1 & number.integer <= 1000').describe(
        'The maximum number of aliases to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
      ),
      'nextToken?': type('string').describe(
        'If the response from the <code>ListBotAliases</code> operation contains more results than specified in the <code>maxResults</code> parameter, a token is returned in the response. Use that token in the <code>nextToken</code> parameter to return the next page of results.',
      ),
    })['~standard'],
  },
  response: { '~standard': ListBotAliasesResponseSchema['~standard'] },
})

export const putBotsBotIdBotversionsBotVersionBotlocalesIndexHandler = defineHandler({
  param: {
    '~standard': type({
      botId: type('string')
        .and(/^[0-9a-zA-Z]+$/)
        .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
      botVersion: type('string')
        .and(/^DRAFT$/)
        .narrow((data, ctx) => [...data].length === 5 || ctx.mustBe('exactly 5 characters')),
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
      localeId: type('string').describe(
        'The identifier of the language and locale that the bot will be used in. The string must match one of the supported locales. All of the intents, slot types, and slots used in the bot must have the same locale. For more information, see <a href="https://docs.aws.amazon.com/lexv2/latest/dg/how-languages.html">Supported languages</a>.',
      ),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
        .describe(
          'A description of the bot locale. Use this to help identify the bot locale in lists.',
        ),
      nluIntentConfidenceThreshold: type('number >= 0 & number <= 1').describe(
        '<p>Determines the threshold where Amazon Lex will insert the <code>AMAZON.FallbackIntent</code>, <code>AMAZON.KendraSearchIntent</code>, or both when returning alternative intents. <code>AMAZON.FallbackIntent</code> and <code>AMAZON.KendraSearchIntent</code> are only inserted if they are configured for the bot.</p> <p>For example, suppose a bot is configured with the confidence threshold of 0.80 and the <code>AMAZON.FallbackIntent</code>. Amazon Lex returns three alternative intents with the following confidence scores: IntentA (0.70), IntentB (0.60), IntentC (0.50). The response from the <code>RecognizeText</code> operation would be:</p> <ul> <li> <p>AMAZON.FallbackIntent</p> </li> <li> <p>IntentA</p> </li> <li> <p>IntentB</p> </li> <li> <p>IntentC</p> </li> </ul>',
      ),
      'voiceSettings?': type({
        'voiceId?': type(VoiceIdSchema).and(
          type('unknown').describe('The identifier of the Amazon Polly voice to use.'),
        ),
        'engine?': type(VoiceEngineSchema).and(
          type('unknown').describe(
            '<p>Indicates the type of Amazon Polly voice that Amazon Lex should use for voice interaction with the user. For more information, see the <a href="https://docs.aws.amazon.com/polly/latest/dg/API_SynthesizeSpeech.html#polly-SynthesizeSpeech-request-Engine"> <code>engine</code> parameter of the <code>SynthesizeSpeech</code> operation</a> in the <i>Amazon Polly developer guide</i>.</p> <p>If you do not specify a value, the default is <code>standard</code>.</p>',
          ),
        ),
      }).describe('Defines settings for using an Amazon Polly voice to communicate with a user.'),
    })['~standard'],
  },
  response: { '~standard': CreateBotLocaleResponseSchema['~standard'] },
})

export const postBotsBotIdBotversionsBotVersionBotlocalesIndexHandler = defineHandler({
  param: {
    '~standard': type({
      botId: type('string')
        .and(/^[0-9a-zA-Z]+$/)
        .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
      botVersion: type('string')
        .and(/^(DRAFT|[0-9]+)$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 5 || ctx.mustBe('at most 5 characters')),
    })['~standard'],
  },
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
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
      'sortBy?': type({
        'attribute?': type(BotLocaleSortAttributeSchema).and(
          type('unknown').describe('The bot locale attribute to sort by.'),
        ),
        'order?': type(SortOrderSchema).and(
          type('unknown').describe(
            'Specifies whether to sort the bot locales in ascending or descending order.',
          ),
        ),
      }).describe('Specifies attributes for sorting a list of bot locales.'),
      'filters?': type(type(BotLocaleFilterSchema).array())
        .and(type('unknown[] == 1'))
        .describe(
          'Provides the specification for a filter used to limit the response to only those locales that match the filter specification. You can only specify one filter and one value to filter on.',
        ),
      'maxResults?': type('number.integer >= 1 & number.integer <= 1000').describe(
        'The maximum number of aliases to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
      ),
      'nextToken?': type('string').describe(
        'If the response from the <code>ListBotLocales</code> operation contains more results than specified in the <code>maxResults</code> parameter, a token is returned in the response. Use that token as the <code>nextToken</code> parameter to return the next page of results. ',
      ),
    })['~standard'],
  },
  response: { '~standard': ListBotLocalesResponseSchema['~standard'] },
})

export const putBotsBotIdBotversionsIndexHandler = defineHandler({
  param: {
    '~standard': type({
      botId: type('string')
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
  json: {
    '~standard': type({
      'description?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
        .describe(
          'A description of the version. Use the description to help identify the version in lists.',
        ),
      botVersionLocaleSpecification: type({ '[string]': BotVersionLocaleDetailsSchema }).describe(
        'Specifies the locales that Amazon Lex adds to this version. You can choose the <code>Draft</code> version or any other previously published version for each locale. When you specify a source version, the locale data is copied from the source version to the new version.',
      ),
    })['~standard'],
  },
  response: { '~standard': CreateBotVersionResponseSchema['~standard'] },
})

export const postBotsBotIdBotversionsIndexHandler = defineHandler({
  param: {
    '~standard': type({
      botId: type('string')
        .and(/^[0-9a-zA-Z]+$/)
        .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
    })['~standard'],
  },
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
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
      'sortBy?': type({
        'attribute?': type(BotVersionSortAttributeSchema).and(
          type('unknown').describe('The attribute to use to sort the list of versions.'),
        ),
        'order?': type(SortOrderSchema).and(
          type('unknown').describe(
            'The order to sort the list. You can specify ascending or descending order.',
          ),
        ),
      }).describe('Specifies attributes for sorting a list of bot versions.'),
      'maxResults?': type('number.integer >= 1 & number.integer <= 1000').describe(
        'The maximum number of versions to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
      ),
      'nextToken?': type('string').describe(
        'If the response to the <code>ListBotVersion</code> operation contains more results than specified in the <code>maxResults</code> parameter, a token is returned in the response. Use that token in the <code>nextToken</code> parameter to return the next page of results.',
      ),
    })['~standard'],
  },
  response: { '~standard': ListBotVersionsResponseSchema['~standard'] },
})

export const putBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIndexHandler = defineHandler(
  {
    param: {
      '~standard': type({
        botId: type('string')
          .and(/^[0-9a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
        botVersion: type('string')
          .and(/^DRAFT$/)
          .narrow((data, ctx) => [...data].length === 5 || ctx.mustBe('exactly 5 characters')),
        localeId: 'string',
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
        intentName: type('string')
          .and(/^([0-9a-zA-Z][_-]?)+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe(
            'The name of the intent. Intent names must be unique in the locale that contains the intent and cannot match the name of any built-in intent.',
          ),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
          .describe(
            'A description of the intent. Use the description to help identify the intent in lists.',
          ),
        'parentIntentSignature?': type('string').describe(
          'A unique identifier for the built-in intent to base this intent on.',
        ),
        'sampleUtterances?': type(SampleUtteranceSchema)
          .array()
          .describe(
            '<p>An array of strings that a user might say to signal the intent. For example, "I want a pizza", or "I want a {PizzaSize} pizza". </p> <p>In an utterance, slot names are enclosed in curly braces ("{", "}") to indicate where they should be displayed in the utterance shown to the user.. </p>',
          ),
        'dialogCodeHook?': type({
          'enabled?': type(BooleanSchema).and(
            type('unknown').describe(
              'Enables the dialog code hook so that it processes user requests.',
            ),
          ),
        }).describe(
          'Settings that determine the Lambda function that Amazon Lex uses for processing user responses.',
        ),
        'fulfillmentCodeHook?': type({
          'enabled?': type(BooleanSchema).and(
            type('unknown').describe(
              'Indicates whether a Lambda function should be invoked to fulfill a specific intent.',
            ),
          ),
          'postFulfillmentStatusSpecification?': type(PostFulfillmentStatusSpecificationSchema).and(
            type('unknown').describe(
              'Provides settings for messages sent to the user for after the Lambda fulfillment function completes. Post-fulfillment messages can be sent for both streaming and non-streaming conversations.',
            ),
          ),
          'fulfillmentUpdatesSpecification?': type(FulfillmentUpdatesSpecificationSchema).and(
            type('unknown').describe(
              'Provides settings for update messages sent to the user for long-running Lambda fulfillment functions. Fulfillment updates can be used only with streaming conversations.',
            ),
          ),
          'active?': type(BoxedBooleanSchema).and(
            type('unknown').describe(
              "Determines whether the fulfillment code hook is used. When <code>active</code> is false, the code hook doesn't run.",
            ),
          ),
        }).describe('Determines if a Lambda function should be invoked for a specific intent.'),
        'intentConfirmationSetting?': type({
          'promptSpecification?': type(PromptSpecificationSchema).and(
            type('unknown').describe(
              '<p>Prompts the user to confirm the intent. This question should have a yes or no answer.</p> <p>Amazon Lex uses this prompt to ensure that the user acknowledges that the intent is ready for fulfillment. For example, with the <code>OrderPizza</code> intent, you might want to confirm that the order is correct before placing it. For other intents, such as intents that simply respond to user questions, you might not need to ask the user for confirmation before providing the information. </p>',
            ),
          ),
          'declinationResponse?': type(ResponseSpecificationSchema).and(
            type('unknown').describe(
              'When the user answers "no" to the question defined in <code>promptSpecification</code>, Amazon Lex responds with this response to acknowledge that the intent was canceled. ',
            ),
          ),
          'active?': type(BoxedBooleanSchema).and(
            type('unknown').describe(
              "Specifies whether the intent's confirmation is sent to the user. When this field is false, confirmation and declination responses aren't sent. If the <code>active</code> field isn't specified, the default is true.",
            ),
          ),
          'confirmationResponse?': ResponseSpecificationSchema,
          'confirmationNextStep?': type(DialogStateSchema).and(
            type('unknown').describe(
              'Specifies the next step that the bot executes when the customer confirms the intent.',
            ),
          ),
          'confirmationConditional?': type(ConditionalSpecificationSchema).and(
            type('unknown').describe(
              'A list of conditional branches to evaluate after the intent is closed.',
            ),
          ),
          'declinationNextStep?': type(DialogStateSchema).and(
            type('unknown').describe(
              'Specifies the next step that the bot executes when the customer declines the intent.',
            ),
          ),
          'declinationConditional?': type(ConditionalSpecificationSchema).and(
            type('unknown').describe(
              'A list of conditional branches to evaluate after the intent is declined.',
            ),
          ),
          'failureResponse?': ResponseSpecificationSchema,
          'failureNextStep?': type(DialogStateSchema).and(
            type('unknown').describe(
              'The next step to take in the conversation if the confirmation step fails.',
            ),
          ),
          'failureConditional?': ConditionalSpecificationSchema,
          'codeHook?': type(DialogCodeHookInvocationSettingSchema).and(
            type('unknown').describe(
              "The <code>DialogCodeHookInvocationSetting</code> object associated with intent's confirmation step. The dialog code hook is triggered based on these invocation settings when the confirmation next step or declination next step or failure next step is <code>InvokeDialogCodeHook</code>. ",
            ),
          ),
          'elicitationCodeHook?': type(ElicitationCodeHookInvocationSettingSchema).and(
            type('unknown').describe(
              'The <code>DialogCodeHookInvocationSetting</code> used when the code hook is invoked during confirmation prompt retries.',
            ),
          ),
        }).describe(
          'Provides a prompt for making sure that the user is ready for the intent to be fulfilled.',
        ),
        'intentClosingSetting?': type({
          'closingResponse?': type(ResponseSpecificationSchema).and(
            type('unknown').describe(
              'The response that Amazon Lex sends to the user when the intent is complete.',
            ),
          ),
          'active?': type(BoxedBooleanSchema).and(
            type('unknown').describe(
              "Specifies whether an intent's closing response is used. When this field is false, the closing response isn't sent to the user. If the <code>active</code> field isn't specified, the default is true.",
            ),
          ),
          'nextStep?': type(DialogStateSchema).and(
            type('unknown').describe(
              "Specifies the next step that the bot executes after playing the intent's closing response.",
            ),
          ),
          'conditional?': type(ConditionalSpecificationSchema).and(
            type('unknown').describe(
              "A list of conditional branches associated with the intent's closing response. These branches are executed when the <code>nextStep</code> attribute is set to <code>EvalutateConditional</code>.",
            ),
          ),
        }).describe(
          'Provides a statement the Amazon Lex conveys to the user when the intent is successfully fulfilled.',
        ),
        'inputContexts?': type(type(InputContextSchema).array())
          .and(type('0 <= unknown[] <= 5'))
          .describe(
            '<p>A list of contexts that must be active for this intent to be considered by Amazon Lex.</p> <p>When an intent has an input context list, Amazon Lex only considers using the intent in an interaction with the user when the specified contexts are included in the active context list for the session. If the contexts are not active, then Amazon Lex will not use the intent.</p> <p>A context can be automatically activated using the <code>outputContexts</code> property or it can be set at runtime.</p> <p> For example, if there are two intents with different input contexts that respond to the same utterances, only the intent with the active context will respond.</p> <p>An intent may have up to 5 input contexts. If an intent has multiple input contexts, all of the contexts must be active to consider the intent.</p>',
          ),
        'outputContexts?': type(type(OutputContextSchema).array())
          .and(type('0 <= unknown[] <= 10'))
          .describe(
            '<p>A lists of contexts that the intent activates when it is fulfilled.</p> <p>You can use an output context to indicate the intents that Amazon Lex should consider for the next turn of the conversation with a customer. </p> <p>When you use the <code>outputContextsList</code> property, all of the contexts specified in the list are activated when the intent is fulfilled. You can set up to 10 output contexts. You can also set the number of conversation turns that the context should be active, or the length of time that the context should be active.</p>',
          ),
        'kendraConfiguration?': type({
          'kendraIndex?': type(KendraIndexArnSchema).and(
            type('unknown').describe(
              'The Amazon Resource Name (ARN) of the Amazon Kendra index that you want the AMAZON.KendraSearchIntent intent to search. The index must be in the same account and Region as the Amazon Lex bot.',
            ),
          ),
          'queryFilterStringEnabled?': type(BooleanSchema).and(
            type('unknown').describe(
              'Determines whether the AMAZON.KendraSearchIntent intent uses a custom query string to query the Amazon Kendra index.',
            ),
          ),
          'queryFilterString?': type(QueryFilterStringSchema).and(
            type('unknown').describe(
              'A query filter that Amazon Lex sends to Amazon Kendra to filter the response from a query. The filter is in the format defined by Amazon Kendra. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/filtering.html">Filtering queries</a>.',
            ),
          ),
        }).describe(
          "Provides configuration information for the AMAZON.KendraSearchIntent intent. When you use this intent, Amazon Lex searches the specified Amazon Kendra index and returns documents from the index that match the user's utterance.",
        ),
        'initialResponseSetting?': type({
          'initialResponse?': ResponseSpecificationSchema,
          'nextStep?': type(DialogStateSchema).and(
            type('unknown').describe('The next step in the conversation.'),
          ),
          'conditional?': ConditionalSpecificationSchema,
          'codeHook?': DialogCodeHookInvocationSettingSchema,
        }).describe(
          'Configuration setting for a response sent to the user before Amazon Lex starts eliciting slots.',
        ),
      })['~standard'],
    },
    response: { '~standard': CreateIntentResponseSchema['~standard'] },
  },
)

export const postBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIndexHandler =
  defineHandler({
    param: {
      '~standard': type({
        botId: type('string')
          .and(/^[0-9a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
        botVersion: type('string')
          .and(/^(DRAFT|[0-9]+)$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 5 || ctx.mustBe('at most 5 characters')),
        localeId: 'string',
      })['~standard'],
    },
    query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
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
        'sortBy?': type({
          'attribute?': type(IntentSortAttributeSchema).and(
            type('unknown').describe('The attribute to use to sort the list of intents.'),
          ),
          'order?': type(SortOrderSchema).and(
            type('unknown').describe(
              'The order to sort the list. You can choose ascending or descending.',
            ),
          ),
        }).describe('Specifies attributes for sorting a list of intents.'),
        'filters?': type(type(IntentFilterSchema).array())
          .and(type('unknown[] == 1'))
          .describe(
            'Provides the specification of a filter used to limit the intents in the response to only those that match the filter specification. You can only specify one filter and only one string to filter on.',
          ),
        'maxResults?': type('number.integer >= 1 & number.integer <= 1000').describe(
          'The maximum number of intents to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
        ),
        'nextToken?': type('string').describe(
          '<p>If the response from the <code>ListIntents</code> operation contains more results than specified in the <code>maxResults</code> parameter, a token is returned in the response.</p> <p>Use the returned token in the <code>nextToken</code> parameter of a <code>ListIntents</code> request to return the next page of results. For a complete set of results, call the <code>ListIntents</code> operation until the <code>nextToken</code> returned in the response is null.</p>',
        ),
      })['~standard'],
    },
    response: { '~standard': ListIntentsResponseSchema['~standard'] },
  })

export const putBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdSlotsIndexHandler =
  defineHandler({
    param: {
      '~standard': type({
        botId: type('string')
          .and(/^[0-9a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
        botVersion: type('string')
          .and(/^DRAFT$/)
          .narrow((data, ctx) => [...data].length === 5 || ctx.mustBe('exactly 5 characters')),
        localeId: 'string',
        intentId: type('string')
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
    json: {
      '~standard': type({
        slotName: type('string')
          .and(/^([0-9a-zA-Z][_-]?)+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe(
            'The name of the slot. Slot names must be unique within the bot that contains the slot.',
          ),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
          .describe('A description of the slot. Use this to help identify the slot in lists.'),
        'slotTypeId?': type('string')
          .and(/^((AMAZON\.)[a-zA-Z_]+?|[0-9a-zA-Z]+)$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters'))
          .describe(
            'The unique identifier for the slot type associated with this slot. The slot type determines the values that can be entered into the slot.',
          ),
        valueElicitationSetting: type({
          'defaultValueSpecification?': type(SlotDefaultValueSpecificationSchema).and(
            type('unknown').describe(
              "A list of default values for a slot. Default values are used when Amazon Lex hasn't determined a value for a slot. You can specify default values from context variables, session attributes, and defined values.",
            ),
          ),
          'slotConstraint?': type(SlotConstraintSchema).and(
            type('unknown').describe('Specifies whether the slot is required or optional.'),
          ),
          'promptSpecification?': type(PromptSpecificationSchema).and(
            type('unknown').describe(
              'The prompt that Amazon Lex uses to elicit the slot value from the user.',
            ),
          ),
          'sampleUtterances?': type(SampleUtterancesListSchema).and(
            type('unknown').describe(
              'If you know a specific pattern that users might respond to an Amazon Lex request for a slot value, you can provide those utterances to improve accuracy. This is optional. In most cases, Amazon Lex is capable of understanding user utterances.',
            ),
          ),
          'waitAndContinueSpecification?': WaitAndContinueSpecificationSchema,
          'slotCaptureSetting?': type(SlotCaptureSettingSchema).and(
            type('unknown').describe(
              'Specifies the settings that Amazon Lex uses when a slot value is successfully entered by a user.',
            ),
          ),
        }).describe(
          'Specifies the elicitation setting details for constituent sub slots of a composite slot.',
        ),
        'obfuscationSetting?': type({
          'obfuscationSettingType?': type(ObfuscationSettingTypeSchema).and(
            type('unknown').describe(
              'Value that determines whether Amazon Lex obscures slot values in conversation logs. The default is to obscure the values.',
            ),
          ),
        }).describe('Determines whether Amazon Lex obscures slot values in conversation logs. '),
        'multipleValuesSetting?': type({
          'allowMultipleValues?': type(BooleanSchema).and(
            type('unknown').describe(
              '<p>Indicates whether a slot can return multiple values. When <code>true</code>, the slot may return more than one value in a response. When <code>false</code>, the slot returns only a single value.</p> <p>Multi-value slots are only available in the en-US locale. If you set this value to <code>true</code> in any other locale, Amazon Lex throws a <code>ValidationException</code>.</p> <p>If the <code>allowMutlipleValues</code> is not set, the default value is <code>false</code>.</p>',
            ),
          ),
        }).describe('Indicates whether a slot can return multiple values.'),
        'subSlotSetting?': type({
          'expression?': type(SubSlotExpressionSchema).and(
            type('unknown').describe(
              'The expression text for defining the constituent sub slots in the composite slot using logical AND and OR operators.',
            ),
          ),
          'slotSpecifications?': type(SubSlotSpecificationMapSchema).and(
            type('unknown').describe(
              'Specifications for the constituent sub slots of a composite slot.',
            ),
          ),
        }).describe(
          'Specifications for the constituent sub slots and the expression for the composite slot.',
        ),
      })['~standard'],
    },
    response: { '~standard': CreateSlotResponseSchema['~standard'] },
  })

export const postBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdSlotsIndexHandler =
  defineHandler({
    param: {
      '~standard': type({
        botId: type('string')
          .and(/^[0-9a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
        botVersion: type('string')
          .and(/^(DRAFT|[0-9]+)$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 5 || ctx.mustBe('at most 5 characters')),
        localeId: 'string',
        intentId: type('string')
          .and(/^[0-9a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
      })['~standard'],
    },
    query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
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
        'sortBy?': type({
          'attribute?': type(SlotSortAttributeSchema).and(
            type('unknown').describe('The attribute to use to sort the list.'),
          ),
          'order?': type(SortOrderSchema).and(
            type('unknown').describe(
              'The order to sort the list. You can choose ascending or descending.',
            ),
          ),
        }).describe('Specifies attributes for sorting a list of bots.'),
        'filters?': type(type(SlotFilterSchema).array())
          .and(type('unknown[] == 1'))
          .describe(
            'Provides the specification of a filter used to limit the slots in the response to only those that match the filter specification. You can only specify one filter and only one string to filter on.',
          ),
        'maxResults?': type('number.integer >= 1 & number.integer <= 1000').describe(
          'The maximum number of slots to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
        ),
        'nextToken?': type('string').describe(
          'If the response from the <code>ListSlots</code> operation contains more results than specified in the <code>maxResults</code> parameter, a token is returned in the response. Use that token in the <code>nextToken</code> parameter to return the next page of results.',
        ),
      })['~standard'],
    },
    response: { '~standard': ListSlotsResponseSchema['~standard'] },
  })

export const putBotsBotIdBotversionsBotVersionBotlocalesLocaleIdSlottypesIndexHandler =
  defineHandler({
    param: {
      '~standard': type({
        botId: type('string')
          .and(/^[0-9a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
        botVersion: type('string')
          .and(/^DRAFT$/)
          .narrow((data, ctx) => [...data].length === 5 || ctx.mustBe('exactly 5 characters')),
        localeId: 'string',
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
        slotTypeName: type('string')
          .and(/^([0-9a-zA-Z][_-]?)+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('The name for the slot. A slot type name must be unique within the account.'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
          .describe(
            'A description of the slot type. Use the description to help identify the slot type in lists.',
          ),
        'slotTypeValues?': type(type(SlotTypeValueSchema).array())
          .and(type('1 <= unknown[] <= 10000'))
          .describe(
            'A list of <code>SlotTypeValue</code> objects that defines the values that the slot type can take. Each value can have a list of synonyms, additional values that help train the machine learning model about the values that it resolves for a slot.',
          ),
        'valueSelectionSetting?': type({
          'resolutionStrategy?': type(SlotValueResolutionStrategySchema).and(
            type('unknown').describe(
              "<p>Determines the slot resolution strategy that Amazon Lex uses to return slot type values. The field can be set to one of the following values:</p> <ul> <li> <p>OriginalValue - Returns the value entered by the user, if the user value is similar to the slot value.</p> </li> <li> <p>TopResolution - If there is a resolution list for the slot, return the first value in the resolution list as the slot type value. If there is no resolution list, null is returned.</p> </li> </ul> <p>If you don't specify the valueSelectionStrategy, the default is OriginalValue. </p>",
            ),
          ),
          'regexFilter?': type(SlotValueRegexFilterSchema).and(
            type('unknown').describe('A regular expression used to validate the value of a slot.'),
          ),
          'advancedRecognitionSetting?': type(AdvancedRecognitionSettingSchema).and(
            type('unknown').describe(
              'Provides settings that enable advanced recognition settings for slot values.',
            ),
          ),
        }).describe('Contains settings used by Amazon Lex to select a slot value.'),
        'parentSlotTypeSignature?': type('string').describe(
          '<p>The built-in slot type used as a parent of this slot type. When you define a parent slot type, the new slot type has the configuration of the parent slot type.</p> <p>Only <code>AMAZON.AlphaNumeric</code> is supported.</p>',
        ),
        'externalSourceSetting?': type({
          'grammarSlotTypeSetting?': type(GrammarSlotTypeSettingSchema).and(
            type('unknown').describe(
              'Settings required for a slot type based on a grammar that you provide.',
            ),
          ),
        }).describe(
          "Provides information about the external source of the slot type's definition.",
        ),
        'compositeSlotTypeSetting?': type({
          'subSlots?': type(SubSlotTypeListSchema).and(
            type('unknown').describe('Subslots in the composite slot.'),
          ),
        }).describe(
          'A composite slot is a combination of two or more slots that capture multiple pieces of information in a single user input.',
        ),
      })['~standard'],
    },
    response: { '~standard': CreateSlotTypeResponseSchema['~standard'] },
  })

export const postBotsBotIdBotversionsBotVersionBotlocalesLocaleIdSlottypesIndexHandler =
  defineHandler({
    param: {
      '~standard': type({
        botId: type('string')
          .and(/^[0-9a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
        botVersion: type('string')
          .and(/^(DRAFT|[0-9]+)$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 5 || ctx.mustBe('at most 5 characters')),
        localeId: 'string',
      })['~standard'],
    },
    query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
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
        'sortBy?': type({
          'attribute?': type(SlotTypeSortAttributeSchema).and(
            type('unknown').describe('The attribute to use to sort the list of slot types.'),
          ),
          'order?': type(SortOrderSchema).and(
            type('unknown').describe(
              'The order to sort the list. You can say ascending or descending.',
            ),
          ),
        }).describe('Specifies attributes for sorting a list of slot types.'),
        'filters?': type(type(SlotTypeFilterSchema).array())
          .and(type('unknown[] == 1'))
          .describe(
            'Provides the specification of a filter used to limit the slot types in the response to only those that match the filter specification. You can only specify one filter and only one string to filter on.',
          ),
        'maxResults?': type('number.integer >= 1 & number.integer <= 1000').describe(
          'The maximum number of slot types to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
        ),
        'nextToken?': type('string').describe(
          'If the response from the <code>ListSlotTypes</code> operation contains more results than specified in the <code>maxResults</code> parameter, a token is returned in the response. Use that token in the <code>nextToken</code> parameter to return the next page of results.',
        ),
      })['~standard'],
    },
    response: { '~standard': ListSlotTypesResponseSchema['~standard'] },
  })

export const getBotsBotIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      botId: type('string')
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
  response: { '~standard': DescribeBotResponseSchema['~standard'] },
})

export const putBotsBotIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      botId: type('string')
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
  json: {
    '~standard': type({
      botName: type('string')
        .and(/^([0-9a-zA-Z][_-]?)+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe(
          'The new name of the bot. The name must be unique in the account that creates the bot.',
        ),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
        .describe('A description of the bot.'),
      roleArn: type('string')
        .and(/^arn:aws:iam::[0-9]{12}:role\/.*$/)
        .narrow((data, ctx) => [...data].length >= 32 || ctx.mustBe('at least 32 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(
          'The Amazon Resource Name (ARN) of an IAM role that has permissions to access the bot.',
        ),
      dataPrivacy: type({
        'childDirected?': type(ChildDirectedSchema).and(
          type('unknown').describe(
            'For each Amazon Lex bot created with the Amazon Lex Model Building Service, you must specify whether your use of Amazon Lex is related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to the Children\'s Online Privacy Protection Act (COPPA) by specifying <code>true</code> or <code>false</code> in the <code>childDirected</code> field. By specifying <code>true</code> in the <code>childDirected</code> field, you confirm that your use of Amazon Lex <b>is</b> related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA. By specifying <code>false</code> in the <code>childDirected</code> field, you confirm that your use of Amazon Lex <b>is not</b> related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA. You may not specify a default value for the <code>childDirected</code> field that does not accurately reflect whether your use of Amazon Lex is related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA. If your use of Amazon Lex relates to a website, program, or other application that is directed in whole or in part, to children under age 13, you must obtain any required verifiable parental consent under COPPA. For information regarding the use of Amazon Lex in connection with websites, programs, or other applications that are directed or targeted, in whole or in part, to children under age 13, see the <a href="https://aws.amazon.com/lex/faqs#data-security">Amazon Lex FAQ</a>.',
          ),
        ),
      }).describe(
        'By default, data stored by Amazon Lex is encrypted. The <code>DataPrivacy</code> structure provides settings that determine how Amazon Lex handles special cases of securing the data for your bot. ',
      ),
      idleSessionTTLInSeconds: type('number.integer >= 60 & number.integer <= 86400').describe(
        "<p>The time, in seconds, that Amazon Lex should keep information about a user's conversation with the bot.</p> <p>A user interaction remains active for the amount of time specified. If no conversation occurs during this time, the session expires and Amazon Lex deletes any data provided before the timeout.</p> <p>You can specify between 60 (1 minute) and 86,400 (24 hours) seconds.</p>",
      ),
      'botType?': type("'Bot' | 'BotNetwork'").describe('The type of the bot to be updated.'),
      'botMembers?': type(type(BotMemberSchema).array())
        .and(type('0 <= unknown[] <= 10'))
        .describe('The list of bot members in the network associated with the update action.'),
    })['~standard'],
  },
  response: { '~standard': UpdateBotResponseSchema['~standard'] },
})

export const deleteBotsBotIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      botId: type('string')
        .and(/^[0-9a-zA-Z]+$/)
        .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'skipResourceInUseCheck?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
  response: { '~standard': DeleteBotResponseSchema['~standard'] },
})

export const getBotsBotIdBotaliasesBotAliasIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      botAliasId: type('string')
        .and(/^(\bTSTALIASID\b|[0-9a-zA-Z]+)$/)
        .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
      botId: type('string')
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
  response: { '~standard': DescribeBotAliasResponseSchema['~standard'] },
})

export const putBotsBotIdBotaliasesBotAliasIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      botAliasId: type('string')
        .and(/^(\bTSTALIASID\b|[0-9a-zA-Z]+)$/)
        .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
      botId: type('string')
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
  json: {
    '~standard': type({
      botAliasName: type('string')
        .and(/^([0-9a-zA-Z][_-]?)+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('The new name to assign to the bot alias.'),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
        .describe('The new description to assign to the bot alias.'),
      'botVersion?': type('string')
        .and(/^(DRAFT|[0-9]+)$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 5 || ctx.mustBe('at most 5 characters'))
        .describe('The new bot version to assign to the bot alias.'),
      'botAliasLocaleSettings?': type({ '[string]': BotAliasLocaleSettingsSchema }).describe(
        'The new Lambda functions to use in each locale for the bot alias.',
      ),
      'conversationLogSettings?': type({
        'textLogSettings?': type(TextLogSettingsListSchema).and(
          type('unknown').describe(
            'The Amazon CloudWatch Logs settings for logging text and metadata.',
          ),
        ),
        'audioLogSettings?': type(AudioLogSettingsListSchema).and(
          type('unknown').describe('The Amazon S3 settings for logging audio to an S3 bucket.'),
        ),
      }).describe(
        'Configures conversation logging that saves audio, text, and metadata for the conversations with your users.',
      ),
      'sentimentAnalysisSettings?': type({
        'detectSentiment?': type(BooleanSchema).and(
          type('unknown').describe(
            'Sets whether Amazon Lex uses Amazon Comprehend to detect the sentiment of user utterances.',
          ),
        ),
      }).describe(
        'Determines whether Amazon Lex will use Amazon Comprehend to detect the sentiment of user utterances.',
      ),
    })['~standard'],
  },
  response: { '~standard': UpdateBotAliasResponseSchema['~standard'] },
})

export const deleteBotsBotIdBotaliasesBotAliasIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      botAliasId: type('string')
        .and(/^(\bTSTALIASID\b|[0-9a-zA-Z]+)$/)
        .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
      botId: type('string')
        .and(/^[0-9a-zA-Z]+$/)
        .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'skipResourceInUseCheck?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
  response: { '~standard': DeleteBotAliasResponseSchema['~standard'] },
})

export const getBotsBotIdBotversionsBotVersionIndexHandler = defineHandler({
  param: {
    '~standard': type({
      botId: type('string')
        .and(/^[0-9a-zA-Z]+$/)
        .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
      botVersion: type('string')
        .and(/^[0-9]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 5 || ctx.mustBe('at most 5 characters')),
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
  response: { '~standard': DescribeBotVersionResponseSchema['~standard'] },
})

export const deleteBotsBotIdBotversionsBotVersionIndexHandler = defineHandler({
  param: {
    '~standard': type({
      botId: type('string')
        .and(/^[0-9a-zA-Z]+$/)
        .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
      botVersion: type('string')
        .and(/^[0-9]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 5 || ctx.mustBe('at most 5 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'skipResourceInUseCheck?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
  response: { '~standard': DeleteBotVersionResponseSchema['~standard'] },
})

export const deleteBotsBotIdBotversionsBotVersionBotlocalesLocaleIdCustomvocabularyHandler =
  defineHandler({
    param: {
      '~standard': type({
        botId: type('string')
          .and(/^[0-9a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
        botVersion: type('string')
          .and(/^DRAFT$/)
          .narrow((data, ctx) => [...data].length === 5 || ctx.mustBe('exactly 5 characters')),
        localeId: 'string',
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
    response: { '~standard': DeleteCustomVocabularyResponseSchema['~standard'] },
  })

export const getBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdIndexHandler =
  defineHandler({
    param: {
      '~standard': type({
        intentId: type('string')
          .and(/^[0-9a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
        botId: type('string')
          .and(/^[0-9a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
        botVersion: type('string')
          .and(/^(DRAFT|[0-9]+)$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 5 || ctx.mustBe('at most 5 characters')),
        localeId: 'string',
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
    response: { '~standard': DescribeIntentResponseSchema['~standard'] },
  })

export const putBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdIndexHandler =
  defineHandler({
    param: {
      '~standard': type({
        intentId: type('string')
          .and(/^[0-9a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
        botId: type('string')
          .and(/^[0-9a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
        botVersion: type('string')
          .and(/^DRAFT$/)
          .narrow((data, ctx) => [...data].length === 5 || ctx.mustBe('exactly 5 characters')),
        localeId: 'string',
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
        intentName: type('string')
          .and(/^([0-9a-zA-Z][_-]?)+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('The new name for the intent.'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
          .describe('The new description of the intent.'),
        'parentIntentSignature?': type('string').describe(
          'The signature of the new built-in intent to use as the parent of this intent.',
        ),
        'sampleUtterances?': type(SampleUtteranceSchema)
          .array()
          .describe('New utterances used to invoke the intent.'),
        'dialogCodeHook?': type({
          'enabled?': type(BooleanSchema).and(
            type('unknown').describe(
              'Enables the dialog code hook so that it processes user requests.',
            ),
          ),
        }).describe(
          'Settings that determine the Lambda function that Amazon Lex uses for processing user responses.',
        ),
        'fulfillmentCodeHook?': type({
          'enabled?': type(BooleanSchema).and(
            type('unknown').describe(
              'Indicates whether a Lambda function should be invoked to fulfill a specific intent.',
            ),
          ),
          'postFulfillmentStatusSpecification?': type(PostFulfillmentStatusSpecificationSchema).and(
            type('unknown').describe(
              'Provides settings for messages sent to the user for after the Lambda fulfillment function completes. Post-fulfillment messages can be sent for both streaming and non-streaming conversations.',
            ),
          ),
          'fulfillmentUpdatesSpecification?': type(FulfillmentUpdatesSpecificationSchema).and(
            type('unknown').describe(
              'Provides settings for update messages sent to the user for long-running Lambda fulfillment functions. Fulfillment updates can be used only with streaming conversations.',
            ),
          ),
          'active?': type(BoxedBooleanSchema).and(
            type('unknown').describe(
              "Determines whether the fulfillment code hook is used. When <code>active</code> is false, the code hook doesn't run.",
            ),
          ),
        }).describe('Determines if a Lambda function should be invoked for a specific intent.'),
        'slotPriorities?': type(SlotPrioritySchema)
          .array()
          .describe('A new list of slots and their priorities that are contained by the intent.'),
        'intentConfirmationSetting?': type({
          'promptSpecification?': type(PromptSpecificationSchema).and(
            type('unknown').describe(
              '<p>Prompts the user to confirm the intent. This question should have a yes or no answer.</p> <p>Amazon Lex uses this prompt to ensure that the user acknowledges that the intent is ready for fulfillment. For example, with the <code>OrderPizza</code> intent, you might want to confirm that the order is correct before placing it. For other intents, such as intents that simply respond to user questions, you might not need to ask the user for confirmation before providing the information. </p>',
            ),
          ),
          'declinationResponse?': type(ResponseSpecificationSchema).and(
            type('unknown').describe(
              'When the user answers "no" to the question defined in <code>promptSpecification</code>, Amazon Lex responds with this response to acknowledge that the intent was canceled. ',
            ),
          ),
          'active?': type(BoxedBooleanSchema).and(
            type('unknown').describe(
              "Specifies whether the intent's confirmation is sent to the user. When this field is false, confirmation and declination responses aren't sent. If the <code>active</code> field isn't specified, the default is true.",
            ),
          ),
          'confirmationResponse?': ResponseSpecificationSchema,
          'confirmationNextStep?': type(DialogStateSchema).and(
            type('unknown').describe(
              'Specifies the next step that the bot executes when the customer confirms the intent.',
            ),
          ),
          'confirmationConditional?': type(ConditionalSpecificationSchema).and(
            type('unknown').describe(
              'A list of conditional branches to evaluate after the intent is closed.',
            ),
          ),
          'declinationNextStep?': type(DialogStateSchema).and(
            type('unknown').describe(
              'Specifies the next step that the bot executes when the customer declines the intent.',
            ),
          ),
          'declinationConditional?': type(ConditionalSpecificationSchema).and(
            type('unknown').describe(
              'A list of conditional branches to evaluate after the intent is declined.',
            ),
          ),
          'failureResponse?': ResponseSpecificationSchema,
          'failureNextStep?': type(DialogStateSchema).and(
            type('unknown').describe(
              'The next step to take in the conversation if the confirmation step fails.',
            ),
          ),
          'failureConditional?': ConditionalSpecificationSchema,
          'codeHook?': type(DialogCodeHookInvocationSettingSchema).and(
            type('unknown').describe(
              "The <code>DialogCodeHookInvocationSetting</code> object associated with intent's confirmation step. The dialog code hook is triggered based on these invocation settings when the confirmation next step or declination next step or failure next step is <code>InvokeDialogCodeHook</code>. ",
            ),
          ),
          'elicitationCodeHook?': type(ElicitationCodeHookInvocationSettingSchema).and(
            type('unknown').describe(
              'The <code>DialogCodeHookInvocationSetting</code> used when the code hook is invoked during confirmation prompt retries.',
            ),
          ),
        }).describe(
          'Provides a prompt for making sure that the user is ready for the intent to be fulfilled.',
        ),
        'intentClosingSetting?': type({
          'closingResponse?': type(ResponseSpecificationSchema).and(
            type('unknown').describe(
              'The response that Amazon Lex sends to the user when the intent is complete.',
            ),
          ),
          'active?': type(BoxedBooleanSchema).and(
            type('unknown').describe(
              "Specifies whether an intent's closing response is used. When this field is false, the closing response isn't sent to the user. If the <code>active</code> field isn't specified, the default is true.",
            ),
          ),
          'nextStep?': type(DialogStateSchema).and(
            type('unknown').describe(
              "Specifies the next step that the bot executes after playing the intent's closing response.",
            ),
          ),
          'conditional?': type(ConditionalSpecificationSchema).and(
            type('unknown').describe(
              "A list of conditional branches associated with the intent's closing response. These branches are executed when the <code>nextStep</code> attribute is set to <code>EvalutateConditional</code>.",
            ),
          ),
        }).describe(
          'Provides a statement the Amazon Lex conveys to the user when the intent is successfully fulfilled.',
        ),
        'inputContexts?': type(type(InputContextSchema).array())
          .and(type('0 <= unknown[] <= 5'))
          .describe(
            'A new list of contexts that must be active in order for Amazon Lex to consider the intent.',
          ),
        'outputContexts?': type(type(OutputContextSchema).array())
          .and(type('0 <= unknown[] <= 10'))
          .describe(
            'A new list of contexts that Amazon Lex activates when the intent is fulfilled.',
          ),
        'kendraConfiguration?': type({
          'kendraIndex?': type(KendraIndexArnSchema).and(
            type('unknown').describe(
              'The Amazon Resource Name (ARN) of the Amazon Kendra index that you want the AMAZON.KendraSearchIntent intent to search. The index must be in the same account and Region as the Amazon Lex bot.',
            ),
          ),
          'queryFilterStringEnabled?': type(BooleanSchema).and(
            type('unknown').describe(
              'Determines whether the AMAZON.KendraSearchIntent intent uses a custom query string to query the Amazon Kendra index.',
            ),
          ),
          'queryFilterString?': type(QueryFilterStringSchema).and(
            type('unknown').describe(
              'A query filter that Amazon Lex sends to Amazon Kendra to filter the response from a query. The filter is in the format defined by Amazon Kendra. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/filtering.html">Filtering queries</a>.',
            ),
          ),
        }).describe(
          "Provides configuration information for the AMAZON.KendraSearchIntent intent. When you use this intent, Amazon Lex searches the specified Amazon Kendra index and returns documents from the index that match the user's utterance.",
        ),
        'initialResponseSetting?': type({
          'initialResponse?': ResponseSpecificationSchema,
          'nextStep?': type(DialogStateSchema).and(
            type('unknown').describe('The next step in the conversation.'),
          ),
          'conditional?': ConditionalSpecificationSchema,
          'codeHook?': DialogCodeHookInvocationSettingSchema,
        }).describe(
          'Configuration setting for a response sent to the user before Amazon Lex starts eliciting slots.',
        ),
      })['~standard'],
    },
    response: { '~standard': UpdateIntentResponseSchema['~standard'] },
  })

export const deleteBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdIndexHandler =
  defineHandler({
    param: {
      '~standard': type({
        intentId: type('string')
          .and(/^[0-9a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
        botId: type('string')
          .and(/^[0-9a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
        botVersion: type('string')
          .and(/^DRAFT$/)
          .narrow((data, ctx) => [...data].length === 5 || ctx.mustBe('exactly 5 characters')),
        localeId: 'string',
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

export const getBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdSlotsSlotIdIndexHandler =
  defineHandler({
    param: {
      '~standard': type({
        slotId: type('string')
          .and(/^[0-9a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
        botId: type('string')
          .and(/^[0-9a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
        botVersion: type('string')
          .and(/^(DRAFT|[0-9]+)$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 5 || ctx.mustBe('at most 5 characters')),
        localeId: 'string',
        intentId: type('string')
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
    response: { '~standard': DescribeSlotResponseSchema['~standard'] },
  })

export const putBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdSlotsSlotIdIndexHandler =
  defineHandler({
    param: {
      '~standard': type({
        slotId: type('string')
          .and(/^[0-9a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
        botId: type('string')
          .and(/^[0-9a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
        botVersion: type('string')
          .and(/^DRAFT$/)
          .narrow((data, ctx) => [...data].length === 5 || ctx.mustBe('exactly 5 characters')),
        localeId: 'string',
        intentId: type('string')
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
    json: {
      '~standard': type({
        slotName: type('string')
          .and(/^([0-9a-zA-Z][_-]?)+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('The new name for the slot.'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
          .describe('The new description for the slot.'),
        'slotTypeId?': type('string')
          .and(/^((AMAZON\.)[a-zA-Z_]+?|[0-9a-zA-Z]+)$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters'))
          .describe('The unique identifier of the new slot type to associate with this slot. '),
        valueElicitationSetting: type({
          'defaultValueSpecification?': type(SlotDefaultValueSpecificationSchema).and(
            type('unknown').describe(
              "A list of default values for a slot. Default values are used when Amazon Lex hasn't determined a value for a slot. You can specify default values from context variables, session attributes, and defined values.",
            ),
          ),
          'slotConstraint?': type(SlotConstraintSchema).and(
            type('unknown').describe('Specifies whether the slot is required or optional.'),
          ),
          'promptSpecification?': type(PromptSpecificationSchema).and(
            type('unknown').describe(
              'The prompt that Amazon Lex uses to elicit the slot value from the user.',
            ),
          ),
          'sampleUtterances?': type(SampleUtterancesListSchema).and(
            type('unknown').describe(
              'If you know a specific pattern that users might respond to an Amazon Lex request for a slot value, you can provide those utterances to improve accuracy. This is optional. In most cases, Amazon Lex is capable of understanding user utterances.',
            ),
          ),
          'waitAndContinueSpecification?': WaitAndContinueSpecificationSchema,
          'slotCaptureSetting?': type(SlotCaptureSettingSchema).and(
            type('unknown').describe(
              'Specifies the settings that Amazon Lex uses when a slot value is successfully entered by a user.',
            ),
          ),
        }).describe(
          'Specifies the elicitation setting details for constituent sub slots of a composite slot.',
        ),
        'obfuscationSetting?': type({
          'obfuscationSettingType?': type(ObfuscationSettingTypeSchema).and(
            type('unknown').describe(
              'Value that determines whether Amazon Lex obscures slot values in conversation logs. The default is to obscure the values.',
            ),
          ),
        }).describe('Determines whether Amazon Lex obscures slot values in conversation logs. '),
        'multipleValuesSetting?': type({
          'allowMultipleValues?': type(BooleanSchema).and(
            type('unknown').describe(
              '<p>Indicates whether a slot can return multiple values. When <code>true</code>, the slot may return more than one value in a response. When <code>false</code>, the slot returns only a single value.</p> <p>Multi-value slots are only available in the en-US locale. If you set this value to <code>true</code> in any other locale, Amazon Lex throws a <code>ValidationException</code>.</p> <p>If the <code>allowMutlipleValues</code> is not set, the default value is <code>false</code>.</p>',
            ),
          ),
        }).describe('Indicates whether a slot can return multiple values.'),
        'subSlotSetting?': type({
          'expression?': type(SubSlotExpressionSchema).and(
            type('unknown').describe(
              'The expression text for defining the constituent sub slots in the composite slot using logical AND and OR operators.',
            ),
          ),
          'slotSpecifications?': type(SubSlotSpecificationMapSchema).and(
            type('unknown').describe(
              'Specifications for the constituent sub slots of a composite slot.',
            ),
          ),
        }).describe(
          'Specifications for the constituent sub slots and the expression for the composite slot.',
        ),
      })['~standard'],
    },
    response: { '~standard': UpdateSlotResponseSchema['~standard'] },
  })

export const deleteBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdSlotsSlotIdIndexHandler =
  defineHandler({
    param: {
      '~standard': type({
        slotId: type('string')
          .and(/^[0-9a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
        botId: type('string')
          .and(/^[0-9a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
        botVersion: type('string')
          .and(/^DRAFT$/)
          .narrow((data, ctx) => [...data].length === 5 || ctx.mustBe('exactly 5 characters')),
        localeId: 'string',
        intentId: type('string')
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
  })

export const getBotsBotIdBotversionsBotVersionBotlocalesLocaleIdSlottypesSlotTypeIdIndexHandler =
  defineHandler({
    param: {
      '~standard': type({
        slotTypeId: type('string')
          .and(/^[0-9a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
        botId: type('string')
          .and(/^[0-9a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
        botVersion: type('string')
          .and(/^(DRAFT|[0-9]+)$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 5 || ctx.mustBe('at most 5 characters')),
        localeId: 'string',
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
    response: { '~standard': DescribeSlotTypeResponseSchema['~standard'] },
  })

export const putBotsBotIdBotversionsBotVersionBotlocalesLocaleIdSlottypesSlotTypeIdIndexHandler =
  defineHandler({
    param: {
      '~standard': type({
        slotTypeId: type('string')
          .and(/^[0-9a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
        botId: type('string')
          .and(/^[0-9a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
        botVersion: type('string')
          .and(/^DRAFT$/)
          .narrow((data, ctx) => [...data].length === 5 || ctx.mustBe('exactly 5 characters')),
        localeId: 'string',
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
        slotTypeName: type('string')
          .and(/^([0-9a-zA-Z][_-]?)+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('The new name of the slot type.'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
          .describe('The new description of the slot type.'),
        'slotTypeValues?': type(type(SlotTypeValueSchema).array())
          .and(type('1 <= unknown[] <= 10000'))
          .describe(
            'A new list of values and their optional synonyms that define the values that the slot type can take.',
          ),
        'valueSelectionSetting?': type({
          'resolutionStrategy?': type(SlotValueResolutionStrategySchema).and(
            type('unknown').describe(
              "<p>Determines the slot resolution strategy that Amazon Lex uses to return slot type values. The field can be set to one of the following values:</p> <ul> <li> <p>OriginalValue - Returns the value entered by the user, if the user value is similar to the slot value.</p> </li> <li> <p>TopResolution - If there is a resolution list for the slot, return the first value in the resolution list as the slot type value. If there is no resolution list, null is returned.</p> </li> </ul> <p>If you don't specify the valueSelectionStrategy, the default is OriginalValue. </p>",
            ),
          ),
          'regexFilter?': type(SlotValueRegexFilterSchema).and(
            type('unknown').describe('A regular expression used to validate the value of a slot.'),
          ),
          'advancedRecognitionSetting?': type(AdvancedRecognitionSettingSchema).and(
            type('unknown').describe(
              'Provides settings that enable advanced recognition settings for slot values.',
            ),
          ),
        }).describe('Contains settings used by Amazon Lex to select a slot value.'),
        'parentSlotTypeSignature?': type('string').describe(
          'The new built-in slot type that should be used as the parent of this slot type.',
        ),
        'externalSourceSetting?': type({
          'grammarSlotTypeSetting?': type(GrammarSlotTypeSettingSchema).and(
            type('unknown').describe(
              'Settings required for a slot type based on a grammar that you provide.',
            ),
          ),
        }).describe(
          "Provides information about the external source of the slot type's definition.",
        ),
        'compositeSlotTypeSetting?': type({
          'subSlots?': type(SubSlotTypeListSchema).and(
            type('unknown').describe('Subslots in the composite slot.'),
          ),
        }).describe(
          'A composite slot is a combination of two or more slots that capture multiple pieces of information in a single user input.',
        ),
      })['~standard'],
    },
    response: { '~standard': UpdateSlotTypeResponseSchema['~standard'] },
  })

export const deleteBotsBotIdBotversionsBotVersionBotlocalesLocaleIdSlottypesSlotTypeIdIndexHandler =
  defineHandler({
    param: {
      '~standard': type({
        slotTypeId: type('string')
          .and(/^[0-9a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
        botId: type('string')
          .and(/^[0-9a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
        botVersion: type('string')
          .and(/^DRAFT$/)
          .narrow((data, ctx) => [...data].length === 5 || ctx.mustBe('exactly 5 characters')),
        localeId: 'string',
      })['~standard'],
    },
    query: {
      '~standard': type({
        'skipResourceInUseCheck?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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

export const deleteBotsBotIdUtterancesIndexHandler = defineHandler({
  param: {
    '~standard': type({
      botId: type('string')
        .and(/^[0-9a-zA-Z]+$/)
        .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'localeId?': 'string',
      'sessionId?': type('string')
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
  response: { '~standard': DeleteUtterancesResponseSchema['~standard'] },
})

export const getBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsBotRecommendationIdIndexHandler =
  defineHandler({
    param: {
      '~standard': type({
        botId: type('string')
          .and(/^[0-9a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
        botVersion: type('string')
          .and(/^DRAFT$/)
          .narrow((data, ctx) => [...data].length === 5 || ctx.mustBe('exactly 5 characters')),
        localeId: 'string',
        botRecommendationId: type('string')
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
    response: { '~standard': DescribeBotRecommendationResponseSchema['~standard'] },
  })

export const putBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsBotRecommendationIdIndexHandler =
  defineHandler({
    param: {
      '~standard': type({
        botId: type('string')
          .and(/^[0-9a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
        botVersion: type('string')
          .and(/^DRAFT$/)
          .narrow((data, ctx) => [...data].length === 5 || ctx.mustBe('exactly 5 characters')),
        localeId: 'string',
        botRecommendationId: type('string')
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
    json: {
      '~standard': type({
        encryptionSetting: type({
          'kmsKeyArn?': type(KmsKeyArnSchema).and(
            type('unknown').describe(
              'The KMS key ARN used to encrypt the metadata associated with the bot recommendation.',
            ),
          ),
          'botLocaleExportPassword?': type(FilePasswordSchema).and(
            type('unknown').describe(
              'The password used to encrypt the recommended bot recommendation file.',
            ),
          ),
          'associatedTranscriptsPassword?': type(FilePasswordSchema).and(
            type('unknown').describe(
              'The password used to encrypt the associated transcript file.',
            ),
          ),
        }).describe(
          'The object representing the passwords that were used to encrypt the data related to the bot recommendation, as well as the KMS key ARN used to encrypt the associated metadata.',
        ),
      })['~standard'],
    },
    response: { '~standard': UpdateBotRecommendationResponseSchema['~standard'] },
  })

export const getBotsBotIdBotversionsBotVersionBotlocalesLocaleIdCustomvocabularyDEFAULTMetadataHandler =
  defineHandler({
    param: {
      '~standard': type({
        botId: type('string')
          .and(/^[0-9a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
        botVersion: type('string')
          .and(/^(DRAFT|[0-9]+)$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 5 || ctx.mustBe('at most 5 characters')),
        localeId: 'string',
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
    response: { '~standard': DescribeCustomVocabularyMetadataResponseSchema['~standard'] },
  })

export const postBotsBotIdAggregatedutterancesIndexHandler = defineHandler({
  param: {
    '~standard': type({
      botId: type('string')
        .and(/^[0-9a-zA-Z]+$/)
        .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
    })['~standard'],
  },
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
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
      'botAliasId?': type('string')
        .and(/^(\bTSTALIASID\b|[0-9a-zA-Z]+)$/)
        .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters'))
        .describe(
          "The identifier of the bot alias associated with this request. If you specify the bot alias, you can't specify the bot version.",
        ),
      'botVersion?': type('string')
        .and(/^(DRAFT|[0-9]+)$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 5 || ctx.mustBe('at most 5 characters'))
        .describe(
          "The identifier of the bot version associated with this request. If you specify the bot version, you can't specify the bot alias.",
        ),
      localeId: type('string').describe(
        'The identifier of the language and locale where the utterances were collected. For more information, see <a href="https://docs.aws.amazon.com/lexv2/latest/dg/how-languages.html">Supported languages</a>.',
      ),
      aggregationDuration: type({
        'relativeAggregationDuration?': type(RelativeAggregationDurationSchema).and(
          type('unknown').describe('The desired time window for aggregating utterances. '),
        ),
      }).describe(
        'Provides parameters for setting the time window and duration for aggregating utterance data.',
      ),
      'sortBy?': type({
        'attribute?': type(AggregatedUtterancesSortAttributeSchema).and(
          type('unknown').describe('The utterance attribute to sort by.'),
        ),
        'order?': type(SortOrderSchema).and(
          type('unknown').describe(
            'Specifies whether to sort the aggregated utterances in ascending or descending order.',
          ),
        ),
      }).describe('Specifies attributes for sorting a list of utterances.'),
      'filters?': type(type(AggregatedUtterancesFilterSchema).array())
        .and(type('unknown[] == 1'))
        .describe(
          'Provides the specification of a filter used to limit the utterances in the response to only those that match the filter specification. You can only specify one filter and one string to filter on.',
        ),
      'maxResults?': type('number.integer >= 1 & number.integer <= 1000').describe(
        "The maximum number of utterances to return in each page of results. If there are fewer results than the maximum page size, only the actual number of results are returned. If you don't specify the <code>maxResults</code> parameter, 1,000 results are returned.",
      ),
      'nextToken?': type('string').describe(
        'If the response from the <code>ListAggregatedUtterances</code> operation contains more results that specified in the <code>maxResults</code> parameter, a token is returned in the response. Use that token in the <code>nextToken</code> parameter to return the next page of results.',
      ),
    })['~standard'],
  },
  response: { '~standard': ListAggregatedUtterancesResponseSchema['~standard'] },
})

export const putBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsIndexHandler =
  defineHandler({
    param: {
      '~standard': type({
        botId: type('string')
          .and(/^[0-9a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
        botVersion: type('string')
          .and(/^DRAFT$/)
          .narrow((data, ctx) => [...data].length === 5 || ctx.mustBe('exactly 5 characters')),
        localeId: 'string',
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
        transcriptSourceSetting: type({
          's3BucketTranscriptSource?': type(S3BucketTranscriptSourceSchema).and(
            type('unknown').describe(
              'Indicates the setting of the Amazon S3 bucket where the transcript is stored.',
            ),
          ),
        }).describe('Indicates the setting of the location where the transcript is stored.'),
        'encryptionSetting?': type({
          'kmsKeyArn?': type(KmsKeyArnSchema).and(
            type('unknown').describe(
              'The KMS key ARN used to encrypt the metadata associated with the bot recommendation.',
            ),
          ),
          'botLocaleExportPassword?': type(FilePasswordSchema).and(
            type('unknown').describe(
              'The password used to encrypt the recommended bot recommendation file.',
            ),
          ),
          'associatedTranscriptsPassword?': type(FilePasswordSchema).and(
            type('unknown').describe(
              'The password used to encrypt the associated transcript file.',
            ),
          ),
        }).describe(
          'The object representing the passwords that were used to encrypt the data related to the bot recommendation, as well as the KMS key ARN used to encrypt the associated metadata.',
        ),
      })['~standard'],
    },
    response: { '~standard': StartBotRecommendationResponseSchema['~standard'] },
  })

export const postBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsIndexHandler =
  defineHandler({
    param: {
      '~standard': type({
        botId: type('string')
          .and(/^[0-9a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
        botVersion: type('string')
          .and(/^DRAFT$/)
          .narrow((data, ctx) => [...data].length === 5 || ctx.mustBe('exactly 5 characters')),
        localeId: 'string',
      })['~standard'],
    },
    query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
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
        'maxResults?': type('number.integer >= 1 & number.integer <= 1000').describe(
          'The maximum number of bot recommendations to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
        ),
        'nextToken?': type('string').describe(
          'If the response from the ListBotRecommendation operation contains more results than specified in the maxResults parameter, a token is returned in the response. Use that token in the nextToken parameter to return the next page of results.',
        ),
      })['~standard'],
    },
    response: { '~standard': ListBotRecommendationsResponseSchema['~standard'] },
  })

export const postBotsBotIdBotversionsBotVersionBotlocalesLocaleIdCustomvocabularyDEFAULTListHandler =
  defineHandler({
    param: {
      '~standard': type({
        botId: type('string')
          .and(/^[0-9a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
        botVersion: type('string')
          .and(/^(DRAFT|[0-9]+)$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 5 || ctx.mustBe('at most 5 characters')),
        localeId: 'string',
      })['~standard'],
    },
    query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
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
        'maxResults?': type('number.integer >= 1 & number.integer <= 1000').describe(
          'The maximum number of items returned by the list operation.',
        ),
        'nextToken?': type('string').describe(
          'The nextToken identifier to the list custom vocabulary request.',
        ),
      })['~standard'],
    },
    response: { '~standard': ListCustomVocabularyItemsResponseSchema['~standard'] },
  })

export const postBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsBotRecommendationIdIntentsHandler =
  defineHandler({
    param: {
      '~standard': type({
        botId: type('string')
          .and(/^[0-9a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
        botVersion: type('string')
          .and(/^DRAFT$/)
          .narrow((data, ctx) => [...data].length === 5 || ctx.mustBe('exactly 5 characters')),
        localeId: 'string',
        botRecommendationId: type('string')
          .and(/^[0-9a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
      })['~standard'],
    },
    query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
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
        'nextToken?': type('string').describe(
          'If the response from the ListRecommendedIntents operation contains more results than specified in the maxResults parameter, a token is returned in the response. Use that token in the nextToken parameter to return the next page of results.',
        ),
        'maxResults?': type('number.integer >= 1 & number.integer <= 1000').describe(
          'The maximum number of bot recommendations to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
        ),
      })['~standard'],
    },
    response: { '~standard': ListRecommendedIntentsResponseSchema['~standard'] },
  })

export const postBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsBotRecommendationIdAssociatedtranscriptsHandler =
  defineHandler({
    param: {
      '~standard': type({
        botId: type('string')
          .and(/^[0-9a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
        botVersion: type('string')
          .and(/^(DRAFT|[0-9]+)$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 5 || ctx.mustBe('at most 5 characters')),
        localeId: 'string',
        botRecommendationId: type('string')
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
    json: {
      '~standard': type({
        'searchOrder?': type("'Ascending' | 'Descending'").describe(
          'How SearchResults are ordered. Valid values are Ascending or Descending. The default is Descending.',
        ),
        filters: type(type(AssociatedTranscriptFilterSchema).array())
          .and(type('unknown[] == 1'))
          .describe('A list of filter objects.'),
        'maxResults?': type('number.integer >= 1 & number.integer <= 1000').describe(
          'The maximum number of bot recommendations to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
        ),
        'nextIndex?': type('number.integer >= 0 & number.integer <= 10000000').describe(
          'If the response from the SearchAssociatedTranscriptsRequest operation contains more results than specified in the maxResults parameter, an index is returned in the response. Use that index in the nextIndex parameter to return the next page of results.',
        ),
      })['~standard'],
    },
    response: { '~standard': SearchAssociatedTranscriptsResponseSchema['~standard'] },
  })

export const putBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsBotRecommendationIdStopbotrecommendationHandler =
  defineHandler({
    param: {
      '~standard': type({
        botId: type('string')
          .and(/^[0-9a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
        botVersion: type('string')
          .and(/^DRAFT$/)
          .narrow((data, ctx) => [...data].length === 5 || ctx.mustBe('exactly 5 characters')),
        localeId: 'string',
        botRecommendationId: type('string')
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
    response: { '~standard': StopBotRecommendationResponseSchema['~standard'] },
  })

export const putExportsIndexHandler = defineHandler({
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
      resourceSpecification: type({
        'botExportSpecification?': type(BotExportSpecificationSchema).and(
          type('unknown').describe('Parameters for exporting a bot.'),
        ),
        'botLocaleExportSpecification?': type(BotLocaleExportSpecificationSchema).and(
          type('unknown').describe('Parameters for exporting a bot locale.'),
        ),
        'customVocabularyExportSpecification?': type(CustomVocabularyExportSpecificationSchema).and(
          type('unknown').describe('The parameters required to export a custom vocabulary.'),
        ),
      }).describe(
        'Provides information about the bot or bot locale that you want to export. You can specify the <code>botExportSpecification</code> or the <code>botLocaleExportSpecification</code>, but not both.',
      ),
      fileFormat: type("'LexJson' | 'TSV'").describe(
        'The file format of the bot or bot locale definition files.',
      ),
      'filePassword?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe(
          'An password to use to encrypt the exported archive. Using a password is optional, but you should encrypt the archive to protect the data in transit between Amazon Lex and your local computer.',
        ),
    })['~standard'],
  },
  response: { '~standard': CreateExportResponseSchema['~standard'] },
})

export const postExportsIndexHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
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
      'botId?': type('string')
        .and(/^[0-9a-zA-Z]+$/)
        .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters'))
        .describe('The unique identifier that Amazon Lex assigned to the bot.'),
      'botVersion?': type('string')
        .and(/^(DRAFT|[0-9]+)$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 5 || ctx.mustBe('at most 5 characters'))
        .describe('The version of the bot to list exports for. '),
      'sortBy?': type({
        'attribute?': type(ExportSortAttributeSchema).and(
          type('unknown').describe('The export field to use for sorting.'),
        ),
        'order?': type(SortOrderSchema).and(
          type('unknown').describe('The order to sort the list.'),
        ),
      }).describe('Provides information about sorting a list of exports.'),
      'filters?': type(type(ExportFilterSchema).array())
        .and(type('unknown[] == 1'))
        .describe(
          'Provides the specification of a filter used to limit the exports in the response to only those that match the filter specification. You can only specify one filter and one string to filter on.',
        ),
      'maxResults?': type('number.integer >= 1 & number.integer <= 1000').describe(
        'The maximum number of exports to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
      ),
      'nextToken?': type('string').describe(
        '<p>If the response from the <code>ListExports</code> operation contains more results that specified in the <code>maxResults</code> parameter, a token is returned in the response. </p> <p>Use the returned token in the <code>nextToken</code> parameter of a <code>ListExports</code> request to return the next page of results. For a complete set of results, call the <code>ListExports</code> operation until the <code>nextToken</code> returned in the response is null.</p>',
      ),
      'localeId?': type('string').describe(
        "Specifies the resources that should be exported. If you don't specify a resource type in the <code>filters</code> parameter, both bot locales and custom vocabularies are exported.",
      ),
    })['~standard'],
  },
  response: { '~standard': ListExportsResponseSchema['~standard'] },
})

export const getExportsExportIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      exportId: type('string')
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
  response: { '~standard': DescribeExportResponseSchema['~standard'] },
})

export const putExportsExportIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      exportId: type('string')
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
  json: {
    '~standard': type({
      'filePassword?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('The new password to use to encrypt the export zip archive.'),
    })['~standard'],
  },
  response: { '~standard': UpdateExportResponseSchema['~standard'] },
})

export const deleteExportsExportIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      exportId: type('string')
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
  response: { '~standard': DeleteExportResponseSchema['~standard'] },
})

export const getPolicyResourceArnIndexHandler = defineHandler({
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
  response: { '~standard': DescribeResourcePolicyResponseSchema['~standard'] },
})

export const putPolicyResourceArnIndexHandler = defineHandler({
  param: {
    '~standard': type({
      resourceArn: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1011 || ctx.mustBe('at most 1011 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'expectedRevisionId?': type('string')
        .and(/^[0-9]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 5 || ctx.mustBe('at most 5 characters')),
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
      policy: type('string')
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .describe(
          '<p>A resource policy to add to the resource. The policy is a JSON structure that contains one or more statements that define the policy. The policy must follow the IAM syntax. For more information about the contents of a JSON policy document, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies.html"> IAM JSON policy reference </a>. </p> <p>If the policy isn\'t valid, Amazon Lex returns a validation exception.</p>',
        ),
    })['~standard'],
  },
  response: { '~standard': UpdateResourcePolicyResponseSchema['~standard'] },
})

export const postPolicyResourceArnIndexHandler = defineHandler({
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
      policy: type('string')
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .describe(
          '<p>A resource policy to add to the resource. The policy is a JSON structure that contains one or more statements that define the policy. The policy must follow the IAM syntax. For more information about the contents of a JSON policy document, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies.html"> IAM JSON policy reference </a>. </p> <p>If the policy isn\'t valid, Amazon Lex returns a validation exception.</p>',
        ),
    })['~standard'],
  },
  response: { '~standard': CreateResourcePolicyResponseSchema['~standard'] },
})

export const deletePolicyResourceArnIndexHandler = defineHandler({
  param: {
    '~standard': type({
      resourceArn: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1011 || ctx.mustBe('at most 1011 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'expectedRevisionId?': type('string')
        .and(/^[0-9]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 5 || ctx.mustBe('at most 5 characters')),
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
  response: { '~standard': DeleteResourcePolicyResponseSchema['~standard'] },
})

export const postPolicyResourceArnStatementsIndexHandler = defineHandler({
  param: {
    '~standard': type({
      resourceArn: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1011 || ctx.mustBe('at most 1011 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'expectedRevisionId?': type('string')
        .and(/^[0-9]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 5 || ctx.mustBe('at most 5 characters')),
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
      statementId: type('string')
        .and(/^([0-9a-zA-Z][_-]?)+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe(
          'The name of the statement. The ID is the same as the <code>Sid</code> IAM property. The statement name must be unique within the policy. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_sid.html">IAM JSON policy elements: Sid</a>. ',
        ),
      effect: type("'Allow' | 'Deny'").describe(
        'Determines whether the statement allows or denies access to the resource.',
      ),
      principal: type(PrincipalSchema)
        .array()
        .describe(
          'An IAM principal, such as an IAM users, IAM roles, or AWS services that is allowed or denied access to a resource. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_principal.html">AWS JSON policy elements: Principal</a>.',
        ),
      action: type(OperationSchema)
        .array()
        .describe(
          'The Amazon Lex action that this policy either allows or denies. The action must apply to the resource type of the specified ARN. For more information, see <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_amazonlexv2.html"> Actions, resources, and condition keys for Amazon Lex V2</a>.',
        ),
      'condition?': type({ '[string]': ConditionKeyValueMapSchema }).describe(
        '<p>Specifies a condition when the policy is in effect. If the principal of the policy is a service principal, you must provide two condition blocks, one with a SourceAccount global condition key and one with a SourceArn global condition key.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_condition.html">IAM JSON policy elements: Condition </a>.</p>',
      ),
    })['~standard'],
  },
  response: { '~standard': CreateResourcePolicyStatementResponseSchema['~standard'] },
})

export const deletePolicyResourceArnStatementsStatementIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      resourceArn: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1011 || ctx.mustBe('at most 1011 characters')),
      statementId: type('string')
        .and(/^([0-9a-zA-Z][_-]?)+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'expectedRevisionId?': type('string')
        .and(/^[0-9]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 5 || ctx.mustBe('at most 5 characters')),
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
  response: { '~standard': DeleteResourcePolicyStatementResponseSchema['~standard'] },
})

export const postCreateuploadurlIndexHandler = defineHandler({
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
  response: { '~standard': CreateUploadUrlResponseSchema['~standard'] },
})

export const getImportsImportIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      importId: type('string')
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
  response: { '~standard': DescribeImportResponseSchema['~standard'] },
})

export const deleteImportsImportIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      importId: type('string')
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
  response: { '~standard': DeleteImportResponseSchema['~standard'] },
})

export const putImportsIndexHandler = defineHandler({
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
      importId: type('string')
        .and(/^[0-9a-zA-Z]+$/)
        .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters'))
        .describe(
          'The unique identifier for the import. It is included in the response from the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_CreateUploadUrl.html">CreateUploadUrl</a> operation.',
        ),
      resourceSpecification: type({
        'botImportSpecification?': type(BotImportSpecificationSchema).and(
          type('unknown').describe('Parameters for importing a bot.'),
        ),
        'botLocaleImportSpecification?': type(BotLocaleImportSpecificationSchema).and(
          type('unknown').describe('Parameters for importing a bot locale.'),
        ),
        'customVocabularyImportSpecification?': CustomVocabularyImportSpecificationSchema,
      }).describe(
        'Provides information about the bot or bot locale that you want to import. You can specify the <code>botImportSpecification</code> or the <code>botLocaleImportSpecification</code>, but not both.',
      ),
      mergeStrategy: type("'Overwrite' | 'FailOnConflict' | 'Append'").describe(
        'The strategy to use when there is a name conflict between the imported resource and an existing resource. When the merge strategy is <code>FailOnConflict</code> existing resources are not overwritten and the import fails.',
      ),
      'filePassword?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe(
          'The password used to encrypt the zip archive that contains the resource definition. You should always encrypt the zip archive to protect it during transit between your site and Amazon Lex.',
        ),
    })['~standard'],
  },
  response: { '~standard': StartImportResponseSchema['~standard'] },
})

export const postImportsIndexHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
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
      'botId?': type('string')
        .and(/^[0-9a-zA-Z]+$/)
        .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters'))
        .describe('The unique identifier that Amazon Lex assigned to the bot.'),
      'botVersion?': type('string')
        .and(/^DRAFT$/)
        .narrow((data, ctx) => [...data].length === 5 || ctx.mustBe('exactly 5 characters'))
        .describe('The version of the bot to list imports for.'),
      'sortBy?': type({
        'attribute?': type(ImportSortAttributeSchema).and(
          type('unknown').describe('The export field to use for sorting.'),
        ),
        'order?': type(SortOrderSchema).and(
          type('unknown').describe('The order to sort the list.'),
        ),
      }).describe('Provides information for sorting a list of imports.'),
      'filters?': type(type(ImportFilterSchema).array())
        .and(type('unknown[] == 1'))
        .describe(
          'Provides the specification of a filter used to limit the bots in the response to only those that match the filter specification. You can only specify one filter and one string to filter on.',
        ),
      'maxResults?': type('number.integer >= 1 & number.integer <= 1000').describe(
        'The maximum number of imports to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
      ),
      'nextToken?': type('string').describe(
        '<p>If the response from the <code>ListImports</code> operation contains more results than specified in the <code>maxResults</code> parameter, a token is returned in the response.</p> <p>Use the returned token in the <code>nextToken</code> parameter of a <code>ListImports</code> request to return the next page of results. For a complete set of results, call the <code>ListImports</code> operation until the <code>nextToken</code> returned in the response is null.</p>',
      ),
      'localeId?': type('string').describe(
        "Specifies the locale that should be present in the list. If you don't specify a resource type in the <code>filters</code> parameter, the list contains both bot locales and custom vocabularies.",
      ),
    })['~standard'],
  },
  response: { '~standard': ListImportsResponseSchema['~standard'] },
})

export const postBuiltinsLocalesLocaleIdIntentsIndexHandler = defineHandler({
  param: { '~standard': type({ localeId: 'string' })['~standard'] },
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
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
      'sortBy?': type({
        'attribute?': type(BuiltInIntentSortAttributeSchema).and(
          type('unknown').describe('The attribute to use to sort the list of built-in intents.'),
        ),
        'order?': type(SortOrderSchema).and(
          type('unknown').describe(
            'The order to sort the list. You can specify ascending or descending order.',
          ),
        ),
      }).describe('Specifies attributes for sorting a list of built-in intents.'),
      'maxResults?': type('number.integer >= 20 & number.integer <= 20').describe(
        'The maximum number of built-in intents to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
      ),
      'nextToken?': type('string').describe(
        'If the response from the <code>ListBuiltInIntents</code> operation contains more results than specified in the <code>maxResults</code> parameter, a token is returned in the response. Use that token in the <code>nextToken</code> parameter to return the next page of results.',
      ),
    })['~standard'],
  },
  response: { '~standard': ListBuiltInIntentsResponseSchema['~standard'] },
})

export const postBuiltinsLocalesLocaleIdSlottypesIndexHandler = defineHandler({
  param: { '~standard': type({ localeId: 'string' })['~standard'] },
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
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
      'sortBy?': type({
        'attribute?': type(BuiltInSlotTypeSortAttributeSchema).and(
          type('unknown').describe('The attribute to use to sort the list of built-in intents.'),
        ),
        'order?': type(SortOrderSchema).and(
          type('unknown').describe(
            'The order to sort the list. You can choose ascending or descending.',
          ),
        ),
      }).describe('Specifies attributes for sorting a list of built-in slot types.'),
      'maxResults?': type('number.integer >= 20 & number.integer <= 20').describe(
        'The maximum number of built-in slot types to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
      ),
      'nextToken?': type('string').describe(
        'If the response from the <code>ListBuiltInSlotTypes</code> operation contains more results than specified in the <code>maxResults</code> parameter, a token is returned in the response. Use that token in the <code>nextToken</code> parameter to return the next page of results.',
      ),
    })['~standard'],
  },
  response: { '~standard': ListBuiltInSlotTypesResponseSchema['~standard'] },
})

export const getTagsResourceARNHandler = defineHandler({
  param: {
    '~standard': type({
      resourceARN: type('string')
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

export const postTagsResourceARNHandler = defineHandler({
  param: {
    '~standard': type({
      resourceARN: type('string')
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
      tags: type({ '[string]': TagValueSchema }).describe(
        'A list of tag keys to add to the resource. If a tag key already exists, the existing value is replaced with the new value.',
      ),
    })['~standard'],
  },
  response: { '~standard': TagResourceResponseSchema['~standard'] },
})

export const deleteTagsResourceARNTagKeysHandler = defineHandler({
  param: {
    '~standard': type({
      resourceARN: type('string')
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
