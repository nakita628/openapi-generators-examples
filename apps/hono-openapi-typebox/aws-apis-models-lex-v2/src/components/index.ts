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

export const IdSchema = Type.String({
  ref: 'Id',
  pattern: '^[0-9a-zA-Z]+$',
  minLength: 10,
  maxLength: 10,
})

export type Id = Static<typeof IdSchema>

export const BotVersionSchema = Type.String({
  ref: 'BotVersion',
  pattern: '^(DRAFT|[0-9]+)$',
  minLength: 1,
  maxLength: 5,
})

export type BotVersion = Static<typeof BotVersionSchema>

export const LocaleIdSchema = Type.String({ ref: 'LocaleId' })

export type LocaleId = Static<typeof LocaleIdSchema>

export const ItemIdSchema = Type.String({ ref: 'ItemId', minLength: 1, maxLength: 32 })

export type ItemId = Static<typeof ItemIdSchema>

export const ErrorMessageSchema = Type.String({ ref: 'ErrorMessage' })

export type ErrorMessage = Static<typeof ErrorMessageSchema>

export const ErrorCodeSchema = Type.Union(
  [
    Type.Literal('DUPLICATE_INPUT'),
    Type.Literal('RESOURCE_DOES_NOT_EXIST'),
    Type.Literal('RESOURCE_ALREADY_EXISTS'),
    Type.Literal('INTERNAL_SERVER_FAILURE'),
  ],
  { ref: 'ErrorCode' },
)

export type ErrorCode = Static<typeof ErrorCodeSchema>

export const FailedCustomVocabularyItemSchema = Type.Object(
  {
    itemId: Type.Optional(
      Type.Intersect([
        ItemIdSchema,
        Type.Any({
          description:
            'The unique item identifer for the failed custom vocabulary item from the custom vocabulary list.',
        }),
      ]),
    ),
    errorMessage: Type.Optional(
      Type.Intersect([
        ErrorMessageSchema,
        Type.Any({
          description:
            'The error message for the failed custom vocabulary item from the custom vocabulary list.',
        }),
      ]),
    ),
    errorCode: Type.Optional(
      Type.Intersect([
        ErrorCodeSchema,
        Type.Any({
          description:
            'The unique error code for the failed custom vocabulary item from the custom vocabulary list.',
        }),
      ]),
    ),
  },
  {
    ref: 'FailedCustomVocabularyItem',
    description: 'The unique failed custom vocabulary item from the custom vocabulary list.',
  },
)

export type FailedCustomVocabularyItem = Static<typeof FailedCustomVocabularyItemSchema>

export const FailedCustomVocabularyItemsSchema = Type.Array(FailedCustomVocabularyItemSchema, {
  ref: 'FailedCustomVocabularyItems',
})

export type FailedCustomVocabularyItems = Static<typeof FailedCustomVocabularyItemsSchema>

export const PhraseSchema = Type.String({ ref: 'Phrase', minLength: 1, maxLength: 100 })

export type Phrase = Static<typeof PhraseSchema>

export const WeightSchema = Type.Integer({ ref: 'Weight', minimum: 1, maximum: 3 })

export type Weight = Static<typeof WeightSchema>

export const CustomVocabularyItemSchema = Type.Object(
  {
    itemId: Type.Intersect([
      ItemIdSchema,
      Type.Any({
        description:
          'The unique item identifer for the custom vocabulary item from the custom vocabulary list.',
      }),
    ]),
    phrase: Type.Intersect([
      PhraseSchema,
      Type.Any({
        description:
          'The unique phrase for the custom vocabulary item from the custom vocabulary list.',
      }),
    ]),
    weight: Type.Optional(
      Type.Intersect([
        WeightSchema,
        Type.Any({
          description:
            'The weight assigned for the custom vocabulary item from the custom vocabulary list.',
        }),
      ]),
    ),
    displayAs: Type.Optional(
      Type.Intersect([
        PhraseSchema,
        Type.Any({
          description:
            'The DisplayAs value for the custom vocabulary item from the custom vocabulary list.',
        }),
      ]),
    ),
  },
  {
    ref: 'CustomVocabularyItem',
    description: 'The unique custom vocabulary item from the custom vocabulary list.',
  },
)

export type CustomVocabularyItem = Static<typeof CustomVocabularyItemSchema>

export const CustomVocabularyItemsSchema = Type.Array(CustomVocabularyItemSchema, {
  ref: 'CustomVocabularyItems',
})

export type CustomVocabularyItems = Static<typeof CustomVocabularyItemsSchema>

export const BatchCreateCustomVocabularyItemResponseSchema = Type.Object(
  {
    botId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description: 'The identifier of the bot associated with this custom vocabulary.',
        }),
      ]),
    ),
    botVersion: Type.Optional(
      Type.Intersect([
        BotVersionSchema,
        Type.Any({
          description:
            'The identifier of the version of the bot associated with this custom vocabulary.',
        }),
      ]),
    ),
    localeId: Type.Optional(
      Type.Intersect([
        LocaleIdSchema,
        Type.Any({
          description:
            'The identifier of the language and locale where this custom vocabulary is used. The string must match one of the supported locales. For more information, see <a href="https://docs.aws.amazon.com/lexv2/latest/dg/how-languages.html"> Supported Languages </a>.',
        }),
      ]),
    ),
    errors: Type.Optional(
      Type.Intersect([
        FailedCustomVocabularyItemsSchema,
        Type.Any({
          description:
            'A list of custom vocabulary items that failed to create during the operation. The reason for the error is contained within each error object.',
        }),
      ]),
    ),
    resources: Type.Optional(
      Type.Intersect([
        CustomVocabularyItemsSchema,
        Type.Any({
          description:
            'A list of custom vocabulary items that were successfully created during the operation.',
        }),
      ]),
    ),
  },
  { ref: 'BatchCreateCustomVocabularyItemResponse' },
)

export type BatchCreateCustomVocabularyItemResponse = Static<
  typeof BatchCreateCustomVocabularyItemResponseSchema
>

export const NewCustomVocabularyItemSchema = Type.Object(
  {
    phrase: Type.Intersect([
      PhraseSchema,
      Type.Any({
        description:
          'The unique phrase for the new custom vocabulary item from the custom vocabulary list.',
      }),
    ]),
    weight: Type.Optional(
      Type.Intersect([
        WeightSchema,
        Type.Any({
          description:
            'The weight assigned to the new custom vocabulary item from the custom vocabulary list.',
        }),
      ]),
    ),
    displayAs: Type.Optional(
      Type.Intersect([
        PhraseSchema,
        Type.Any({
          description:
            'The display as value assigned to the new custom vocabulary item from the custom vocabulary list.',
        }),
      ]),
    ),
  },
  {
    ref: 'NewCustomVocabularyItem',
    description: 'The new custom vocabulary item from the custom vocabulary list.',
  },
)

export type NewCustomVocabularyItem = Static<typeof NewCustomVocabularyItemSchema>

export const ThrottlingExceptionSchema = Type.Any({ ref: 'ThrottlingException' })

export type ThrottlingException = Static<typeof ThrottlingExceptionSchema>

export const ServiceQuotaExceededExceptionSchema = Type.Any({
  ref: 'ServiceQuotaExceededException',
})

export type ServiceQuotaExceededException = Static<typeof ServiceQuotaExceededExceptionSchema>

export const ValidationExceptionSchema = Type.Any({ ref: 'ValidationException' })

export type ValidationException = Static<typeof ValidationExceptionSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const InternalServerExceptionSchema = Type.Any({ ref: 'InternalServerException' })

export type InternalServerException = Static<typeof InternalServerExceptionSchema>

export const BatchDeleteCustomVocabularyItemResponseSchema = Type.Object(
  {
    botId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description: 'The identifier of the bot associated with this custom vocabulary.',
        }),
      ]),
    ),
    botVersion: Type.Optional(
      Type.Intersect([
        BotVersionSchema,
        Type.Any({
          description:
            'The identifier of the version of the bot associated with this custom vocabulary.',
        }),
      ]),
    ),
    localeId: Type.Optional(
      Type.Intersect([
        LocaleIdSchema,
        Type.Any({
          description:
            'The identifier of the language and locale where this custom vocabulary is used. The string must match one of the supported locales. For more information, see Supported languages (https://docs.aws.amazon.com/lexv2/latest/dg/how-languages.html).',
        }),
      ]),
    ),
    errors: Type.Optional(
      Type.Intersect([
        FailedCustomVocabularyItemsSchema,
        Type.Any({
          description:
            'A list of custom vocabulary items that failed to delete during the operation. The reason for the error is contained within each error object.',
        }),
      ]),
    ),
    resources: Type.Optional(
      Type.Intersect([
        CustomVocabularyItemsSchema,
        Type.Any({
          description:
            'A list of custom vocabulary items that were successfully deleted during the operation.',
        }),
      ]),
    ),
  },
  { ref: 'BatchDeleteCustomVocabularyItemResponse' },
)

export type BatchDeleteCustomVocabularyItemResponse = Static<
  typeof BatchDeleteCustomVocabularyItemResponseSchema
>

export const CustomVocabularyEntryIdSchema = Type.Object(
  {
    itemId: Type.Intersect([
      ItemIdSchema,
      Type.Any({ description: 'The unique item identifier for the custom vocabulary items.' }),
    ]),
  },
  {
    ref: 'CustomVocabularyEntryId',
    description: 'The unique entry identifier for the custom vocabulary items.',
  },
)

export type CustomVocabularyEntryId = Static<typeof CustomVocabularyEntryIdSchema>

export const BatchUpdateCustomVocabularyItemResponseSchema = Type.Object(
  {
    botId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description: 'The identifier of the bot associated with this custom vocabulary.',
        }),
      ]),
    ),
    botVersion: Type.Optional(
      Type.Intersect([
        BotVersionSchema,
        Type.Any({
          description:
            'The identifier of the version of the bot associated with this custom vocabulary.',
        }),
      ]),
    ),
    localeId: Type.Optional(
      Type.Intersect([
        LocaleIdSchema,
        Type.Any({
          description:
            'The identifier of the language and locale where this custom vocabulary is used. The string must match one of the supported locales. For more information, see <a href="https://docs.aws.amazon.com/lexv2/latest/dg/how-languages.html"> Supported Languages </a>.',
        }),
      ]),
    ),
    errors: Type.Optional(
      Type.Intersect([
        FailedCustomVocabularyItemsSchema,
        Type.Any({
          description:
            'A list of custom vocabulary items that failed to update during the operation. The reason for the error is contained within each error object.',
        }),
      ]),
    ),
    resources: Type.Optional(
      Type.Intersect([
        CustomVocabularyItemsSchema,
        Type.Any({
          description:
            'A list of custom vocabulary items that were successfully updated during the operation.',
        }),
      ]),
    ),
  },
  { ref: 'BatchUpdateCustomVocabularyItemResponse' },
)

export type BatchUpdateCustomVocabularyItemResponse = Static<
  typeof BatchUpdateCustomVocabularyItemResponseSchema
>

export const DraftBotVersionSchema = Type.String({
  ref: 'DraftBotVersion',
  pattern: '^DRAFT$',
  minLength: 5,
  maxLength: 5,
})

export type DraftBotVersion = Static<typeof DraftBotVersionSchema>

export const BotLocaleStatusSchema = Type.Union(
  [
    Type.Literal('Creating'),
    Type.Literal('Building'),
    Type.Literal('Built'),
    Type.Literal('ReadyExpressTesting'),
    Type.Literal('Failed'),
    Type.Literal('Deleting'),
    Type.Literal('NotBuilt'),
    Type.Literal('Importing'),
    Type.Literal('Processing'),
  ],
  { ref: 'BotLocaleStatus' },
)

export type BotLocaleStatus = Static<typeof BotLocaleStatusSchema>

export const TimestampSchema = Type.String({ ref: 'Timestamp', format: 'date-time' })

export type Timestamp = Static<typeof TimestampSchema>

export const BuildBotLocaleResponseSchema = Type.Object(
  {
    botId: Type.Optional(
      Type.Intersect([IdSchema, Type.Any({ description: 'The identifier of the specified bot.' })]),
    ),
    botVersion: Type.Optional(
      Type.Intersect([
        DraftBotVersionSchema,
        Type.Any({
          description:
            'The version of the bot that was built. This is only the draft version of the bot.',
        }),
      ]),
    ),
    localeId: Type.Optional(
      Type.Intersect([
        LocaleIdSchema,
        Type.Any({
          description: 'The language and locale specified of where the bot can be used.',
        }),
      ]),
    ),
    botLocaleStatus: Type.Optional(
      Type.Intersect([
        BotLocaleStatusSchema,
        Type.Any({
          description:
            "The bot's build status. When the status is <code>ReadyExpressTesting</code> you can test the bot using the utterances defined for the intents and slot types. When the status is <code>Built</code>, the bot is ready for use and can be tested using any utterance.",
        }),
      ]),
    ),
    lastBuildSubmittedDateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'A timestamp indicating the date and time that the bot was last built for this locale.',
        }),
      ]),
    ),
  },
  { ref: 'BuildBotLocaleResponse' },
)

export type BuildBotLocaleResponse = Static<typeof BuildBotLocaleResponseSchema>

export const PreconditionFailedExceptionSchema = Type.Any({ ref: 'PreconditionFailedException' })

export type PreconditionFailedException = Static<typeof PreconditionFailedExceptionSchema>

export const ConflictExceptionSchema = Type.Any({ ref: 'ConflictException' })

export type ConflictException = Static<typeof ConflictExceptionSchema>

export const NameSchema = Type.String({
  ref: 'Name',
  pattern: '^([0-9a-zA-Z][_-]?)+$',
  minLength: 1,
  maxLength: 100,
})

export type Name = Static<typeof NameSchema>

export const DescriptionSchema = Type.String({ ref: 'Description', minLength: 0, maxLength: 200 })

export type Description = Static<typeof DescriptionSchema>

export const RoleArnSchema = Type.String({
  ref: 'RoleArn',
  pattern: '^arn:aws:iam::[0-9]{12}:role/.*$',
  minLength: 32,
  maxLength: 2048,
})

export type RoleArn = Static<typeof RoleArnSchema>

export const ChildDirectedSchema = Type.Boolean({ ref: 'ChildDirected' })

export type ChildDirected = Static<typeof ChildDirectedSchema>

export const DataPrivacySchema = Type.Object(
  {
    childDirected: Type.Intersect([
      ChildDirectedSchema,
      Type.Any({
        description:
          'For each Amazon Lex bot created with the Amazon Lex Model Building Service, you must specify whether your use of Amazon Lex is related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to the Children\'s Online Privacy Protection Act (COPPA) by specifying <code>true</code> or <code>false</code> in the <code>childDirected</code> field. By specifying <code>true</code> in the <code>childDirected</code> field, you confirm that your use of Amazon Lex <b>is</b> related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA. By specifying <code>false</code> in the <code>childDirected</code> field, you confirm that your use of Amazon Lex <b>is not</b> related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA. You may not specify a default value for the <code>childDirected</code> field that does not accurately reflect whether your use of Amazon Lex is related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA. If your use of Amazon Lex relates to a website, program, or other application that is directed in whole or in part, to children under age 13, you must obtain any required verifiable parental consent under COPPA. For information regarding the use of Amazon Lex in connection with websites, programs, or other applications that are directed or targeted, in whole or in part, to children under age 13, see the <a href="https://aws.amazon.com/lex/faqs#data-security">Amazon Lex FAQ</a>.',
      }),
    ]),
  },
  {
    ref: 'DataPrivacy',
    description:
      'By default, data stored by Amazon Lex is encrypted. The <code>DataPrivacy</code> structure provides settings that determine how Amazon Lex handles special cases of securing the data for your bot. ',
  },
)

export type DataPrivacy = Static<typeof DataPrivacySchema>

export const SessionTTLSchema = Type.Integer({ ref: 'SessionTTL', minimum: 60, maximum: 86400 })

export type SessionTTL = Static<typeof SessionTTLSchema>

export const BotStatusSchema = Type.Union(
  [
    Type.Literal('Creating'),
    Type.Literal('Available'),
    Type.Literal('Inactive'),
    Type.Literal('Deleting'),
    Type.Literal('Failed'),
    Type.Literal('Versioning'),
    Type.Literal('Importing'),
    Type.Literal('Updating'),
  ],
  { ref: 'BotStatus' },
)

export type BotStatus = Static<typeof BotStatusSchema>

export const TagValueSchema = Type.String({ ref: 'TagValue', minLength: 0, maxLength: 256 })

export type TagValue = Static<typeof TagValueSchema>

export const TagMapSchema = Type.Record(Type.String(), TagValueSchema, {
  ref: 'TagMap',
  minProperties: 0,
  maxProperties: 200,
})

export type TagMap = Static<typeof TagMapSchema>

export const BotTypeSchema = Type.Union([Type.Literal('Bot'), Type.Literal('BotNetwork')], {
  ref: 'BotType',
})

export type BotType = Static<typeof BotTypeSchema>

export const BotAliasIdSchema = Type.String({
  ref: 'BotAliasId',
  pattern: '^(\\bTSTALIASID\\b|[0-9a-zA-Z]+)$',
  minLength: 10,
  maxLength: 10,
})

export type BotAliasId = Static<typeof BotAliasIdSchema>

export const BotAliasNameSchema = Type.String({
  ref: 'BotAliasName',
  pattern: '^(\\bAmazonLexTestAlias\\b|[0-9a-zA-Z][_-]?)+$',
  minLength: 1,
  maxLength: 100,
})

export type BotAliasName = Static<typeof BotAliasNameSchema>

export const BotMemberSchema = Type.Object(
  {
    botMemberId: Type.Intersect([
      IdSchema,
      Type.Any({ description: 'The unique ID of a bot that is a member of this network of bots.' }),
    ]),
    botMemberName: Type.Intersect([
      NameSchema,
      Type.Any({
        description: 'The unique name of a bot that is a member of this network of bots.',
      }),
    ]),
    botMemberAliasId: Type.Intersect([
      BotAliasIdSchema,
      Type.Any({ description: 'The alias ID of a bot that is a member of this network of bots.' }),
    ]),
    botMemberAliasName: Type.Intersect([
      BotAliasNameSchema,
      Type.Any({
        description: 'The alias name of a bot that is a member of this network of bots.',
      }),
    ]),
    botMemberVersion: Type.Intersect([
      BotVersionSchema,
      Type.Any({ description: 'The version of a bot that is a member of this network of bots.' }),
    ]),
  },
  { ref: 'BotMember', description: 'A bot that is a member of a network of bots.' },
)

export type BotMember = Static<typeof BotMemberSchema>

export const BotMembersSchema = Type.Array(BotMemberSchema, {
  ref: 'BotMembers',
  minItems: 0,
  maxItems: 10,
})

export type BotMembers = Static<typeof BotMembersSchema>

export const CreateBotResponseSchema = Type.Object(
  {
    botId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description:
            'A unique identifier for a particular bot. You use this to identify the bot when you call other Amazon Lex API operations.',
        }),
      ]),
    ),
    botName: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name specified for the bot.' })]),
    ),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The description specified for the bot.' }),
      ]),
    ),
    roleArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({ description: 'The IAM role specified for the bot.' }),
      ]),
    ),
    dataPrivacy: Type.Optional(
      Type.Intersect([
        DataPrivacySchema,
        Type.Any({ description: 'The data privacy settings specified for the bot.' }),
      ]),
    ),
    idleSessionTTLInSeconds: Type.Optional(
      Type.Intersect([
        SessionTTLSchema,
        Type.Any({ description: 'The session idle time specified for the bot.' }),
      ]),
    ),
    botStatus: Type.Optional(
      Type.Intersect([
        BotStatusSchema,
        Type.Any({
          description:
            'Shows the current status of the bot. The bot is first in the <code>Creating</code> status. Once the bot is read for use, it changes to the <code>Available</code> status. After the bot is created, you can use the <code>DRAFT</code> version of the bot.',
        }),
      ]),
    ),
    creationDateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'A timestamp indicating the date and time that the bot was created.',
        }),
      ]),
    ),
    botTags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: 'A list of tags associated with the bot.' }),
      ]),
    ),
    testBotAliasTags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: 'A list of tags associated with the test alias for the bot.' }),
      ]),
    ),
    botType: Type.Optional(
      Type.Intersect([
        BotTypeSchema,
        Type.Any({ description: 'The type of a bot that was created.' }),
      ]),
    ),
    botMembers: Type.Optional(
      Type.Intersect([
        BotMembersSchema,
        Type.Any({ description: 'The list of bots in a network that was created.' }),
      ]),
    ),
  },
  { ref: 'CreateBotResponse' },
)

export type CreateBotResponse = Static<typeof CreateBotResponseSchema>

export const NumericalBotVersionSchema = Type.String({
  ref: 'NumericalBotVersion',
  pattern: '^[0-9]+$',
  minLength: 1,
  maxLength: 5,
})

export type NumericalBotVersion = Static<typeof NumericalBotVersionSchema>

export const BooleanSchema = Type.Boolean({ ref: 'Boolean' })

export type Boolean = Static<typeof BooleanSchema>

export const LambdaARNSchema = Type.String({
  ref: 'LambdaARN',
  pattern:
    'arn:aws:lambda:[a-z]+-[a-z]+-[0-9]:[0-9]{12}:function:[a-zA-Z0-9-_]+(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})?(:[a-zA-Z0-9-_]+)?',
  minLength: 20,
  maxLength: 2048,
})

export type LambdaARN = Static<typeof LambdaARNSchema>

export const CodeHookInterfaceVersionSchema = Type.String({
  ref: 'CodeHookInterfaceVersion',
  minLength: 1,
  maxLength: 5,
})

export type CodeHookInterfaceVersion = Static<typeof CodeHookInterfaceVersionSchema>

export const LambdaCodeHookSchema = Type.Object(
  {
    lambdaARN: Type.Intersect([
      LambdaARNSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the Lambda function.' }),
    ]),
    codeHookInterfaceVersion: Type.Intersect([
      CodeHookInterfaceVersionSchema,
      Type.Any({
        description:
          'The version of the request-response that you want Amazon Lex to use to invoke your Lambda function.',
      }),
    ]),
  },
  {
    ref: 'LambdaCodeHook',
    description:
      "Specifies a Lambda function that verifies requests to a bot or fulfills the user's request to a bot.",
  },
)

export type LambdaCodeHook = Static<typeof LambdaCodeHookSchema>

export const CodeHookSpecificationSchema = Type.Object(
  { lambdaCodeHook: LambdaCodeHookSchema },
  {
    ref: 'CodeHookSpecification',
    description:
      'Contains information about code hooks that Amazon Lex calls during a conversation.',
  },
)

export type CodeHookSpecification = Static<typeof CodeHookSpecificationSchema>

export const BotAliasLocaleSettingsSchema = Type.Object(
  {
    enabled: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          "Determines whether the locale is enabled for the bot. If the value is <code>false</code>, the locale isn't available for use.",
      }),
    ]),
    codeHookSpecification: Type.Optional(
      Type.Intersect([
        CodeHookSpecificationSchema,
        Type.Any({
          description: 'Specifies the Lambda function that should be used in the locale.',
        }),
      ]),
    ),
  },
  {
    ref: 'BotAliasLocaleSettings',
    description:
      "Specifies settings that are unique to a locale. For example, you can use different Lambda function depending on the bot's locale.",
  },
)

export type BotAliasLocaleSettings = Static<typeof BotAliasLocaleSettingsSchema>

export const BotAliasLocaleSettingsMapSchema = Type.Record(
  Type.String(),
  BotAliasLocaleSettingsSchema,
  { ref: 'BotAliasLocaleSettingsMap', minProperties: 1 },
)

export type BotAliasLocaleSettingsMap = Static<typeof BotAliasLocaleSettingsMapSchema>

export const CloudWatchLogGroupArnSchema = Type.String({
  ref: 'CloudWatchLogGroupArn',
  pattern:
    '^arn:[\\w\\-]+:logs:[\\w\\-]+:[\\d]{12}:log-group:[\\.\\-_/#A-Za-z0-9]{1,512}(?::\\*)?$',
  minLength: 1,
  maxLength: 2048,
})

export type CloudWatchLogGroupArn = Static<typeof CloudWatchLogGroupArnSchema>

export const LogPrefixSchema = Type.String({ ref: 'LogPrefix', maxLength: 1024 })

export type LogPrefix = Static<typeof LogPrefixSchema>

export const CloudWatchLogGroupLogDestinationSchema = Type.Object(
  {
    cloudWatchLogGroupArn: Type.Intersect([
      CloudWatchLogGroupArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the log group where text and metadata logs are delivered.',
      }),
    ]),
    logPrefix: Type.Intersect([
      LogPrefixSchema,
      Type.Any({
        description: 'The prefix of the log stream name within the log group that you specified ',
      }),
    ]),
  },
  {
    ref: 'CloudWatchLogGroupLogDestination',
    description:
      'The Amazon CloudWatch Logs log group where the text and metadata logs are delivered. The log group must exist before you enable logging.',
  },
)

export type CloudWatchLogGroupLogDestination = Static<typeof CloudWatchLogGroupLogDestinationSchema>

export const TextLogDestinationSchema = Type.Object(
  {
    cloudWatch: Type.Intersect([
      CloudWatchLogGroupLogDestinationSchema,
      Type.Any({
        description:
          'Defines the Amazon CloudWatch Logs log group where text and metadata logs are delivered.',
      }),
    ]),
  },
  {
    ref: 'TextLogDestination',
    description:
      'Defines the Amazon CloudWatch Logs destination log group for conversation text logs.',
  },
)

export type TextLogDestination = Static<typeof TextLogDestinationSchema>

export const TextLogSettingSchema = Type.Object(
  {
    enabled: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description: 'Determines whether conversation logs should be stored for an alias.',
      }),
    ]),
    destination: TextLogDestinationSchema,
  },
  { ref: 'TextLogSetting', description: 'Defines settings to enable text conversation logs.' },
)

export type TextLogSetting = Static<typeof TextLogSettingSchema>

export const TextLogSettingsListSchema = Type.Array(TextLogSettingSchema, {
  ref: 'TextLogSettingsList',
  minItems: 1,
  maxItems: 1,
})

export type TextLogSettingsList = Static<typeof TextLogSettingsListSchema>

export const KmsKeyArnSchema = Type.String({
  ref: 'KmsKeyArn',
  pattern:
    '^arn:[\\w\\-]+:kms:[\\w\\-]+:[\\d]{12}:(?:key\\/[\\w\\-]+|alias\\/[a-zA-Z0-9:\\/_\\-]{1,256})$',
  minLength: 20,
  maxLength: 2048,
})

export type KmsKeyArn = Static<typeof KmsKeyArnSchema>

export const S3BucketArnSchema = Type.String({
  ref: 'S3BucketArn',
  pattern: '^arn:[\\w\\-]+:s3:::[a-z0-9][\\.\\-a-z0-9]{1,61}[a-z0-9]$',
  minLength: 1,
  maxLength: 2048,
})

export type S3BucketArn = Static<typeof S3BucketArnSchema>

export const S3BucketLogDestinationSchema = Type.Object(
  {
    kmsKeyArn: Type.Optional(
      Type.Intersect([
        KmsKeyArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of an AWS Key Management Service (KMS) key for encrypting audio log files stored in an S3 bucket.',
        }),
      ]),
    ),
    s3BucketArn: Type.Intersect([
      S3BucketArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of an Amazon S3 bucket where audio log files are stored.',
      }),
    ]),
    logPrefix: Type.Intersect([
      LogPrefixSchema,
      Type.Any({ description: 'The S3 prefix to assign to audio log files.' }),
    ]),
  },
  {
    ref: 'S3BucketLogDestination',
    description: 'Specifies an Amazon S3 bucket for logging audio conversations',
  },
)

export type S3BucketLogDestination = Static<typeof S3BucketLogDestinationSchema>

export const AudioLogDestinationSchema = Type.Object(
  {
    s3Bucket: Type.Intersect([
      S3BucketLogDestinationSchema,
      Type.Any({
        description:
          'The Amazon S3 bucket where the audio log files are stored. The IAM role specified in the <code>roleArn</code> parameter of the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_CreateBot.html">CreateBot</a> operation must have permission to write to this bucket.',
      }),
    ]),
  },
  {
    ref: 'AudioLogDestination',
    description:
      'The location of audio log files collected when conversation logging is enabled for a bot.',
  },
)

export type AudioLogDestination = Static<typeof AudioLogDestinationSchema>

export const AudioLogSettingSchema = Type.Object(
  {
    enabled: Type.Intersect([
      BooleanSchema,
      Type.Any({ description: 'Determines whether audio logging in enabled for the bot.' }),
    ]),
    destination: AudioLogDestinationSchema,
  },
  {
    ref: 'AudioLogSetting',
    description:
      'Settings for logging audio of conversations between Amazon Lex and a user. You specify whether to log audio and the Amazon S3 bucket where the audio file is stored.',
  },
)

export type AudioLogSetting = Static<typeof AudioLogSettingSchema>

export const AudioLogSettingsListSchema = Type.Array(AudioLogSettingSchema, {
  ref: 'AudioLogSettingsList',
  minItems: 1,
  maxItems: 1,
})

export type AudioLogSettingsList = Static<typeof AudioLogSettingsListSchema>

export const ConversationLogSettingsSchema = Type.Object(
  {
    textLogSettings: Type.Optional(
      Type.Intersect([
        TextLogSettingsListSchema,
        Type.Any({
          description: 'The Amazon CloudWatch Logs settings for logging text and metadata.',
        }),
      ]),
    ),
    audioLogSettings: Type.Optional(
      Type.Intersect([
        AudioLogSettingsListSchema,
        Type.Any({ description: 'The Amazon S3 settings for logging audio to an S3 bucket.' }),
      ]),
    ),
  },
  {
    ref: 'ConversationLogSettings',
    description:
      'Configures conversation logging that saves audio, text, and metadata for the conversations with your users.',
  },
)

export type ConversationLogSettings = Static<typeof ConversationLogSettingsSchema>

export const SentimentAnalysisSettingsSchema = Type.Object(
  {
    detectSentiment: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          'Sets whether Amazon Lex uses Amazon Comprehend to detect the sentiment of user utterances.',
      }),
    ]),
  },
  {
    ref: 'SentimentAnalysisSettings',
    description:
      'Determines whether Amazon Lex will use Amazon Comprehend to detect the sentiment of user utterances.',
  },
)

export type SentimentAnalysisSettings = Static<typeof SentimentAnalysisSettingsSchema>

export const BotAliasStatusSchema = Type.Union(
  [
    Type.Literal('Creating'),
    Type.Literal('Available'),
    Type.Literal('Deleting'),
    Type.Literal('Failed'),
  ],
  { ref: 'BotAliasStatus' },
)

export type BotAliasStatus = Static<typeof BotAliasStatusSchema>

export const CreateBotAliasResponseSchema = Type.Object(
  {
    botAliasId: Type.Optional(
      Type.Intersect([
        BotAliasIdSchema,
        Type.Any({ description: 'The unique identifier of the bot alias.' }),
      ]),
    ),
    botAliasName: Type.Optional(
      Type.Intersect([
        NameSchema,
        Type.Any({ description: 'The name specified for the bot alias.' }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The description specified for the bot alias.' }),
      ]),
    ),
    botVersion: Type.Optional(
      Type.Intersect([
        NumericalBotVersionSchema,
        Type.Any({ description: 'The version of the bot associated with this alias.' }),
      ]),
    ),
    botAliasLocaleSettings: Type.Optional(
      Type.Intersect([
        BotAliasLocaleSettingsMapSchema,
        Type.Any({ description: 'Configuration information for a specific locale.' }),
      ]),
    ),
    conversationLogSettings: Type.Optional(
      Type.Intersect([
        ConversationLogSettingsSchema,
        Type.Any({ description: 'The conversation log settings specified for the alias.' }),
      ]),
    ),
    sentimentAnalysisSettings: Type.Optional(SentimentAnalysisSettingsSchema),
    botAliasStatus: Type.Optional(
      Type.Intersect([
        BotAliasStatusSchema,
        Type.Any({
          description:
            'The current status of the alias. The alias is first put into the <code>Creating</code> state. When the alias is ready to be used, it is put into the <code>Available</code> state. You can use the <code>DescribeBotAlias</code> operation to get the current state of an alias.',
        }),
      ]),
    ),
    botId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({ description: 'The unique identifier of the bot that this alias applies to.' }),
      ]),
    ),
    creationDateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'A Unix timestamp indicating the date and time that the bot alias was created.',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: 'A list of tags associated with the bot alias.' }),
      ]),
    ),
  },
  { ref: 'CreateBotAliasResponse' },
)

export type CreateBotAliasResponse = Static<typeof CreateBotAliasResponseSchema>

export const LocaleNameSchema = Type.String({ ref: 'LocaleName' })

export type LocaleName = Static<typeof LocaleNameSchema>

export const ConfidenceThresholdSchema = Type.Number({
  ref: 'ConfidenceThreshold',
  minimum: 0,
  maximum: 1,
})

export type ConfidenceThreshold = Static<typeof ConfidenceThresholdSchema>

export const VoiceIdSchema = Type.String({ ref: 'VoiceId' })

export type VoiceId = Static<typeof VoiceIdSchema>

export const VoiceEngineSchema = Type.Union([Type.Literal('standard'), Type.Literal('neural')], {
  ref: 'VoiceEngine',
})

export type VoiceEngine = Static<typeof VoiceEngineSchema>

export const VoiceSettingsSchema = Type.Object(
  {
    voiceId: Type.Intersect([
      VoiceIdSchema,
      Type.Any({ description: 'The identifier of the Amazon Polly voice to use.' }),
    ]),
    engine: Type.Optional(
      Type.Intersect([
        VoiceEngineSchema,
        Type.Any({
          description:
            '<p>Indicates the type of Amazon Polly voice that Amazon Lex should use for voice interaction with the user. For more information, see the <a href="https://docs.aws.amazon.com/polly/latest/dg/API_SynthesizeSpeech.html#polly-SynthesizeSpeech-request-Engine"> <code>engine</code> parameter of the <code>SynthesizeSpeech</code> operation</a> in the <i>Amazon Polly developer guide</i>.</p> <p>If you do not specify a value, the default is <code>standard</code>.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'VoiceSettings',
    description: 'Defines settings for using an Amazon Polly voice to communicate with a user.',
  },
)

export type VoiceSettings = Static<typeof VoiceSettingsSchema>

export const CreateBotLocaleResponseSchema = Type.Object(
  {
    botId: Type.Optional(
      Type.Intersect([IdSchema, Type.Any({ description: 'The specified bot identifier.' })]),
    ),
    botVersion: Type.Optional(
      Type.Intersect([
        DraftBotVersionSchema,
        Type.Any({ description: 'The specified bot version.' }),
      ]),
    ),
    localeName: Type.Optional(
      Type.Intersect([LocaleNameSchema, Type.Any({ description: 'The specified locale name.' })]),
    ),
    localeId: Type.Optional(
      Type.Intersect([
        LocaleIdSchema,
        Type.Any({ description: 'The specified locale identifier.' }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The specified description of the bot locale.' }),
      ]),
    ),
    nluIntentConfidenceThreshold: Type.Optional(
      Type.Intersect([
        ConfidenceThresholdSchema,
        Type.Any({
          description:
            'The specified confidence threshold for inserting the <code>AMAZON.FallbackIntent</code> and <code>AMAZON.KendraSearchIntent</code> intents.',
        }),
      ]),
    ),
    voiceSettings: Type.Optional(
      Type.Intersect([
        VoiceSettingsSchema,
        Type.Any({
          description:
            'The Amazon Polly voice ID that Amazon Lex uses for voice interaction with the user.',
        }),
      ]),
    ),
    botLocaleStatus: Type.Optional(
      Type.Intersect([
        BotLocaleStatusSchema,
        Type.Any({
          description:
            "<p>The status of the bot.</p> <p>When the status is <code>Creating</code> the bot locale is being configured. When the status is <code>Building</code> Amazon Lex is building the bot for testing and use.</p> <p>If the status of the bot is <code>ReadyExpressTesting</code>, you can test the bot using the exact utterances specified in the bots' intents. When the bot is ready for full testing or to run, the status is <code>Built</code>.</p> <p>If there was a problem with building the bot, the status is <code>Failed</code>. If the bot was saved but not built, the status is <code>NotBuilt</code>.</p>",
        }),
      ]),
    ),
    creationDateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'A timestamp specifying the date and time that the bot locale was created.',
        }),
      ]),
    ),
  },
  { ref: 'CreateBotLocaleResponse' },
)

export type CreateBotLocaleResponse = Static<typeof CreateBotLocaleResponseSchema>

export const BotVersionLocaleDetailsSchema = Type.Object(
  {
    sourceBotVersion: Type.Intersect([
      BotVersionSchema,
      Type.Any({ description: 'The version of a bot used for a bot locale.' }),
    ]),
  },
  { ref: 'BotVersionLocaleDetails', description: 'The version of a bot used for a bot locale.' },
)

export type BotVersionLocaleDetails = Static<typeof BotVersionLocaleDetailsSchema>

export const BotVersionLocaleSpecificationSchema = Type.Record(
  Type.String(),
  BotVersionLocaleDetailsSchema,
  { ref: 'BotVersionLocaleSpecification', minProperties: 1 },
)

export type BotVersionLocaleSpecification = Static<typeof BotVersionLocaleSpecificationSchema>

export const CreateBotVersionResponseSchema = Type.Object(
  {
    botId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({ description: 'The bot identifier specified in the request.' }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The description of the version specified in the request.' }),
      ]),
    ),
    botVersion: Type.Optional(
      Type.Intersect([
        NumericalBotVersionSchema,
        Type.Any({ description: 'The version number assigned to the version.' }),
      ]),
    ),
    botVersionLocaleSpecification: Type.Optional(
      Type.Intersect([
        BotVersionLocaleSpecificationSchema,
        Type.Any({ description: 'The source versions used for each locale in the new version.' }),
      ]),
    ),
    botStatus: Type.Optional(
      Type.Intersect([
        BotStatusSchema,
        Type.Any({
          description:
            "When you send a request to create or update a bot, Amazon Lex sets the status response element to <code>Creating</code>. After Amazon Lex builds the bot, it sets status to <code>Available</code>. If Amazon Lex can't build the bot, it sets status to <code>Failed</code>.",
        }),
      ]),
    ),
    creationDateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'A timestamp of the date and time that the version was created.' }),
      ]),
    ),
  },
  { ref: 'CreateBotVersionResponse' },
)

export type CreateBotVersionResponse = Static<typeof CreateBotVersionResponseSchema>

export const BotExportSpecificationSchema = Type.Object(
  {
    botId: Type.Intersect([
      IdSchema,
      Type.Any({ description: 'The identifier of the bot assigned by Amazon Lex.' }),
    ]),
    botVersion: Type.Intersect([
      BotVersionSchema,
      Type.Any({
        description:
          'The version of the bot that was exported. This will be either <code>DRAFT</code> or the version number.',
      }),
    ]),
  },
  {
    ref: 'BotExportSpecification',
    description: 'Provides the identity of a the bot that was exported.',
  },
)

export type BotExportSpecification = Static<typeof BotExportSpecificationSchema>

export const BotLocaleExportSpecificationSchema = Type.Object(
  {
    botId: Type.Intersect([
      IdSchema,
      Type.Any({ description: 'The identifier of the bot to create the locale for.' }),
    ]),
    botVersion: Type.Intersect([
      BotVersionSchema,
      Type.Any({ description: 'The version of the bot to export.' }),
    ]),
    localeId: Type.Intersect([
      LocaleIdSchema,
      Type.Any({
        description:
          'The identifier of the language and locale to export. The string must match one of the locales in the bot.',
      }),
    ]),
  },
  {
    ref: 'BotLocaleExportSpecification',
    description: 'Provides the bot locale parameters required for exporting a bot locale.',
  },
)

export type BotLocaleExportSpecification = Static<typeof BotLocaleExportSpecificationSchema>

export const CustomVocabularyExportSpecificationSchema = Type.Object(
  {
    botId: Type.Intersect([
      IdSchema,
      Type.Any({
        description: 'The identifier of the bot that contains the custom vocabulary to export.',
      }),
    ]),
    botVersion: Type.Intersect([
      BotVersionSchema,
      Type.Any({
        description: 'The version of the bot that contains the custom vocabulary to export.',
      }),
    ]),
    localeId: Type.Intersect([
      LocaleIdSchema,
      Type.Any({
        description: 'The locale of the bot that contains the custom vocabulary to export.',
      }),
    ]),
  },
  {
    ref: 'CustomVocabularyExportSpecification',
    description: 'Provides the parameters required for exporting a custom vocabulary.',
  },
)

export type CustomVocabularyExportSpecification = Static<
  typeof CustomVocabularyExportSpecificationSchema
>

export const ExportResourceSpecificationSchema = Type.Object(
  {
    botExportSpecification: Type.Optional(
      Type.Intersect([
        BotExportSpecificationSchema,
        Type.Any({ description: 'Parameters for exporting a bot.' }),
      ]),
    ),
    botLocaleExportSpecification: Type.Optional(
      Type.Intersect([
        BotLocaleExportSpecificationSchema,
        Type.Any({ description: 'Parameters for exporting a bot locale.' }),
      ]),
    ),
    customVocabularyExportSpecification: Type.Optional(
      Type.Intersect([
        CustomVocabularyExportSpecificationSchema,
        Type.Any({ description: 'The parameters required to export a custom vocabulary.' }),
      ]),
    ),
  },
  {
    ref: 'ExportResourceSpecification',
    description:
      'Provides information about the bot or bot locale that you want to export. You can specify the <code>botExportSpecification</code> or the <code>botLocaleExportSpecification</code>, but not both.',
  },
)

export type ExportResourceSpecification = Static<typeof ExportResourceSpecificationSchema>

export const ImportExportFileFormatSchema = Type.Union(
  [Type.Literal('LexJson'), Type.Literal('TSV')],
  { ref: 'ImportExportFileFormat' },
)

export type ImportExportFileFormat = Static<typeof ImportExportFileFormatSchema>

export const ExportStatusSchema = Type.Union(
  [
    Type.Literal('InProgress'),
    Type.Literal('Completed'),
    Type.Literal('Failed'),
    Type.Literal('Deleting'),
  ],
  { ref: 'ExportStatus' },
)

export type ExportStatus = Static<typeof ExportStatusSchema>

export const CreateExportResponseSchema = Type.Object(
  {
    exportId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({ description: 'An identifier for a specific request to create an export.' }),
      ]),
    ),
    resourceSpecification: Type.Optional(
      Type.Intersect([
        ExportResourceSpecificationSchema,
        Type.Any({
          description:
            'A description of the type of resource that was exported, either a bot or a bot locale.',
        }),
      ]),
    ),
    fileFormat: Type.Optional(
      Type.Intersect([
        ImportExportFileFormatSchema,
        Type.Any({
          description: 'The file format used for the bot or bot locale definition files.',
        }),
      ]),
    ),
    exportStatus: Type.Optional(
      Type.Intersect([
        ExportStatusSchema,
        Type.Any({
          description:
            'The status of the export. When the status is <code>Completed</code>, you can use the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_DescribeExport.html">DescribeExport</a> operation to get the pre-signed S3 URL link to your exported bot or bot locale.',
        }),
      ]),
    ),
    creationDateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The date and time that the request to export a bot was created.',
        }),
      ]),
    ),
  },
  { ref: 'CreateExportResponse' },
)

export type CreateExportResponse = Static<typeof CreateExportResponseSchema>

export const IntentSignatureSchema = Type.String({ ref: 'IntentSignature' })

export type IntentSignature = Static<typeof IntentSignatureSchema>

export const UtteranceSchema = Type.String({ ref: 'Utterance' })

export type Utterance = Static<typeof UtteranceSchema>

export const SampleUtteranceSchema = Type.Object(
  {
    utterance: Type.Intersect([
      UtteranceSchema,
      Type.Any({
        description:
          'The sample utterance that Amazon Lex uses to build its machine-learning model to recognize intents.',
      }),
    ]),
  },
  {
    ref: 'SampleUtterance',
    description:
      'A sample utterance that invokes an intent or respond to a slot elicitation prompt.',
  },
)

export type SampleUtterance = Static<typeof SampleUtteranceSchema>

export const SampleUtterancesListSchema = Type.Array(SampleUtteranceSchema, {
  ref: 'SampleUtterancesList',
})

export type SampleUtterancesList = Static<typeof SampleUtterancesListSchema>

export const DialogCodeHookSettingsSchema = Type.Object(
  {
    enabled: Type.Intersect([
      BooleanSchema,
      Type.Any({ description: 'Enables the dialog code hook so that it processes user requests.' }),
    ]),
  },
  {
    ref: 'DialogCodeHookSettings',
    description:
      'Settings that determine the Lambda function that Amazon Lex uses for processing user responses.',
  },
)

export type DialogCodeHookSettings = Static<typeof DialogCodeHookSettingsSchema>

export const PlainTextMessageValueSchema = Type.String({
  ref: 'PlainTextMessageValue',
  minLength: 1,
  maxLength: 1000,
})

export type PlainTextMessageValue = Static<typeof PlainTextMessageValueSchema>

export const PlainTextMessageSchema = Type.Object(
  {
    value: Type.Intersect([
      PlainTextMessageValueSchema,
      Type.Any({ description: 'The message to send to the user.' }),
    ]),
  },
  { ref: 'PlainTextMessage', description: 'Defines an ASCII text message to send to the user.' },
)

export type PlainTextMessage = Static<typeof PlainTextMessageSchema>

export const CustomPayloadValueSchema = Type.String({
  ref: 'CustomPayloadValue',
  minLength: 1,
  maxLength: 1000,
})

export type CustomPayloadValue = Static<typeof CustomPayloadValueSchema>

export const CustomPayloadSchema = Type.Object(
  {
    value: Type.Intersect([
      CustomPayloadValueSchema,
      Type.Any({ description: 'The string that is sent to your application.' }),
    ]),
  },
  {
    ref: 'CustomPayload',
    description:
      'A custom response string that Amazon Lex sends to your application. You define the content and structure the string.',
  },
)

export type CustomPayload = Static<typeof CustomPayloadSchema>

export const SSMLMessageValueSchema = Type.String({
  ref: 'SSMLMessageValue',
  minLength: 1,
  maxLength: 1000,
})

export type SSMLMessageValue = Static<typeof SSMLMessageValueSchema>

export const SSMLMessageSchema = Type.Object(
  {
    value: Type.Intersect([
      SSMLMessageValueSchema,
      Type.Any({ description: 'The SSML text that defines the prompt.' }),
    ]),
  },
  { ref: 'SSMLMessage', description: 'Defines a Speech Synthesis Markup Language (SSML) prompt.' },
)

export type SSMLMessage = Static<typeof SSMLMessageSchema>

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
      Type.Any({
        description:
          'The text that appears on the button. Use this to tell the user what value is returned when they choose this button.',
      }),
    ]),
    value: Type.Intersect([
      ButtonValueSchema,
      Type.Any({
        description:
          'The value returned to Amazon Lex when the user chooses this button. This must be one of the slot values configured for the slot.',
      }),
    ]),
  },
  {
    ref: 'Button',
    description:
      'Describes a button to use on a response card used to gather slot values from a user.',
  },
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
    plainTextMessage: Type.Optional(
      Type.Intersect([
        PlainTextMessageSchema,
        Type.Any({ description: 'A message in plain text format.' }),
      ]),
    ),
    customPayload: Type.Optional(
      Type.Intersect([
        CustomPayloadSchema,
        Type.Any({
          description: 'A message in a custom format defined by the client application.',
        }),
      ]),
    ),
    ssmlMessage: Type.Optional(
      Type.Intersect([
        SSMLMessageSchema,
        Type.Any({ description: 'A message in Speech Synthesis Markup Language (SSML).' }),
      ]),
    ),
    imageResponseCard: Type.Optional(
      Type.Intersect([
        ImageResponseCardSchema,
        Type.Any({
          description:
            'A message that defines a response card that the client application can show to the user.',
        }),
      ]),
    ),
  },
  { ref: 'Message', description: "The object that provides message text and it's type." },
)

export type Message = Static<typeof MessageSchema>

export const MessageVariationsListSchema = Type.Array(MessageSchema, {
  ref: 'MessageVariationsList',
  minItems: 0,
  maxItems: 2,
})

export type MessageVariationsList = Static<typeof MessageVariationsListSchema>

export const MessageGroupSchema = Type.Object(
  {
    message: Type.Intersect([
      MessageSchema,
      Type.Any({ description: 'The primary message that Amazon Lex should send to the user.' }),
    ]),
    variations: Type.Optional(
      Type.Intersect([
        MessageVariationsListSchema,
        Type.Any({
          description:
            'Message variations to send to the user. When variations are defined, Amazon Lex chooses the primary message or one of the variations to send to the user.',
        }),
      ]),
    ),
  },
  {
    ref: 'MessageGroup',
    description: 'Provides one or more messages that Amazon Lex should send to the user.',
  },
)

export type MessageGroup = Static<typeof MessageGroupSchema>

export const MessageGroupsListSchema = Type.Array(MessageGroupSchema, {
  ref: 'MessageGroupsList',
  minItems: 1,
  maxItems: 5,
})

export type MessageGroupsList = Static<typeof MessageGroupsListSchema>

export const BoxedBooleanSchema = Type.Boolean({ ref: 'BoxedBoolean' })

export type BoxedBoolean = Static<typeof BoxedBooleanSchema>

export const ResponseSpecificationSchema = Type.Object(
  {
    messageGroups: Type.Intersect([
      MessageGroupsListSchema,
      Type.Any({
        description:
          'A collection of responses that Amazon Lex can send to the user. Amazon Lex chooses the actual response to send at runtime.',
      }),
    ]),
    allowInterrupt: Type.Optional(
      Type.Intersect([
        BoxedBooleanSchema,
        Type.Any({
          description:
            'Indicates whether the user can interrupt a speech response from Amazon Lex.',
        }),
      ]),
    ),
  },
  {
    ref: 'ResponseSpecification',
    description:
      'Specifies a list of message groups that Amazon Lex uses to respond the user input.',
  },
)

export type ResponseSpecification = Static<typeof ResponseSpecificationSchema>

export const DialogActionTypeSchema = Type.Union(
  [
    Type.Literal('ElicitIntent'),
    Type.Literal('StartIntent'),
    Type.Literal('ElicitSlot'),
    Type.Literal('EvaluateConditional'),
    Type.Literal('InvokeDialogCodeHook'),
    Type.Literal('ConfirmIntent'),
    Type.Literal('FulfillIntent'),
    Type.Literal('CloseIntent'),
    Type.Literal('EndConversation'),
  ],
  { ref: 'DialogActionType' },
)

export type DialogActionType = Static<typeof DialogActionTypeSchema>

export const DialogActionSchema = Type.Object(
  {
    type: Type.Intersect([
      DialogActionTypeSchema,
      Type.Any({ description: 'The action that the bot should execute. ' }),
    ]),
    slotToElicit: Type.Optional(
      Type.Intersect([
        NameSchema,
        Type.Any({
          description:
            'If the dialog action is <code>ElicitSlot</code>, defines the slot to elicit from the user.',
        }),
      ]),
    ),
    suppressNextMessage: Type.Optional(
      Type.Intersect([
        BoxedBooleanSchema,
        Type.Any({ description: 'When true the next message for the intent is not used.' }),
      ]),
    ),
  },
  {
    ref: 'DialogAction',
    description:
      ' Defines the action that the bot executes at runtime when the conversation reaches this step.',
  },
)

export type DialogAction = Static<typeof DialogActionSchema>

export const NonEmptyStringSchema = Type.String({ ref: 'NonEmptyString', minLength: 1 })

export type NonEmptyString = Static<typeof NonEmptyStringSchema>

export const SlotValueSchema = Type.Object(
  {
    interpretedValue: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            'The value that Amazon Lex determines for the slot. The actual value depends on the setting of the value selection strategy for the bot. You can choose to use the value entered by the user, or you can have Amazon Lex choose the first value in the <code>resolvedValues</code> list.',
        }),
      ]),
    ),
  },
  { ref: 'SlotValue', description: 'The value to set in a slot.' },
)

export type SlotValue = Static<typeof SlotValueSchema>

export const SlotValueOverrideSchema = Type.Cyclic(
  {
    SlotValuesSchema: Type.Array(Type.Ref('SlotValueOverrideSchema')),
    SlotValueOverrideSchema: Type.Object(
      {
        value: Type.Optional(
          Type.Intersect([
            SlotValueSchema,
            Type.Any({ description: 'The current value of the slot.' }),
          ]),
        ),
        values: Type.Optional(
          Type.Intersect([
            Type.Ref('SlotValuesSchema'),
            Type.Any({
              description:
                'A list of one or more values that the user provided for the slot. For example, for a slot that elicits pizza toppings, the values might be "pepperoni" and "pineapple."',
            }),
          ]),
        ),
      },
      {
        description:
          'The slot values that Amazon Lex uses when it sets slot values in a dialog step.',
      },
    ),
  },
  'SlotValueOverrideSchema',
  { ref: 'SlotValueOverride' },
)

export type SlotValueOverride = Static<typeof SlotValueOverrideSchema>

export const SlotValuesSchema = Type.Cyclic(
  {
    SlotValueOverrideSchema: Type.Object(
      {
        value: Type.Optional(
          Type.Intersect([
            SlotValueSchema,
            Type.Any({ description: 'The current value of the slot.' }),
          ]),
        ),
        values: Type.Optional(
          Type.Intersect([
            Type.Ref('SlotValuesSchema'),
            Type.Any({
              description:
                'A list of one or more values that the user provided for the slot. For example, for a slot that elicits pizza toppings, the values might be "pepperoni" and "pineapple."',
            }),
          ]),
        ),
      },
      {
        description:
          'The slot values that Amazon Lex uses when it sets slot values in a dialog step.',
      },
    ),
    SlotValuesSchema: Type.Array(Type.Ref('SlotValueOverrideSchema')),
  },
  'SlotValuesSchema',
  { ref: 'SlotValues' },
)

export type SlotValues = Static<typeof SlotValuesSchema>

export const SlotValueOverrideMapSchema = Type.Record(Type.String(), SlotValueOverrideSchema, {
  ref: 'SlotValueOverrideMap',
})

export type SlotValueOverrideMap = Static<typeof SlotValueOverrideMapSchema>

export const IntentOverrideSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        NameSchema,
        Type.Any({
          description: "The name of the intent. Only required when you're switching intents.",
        }),
      ]),
    ),
    slots: Type.Optional(
      Type.Intersect([
        SlotValueOverrideMapSchema,
        Type.Any({
          description:
            "A map of all of the slot value overrides for the intent. The name of the slot maps to the value of the slot. Slots that are not included in the map aren't overridden.,",
        }),
      ]),
    ),
  },
  { ref: 'IntentOverride', description: 'Override settings to configure the intent state.' },
)

export type IntentOverride = Static<typeof IntentOverrideSchema>

export const StringSchema = Type.String({ ref: 'String' })

export type String = Static<typeof StringSchema>

export const StringMapSchema = Type.Record(Type.String(), StringSchema, { ref: 'StringMap' })

export type StringMap = Static<typeof StringMapSchema>

export const DialogStateSchema = Type.Object(
  {
    dialogAction: Type.Optional(DialogActionSchema),
    intent: Type.Optional(IntentOverrideSchema),
    sessionAttributes: Type.Optional(
      Type.Intersect([
        StringMapSchema,
        Type.Any({
          description:
            'Map of key/value pairs representing session-specific context information. It contains application information passed between Amazon Lex and a client application.',
        }),
      ]),
    ),
  },
  { ref: 'DialogState', description: 'The current state of the conversation with the user.' },
)

export type DialogState = Static<typeof DialogStateSchema>

export const ConditionExpressionSchema = Type.String({
  ref: 'ConditionExpression',
  minLength: 1,
  maxLength: 1024,
})

export type ConditionExpression = Static<typeof ConditionExpressionSchema>

export const ConditionSchema = Type.Object(
  {
    expressionString: Type.Intersect([
      ConditionExpressionSchema,
      Type.Any({ description: 'The expression string that is evaluated. ' }),
    ]),
  },
  { ref: 'Condition', description: 'Provides an expression that evaluates to true or false. ' },
)

export type Condition = Static<typeof ConditionSchema>

export const ConditionalBranchSchema = Type.Object(
  {
    name: Type.Intersect([NameSchema, Type.Any({ description: 'The name of the branch. ' })]),
    condition: Type.Intersect([
      ConditionSchema,
      Type.Any({
        description:
          "Contains the expression to evaluate. If the condition is true, the branch's actions are taken.",
      }),
    ]),
    nextStep: Type.Intersect([
      DialogStateSchema,
      Type.Any({ description: 'The next step in the conversation.' }),
    ]),
    response: Type.Optional(ResponseSpecificationSchema),
  },
  {
    ref: 'ConditionalBranch',
    description: 'A set of actions that Amazon Lex should run if the condition is matched.',
  },
)

export type ConditionalBranch = Static<typeof ConditionalBranchSchema>

export const ConditionalBranchesSchema = Type.Array(ConditionalBranchSchema, {
  ref: 'ConditionalBranches',
  minItems: 1,
  maxItems: 4,
})

export type ConditionalBranches = Static<typeof ConditionalBranchesSchema>

export const DefaultConditionalBranchSchema = Type.Object(
  {
    nextStep: Type.Optional(
      Type.Intersect([
        DialogStateSchema,
        Type.Any({ description: 'The next step in the conversation.' }),
      ]),
    ),
    response: Type.Optional(ResponseSpecificationSchema),
  },
  {
    ref: 'DefaultConditionalBranch',
    description:
      'A set of actions that Amazon Lex should run if none of the other conditions are met.',
  },
)

export type DefaultConditionalBranch = Static<typeof DefaultConditionalBranchSchema>

export const ConditionalSpecificationSchema = Type.Object(
  {
    active: Type.Intersect([
      BoxedBooleanSchema,
      Type.Any({
        description:
          'Determines whether a conditional branch is active. When <code>active</code> is false, the conditions are not evaluated.',
      }),
    ]),
    conditionalBranches: Type.Intersect([
      ConditionalBranchesSchema,
      Type.Any({
        description:
          'A list of conditional branches. A conditional branch is made up of a condition, a response and a next step. The response and next step are executed when the condition is true.',
      }),
    ]),
    defaultBranch: Type.Intersect([
      DefaultConditionalBranchSchema,
      Type.Any({
        description:
          'The conditional branch that should be followed when the conditions for other branches are not satisfied. A conditional branch is made up of a condition, a response and a next step.',
      }),
    ]),
  },
  {
    ref: 'ConditionalSpecification',
    description:
      'Provides a list of conditional branches. Branches are evaluated in the order that they are entered in the list. The first branch with a condition that evaluates to true is executed. The last branch in the list is the default branch. The default branch should not have any condition expression. The default branch is executed if no other branch has a matching condition.',
  },
)

export type ConditionalSpecification = Static<typeof ConditionalSpecificationSchema>

export const PostFulfillmentStatusSpecificationSchema = Type.Object(
  {
    successResponse: Type.Optional(ResponseSpecificationSchema),
    failureResponse: Type.Optional(ResponseSpecificationSchema),
    timeoutResponse: Type.Optional(ResponseSpecificationSchema),
    successNextStep: Type.Optional(
      Type.Intersect([
        DialogStateSchema,
        Type.Any({
          description:
            'Specifies the next step in the conversation that Amazon Lex invokes when the fulfillment code hook completes successfully.',
        }),
      ]),
    ),
    successConditional: Type.Optional(
      Type.Intersect([
        ConditionalSpecificationSchema,
        Type.Any({
          description:
            'A list of conditional branches to evaluate after the fulfillment code hook finishes successfully.',
        }),
      ]),
    ),
    failureNextStep: Type.Optional(
      Type.Intersect([
        DialogStateSchema,
        Type.Any({
          description:
            'Specifies the next step the bot runs after the fulfillment code hook throws an exception or returns with the <code>State</code> field of the <code>Intent</code> object set to <code>Failed</code>.',
        }),
      ]),
    ),
    failureConditional: Type.Optional(
      Type.Intersect([
        ConditionalSpecificationSchema,
        Type.Any({
          description:
            'A list of conditional branches to evaluate after the fulfillment code hook throws an exception or returns with the <code>State</code> field of the <code>Intent</code> object set to <code>Failed</code>.',
        }),
      ]),
    ),
    timeoutNextStep: Type.Optional(
      Type.Intersect([
        DialogStateSchema,
        Type.Any({
          description:
            'Specifies the next step that the bot runs when the fulfillment code hook times out.',
        }),
      ]),
    ),
    timeoutConditional: Type.Optional(
      Type.Intersect([
        ConditionalSpecificationSchema,
        Type.Any({
          description:
            'A list of conditional branches to evaluate if the fulfillment code hook times out.',
        }),
      ]),
    ),
  },
  {
    ref: 'PostFulfillmentStatusSpecification',
    description:
      'Provides a setting that determines whether the post-fulfillment response is sent to the user. For more information, see <a href="https://docs.aws.amazon.com/lexv2/latest/dg/streaming-progress.html#progress-complete">https://docs.aws.amazon.com/lexv2/latest/dg/streaming-progress.html#progress-complete</a> ',
  },
)

export type PostFulfillmentStatusSpecification = Static<
  typeof PostFulfillmentStatusSpecificationSchema
>

export const FulfillmentStartResponseDelaySchema = Type.Integer({
  ref: 'FulfillmentStartResponseDelay',
  minimum: 1,
  maximum: 900,
})

export type FulfillmentStartResponseDelay = Static<typeof FulfillmentStartResponseDelaySchema>

export const FulfillmentStartResponseSpecificationSchema = Type.Object(
  {
    delayInSeconds: Type.Intersect([
      FulfillmentStartResponseDelaySchema,
      Type.Any({
        description:
          "The delay between when the Lambda fulfillment function starts running and the start message is played. If the Lambda function returns before the delay is over, the start message isn't played.",
      }),
    ]),
    messageGroups: Type.Intersect([
      MessageGroupsListSchema,
      Type.Any({
        description:
          'One to 5 message groups that contain start messages. Amazon Lex chooses one of the messages to play to the user.',
      }),
    ]),
    allowInterrupt: Type.Optional(
      Type.Intersect([
        BoxedBooleanSchema,
        Type.Any({
          description:
            'Determines whether the user can interrupt the start message while it is playing.',
        }),
      ]),
    ),
  },
  {
    ref: 'FulfillmentStartResponseSpecification',
    description:
      'Provides settings for a message that is sent to the user when a fulfillment Lambda function starts running.',
  },
)

export type FulfillmentStartResponseSpecification = Static<
  typeof FulfillmentStartResponseSpecificationSchema
>

export const FulfillmentUpdateResponseFrequencySchema = Type.Integer({
  ref: 'FulfillmentUpdateResponseFrequency',
  minimum: 1,
  maximum: 900,
})

export type FulfillmentUpdateResponseFrequency = Static<
  typeof FulfillmentUpdateResponseFrequencySchema
>

export const FulfillmentUpdateResponseSpecificationSchema = Type.Object(
  {
    frequencyInSeconds: Type.Intersect([
      FulfillmentUpdateResponseFrequencySchema,
      Type.Any({
        description:
          'The frequency that a message is sent to the user. When the period ends, Amazon Lex chooses a message from the message groups and plays it to the user. If the fulfillment Lambda returns before the first period ends, an update message is not played to the user.',
      }),
    ]),
    messageGroups: Type.Intersect([
      MessageGroupsListSchema,
      Type.Any({
        description:
          'One to 5 message groups that contain update messages. Amazon Lex chooses one of the messages to play to the user.',
      }),
    ]),
    allowInterrupt: Type.Optional(
      Type.Intersect([
        BoxedBooleanSchema,
        Type.Any({
          description:
            'Determines whether the user can interrupt an update message while it is playing.',
        }),
      ]),
    ),
  },
  {
    ref: 'FulfillmentUpdateResponseSpecification',
    description:
      'Provides settings for a message that is sent periodically to the user while a fulfillment Lambda function is running.',
  },
)

export type FulfillmentUpdateResponseSpecification = Static<
  typeof FulfillmentUpdateResponseSpecificationSchema
>

export const FulfillmentTimeoutSchema = Type.Integer({
  ref: 'FulfillmentTimeout',
  minimum: 1,
  maximum: 900,
})

export type FulfillmentTimeout = Static<typeof FulfillmentTimeoutSchema>

export const FulfillmentUpdatesSpecificationSchema = Type.Object(
  {
    active: Type.Intersect([
      BoxedBooleanSchema,
      Type.Any({
        description:
          '<p>Determines whether fulfillment updates are sent to the user. When this field is true, updates are sent.</p> <p>If the <code>active</code> field is set to true, the <code>startResponse</code>, <code>updateResponse</code>, and <code>timeoutInSeconds</code> fields are required.</p>',
      }),
    ]),
    startResponse: Type.Optional(
      Type.Intersect([
        FulfillmentStartResponseSpecificationSchema,
        Type.Any({
          description:
            'Provides configuration information for the message sent to users when the fulfillment Lambda functions starts running.',
        }),
      ]),
    ),
    updateResponse: Type.Optional(
      Type.Intersect([
        FulfillmentUpdateResponseSpecificationSchema,
        Type.Any({
          description:
            'Provides configuration information for messages sent periodically to the user while the fulfillment Lambda function is running.',
        }),
      ]),
    ),
    timeoutInSeconds: Type.Optional(
      Type.Intersect([
        FulfillmentTimeoutSchema,
        Type.Any({
          description:
            'The length of time that the fulfillment Lambda function should run before it times out.',
        }),
      ]),
    ),
  },
  {
    ref: 'FulfillmentUpdatesSpecification',
    description:
      'Provides information for updating the user on the progress of fulfilling an intent.',
  },
)

export type FulfillmentUpdatesSpecification = Static<typeof FulfillmentUpdatesSpecificationSchema>

export const FulfillmentCodeHookSettingsSchema = Type.Object(
  {
    enabled: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          'Indicates whether a Lambda function should be invoked to fulfill a specific intent.',
      }),
    ]),
    postFulfillmentStatusSpecification: Type.Optional(
      Type.Intersect([
        PostFulfillmentStatusSpecificationSchema,
        Type.Any({
          description:
            'Provides settings for messages sent to the user for after the Lambda fulfillment function completes. Post-fulfillment messages can be sent for both streaming and non-streaming conversations.',
        }),
      ]),
    ),
    fulfillmentUpdatesSpecification: Type.Optional(
      Type.Intersect([
        FulfillmentUpdatesSpecificationSchema,
        Type.Any({
          description:
            'Provides settings for update messages sent to the user for long-running Lambda fulfillment functions. Fulfillment updates can be used only with streaming conversations.',
        }),
      ]),
    ),
    active: Type.Optional(
      Type.Intersect([
        BoxedBooleanSchema,
        Type.Any({
          description:
            "Determines whether the fulfillment code hook is used. When <code>active</code> is false, the code hook doesn't run.",
        }),
      ]),
    ),
  },
  {
    ref: 'FulfillmentCodeHookSettings',
    description: 'Determines if a Lambda function should be invoked for a specific intent.',
  },
)

export type FulfillmentCodeHookSettings = Static<typeof FulfillmentCodeHookSettingsSchema>

export const PromptMaxRetriesSchema = Type.Integer({
  ref: 'PromptMaxRetries',
  minimum: 0,
  maximum: 5,
})

export type PromptMaxRetries = Static<typeof PromptMaxRetriesSchema>

export const MessageSelectionStrategySchema = Type.Union(
  [Type.Literal('Random'), Type.Literal('Ordered')],
  { ref: 'MessageSelectionStrategy' },
)

export type MessageSelectionStrategy = Static<typeof MessageSelectionStrategySchema>

export const AllowedInputTypesSchema = Type.Object(
  {
    allowAudioInput: Type.Intersect([
      BoxedBooleanSchema,
      Type.Any({ description: 'Indicates whether audio input is allowed.' }),
    ]),
    allowDTMFInput: Type.Intersect([
      BoxedBooleanSchema,
      Type.Any({ description: 'Indicates whether DTMF input is allowed.' }),
    ]),
  },
  { ref: 'AllowedInputTypes', description: 'Specifies the allowed input types.' },
)

export type AllowedInputTypes = Static<typeof AllowedInputTypesSchema>

export const TimeInMilliSecondsSchema = Type.Integer({ ref: 'TimeInMilliSeconds', minimum: 1 })

export type TimeInMilliSeconds = Static<typeof TimeInMilliSecondsSchema>

export const AudioSpecificationSchema = Type.Object(
  {
    maxLengthMs: Type.Intersect([
      TimeInMilliSecondsSchema,
      Type.Any({
        description:
          'Time for how long Amazon Lex waits before speech input is truncated and the speech is returned to application.',
      }),
    ]),
    endTimeoutMs: Type.Intersect([
      TimeInMilliSecondsSchema,
      Type.Any({
        description:
          'Time for which a bot waits after the customer stops speaking to assume the utterance is finished.',
      }),
    ]),
  },
  { ref: 'AudioSpecification', description: 'Specifies the audio input specifications.' },
)

export type AudioSpecification = Static<typeof AudioSpecificationSchema>

export const MaxUtteranceDigitsSchema = Type.Integer({
  ref: 'MaxUtteranceDigits',
  minimum: 1,
  maximum: 1024,
})

export type MaxUtteranceDigits = Static<typeof MaxUtteranceDigitsSchema>

export const DTMFCharacterSchema = Type.String({ ref: 'DTMFCharacter', pattern: '^[A-D0-9#*]{1}$' })

export type DTMFCharacter = Static<typeof DTMFCharacterSchema>

export const DTMFSpecificationSchema = Type.Object(
  {
    maxLength: Type.Intersect([
      MaxUtteranceDigitsSchema,
      Type.Any({ description: 'The maximum number of DTMF digits allowed in an utterance.' }),
    ]),
    endTimeoutMs: Type.Intersect([
      TimeInMilliSecondsSchema,
      Type.Any({
        description:
          'How long the bot should wait after the last DTMF character input before assuming that the input has concluded.',
      }),
    ]),
    deletionCharacter: Type.Intersect([
      DTMFCharacterSchema,
      Type.Any({
        description:
          'The DTMF character that clears the accumulated DTMF digits and immediately ends the input.',
      }),
    ]),
    endCharacter: Type.Intersect([
      DTMFCharacterSchema,
      Type.Any({
        description:
          'The DTMF character that immediately ends input. If the user does not press this character, the input ends after the end timeout.',
      }),
    ]),
  },
  { ref: 'DTMFSpecification', description: 'Specifies the DTMF input specifications.' },
)

export type DTMFSpecification = Static<typeof DTMFSpecificationSchema>

export const AudioAndDTMFInputSpecificationSchema = Type.Object(
  {
    startTimeoutMs: Type.Intersect([
      TimeInMilliSecondsSchema,
      Type.Any({
        description:
          "Time for which a bot waits before assuming that the customer isn't going to speak or press a key. This timeout is shared between Audio and DTMF inputs.",
      }),
    ]),
    audioSpecification: Type.Optional(
      Type.Intersect([
        AudioSpecificationSchema,
        Type.Any({ description: 'Specifies the settings on audio input.' }),
      ]),
    ),
    dtmfSpecification: Type.Optional(
      Type.Intersect([
        DTMFSpecificationSchema,
        Type.Any({ description: 'Specifies the settings on DTMF input.' }),
      ]),
    ),
  },
  {
    ref: 'AudioAndDTMFInputSpecification',
    description: 'Specifies the audio and DTMF input specification.',
  },
)

export type AudioAndDTMFInputSpecification = Static<typeof AudioAndDTMFInputSpecificationSchema>

export const TextInputSpecificationSchema = Type.Object(
  {
    startTimeoutMs: Type.Intersect([
      TimeInMilliSecondsSchema,
      Type.Any({
        description: 'Time for which a bot waits before re-prompting a customer for text input.',
      }),
    ]),
  },
  { ref: 'TextInputSpecification', description: 'Specifies the text input specifications.' },
)

export type TextInputSpecification = Static<typeof TextInputSpecificationSchema>

export const PromptAttemptSpecificationSchema = Type.Object(
  {
    allowInterrupt: Type.Optional(
      Type.Intersect([
        BoxedBooleanSchema,
        Type.Any({
          description:
            'Indicates whether the user can interrupt a speech prompt attempt from the bot.',
        }),
      ]),
    ),
    allowedInputTypes: Type.Intersect([
      AllowedInputTypesSchema,
      Type.Any({ description: 'Indicates the allowed input types of the prompt attempt.' }),
    ]),
    audioAndDTMFInputSpecification: Type.Optional(
      Type.Intersect([
        AudioAndDTMFInputSpecificationSchema,
        Type.Any({ description: 'Specifies the settings on audio and DTMF input.' }),
      ]),
    ),
    textInputSpecification: Type.Optional(
      Type.Intersect([
        TextInputSpecificationSchema,
        Type.Any({ description: 'Specifies the settings on text input.' }),
      ]),
    ),
  },
  { ref: 'PromptAttemptSpecification', description: 'Specifies the settings on a prompt attempt.' },
)

export type PromptAttemptSpecification = Static<typeof PromptAttemptSpecificationSchema>

export const PromptAttemptsSpecificationMapSchema = Type.Record(
  Type.String(),
  PromptAttemptSpecificationSchema,
  { ref: 'PromptAttemptsSpecificationMap' },
)

export type PromptAttemptsSpecificationMap = Static<typeof PromptAttemptsSpecificationMapSchema>

export const PromptSpecificationSchema = Type.Object(
  {
    messageGroups: Type.Intersect([
      MessageGroupsListSchema,
      Type.Any({
        description:
          'A collection of messages that Amazon Lex can send to the user. Amazon Lex chooses the actual message to send at runtime.',
      }),
    ]),
    maxRetries: Type.Intersect([
      PromptMaxRetriesSchema,
      Type.Any({
        description:
          'The maximum number of times the bot tries to elicit a response from the user using this prompt.',
      }),
    ]),
    allowInterrupt: Type.Optional(
      Type.Intersect([
        BoxedBooleanSchema,
        Type.Any({
          description: 'Indicates whether the user can interrupt a speech prompt from the bot.',
        }),
      ]),
    ),
    messageSelectionStrategy: Type.Optional(
      Type.Intersect([
        MessageSelectionStrategySchema,
        Type.Any({
          description: 'Indicates how a message is selected from a message group among retries.',
        }),
      ]),
    ),
    promptAttemptsSpecification: Type.Optional(
      Type.Intersect([
        PromptAttemptsSpecificationMapSchema,
        Type.Any({ description: 'Specifies the advanced settings on each attempt of the prompt.' }),
      ]),
    ),
  },
  {
    ref: 'PromptSpecification',
    description:
      'Specifies a list of message groups that Amazon Lex sends to a user to elicit a response.',
  },
)

export type PromptSpecification = Static<typeof PromptSpecificationSchema>

export const PostDialogCodeHookInvocationSpecificationSchema = Type.Object(
  {
    successResponse: Type.Optional(ResponseSpecificationSchema),
    successNextStep: Type.Optional(
      Type.Intersect([
        DialogStateSchema,
        Type.Any({
          description:
            'Specifics the next step the bot runs after the dialog code hook finishes successfully. ',
        }),
      ]),
    ),
    successConditional: Type.Optional(
      Type.Intersect([
        ConditionalSpecificationSchema,
        Type.Any({
          description:
            'A list of conditional branches to evaluate after the dialog code hook finishes successfully.',
        }),
      ]),
    ),
    failureResponse: Type.Optional(ResponseSpecificationSchema),
    failureNextStep: Type.Optional(
      Type.Intersect([
        DialogStateSchema,
        Type.Any({
          description:
            'Specifies the next step the bot runs after the dialog code hook throws an exception or returns with the <code>State</code> field of the <code>Intent</code> object set to <code>Failed</code>.',
        }),
      ]),
    ),
    failureConditional: Type.Optional(
      Type.Intersect([
        ConditionalSpecificationSchema,
        Type.Any({
          description:
            'A list of conditional branches to evaluate after the dialog code hook throws an exception or returns with the <code>State</code> field of the <code>Intent</code> object set to <code>Failed</code>.',
        }),
      ]),
    ),
    timeoutResponse: Type.Optional(ResponseSpecificationSchema),
    timeoutNextStep: Type.Optional(
      Type.Intersect([
        DialogStateSchema,
        Type.Any({
          description: 'Specifies the next step that the bot runs when the code hook times out.',
        }),
      ]),
    ),
    timeoutConditional: Type.Optional(
      Type.Intersect([
        ConditionalSpecificationSchema,
        Type.Any({
          description: 'A list of conditional branches to evaluate if the code hook times out.',
        }),
      ]),
    ),
  },
  {
    ref: 'PostDialogCodeHookInvocationSpecification',
    description: 'Specifies next steps to run after the dialog code hook finishes.',
  },
)

export type PostDialogCodeHookInvocationSpecification = Static<
  typeof PostDialogCodeHookInvocationSpecificationSchema
>

export const DialogCodeHookInvocationSettingSchema = Type.Object(
  {
    enableCodeHookInvocation: Type.Intersect([
      BoxedBooleanSchema,
      Type.Any({
        description: 'Indicates whether a Lambda function should be invoked for the dialog.',
      }),
    ]),
    active: Type.Intersect([
      BoxedBooleanSchema,
      Type.Any({
        description: 'Determines whether a dialog code hook is used when the intent is activated.',
      }),
    ]),
    invocationLabel: Type.Optional(
      Type.Intersect([
        NameSchema,
        Type.Any({
          description:
            'A label that indicates the dialog step from which the dialog code hook is happening.',
        }),
      ]),
    ),
    postCodeHookSpecification: Type.Intersect([
      PostDialogCodeHookInvocationSpecificationSchema,
      Type.Any({
        description:
          'Contains the responses and actions that Amazon Lex takes after the Lambda function is complete.',
      }),
    ]),
  },
  {
    ref: 'DialogCodeHookInvocationSetting',
    description:
      ' Settings that specify the dialog code hook that is called by Amazon Lex at a step of the conversation. ',
  },
)

export type DialogCodeHookInvocationSetting = Static<typeof DialogCodeHookInvocationSettingSchema>

export const ElicitationCodeHookInvocationSettingSchema = Type.Object(
  {
    enableCodeHookInvocation: Type.Intersect([
      BoxedBooleanSchema,
      Type.Any({
        description: 'Indicates whether a Lambda function should be invoked for the dialog.',
      }),
    ]),
    invocationLabel: Type.Optional(
      Type.Intersect([
        NameSchema,
        Type.Any({
          description:
            'A label that indicates the dialog step from which the dialog code hook is happening.',
        }),
      ]),
    ),
  },
  {
    ref: 'ElicitationCodeHookInvocationSetting',
    description:
      'Settings that specify the dialog code hook that is called by Amazon Lex between eliciting slot values.',
  },
)

export type ElicitationCodeHookInvocationSetting = Static<
  typeof ElicitationCodeHookInvocationSettingSchema
>

export const IntentConfirmationSettingSchema = Type.Object(
  {
    promptSpecification: Type.Intersect([
      PromptSpecificationSchema,
      Type.Any({
        description:
          '<p>Prompts the user to confirm the intent. This question should have a yes or no answer.</p> <p>Amazon Lex uses this prompt to ensure that the user acknowledges that the intent is ready for fulfillment. For example, with the <code>OrderPizza</code> intent, you might want to confirm that the order is correct before placing it. For other intents, such as intents that simply respond to user questions, you might not need to ask the user for confirmation before providing the information. </p>',
      }),
    ]),
    declinationResponse: Type.Optional(
      Type.Intersect([
        ResponseSpecificationSchema,
        Type.Any({
          description:
            'When the user answers "no" to the question defined in <code>promptSpecification</code>, Amazon Lex responds with this response to acknowledge that the intent was canceled. ',
        }),
      ]),
    ),
    active: Type.Optional(
      Type.Intersect([
        BoxedBooleanSchema,
        Type.Any({
          description:
            "Specifies whether the intent's confirmation is sent to the user. When this field is false, confirmation and declination responses aren't sent. If the <code>active</code> field isn't specified, the default is true.",
        }),
      ]),
    ),
    confirmationResponse: Type.Optional(ResponseSpecificationSchema),
    confirmationNextStep: Type.Optional(
      Type.Intersect([
        DialogStateSchema,
        Type.Any({
          description:
            'Specifies the next step that the bot executes when the customer confirms the intent.',
        }),
      ]),
    ),
    confirmationConditional: Type.Optional(
      Type.Intersect([
        ConditionalSpecificationSchema,
        Type.Any({
          description: 'A list of conditional branches to evaluate after the intent is closed.',
        }),
      ]),
    ),
    declinationNextStep: Type.Optional(
      Type.Intersect([
        DialogStateSchema,
        Type.Any({
          description:
            'Specifies the next step that the bot executes when the customer declines the intent.',
        }),
      ]),
    ),
    declinationConditional: Type.Optional(
      Type.Intersect([
        ConditionalSpecificationSchema,
        Type.Any({
          description: 'A list of conditional branches to evaluate after the intent is declined.',
        }),
      ]),
    ),
    failureResponse: Type.Optional(ResponseSpecificationSchema),
    failureNextStep: Type.Optional(
      Type.Intersect([
        DialogStateSchema,
        Type.Any({
          description: 'The next step to take in the conversation if the confirmation step fails.',
        }),
      ]),
    ),
    failureConditional: Type.Optional(ConditionalSpecificationSchema),
    codeHook: Type.Optional(
      Type.Intersect([
        DialogCodeHookInvocationSettingSchema,
        Type.Any({
          description:
            "The <code>DialogCodeHookInvocationSetting</code> object associated with intent's confirmation step. The dialog code hook is triggered based on these invocation settings when the confirmation next step or declination next step or failure next step is <code>InvokeDialogCodeHook</code>. ",
        }),
      ]),
    ),
    elicitationCodeHook: Type.Optional(
      Type.Intersect([
        ElicitationCodeHookInvocationSettingSchema,
        Type.Any({
          description:
            'The <code>DialogCodeHookInvocationSetting</code> used when the code hook is invoked during confirmation prompt retries.',
        }),
      ]),
    ),
  },
  {
    ref: 'IntentConfirmationSetting',
    description:
      'Provides a prompt for making sure that the user is ready for the intent to be fulfilled.',
  },
)

export type IntentConfirmationSetting = Static<typeof IntentConfirmationSettingSchema>

export const IntentClosingSettingSchema = Type.Object(
  {
    closingResponse: Type.Optional(
      Type.Intersect([
        ResponseSpecificationSchema,
        Type.Any({
          description:
            'The response that Amazon Lex sends to the user when the intent is complete.',
        }),
      ]),
    ),
    active: Type.Optional(
      Type.Intersect([
        BoxedBooleanSchema,
        Type.Any({
          description:
            "Specifies whether an intent's closing response is used. When this field is false, the closing response isn't sent to the user. If the <code>active</code> field isn't specified, the default is true.",
        }),
      ]),
    ),
    nextStep: Type.Optional(
      Type.Intersect([
        DialogStateSchema,
        Type.Any({
          description:
            "Specifies the next step that the bot executes after playing the intent's closing response.",
        }),
      ]),
    ),
    conditional: Type.Optional(
      Type.Intersect([
        ConditionalSpecificationSchema,
        Type.Any({
          description:
            "A list of conditional branches associated with the intent's closing response. These branches are executed when the <code>nextStep</code> attribute is set to <code>EvalutateConditional</code>.",
        }),
      ]),
    ),
  },
  {
    ref: 'IntentClosingSetting',
    description:
      'Provides a statement the Amazon Lex conveys to the user when the intent is successfully fulfilled.',
  },
)

export type IntentClosingSetting = Static<typeof IntentClosingSettingSchema>

export const InputContextSchema = Type.Object(
  { name: Type.Intersect([NameSchema, Type.Any({ description: 'The name of the context.' })]) },
  {
    ref: 'InputContext',
    description:
      'The name of a context that must be active for an intent to be selected by Amazon Lex.',
  },
)

export type InputContext = Static<typeof InputContextSchema>

export const InputContextsListSchema = Type.Array(InputContextSchema, {
  ref: 'InputContextsList',
  minItems: 0,
  maxItems: 5,
})

export type InputContextsList = Static<typeof InputContextsListSchema>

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
      NameSchema,
      Type.Any({ description: 'The name of the output context.' }),
    ]),
    timeToLiveInSeconds: Type.Intersect([
      ContextTimeToLiveInSecondsSchema,
      Type.Any({
        description:
          'The amount of time, in seconds, that the output context should remain active. The time is figured from the first time the context is sent to the user.',
      }),
    ]),
    turnsToLive: Type.Intersect([
      ContextTurnsToLiveSchema,
      Type.Any({
        description:
          'The number of conversation turns that the output context should remain active. The number of turns is counted from the first time that the context is sent to the user.',
      }),
    ]),
  },
  {
    ref: 'OutputContext',
    description: 'Describes a session context that is activated when an intent is fulfilled.',
  },
)

export type OutputContext = Static<typeof OutputContextSchema>

export const OutputContextsListSchema = Type.Array(OutputContextSchema, {
  ref: 'OutputContextsList',
  minItems: 0,
  maxItems: 10,
})

export type OutputContextsList = Static<typeof OutputContextsListSchema>

export const KendraIndexArnSchema = Type.String({
  ref: 'KendraIndexArn',
  pattern: '^arn:aws:kendra:[a-z]+-[a-z]+-[0-9]:[0-9]{12}:index\\/[a-zA-Z0-9][a-zA-Z0-9_-]*$',
  minLength: 32,
  maxLength: 2048,
})

export type KendraIndexArn = Static<typeof KendraIndexArnSchema>

export const QueryFilterStringSchema = Type.String({
  ref: 'QueryFilterString',
  minLength: 1,
  maxLength: 5000,
})

export type QueryFilterString = Static<typeof QueryFilterStringSchema>

export const KendraConfigurationSchema = Type.Object(
  {
    kendraIndex: Type.Intersect([
      KendraIndexArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the Amazon Kendra index that you want the AMAZON.KendraSearchIntent intent to search. The index must be in the same account and Region as the Amazon Lex bot.',
      }),
    ]),
    queryFilterStringEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Determines whether the AMAZON.KendraSearchIntent intent uses a custom query string to query the Amazon Kendra index.',
        }),
      ]),
    ),
    queryFilterString: Type.Optional(
      Type.Intersect([
        QueryFilterStringSchema,
        Type.Any({
          description:
            'A query filter that Amazon Lex sends to Amazon Kendra to filter the response from a query. The filter is in the format defined by Amazon Kendra. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/filtering.html">Filtering queries</a>.',
        }),
      ]),
    ),
  },
  {
    ref: 'KendraConfiguration',
    description:
      "Provides configuration information for the AMAZON.KendraSearchIntent intent. When you use this intent, Amazon Lex searches the specified Amazon Kendra index and returns documents from the index that match the user's utterance.",
  },
)

export type KendraConfiguration = Static<typeof KendraConfigurationSchema>

export const InitialResponseSettingSchema = Type.Object(
  {
    initialResponse: Type.Optional(ResponseSpecificationSchema),
    nextStep: Type.Optional(
      Type.Intersect([
        DialogStateSchema,
        Type.Any({ description: 'The next step in the conversation.' }),
      ]),
    ),
    conditional: Type.Optional(ConditionalSpecificationSchema),
    codeHook: Type.Optional(DialogCodeHookInvocationSettingSchema),
  },
  {
    ref: 'InitialResponseSetting',
    description:
      'Configuration setting for a response sent to the user before Amazon Lex starts eliciting slots.',
  },
)

export type InitialResponseSetting = Static<typeof InitialResponseSettingSchema>

export const CreateIntentResponseSchema = Type.Object(
  {
    intentId: Type.Optional(
      Type.Intersect([IdSchema, Type.Any({ description: 'A unique identifier for the intent.' })]),
    ),
    intentName: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name specified for the intent.' })]),
    ),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The description specified for the intent.' }),
      ]),
    ),
    parentIntentSignature: Type.Optional(
      Type.Intersect([
        IntentSignatureSchema,
        Type.Any({ description: 'The signature of the parent intent specified for the intent.' }),
      ]),
    ),
    sampleUtterances: Type.Optional(
      Type.Intersect([
        SampleUtterancesListSchema,
        Type.Any({ description: 'The sample utterances specified for the intent.' }),
      ]),
    ),
    dialogCodeHook: Type.Optional(
      Type.Intersect([
        DialogCodeHookSettingsSchema,
        Type.Any({ description: 'The dialog Lambda function specified for the intent.' }),
      ]),
    ),
    fulfillmentCodeHook: Type.Optional(
      Type.Intersect([
        FulfillmentCodeHookSettingsSchema,
        Type.Any({ description: 'The fulfillment Lambda function specified for the intent.' }),
      ]),
    ),
    intentConfirmationSetting: Type.Optional(
      Type.Intersect([
        IntentConfirmationSettingSchema,
        Type.Any({ description: 'The confirmation setting specified for the intent.' }),
      ]),
    ),
    intentClosingSetting: Type.Optional(
      Type.Intersect([
        IntentClosingSettingSchema,
        Type.Any({ description: 'The closing setting specified for the intent.' }),
      ]),
    ),
    inputContexts: Type.Optional(
      Type.Intersect([
        InputContextsListSchema,
        Type.Any({ description: 'The list of input contexts specified for the intent.' }),
      ]),
    ),
    outputContexts: Type.Optional(
      Type.Intersect([
        OutputContextsListSchema,
        Type.Any({ description: 'The list of output contexts specified for the intent.' }),
      ]),
    ),
    kendraConfiguration: Type.Optional(
      Type.Intersect([
        KendraConfigurationSchema,
        Type.Any({
          description:
            'Configuration for searching a Amazon Kendra index specified for the intent.',
        }),
      ]),
    ),
    botId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({ description: 'The identifier of the bot associated with the intent.' }),
      ]),
    ),
    botVersion: Type.Optional(
      Type.Intersect([
        DraftBotVersionSchema,
        Type.Any({
          description: 'The identifier of the version of the bot associated with the intent.',
        }),
      ]),
    ),
    localeId: Type.Optional(
      Type.Intersect([
        LocaleIdSchema,
        Type.Any({ description: 'The locale that the intent is specified to use.' }),
      ]),
    ),
    creationDateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'A timestamp of the date and time that the intent was created.' }),
      ]),
    ),
    initialResponseSetting: Type.Optional(
      Type.Intersect([
        InitialResponseSettingSchema,
        Type.Any({
          description:
            'Configuration settings for the response that is sent to the user at the beginning of a conversation, before eliciting slot values.',
        }),
      ]),
    ),
  },
  { ref: 'CreateIntentResponse' },
)

export type CreateIntentResponse = Static<typeof CreateIntentResponseSchema>

export const AmazonResourceNameSchema = Type.String({
  ref: 'AmazonResourceName',
  minLength: 1,
  maxLength: 1011,
})

export type AmazonResourceName = Static<typeof AmazonResourceNameSchema>

export const RevisionIdSchema = Type.String({
  ref: 'RevisionId',
  pattern: '^[0-9]+$',
  minLength: 1,
  maxLength: 5,
})

export type RevisionId = Static<typeof RevisionIdSchema>

export const CreateResourcePolicyResponseSchema = Type.Object(
  {
    resourceArn: Type.Optional(
      Type.Intersect([
        AmazonResourceNameSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the bot or bot alias that the resource policy was attached to.',
        }),
      ]),
    ),
    revisionId: Type.Optional(
      Type.Intersect([
        RevisionIdSchema,
        Type.Any({
          description:
            'The current revision of the resource policy. Use the revision ID to make sure that you are updating the most current version of a resource policy when you add a policy statement to a resource, delete a resource, or update a resource.',
        }),
      ]),
    ),
  },
  { ref: 'CreateResourcePolicyResponse' },
)

export type CreateResourcePolicyResponse = Static<typeof CreateResourcePolicyResponseSchema>

export const CreateResourcePolicyStatementResponseSchema = Type.Object(
  {
    resourceArn: Type.Optional(
      Type.Intersect([
        AmazonResourceNameSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the bot or bot alias that the resource policy is attached to.',
        }),
      ]),
    ),
    revisionId: Type.Optional(
      Type.Intersect([
        RevisionIdSchema,
        Type.Any({
          description:
            'The current revision of the resource policy. Use the revision ID to make sure that you are updating the most current version of a resource policy when you add a policy statement to a resource, delete a resource, or update a resource.',
        }),
      ]),
    ),
  },
  { ref: 'CreateResourcePolicyStatementResponse' },
)

export type CreateResourcePolicyStatementResponse = Static<
  typeof CreateResourcePolicyStatementResponseSchema
>

export const ServicePrincipalSchema = Type.String({
  ref: 'ServicePrincipal',
  pattern: '^[0-9a-zA-Z_.]+$',
  minLength: 15,
  maxLength: 1024,
})

export type ServicePrincipal = Static<typeof ServicePrincipalSchema>

export const PrincipalArnSchema = Type.String({
  ref: 'PrincipalArn',
  pattern: '^arn:aws:iam::[0-9]{12}:(root|(user|role)/.*)$',
  minLength: 30,
  maxLength: 1024,
})

export type PrincipalArn = Static<typeof PrincipalArnSchema>

export const PrincipalSchema = Type.Object(
  {
    service: Type.Optional(
      Type.Intersect([
        ServicePrincipalSchema,
        Type.Any({
          description:
            'The name of the AWS service that should allowed or denied access to an Amazon Lex action.',
        }),
      ]),
    ),
    arn: Type.Optional(
      Type.Intersect([
        PrincipalArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the principal.' }),
      ]),
    ),
  },
  {
    ref: 'Principal',
    description:
      'The IAM principal that you allowing or denying access to an Amazon Lex action. You must provide a <code>service</code> or an <code>arn</code>, but not both in the same statement. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_principal.html"> AWS JSON policy elements: Principal </a>.',
  },
)

export type Principal = Static<typeof PrincipalSchema>

export const OperationSchema = Type.String({
  ref: 'Operation',
  pattern: 'lex:[a-zA-Z*]+$',
  minLength: 5,
  maxLength: 50,
})

export type Operation = Static<typeof OperationSchema>

export const ConditionValueSchema = Type.String({
  ref: 'ConditionValue',
  minLength: 1,
  maxLength: 1024,
})

export type ConditionValue = Static<typeof ConditionValueSchema>

export const ConditionKeyValueMapSchema = Type.Record(Type.String(), ConditionValueSchema, {
  ref: 'ConditionKeyValueMap',
  minProperties: 0,
  maxProperties: 10,
})

export type ConditionKeyValueMap = Static<typeof ConditionKeyValueMapSchema>

export const BuiltInOrCustomSlotTypeIdSchema = Type.String({
  ref: 'BuiltInOrCustomSlotTypeId',
  pattern: '^((AMAZON\\.)[a-zA-Z_]+?|[0-9a-zA-Z]+)$',
  minLength: 1,
  maxLength: 25,
})

export type BuiltInOrCustomSlotTypeId = Static<typeof BuiltInOrCustomSlotTypeIdSchema>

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
        description: "The default value to use when a user doesn't provide a value for a slot.",
      }),
    ]),
  },
  {
    ref: 'SlotDefaultValue',
    description:
      "Specifies the default value to use when a user doesn't provide a value for a slot.",
  },
)

export type SlotDefaultValue = Static<typeof SlotDefaultValueSchema>

export const SlotDefaultValueListSchema = Type.Array(SlotDefaultValueSchema, {
  ref: 'SlotDefaultValueList',
  minItems: 0,
  maxItems: 10,
})

export type SlotDefaultValueList = Static<typeof SlotDefaultValueListSchema>

export const SlotDefaultValueSpecificationSchema = Type.Object(
  {
    defaultValueList: Type.Intersect([
      SlotDefaultValueListSchema,
      Type.Any({
        description:
          'A list of default values. Amazon Lex chooses the default value to use in the order that they are presented in the list.',
      }),
    ]),
  },
  {
    ref: 'SlotDefaultValueSpecification',
    description:
      'Defines a list of values that Amazon Lex should use as the default value for a slot.',
  },
)

export type SlotDefaultValueSpecification = Static<typeof SlotDefaultValueSpecificationSchema>

export const SlotConstraintSchema = Type.Union(
  [Type.Literal('Required'), Type.Literal('Optional')],
  { ref: 'SlotConstraint' },
)

export type SlotConstraint = Static<typeof SlotConstraintSchema>

export const StillWaitingResponseFrequencySchema = Type.Integer({
  ref: 'StillWaitingResponseFrequency',
  minimum: 1,
  maximum: 300,
})

export type StillWaitingResponseFrequency = Static<typeof StillWaitingResponseFrequencySchema>

export const StillWaitingResponseTimeoutSchema = Type.Integer({
  ref: 'StillWaitingResponseTimeout',
  minimum: 1,
  maximum: 900,
})

export type StillWaitingResponseTimeout = Static<typeof StillWaitingResponseTimeoutSchema>

export const StillWaitingResponseSpecificationSchema = Type.Object(
  {
    messageGroups: Type.Intersect([
      MessageGroupsListSchema,
      Type.Any({
        description:
          'One or more message groups, each containing one or more messages, that define the prompts that Amazon Lex sends to the user.',
      }),
    ]),
    frequencyInSeconds: Type.Intersect([
      StillWaitingResponseFrequencySchema,
      Type.Any({
        description:
          'How often a message should be sent to the user. Minimum of 1 second, maximum of 5 minutes.',
      }),
    ]),
    timeoutInSeconds: Type.Intersect([
      StillWaitingResponseTimeoutSchema,
      Type.Any({
        description:
          'If Amazon Lex waits longer than this length of time for a response, it will stop sending messages.',
      }),
    ]),
    allowInterrupt: Type.Optional(
      Type.Intersect([
        BoxedBooleanSchema,
        Type.Any({
          description:
            'Indicates that the user can interrupt the response by speaking while the message is being played.',
        }),
      ]),
    ),
  },
  {
    ref: 'StillWaitingResponseSpecification',
    description:
      'Defines the messages that Amazon Lex sends to a user to remind them that the bot is waiting for a response.',
  },
)

export type StillWaitingResponseSpecification = Static<
  typeof StillWaitingResponseSpecificationSchema
>

export const WaitAndContinueSpecificationSchema = Type.Object(
  {
    waitingResponse: Type.Intersect([
      ResponseSpecificationSchema,
      Type.Any({
        description:
          'The response that Amazon Lex sends to indicate that the bot is waiting for the conversation to continue.',
      }),
    ]),
    continueResponse: Type.Intersect([
      ResponseSpecificationSchema,
      Type.Any({
        description:
          'The response that Amazon Lex sends to indicate that the bot is ready to continue the conversation.',
      }),
    ]),
    stillWaitingResponse: Type.Optional(
      Type.Intersect([
        StillWaitingResponseSpecificationSchema,
        Type.Any({
          description:
            'A response that Amazon Lex sends periodically to the user to indicate that the bot is still waiting for input from the user.',
        }),
      ]),
    ),
    active: Type.Optional(
      Type.Intersect([
        BoxedBooleanSchema,
        Type.Any({
          description:
            "Specifies whether the bot will wait for a user to respond. When this field is false, wait and continue responses for a slot aren't used. If the <code>active</code> field isn't specified, the default is true.",
        }),
      ]),
    ),
  },
  {
    ref: 'WaitAndContinueSpecification',
    description:
      'Specifies the prompts that Amazon Lex uses while a bot is waiting for customer input. ',
  },
)

export type WaitAndContinueSpecification = Static<typeof WaitAndContinueSpecificationSchema>

export const SlotCaptureSettingSchema = Type.Object(
  {
    captureResponse: Type.Optional(ResponseSpecificationSchema),
    captureNextStep: Type.Optional(
      Type.Intersect([
        DialogStateSchema,
        Type.Any({
          description:
            'Specifies the next step that the bot runs when the slot value is captured before the code hook times out.',
        }),
      ]),
    ),
    captureConditional: Type.Optional(
      Type.Intersect([
        ConditionalSpecificationSchema,
        Type.Any({
          description:
            'A list of conditional branches to evaluate after the slot value is captured.',
        }),
      ]),
    ),
    failureResponse: Type.Optional(ResponseSpecificationSchema),
    failureNextStep: Type.Optional(
      Type.Intersect([
        DialogStateSchema,
        Type.Any({
          description:
            'Specifies the next step that the bot runs when the slot value code is not recognized.',
        }),
      ]),
    ),
    failureConditional: Type.Optional(
      Type.Intersect([
        ConditionalSpecificationSchema,
        Type.Any({
          description:
            "A list of conditional branches to evaluate when the slot value isn't captured.",
        }),
      ]),
    ),
    codeHook: Type.Optional(
      Type.Intersect([
        DialogCodeHookInvocationSettingSchema,
        Type.Any({
          description: 'Code hook called after Amazon Lex successfully captures a slot value.',
        }),
      ]),
    ),
    elicitationCodeHook: Type.Optional(
      Type.Intersect([
        ElicitationCodeHookInvocationSettingSchema,
        Type.Any({ description: "Code hook called when Amazon Lex doesn't capture a slot value." }),
      ]),
    ),
  },
  {
    ref: 'SlotCaptureSetting',
    description: 'Settings used when Amazon Lex successfully captures a slot value from a user.',
  },
)

export type SlotCaptureSetting = Static<typeof SlotCaptureSettingSchema>

export const SlotValueElicitationSettingSchema = Type.Object(
  {
    defaultValueSpecification: Type.Optional(
      Type.Intersect([
        SlotDefaultValueSpecificationSchema,
        Type.Any({
          description:
            "A list of default values for a slot. Default values are used when Amazon Lex hasn't determined a value for a slot. You can specify default values from context variables, session attributes, and defined values.",
        }),
      ]),
    ),
    slotConstraint: Type.Intersect([
      SlotConstraintSchema,
      Type.Any({ description: 'Specifies whether the slot is required or optional.' }),
    ]),
    promptSpecification: Type.Optional(
      Type.Intersect([
        PromptSpecificationSchema,
        Type.Any({
          description: 'The prompt that Amazon Lex uses to elicit the slot value from the user.',
        }),
      ]),
    ),
    sampleUtterances: Type.Optional(
      Type.Intersect([
        SampleUtterancesListSchema,
        Type.Any({
          description:
            'If you know a specific pattern that users might respond to an Amazon Lex request for a slot value, you can provide those utterances to improve accuracy. This is optional. In most cases, Amazon Lex is capable of understanding user utterances.',
        }),
      ]),
    ),
    waitAndContinueSpecification: Type.Optional(WaitAndContinueSpecificationSchema),
    slotCaptureSetting: Type.Optional(
      Type.Intersect([
        SlotCaptureSettingSchema,
        Type.Any({
          description:
            'Specifies the settings that Amazon Lex uses when a slot value is successfully entered by a user.',
        }),
      ]),
    ),
  },
  {
    ref: 'SlotValueElicitationSetting',
    description:
      'Specifies the elicitation setting details for constituent sub slots of a composite slot.',
  },
)

export type SlotValueElicitationSetting = Static<typeof SlotValueElicitationSettingSchema>

export const ObfuscationSettingTypeSchema = Type.Union(
  [Type.Literal('None'), Type.Literal('DefaultObfuscation')],
  { ref: 'ObfuscationSettingType' },
)

export type ObfuscationSettingType = Static<typeof ObfuscationSettingTypeSchema>

export const ObfuscationSettingSchema = Type.Object(
  {
    obfuscationSettingType: Type.Intersect([
      ObfuscationSettingTypeSchema,
      Type.Any({
        description:
          'Value that determines whether Amazon Lex obscures slot values in conversation logs. The default is to obscure the values.',
      }),
    ]),
  },
  {
    ref: 'ObfuscationSetting',
    description: 'Determines whether Amazon Lex obscures slot values in conversation logs. ',
  },
)

export type ObfuscationSetting = Static<typeof ObfuscationSettingSchema>

export const MultipleValuesSettingSchema = Type.Object(
  {
    allowMultipleValues: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>Indicates whether a slot can return multiple values. When <code>true</code>, the slot may return more than one value in a response. When <code>false</code>, the slot returns only a single value.</p> <p>Multi-value slots are only available in the en-US locale. If you set this value to <code>true</code> in any other locale, Amazon Lex throws a <code>ValidationException</code>.</p> <p>If the <code>allowMutlipleValues</code> is not set, the default value is <code>false</code>.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'MultipleValuesSetting',
    description: 'Indicates whether a slot can return multiple values.',
  },
)

export type MultipleValuesSetting = Static<typeof MultipleValuesSettingSchema>

export const SubSlotExpressionSchema = Type.String({
  ref: 'SubSlotExpression',
  pattern: '[0-9A-Za-z_\\-\\s\\(\\)]+',
  minLength: 0,
  maxLength: 640,
})

export type SubSlotExpression = Static<typeof SubSlotExpressionSchema>

export const SubSlotValueElicitationSettingSchema = Type.Object(
  {
    defaultValueSpecification: Type.Optional(SlotDefaultValueSpecificationSchema),
    promptSpecification: PromptSpecificationSchema,
    sampleUtterances: Type.Optional(
      Type.Intersect([
        SampleUtterancesListSchema,
        Type.Any({
          description:
            'If you know a specific pattern that users might respond to an Amazon Lex request for a sub slot value, you can provide those utterances to improve accuracy. This is optional. In most cases Amazon Lex is capable of understanding user utterances. This is similar to <code>SampleUtterances</code> for slots.',
        }),
      ]),
    ),
    waitAndContinueSpecification: Type.Optional(WaitAndContinueSpecificationSchema),
  },
  {
    ref: 'SubSlotValueElicitationSetting',
    description:
      "<p>Subslot elicitation settings.</p> <p> <code>DefaultValueSpecification</code> is a list of default values for a constituent sub slot in a composite slot. Default values are used when Amazon Lex hasn't determined a value for a slot. You can specify default values from context variables, session attributes, and defined values. This is similar to <code>DefaultValueSpecification</code> for slots.</p> <p> <code>PromptSpecification</code> is the prompt that Amazon Lex uses to elicit the sub slot value from the user. This is similar to <code>PromptSpecification</code> for slots.</p>",
  },
)

export type SubSlotValueElicitationSetting = Static<typeof SubSlotValueElicitationSettingSchema>

export const SpecificationsSchema = Type.Object(
  {
    slotTypeId: Type.Intersect([
      BuiltInOrCustomSlotTypeIdSchema,
      Type.Any({ description: 'The unique identifier assigned to the slot type.' }),
    ]),
    valueElicitationSetting: Type.Intersect([
      SubSlotValueElicitationSettingSchema,
      Type.Any({
        description:
          'Specifies the elicitation setting details for constituent sub slots of a composite slot.',
      }),
    ]),
  },
  { ref: 'Specifications', description: 'Subslot specifications.' },
)

export type Specifications = Static<typeof SpecificationsSchema>

export const SubSlotSpecificationMapSchema = Type.Record(Type.String(), SpecificationsSchema, {
  ref: 'SubSlotSpecificationMap',
  minProperties: 0,
  maxProperties: 6,
})

export type SubSlotSpecificationMap = Static<typeof SubSlotSpecificationMapSchema>

export const SubSlotSettingSchema = Type.Object(
  {
    expression: Type.Optional(
      Type.Intersect([
        SubSlotExpressionSchema,
        Type.Any({
          description:
            'The expression text for defining the constituent sub slots in the composite slot using logical AND and OR operators.',
        }),
      ]),
    ),
    slotSpecifications: Type.Optional(
      Type.Intersect([
        SubSlotSpecificationMapSchema,
        Type.Any({
          description: 'Specifications for the constituent sub slots of a composite slot.',
        }),
      ]),
    ),
  },
  {
    ref: 'SubSlotSetting',
    description:
      'Specifications for the constituent sub slots and the expression for the composite slot.',
  },
)

export type SubSlotSetting = Static<typeof SubSlotSettingSchema>

export const CreateSlotResponseSchema = Type.Object(
  {
    slotId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description:
            'The unique identifier associated with the slot. Use this to identify the slot when you update or delete it.',
        }),
      ]),
    ),
    slotName: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name specified for the slot.' })]),
    ),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The description associated with the slot.' }),
      ]),
    ),
    slotTypeId: Type.Optional(
      Type.Intersect([
        BuiltInOrCustomSlotTypeIdSchema,
        Type.Any({
          description: 'The unique identifier of the slot type associated with this slot.',
        }),
      ]),
    ),
    valueElicitationSetting: Type.Optional(
      Type.Intersect([
        SlotValueElicitationSettingSchema,
        Type.Any({ description: 'The value elicitation settings specified for the slot.' }),
      ]),
    ),
    obfuscationSetting: Type.Optional(
      Type.Intersect([
        ObfuscationSettingSchema,
        Type.Any({
          description:
            'Indicates whether the slot is configured to obfuscate values in Amazon CloudWatch logs.',
        }),
      ]),
    ),
    botId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({ description: 'The unique identifier of the bot associated with the slot.' }),
      ]),
    ),
    botVersion: Type.Optional(
      Type.Intersect([
        DraftBotVersionSchema,
        Type.Any({ description: 'The version of the bot associated with the slot.' }),
      ]),
    ),
    localeId: Type.Optional(
      Type.Intersect([
        LocaleIdSchema,
        Type.Any({ description: 'The language and local specified for the slot.' }),
      ]),
    ),
    intentId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({ description: 'The unique identifier of the intent associated with the slot.' }),
      ]),
    ),
    creationDateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The timestamp of the date and time that the slot was created.' }),
      ]),
    ),
    multipleValuesSetting: Type.Optional(
      Type.Intersect([
        MultipleValuesSettingSchema,
        Type.Any({
          description: 'Indicates whether the slot returns multiple values in one response.',
        }),
      ]),
    ),
    subSlotSetting: Type.Optional(
      Type.Intersect([
        SubSlotSettingSchema,
        Type.Any({
          description:
            'Specifications for the constituent sub slots and the expression for the composite slot.',
        }),
      ]),
    ),
  },
  { ref: 'CreateSlotResponse' },
)

export type CreateSlotResponse = Static<typeof CreateSlotResponseSchema>

export const ValueSchema = Type.String({ ref: 'Value', minLength: 1, maxLength: 140 })

export type Value = Static<typeof ValueSchema>

export const SampleValueSchema = Type.Object(
  {
    value: Type.Intersect([
      ValueSchema,
      Type.Any({ description: 'The value that can be used for a slot type.' }),
    ]),
  },
  { ref: 'SampleValue', description: 'Defines one of the values for a slot type.' },
)

export type SampleValue = Static<typeof SampleValueSchema>

export const SynonymListSchema = Type.Array(SampleValueSchema, {
  ref: 'SynonymList',
  minItems: 1,
  maxItems: 10000,
})

export type SynonymList = Static<typeof SynonymListSchema>

export const SlotTypeValueSchema = Type.Object(
  {
    sampleValue: Type.Optional(
      Type.Intersect([
        SampleValueSchema,
        Type.Any({ description: 'The value of the slot type entry.' }),
      ]),
    ),
    synonyms: Type.Optional(
      Type.Intersect([
        SynonymListSchema,
        Type.Any({ description: 'Additional values related to the slot type entry.' }),
      ]),
    ),
  },
  {
    ref: 'SlotTypeValue',
    description:
      'Each slot type can have a set of values. Each <code>SlotTypeValue</code> represents a value that the slot type can take.',
  },
)

export type SlotTypeValue = Static<typeof SlotTypeValueSchema>

export const SlotTypeValuesSchema = Type.Array(SlotTypeValueSchema, {
  ref: 'SlotTypeValues',
  minItems: 1,
  maxItems: 10000,
})

export type SlotTypeValues = Static<typeof SlotTypeValuesSchema>

export const SlotValueResolutionStrategySchema = Type.Union(
  [Type.Literal('OriginalValue'), Type.Literal('TopResolution'), Type.Literal('Concatenation')],
  { ref: 'SlotValueResolutionStrategy' },
)

export type SlotValueResolutionStrategy = Static<typeof SlotValueResolutionStrategySchema>

export const RegexPatternSchema = Type.String({ ref: 'RegexPattern', minLength: 1, maxLength: 300 })

export type RegexPattern = Static<typeof RegexPatternSchema>

export const SlotValueRegexFilterSchema = Type.Object(
  {
    pattern: Type.Intersect([
      RegexPatternSchema,
      Type.Any({
        description:
          '<p>A regular expression used to validate the value of a slot.</p> <p> Use a standard regular expression. Amazon Lex supports the following characters in the regular expression: </p> <ul> <li> <p>A-Z, a-z</p> </li> <li> <p>0-9</p> </li> <li> <p>Unicode characters ("\\ u&lt;Unicode&gt;")</p> </li> </ul> <p> Represent Unicode characters with four digits, for example "\\u0041" or "\\u005A". </p> <p> The following regular expression operators are not supported: </p> <ul> <li> <p>Infinite repeaters: *, +, or {x,} with no upper bound.</p> </li> <li> <p>Wild card (.)</p> </li> </ul>',
      }),
    ]),
  },
  {
    ref: 'SlotValueRegexFilter',
    description: 'Provides a regular expression used to validate the value of a slot.',
  },
)

export type SlotValueRegexFilter = Static<typeof SlotValueRegexFilterSchema>

export const AudioRecognitionStrategySchema = Type.Literal('UseSlotValuesAsCustomVocabulary', {
  ref: 'AudioRecognitionStrategy',
})

export type AudioRecognitionStrategy = Static<typeof AudioRecognitionStrategySchema>

export const AdvancedRecognitionSettingSchema = Type.Object(
  {
    audioRecognitionStrategy: Type.Optional(
      Type.Intersect([
        AudioRecognitionStrategySchema,
        Type.Any({
          description:
            'Enables using the slot values as a custom vocabulary for recognizing user utterances.',
        }),
      ]),
    ),
  },
  {
    ref: 'AdvancedRecognitionSetting',
    description: 'Provides settings that enable advanced recognition settings for slot values.',
  },
)

export type AdvancedRecognitionSetting = Static<typeof AdvancedRecognitionSettingSchema>

export const SlotValueSelectionSettingSchema = Type.Object(
  {
    resolutionStrategy: Type.Intersect([
      SlotValueResolutionStrategySchema,
      Type.Any({
        description:
          "<p>Determines the slot resolution strategy that Amazon Lex uses to return slot type values. The field can be set to one of the following values:</p> <ul> <li> <p>OriginalValue - Returns the value entered by the user, if the user value is similar to the slot value.</p> </li> <li> <p>TopResolution - If there is a resolution list for the slot, return the first value in the resolution list as the slot type value. If there is no resolution list, null is returned.</p> </li> </ul> <p>If you don't specify the valueSelectionStrategy, the default is OriginalValue. </p>",
      }),
    ]),
    regexFilter: Type.Optional(
      Type.Intersect([
        SlotValueRegexFilterSchema,
        Type.Any({ description: 'A regular expression used to validate the value of a slot.' }),
      ]),
    ),
    advancedRecognitionSetting: Type.Optional(
      Type.Intersect([
        AdvancedRecognitionSettingSchema,
        Type.Any({
          description:
            'Provides settings that enable advanced recognition settings for slot values.',
        }),
      ]),
    ),
  },
  {
    ref: 'SlotValueSelectionSetting',
    description: 'Contains settings used by Amazon Lex to select a slot value.',
  },
)

export type SlotValueSelectionSetting = Static<typeof SlotValueSelectionSettingSchema>

export const SlotTypeSignatureSchema = Type.String({ ref: 'SlotTypeSignature' })

export type SlotTypeSignature = Static<typeof SlotTypeSignatureSchema>

export const S3BucketNameSchema = Type.String({
  ref: 'S3BucketName',
  pattern: '^[a-z0-9][\\.\\-a-z0-9]{1,61}[a-z0-9]$',
  minLength: 3,
  maxLength: 63,
})

export type S3BucketName = Static<typeof S3BucketNameSchema>

export const S3ObjectPathSchema = Type.String({
  ref: 'S3ObjectPath',
  pattern: "[\\.\\-\\!\\*\\_\\'\\(\\)a-zA-Z0-9][\\.\\-\\!\\*\\_\\'\\(\\)\\/a-zA-Z0-9]*$",
  minLength: 1,
  maxLength: 1024,
})

export type S3ObjectPath = Static<typeof S3ObjectPathSchema>

export const GrammarSlotTypeSourceSchema = Type.Object(
  {
    s3BucketName: Type.Intersect([
      S3BucketNameSchema,
      Type.Any({ description: 'The name of the S3 bucket that contains the grammar source.' }),
    ]),
    s3ObjectKey: Type.Intersect([
      S3ObjectPathSchema,
      Type.Any({ description: 'The path to the grammar in the S3 bucket.' }),
    ]),
    kmsKeyArn: Type.Optional(
      Type.Intersect([
        KmsKeyArnSchema,
        Type.Any({
          description:
            'The Amazon KMS key required to decrypt the contents of the grammar, if any.',
        }),
      ]),
    ),
  },
  {
    ref: 'GrammarSlotTypeSource',
    description:
      'Describes the Amazon S3 bucket name and location for the grammar that is the source for the slot type.',
  },
)

export type GrammarSlotTypeSource = Static<typeof GrammarSlotTypeSourceSchema>

export const GrammarSlotTypeSettingSchema = Type.Object(
  {
    source: Type.Optional(
      Type.Intersect([
        GrammarSlotTypeSourceSchema,
        Type.Any({ description: 'The source of the grammar used to create the slot type.' }),
      ]),
    ),
  },
  {
    ref: 'GrammarSlotTypeSetting',
    description: 'Settings requried for a slot type based on a grammar that you provide.',
  },
)

export type GrammarSlotTypeSetting = Static<typeof GrammarSlotTypeSettingSchema>

export const ExternalSourceSettingSchema = Type.Object(
  {
    grammarSlotTypeSetting: Type.Optional(
      Type.Intersect([
        GrammarSlotTypeSettingSchema,
        Type.Any({
          description: 'Settings required for a slot type based on a grammar that you provide.',
        }),
      ]),
    ),
  },
  {
    ref: 'ExternalSourceSetting',
    description: "Provides information about the external source of the slot type's definition.",
  },
)

export type ExternalSourceSetting = Static<typeof ExternalSourceSettingSchema>

export const SubSlotTypeCompositionSchema = Type.Object(
  {
    name: Type.Intersect([
      NameSchema,
      Type.Any({ description: 'Name of a constituent sub slot inside a composite slot.' }),
    ]),
    slotTypeId: Type.Intersect([
      BuiltInOrCustomSlotTypeIdSchema,
      Type.Any({
        description:
          'The unique identifier assigned to a slot type. This refers to either a built-in slot type or the unique slotTypeId of a custom slot type.',
      }),
    ]),
  },
  { ref: 'SubSlotTypeComposition', description: 'Subslot type composition.' },
)

export type SubSlotTypeComposition = Static<typeof SubSlotTypeCompositionSchema>

export const SubSlotTypeListSchema = Type.Array(SubSlotTypeCompositionSchema, {
  ref: 'SubSlotTypeList',
  minItems: 0,
  maxItems: 6,
})

export type SubSlotTypeList = Static<typeof SubSlotTypeListSchema>

export const CompositeSlotTypeSettingSchema = Type.Object(
  {
    subSlots: Type.Optional(
      Type.Intersect([
        SubSlotTypeListSchema,
        Type.Any({ description: 'Subslots in the composite slot.' }),
      ]),
    ),
  },
  {
    ref: 'CompositeSlotTypeSetting',
    description:
      'A composite slot is a combination of two or more slots that capture multiple pieces of information in a single user input.',
  },
)

export type CompositeSlotTypeSetting = Static<typeof CompositeSlotTypeSettingSchema>

export const CreateSlotTypeResponseSchema = Type.Object(
  {
    slotTypeId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description:
            'The unique identifier assigned to the slot type. Use this to identify the slot type in the <code>UpdateSlotType</code> and <code>DeleteSlotType</code> operations.',
        }),
      ]),
    ),
    slotTypeName: Type.Optional(
      Type.Intersect([
        NameSchema,
        Type.Any({ description: 'The name specified for the slot type.' }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The description specified for the slot type.' }),
      ]),
    ),
    slotTypeValues: Type.Optional(
      Type.Intersect([
        SlotTypeValuesSchema,
        Type.Any({ description: 'The list of values that the slot type can assume.' }),
      ]),
    ),
    valueSelectionSetting: Type.Optional(
      Type.Intersect([
        SlotValueSelectionSettingSchema,
        Type.Any({
          description:
            'The strategy that Amazon Lex uses to select a value from the list of possible values.',
        }),
      ]),
    ),
    parentSlotTypeSignature: Type.Optional(
      Type.Intersect([
        SlotTypeSignatureSchema,
        Type.Any({
          description: 'The signature of the base slot type specified for the slot type.',
        }),
      ]),
    ),
    botId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({ description: 'The identifier for the bot associated with the slot type.' }),
      ]),
    ),
    botVersion: Type.Optional(
      Type.Intersect([
        DraftBotVersionSchema,
        Type.Any({ description: 'The version of the bot associated with the slot type.' }),
      ]),
    ),
    localeId: Type.Optional(
      Type.Intersect([
        LocaleIdSchema,
        Type.Any({ description: 'The specified language and local specified for the slot type.' }),
      ]),
    ),
    creationDateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'A timestamp of the date and time that the slot type was created.',
        }),
      ]),
    ),
    externalSourceSetting: Type.Optional(
      Type.Intersect([
        ExternalSourceSettingSchema,
        Type.Any({ description: 'The type of external information used to create the slot type.' }),
      ]),
    ),
    compositeSlotTypeSetting: Type.Optional(
      Type.Intersect([
        CompositeSlotTypeSettingSchema,
        Type.Any({ description: 'Specifications for a composite slot type.' }),
      ]),
    ),
  },
  { ref: 'CreateSlotTypeResponse' },
)

export type CreateSlotTypeResponse = Static<typeof CreateSlotTypeResponseSchema>

export const PresignedS3UrlSchema = Type.String({
  ref: 'PresignedS3Url',
  minLength: 1,
  maxLength: 1024,
})

export type PresignedS3Url = Static<typeof PresignedS3UrlSchema>

export const CreateUploadUrlResponseSchema = Type.Object(
  {
    importId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description:
            'An identifier for a unique import job. Use it when you call the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_StartImport.html">StartImport</a> operation.',
        }),
      ]),
    ),
    uploadUrl: Type.Optional(
      Type.Intersect([
        PresignedS3UrlSchema,
        Type.Any({
          description:
            'A pre-signed S3 write URL. Upload the zip archive file that contains the definition of your bot or bot locale.',
        }),
      ]),
    ),
  },
  { ref: 'CreateUploadUrlResponse' },
)

export type CreateUploadUrlResponse = Static<typeof CreateUploadUrlResponseSchema>

export const DeleteBotResponseSchema = Type.Object(
  {
    botId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({ description: 'The unique identifier of the bot that Amazon Lex is deleting.' }),
      ]),
    ),
    botStatus: Type.Optional(
      Type.Intersect([
        BotStatusSchema,
        Type.Any({
          description:
            'The current status of the bot. The status is <code>Deleting</code> while the bot and its associated resources are being deleted.',
        }),
      ]),
    ),
  },
  { ref: 'DeleteBotResponse' },
)

export type DeleteBotResponse = Static<typeof DeleteBotResponseSchema>

export const DeleteBotAliasResponseSchema = Type.Object(
  {
    botAliasId: Type.Optional(
      Type.Intersect([
        BotAliasIdSchema,
        Type.Any({ description: 'The unique identifier of the bot alias to delete.' }),
      ]),
    ),
    botId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description: 'The unique identifier of the bot that contains the alias to delete.',
        }),
      ]),
    ),
    botAliasStatus: Type.Optional(
      Type.Intersect([
        BotAliasStatusSchema,
        Type.Any({
          description:
            'The current status of the alias. The status is <code>Deleting</code> while the alias is in the process of being deleted. Once the alias is deleted, it will no longer appear in the list of aliases returned by the <code>ListBotAliases</code> operation.',
        }),
      ]),
    ),
  },
  { ref: 'DeleteBotAliasResponse' },
)

export type DeleteBotAliasResponse = Static<typeof DeleteBotAliasResponseSchema>

export const DeleteBotLocaleResponseSchema = Type.Object(
  {
    botId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({ description: 'The identifier of the bot that contained the deleted locale.' }),
      ]),
    ),
    botVersion: Type.Optional(
      Type.Intersect([
        DraftBotVersionSchema,
        Type.Any({ description: 'The version of the bot that contained the deleted locale.' }),
      ]),
    ),
    localeId: Type.Optional(
      Type.Intersect([
        LocaleIdSchema,
        Type.Any({ description: 'The language and locale of the deleted locale.' }),
      ]),
    ),
    botLocaleStatus: Type.Optional(
      Type.Intersect([
        BotLocaleStatusSchema,
        Type.Any({
          description:
            'The status of deleting the bot locale. The locale first enters the <code>Deleting</code> status. Once the locale is deleted it no longer appears in the list of locales for the bot.',
        }),
      ]),
    ),
  },
  { ref: 'DeleteBotLocaleResponse' },
)

export type DeleteBotLocaleResponse = Static<typeof DeleteBotLocaleResponseSchema>

export const DeleteBotVersionResponseSchema = Type.Object(
  {
    botId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({ description: 'The identifier of the bot that is being deleted.' }),
      ]),
    ),
    botVersion: Type.Optional(
      Type.Intersect([
        NumericalBotVersionSchema,
        Type.Any({ description: 'The version of the bot that is being deleted.' }),
      ]),
    ),
    botStatus: Type.Optional(
      Type.Intersect([
        BotStatusSchema,
        Type.Any({ description: 'The current status of the bot. ' }),
      ]),
    ),
  },
  { ref: 'DeleteBotVersionResponse' },
)

export type DeleteBotVersionResponse = Static<typeof DeleteBotVersionResponseSchema>

export const CustomVocabularyStatusSchema = Type.Union(
  [
    Type.Literal('Ready'),
    Type.Literal('Deleting'),
    Type.Literal('Exporting'),
    Type.Literal('Importing'),
    Type.Literal('Creating'),
  ],
  { ref: 'CustomVocabularyStatus' },
)

export type CustomVocabularyStatus = Static<typeof CustomVocabularyStatusSchema>

export const DeleteCustomVocabularyResponseSchema = Type.Object(
  {
    botId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description: 'The identifier of the bot that the custom vocabulary was removed from.',
        }),
      ]),
    ),
    botVersion: Type.Optional(
      Type.Intersect([
        DraftBotVersionSchema,
        Type.Any({
          description: 'The version of the bot that the custom vocabulary was removed from.',
        }),
      ]),
    ),
    localeId: Type.Optional(
      Type.Intersect([
        LocaleIdSchema,
        Type.Any({
          description:
            'The locale identifier for the locale that the custom vocabulary was removed from.',
        }),
      ]),
    ),
    customVocabularyStatus: Type.Optional(
      Type.Intersect([
        CustomVocabularyStatusSchema,
        Type.Any({ description: 'The status of removing the custom vocabulary.' }),
      ]),
    ),
  },
  { ref: 'DeleteCustomVocabularyResponse' },
)

export type DeleteCustomVocabularyResponse = Static<typeof DeleteCustomVocabularyResponseSchema>

export const DeleteExportResponseSchema = Type.Object(
  {
    exportId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({ description: 'The unique identifier of the deleted export.' }),
      ]),
    ),
    exportStatus: Type.Optional(
      Type.Intersect([
        ExportStatusSchema,
        Type.Any({
          description:
            'The current status of the deletion. When the deletion is complete, the export will no longer be returned by the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_ListExports.html">ListExports</a> operation and calls to the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_DescribeExport.html"> DescribeExport</a> operation with the export identifier will fail.',
        }),
      ]),
    ),
  },
  { ref: 'DeleteExportResponse' },
)

export type DeleteExportResponse = Static<typeof DeleteExportResponseSchema>

export const ImportStatusSchema = Type.Union(
  [
    Type.Literal('InProgress'),
    Type.Literal('Completed'),
    Type.Literal('Failed'),
    Type.Literal('Deleting'),
  ],
  { ref: 'ImportStatus' },
)

export type ImportStatus = Static<typeof ImportStatusSchema>

export const DeleteImportResponseSchema = Type.Object(
  {
    importId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({ description: 'The unique identifier of the deleted import.' }),
      ]),
    ),
    importStatus: Type.Optional(
      Type.Intersect([
        ImportStatusSchema,
        Type.Any({
          description:
            'The current status of the deletion. When the deletion is complete, the import will no longer be returned by the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_ListImports.html">ListImports</a> operation and calls to the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_DescribeImport.html">DescribeImport</a> operation with the import identifier will fail.',
        }),
      ]),
    ),
  },
  { ref: 'DeleteImportResponse' },
)

export type DeleteImportResponse = Static<typeof DeleteImportResponseSchema>

export const DeleteResourcePolicyResponseSchema = Type.Object(
  {
    resourceArn: Type.Optional(
      Type.Intersect([
        AmazonResourceNameSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the bot or bot alias that the resource policy was deleted from.',
        }),
      ]),
    ),
    revisionId: Type.Optional(
      Type.Intersect([
        RevisionIdSchema,
        Type.Any({
          description:
            'The current revision of the resource policy. Use the revision ID to make sure that you are updating the most current version of a resource policy when you add a policy statement to a resource, delete a resource, or update a resource.',
        }),
      ]),
    ),
  },
  { ref: 'DeleteResourcePolicyResponse' },
)

export type DeleteResourcePolicyResponse = Static<typeof DeleteResourcePolicyResponseSchema>

export const DeleteResourcePolicyStatementResponseSchema = Type.Object(
  {
    resourceArn: Type.Optional(
      Type.Intersect([
        AmazonResourceNameSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the bot or bot alias that the resource policy statement was removed from.',
        }),
      ]),
    ),
    revisionId: Type.Optional(
      Type.Intersect([
        RevisionIdSchema,
        Type.Any({
          description:
            'The current revision of the resource policy. Use the revision ID to make sure that you are updating the most current version of a resource policy when you add a policy statement to a resource, delete a resource, or update a resource.',
        }),
      ]),
    ),
  },
  { ref: 'DeleteResourcePolicyStatementResponse' },
)

export type DeleteResourcePolicyStatementResponse = Static<
  typeof DeleteResourcePolicyStatementResponseSchema
>

export const DeleteUtterancesResponseSchema = Type.Object({}, { ref: 'DeleteUtterancesResponse' })

export type DeleteUtterancesResponse = Static<typeof DeleteUtterancesResponseSchema>

export const FailureReasonSchema = Type.String({ ref: 'FailureReason' })

export type FailureReason = Static<typeof FailureReasonSchema>

export const FailureReasonsSchema = Type.Array(FailureReasonSchema, { ref: 'FailureReasons' })

export type FailureReasons = Static<typeof FailureReasonsSchema>

export const DescribeBotResponseSchema = Type.Object(
  {
    botId: Type.Optional(
      Type.Intersect([IdSchema, Type.Any({ description: 'The unique identifier of the bot.' })]),
    ),
    botName: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name of the bot.' })]),
    ),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The description of the bot. ' }),
      ]),
    ),
    roleArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of an IAM role that has permission to access the bot.',
        }),
      ]),
    ),
    dataPrivacy: Type.Optional(
      Type.Intersect([
        DataPrivacySchema,
        Type.Any({
          description:
            'Settings for managing data privacy of the bot and its conversations with users.',
        }),
      ]),
    ),
    idleSessionTTLInSeconds: Type.Optional(
      Type.Intersect([
        SessionTTLSchema,
        Type.Any({
          description:
            'The maximum time in seconds that Amazon Lex retains the data gathered in a conversation.',
        }),
      ]),
    ),
    botStatus: Type.Optional(
      Type.Intersect([
        BotStatusSchema,
        Type.Any({
          description:
            'The current status of the bot. When the status is <code>Available</code> the bot is ready to be used in conversations with users.',
        }),
      ]),
    ),
    creationDateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'A timestamp of the date and time that the bot was created.' }),
      ]),
    ),
    lastUpdatedDateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'A timestamp of the date and time that the bot was last updated.',
        }),
      ]),
    ),
    botType: Type.Optional(
      Type.Intersect([
        BotTypeSchema,
        Type.Any({ description: 'The type of the bot that was described.' }),
      ]),
    ),
    botMembers: Type.Optional(
      Type.Intersect([
        BotMembersSchema,
        Type.Any({ description: 'The list of bots in the network that was described.' }),
      ]),
    ),
    failureReasons: Type.Optional(
      Type.Intersect([
        FailureReasonsSchema,
        Type.Any({
          description:
            "If the <code>botStatus</code> is <code>Failed</code>, this contains a list of reasons that the bot couldn't be built.",
        }),
      ]),
    ),
  },
  { ref: 'DescribeBotResponse' },
)

export type DescribeBotResponse = Static<typeof DescribeBotResponseSchema>

export const BotAliasHistoryEventSchema = Type.Object(
  {
    botVersion: Type.Optional(
      Type.Intersect([
        BotVersionSchema,
        Type.Any({ description: 'The version of the bot that was used in the event. ' }),
      ]),
    ),
    startDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time that the event started.' }),
      ]),
    ),
    endDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time that the event ended.' }),
      ]),
    ),
  },
  {
    ref: 'BotAliasHistoryEvent',
    description:
      'Provides a record of an event that affects a bot alias. For example, when the version of a bot that the alias points to changes.',
  },
)

export type BotAliasHistoryEvent = Static<typeof BotAliasHistoryEventSchema>

export const BotAliasHistoryEventsListSchema = Type.Array(BotAliasHistoryEventSchema, {
  ref: 'BotAliasHistoryEventsList',
})

export type BotAliasHistoryEventsList = Static<typeof BotAliasHistoryEventsListSchema>

export const ParentBotNetworkSchema = Type.Object(
  {
    botId: Type.Intersect([
      IdSchema,
      Type.Any({ description: 'The identifier of the network of bots assigned by Amazon Lex.' }),
    ]),
    botVersion: Type.Intersect([
      BotVersionSchema,
      Type.Any({ description: 'The version of the network of bots.' }),
    ]),
  },
  { ref: 'ParentBotNetwork', description: 'A network of bots.' },
)

export type ParentBotNetwork = Static<typeof ParentBotNetworkSchema>

export const ParentBotNetworksSchema = Type.Array(ParentBotNetworkSchema, {
  ref: 'ParentBotNetworks',
  minItems: 0,
  maxItems: 30,
})

export type ParentBotNetworks = Static<typeof ParentBotNetworksSchema>

export const DescribeBotAliasResponseSchema = Type.Object(
  {
    botAliasId: Type.Optional(
      Type.Intersect([
        BotAliasIdSchema,
        Type.Any({ description: 'The identifier of the bot alias.' }),
      ]),
    ),
    botAliasName: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name of the bot alias.' })]),
    ),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The description of the bot alias.' }),
      ]),
    ),
    botVersion: Type.Optional(
      Type.Intersect([
        BotVersionSchema,
        Type.Any({ description: 'The version of the bot associated with the bot alias.' }),
      ]),
    ),
    botAliasLocaleSettings: Type.Optional(
      Type.Intersect([
        BotAliasLocaleSettingsMapSchema,
        Type.Any({ description: 'The locale settings that are unique to the alias.' }),
      ]),
    ),
    conversationLogSettings: Type.Optional(
      Type.Intersect([
        ConversationLogSettingsSchema,
        Type.Any({
          description:
            'Specifics of how Amazon Lex logs text and audio conversations with the bot associated with the alias.',
        }),
      ]),
    ),
    sentimentAnalysisSettings: Type.Optional(SentimentAnalysisSettingsSchema),
    botAliasHistoryEvents: Type.Optional(
      Type.Intersect([
        BotAliasHistoryEventsListSchema,
        Type.Any({
          description:
            'A list of events that affect a bot alias. For example, an event is recorded when the version that the alias points to changes.',
        }),
      ]),
    ),
    botAliasStatus: Type.Optional(
      Type.Intersect([
        BotAliasStatusSchema,
        Type.Any({
          description:
            'The current status of the alias. When the alias is <code>Available</code>, the alias is ready for use with your bot.',
        }),
      ]),
    ),
    botId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({ description: 'The identifier of the bot associated with the bot alias.' }),
      ]),
    ),
    creationDateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'A timestamp of the date and time that the alias was created.' }),
      ]),
    ),
    lastUpdatedDateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'A timestamp of the date and time that the alias was last updated.',
        }),
      ]),
    ),
    parentBotNetworks: Type.Optional(
      Type.Intersect([
        ParentBotNetworksSchema,
        Type.Any({
          description: 'A list of the networks to which the bot alias you described belongs.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeBotAliasResponse' },
)

export type DescribeBotAliasResponse = Static<typeof DescribeBotAliasResponseSchema>

export const ResourceCountSchema = Type.Integer({ ref: 'ResourceCount' })

export type ResourceCount = Static<typeof ResourceCountSchema>

export const BotLocaleHistoryEventDescriptionSchema = Type.String({
  ref: 'BotLocaleHistoryEventDescription',
})

export type BotLocaleHistoryEventDescription = Static<typeof BotLocaleHistoryEventDescriptionSchema>

export const BotLocaleHistoryEventSchema = Type.Object(
  {
    event: Type.Intersect([
      BotLocaleHistoryEventDescriptionSchema,
      Type.Any({ description: 'A description of the event that occurred.' }),
    ]),
    eventDate: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'A timestamp of the date and time that the event occurred.' }),
    ]),
  },
  {
    ref: 'BotLocaleHistoryEvent',
    description: 'Provides information about an event that occurred affecting the bot locale.',
  },
)

export type BotLocaleHistoryEvent = Static<typeof BotLocaleHistoryEventSchema>

export const BotLocaleHistoryEventsListSchema = Type.Array(BotLocaleHistoryEventSchema, {
  ref: 'BotLocaleHistoryEventsList',
})

export type BotLocaleHistoryEventsList = Static<typeof BotLocaleHistoryEventsListSchema>

export const RecommendedActionSchema = Type.String({ ref: 'RecommendedAction' })

export type RecommendedAction = Static<typeof RecommendedActionSchema>

export const RecommendedActionsSchema = Type.Array(RecommendedActionSchema, {
  ref: 'RecommendedActions',
})

export type RecommendedActions = Static<typeof RecommendedActionsSchema>

export const DescribeBotLocaleResponseSchema = Type.Object(
  {
    botId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({ description: 'The identifier of the bot associated with the locale.' }),
      ]),
    ),
    botVersion: Type.Optional(
      Type.Intersect([
        BotVersionSchema,
        Type.Any({
          description: 'The identifier of the version of the bot associated with the locale.',
        }),
      ]),
    ),
    localeId: Type.Optional(
      Type.Intersect([
        LocaleIdSchema,
        Type.Any({ description: 'The unique identifier of the described locale.' }),
      ]),
    ),
    localeName: Type.Optional(
      Type.Intersect([LocaleNameSchema, Type.Any({ description: 'The name of the locale.' })]),
    ),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The description of the locale.' }),
      ]),
    ),
    nluIntentConfidenceThreshold: Type.Optional(
      Type.Intersect([
        ConfidenceThresholdSchema,
        Type.Any({
          description:
            'The confidence threshold where Amazon Lex inserts the <code>AMAZON.FallbackIntent</code> and <code>AMAZON.KendraSearchIntent</code> intents in the list of possible intents for an utterance.',
        }),
      ]),
    ),
    voiceSettings: Type.Optional(
      Type.Intersect([
        VoiceSettingsSchema,
        Type.Any({
          description:
            'The Amazon Polly voice Amazon Lex uses for voice interaction with the user.',
        }),
      ]),
    ),
    intentsCount: Type.Optional(
      Type.Intersect([
        ResourceCountSchema,
        Type.Any({ description: 'The number of intents defined for the locale.' }),
      ]),
    ),
    slotTypesCount: Type.Optional(
      Type.Intersect([
        ResourceCountSchema,
        Type.Any({ description: 'The number of slot types defined for the locale.' }),
      ]),
    ),
    botLocaleStatus: Type.Optional(
      Type.Intersect([
        BotLocaleStatusSchema,
        Type.Any({
          description:
            'The status of the bot. If the status is <code>Failed</code>, the reasons for the failure are listed in the <code>failureReasons</code> field.',
        }),
      ]),
    ),
    failureReasons: Type.Optional(
      Type.Intersect([
        FailureReasonsSchema,
        Type.Any({
          description:
            'if <code>botLocaleStatus</code> is <code>Failed</code>, Amazon Lex explains why it failed to build the bot.',
        }),
      ]),
    ),
    creationDateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time that the locale was created.' }),
      ]),
    ),
    lastUpdatedDateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time that the locale was last updated.' }),
      ]),
    ),
    lastBuildSubmittedDateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The date and time that the locale was last submitted for building.',
        }),
      ]),
    ),
    botLocaleHistoryEvents: Type.Optional(
      Type.Intersect([
        BotLocaleHistoryEventsListSchema,
        Type.Any({
          description:
            'History of changes, such as when a locale is used in an alias, that have taken place for the locale.',
        }),
      ]),
    ),
    recommendedActions: Type.Optional(
      Type.Intersect([
        RecommendedActionsSchema,
        Type.Any({
          description:
            'Recommended actions to take to resolve an error in the <code>failureReasons</code> field.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeBotLocaleResponse' },
)

export type DescribeBotLocaleResponse = Static<typeof DescribeBotLocaleResponseSchema>

export const BotRecommendationStatusSchema = Type.Union(
  [
    Type.Literal('Processing'),
    Type.Literal('Deleting'),
    Type.Literal('Deleted'),
    Type.Literal('Downloading'),
    Type.Literal('Updating'),
    Type.Literal('Available'),
    Type.Literal('Failed'),
    Type.Literal('Stopping'),
    Type.Literal('Stopped'),
  ],
  { ref: 'BotRecommendationStatus' },
)

export type BotRecommendationStatus = Static<typeof BotRecommendationStatusSchema>

export const ObjectPrefixSchema = Type.String({
  ref: 'ObjectPrefix',
  pattern: "^[\\/]\\?\\+[a-zA-Z0-9!_.*'\\(\\)-]\\+\\(\\/[a-zA-Z0-9!_.*'\\(\\)-]\\+\\)*$",
  minLength: 1,
})

export type ObjectPrefix = Static<typeof ObjectPrefixSchema>

export const ObjectPrefixesSchema = Type.Array(ObjectPrefixSchema, {
  ref: 'ObjectPrefixes',
  minItems: 1,
  maxItems: 2,
})

export type ObjectPrefixes = Static<typeof ObjectPrefixesSchema>

export const PathFormatSchema = Type.Object(
  {
    objectPrefixes: Type.Optional(
      Type.Intersect([
        ObjectPrefixesSchema,
        Type.Any({
          description:
            'A list of Amazon S3 prefixes that points to sub-folders in the Amazon S3 bucket. Specify this list if you only want Lex to read the files under this set of sub-folders.',
        }),
      ]),
    ),
  },
  {
    ref: 'PathFormat',
    description:
      'The object that contains a path format that will be applied when Amazon Lex reads the transcript file in the bucket you provide. Specify this object if you only want Lex to read a subset of files in your Amazon S3 bucket.',
  },
)

export type PathFormat = Static<typeof PathFormatSchema>

export const TranscriptFormatSchema = Type.Literal('Lex', { ref: 'TranscriptFormat' })

export type TranscriptFormat = Static<typeof TranscriptFormatSchema>

export const DateRangeFilterSchema = Type.Object(
  {
    startDateTime: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'A timestamp indicating the start date for the date range filter.' }),
    ]),
    endDateTime: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'A timestamp indicating the end date for the date range filter.' }),
    ]),
  },
  {
    ref: 'DateRangeFilter',
    description:
      'The object used for specifying the data range that the customer wants Amazon Lex to read through in the input transcripts.',
  },
)

export type DateRangeFilter = Static<typeof DateRangeFilterSchema>

export const LexTranscriptFilterSchema = Type.Object(
  {
    dateRangeFilter: Type.Optional(
      Type.Intersect([
        DateRangeFilterSchema,
        Type.Any({
          description:
            'The object that contains a date range filter that will be applied to the transcript. Specify this object if you want Amazon Lex to only read the files that are within the date range.',
        }),
      ]),
    ),
  },
  {
    ref: 'LexTranscriptFilter',
    description:
      'The object that contains transcript filter details that are associated with a bot recommendation.',
  },
)

export type LexTranscriptFilter = Static<typeof LexTranscriptFilterSchema>

export const TranscriptFilterSchema = Type.Object(
  {
    lexTranscriptFilter: Type.Optional(
      Type.Intersect([
        LexTranscriptFilterSchema,
        Type.Any({
          description:
            'The object representing the filter that Amazon Lex will use to select the appropriate transcript when the transcript format is the Amazon Lex format.',
        }),
      ]),
    ),
  },
  {
    ref: 'TranscriptFilter',
    description:
      'The object representing the filter that Amazon Lex will use to select the appropriate transcript.',
  },
)

export type TranscriptFilter = Static<typeof TranscriptFilterSchema>

export const S3BucketTranscriptSourceSchema = Type.Object(
  {
    s3BucketName: Type.Intersect([
      S3BucketNameSchema,
      Type.Any({
        description:
          'The name of the bucket containing the transcript and the associated metadata.',
      }),
    ]),
    pathFormat: Type.Optional(
      Type.Intersect([
        PathFormatSchema,
        Type.Any({
          description:
            'The object that contains a path format that will be applied when Amazon Lex reads the transcript file in the bucket you provide. Specify this object if you only want Lex to read a subset of files in your Amazon S3 bucket.',
        }),
      ]),
    ),
    transcriptFormat: Type.Intersect([
      TranscriptFormatSchema,
      Type.Any({
        description:
          'The format of the transcript content. Currently, Genie only supports the Amazon Lex transcript format.',
      }),
    ]),
    transcriptFilter: Type.Optional(
      Type.Intersect([
        TranscriptFilterSchema,
        Type.Any({
          description:
            'The object that contains the filter which will be applied when Amazon Lex reads through the Amazon S3 bucket. Specify this object if you want Amazon Lex to read only a subset of the Amazon S3 bucket based on the filter you provide.',
        }),
      ]),
    ),
    kmsKeyArn: Type.Optional(
      Type.Intersect([
        KmsKeyArnSchema,
        Type.Any({
          description:
            'The ARN of the KMS key that customer use to encrypt their Amazon S3 bucket. Only use this field if your bucket is encrypted using a customer managed KMS key.',
        }),
      ]),
    ),
  },
  {
    ref: 'S3BucketTranscriptSource',
    description:
      'The object representing the Amazon S3 bucket containing the transcript, as well as the associated metadata.',
  },
)

export type S3BucketTranscriptSource = Static<typeof S3BucketTranscriptSourceSchema>

export const TranscriptSourceSettingSchema = Type.Object(
  {
    s3BucketTranscriptSource: Type.Optional(
      Type.Intersect([
        S3BucketTranscriptSourceSchema,
        Type.Any({
          description:
            'Indicates the setting of the Amazon S3 bucket where the transcript is stored.',
        }),
      ]),
    ),
  },
  {
    ref: 'TranscriptSourceSetting',
    description: 'Indicates the setting of the location where the transcript is stored.',
  },
)

export type TranscriptSourceSetting = Static<typeof TranscriptSourceSettingSchema>

export const FilePasswordSchema = Type.String({
  ref: 'FilePassword',
  minLength: 0,
  maxLength: 1024,
})

export type FilePassword = Static<typeof FilePasswordSchema>

export const EncryptionSettingSchema = Type.Object(
  {
    kmsKeyArn: Type.Optional(
      Type.Intersect([
        KmsKeyArnSchema,
        Type.Any({
          description:
            'The KMS key ARN used to encrypt the metadata associated with the bot recommendation.',
        }),
      ]),
    ),
    botLocaleExportPassword: Type.Optional(
      Type.Intersect([
        FilePasswordSchema,
        Type.Any({
          description: 'The password used to encrypt the recommended bot recommendation file.',
        }),
      ]),
    ),
    associatedTranscriptsPassword: Type.Optional(
      Type.Intersect([
        FilePasswordSchema,
        Type.Any({ description: 'The password used to encrypt the associated transcript file.' }),
      ]),
    ),
  },
  {
    ref: 'EncryptionSetting',
    description:
      'The object representing the passwords that were used to encrypt the data related to the bot recommendation, as well as the KMS key ARN used to encrypt the associated metadata.',
  },
)

export type EncryptionSetting = Static<typeof EncryptionSettingSchema>

export const CountSchema = Type.Integer({ ref: 'Count' })

export type Count = Static<typeof CountSchema>

export const IntentStatisticsSchema = Type.Object(
  {
    discoveredIntentCount: Type.Optional(
      Type.Intersect([
        CountSchema,
        Type.Any({
          description: 'The number of recommended intents associated with the bot recommendation.',
        }),
      ]),
    ),
  },
  {
    ref: 'IntentStatistics',
    description:
      'The object that contains the statistical summary of recommended intents associated with the bot recommendation.',
  },
)

export type IntentStatistics = Static<typeof IntentStatisticsSchema>

export const SlotTypeStatisticsSchema = Type.Object(
  {
    discoveredSlotTypeCount: Type.Optional(
      Type.Intersect([
        CountSchema,
        Type.Any({
          description:
            'The number of recommended slot types associated with the bot recommendation.',
        }),
      ]),
    ),
  },
  {
    ref: 'SlotTypeStatistics',
    description:
      'The object that contains the statistical summary of the recommended slot type associated with the bot recommendation.',
  },
)

export type SlotTypeStatistics = Static<typeof SlotTypeStatisticsSchema>

export const BotRecommendationResultStatisticsSchema = Type.Object(
  {
    intents: Type.Optional(
      Type.Intersect([
        IntentStatisticsSchema,
        Type.Any({
          description:
            'Statistical information about about the intents associated with the bot recommendation results.',
        }),
      ]),
    ),
    slotTypes: Type.Optional(
      Type.Intersect([
        SlotTypeStatisticsSchema,
        Type.Any({
          description:
            'Statistical information about the slot types associated with the bot recommendation results.',
        }),
      ]),
    ),
  },
  {
    ref: 'BotRecommendationResultStatistics',
    description: 'A statistical summary of the bot recommendation results.',
  },
)

export type BotRecommendationResultStatistics = Static<
  typeof BotRecommendationResultStatisticsSchema
>

export const BotRecommendationResultsSchema = Type.Object(
  {
    botLocaleExportUrl: Type.Optional(
      Type.Intersect([
        PresignedS3UrlSchema,
        Type.Any({ description: 'The presigned URL link of the recommended bot definition.' }),
      ]),
    ),
    associatedTranscriptsUrl: Type.Optional(
      Type.Intersect([
        PresignedS3UrlSchema,
        Type.Any({ description: 'The presigned url link of the associated transcript.' }),
      ]),
    ),
    statistics: Type.Optional(
      Type.Intersect([
        BotRecommendationResultStatisticsSchema,
        Type.Any({ description: 'The statistical summary of the bot recommendation results.' }),
      ]),
    ),
  },
  {
    ref: 'BotRecommendationResults',
    description:
      'The object representing the URL of the bot definition, the URL of the associated transcript, and a statistical summary of the bot recommendation results.',
  },
)

export type BotRecommendationResults = Static<typeof BotRecommendationResultsSchema>

export const DescribeBotRecommendationResponseSchema = Type.Object(
  {
    botId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description: 'The identifier of the bot associated with the bot recommendation.',
        }),
      ]),
    ),
    botVersion: Type.Optional(
      Type.Intersect([
        DraftBotVersionSchema,
        Type.Any({ description: 'The version of the bot associated with the bot recommendation.' }),
      ]),
    ),
    localeId: Type.Optional(
      Type.Intersect([
        LocaleIdSchema,
        Type.Any({
          description:
            'The identifier of the language and locale of the bot recommendation to describe.',
        }),
      ]),
    ),
    botRecommendationStatus: Type.Optional(
      Type.Intersect([
        BotRecommendationStatusSchema,
        Type.Any({
          description:
            'The status of the bot recommendation. If the status is Failed, then the reasons for the failure are listed in the failureReasons field. ',
        }),
      ]),
    ),
    botRecommendationId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({ description: 'The identifier of the bot recommendation being described.' }),
      ]),
    ),
    failureReasons: Type.Optional(
      Type.Intersect([
        FailureReasonsSchema,
        Type.Any({ description: 'If botRecommendationStatus is Failed, Amazon Lex explains why.' }),
      ]),
    ),
    creationDateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time that the bot recommendation was created.' }),
      ]),
    ),
    lastUpdatedDateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The date and time that the bot recommendation was last updated.',
        }),
      ]),
    ),
    transcriptSourceSetting: Type.Optional(
      Type.Intersect([
        TranscriptSourceSettingSchema,
        Type.Any({
          description:
            'The object representing the Amazon S3 bucket containing the transcript, as well as the associated metadata.',
        }),
      ]),
    ),
    encryptionSetting: Type.Optional(
      Type.Intersect([
        EncryptionSettingSchema,
        Type.Any({
          description:
            'The object representing the passwords that were used to encrypt the data related to the bot recommendation results, as well as the KMS key ARN used to encrypt the associated metadata.',
        }),
      ]),
    ),
    botRecommendationResults: Type.Optional(
      Type.Intersect([
        BotRecommendationResultsSchema,
        Type.Any({
          description:
            'The object representing the URL of the bot definition, the URL of the associated transcript and a statistical summary of the bot recommendation results.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeBotRecommendationResponse' },
)

export type DescribeBotRecommendationResponse = Static<
  typeof DescribeBotRecommendationResponseSchema
>

export const DescribeBotVersionResponseSchema = Type.Object(
  {
    botId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({ description: 'The identifier of the bot that contains the version.' }),
      ]),
    ),
    botName: Type.Optional(
      Type.Intersect([
        NameSchema,
        Type.Any({ description: 'The name of the bot that contains the version.' }),
      ]),
    ),
    botVersion: Type.Optional(
      Type.Intersect([
        NumericalBotVersionSchema,
        Type.Any({ description: 'The version of the bot that was described.' }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The description specified for the bot.' }),
      ]),
    ),
    roleArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of an IAM role that has permission to access the bot version.',
        }),
      ]),
    ),
    dataPrivacy: Type.Optional(
      Type.Intersect([
        DataPrivacySchema,
        Type.Any({ description: 'Data privacy settings for the bot version.' }),
      ]),
    ),
    idleSessionTTLInSeconds: Type.Optional(
      Type.Intersect([
        SessionTTLSchema,
        Type.Any({
          description:
            'The number of seconds that a session with the bot remains active before it is discarded by Amazon Lex.',
        }),
      ]),
    ),
    botStatus: Type.Optional(
      Type.Intersect([
        BotStatusSchema,
        Type.Any({
          description:
            'The current status of the bot. When the status is <code>Available</code>, the bot version is ready for use.',
        }),
      ]),
    ),
    failureReasons: Type.Optional(
      Type.Intersect([
        FailureReasonsSchema,
        Type.Any({
          description:
            "If the <code>botStatus</code> is <code>Failed</code>, this contains a list of reasons that the version couldn't be built.",
        }),
      ]),
    ),
    creationDateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'A timestamp of the date and time that the bot version was created.',
        }),
      ]),
    ),
    parentBotNetworks: Type.Optional(
      Type.Intersect([
        ParentBotNetworksSchema,
        Type.Any({
          description: 'A list of the networks to which the bot version you described belongs.',
        }),
      ]),
    ),
    botType: Type.Optional(
      Type.Intersect([
        BotTypeSchema,
        Type.Any({ description: 'The type of the bot in the version that was described.' }),
      ]),
    ),
    botMembers: Type.Optional(
      Type.Intersect([
        BotMembersSchema,
        Type.Any({ description: 'The members of bot network in the version that was described.' }),
      ]),
    ),
  },
  { ref: 'DescribeBotVersionResponse' },
)

export type DescribeBotVersionResponse = Static<typeof DescribeBotVersionResponseSchema>

export const DescribeCustomVocabularyMetadataResponseSchema = Type.Object(
  {
    botId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({ description: 'The identifier of the bot that contains the custom vocabulary.' }),
      ]),
    ),
    botVersion: Type.Optional(
      Type.Intersect([
        BotVersionSchema,
        Type.Any({
          description: 'The version of the bot that contains the custom vocabulary to describe.',
        }),
      ]),
    ),
    localeId: Type.Optional(
      Type.Intersect([
        LocaleIdSchema,
        Type.Any({ description: 'The locale that contains the custom vocabulary to describe.' }),
      ]),
    ),
    customVocabularyStatus: Type.Optional(
      Type.Intersect([
        CustomVocabularyStatusSchema,
        Type.Any({
          description:
            'The status of the custom vocabulary. If the status is <code>Ready</code> the custom vocabulary is ready to use.',
        }),
      ]),
    ),
    creationDateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time that the custom vocabulary was created.' }),
      ]),
    ),
    lastUpdatedDateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time that the custom vocabulary was last updated.' }),
      ]),
    ),
  },
  { ref: 'DescribeCustomVocabularyMetadataResponse' },
)

export type DescribeCustomVocabularyMetadataResponse = Static<
  typeof DescribeCustomVocabularyMetadataResponseSchema
>

export const DescribeExportResponseSchema = Type.Object(
  {
    exportId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({ description: 'The unique identifier of the described export.' }),
      ]),
    ),
    resourceSpecification: Type.Optional(
      Type.Intersect([
        ExportResourceSpecificationSchema,
        Type.Any({
          description: 'The bot, bot ID, and optional locale ID of the exported bot or bot locale.',
        }),
      ]),
    ),
    fileFormat: Type.Optional(
      Type.Intersect([
        ImportExportFileFormatSchema,
        Type.Any({ description: 'The file format used in the files that describe the resource. ' }),
      ]),
    ),
    exportStatus: Type.Optional(
      Type.Intersect([
        ExportStatusSchema,
        Type.Any({
          description:
            'The status of the export. When the status is <code>Complete</code> the export archive file is available for download.',
        }),
      ]),
    ),
    failureReasons: Type.Optional(
      Type.Intersect([
        FailureReasonsSchema,
        Type.Any({
          description:
            'If the <code>exportStatus</code> is failed, contains one or more reasons why the export could not be completed.',
        }),
      ]),
    ),
    downloadUrl: Type.Optional(
      Type.Intersect([
        PresignedS3UrlSchema,
        Type.Any({
          description:
            'A pre-signed S3 URL that points to the bot or bot locale archive. The URL is only available for 5 minutes after calling the <code>DescribeExport</code> operation.',
        }),
      ]),
    ),
    creationDateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time that the export was created.' }),
      ]),
    ),
    lastUpdatedDateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The last date and time that the export was updated.' }),
      ]),
    ),
  },
  { ref: 'DescribeExportResponse' },
)

export type DescribeExportResponse = Static<typeof DescribeExportResponseSchema>

export const BotImportSpecificationSchema = Type.Object(
  {
    botName: Type.Intersect([
      NameSchema,
      Type.Any({ description: 'The name that Amazon Lex should use for the bot.' }),
    ]),
    roleArn: Type.Intersect([
      RoleArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the IAM role used to build and run the bot.',
      }),
    ]),
    dataPrivacy: DataPrivacySchema,
    idleSessionTTLInSeconds: Type.Optional(
      Type.Intersect([
        SessionTTLSchema,
        Type.Any({
          description:
            "<p>The time, in seconds, that Amazon Lex should keep information about a user's conversation with the bot. </p> <p>A user interaction remains active for the amount of time specified. If no conversation occurs during this time, the session expires and Amazon Lex deletes any data provided before the timeout.</p> <p>You can specify between 60 (1 minute) and 86,400 (24 hours) seconds.</p>",
        }),
      ]),
    ),
    botTags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            "A list of tags to add to the bot. You can only add tags when you import a bot. You can't use the <code>UpdateBot</code> operation to update tags. To update tags, use the <code>TagResource</code> operation.",
        }),
      ]),
    ),
    testBotAliasTags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            "A list of tags to add to the test alias for a bot. You can only add tags when you import a bot. You can't use the <code>UpdateAlias</code> operation to update tags. To update tags on the test alias, use the <code>TagResource</code> operation.",
        }),
      ]),
    ),
  },
  {
    ref: 'BotImportSpecification',
    description: 'Provides the bot parameters required for importing a bot.',
  },
)

export type BotImportSpecification = Static<typeof BotImportSpecificationSchema>

export const BotLocaleImportSpecificationSchema = Type.Object(
  {
    botId: Type.Intersect([
      IdSchema,
      Type.Any({ description: 'The identifier of the bot to import the locale to.' }),
    ]),
    botVersion: Type.Intersect([
      DraftBotVersionSchema,
      Type.Any({
        description:
          'The version of the bot to import the locale to. This can only be the <code>DRAFT</code> version of the bot.',
      }),
    ]),
    localeId: Type.Intersect([
      LocaleIdSchema,
      Type.Any({
        description:
          'The identifier of the language and locale that the bot will be used in. The string must match one of the supported locales. All of the intents, slot types, and slots used in the bot must have the same locale. For more information, see <a href="https://docs.aws.amazon.com/lexv2/latest/dg/how-languages.html">Supported languages</a>.',
      }),
    ]),
    nluIntentConfidenceThreshold: Type.Optional(
      Type.Intersect([
        ConfidenceThresholdSchema,
        Type.Any({
          description:
            '<p>Determines the threshold where Amazon Lex will insert the <code>AMAZON.FallbackIntent</code>, <code>AMAZON.KendraSearchIntent</code>, or both when returning alternative intents. <code>AMAZON.FallbackIntent</code> and <code>AMAZON.KendraSearchIntent</code> are only inserted if they are configured for the bot. </p> <p>For example, suppose a bot is configured with the confidence threshold of 0.80 and the <code>AMAZON.FallbackIntent</code>. Amazon Lex returns three alternative intents with the following confidence scores: IntentA (0.70), IntentB (0.60), IntentC (0.50). The response from the <code>PostText</code> operation would be:</p> <ul> <li> <p> <code>AMAZON.FallbackIntent</code> </p> </li> <li> <p> <code>IntentA</code> </p> </li> <li> <p> <code>IntentB</code> </p> </li> <li> <p> <code>IntentC</code> </p> </li> </ul>',
        }),
      ]),
    ),
    voiceSettings: Type.Optional(VoiceSettingsSchema),
  },
  {
    ref: 'BotLocaleImportSpecification',
    description: 'Provides the bot locale parameters required for importing a bot locale.',
  },
)

export type BotLocaleImportSpecification = Static<typeof BotLocaleImportSpecificationSchema>

export const CustomVocabularyImportSpecificationSchema = Type.Object(
  {
    botId: Type.Intersect([
      IdSchema,
      Type.Any({ description: 'The identifier of the bot to import the custom vocabulary to.' }),
    ]),
    botVersion: Type.Intersect([
      DraftBotVersionSchema,
      Type.Any({ description: 'The version of the bot to import the custom vocabulary to.' }),
    ]),
    localeId: Type.Intersect([
      LocaleIdSchema,
      Type.Any({
        description:
          'The identifier of the local to import the custom vocabulary to. The value must be <code>en_GB</code>.',
      }),
    ]),
  },
  {
    ref: 'CustomVocabularyImportSpecification',
    description: 'Provides the parameters required for importing a custom vocabulary.',
  },
)

export type CustomVocabularyImportSpecification = Static<
  typeof CustomVocabularyImportSpecificationSchema
>

export const ImportResourceSpecificationSchema = Type.Object(
  {
    botImportSpecification: Type.Optional(
      Type.Intersect([
        BotImportSpecificationSchema,
        Type.Any({ description: 'Parameters for importing a bot.' }),
      ]),
    ),
    botLocaleImportSpecification: Type.Optional(
      Type.Intersect([
        BotLocaleImportSpecificationSchema,
        Type.Any({ description: 'Parameters for importing a bot locale.' }),
      ]),
    ),
    customVocabularyImportSpecification: Type.Optional(CustomVocabularyImportSpecificationSchema),
  },
  {
    ref: 'ImportResourceSpecification',
    description:
      'Provides information about the bot or bot locale that you want to import. You can specify the <code>botImportSpecification</code> or the <code>botLocaleImportSpecification</code>, but not both.',
  },
)

export type ImportResourceSpecification = Static<typeof ImportResourceSpecificationSchema>

export const ImportedResourceIdSchema = Type.String({
  ref: 'ImportedResourceId',
  pattern: '^([0-9a-zA-Z_])+$',
  minLength: 5,
  maxLength: 10,
})

export type ImportedResourceId = Static<typeof ImportedResourceIdSchema>

export const MergeStrategySchema = Type.Union(
  [Type.Literal('Overwrite'), Type.Literal('FailOnConflict'), Type.Literal('Append')],
  { ref: 'MergeStrategy' },
)

export type MergeStrategy = Static<typeof MergeStrategySchema>

export const DescribeImportResponseSchema = Type.Object(
  {
    importId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({ description: 'The unique identifier of the described import.' }),
      ]),
    ),
    resourceSpecification: Type.Optional(
      Type.Intersect([
        ImportResourceSpecificationSchema,
        Type.Any({
          description: 'The specifications of the imported bot, bot locale, or custom vocabulary.',
        }),
      ]),
    ),
    importedResourceId: Type.Optional(
      Type.Intersect([
        ImportedResourceIdSchema,
        Type.Any({
          description:
            'The unique identifier that Amazon Lex assigned to the resource created by the import.',
        }),
      ]),
    ),
    importedResourceName: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name of the imported resource.' })]),
    ),
    mergeStrategy: Type.Optional(
      Type.Intersect([
        MergeStrategySchema,
        Type.Any({
          description:
            'The strategy used when there was a name conflict between the imported resource and an existing resource. When the merge strategy is <code>FailOnConflict</code> existing resources are not overwritten and the import fails.',
        }),
      ]),
    ),
    importStatus: Type.Optional(
      Type.Intersect([
        ImportStatusSchema,
        Type.Any({
          description:
            'The status of the import process. When the status is <code>Completed</code> the resource is imported and ready for use.',
        }),
      ]),
    ),
    failureReasons: Type.Optional(
      Type.Intersect([
        FailureReasonsSchema,
        Type.Any({
          description:
            'If the <code>importStatus</code> field is <code>Failed</code>, this provides one or more reasons for the failure.',
        }),
      ]),
    ),
    creationDateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time that the import was created.' }),
      ]),
    ),
    lastUpdatedDateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time that the import was last updated.' }),
      ]),
    ),
  },
  { ref: 'DescribeImportResponse' },
)

export type DescribeImportResponse = Static<typeof DescribeImportResponseSchema>

export const PriorityValueSchema = Type.Integer({ ref: 'PriorityValue', minimum: 0, maximum: 100 })

export type PriorityValue = Static<typeof PriorityValueSchema>

export const SlotPrioritySchema = Type.Object(
  {
    priority: Type.Intersect([
      PriorityValueSchema,
      Type.Any({ description: 'The priority that a slot should be elicited.' }),
    ]),
    slotId: Type.Intersect([
      IdSchema,
      Type.Any({ description: 'The unique identifier of the slot.' }),
    ]),
  },
  {
    ref: 'SlotPriority',
    description:
      'Sets the priority that Amazon Lex should use when eliciting slot values from a user.',
  },
)

export type SlotPriority = Static<typeof SlotPrioritySchema>

export const SlotPrioritiesListSchema = Type.Array(SlotPrioritySchema, {
  ref: 'SlotPrioritiesList',
})

export type SlotPrioritiesList = Static<typeof SlotPrioritiesListSchema>

export const DescribeIntentResponseSchema = Type.Object(
  {
    intentId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description: 'The unique identifier assigned to the intent when it was created.',
        }),
      ]),
    ),
    intentName: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name specified for the intent.' })]),
    ),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The description of the intent.' }),
      ]),
    ),
    parentIntentSignature: Type.Optional(
      Type.Intersect([
        IntentSignatureSchema,
        Type.Any({
          description:
            'The identifier of the built-in intent that this intent is derived from, if any.',
        }),
      ]),
    ),
    sampleUtterances: Type.Optional(
      Type.Intersect([
        SampleUtterancesListSchema,
        Type.Any({ description: 'User utterances that trigger this intent.' }),
      ]),
    ),
    dialogCodeHook: Type.Optional(
      Type.Intersect([
        DialogCodeHookSettingsSchema,
        Type.Any({
          description:
            'The Lambda function called during each turn of a conversation with the intent.',
        }),
      ]),
    ),
    fulfillmentCodeHook: Type.Optional(
      Type.Intersect([
        FulfillmentCodeHookSettingsSchema,
        Type.Any({
          description:
            'The Lambda function called when the intent is complete and ready for fulfillment.',
        }),
      ]),
    ),
    slotPriorities: Type.Optional(
      Type.Intersect([
        SlotPrioritiesListSchema,
        Type.Any({
          description:
            'The list that determines the priority that slots should be elicited from the user.',
        }),
      ]),
    ),
    intentConfirmationSetting: Type.Optional(
      Type.Intersect([
        IntentConfirmationSettingSchema,
        Type.Any({
          description:
            'Prompts that Amazon Lex sends to the user to confirm completion of an intent.',
        }),
      ]),
    ),
    intentClosingSetting: Type.Optional(
      Type.Intersect([
        IntentClosingSettingSchema,
        Type.Any({
          description: 'The response that Amazon Lex sends to when the intent is closed.',
        }),
      ]),
    ),
    inputContexts: Type.Optional(
      Type.Intersect([
        InputContextsListSchema,
        Type.Any({
          description:
            'A list of contexts that must be active for the intent to be considered for sending to the user.',
        }),
      ]),
    ),
    outputContexts: Type.Optional(
      Type.Intersect([
        OutputContextsListSchema,
        Type.Any({
          description: 'A list of contexts that are activated when the intent is fulfilled.',
        }),
      ]),
    ),
    kendraConfiguration: Type.Optional(
      Type.Intersect([
        KendraConfigurationSchema,
        Type.Any({
          description:
            'Configuration information required to use the <code>AMAZON.KendraSearchIntent</code> intent.',
        }),
      ]),
    ),
    botId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({ description: 'The identifier of the bot associated with the intent.' }),
      ]),
    ),
    botVersion: Type.Optional(
      Type.Intersect([
        DraftBotVersionSchema,
        Type.Any({ description: 'The version of the bot associated with the intent.' }),
      ]),
    ),
    localeId: Type.Optional(
      Type.Intersect([
        LocaleIdSchema,
        Type.Any({ description: 'The language and locale specified for the intent.' }),
      ]),
    ),
    creationDateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'A timestamp of the date and time that the intent was created.' }),
      ]),
    ),
    lastUpdatedDateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'A timestamp of the date and time that the intent was last updated.',
        }),
      ]),
    ),
    initialResponseSetting: Type.Optional(
      Type.Intersect([InitialResponseSettingSchema, Type.Any({ description: '<p/>' })]),
    ),
  },
  { ref: 'DescribeIntentResponse' },
)

export type DescribeIntentResponse = Static<typeof DescribeIntentResponseSchema>

export const PolicySchema = Type.String({ ref: 'Policy', minLength: 2 })

export type Policy = Static<typeof PolicySchema>

export const DescribeResourcePolicyResponseSchema = Type.Object(
  {
    resourceArn: Type.Optional(
      Type.Intersect([
        AmazonResourceNameSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the bot or bot alias that the resource policy is attached to.',
        }),
      ]),
    ),
    policy: Type.Optional(
      Type.Intersect([
        PolicySchema,
        Type.Any({
          description:
            'The JSON structure that contains the resource policy. For more information about the contents of a JSON policy document, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies.html"> IAM JSON policy reference </a>.',
        }),
      ]),
    ),
    revisionId: Type.Optional(
      Type.Intersect([
        RevisionIdSchema,
        Type.Any({
          description:
            'The current revision of the resource policy. Use the revision ID to make sure that you are updating the most current version of a resource policy when you add a policy statement to a resource, delete a resource, or update a resource.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeResourcePolicyResponse' },
)

export type DescribeResourcePolicyResponse = Static<typeof DescribeResourcePolicyResponseSchema>

export const DescribeSlotResponseSchema = Type.Object(
  {
    slotId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({ description: 'The unique identifier generated for the slot.' }),
      ]),
    ),
    slotName: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name specified for the slot.' })]),
    ),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The description specified for the slot.' }),
      ]),
    ),
    slotTypeId: Type.Optional(
      Type.Intersect([
        BuiltInOrCustomSlotTypeIdSchema,
        Type.Any({
          description:
            'The identifier of the slot type that determines the values entered into the slot.',
        }),
      ]),
    ),
    valueElicitationSetting: Type.Optional(
      Type.Intersect([
        SlotValueElicitationSettingSchema,
        Type.Any({ description: 'Prompts that Amazon Lex uses to elicit a value for the slot.' }),
      ]),
    ),
    obfuscationSetting: Type.Optional(
      Type.Intersect([
        ObfuscationSettingSchema,
        Type.Any({
          description:
            'Whether slot values are shown in Amazon CloudWatch logs. If the value is <code>None</code>, the actual value of the slot is shown in logs.',
        }),
      ]),
    ),
    botId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({ description: 'The identifier of the bot associated with the slot.' }),
      ]),
    ),
    botVersion: Type.Optional(
      Type.Intersect([
        BotVersionSchema,
        Type.Any({ description: 'The version of the bot associated with the slot.' }),
      ]),
    ),
    localeId: Type.Optional(
      Type.Intersect([
        LocaleIdSchema,
        Type.Any({ description: 'The language and locale specified for the slot.' }),
      ]),
    ),
    intentId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({ description: 'The identifier of the intent associated with the slot.' }),
      ]),
    ),
    creationDateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'A timestamp of the date and time that the slot was created.' }),
      ]),
    ),
    lastUpdatedDateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'A timestamp of the date and time that the slot was last updated.',
        }),
      ]),
    ),
    multipleValuesSetting: Type.Optional(
      Type.Intersect([
        MultipleValuesSettingSchema,
        Type.Any({
          description:
            '<p>Indicates whether the slot accepts multiple values in a single utterance.</p> <p>If the <code>multipleValuesSetting</code> is not set, the default value is <code>false</code>.</p>',
        }),
      ]),
    ),
    subSlotSetting: Type.Optional(
      Type.Intersect([
        SubSlotSettingSchema,
        Type.Any({
          description:
            'Specifications for the constituent sub slots and the expression for the composite slot.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeSlotResponse' },
)

export type DescribeSlotResponse = Static<typeof DescribeSlotResponseSchema>

export const DescribeSlotTypeResponseSchema = Type.Object(
  {
    slotTypeId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({ description: 'The unique identifier for the slot type.' }),
      ]),
    ),
    slotTypeName: Type.Optional(
      Type.Intersect([
        NameSchema,
        Type.Any({ description: 'The name specified for the slot type.' }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The description specified for the slot type.' }),
      ]),
    ),
    slotTypeValues: Type.Optional(
      Type.Intersect([
        SlotTypeValuesSchema,
        Type.Any({
          description:
            'The values that the slot type can take. Includes any synonyms for the slot type values.',
        }),
      ]),
    ),
    valueSelectionSetting: Type.Optional(
      Type.Intersect([
        SlotValueSelectionSettingSchema,
        Type.Any({
          description:
            'The strategy that Amazon Lex uses to choose a value from a list of possible values.',
        }),
      ]),
    ),
    parentSlotTypeSignature: Type.Optional(
      Type.Intersect([
        SlotTypeSignatureSchema,
        Type.Any({ description: 'The built in slot type used as a parent to this slot type.' }),
      ]),
    ),
    botId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({ description: 'The identifier of the bot associated with the slot type.' }),
      ]),
    ),
    botVersion: Type.Optional(
      Type.Intersect([
        BotVersionSchema,
        Type.Any({ description: 'The version of the bot associated with the slot type.' }),
      ]),
    ),
    localeId: Type.Optional(
      Type.Intersect([
        LocaleIdSchema,
        Type.Any({ description: 'The language and locale specified for the slot type.' }),
      ]),
    ),
    creationDateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'A timestamp of the date and time that the slot type was created.',
        }),
      ]),
    ),
    lastUpdatedDateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'A timestamp of the date and time that the slot type was last updated.',
        }),
      ]),
    ),
    externalSourceSetting: Type.Optional(ExternalSourceSettingSchema),
    compositeSlotTypeSetting: Type.Optional(
      Type.Intersect([
        CompositeSlotTypeSettingSchema,
        Type.Any({ description: 'Specifications for a composite slot type.' }),
      ]),
    ),
  },
  { ref: 'DescribeSlotTypeResponse' },
)

export type DescribeSlotTypeResponse = Static<typeof DescribeSlotTypeResponseSchema>

export const TimeDimensionSchema = Type.Union(
  [Type.Literal('Hours'), Type.Literal('Days'), Type.Literal('Weeks')],
  { ref: 'TimeDimension' },
)

export type TimeDimension = Static<typeof TimeDimensionSchema>

export const TimeValueSchema = Type.Integer({ ref: 'TimeValue', minimum: 1, maximum: 24 })

export type TimeValue = Static<typeof TimeValueSchema>

export const RelativeAggregationDurationSchema = Type.Object(
  {
    timeDimension: Type.Intersect([
      TimeDimensionSchema,
      Type.Any({
        description: 'The type of time period that the <code>timeValue</code> field represents. ',
      }),
    ]),
    timeValue: Type.Intersect([
      TimeValueSchema,
      Type.Any({
        description:
          '<p>The period of the time window to gather statistics for. The valid value depends on the setting of the <code>timeDimension</code> field.</p> <ul> <li> <p> <code>Hours</code> - 1/3/6/12/24</p> </li> <li> <p> <code>Days</code> - 3</p> </li> <li> <p> <code>Weeks</code> - 1/2</p> </li> </ul>',
      }),
    ]),
  },
  {
    ref: 'RelativeAggregationDuration',
    description:
      '<p>Specifies the time window that utterance statistics are returned for. The time window is always relative to the last time that the that utterances were aggregated. For example, if the <code>ListAggregatedUtterances</code> operation is called at 1600, the time window is set to 1 hour, and the last refresh time was 1530, only utterances made between 1430 and 1530 are returned.</p> <p>You can choose the time window that statistics should be returned for.</p> <ul> <li> <p> <b>Hours</b> - You can request utterance statistics for 1, 3, 6, 12, or 24 hour time windows. Statistics are refreshed every half hour for 1 hour time windows, and hourly for the other time windows.</p> </li> <li> <p> <b>Days</b> - You can request utterance statistics for 3 days. Statistics are refreshed every 6 hours.</p> </li> <li> <p> <b>Weeks</b> - You can see statistics for one or two weeks. Statistics are refreshed every 12 hours for one week time windows, and once per day for two week time windows.</p> </li> </ul>',
  },
)

export type RelativeAggregationDuration = Static<typeof RelativeAggregationDurationSchema>

export const UtteranceAggregationDurationSchema = Type.Object(
  {
    relativeAggregationDuration: Type.Intersect([
      RelativeAggregationDurationSchema,
      Type.Any({ description: 'The desired time window for aggregating utterances. ' }),
    ]),
  },
  {
    ref: 'UtteranceAggregationDuration',
    description:
      'Provides parameters for setting the time window and duration for aggregating utterance data.',
  },
)

export type UtteranceAggregationDuration = Static<typeof UtteranceAggregationDurationSchema>

export const HitCountSchema = Type.Integer({ ref: 'HitCount' })

export type HitCount = Static<typeof HitCountSchema>

export const MissedCountSchema = Type.Integer({ ref: 'MissedCount' })

export type MissedCount = Static<typeof MissedCountSchema>

export const AggregatedUtterancesSummarySchema = Type.Object(
  {
    utterance: Type.Optional(
      Type.Intersect([
        UtteranceSchema,
        Type.Any({
          description:
            'The text of the utterance. If the utterance was used with the <code>RecognizeUtterance</code> operation, the text is the transcription of the audio utterance.',
        }),
      ]),
    ),
    hitCount: Type.Optional(
      Type.Intersect([
        HitCountSchema,
        Type.Any({
          description:
            'The number of times that the utterance was detected by Amazon Lex during the time period. When an utterance is detected, it activates an intent or a slot.',
        }),
      ]),
    ),
    missedCount: Type.Optional(
      Type.Intersect([
        MissedCountSchema,
        Type.Any({
          description:
            "The number of times that the utterance was missed by Amazon Lex An utterance is missed when it doesn't activate an intent or slot.",
        }),
      ]),
    ),
    utteranceFirstRecordedInAggregationDuration: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date and time that the utterance was first recorded in the time window for aggregation. An utterance may have been sent to Amazon Lex before that time, but only utterances within the time window are counted.',
        }),
      ]),
    ),
    utteranceLastRecordedInAggregationDuration: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The last date and time that an utterance was recorded in the time window for aggregation. An utterance may be sent to Amazon Lex after that time, but only utterances within the time window are counted.',
        }),
      ]),
    ),
    containsDataFromDeletedResources: Type.Optional(
      Type.Intersect([
        BoxedBooleanSchema,
        Type.Any({
          description:
            'Aggregated utterance data may contain utterances from versions of your bot that have since been deleted. When the aggregated contains this kind of data, this field is set to true.',
        }),
      ]),
    ),
  },
  {
    ref: 'AggregatedUtterancesSummary',
    description:
      'Provides summary information for aggregated utterances. The <code>ListAggregatedUtterances</code> operations combines all instances of the same utterance into a single aggregated summary.',
  },
)

export type AggregatedUtterancesSummary = Static<typeof AggregatedUtterancesSummarySchema>

export const AggregatedUtterancesSummaryListSchema = Type.Array(AggregatedUtterancesSummarySchema, {
  ref: 'AggregatedUtterancesSummaryList',
})

export type AggregatedUtterancesSummaryList = Static<typeof AggregatedUtterancesSummaryListSchema>

export const NextTokenSchema = Type.String({ ref: 'NextToken' })

export type NextToken = Static<typeof NextTokenSchema>

export const ListAggregatedUtterancesResponseSchema = Type.Object(
  {
    botId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({ description: 'The identifier of the bot that contains the utterances.' }),
      ]),
    ),
    botAliasId: Type.Optional(
      Type.Intersect([
        BotAliasIdSchema,
        Type.Any({
          description:
            "The identifier of the bot alias that contains the utterances. If you specified the bot version, the bot alias ID isn't returned.",
        }),
      ]),
    ),
    botVersion: Type.Optional(
      Type.Intersect([
        BotVersionSchema,
        Type.Any({
          description:
            "The identifier of the bot version that contains the utterances. If you specified the bot alias, the bot version isn't returned.",
        }),
      ]),
    ),
    localeId: Type.Optional(
      Type.Intersect([
        LocaleIdSchema,
        Type.Any({
          description: 'The identifier of the language and locale that the utterances are in.',
        }),
      ]),
    ),
    aggregationDuration: Type.Optional(
      Type.Intersect([
        UtteranceAggregationDurationSchema,
        Type.Any({ description: 'The time period used to aggregate the utterance data.' }),
      ]),
    ),
    aggregationWindowStartTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date and time that the aggregation window begins. Only data collected after this time is returned in the results.',
        }),
      ]),
    ),
    aggregationWindowEndTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date and time that the aggregation window ends. Only data collected between the start time and the end time are returned in the results. ',
        }),
      ]),
    ),
    aggregationLastRefreshedDateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            '<p>The last date and time that the aggregated data was collected. The time period depends on the length of the aggregation window.</p> <ul> <li> <p> <b>Hours</b> - for 1 hour time window, every half hour; otherwise every hour.</p> </li> <li> <p> <b>Days</b> - every 6 hours</p> </li> <li> <p> <b>Weeks</b> - for a one week time window, every 12 hours; otherwise, every day</p> </li> </ul>',
        }),
      ]),
    ),
    aggregatedUtterancesSummaries: Type.Optional(
      Type.Intersect([
        AggregatedUtterancesSummaryListSchema,
        Type.Any({
          description:
            'Summaries of the aggregated utterance data. Each response contains information about the number of times that the utterance was seen during the time period, whether it was detected or missed, and when it was seen during the time period.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A token that indicates whether there are more results to return in a response to the <code>ListAggregatedUtterances</code> operation. If the <code>nextToken</code> field is present, you send the contents as the <code>nextToken</code> parameter of a <code>ListAggregatedUtterances</code> operation request to get the next page of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListAggregatedUtterancesResponse' },
)

export type ListAggregatedUtterancesResponse = Static<typeof ListAggregatedUtterancesResponseSchema>

export const AggregatedUtterancesSortAttributeSchema = Type.Union(
  [Type.Literal('HitCount'), Type.Literal('MissedCount')],
  { ref: 'AggregatedUtterancesSortAttribute' },
)

export type AggregatedUtterancesSortAttribute = Static<
  typeof AggregatedUtterancesSortAttributeSchema
>

export const SortOrderSchema = Type.Union([Type.Literal('Ascending'), Type.Literal('Descending')], {
  ref: 'SortOrder',
})

export type SortOrder = Static<typeof SortOrderSchema>

export const AggregatedUtterancesFilterNameSchema = Type.Literal('Utterance', {
  ref: 'AggregatedUtterancesFilterName',
})

export type AggregatedUtterancesFilterName = Static<typeof AggregatedUtterancesFilterNameSchema>

export const FilterValueSchema = Type.String({
  ref: 'FilterValue',
  pattern: '^[0-9a-zA-Z_()\\s-]+$',
  minLength: 1,
  maxLength: 100,
})

export type FilterValue = Static<typeof FilterValueSchema>

export const FilterValuesSchema = Type.Array(FilterValueSchema, {
  ref: 'FilterValues',
  minItems: 1,
  maxItems: 1,
})

export type FilterValues = Static<typeof FilterValuesSchema>

export const AggregatedUtterancesFilterOperatorSchema = Type.Union(
  [Type.Literal('CO'), Type.Literal('EQ')],
  { ref: 'AggregatedUtterancesFilterOperator' },
)

export type AggregatedUtterancesFilterOperator = Static<
  typeof AggregatedUtterancesFilterOperatorSchema
>

export const AggregatedUtterancesFilterSchema = Type.Object(
  {
    name: Type.Intersect([
      AggregatedUtterancesFilterNameSchema,
      Type.Any({ description: 'The name of the field to filter the utterance list.' }),
    ]),
    values: Type.Intersect([
      FilterValuesSchema,
      Type.Any({ description: 'The value to use for filtering the list of bots.' }),
    ]),
    operator: Type.Intersect([
      AggregatedUtterancesFilterOperatorSchema,
      Type.Any({
        description:
          'The operator to use for the filter. Specify <code>EQ</code> when the <code>ListAggregatedUtterances</code> operation should return only utterances that equal the specified value. Specify <code>CO</code> when the <code>ListAggregatedUtterances</code> operation should return utterances that contain the specified value.',
      }),
    ]),
  },
  {
    ref: 'AggregatedUtterancesFilter',
    description:
      'Filters responses returned by the <code>ListAggregatedUtterances</code> operation.',
  },
)

export type AggregatedUtterancesFilter = Static<typeof AggregatedUtterancesFilterSchema>

export const BotAliasSummarySchema = Type.Object(
  {
    botAliasId: Type.Optional(
      Type.Intersect([
        BotAliasIdSchema,
        Type.Any({
          description:
            'The unique identifier assigned to the bot alias. You can use this ID to get detailed information about the alias using the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_DescribeBotAlias.html">DescribeBotAlias</a> operation.',
        }),
      ]),
    ),
    botAliasName: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name of the bot alias.' })]),
    ),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The description of the bot alias.' }),
      ]),
    ),
    botVersion: Type.Optional(
      Type.Intersect([
        BotVersionSchema,
        Type.Any({ description: 'The version of the bot that the bot alias references.' }),
      ]),
    ),
    botAliasStatus: Type.Optional(
      Type.Intersect([
        BotAliasStatusSchema,
        Type.Any({
          description:
            'The current state of the bot alias. If the status is <code>Available</code>, the alias is ready for use.',
        }),
      ]),
    ),
    creationDateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'A timestamp of the date and time that the bot alias was created.',
        }),
      ]),
    ),
    lastUpdatedDateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'A timestamp of the date and time that the bot alias was last updated.',
        }),
      ]),
    ),
  },
  {
    ref: 'BotAliasSummary',
    description:
      'Summary information about bot aliases returned from the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_ListBotAliases.html">ListBotAliases</a> operation.',
  },
)

export type BotAliasSummary = Static<typeof BotAliasSummarySchema>

export const BotAliasSummaryListSchema = Type.Array(BotAliasSummarySchema, {
  ref: 'BotAliasSummaryList',
})

export type BotAliasSummaryList = Static<typeof BotAliasSummaryListSchema>

export const ListBotAliasesResponseSchema = Type.Object(
  {
    botAliasSummaries: Type.Optional(
      Type.Intersect([
        BotAliasSummaryListSchema,
        Type.Any({
          description:
            'Summary information for the bot aliases that meet the filter criteria specified in the request. The length of the list is specified in the <code>maxResults</code> parameter of the request. If there are more aliases available, the <code>nextToken</code> field contains a token to get the next page of results.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A token that indicates whether there are more results to return in a response to the <code>ListBotAliases</code> operation. If the <code>nextToken</code> field is present, you send the contents as the <code>nextToken</code> parameter of a <code>ListBotAliases</code> operation request to get the next page of results.',
        }),
      ]),
    ),
    botId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({ description: 'The identifier of the bot associated with the aliases.' }),
      ]),
    ),
  },
  { ref: 'ListBotAliasesResponse' },
)

export type ListBotAliasesResponse = Static<typeof ListBotAliasesResponseSchema>

export const BotLocaleSummarySchema = Type.Object(
  {
    localeId: Type.Optional(
      Type.Intersect([
        LocaleIdSchema,
        Type.Any({ description: 'The language and locale of the bot locale.' }),
      ]),
    ),
    localeName: Type.Optional(
      Type.Intersect([LocaleNameSchema, Type.Any({ description: 'The name of the bot locale.' })]),
    ),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The description of the bot locale.' }),
      ]),
    ),
    botLocaleStatus: Type.Optional(
      Type.Intersect([
        BotLocaleStatusSchema,
        Type.Any({
          description:
            'The current status of the bot locale. When the status is <code>Built</code> the locale is ready for use.',
        }),
      ]),
    ),
    lastUpdatedDateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'A timestamp of the date and time that the bot locale was last updated.',
        }),
      ]),
    ),
    lastBuildSubmittedDateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'A timestamp of the date and time that the bot locale was last built.',
        }),
      ]),
    ),
  },
  {
    ref: 'BotLocaleSummary',
    description:
      'Summary information about bot locales returned by the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_ListBotLocales.html">ListBotLocales</a> operation.',
  },
)

export type BotLocaleSummary = Static<typeof BotLocaleSummarySchema>

export const BotLocaleSummaryListSchema = Type.Array(BotLocaleSummarySchema, {
  ref: 'BotLocaleSummaryList',
})

export type BotLocaleSummaryList = Static<typeof BotLocaleSummaryListSchema>

export const ListBotLocalesResponseSchema = Type.Object(
  {
    botId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({ description: 'The identifier of the bot to list locales for.' }),
      ]),
    ),
    botVersion: Type.Optional(
      Type.Intersect([BotVersionSchema, Type.Any({ description: 'The version of the bot.' })]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A token that indicates whether there are more results to return in a response to the <code>ListBotLocales</code> operation. If the <code>nextToken</code> field is present, you send the contents as the <code>nextToken</code> parameter of a <code>ListBotLocales</code> operation request to get the next page of results.',
        }),
      ]),
    ),
    botLocaleSummaries: Type.Optional(
      Type.Intersect([
        BotLocaleSummaryListSchema,
        Type.Any({
          description:
            'Summary information for the locales that meet the filter criteria specified in the request. The length of the list is specified in the <code>maxResults</code> parameter of the request. If there are more locales available, the <code>nextToken</code> field contains a token to get the next page of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListBotLocalesResponse' },
)

export type ListBotLocalesResponse = Static<typeof ListBotLocalesResponseSchema>

export const BotLocaleSortAttributeSchema = Type.Literal('BotLocaleName', {
  ref: 'BotLocaleSortAttribute',
})

export type BotLocaleSortAttribute = Static<typeof BotLocaleSortAttributeSchema>

export const BotLocaleFilterNameSchema = Type.Literal('BotLocaleName', {
  ref: 'BotLocaleFilterName',
})

export type BotLocaleFilterName = Static<typeof BotLocaleFilterNameSchema>

export const BotLocaleFilterOperatorSchema = Type.Union([Type.Literal('CO'), Type.Literal('EQ')], {
  ref: 'BotLocaleFilterOperator',
})

export type BotLocaleFilterOperator = Static<typeof BotLocaleFilterOperatorSchema>

export const BotLocaleFilterSchema = Type.Object(
  {
    name: Type.Intersect([
      BotLocaleFilterNameSchema,
      Type.Any({ description: 'The name of the field to filter the list of bots.' }),
    ]),
    values: Type.Intersect([
      FilterValuesSchema,
      Type.Any({ description: 'The value to use for filtering the list of bots.' }),
    ]),
    operator: Type.Intersect([
      BotLocaleFilterOperatorSchema,
      Type.Any({
        description:
          'The operator to use for the filter. Specify <code>EQ</code> when the <code>ListBotLocales</code> operation should return only aliases that equal the specified value. Specify <code>CO</code> when the <code>ListBotLocales</code> operation should return aliases that contain the specified value.',
      }),
    ]),
  },
  {
    ref: 'BotLocaleFilter',
    description: 'Filters responses returned by the <code>ListBotLocales</code> operation.',
  },
)

export type BotLocaleFilter = Static<typeof BotLocaleFilterSchema>

export const BotRecommendationSummarySchema = Type.Object(
  {
    botRecommendationStatus: Type.Intersect([
      BotRecommendationStatusSchema,
      Type.Any({
        description:
          '<p>The status of the bot recommendation.</p> <p>If the status is Failed, then the reasons for the failure are listed in the failureReasons field. </p>',
      }),
    ]),
    botRecommendationId: Type.Intersect([
      IdSchema,
      Type.Any({ description: 'The unique identifier of the bot recommendation to be updated.' }),
    ]),
    creationDateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'A timestamp of the date and time that the bot recommendation was created.',
        }),
      ]),
    ),
    lastUpdatedDateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'A timestamp of the date and time that the bot recommendation was last updated.',
        }),
      ]),
    ),
  },
  { ref: 'BotRecommendationSummary', description: 'A summary of the bot recommendation.' },
)

export type BotRecommendationSummary = Static<typeof BotRecommendationSummarySchema>

export const BotRecommendationSummaryListSchema = Type.Array(BotRecommendationSummarySchema, {
  ref: 'BotRecommendationSummaryList',
})

export type BotRecommendationSummaryList = Static<typeof BotRecommendationSummaryListSchema>

export const ListBotRecommendationsResponseSchema = Type.Object(
  {
    botId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description:
            'The unique identifier of the bot that contains the bot recommendation list.',
        }),
      ]),
    ),
    botVersion: Type.Optional(
      Type.Intersect([
        DraftBotVersionSchema,
        Type.Any({
          description: 'The version of the bot that contains the bot recommendation list.',
        }),
      ]),
    ),
    localeId: Type.Optional(
      Type.Intersect([
        LocaleIdSchema,
        Type.Any({
          description: 'The identifier of the language and locale of the bot recommendation list.',
        }),
      ]),
    ),
    botRecommendationSummaries: Type.Optional(
      Type.Intersect([
        BotRecommendationSummaryListSchema,
        Type.Any({
          description:
            'Summary information for the bot recommendations that meet the filter specified in this request. The length of the list is specified in the maxResults parameter of the request. If there are more bot recommendations available, the nextToken field contains a token to get the next page of results.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A token that indicates whether there are more results to return in a response to the ListBotRecommendations operation. If the nextToken field is present, you send the contents as the nextToken parameter of a ListBotRecommendations operation request to get the next page of results. ',
        }),
      ]),
    ),
  },
  { ref: 'ListBotRecommendationsResponse' },
)

export type ListBotRecommendationsResponse = Static<typeof ListBotRecommendationsResponseSchema>

export const BotVersionSummarySchema = Type.Object(
  {
    botName: Type.Optional(
      Type.Intersect([
        NameSchema,
        Type.Any({ description: 'The name of the bot associated with the version.' }),
      ]),
    ),
    botVersion: Type.Optional(
      Type.Intersect([
        BotVersionSchema,
        Type.Any({
          description:
            'The numeric version of the bot, or <code>DRAFT</code> to indicate that this is the version of the bot that can be updated..',
        }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The description of the version.' }),
      ]),
    ),
    botStatus: Type.Optional(
      Type.Intersect([
        BotStatusSchema,
        Type.Any({
          description:
            'The status of the bot. When the status is available, the version of the bot is ready for use.',
        }),
      ]),
    ),
    creationDateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'A timestamp of the date and time that the version was created.' }),
      ]),
    ),
  },
  {
    ref: 'BotVersionSummary',
    description:
      'Summary information about a bot version returned by the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_ListBotVersions.html">ListBotVersions</a> operation.',
  },
)

export type BotVersionSummary = Static<typeof BotVersionSummarySchema>

export const BotVersionSummaryListSchema = Type.Array(BotVersionSummarySchema, {
  ref: 'BotVersionSummaryList',
})

export type BotVersionSummaryList = Static<typeof BotVersionSummaryListSchema>

export const ListBotVersionsResponseSchema = Type.Object(
  {
    botId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({ description: 'The identifier of the bot to list versions for.' }),
      ]),
    ),
    botVersionSummaries: Type.Optional(
      Type.Intersect([
        BotVersionSummaryListSchema,
        Type.Any({
          description:
            'Summary information for the bot versions that meet the filter criteria specified in the request. The length of the list is specified in the <code>maxResults</code> parameter of the request. If there are more versions available, the <code>nextToken</code> field contains a token to get the next page of results.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A token that indicates whether there are more results to return in a response to the <code>ListBotVersions</code> operation. If the <code>nextToken</code> field is present, you send the contents as the <code>nextToken</code> parameter of a <code>ListBotAliases</code> operation request to get the next page of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListBotVersionsResponse' },
)

export type ListBotVersionsResponse = Static<typeof ListBotVersionsResponseSchema>

export const BotVersionSortAttributeSchema = Type.Literal('BotVersion', {
  ref: 'BotVersionSortAttribute',
})

export type BotVersionSortAttribute = Static<typeof BotVersionSortAttributeSchema>

export const BotSummarySchema = Type.Object(
  {
    botId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description:
            'The unique identifier assigned to the bot. Use this ID to get detailed information about the bot with the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_DescribeBot.html">DescribeBot</a> operation.',
        }),
      ]),
    ),
    botName: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name of the bot.' })]),
    ),
    description: Type.Optional(
      Type.Intersect([DescriptionSchema, Type.Any({ description: 'The description of the bot.' })]),
    ),
    botStatus: Type.Optional(
      Type.Intersect([
        BotStatusSchema,
        Type.Any({
          description:
            'The current status of the bot. When the status is <code>Available</code> the bot is ready for use.',
        }),
      ]),
    ),
    latestBotVersion: Type.Optional(
      Type.Intersect([
        NumericalBotVersionSchema,
        Type.Any({ description: 'The latest numerical version in use for the bot.' }),
      ]),
    ),
    lastUpdatedDateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time that the bot was last updated.' }),
      ]),
    ),
    botType: Type.Optional(
      Type.Intersect([BotTypeSchema, Type.Any({ description: 'The type of the bot.' })]),
    ),
  },
  {
    ref: 'BotSummary',
    description:
      'Summary information about a bot returned by the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_ListBots.html">ListBots</a> operation.',
  },
)

export type BotSummary = Static<typeof BotSummarySchema>

export const BotSummaryListSchema = Type.Array(BotSummarySchema, { ref: 'BotSummaryList' })

export type BotSummaryList = Static<typeof BotSummaryListSchema>

export const ListBotsResponseSchema = Type.Object(
  {
    botSummaries: Type.Optional(
      Type.Intersect([
        BotSummaryListSchema,
        Type.Any({
          description:
            'Summary information for the bots that meet the filter criteria specified in the request. The length of the list is specified in the <code>maxResults</code> parameter of the request. If there are more bots available, the <code>nextToken</code> field contains a token to the next page of results.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A token that indicates whether there are more results to return in a response to the <code>ListBots</code> operation. If the <code>nextToken</code> field is present, you send the contents as the <code>nextToken</code> parameter of a <code>ListBots</code> operation request to get the next page of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListBotsResponse' },
)

export type ListBotsResponse = Static<typeof ListBotsResponseSchema>

export const BotSortAttributeSchema = Type.Literal('BotName', { ref: 'BotSortAttribute' })

export type BotSortAttribute = Static<typeof BotSortAttributeSchema>

export const BotFilterNameSchema = Type.Union([Type.Literal('BotName'), Type.Literal('BotType')], {
  ref: 'BotFilterName',
})

export type BotFilterName = Static<typeof BotFilterNameSchema>

export const BotFilterOperatorSchema = Type.Union(
  [Type.Literal('CO'), Type.Literal('EQ'), Type.Literal('NE')],
  { ref: 'BotFilterOperator' },
)

export type BotFilterOperator = Static<typeof BotFilterOperatorSchema>

export const BotFilterSchema = Type.Object(
  {
    name: Type.Intersect([
      BotFilterNameSchema,
      Type.Any({ description: 'The name of the field to filter the list of bots.' }),
    ]),
    values: Type.Intersect([
      FilterValuesSchema,
      Type.Any({ description: 'The value to use for filtering the list of bots.' }),
    ]),
    operator: Type.Intersect([
      BotFilterOperatorSchema,
      Type.Any({
        description:
          'The operator to use for the filter. Specify <code>EQ</code> when the <code>ListBots</code> operation should return only aliases that equal the specified value. Specify <code>CO</code> when the <code>ListBots</code> operation should return aliases that contain the specified value.',
      }),
    ]),
  },
  {
    ref: 'BotFilter',
    description: 'Filters the responses returned by the <code>ListBots</code> operation.',
  },
)

export type BotFilter = Static<typeof BotFilterSchema>

export const BuiltInIntentSummarySchema = Type.Object(
  {
    intentSignature: Type.Optional(
      Type.Intersect([
        IntentSignatureSchema,
        Type.Any({
          description:
            'The signature of the built-in intent. Use this to specify the parent intent of a derived intent.',
        }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The description of the intent.' }),
      ]),
    ),
  },
  {
    ref: 'BuiltInIntentSummary',
    description:
      'Provides summary information about a built-in intent for the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_ListBuiltInIntents.html"> ListBuiltInIntents </a> operation.',
  },
)

export type BuiltInIntentSummary = Static<typeof BuiltInIntentSummarySchema>

export const BuiltInIntentSummaryListSchema = Type.Array(BuiltInIntentSummarySchema, {
  ref: 'BuiltInIntentSummaryList',
})

export type BuiltInIntentSummaryList = Static<typeof BuiltInIntentSummaryListSchema>

export const ListBuiltInIntentsResponseSchema = Type.Object(
  {
    builtInIntentSummaries: Type.Optional(
      Type.Intersect([
        BuiltInIntentSummaryListSchema,
        Type.Any({
          description:
            'Summary information for the built-in intents that meet the filter criteria specified in the request. The length of the list is specified in the <code>maxResults</code> parameter of the request. If there are more intents available, the <code>nextToken</code> field contains a token to get the next page of results.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A token that indicates whether there are more results to return in a response to the <code>ListBuiltInIntents</code> operation. If the <code>nextToken</code> field is present, you send the contents as the <code>nextToken</code> parameter of a <code>ListBotAliases</code> operation request to get the next page of results.',
        }),
      ]),
    ),
    localeId: Type.Optional(
      Type.Intersect([
        LocaleIdSchema,
        Type.Any({ description: 'The language and locale of the intents in the list.' }),
      ]),
    ),
  },
  { ref: 'ListBuiltInIntentsResponse' },
)

export type ListBuiltInIntentsResponse = Static<typeof ListBuiltInIntentsResponseSchema>

export const BuiltInIntentSortAttributeSchema = Type.Literal('IntentSignature', {
  ref: 'BuiltInIntentSortAttribute',
})

export type BuiltInIntentSortAttribute = Static<typeof BuiltInIntentSortAttributeSchema>

export const BuiltInSlotTypeSummarySchema = Type.Object(
  {
    slotTypeSignature: Type.Optional(
      Type.Intersect([
        SlotTypeSignatureSchema,
        Type.Any({
          description:
            'The signature of the built-in slot type. Use this to specify the parent slot type of a derived slot type.',
        }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The description of the built-in slot type.' }),
      ]),
    ),
  },
  {
    ref: 'BuiltInSlotTypeSummary',
    description:
      'Provides summary information about a built-in slot type for the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_ListBuiltInSlotTypes.html"> ListBuiltInSlotTypes </a> operation.',
  },
)

export type BuiltInSlotTypeSummary = Static<typeof BuiltInSlotTypeSummarySchema>

export const BuiltInSlotTypeSummaryListSchema = Type.Array(BuiltInSlotTypeSummarySchema, {
  ref: 'BuiltInSlotTypeSummaryList',
})

export type BuiltInSlotTypeSummaryList = Static<typeof BuiltInSlotTypeSummaryListSchema>

export const ListBuiltInSlotTypesResponseSchema = Type.Object(
  {
    builtInSlotTypeSummaries: Type.Optional(
      Type.Intersect([
        BuiltInSlotTypeSummaryListSchema,
        Type.Any({
          description:
            'Summary information for the built-in slot types that meet the filter criteria specified in the request. The length of the list is specified in the <code>maxResults</code> parameter of the request. If there are more slot types available, the <code>nextToken</code> field contains a token to get the next page of results.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A token that indicates whether there are more results to return in a response to the <code>ListBuiltInSlotTypes</code> operation. If the <code>nextToken</code> field is present, you send the contents as the <code>nextToken</code> parameter of a <code>LIstBuiltInSlotTypes</code> operation request to get the next page of results.',
        }),
      ]),
    ),
    localeId: Type.Optional(
      Type.Intersect([
        LocaleIdSchema,
        Type.Any({ description: 'The language and locale of the slot types in the list.' }),
      ]),
    ),
  },
  { ref: 'ListBuiltInSlotTypesResponse' },
)

export type ListBuiltInSlotTypesResponse = Static<typeof ListBuiltInSlotTypesResponseSchema>

export const BuiltInSlotTypeSortAttributeSchema = Type.Literal('SlotTypeSignature', {
  ref: 'BuiltInSlotTypeSortAttribute',
})

export type BuiltInSlotTypeSortAttribute = Static<typeof BuiltInSlotTypeSortAttributeSchema>

export const ListCustomVocabularyItemsResponseSchema = Type.Object(
  {
    botId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description: 'The identifier of the bot associated with this custom vocabulary.',
        }),
      ]),
    ),
    botVersion: Type.Optional(
      Type.Intersect([
        BotVersionSchema,
        Type.Any({
          description:
            'The identifier of the version of the bot associated with this custom vocabulary.',
        }),
      ]),
    ),
    localeId: Type.Optional(
      Type.Intersect([
        LocaleIdSchema,
        Type.Any({
          description:
            'The identifier of the language and locale where this custom vocabulary is used. The string must match one of the supported locales. For more information, see <a href="https://docs.aws.amazon.com/lexv2/latest/dg/how-languages.html"> Supported Languages </a>.',
        }),
      ]),
    ),
    customVocabularyItems: Type.Optional(
      Type.Intersect([
        CustomVocabularyItemsSchema,
        Type.Any({
          description: 'The custom vocabulary items from the list custom vocabulary response.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description: 'The nextToken identifier to the list custom vocabulary response.',
        }),
      ]),
    ),
  },
  { ref: 'ListCustomVocabularyItemsResponse' },
)

export type ListCustomVocabularyItemsResponse = Static<
  typeof ListCustomVocabularyItemsResponseSchema
>

export const ExportSummarySchema = Type.Object(
  {
    exportId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({ description: 'The unique identifier that Amazon Lex assigned to the export.' }),
      ]),
    ),
    resourceSpecification: Type.Optional(
      Type.Intersect([
        ExportResourceSpecificationSchema,
        Type.Any({ description: 'Information about the bot or bot locale that was exported.' }),
      ]),
    ),
    fileFormat: Type.Optional(
      Type.Intersect([
        ImportExportFileFormatSchema,
        Type.Any({ description: 'The file format used in the export files.' }),
      ]),
    ),
    exportStatus: Type.Optional(
      Type.Intersect([
        ExportStatusSchema,
        Type.Any({
          description:
            'The status of the export. When the status is <code>Completed</code> the export is ready to download.',
        }),
      ]),
    ),
    creationDateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time that the export was created.' }),
      ]),
    ),
    lastUpdatedDateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time that the export was last updated.' }),
      ]),
    ),
  },
  {
    ref: 'ExportSummary',
    description: 'Provides summary information about an export in an export list. ',
  },
)

export type ExportSummary = Static<typeof ExportSummarySchema>

export const ExportSummaryListSchema = Type.Array(ExportSummarySchema, { ref: 'ExportSummaryList' })

export type ExportSummaryList = Static<typeof ExportSummaryListSchema>

export const ListExportsResponseSchema = Type.Object(
  {
    botId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({ description: 'The unique identifier assigned to the bot by Amazon Lex.' }),
      ]),
    ),
    botVersion: Type.Optional(
      Type.Intersect([
        BotVersionSchema,
        Type.Any({ description: 'The version of the bot that was exported.' }),
      ]),
    ),
    exportSummaries: Type.Optional(
      Type.Intersect([
        ExportSummaryListSchema,
        Type.Any({
          description:
            'Summary information for the exports that meet the filter criteria specified in the request. The length of the list is specified in the <code>maxResults</code> parameter. If there are more exports available, the <code>nextToken</code> field contains a token to get the next page of results.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A token that indicates whether there are more results to return in a response to the <code>ListExports</code> operation. If the <code>nextToken</code> field is present, you send the contents as the <code>nextToken</code> parameter of a <code>ListExports</code> operation request to get the next page of results.',
        }),
      ]),
    ),
    localeId: Type.Optional(
      Type.Intersect([
        LocaleIdSchema,
        Type.Any({ description: 'The locale specified in the request.' }),
      ]),
    ),
  },
  { ref: 'ListExportsResponse' },
)

export type ListExportsResponse = Static<typeof ListExportsResponseSchema>

export const ExportSortAttributeSchema = Type.Literal('LastUpdatedDateTime', {
  ref: 'ExportSortAttribute',
})

export type ExportSortAttribute = Static<typeof ExportSortAttributeSchema>

export const ExportFilterNameSchema = Type.Literal('ExportResourceType', {
  ref: 'ExportFilterName',
})

export type ExportFilterName = Static<typeof ExportFilterNameSchema>

export const ExportFilterOperatorSchema = Type.Union([Type.Literal('CO'), Type.Literal('EQ')], {
  ref: 'ExportFilterOperator',
})

export type ExportFilterOperator = Static<typeof ExportFilterOperatorSchema>

export const ExportFilterSchema = Type.Object(
  {
    name: Type.Intersect([
      ExportFilterNameSchema,
      Type.Any({ description: 'The name of the field to use for filtering.' }),
    ]),
    values: Type.Intersect([
      FilterValuesSchema,
      Type.Any({
        description:
          'The values to use to filter the response. The values must be <code>Bot</code>, <code>BotLocale</code>, or <code>CustomVocabulary</code>.',
      }),
    ]),
    operator: Type.Intersect([
      ExportFilterOperatorSchema,
      Type.Any({
        description:
          'The operator to use for the filter. Specify EQ when the <code>ListExports</code> operation should return only resource types that equal the specified value. Specify CO when the <code>ListExports</code> operation should return resource types that contain the specified value.',
      }),
    ]),
  },
  {
    ref: 'ExportFilter',
    description:
      'Filters the response form the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_ListExports.html">ListExports</a> operation',
  },
)

export type ExportFilter = Static<typeof ExportFilterSchema>

export const ImportResourceTypeSchema = Type.Union(
  [Type.Literal('Bot'), Type.Literal('BotLocale'), Type.Literal('CustomVocabulary')],
  { ref: 'ImportResourceType' },
)

export type ImportResourceType = Static<typeof ImportResourceTypeSchema>

export const ImportSummarySchema = Type.Object(
  {
    importId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({ description: 'The unique identifier that Amazon Lex assigned to the import.' }),
      ]),
    ),
    importedResourceId: Type.Optional(
      Type.Intersect([
        ImportedResourceIdSchema,
        Type.Any({
          description: 'The unique identifier that Amazon Lex assigned to the imported resource.',
        }),
      ]),
    ),
    importedResourceName: Type.Optional(
      Type.Intersect([
        NameSchema,
        Type.Any({ description: 'The name that you gave the imported resource.' }),
      ]),
    ),
    importStatus: Type.Optional(
      Type.Intersect([
        ImportStatusSchema,
        Type.Any({
          description:
            'The status of the resource. When the status is <code>Completed</code> the resource is ready to build.',
        }),
      ]),
    ),
    mergeStrategy: Type.Optional(
      Type.Intersect([
        MergeStrategySchema,
        Type.Any({
          description:
            'The strategy used to merge existing bot or bot locale definitions with the imported definition.',
        }),
      ]),
    ),
    creationDateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time that the import was created.' }),
      ]),
    ),
    lastUpdatedDateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time that the import was last updated.' }),
      ]),
    ),
    importedResourceType: Type.Optional(
      Type.Intersect([
        ImportResourceTypeSchema,
        Type.Any({ description: 'The type of resource that was imported.' }),
      ]),
    ),
  },
  {
    ref: 'ImportSummary',
    description: 'Provides summary information about an import in an import list.',
  },
)

export type ImportSummary = Static<typeof ImportSummarySchema>

export const ImportSummaryListSchema = Type.Array(ImportSummarySchema, { ref: 'ImportSummaryList' })

export type ImportSummaryList = Static<typeof ImportSummaryListSchema>

export const ListImportsResponseSchema = Type.Object(
  {
    botId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({ description: 'The unique identifier assigned by Amazon Lex to the bot.' }),
      ]),
    ),
    botVersion: Type.Optional(
      Type.Intersect([
        DraftBotVersionSchema,
        Type.Any({
          description:
            'The version of the bot that was imported. It will always be <code>DRAFT</code>.',
        }),
      ]),
    ),
    importSummaries: Type.Optional(
      Type.Intersect([
        ImportSummaryListSchema,
        Type.Any({
          description:
            'Summary information for the imports that meet the filter criteria specified in the request. The length of the list is specified in the <code>maxResults</code> parameter. If there are more imports available, the <code>nextToken</code> field contains a token to get the next page of results.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A token that indicates whether there are more results to return in a response to the <code>ListImports</code> operation. If the <code>nextToken</code> field is present, you send the contents as the <code>nextToken</code> parameter of a <code>ListImports</code> operation request to get the next page of results.',
        }),
      ]),
    ),
    localeId: Type.Optional(
      Type.Intersect([
        LocaleIdSchema,
        Type.Any({ description: 'The locale specified in the request.' }),
      ]),
    ),
  },
  { ref: 'ListImportsResponse' },
)

export type ListImportsResponse = Static<typeof ListImportsResponseSchema>

export const ImportSortAttributeSchema = Type.Literal('LastUpdatedDateTime', {
  ref: 'ImportSortAttribute',
})

export type ImportSortAttribute = Static<typeof ImportSortAttributeSchema>

export const ImportFilterNameSchema = Type.Literal('ImportResourceType', {
  ref: 'ImportFilterName',
})

export type ImportFilterName = Static<typeof ImportFilterNameSchema>

export const ImportFilterOperatorSchema = Type.Union([Type.Literal('CO'), Type.Literal('EQ')], {
  ref: 'ImportFilterOperator',
})

export type ImportFilterOperator = Static<typeof ImportFilterOperatorSchema>

export const ImportFilterSchema = Type.Object(
  {
    name: Type.Intersect([
      ImportFilterNameSchema,
      Type.Any({ description: 'The name of the field to use for filtering.' }),
    ]),
    values: Type.Intersect([
      FilterValuesSchema,
      Type.Any({
        description:
          'The values to use to filter the response. The values must be <code>Bot</code>, <code>BotLocale</code>, or <code>CustomVocabulary</code>.',
      }),
    ]),
    operator: Type.Intersect([
      ImportFilterOperatorSchema,
      Type.Any({
        description:
          'The operator to use for the filter. Specify EQ when the <code>ListImports</code> operation should return only resource types that equal the specified value. Specify CO when the <code>ListImports</code> operation should return resource types that contain the specified value.',
      }),
    ]),
  },
  {
    ref: 'ImportFilter',
    description:
      'Filters the response from the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_ListImports.html">ListImports</a> operation.',
  },
)

export type ImportFilter = Static<typeof ImportFilterSchema>

export const IntentSummarySchema = Type.Object(
  {
    intentId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description:
            'The unique identifier assigned to the intent. Use this ID to get detailed information about the intent with the <code>DescribeIntent</code> operation.',
        }),
      ]),
    ),
    intentName: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name of the intent.' })]),
    ),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The description of the intent.' }),
      ]),
    ),
    parentIntentSignature: Type.Optional(
      Type.Intersect([
        IntentSignatureSchema,
        Type.Any({
          description:
            'If this intent is derived from a built-in intent, the name of the parent intent.',
        }),
      ]),
    ),
    inputContexts: Type.Optional(
      Type.Intersect([
        InputContextsListSchema,
        Type.Any({
          description:
            'The input contexts that must be active for this intent to be considered for recognition.',
        }),
      ]),
    ),
    outputContexts: Type.Optional(
      Type.Intersect([
        OutputContextsListSchema,
        Type.Any({
          description: 'The output contexts that are activated when this intent is fulfilled.',
        }),
      ]),
    ),
    lastUpdatedDateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The timestamp of the date and time that the intent was last updated.',
        }),
      ]),
    ),
  },
  {
    ref: 'IntentSummary',
    description:
      'Summary information about an intent returned by the <code>ListIntents</code> operation.',
  },
)

export type IntentSummary = Static<typeof IntentSummarySchema>

export const IntentSummaryListSchema = Type.Array(IntentSummarySchema, { ref: 'IntentSummaryList' })

export type IntentSummaryList = Static<typeof IntentSummaryListSchema>

export const ListIntentsResponseSchema = Type.Object(
  {
    botId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({ description: 'The identifier of the bot that contains the intent.' }),
      ]),
    ),
    botVersion: Type.Optional(
      Type.Intersect([
        BotVersionSchema,
        Type.Any({ description: 'The version of the bot that contains the intent.' }),
      ]),
    ),
    localeId: Type.Optional(
      Type.Intersect([
        LocaleIdSchema,
        Type.Any({ description: 'The language and locale of the intents in the list.' }),
      ]),
    ),
    intentSummaries: Type.Optional(
      Type.Intersect([
        IntentSummaryListSchema,
        Type.Any({
          description:
            'Summary information for the intents that meet the filter criteria specified in the request. The length of the list is specified in the <code>maxResults</code> parameter of the request. If there are more intents available, the <code>nextToken</code> field contains a token to get the next page of results.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A token that indicates whether there are more results to return in a response to the <code>ListIntents</code> operation. If the <code>nextToken</code> field is present, you send the contents as the <code>nextToken</code> parameter of a <code>ListIntents</code> operation request to get the next page of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListIntentsResponse' },
)

export type ListIntentsResponse = Static<typeof ListIntentsResponseSchema>

export const IntentSortAttributeSchema = Type.Union(
  [Type.Literal('IntentName'), Type.Literal('LastUpdatedDateTime')],
  { ref: 'IntentSortAttribute' },
)

export type IntentSortAttribute = Static<typeof IntentSortAttributeSchema>

export const IntentFilterNameSchema = Type.Literal('IntentName', { ref: 'IntentFilterName' })

export type IntentFilterName = Static<typeof IntentFilterNameSchema>

export const IntentFilterOperatorSchema = Type.Union([Type.Literal('CO'), Type.Literal('EQ')], {
  ref: 'IntentFilterOperator',
})

export type IntentFilterOperator = Static<typeof IntentFilterOperatorSchema>

export const IntentFilterSchema = Type.Object(
  {
    name: Type.Intersect([
      IntentFilterNameSchema,
      Type.Any({ description: 'The name of the field to use for the filter.' }),
    ]),
    values: Type.Intersect([
      FilterValuesSchema,
      Type.Any({ description: 'The value to use for the filter.' }),
    ]),
    operator: Type.Intersect([
      IntentFilterOperatorSchema,
      Type.Any({
        description:
          'The operator to use for the filter. Specify <code>EQ</code> when the <code>ListIntents</code> operation should return only aliases that equal the specified value. Specify <code>CO</code> when the <code>ListIntents</code> operation should return aliases that contain the specified value.',
      }),
    ]),
  },
  {
    ref: 'IntentFilter',
    description: 'Filters the response from the <code>ListIntents</code> operation.',
  },
)

export type IntentFilter = Static<typeof IntentFilterSchema>

export const SampleUtterancesCountSchema = Type.Integer({ ref: 'SampleUtterancesCount' })

export type SampleUtterancesCount = Static<typeof SampleUtterancesCountSchema>

export const RecommendedIntentSummarySchema = Type.Object(
  {
    intentId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description:
            'The unique identifier of a recommended intent associated with the bot recommendation.',
        }),
      ]),
    ),
    intentName: Type.Optional(
      Type.Intersect([
        NameSchema,
        Type.Any({
          description: 'The name of a recommended intent associated with the bot recommendation.',
        }),
      ]),
    ),
    sampleUtterancesCount: Type.Optional(
      Type.Intersect([
        SampleUtterancesCountSchema,
        Type.Any({
          description:
            'The count of sample utterances of a recommended intent that is associated with a bot recommendation.',
        }),
      ]),
    ),
  },
  {
    ref: 'RecommendedIntentSummary',
    description: 'An object that contains a summary of a recommended intent.',
  },
)

export type RecommendedIntentSummary = Static<typeof RecommendedIntentSummarySchema>

export const RecommendedIntentSummaryListSchema = Type.Array(RecommendedIntentSummarySchema, {
  ref: 'RecommendedIntentSummaryList',
})

export type RecommendedIntentSummaryList = Static<typeof RecommendedIntentSummaryListSchema>

export const ListRecommendedIntentsResponseSchema = Type.Object(
  {
    botId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description: 'The unique identifier of the bot associated with the recommended intent.',
        }),
      ]),
    ),
    botVersion: Type.Optional(
      Type.Intersect([
        DraftBotVersionSchema,
        Type.Any({ description: 'The version of the bot that contains the intent.' }),
      ]),
    ),
    localeId: Type.Optional(
      Type.Intersect([
        LocaleIdSchema,
        Type.Any({
          description:
            'The identifier of the language and locale of the intents to list. The string must match one of the supported locales. For more information, see <a href="https://docs.aws.amazon.com/lexv2/latest/dg/how-languages.html">Supported languages</a>.',
        }),
      ]),
    ),
    botRecommendationId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description:
            'The identifier of the bot recommendation that contains the recommended intent.',
        }),
      ]),
    ),
    summaryList: Type.Optional(
      Type.Intersect([
        RecommendedIntentSummaryListSchema,
        Type.Any({
          description:
            'Summary information for the intents that meet the filter criteria specified in the request. The length of the list is specified in the maxResults parameter of the request. If there are more intents available, the nextToken field contains a token to get the next page of results.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A token that indicates whether there are more results to return in a response to the ListRecommendedIntents operation. If the nextToken field is present, you send the contents as the nextToken parameter of a ListRecommendedIntents operation request to get the next page of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListRecommendedIntentsResponse' },
)

export type ListRecommendedIntentsResponse = Static<typeof ListRecommendedIntentsResponseSchema>

export const SlotTypeCategorySchema = Type.Union(
  [
    Type.Literal('Custom'),
    Type.Literal('Extended'),
    Type.Literal('ExternalGrammar'),
    Type.Literal('Composite'),
  ],
  { ref: 'SlotTypeCategory' },
)

export type SlotTypeCategory = Static<typeof SlotTypeCategorySchema>

export const SlotTypeSummarySchema = Type.Object(
  {
    slotTypeId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({ description: 'The unique identifier assigned to the slot type.' }),
      ]),
    ),
    slotTypeName: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name of the slot type.' })]),
    ),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The description of the slot type.' }),
      ]),
    ),
    parentSlotTypeSignature: Type.Optional(
      Type.Intersect([
        SlotTypeSignatureSchema,
        Type.Any({
          description:
            'If the slot type is derived from a built-on slot type, the name of the parent slot type.',
        }),
      ]),
    ),
    lastUpdatedDateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'A timestamp of the date and time that the slot type was last updated.',
        }),
      ]),
    ),
    slotTypeCategory: Type.Optional(
      Type.Intersect([
        SlotTypeCategorySchema,
        Type.Any({
          description:
            '<p>Indicates the type of the slot type.</p> <ul> <li> <p> <code>Custom</code> - A slot type that you created using custom values. For more information, see <a href="https://docs.aws.amazon.com/lexv2/latest/dg/custom-slot-types.html">Creating custom slot types</a>.</p> </li> <li> <p> <code>Extended</code> - A slot type created by extending the AMAZON.AlphaNumeric built-in slot type. For more information, see <a href="https://docs.aws.amazon.com/lexv2/latest/dg/built-in-slot-alphanumerice.html">AMAZON.AlphaNumeric</a>.</p> </li> <li> <p> <code>ExternalGrammar</code> - A slot type using a custom GRXML grammar to define values. For more information, see <a href="https://docs.aws.amazon.com/lexv2/latest/dg/building-grxml.html">Using a custom grammar slot type</a>.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'SlotTypeSummary', description: 'Provides summary information about a slot type.' },
)

export type SlotTypeSummary = Static<typeof SlotTypeSummarySchema>

export const SlotTypeSummaryListSchema = Type.Array(SlotTypeSummarySchema, {
  ref: 'SlotTypeSummaryList',
})

export type SlotTypeSummaryList = Static<typeof SlotTypeSummaryListSchema>

export const ListSlotTypesResponseSchema = Type.Object(
  {
    botId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({ description: 'The identifier of the bot that contains the slot types.' }),
      ]),
    ),
    botVersion: Type.Optional(
      Type.Intersect([
        BotVersionSchema,
        Type.Any({ description: 'The version of the bot that contains the slot types.' }),
      ]),
    ),
    localeId: Type.Optional(
      Type.Intersect([
        LocaleIdSchema,
        Type.Any({ description: 'The language and local of the slot types in the list.' }),
      ]),
    ),
    slotTypeSummaries: Type.Optional(
      Type.Intersect([
        SlotTypeSummaryListSchema,
        Type.Any({
          description:
            'Summary information for the slot types that meet the filter criteria specified in the request. The length of the list is specified in the <code>maxResults</code> parameter of the request. If there are more slot types available, the <code>nextToken</code> field contains a token to get the next page of results.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A token that indicates whether there are more results to return in a response to the <code>ListSlotTypes</code> operation. If the <code>nextToken</code> field is present, you send the contents as the <code>nextToken</code> parameter of a <code>ListSlotTypes</code> operation request to get the next page of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListSlotTypesResponse' },
)

export type ListSlotTypesResponse = Static<typeof ListSlotTypesResponseSchema>

export const SlotTypeSortAttributeSchema = Type.Union(
  [Type.Literal('SlotTypeName'), Type.Literal('LastUpdatedDateTime')],
  { ref: 'SlotTypeSortAttribute' },
)

export type SlotTypeSortAttribute = Static<typeof SlotTypeSortAttributeSchema>

export const SlotTypeFilterNameSchema = Type.Union(
  [Type.Literal('SlotTypeName'), Type.Literal('ExternalSourceType')],
  { ref: 'SlotTypeFilterName' },
)

export type SlotTypeFilterName = Static<typeof SlotTypeFilterNameSchema>

export const SlotTypeFilterOperatorSchema = Type.Union([Type.Literal('CO'), Type.Literal('EQ')], {
  ref: 'SlotTypeFilterOperator',
})

export type SlotTypeFilterOperator = Static<typeof SlotTypeFilterOperatorSchema>

export const SlotTypeFilterSchema = Type.Object(
  {
    name: Type.Intersect([
      SlotTypeFilterNameSchema,
      Type.Any({ description: 'The name of the field to use for filtering.' }),
    ]),
    values: Type.Intersect([
      FilterValuesSchema,
      Type.Any({ description: 'The value to use to filter the response.' }),
    ]),
    operator: Type.Intersect([
      SlotTypeFilterOperatorSchema,
      Type.Any({
        description:
          'The operator to use for the filter. Specify <code>EQ</code> when the <code>ListSlotTypes</code> operation should return only aliases that equal the specified value. Specify <code>CO</code> when the <code>ListSlotTypes</code> operation should return aliases that contain the specified value.',
      }),
    ]),
  },
  {
    ref: 'SlotTypeFilter',
    description: 'Filters the response from the <code>ListSlotTypes</code> operation.',
  },
)

export type SlotTypeFilter = Static<typeof SlotTypeFilterSchema>

export const SlotSummarySchema = Type.Object(
  {
    slotId: Type.Optional(
      Type.Intersect([IdSchema, Type.Any({ description: 'The unique identifier of the slot.' })]),
    ),
    slotName: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name given to the slot.' })]),
    ),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The description of the slot.' }),
      ]),
    ),
    slotConstraint: Type.Optional(
      Type.Intersect([
        SlotConstraintSchema,
        Type.Any({
          description:
            'Whether the slot is required or optional. An intent is complete when all required slots are filled.',
        }),
      ]),
    ),
    slotTypeId: Type.Optional(
      Type.Intersect([
        BuiltInOrCustomSlotTypeIdSchema,
        Type.Any({
          description:
            'The unique identifier for the slot type that defines the values for the slot.',
        }),
      ]),
    ),
    valueElicitationPromptSpecification: Type.Optional(
      Type.Intersect([
        PromptSpecificationSchema,
        Type.Any({
          description: 'Prompts that are sent to the user to elicit a value for the slot.',
        }),
      ]),
    ),
    lastUpdatedDateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The timestamp of the last date and time that the slot was updated.',
        }),
      ]),
    ),
  },
  {
    ref: 'SlotSummary',
    description: 'Summary information about a slot, a value that the bot elicits from the user.',
  },
)

export type SlotSummary = Static<typeof SlotSummarySchema>

export const SlotSummaryListSchema = Type.Array(SlotSummarySchema, { ref: 'SlotSummaryList' })

export type SlotSummaryList = Static<typeof SlotSummaryListSchema>

export const ListSlotsResponseSchema = Type.Object(
  {
    botId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({ description: 'The identifier of the bot that contains the slots.' }),
      ]),
    ),
    botVersion: Type.Optional(
      Type.Intersect([
        BotVersionSchema,
        Type.Any({ description: 'The version of the bot that contains the slots.' }),
      ]),
    ),
    localeId: Type.Optional(
      Type.Intersect([
        LocaleIdSchema,
        Type.Any({ description: 'The language and locale of the slots in the list.' }),
      ]),
    ),
    intentId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({ description: 'The identifier of the intent that contains the slots.' }),
      ]),
    ),
    slotSummaries: Type.Optional(
      Type.Intersect([
        SlotSummaryListSchema,
        Type.Any({
          description:
            'Summary information for the slots that meet the filter criteria specified in the request. The length of the list is specified in the <code>maxResults</code> parameter of the request. If there are more slots available, the <code>nextToken</code> field contains a token to get the next page of results.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A token that indicates whether there are more results to return in a response to the <code>ListSlots</code> operation. If the <code>nextToken</code> field is present, you send the contents as the <code>nextToken</code> parameter of a <code>ListSlots</code> operation request to get the next page of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListSlotsResponse' },
)

export type ListSlotsResponse = Static<typeof ListSlotsResponseSchema>

export const SlotSortAttributeSchema = Type.Union(
  [Type.Literal('SlotName'), Type.Literal('LastUpdatedDateTime')],
  { ref: 'SlotSortAttribute' },
)

export type SlotSortAttribute = Static<typeof SlotSortAttributeSchema>

export const SlotFilterNameSchema = Type.Literal('SlotName', { ref: 'SlotFilterName' })

export type SlotFilterName = Static<typeof SlotFilterNameSchema>

export const SlotFilterOperatorSchema = Type.Union([Type.Literal('CO'), Type.Literal('EQ')], {
  ref: 'SlotFilterOperator',
})

export type SlotFilterOperator = Static<typeof SlotFilterOperatorSchema>

export const SlotFilterSchema = Type.Object(
  {
    name: Type.Intersect([
      SlotFilterNameSchema,
      Type.Any({ description: 'The name of the field to use for filtering.' }),
    ]),
    values: Type.Intersect([
      FilterValuesSchema,
      Type.Any({ description: 'The value to use to filter the response.' }),
    ]),
    operator: Type.Intersect([
      SlotFilterOperatorSchema,
      Type.Any({
        description:
          'The operator to use for the filter. Specify <code>EQ</code> when the <code>ListSlots</code> operation should return only aliases that equal the specified value. Specify <code>CO</code> when the <code>ListSlots</code> operation should return aliases that contain the specified value.',
      }),
    ]),
  },
  {
    ref: 'SlotFilter',
    description: 'Filters the response from the <code>ListSlots</code> operation.',
  },
)

export type SlotFilter = Static<typeof SlotFilterSchema>

export const ListTagsForResourceResponseSchema = Type.Object(
  {
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: 'The tags associated with a resource.' }),
      ]),
    ),
  },
  { ref: 'ListTagsForResourceResponse' },
)

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const NextIndexSchema = Type.Integer({ ref: 'NextIndex', minimum: 0, maximum: 10000000 })

export type NextIndex = Static<typeof NextIndexSchema>

export const TranscriptSchema = Type.String({
  ref: 'Transcript',
  pattern: '.*',
  minLength: 1,
  maxLength: 6000000,
})

export type Transcript = Static<typeof TranscriptSchema>

export const AssociatedTranscriptSchema = Type.Object(
  {
    transcript: Type.Optional(
      Type.Intersect([
        TranscriptSchema,
        Type.Any({
          description:
            'The content of the transcript that meets the search filter criteria. For the JSON format of the transcript, see <a href="https://docs.aws.amazon.com/lexv2/latest/dg/designing-output-format.html">Output transcript format</a>.',
        }),
      ]),
    ),
  },
  {
    ref: 'AssociatedTranscript',
    description:
      'The object containing information that associates the recommended intent/slot type with a conversation.',
  },
)

export type AssociatedTranscript = Static<typeof AssociatedTranscriptSchema>

export const AssociatedTranscriptListSchema = Type.Array(AssociatedTranscriptSchema, {
  ref: 'AssociatedTranscriptList',
})

export type AssociatedTranscriptList = Static<typeof AssociatedTranscriptListSchema>

export const MaxResultsSchema = Type.Integer({ ref: 'MaxResults', minimum: 1, maximum: 1000 })

export type MaxResults = Static<typeof MaxResultsSchema>

export const SearchAssociatedTranscriptsResponseSchema = Type.Object(
  {
    botId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description:
            'The unique identifier of the bot associated with the transcripts that you are searching.',
        }),
      ]),
    ),
    botVersion: Type.Optional(
      Type.Intersect([
        BotVersionSchema,
        Type.Any({
          description: 'The version of the bot containing the transcripts that you are searching.',
        }),
      ]),
    ),
    localeId: Type.Optional(
      Type.Intersect([
        LocaleIdSchema,
        Type.Any({
          description:
            'The identifier of the language and locale of the transcripts to search. The string must match one of the supported locales. For more information, see <a href="https://docs.aws.amazon.com/lexv2/latest/dg/how-languages.html">Supported languages</a> ',
        }),
      ]),
    ),
    botRecommendationId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description:
            ' The unique identifier of the bot recommendation associated with the transcripts to search.',
        }),
      ]),
    ),
    nextIndex: Type.Optional(
      Type.Intersect([
        NextIndexSchema,
        Type.Any({
          description:
            'A index that indicates whether there are more results to return in a response to the SearchAssociatedTranscripts operation. If the nextIndex field is present, you send the contents as the nextIndex parameter of a SearchAssociatedTranscriptsRequest operation to get the next page of results.',
        }),
      ]),
    ),
    associatedTranscripts: Type.Optional(
      Type.Intersect([
        AssociatedTranscriptListSchema,
        Type.Any({
          description:
            'The object that contains the associated transcript that meet the criteria you specified.',
        }),
      ]),
    ),
    totalResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({ description: 'The total number of transcripts returned by the search.' }),
      ]),
    ),
  },
  { ref: 'SearchAssociatedTranscriptsResponse' },
)

export type SearchAssociatedTranscriptsResponse = Static<
  typeof SearchAssociatedTranscriptsResponseSchema
>

export const AssociatedTranscriptFilterNameSchema = Type.Union(
  [Type.Literal('IntentId'), Type.Literal('SlotTypeId')],
  { ref: 'AssociatedTranscriptFilterName' },
)

export type AssociatedTranscriptFilterName = Static<typeof AssociatedTranscriptFilterNameSchema>

export const AssociatedTranscriptFilterSchema = Type.Object(
  {
    name: Type.Intersect([
      AssociatedTranscriptFilterNameSchema,
      Type.Any({
        description:
          'The name of the field to use for filtering. The allowed names are IntentId and SlotTypeId.',
      }),
    ]),
    values: Type.Intersect([
      FilterValuesSchema,
      Type.Any({ description: 'The values to use to filter the transcript.' }),
    ]),
  },
  {
    ref: 'AssociatedTranscriptFilter',
    description: 'Filters to search for the associated transcript.',
  },
)

export type AssociatedTranscriptFilter = Static<typeof AssociatedTranscriptFilterSchema>

export const StartBotRecommendationResponseSchema = Type.Object(
  {
    botId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description: 'The unique identifier of the bot containing the bot recommendation.',
        }),
      ]),
    ),
    botVersion: Type.Optional(
      Type.Intersect([
        DraftBotVersionSchema,
        Type.Any({ description: 'The version of the bot containing the bot recommendation.' }),
      ]),
    ),
    localeId: Type.Optional(
      Type.Intersect([
        LocaleIdSchema,
        Type.Any({
          description:
            'The identifier of the language and locale of the bot recommendation to start. The string must match one of the supported locales. For more information, see <a href="https://docs.aws.amazon.com/lexv2/latest/dg/how-languages.html">Supported languages</a> ',
        }),
      ]),
    ),
    botRecommendationStatus: Type.Optional(
      Type.Intersect([
        BotRecommendationStatusSchema,
        Type.Any({
          description:
            '<p>The status of the bot recommendation.</p> <p>If the status is Failed, then the reasons for the failure are listed in the failureReasons field. </p>',
        }),
      ]),
    ),
    botRecommendationId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description: 'The identifier of the bot recommendation that you have created.',
        }),
      ]),
    ),
    creationDateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'A timestamp of the date and time that the bot recommendation was created.',
        }),
      ]),
    ),
    transcriptSourceSetting: Type.Optional(
      Type.Intersect([
        TranscriptSourceSettingSchema,
        Type.Any({
          description:
            'The object representing the Amazon S3 bucket containing the transcript, as well as the associated metadata.',
        }),
      ]),
    ),
    encryptionSetting: Type.Optional(
      Type.Intersect([
        EncryptionSettingSchema,
        Type.Any({
          description:
            'The object representing the passwords that were used to encrypt the data related to the bot recommendation results, as well as the KMS key ARN used to encrypt the associated metadata.',
        }),
      ]),
    ),
  },
  { ref: 'StartBotRecommendationResponse' },
)

export type StartBotRecommendationResponse = Static<typeof StartBotRecommendationResponseSchema>

export const StartImportResponseSchema = Type.Object(
  {
    importId: Type.Optional(
      Type.Intersect([IdSchema, Type.Any({ description: 'A unique identifier for the import.' })]),
    ),
    resourceSpecification: Type.Optional(
      Type.Intersect([
        ImportResourceSpecificationSchema,
        Type.Any({ description: 'The parameters used when importing the resource.' }),
      ]),
    ),
    mergeStrategy: Type.Optional(
      Type.Intersect([
        MergeStrategySchema,
        Type.Any({
          description:
            'The strategy used when there was a name conflict between the imported resource and an existing resource. When the merge strategy is <code>FailOnConflict</code> existing resources are not overwritten and the import fails.',
        }),
      ]),
    ),
    importStatus: Type.Optional(
      Type.Intersect([
        ImportStatusSchema,
        Type.Any({
          description:
            'The current status of the import. When the status is <code>Complete</code> the bot, bot alias, or custom vocabulary is ready to use.',
        }),
      ]),
    ),
    creationDateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time that the import request was created.' }),
      ]),
    ),
  },
  { ref: 'StartImportResponse' },
)

export type StartImportResponse = Static<typeof StartImportResponseSchema>

export const StopBotRecommendationResponseSchema = Type.Object(
  {
    botId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description:
            'The unique identifier of the bot containing the bot recommendation that is being stopped.',
        }),
      ]),
    ),
    botVersion: Type.Optional(
      Type.Intersect([
        DraftBotVersionSchema,
        Type.Any({
          description:
            'The version of the bot containing the recommendation that is being stopped.',
        }),
      ]),
    ),
    localeId: Type.Optional(
      Type.Intersect([
        LocaleIdSchema,
        Type.Any({
          description:
            'The identifier of the language and locale of the bot response to stop. The string must match one of the supported locales. For more information, see <a href="https://docs.aws.amazon.com/lexv2/latest/dg/how-languages.html">Supported languages</a> ',
        }),
      ]),
    ),
    botRecommendationStatus: Type.Optional(
      Type.Intersect([
        BotRecommendationStatusSchema,
        Type.Any({
          description:
            'The status of the bot recommendation. If the status is Failed, then the reasons for the failure are listed in the failureReasons field.',
        }),
      ]),
    ),
    botRecommendationId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description: 'The unique identifier of the bot recommendation that is being stopped.',
        }),
      ]),
    ),
  },
  { ref: 'StopBotRecommendationResponse' },
)

export type StopBotRecommendationResponse = Static<typeof StopBotRecommendationResponseSchema>

export const TagResourceResponseSchema = Type.Object({}, { ref: 'TagResourceResponse' })

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = Type.Object({}, { ref: 'UntagResourceResponse' })

export type UntagResourceResponse = Static<typeof UntagResourceResponseSchema>

export const TagKeySchema = Type.String({ ref: 'TagKey', minLength: 1, maxLength: 128 })

export type TagKey = Static<typeof TagKeySchema>

export const UpdateBotResponseSchema = Type.Object(
  {
    botId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({ description: 'The unique identifier of the bot that was updated.' }),
      ]),
    ),
    botName: Type.Optional(
      Type.Intersect([
        NameSchema,
        Type.Any({ description: 'The name of the bot after the update.' }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The description of the bot after the update.' }),
      ]),
    ),
    roleArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the IAM role used by the bot after the update.',
        }),
      ]),
    ),
    dataPrivacy: Type.Optional(
      Type.Intersect([
        DataPrivacySchema,
        Type.Any({ description: 'The data privacy settings for the bot after the update.' }),
      ]),
    ),
    idleSessionTTLInSeconds: Type.Optional(
      Type.Intersect([
        SessionTTLSchema,
        Type.Any({ description: 'The session timeout, in seconds, for the bot after the update.' }),
      ]),
    ),
    botStatus: Type.Optional(
      Type.Intersect([
        BotStatusSchema,
        Type.Any({
          description:
            'Shows the current status of the bot. The bot is first in the <code>Creating</code> status. Once the bot is read for use, it changes to the <code>Available</code> status. After the bot is created, you can use the <code>DRAFT</code> version of the bot.',
        }),
      ]),
    ),
    creationDateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'A timestamp of the date and time that the bot was created.' }),
      ]),
    ),
    lastUpdatedDateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'A timestamp of the date and time that the bot was last updated.',
        }),
      ]),
    ),
    botType: Type.Optional(
      Type.Intersect([
        BotTypeSchema,
        Type.Any({ description: 'The type of the bot that was updated.' }),
      ]),
    ),
    botMembers: Type.Optional(
      Type.Intersect([
        BotMembersSchema,
        Type.Any({ description: 'The list of bot members in the network that was updated.' }),
      ]),
    ),
  },
  { ref: 'UpdateBotResponse' },
)

export type UpdateBotResponse = Static<typeof UpdateBotResponseSchema>

export const UpdateBotAliasResponseSchema = Type.Object(
  {
    botAliasId: Type.Optional(
      Type.Intersect([
        BotAliasIdSchema,
        Type.Any({ description: 'The identifier of the updated bot alias.' }),
      ]),
    ),
    botAliasName: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The updated name of the bot alias.' })]),
    ),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The updated description of the bot alias.' }),
      ]),
    ),
    botVersion: Type.Optional(
      Type.Intersect([
        BotVersionSchema,
        Type.Any({ description: 'The updated version of the bot that the alias points to.' }),
      ]),
    ),
    botAliasLocaleSettings: Type.Optional(
      Type.Intersect([
        BotAliasLocaleSettingsMapSchema,
        Type.Any({
          description: 'The updated Lambda functions to use in each locale for the bot alias.',
        }),
      ]),
    ),
    conversationLogSettings: Type.Optional(
      Type.Intersect([
        ConversationLogSettingsSchema,
        Type.Any({
          description:
            'The updated settings for storing conversation logs in Amazon CloudWatch Logs and Amazon S3 buckets.',
        }),
      ]),
    ),
    sentimentAnalysisSettings: Type.Optional(SentimentAnalysisSettingsSchema),
    botAliasStatus: Type.Optional(
      Type.Intersect([
        BotAliasStatusSchema,
        Type.Any({
          description:
            'The current status of the bot alias. When the status is <code>Available</code> the alias is ready for use.',
        }),
      ]),
    ),
    botId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({ description: 'The identifier of the bot with the updated alias.' }),
      ]),
    ),
    creationDateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'A timestamp of the date and time that the bot was created.' }),
      ]),
    ),
    lastUpdatedDateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'A timestamp of the date and time that the bot was last updated.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateBotAliasResponse' },
)

export type UpdateBotAliasResponse = Static<typeof UpdateBotAliasResponseSchema>

export const UpdateBotLocaleResponseSchema = Type.Object(
  {
    botId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({ description: 'The identifier of the bot that contains the updated locale.' }),
      ]),
    ),
    botVersion: Type.Optional(
      Type.Intersect([
        DraftBotVersionSchema,
        Type.Any({ description: 'The version of the bot that contains the updated locale.' }),
      ]),
    ),
    localeId: Type.Optional(
      Type.Intersect([
        LocaleIdSchema,
        Type.Any({ description: 'The language and locale of the updated bot locale.' }),
      ]),
    ),
    localeName: Type.Optional(
      Type.Intersect([
        LocaleNameSchema,
        Type.Any({ description: 'The updated locale name for the locale.' }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The updated description of the locale.' }),
      ]),
    ),
    nluIntentConfidenceThreshold: Type.Optional(
      Type.Intersect([
        ConfidenceThresholdSchema,
        Type.Any({
          description:
            'The updated confidence threshold for inserting the <code>AMAZON.FallbackIntent</code> and <code>AMAZON.KendraSearchIntent</code> intents in the list of possible intents for an utterance.',
        }),
      ]),
    ),
    voiceSettings: Type.Optional(
      Type.Intersect([
        VoiceSettingsSchema,
        Type.Any({
          description: 'The updated Amazon Polly voice to use for voice interaction with the user.',
        }),
      ]),
    ),
    botLocaleStatus: Type.Optional(
      Type.Intersect([
        BotLocaleStatusSchema,
        Type.Any({
          description:
            'The current status of the locale. When the bot status is <code>Built</code> the locale is ready for use.',
        }),
      ]),
    ),
    failureReasons: Type.Optional(
      Type.Intersect([
        FailureReasonsSchema,
        Type.Any({
          description:
            'If the <code>botLocaleStatus</code> is <code>Failed</code>, the <code>failureReasons</code> field lists the errors that occurred while building the bot.',
        }),
      ]),
    ),
    creationDateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'A timestamp of the date and time that the locale was created.' }),
      ]),
    ),
    lastUpdatedDateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'A timestamp of the date and time that the locale was last updated.',
        }),
      ]),
    ),
    recommendedActions: Type.Optional(
      Type.Intersect([
        RecommendedActionsSchema,
        Type.Any({
          description:
            'Recommended actions to take to resolve an error in the <code>failureReasons</code> field.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateBotLocaleResponse' },
)

export type UpdateBotLocaleResponse = Static<typeof UpdateBotLocaleResponseSchema>

export const UpdateBotRecommendationResponseSchema = Type.Object(
  {
    botId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description:
            'The unique identifier of the bot containing the bot recommendation that has been updated.',
        }),
      ]),
    ),
    botVersion: Type.Optional(
      Type.Intersect([
        DraftBotVersionSchema,
        Type.Any({
          description:
            'The version of the bot containing the bot recommendation that has been updated.',
        }),
      ]),
    ),
    localeId: Type.Optional(
      Type.Intersect([
        LocaleIdSchema,
        Type.Any({
          description:
            'The identifier of the language and locale of the bot recommendation to update. The string must match one of the supported locales. For more information, see <a href="https://docs.aws.amazon.com/lexv2/latest/dg/how-languages.html">Supported languages</a> ',
        }),
      ]),
    ),
    botRecommendationStatus: Type.Optional(
      Type.Intersect([
        BotRecommendationStatusSchema,
        Type.Any({
          description:
            '<p>The status of the bot recommendation.</p> <p>If the status is Failed, then the reasons for the failure are listed in the failureReasons field. </p>',
        }),
      ]),
    ),
    botRecommendationId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({ description: 'The unique identifier of the bot recommendation to be updated.' }),
      ]),
    ),
    creationDateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'A timestamp of the date and time that the bot recommendation was created.',
        }),
      ]),
    ),
    lastUpdatedDateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'A timestamp of the date and time that the bot recommendation was last updated.',
        }),
      ]),
    ),
    transcriptSourceSetting: Type.Optional(
      Type.Intersect([
        TranscriptSourceSettingSchema,
        Type.Any({
          description:
            'The object representing the Amazon S3 bucket containing the transcript, as well as the associated metadata.',
        }),
      ]),
    ),
    encryptionSetting: Type.Optional(
      Type.Intersect([
        EncryptionSettingSchema,
        Type.Any({
          description:
            'The object representing the passwords that were used to encrypt the data related to the bot recommendation results, as well as the KMS key ARN used to encrypt the associated metadata.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateBotRecommendationResponse' },
)

export type UpdateBotRecommendationResponse = Static<typeof UpdateBotRecommendationResponseSchema>

export const UpdateExportResponseSchema = Type.Object(
  {
    exportId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({ description: 'The unique identifier Amazon Lex assigned to the export.' }),
      ]),
    ),
    resourceSpecification: Type.Optional(
      Type.Intersect([
        ExportResourceSpecificationSchema,
        Type.Any({
          description:
            'A description of the type of resource that was exported, either a bot or a bot locale.',
        }),
      ]),
    ),
    fileFormat: Type.Optional(
      Type.Intersect([
        ImportExportFileFormatSchema,
        Type.Any({
          description:
            'The file format used for the files that define the resource. The <code>TSV</code> format is required to export a custom vocabulary only; otherwise use <code>LexJson</code> format.',
        }),
      ]),
    ),
    exportStatus: Type.Optional(
      Type.Intersect([
        ExportStatusSchema,
        Type.Any({
          description:
            'The status of the export. When the status is <code>Completed</code> the export archive is available for download.',
        }),
      ]),
    ),
    creationDateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time that the export was created.' }),
      ]),
    ),
    lastUpdatedDateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time that the export was last updated.' }),
      ]),
    ),
  },
  { ref: 'UpdateExportResponse' },
)

export type UpdateExportResponse = Static<typeof UpdateExportResponseSchema>

export const UpdateIntentResponseSchema = Type.Object(
  {
    intentId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({ description: 'The identifier of the intent that was updated.' }),
      ]),
    ),
    intentName: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The updated name of the intent.' })]),
    ),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The updated description of the intent.' }),
      ]),
    ),
    parentIntentSignature: Type.Optional(
      Type.Intersect([
        IntentSignatureSchema,
        Type.Any({ description: 'The updated built-in intent that is the parent of this intent.' }),
      ]),
    ),
    sampleUtterances: Type.Optional(
      Type.Intersect([
        SampleUtterancesListSchema,
        Type.Any({ description: 'The updated list of sample utterances for the intent.' }),
      ]),
    ),
    dialogCodeHook: Type.Optional(
      Type.Intersect([
        DialogCodeHookSettingsSchema,
        Type.Any({
          description:
            'The updated Lambda function called during each turn of the conversation with the user.',
        }),
      ]),
    ),
    fulfillmentCodeHook: Type.Optional(
      Type.Intersect([
        FulfillmentCodeHookSettingsSchema,
        Type.Any({
          description:
            'The updated Lambda function called when the intent is ready for fulfillment.',
        }),
      ]),
    ),
    slotPriorities: Type.Optional(
      Type.Intersect([
        SlotPrioritiesListSchema,
        Type.Any({
          description:
            'The updated list of slots and their priorities that are elicited from the user for the intent.',
        }),
      ]),
    ),
    intentConfirmationSetting: Type.Optional(
      Type.Intersect([
        IntentConfirmationSettingSchema,
        Type.Any({
          description:
            'The updated prompts that Amazon Lex sends to the user to confirm the completion of an intent.',
        }),
      ]),
    ),
    intentClosingSetting: Type.Optional(
      Type.Intersect([
        IntentClosingSettingSchema,
        Type.Any({
          description:
            'The updated response that Amazon Lex sends the user when the intent is closed.',
        }),
      ]),
    ),
    inputContexts: Type.Optional(
      Type.Intersect([
        InputContextsListSchema,
        Type.Any({
          description:
            'The updated list of contexts that must be active for the intent to be considered by Amazon Lex.',
        }),
      ]),
    ),
    outputContexts: Type.Optional(
      Type.Intersect([
        OutputContextsListSchema,
        Type.Any({
          description:
            'The updated list of contexts that Amazon Lex activates when the intent is fulfilled.',
        }),
      ]),
    ),
    kendraConfiguration: Type.Optional(
      Type.Intersect([
        KendraConfigurationSchema,
        Type.Any({
          description:
            'The updated configuration for connecting to an Amazon Kendra index with the <code>AMAZON.KendraSearchIntent</code> intent.',
        }),
      ]),
    ),
    botId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({ description: 'The identifier of the bot that contains the intent.' }),
      ]),
    ),
    botVersion: Type.Optional(
      Type.Intersect([
        DraftBotVersionSchema,
        Type.Any({
          description:
            'The version of the bot that contains the intent. Will always be <code>DRAFT</code>.',
        }),
      ]),
    ),
    localeId: Type.Optional(
      Type.Intersect([
        LocaleIdSchema,
        Type.Any({ description: 'The updated language and locale of the intent.' }),
      ]),
    ),
    creationDateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'A timestamp of when the intent was created.' }),
      ]),
    ),
    lastUpdatedDateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'A timestamp of the last time that the intent was modified.' }),
      ]),
    ),
    initialResponseSetting: Type.Optional(
      Type.Intersect([InitialResponseSettingSchema, Type.Any({ description: '<p/>' })]),
    ),
  },
  { ref: 'UpdateIntentResponse' },
)

export type UpdateIntentResponse = Static<typeof UpdateIntentResponseSchema>

export const UpdateResourcePolicyResponseSchema = Type.Object(
  {
    resourceArn: Type.Optional(
      Type.Intersect([
        AmazonResourceNameSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the bot or bot alias that the resource policy is attached to.',
        }),
      ]),
    ),
    revisionId: Type.Optional(
      Type.Intersect([
        RevisionIdSchema,
        Type.Any({
          description:
            'The current revision of the resource policy. Use the revision ID to make sure that you are updating the most current version of a resource policy when you add a policy statement to a resource, delete a resource, or update a resource.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateResourcePolicyResponse' },
)

export type UpdateResourcePolicyResponse = Static<typeof UpdateResourcePolicyResponseSchema>

export const UpdateSlotResponseSchema = Type.Object(
  {
    slotId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({ description: 'The unique identifier of the slot that was updated.' }),
      ]),
    ),
    slotName: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The updated name of the slot.' })]),
    ),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The updated description of the bot.' }),
      ]),
    ),
    slotTypeId: Type.Optional(
      Type.Intersect([
        BuiltInOrCustomSlotTypeIdSchema,
        Type.Any({
          description: 'The updated identifier of the slot type that provides values for the slot.',
        }),
      ]),
    ),
    valueElicitationSetting: Type.Optional(
      Type.Intersect([
        SlotValueElicitationSettingSchema,
        Type.Any({
          description:
            'The updated prompts that Amazon Lex sends to the user to elicit a response that provides a value for the slot.',
        }),
      ]),
    ),
    obfuscationSetting: Type.Optional(
      Type.Intersect([
        ObfuscationSettingSchema,
        Type.Any({
          description:
            'The updated setting that determines whether the slot value is obfuscated in the Amazon CloudWatch logs.',
        }),
      ]),
    ),
    botId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({ description: 'The identifier of the bot that contains the slot.' }),
      ]),
    ),
    botVersion: Type.Optional(
      Type.Intersect([
        DraftBotVersionSchema,
        Type.Any({
          description:
            'The identifier of the slot version that contains the slot. Will always be <code>DRAFT</code>.',
        }),
      ]),
    ),
    localeId: Type.Optional(
      Type.Intersect([
        LocaleIdSchema,
        Type.Any({ description: 'The locale that contains the slot.' }),
      ]),
    ),
    intentId: Type.Optional(
      Type.Intersect([IdSchema, Type.Any({ description: 'The intent that contains the slot.' })]),
    ),
    creationDateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The timestamp of the date and time that the slot was created.' }),
      ]),
    ),
    lastUpdatedDateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The timestamp of the date and time that the slot was last updated.',
        }),
      ]),
    ),
    multipleValuesSetting: Type.Optional(
      Type.Intersect([
        MultipleValuesSettingSchema,
        Type.Any({
          description: 'Indicates whether the slot accepts multiple values in one response.',
        }),
      ]),
    ),
    subSlotSetting: Type.Optional(
      Type.Intersect([
        SubSlotSettingSchema,
        Type.Any({
          description:
            'Specifications for the constituent sub slots and the expression for the composite slot.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateSlotResponse' },
)

export type UpdateSlotResponse = Static<typeof UpdateSlotResponseSchema>

export const UpdateSlotTypeResponseSchema = Type.Object(
  {
    slotTypeId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({ description: 'The unique identifier of the updated slot type.' }),
      ]),
    ),
    slotTypeName: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The updated name of the slot type.' })]),
    ),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The updated description of the slot type.' }),
      ]),
    ),
    slotTypeValues: Type.Optional(
      Type.Intersect([
        SlotTypeValuesSchema,
        Type.Any({ description: 'The updated values that the slot type provides.' }),
      ]),
    ),
    valueSelectionSetting: Type.Optional(
      Type.Intersect([
        SlotValueSelectionSettingSchema,
        Type.Any({
          description:
            'The updated strategy that Amazon Lex uses to determine which value to select from the slot type.',
        }),
      ]),
    ),
    parentSlotTypeSignature: Type.Optional(
      Type.Intersect([
        SlotTypeSignatureSchema,
        Type.Any({
          description:
            'The updated signature of the built-in slot type that is the parent of this slot type.',
        }),
      ]),
    ),
    botId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({ description: 'The identifier of the bot that contains the slot type.' }),
      ]),
    ),
    botVersion: Type.Optional(
      Type.Intersect([
        DraftBotVersionSchema,
        Type.Any({
          description:
            'The version of the bot that contains the slot type. This is always <code>DRAFT</code>.',
        }),
      ]),
    ),
    localeId: Type.Optional(
      Type.Intersect([
        LocaleIdSchema,
        Type.Any({ description: 'The language and locale of the updated slot type.' }),
      ]),
    ),
    creationDateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The timestamp of the date and time that the slot type was created.',
        }),
      ]),
    ),
    lastUpdatedDateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'A timestamp of the date and time that the slot type was last updated.',
        }),
      ]),
    ),
    externalSourceSetting: Type.Optional(ExternalSourceSettingSchema),
    compositeSlotTypeSetting: Type.Optional(
      Type.Intersect([
        CompositeSlotTypeSettingSchema,
        Type.Any({ description: 'Specifications for a composite slot type.' }),
      ]),
    ),
  },
  { ref: 'UpdateSlotTypeResponse' },
)

export type UpdateSlotTypeResponse = Static<typeof UpdateSlotTypeResponseSchema>

export const AggregatedUtterancesFiltersSchema = Type.Array(AggregatedUtterancesFilterSchema, {
  ref: 'AggregatedUtterancesFilters',
  minItems: 1,
  maxItems: 1,
})

export type AggregatedUtterancesFilters = Static<typeof AggregatedUtterancesFiltersSchema>

export const AggregatedUtterancesSortBySchema = Type.Object(
  {
    attribute: Type.Intersect([
      AggregatedUtterancesSortAttributeSchema,
      Type.Any({ description: 'The utterance attribute to sort by.' }),
    ]),
    order: Type.Intersect([
      SortOrderSchema,
      Type.Any({
        description:
          'Specifies whether to sort the aggregated utterances in ascending or descending order.',
      }),
    ]),
  },
  {
    ref: 'AggregatedUtterancesSortBy',
    description: 'Specifies attributes for sorting a list of utterances.',
  },
)

export type AggregatedUtterancesSortBy = Static<typeof AggregatedUtterancesSortBySchema>

export const AssociatedTranscriptFiltersSchema = Type.Array(AssociatedTranscriptFilterSchema, {
  ref: 'AssociatedTranscriptFilters',
  minItems: 1,
  maxItems: 1,
})

export type AssociatedTranscriptFilters = Static<typeof AssociatedTranscriptFiltersSchema>

export const CreateCustomVocabularyItemsListSchema = Type.Array(NewCustomVocabularyItemSchema, {
  ref: 'CreateCustomVocabularyItemsList',
  minItems: 1,
  maxItems: 10,
})

export type CreateCustomVocabularyItemsList = Static<typeof CreateCustomVocabularyItemsListSchema>

export const BatchCreateCustomVocabularyItemRequestSchema = Type.Object(
  {
    customVocabularyItemList: Type.Intersect([
      CreateCustomVocabularyItemsListSchema,
      Type.Any({
        description:
          'A list of new custom vocabulary items. Each entry must contain a phrase and can optionally contain a displayAs and/or a weight.',
      }),
    ]),
  },
  { ref: 'BatchCreateCustomVocabularyItemRequest' },
)

export type BatchCreateCustomVocabularyItemRequest = Static<
  typeof BatchCreateCustomVocabularyItemRequestSchema
>

export const DeleteCustomVocabularyItemsListSchema = Type.Array(CustomVocabularyEntryIdSchema, {
  ref: 'DeleteCustomVocabularyItemsList',
  minItems: 1,
  maxItems: 10,
})

export type DeleteCustomVocabularyItemsList = Static<typeof DeleteCustomVocabularyItemsListSchema>

export const BatchDeleteCustomVocabularyItemRequestSchema = Type.Object(
  {
    customVocabularyItemList: Type.Intersect([
      DeleteCustomVocabularyItemsListSchema,
      Type.Any({
        description:
          'A list of custom vocabulary items requested to be deleted. Each entry must contain the unique custom vocabulary entry identifier.',
      }),
    ]),
  },
  { ref: 'BatchDeleteCustomVocabularyItemRequest' },
)

export type BatchDeleteCustomVocabularyItemRequest = Static<
  typeof BatchDeleteCustomVocabularyItemRequestSchema
>

export const UpdateCustomVocabularyItemsListSchema = Type.Array(CustomVocabularyItemSchema, {
  ref: 'UpdateCustomVocabularyItemsList',
  minItems: 1,
  maxItems: 10,
})

export type UpdateCustomVocabularyItemsList = Static<typeof UpdateCustomVocabularyItemsListSchema>

export const BatchUpdateCustomVocabularyItemRequestSchema = Type.Object(
  {
    customVocabularyItemList: Type.Intersect([
      UpdateCustomVocabularyItemsListSchema,
      Type.Any({
        description:
          'A list of custom vocabulary items with updated fields. Each entry must contain a phrase and can optionally contain a displayAs and/or a weight.',
      }),
    ]),
  },
  { ref: 'BatchUpdateCustomVocabularyItemRequest' },
)

export type BatchUpdateCustomVocabularyItemRequest = Static<
  typeof BatchUpdateCustomVocabularyItemRequestSchema
>

export const BotFiltersSchema = Type.Array(BotFilterSchema, {
  ref: 'BotFilters',
  minItems: 1,
  maxItems: 2,
})

export type BotFilters = Static<typeof BotFiltersSchema>

export const BotLocaleFiltersSchema = Type.Array(BotLocaleFilterSchema, {
  ref: 'BotLocaleFilters',
  minItems: 1,
  maxItems: 1,
})

export type BotLocaleFilters = Static<typeof BotLocaleFiltersSchema>

export const BotLocaleSortBySchema = Type.Object(
  {
    attribute: Type.Intersect([
      BotLocaleSortAttributeSchema,
      Type.Any({ description: 'The bot locale attribute to sort by.' }),
    ]),
    order: Type.Intersect([
      SortOrderSchema,
      Type.Any({
        description: 'Specifies whether to sort the bot locales in ascending or descending order.',
      }),
    ]),
  },
  {
    ref: 'BotLocaleSortBy',
    description: 'Specifies attributes for sorting a list of bot locales.',
  },
)

export type BotLocaleSortBy = Static<typeof BotLocaleSortBySchema>

export const BotSortBySchema = Type.Object(
  {
    attribute: Type.Intersect([
      BotSortAttributeSchema,
      Type.Any({ description: 'The attribute to use to sort the list of bots.' }),
    ]),
    order: Type.Intersect([
      SortOrderSchema,
      Type.Any({
        description: 'The order to sort the list. You can choose ascending or descending.',
      }),
    ]),
  },
  { ref: 'BotSortBy', description: 'Specifies attributes for sorting a list of bots.' },
)

export type BotSortBy = Static<typeof BotSortBySchema>

export const BotVersionSortBySchema = Type.Object(
  {
    attribute: Type.Intersect([
      BotVersionSortAttributeSchema,
      Type.Any({ description: 'The attribute to use to sort the list of versions.' }),
    ]),
    order: Type.Intersect([
      SortOrderSchema,
      Type.Any({
        description: 'The order to sort the list. You can specify ascending or descending order.',
      }),
    ]),
  },
  {
    ref: 'BotVersionSortBy',
    description: 'Specifies attributes for sorting a list of bot versions.',
  },
)

export type BotVersionSortBy = Static<typeof BotVersionSortBySchema>

export const BuildBotLocaleRequestSchema = Type.Object({}, { ref: 'BuildBotLocaleRequest' })

export type BuildBotLocaleRequest = Static<typeof BuildBotLocaleRequestSchema>

export const BuiltInIntentSortBySchema = Type.Object(
  {
    attribute: Type.Intersect([
      BuiltInIntentSortAttributeSchema,
      Type.Any({ description: 'The attribute to use to sort the list of built-in intents.' }),
    ]),
    order: Type.Intersect([
      SortOrderSchema,
      Type.Any({
        description: 'The order to sort the list. You can specify ascending or descending order.',
      }),
    ]),
  },
  {
    ref: 'BuiltInIntentSortBy',
    description: 'Specifies attributes for sorting a list of built-in intents.',
  },
)

export type BuiltInIntentSortBy = Static<typeof BuiltInIntentSortBySchema>

export const BuiltInSlotTypeSortBySchema = Type.Object(
  {
    attribute: Type.Intersect([
      BuiltInSlotTypeSortAttributeSchema,
      Type.Any({ description: 'The attribute to use to sort the list of built-in intents.' }),
    ]),
    order: Type.Intersect([
      SortOrderSchema,
      Type.Any({
        description: 'The order to sort the list. You can choose ascending or descending.',
      }),
    ]),
  },
  {
    ref: 'BuiltInSlotTypeSortBy',
    description: 'Specifies attributes for sorting a list of built-in slot types.',
  },
)

export type BuiltInSlotTypeSortBy = Static<typeof BuiltInSlotTypeSortBySchema>

export const BuiltInsMaxResultsSchema = Type.Integer({
  ref: 'BuiltInsMaxResults',
  minimum: 20,
  maximum: 20,
})

export type BuiltInsMaxResults = Static<typeof BuiltInsMaxResultsSchema>

export const ConditionKeySchema = Type.String({
  ref: 'ConditionKey',
  minLength: 1,
  maxLength: 1024,
})

export type ConditionKey = Static<typeof ConditionKeySchema>

export const ConditionMapSchema = Type.Record(Type.String(), ConditionKeyValueMapSchema, {
  ref: 'ConditionMap',
  minProperties: 0,
  maxProperties: 10,
})

export type ConditionMap = Static<typeof ConditionMapSchema>

export const ConditionOperatorSchema = Type.String({ ref: 'ConditionOperator', minLength: 1 })

export type ConditionOperator = Static<typeof ConditionOperatorSchema>

export const CreateBotAliasRequestSchema = Type.Object(
  {
    botAliasName: Type.Intersect([
      NameSchema,
      Type.Any({ description: 'The alias to create. The name must be unique for the bot.' }),
    ]),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({
          description:
            'A description of the alias. Use this description to help identify the alias.',
        }),
      ]),
    ),
    botVersion: Type.Optional(
      Type.Intersect([
        NumericalBotVersionSchema,
        Type.Any({
          description:
            'The version of the bot that this alias points to. You can use the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_UpdateBotAlias.html">UpdateBotAlias</a> operation to change the bot version associated with the alias.',
        }),
      ]),
    ),
    botAliasLocaleSettings: Type.Optional(
      Type.Intersect([
        BotAliasLocaleSettingsMapSchema,
        Type.Any({
          description:
            'Maps configuration information to a specific locale. You can use this parameter to specify a specific Lambda function to run different functions in different locales.',
        }),
      ]),
    ),
    conversationLogSettings: Type.Optional(
      Type.Intersect([
        ConversationLogSettingsSchema,
        Type.Any({
          description:
            'Specifies whether Amazon Lex logs text and audio for a conversation with the bot. When you enable conversation logs, text logs store text input, transcripts of audio input, and associated metadata in Amazon CloudWatch Logs. Audio logs store audio input in Amazon S3.',
        }),
      ]),
    ),
    sentimentAnalysisSettings: Type.Optional(SentimentAnalysisSettingsSchema),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            "A list of tags to add to the bot alias. You can only add tags when you create an alias, you can't use the <code>UpdateBotAlias</code> operation to update the tags on a bot alias. To update tags, use the <code>TagResource</code> operation.",
        }),
      ]),
    ),
  },
  { ref: 'CreateBotAliasRequest' },
)

export type CreateBotAliasRequest = Static<typeof CreateBotAliasRequestSchema>

export const CreateBotLocaleRequestSchema = Type.Object(
  {
    localeId: Type.Intersect([
      LocaleIdSchema,
      Type.Any({
        description:
          'The identifier of the language and locale that the bot will be used in. The string must match one of the supported locales. All of the intents, slot types, and slots used in the bot must have the same locale. For more information, see <a href="https://docs.aws.amazon.com/lexv2/latest/dg/how-languages.html">Supported languages</a>.',
      }),
    ]),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({
          description:
            'A description of the bot locale. Use this to help identify the bot locale in lists.',
        }),
      ]),
    ),
    nluIntentConfidenceThreshold: Type.Intersect([
      ConfidenceThresholdSchema,
      Type.Any({
        description:
          '<p>Determines the threshold where Amazon Lex will insert the <code>AMAZON.FallbackIntent</code>, <code>AMAZON.KendraSearchIntent</code>, or both when returning alternative intents. <code>AMAZON.FallbackIntent</code> and <code>AMAZON.KendraSearchIntent</code> are only inserted if they are configured for the bot.</p> <p>For example, suppose a bot is configured with the confidence threshold of 0.80 and the <code>AMAZON.FallbackIntent</code>. Amazon Lex returns three alternative intents with the following confidence scores: IntentA (0.70), IntentB (0.60), IntentC (0.50). The response from the <code>RecognizeText</code> operation would be:</p> <ul> <li> <p>AMAZON.FallbackIntent</p> </li> <li> <p>IntentA</p> </li> <li> <p>IntentB</p> </li> <li> <p>IntentC</p> </li> </ul>',
      }),
    ]),
    voiceSettings: Type.Optional(
      Type.Intersect([
        VoiceSettingsSchema,
        Type.Any({
          description:
            'The Amazon Polly voice ID that Amazon Lex uses for voice interaction with the user.',
        }),
      ]),
    ),
  },
  { ref: 'CreateBotLocaleRequest' },
)

export type CreateBotLocaleRequest = Static<typeof CreateBotLocaleRequestSchema>

export const CreateBotRequestSchema = Type.Object(
  {
    botName: Type.Intersect([
      NameSchema,
      Type.Any({
        description:
          'The name of the bot. The bot name must be unique in the account that creates the bot.',
      }),
    ]),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({
          description:
            'A description of the bot. It appears in lists to help you identify a particular bot.',
        }),
      ]),
    ),
    roleArn: Type.Intersect([
      RoleArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of an IAM role that has permission to access the bot.',
      }),
    ]),
    dataPrivacy: Type.Intersect([
      DataPrivacySchema,
      Type.Any({
        description:
          "Provides information on additional privacy protections Amazon Lex should use with the bot's data.",
      }),
    ]),
    idleSessionTTLInSeconds: Type.Intersect([
      SessionTTLSchema,
      Type.Any({
        description:
          "<p>The time, in seconds, that Amazon Lex should keep information about a user's conversation with the bot. </p> <p>A user interaction remains active for the amount of time specified. If no conversation occurs during this time, the session expires and Amazon Lex deletes any data provided before the timeout.</p> <p>You can specify between 60 (1 minute) and 86,400 (24 hours) seconds.</p>",
      }),
    ]),
    botTags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            "A list of tags to add to the bot. You can only add tags when you create a bot. You can't use the <code>UpdateBot</code> operation to update tags. To update tags, use the <code>TagResource</code> operation.",
        }),
      ]),
    ),
    testBotAliasTags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            "A list of tags to add to the test alias for a bot. You can only add tags when you create a bot. You can't use the <code>UpdateAlias</code> operation to update tags. To update tags on the test alias, use the <code>TagResource</code> operation.",
        }),
      ]),
    ),
    botType: Type.Optional(
      Type.Intersect([BotTypeSchema, Type.Any({ description: 'The type of a bot to create.' })]),
    ),
    botMembers: Type.Optional(
      Type.Intersect([
        BotMembersSchema,
        Type.Any({ description: 'The list of bot members in a network to be created.' }),
      ]),
    ),
  },
  { ref: 'CreateBotRequest' },
)

export type CreateBotRequest = Static<typeof CreateBotRequestSchema>

export const CreateBotVersionRequestSchema = Type.Object(
  {
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({
          description:
            'A description of the version. Use the description to help identify the version in lists.',
        }),
      ]),
    ),
    botVersionLocaleSpecification: Type.Intersect([
      BotVersionLocaleSpecificationSchema,
      Type.Any({
        description:
          'Specifies the locales that Amazon Lex adds to this version. You can choose the <code>Draft</code> version or any other previously published version for each locale. When you specify a source version, the locale data is copied from the source version to the new version.',
      }),
    ]),
  },
  { ref: 'CreateBotVersionRequest' },
)

export type CreateBotVersionRequest = Static<typeof CreateBotVersionRequestSchema>

export const ImportExportFilePasswordSchema = Type.String({
  ref: 'ImportExportFilePassword',
  minLength: 1,
  maxLength: 1024,
})

export type ImportExportFilePassword = Static<typeof ImportExportFilePasswordSchema>

export const CreateExportRequestSchema = Type.Object(
  {
    resourceSpecification: Type.Intersect([
      ExportResourceSpecificationSchema,
      Type.Any({
        description:
          'Specifies the type of resource to export, either a bot or a bot locale. You can only specify one type of resource to export.',
      }),
    ]),
    fileFormat: Type.Intersect([
      ImportExportFileFormatSchema,
      Type.Any({ description: 'The file format of the bot or bot locale definition files.' }),
    ]),
    filePassword: Type.Optional(
      Type.Intersect([
        ImportExportFilePasswordSchema,
        Type.Any({
          description:
            'An password to use to encrypt the exported archive. Using a password is optional, but you should encrypt the archive to protect the data in transit between Amazon Lex and your local computer.',
        }),
      ]),
    ),
  },
  { ref: 'CreateExportRequest' },
)

export type CreateExportRequest = Static<typeof CreateExportRequestSchema>

export const CreateIntentRequestSchema = Type.Object(
  {
    intentName: Type.Intersect([
      NameSchema,
      Type.Any({
        description:
          'The name of the intent. Intent names must be unique in the locale that contains the intent and cannot match the name of any built-in intent.',
      }),
    ]),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({
          description:
            'A description of the intent. Use the description to help identify the intent in lists.',
        }),
      ]),
    ),
    parentIntentSignature: Type.Optional(
      Type.Intersect([
        IntentSignatureSchema,
        Type.Any({
          description: 'A unique identifier for the built-in intent to base this intent on.',
        }),
      ]),
    ),
    sampleUtterances: Type.Optional(
      Type.Intersect([
        SampleUtterancesListSchema,
        Type.Any({
          description:
            '<p>An array of strings that a user might say to signal the intent. For example, "I want a pizza", or "I want a {PizzaSize} pizza". </p> <p>In an utterance, slot names are enclosed in curly braces ("{", "}") to indicate where they should be displayed in the utterance shown to the user.. </p>',
        }),
      ]),
    ),
    dialogCodeHook: Type.Optional(
      Type.Intersect([
        DialogCodeHookSettingsSchema,
        Type.Any({
          description:
            "<p>Specifies that Amazon Lex invokes the alias Lambda function for each user input. You can invoke this Lambda function to personalize user interaction.</p> <p>For example, suppose that your bot determines that the user's name is John. You Lambda function might retrieve John's information from a backend database and prepopulate some of the values. For example, if you find that John is gluten intolerant, you might set the corresponding intent slot, <code>glutenIntolerant</code> to <code>true</code>. You might find John's phone number and set the corresponding session attribute.</p>",
        }),
      ]),
    ),
    fulfillmentCodeHook: Type.Optional(
      Type.Intersect([
        FulfillmentCodeHookSettingsSchema,
        Type.Any({
          description:
            "<p>Specifies that Amazon Lex invokes the alias Lambda function when the intent is ready for fulfillment. You can invoke this function to complete the bot's transaction with the user.</p> <p>For example, in a pizza ordering bot, the Lambda function can look up the closest pizza restaurant to the customer's location and then place an order on the customer's behalf.</p>",
        }),
      ]),
    ),
    intentConfirmationSetting: Type.Optional(
      Type.Intersect([
        IntentConfirmationSettingSchema,
        Type.Any({
          description:
            'Provides prompts that Amazon Lex sends to the user to confirm the completion of an intent. If the user answers "no," the settings contain a statement that is sent to the user to end the intent.',
        }),
      ]),
    ),
    intentClosingSetting: Type.Optional(
      Type.Intersect([
        IntentClosingSettingSchema,
        Type.Any({
          description:
            'Sets the response that Amazon Lex sends to the user when the intent is closed.',
        }),
      ]),
    ),
    inputContexts: Type.Optional(
      Type.Intersect([
        InputContextsListSchema,
        Type.Any({
          description:
            '<p>A list of contexts that must be active for this intent to be considered by Amazon Lex.</p> <p>When an intent has an input context list, Amazon Lex only considers using the intent in an interaction with the user when the specified contexts are included in the active context list for the session. If the contexts are not active, then Amazon Lex will not use the intent.</p> <p>A context can be automatically activated using the <code>outputContexts</code> property or it can be set at runtime.</p> <p> For example, if there are two intents with different input contexts that respond to the same utterances, only the intent with the active context will respond.</p> <p>An intent may have up to 5 input contexts. If an intent has multiple input contexts, all of the contexts must be active to consider the intent.</p>',
        }),
      ]),
    ),
    outputContexts: Type.Optional(
      Type.Intersect([
        OutputContextsListSchema,
        Type.Any({
          description:
            '<p>A lists of contexts that the intent activates when it is fulfilled.</p> <p>You can use an output context to indicate the intents that Amazon Lex should consider for the next turn of the conversation with a customer. </p> <p>When you use the <code>outputContextsList</code> property, all of the contexts specified in the list are activated when the intent is fulfilled. You can set up to 10 output contexts. You can also set the number of conversation turns that the context should be active, or the length of time that the context should be active.</p>',
        }),
      ]),
    ),
    kendraConfiguration: Type.Optional(
      Type.Intersect([
        KendraConfigurationSchema,
        Type.Any({
          description:
            "Configuration information required to use the <code>AMAZON.KendraSearchIntent</code> intent to connect to an Amazon Kendra index. The <code>AMAZON.KendraSearchIntent</code> intent is called when Amazon Lex can't determine another intent to invoke.",
        }),
      ]),
    ),
    initialResponseSetting: Type.Optional(
      Type.Intersect([
        InitialResponseSettingSchema,
        Type.Any({
          description:
            'Configuration settings for the response that is sent to the user at the beginning of a conversation, before eliciting slot values.',
        }),
      ]),
    ),
  },
  { ref: 'CreateIntentRequest' },
)

export type CreateIntentRequest = Static<typeof CreateIntentRequestSchema>

export const CreateResourcePolicyRequestSchema = Type.Object(
  {
    policy: Type.Intersect([
      PolicySchema,
      Type.Any({
        description:
          '<p>A resource policy to add to the resource. The policy is a JSON structure that contains one or more statements that define the policy. The policy must follow the IAM syntax. For more information about the contents of a JSON policy document, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies.html"> IAM JSON policy reference </a>. </p> <p>If the policy isn\'t valid, Amazon Lex returns a validation exception.</p>',
      }),
    ]),
  },
  { ref: 'CreateResourcePolicyRequest' },
)

export type CreateResourcePolicyRequest = Static<typeof CreateResourcePolicyRequestSchema>

export const EffectSchema = Type.Union([Type.Literal('Allow'), Type.Literal('Deny')], {
  ref: 'Effect',
})

export type Effect = Static<typeof EffectSchema>

export const PrincipalListSchema = Type.Array(PrincipalSchema, { ref: 'PrincipalList' })

export type PrincipalList = Static<typeof PrincipalListSchema>

export const OperationListSchema = Type.Array(OperationSchema, { ref: 'OperationList' })

export type OperationList = Static<typeof OperationListSchema>

export const CreateResourcePolicyStatementRequestSchema = Type.Object(
  {
    statementId: Type.Intersect([
      NameSchema,
      Type.Any({
        description:
          'The name of the statement. The ID is the same as the <code>Sid</code> IAM property. The statement name must be unique within the policy. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_sid.html">IAM JSON policy elements: Sid</a>. ',
      }),
    ]),
    effect: Type.Intersect([
      EffectSchema,
      Type.Any({
        description: 'Determines whether the statement allows or denies access to the resource.',
      }),
    ]),
    principal: Type.Intersect([
      PrincipalListSchema,
      Type.Any({
        description:
          'An IAM principal, such as an IAM users, IAM roles, or AWS services that is allowed or denied access to a resource. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_principal.html">AWS JSON policy elements: Principal</a>.',
      }),
    ]),
    action: Type.Intersect([
      OperationListSchema,
      Type.Any({
        description:
          'The Amazon Lex action that this policy either allows or denies. The action must apply to the resource type of the specified ARN. For more information, see <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_amazonlexv2.html"> Actions, resources, and condition keys for Amazon Lex V2</a>.',
      }),
    ]),
    condition: Type.Optional(
      Type.Intersect([
        ConditionMapSchema,
        Type.Any({
          description:
            '<p>Specifies a condition when the policy is in effect. If the principal of the policy is a service principal, you must provide two condition blocks, one with a SourceAccount global condition key and one with a SourceArn global condition key.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_condition.html">IAM JSON policy elements: Condition </a>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'CreateResourcePolicyStatementRequest' },
)

export type CreateResourcePolicyStatementRequest = Static<
  typeof CreateResourcePolicyStatementRequestSchema
>

export const CreateSlotRequestSchema = Type.Object(
  {
    slotName: Type.Intersect([
      NameSchema,
      Type.Any({
        description:
          'The name of the slot. Slot names must be unique within the bot that contains the slot.',
      }),
    ]),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({
          description: 'A description of the slot. Use this to help identify the slot in lists.',
        }),
      ]),
    ),
    slotTypeId: Type.Optional(
      Type.Intersect([
        BuiltInOrCustomSlotTypeIdSchema,
        Type.Any({
          description:
            'The unique identifier for the slot type associated with this slot. The slot type determines the values that can be entered into the slot.',
        }),
      ]),
    ),
    valueElicitationSetting: Type.Intersect([
      SlotValueElicitationSettingSchema,
      Type.Any({
        description:
          'Specifies prompts that Amazon Lex sends to the user to elicit a response that provides the value for the slot. ',
      }),
    ]),
    obfuscationSetting: Type.Optional(
      Type.Intersect([
        ObfuscationSettingSchema,
        Type.Any({
          description:
            '<p>Determines how slot values are used in Amazon CloudWatch logs. If the value of the <code>obfuscationSetting</code> parameter is <code>DefaultObfuscation</code>, slot values are obfuscated in the log output. If the value is <code>None</code>, the actual value is present in the log output.</p> <p>The default is to obfuscate values in the CloudWatch logs.</p>',
        }),
      ]),
    ),
    multipleValuesSetting: Type.Optional(
      Type.Intersect([
        MultipleValuesSettingSchema,
        Type.Any({
          description:
            '<p>Indicates whether the slot returns multiple values in one response. Multi-value slots are only available in the en-US locale. If you set this value to <code>true</code> in any other locale, Amazon Lex throws a <code>ValidationException</code>. </p> <p>If the <code>multipleValuesSetting</code> is not set, the default value is <code>false</code>.</p>',
        }),
      ]),
    ),
    subSlotSetting: Type.Optional(
      Type.Intersect([
        SubSlotSettingSchema,
        Type.Any({
          description:
            'Specifications for the constituent sub slots and the expression for the composite slot.',
        }),
      ]),
    ),
  },
  { ref: 'CreateSlotRequest' },
)

export type CreateSlotRequest = Static<typeof CreateSlotRequestSchema>

export const CreateSlotTypeRequestSchema = Type.Object(
  {
    slotTypeName: Type.Intersect([
      NameSchema,
      Type.Any({
        description: 'The name for the slot. A slot type name must be unique within the account.',
      }),
    ]),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({
          description:
            'A description of the slot type. Use the description to help identify the slot type in lists.',
        }),
      ]),
    ),
    slotTypeValues: Type.Optional(
      Type.Intersect([
        SlotTypeValuesSchema,
        Type.Any({
          description:
            'A list of <code>SlotTypeValue</code> objects that defines the values that the slot type can take. Each value can have a list of synonyms, additional values that help train the machine learning model about the values that it resolves for a slot.',
        }),
      ]),
    ),
    valueSelectionSetting: Type.Optional(
      Type.Intersect([
        SlotValueSelectionSettingSchema,
        Type.Any({
          description:
            "<p>Determines the strategy that Amazon Lex uses to select a value from the list of possible values. The field can be set to one of the following values:</p> <ul> <li> <p> <code>OriginalValue</code> - Returns the value entered by the user, if the user value is similar to the slot value.</p> </li> <li> <p> <code>TopResolution</code> - If there is a resolution list for the slot, return the first value in the resolution list. If there is no resolution list, return null.</p> </li> </ul> <p>If you don't specify the <code>valueSelectionSetting</code> parameter, the default is <code>OriginalValue</code>.</p>",
        }),
      ]),
    ),
    parentSlotTypeSignature: Type.Optional(
      Type.Intersect([
        SlotTypeSignatureSchema,
        Type.Any({
          description:
            '<p>The built-in slot type used as a parent of this slot type. When you define a parent slot type, the new slot type has the configuration of the parent slot type.</p> <p>Only <code>AMAZON.AlphaNumeric</code> is supported.</p>',
        }),
      ]),
    ),
    externalSourceSetting: Type.Optional(
      Type.Intersect([
        ExternalSourceSettingSchema,
        Type.Any({
          description: 'Sets the type of external information used to create the slot type.',
        }),
      ]),
    ),
    compositeSlotTypeSetting: Type.Optional(
      Type.Intersect([
        CompositeSlotTypeSettingSchema,
        Type.Any({ description: 'Specifications for a composite slot type.' }),
      ]),
    ),
  },
  { ref: 'CreateSlotTypeRequest' },
)

export type CreateSlotTypeRequest = Static<typeof CreateSlotTypeRequestSchema>

export const CreateUploadUrlRequestSchema = Type.Object({}, { ref: 'CreateUploadUrlRequest' })

export type CreateUploadUrlRequest = Static<typeof CreateUploadUrlRequestSchema>

export const SkipResourceInUseCheckSchema = Type.Boolean({ ref: 'SkipResourceInUseCheck' })

export type SkipResourceInUseCheck = Static<typeof SkipResourceInUseCheckSchema>

export const DeleteBotAliasRequestSchema = Type.Object({}, { ref: 'DeleteBotAliasRequest' })

export type DeleteBotAliasRequest = Static<typeof DeleteBotAliasRequestSchema>

export const DeleteBotLocaleRequestSchema = Type.Object({}, { ref: 'DeleteBotLocaleRequest' })

export type DeleteBotLocaleRequest = Static<typeof DeleteBotLocaleRequestSchema>

export const DeleteBotRequestSchema = Type.Object({}, { ref: 'DeleteBotRequest' })

export type DeleteBotRequest = Static<typeof DeleteBotRequestSchema>

export const DeleteBotVersionRequestSchema = Type.Object({}, { ref: 'DeleteBotVersionRequest' })

export type DeleteBotVersionRequest = Static<typeof DeleteBotVersionRequestSchema>

export const DeleteCustomVocabularyRequestSchema = Type.Object(
  {},
  { ref: 'DeleteCustomVocabularyRequest' },
)

export type DeleteCustomVocabularyRequest = Static<typeof DeleteCustomVocabularyRequestSchema>

export const DeleteExportRequestSchema = Type.Object({}, { ref: 'DeleteExportRequest' })

export type DeleteExportRequest = Static<typeof DeleteExportRequestSchema>

export const DeleteImportRequestSchema = Type.Object({}, { ref: 'DeleteImportRequest' })

export type DeleteImportRequest = Static<typeof DeleteImportRequestSchema>

export const DeleteIntentRequestSchema = Type.Object({}, { ref: 'DeleteIntentRequest' })

export type DeleteIntentRequest = Static<typeof DeleteIntentRequestSchema>

export const DeleteResourcePolicyRequestSchema = Type.Object(
  {},
  { ref: 'DeleteResourcePolicyRequest' },
)

export type DeleteResourcePolicyRequest = Static<typeof DeleteResourcePolicyRequestSchema>

export const DeleteResourcePolicyStatementRequestSchema = Type.Object(
  {},
  { ref: 'DeleteResourcePolicyStatementRequest' },
)

export type DeleteResourcePolicyStatementRequest = Static<
  typeof DeleteResourcePolicyStatementRequestSchema
>

export const DeleteSlotRequestSchema = Type.Object({}, { ref: 'DeleteSlotRequest' })

export type DeleteSlotRequest = Static<typeof DeleteSlotRequestSchema>

export const DeleteSlotTypeRequestSchema = Type.Object({}, { ref: 'DeleteSlotTypeRequest' })

export type DeleteSlotTypeRequest = Static<typeof DeleteSlotTypeRequestSchema>

export const SessionIdSchema = Type.String({
  ref: 'SessionId',
  pattern: '[0-9a-zA-Z._:-]+',
  minLength: 2,
  maxLength: 100,
})

export type SessionId = Static<typeof SessionIdSchema>

export const DeleteUtterancesRequestSchema = Type.Object({}, { ref: 'DeleteUtterancesRequest' })

export type DeleteUtterancesRequest = Static<typeof DeleteUtterancesRequestSchema>

export const DescribeBotAliasRequestSchema = Type.Object({}, { ref: 'DescribeBotAliasRequest' })

export type DescribeBotAliasRequest = Static<typeof DescribeBotAliasRequestSchema>

export const DescribeBotLocaleRequestSchema = Type.Object({}, { ref: 'DescribeBotLocaleRequest' })

export type DescribeBotLocaleRequest = Static<typeof DescribeBotLocaleRequestSchema>

export const DescribeBotRecommendationRequestSchema = Type.Object(
  {},
  { ref: 'DescribeBotRecommendationRequest' },
)

export type DescribeBotRecommendationRequest = Static<typeof DescribeBotRecommendationRequestSchema>

export const DescribeBotRequestSchema = Type.Object({}, { ref: 'DescribeBotRequest' })

export type DescribeBotRequest = Static<typeof DescribeBotRequestSchema>

export const DescribeBotVersionRequestSchema = Type.Object({}, { ref: 'DescribeBotVersionRequest' })

export type DescribeBotVersionRequest = Static<typeof DescribeBotVersionRequestSchema>

export const DescribeCustomVocabularyMetadataRequestSchema = Type.Object(
  {},
  { ref: 'DescribeCustomVocabularyMetadataRequest' },
)

export type DescribeCustomVocabularyMetadataRequest = Static<
  typeof DescribeCustomVocabularyMetadataRequestSchema
>

export const DescribeExportRequestSchema = Type.Object({}, { ref: 'DescribeExportRequest' })

export type DescribeExportRequest = Static<typeof DescribeExportRequestSchema>

export const DescribeImportRequestSchema = Type.Object({}, { ref: 'DescribeImportRequest' })

export type DescribeImportRequest = Static<typeof DescribeImportRequestSchema>

export const DescribeIntentRequestSchema = Type.Object({}, { ref: 'DescribeIntentRequest' })

export type DescribeIntentRequest = Static<typeof DescribeIntentRequestSchema>

export const DescribeResourcePolicyRequestSchema = Type.Object(
  {},
  { ref: 'DescribeResourcePolicyRequest' },
)

export type DescribeResourcePolicyRequest = Static<typeof DescribeResourcePolicyRequestSchema>

export const DescribeSlotRequestSchema = Type.Object({}, { ref: 'DescribeSlotRequest' })

export type DescribeSlotRequest = Static<typeof DescribeSlotRequestSchema>

export const DescribeSlotTypeRequestSchema = Type.Object({}, { ref: 'DescribeSlotTypeRequest' })

export type DescribeSlotTypeRequest = Static<typeof DescribeSlotTypeRequestSchema>

export const ExportFiltersSchema = Type.Array(ExportFilterSchema, {
  ref: 'ExportFilters',
  minItems: 1,
  maxItems: 1,
})

export type ExportFilters = Static<typeof ExportFiltersSchema>

export const ExportSortBySchema = Type.Object(
  {
    attribute: Type.Intersect([
      ExportSortAttributeSchema,
      Type.Any({ description: 'The export field to use for sorting.' }),
    ]),
    order: Type.Intersect([
      SortOrderSchema,
      Type.Any({ description: 'The order to sort the list.' }),
    ]),
  },
  { ref: 'ExportSortBy', description: 'Provides information about sorting a list of exports.' },
)

export type ExportSortBy = Static<typeof ExportSortBySchema>

export const ImportFiltersSchema = Type.Array(ImportFilterSchema, {
  ref: 'ImportFilters',
  minItems: 1,
  maxItems: 1,
})

export type ImportFilters = Static<typeof ImportFiltersSchema>

export const ImportSortBySchema = Type.Object(
  {
    attribute: Type.Intersect([
      ImportSortAttributeSchema,
      Type.Any({ description: 'The export field to use for sorting.' }),
    ]),
    order: Type.Intersect([
      SortOrderSchema,
      Type.Any({ description: 'The order to sort the list.' }),
    ]),
  },
  { ref: 'ImportSortBy', description: 'Provides information for sorting a list of imports.' },
)

export type ImportSortBy = Static<typeof ImportSortBySchema>

export const IntentFiltersSchema = Type.Array(IntentFilterSchema, {
  ref: 'IntentFilters',
  minItems: 1,
  maxItems: 1,
})

export type IntentFilters = Static<typeof IntentFiltersSchema>

export const IntentSortBySchema = Type.Object(
  {
    attribute: Type.Intersect([
      IntentSortAttributeSchema,
      Type.Any({ description: 'The attribute to use to sort the list of intents.' }),
    ]),
    order: Type.Intersect([
      SortOrderSchema,
      Type.Any({
        description: 'The order to sort the list. You can choose ascending or descending.',
      }),
    ]),
  },
  { ref: 'IntentSortBy', description: 'Specifies attributes for sorting a list of intents.' },
)

export type IntentSortBy = Static<typeof IntentSortBySchema>

export const ListAggregatedUtterancesRequestSchema = Type.Object(
  {
    botAliasId: Type.Optional(
      Type.Intersect([
        BotAliasIdSchema,
        Type.Any({
          description:
            "The identifier of the bot alias associated with this request. If you specify the bot alias, you can't specify the bot version.",
        }),
      ]),
    ),
    botVersion: Type.Optional(
      Type.Intersect([
        BotVersionSchema,
        Type.Any({
          description:
            "The identifier of the bot version associated with this request. If you specify the bot version, you can't specify the bot alias.",
        }),
      ]),
    ),
    localeId: Type.Intersect([
      LocaleIdSchema,
      Type.Any({
        description:
          'The identifier of the language and locale where the utterances were collected. For more information, see <a href="https://docs.aws.amazon.com/lexv2/latest/dg/how-languages.html">Supported languages</a>.',
      }),
    ]),
    aggregationDuration: Type.Intersect([
      UtteranceAggregationDurationSchema,
      Type.Any({
        description:
          'The time window for aggregating the utterance information. You can specify a time between one hour and two weeks.',
      }),
    ]),
    sortBy: Type.Optional(
      Type.Intersect([
        AggregatedUtterancesSortBySchema,
        Type.Any({
          description:
            'Specifies sorting parameters for the list of utterances. You can sort by the hit count, the missed count, or the number of distinct sessions the utterance appeared in.',
        }),
      ]),
    ),
    filters: Type.Optional(
      Type.Intersect([
        AggregatedUtterancesFiltersSchema,
        Type.Any({
          description:
            'Provides the specification of a filter used to limit the utterances in the response to only those that match the filter specification. You can only specify one filter and one string to filter on.',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            "The maximum number of utterances to return in each page of results. If there are fewer results than the maximum page size, only the actual number of results are returned. If you don't specify the <code>maxResults</code> parameter, 1,000 results are returned.",
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If the response from the <code>ListAggregatedUtterances</code> operation contains more results that specified in the <code>maxResults</code> parameter, a token is returned in the response. Use that token in the <code>nextToken</code> parameter to return the next page of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListAggregatedUtterancesRequest' },
)

export type ListAggregatedUtterancesRequest = Static<typeof ListAggregatedUtterancesRequestSchema>

export const ListBotAliasesRequestSchema = Type.Object(
  {
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of aliases to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If the response from the <code>ListBotAliases</code> operation contains more results than specified in the <code>maxResults</code> parameter, a token is returned in the response. Use that token in the <code>nextToken</code> parameter to return the next page of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListBotAliasesRequest' },
)

export type ListBotAliasesRequest = Static<typeof ListBotAliasesRequestSchema>

export const ListBotLocalesRequestSchema = Type.Object(
  {
    sortBy: Type.Optional(
      Type.Intersect([
        BotLocaleSortBySchema,
        Type.Any({
          description:
            'Specifies sorting parameters for the list of locales. You can sort by locale name in ascending or descending order.',
        }),
      ]),
    ),
    filters: Type.Optional(
      Type.Intersect([
        BotLocaleFiltersSchema,
        Type.Any({
          description:
            'Provides the specification for a filter used to limit the response to only those locales that match the filter specification. You can only specify one filter and one value to filter on.',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of aliases to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If the response from the <code>ListBotLocales</code> operation contains more results than specified in the <code>maxResults</code> parameter, a token is returned in the response. Use that token as the <code>nextToken</code> parameter to return the next page of results. ',
        }),
      ]),
    ),
  },
  { ref: 'ListBotLocalesRequest' },
)

export type ListBotLocalesRequest = Static<typeof ListBotLocalesRequestSchema>

export const ListBotRecommendationsRequestSchema = Type.Object(
  {
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of bot recommendations to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If the response from the ListBotRecommendation operation contains more results than specified in the maxResults parameter, a token is returned in the response. Use that token in the nextToken parameter to return the next page of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListBotRecommendationsRequest' },
)

export type ListBotRecommendationsRequest = Static<typeof ListBotRecommendationsRequestSchema>

export const ListBotVersionsRequestSchema = Type.Object(
  {
    sortBy: Type.Optional(
      Type.Intersect([
        BotVersionSortBySchema,
        Type.Any({
          description:
            'Specifies sorting parameters for the list of versions. You can specify that the list be sorted by version name in either ascending or descending order.',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of versions to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If the response to the <code>ListBotVersion</code> operation contains more results than specified in the <code>maxResults</code> parameter, a token is returned in the response. Use that token in the <code>nextToken</code> parameter to return the next page of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListBotVersionsRequest' },
)

export type ListBotVersionsRequest = Static<typeof ListBotVersionsRequestSchema>

export const ListBotsRequestSchema = Type.Object(
  {
    sortBy: Type.Optional(
      Type.Intersect([
        BotSortBySchema,
        Type.Any({
          description:
            'Specifies sorting parameters for the list of bots. You can specify that the list be sorted by bot name in ascending or descending order.',
        }),
      ]),
    ),
    filters: Type.Optional(
      Type.Intersect([
        BotFiltersSchema,
        Type.Any({
          description:
            'Provides the specification of a filter used to limit the bots in the response to only those that match the filter specification. You can only specify one filter and one string to filter on.',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of bots to return in each page of results. If there are fewer results than the maximum page size, only the actual number of results are returned.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            '<p>If the response from the <code>ListBots</code> operation contains more results than specified in the <code>maxResults</code> parameter, a token is returned in the response. </p> <p>Use the returned token in the <code>nextToken</code> parameter of a <code>ListBots</code> request to return the next page of results. For a complete set of results, call the <code>ListBots</code> operation until the <code>nextToken</code> returned in the response is null.</p>',
        }),
      ]),
    ),
  },
  { ref: 'ListBotsRequest' },
)

export type ListBotsRequest = Static<typeof ListBotsRequestSchema>

export const ListBuiltInIntentsRequestSchema = Type.Object(
  {
    sortBy: Type.Optional(
      Type.Intersect([
        BuiltInIntentSortBySchema,
        Type.Any({
          description:
            'Specifies sorting parameters for the list of built-in intents. You can specify that the list be sorted by the built-in intent signature in either ascending or descending order.',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        BuiltInsMaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of built-in intents to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If the response from the <code>ListBuiltInIntents</code> operation contains more results than specified in the <code>maxResults</code> parameter, a token is returned in the response. Use that token in the <code>nextToken</code> parameter to return the next page of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListBuiltInIntentsRequest' },
)

export type ListBuiltInIntentsRequest = Static<typeof ListBuiltInIntentsRequestSchema>

export const ListBuiltInSlotTypesRequestSchema = Type.Object(
  {
    sortBy: Type.Optional(
      Type.Intersect([
        BuiltInSlotTypeSortBySchema,
        Type.Any({
          description:
            'Determines the sort order for the response from the <code>ListBuiltInSlotTypes</code> operation. You can choose to sort by the slot type signature in either ascending or descending order.',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        BuiltInsMaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of built-in slot types to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If the response from the <code>ListBuiltInSlotTypes</code> operation contains more results than specified in the <code>maxResults</code> parameter, a token is returned in the response. Use that token in the <code>nextToken</code> parameter to return the next page of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListBuiltInSlotTypesRequest' },
)

export type ListBuiltInSlotTypesRequest = Static<typeof ListBuiltInSlotTypesRequestSchema>

export const ListCustomVocabularyItemsRequestSchema = Type.Object(
  {
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({ description: 'The maximum number of items returned by the list operation.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description: 'The nextToken identifier to the list custom vocabulary request.',
        }),
      ]),
    ),
  },
  { ref: 'ListCustomVocabularyItemsRequest' },
)

export type ListCustomVocabularyItemsRequest = Static<typeof ListCustomVocabularyItemsRequestSchema>

export const ListExportsRequestSchema = Type.Object(
  {
    botId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({ description: 'The unique identifier that Amazon Lex assigned to the bot.' }),
      ]),
    ),
    botVersion: Type.Optional(
      Type.Intersect([
        BotVersionSchema,
        Type.Any({ description: 'The version of the bot to list exports for. ' }),
      ]),
    ),
    sortBy: Type.Optional(
      Type.Intersect([
        ExportSortBySchema,
        Type.Any({
          description:
            'Determines the field that the list of exports is sorted by. You can sort by the <code>LastUpdatedDateTime</code> field in ascending or descending order.',
        }),
      ]),
    ),
    filters: Type.Optional(
      Type.Intersect([
        ExportFiltersSchema,
        Type.Any({
          description:
            'Provides the specification of a filter used to limit the exports in the response to only those that match the filter specification. You can only specify one filter and one string to filter on.',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of exports to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            '<p>If the response from the <code>ListExports</code> operation contains more results that specified in the <code>maxResults</code> parameter, a token is returned in the response. </p> <p>Use the returned token in the <code>nextToken</code> parameter of a <code>ListExports</code> request to return the next page of results. For a complete set of results, call the <code>ListExports</code> operation until the <code>nextToken</code> returned in the response is null.</p>',
        }),
      ]),
    ),
    localeId: Type.Optional(
      Type.Intersect([
        LocaleIdSchema,
        Type.Any({
          description:
            "Specifies the resources that should be exported. If you don't specify a resource type in the <code>filters</code> parameter, both bot locales and custom vocabularies are exported.",
        }),
      ]),
    ),
  },
  { ref: 'ListExportsRequest' },
)

export type ListExportsRequest = Static<typeof ListExportsRequestSchema>

export const ListImportsRequestSchema = Type.Object(
  {
    botId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({ description: 'The unique identifier that Amazon Lex assigned to the bot.' }),
      ]),
    ),
    botVersion: Type.Optional(
      Type.Intersect([
        DraftBotVersionSchema,
        Type.Any({ description: 'The version of the bot to list imports for.' }),
      ]),
    ),
    sortBy: Type.Optional(
      Type.Intersect([
        ImportSortBySchema,
        Type.Any({
          description:
            'Determines the field that the list of imports is sorted by. You can sort by the <code>LastUpdatedDateTime</code> field in ascending or descending order.',
        }),
      ]),
    ),
    filters: Type.Optional(
      Type.Intersect([
        ImportFiltersSchema,
        Type.Any({
          description:
            'Provides the specification of a filter used to limit the bots in the response to only those that match the filter specification. You can only specify one filter and one string to filter on.',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of imports to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            '<p>If the response from the <code>ListImports</code> operation contains more results than specified in the <code>maxResults</code> parameter, a token is returned in the response.</p> <p>Use the returned token in the <code>nextToken</code> parameter of a <code>ListImports</code> request to return the next page of results. For a complete set of results, call the <code>ListImports</code> operation until the <code>nextToken</code> returned in the response is null.</p>',
        }),
      ]),
    ),
    localeId: Type.Optional(
      Type.Intersect([
        LocaleIdSchema,
        Type.Any({
          description:
            "Specifies the locale that should be present in the list. If you don't specify a resource type in the <code>filters</code> parameter, the list contains both bot locales and custom vocabularies.",
        }),
      ]),
    ),
  },
  { ref: 'ListImportsRequest' },
)

export type ListImportsRequest = Static<typeof ListImportsRequestSchema>

export const ListIntentsRequestSchema = Type.Object(
  {
    sortBy: Type.Optional(
      Type.Intersect([
        IntentSortBySchema,
        Type.Any({
          description:
            'Determines the sort order for the response from the <code>ListIntents</code> operation. You can choose to sort by the intent name or last updated date in either ascending or descending order.',
        }),
      ]),
    ),
    filters: Type.Optional(
      Type.Intersect([
        IntentFiltersSchema,
        Type.Any({
          description:
            'Provides the specification of a filter used to limit the intents in the response to only those that match the filter specification. You can only specify one filter and only one string to filter on.',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of intents to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            '<p>If the response from the <code>ListIntents</code> operation contains more results than specified in the <code>maxResults</code> parameter, a token is returned in the response.</p> <p>Use the returned token in the <code>nextToken</code> parameter of a <code>ListIntents</code> request to return the next page of results. For a complete set of results, call the <code>ListIntents</code> operation until the <code>nextToken</code> returned in the response is null.</p>',
        }),
      ]),
    ),
  },
  { ref: 'ListIntentsRequest' },
)

export type ListIntentsRequest = Static<typeof ListIntentsRequestSchema>

export const ListRecommendedIntentsRequestSchema = Type.Object(
  {
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If the response from the ListRecommendedIntents operation contains more results than specified in the maxResults parameter, a token is returned in the response. Use that token in the nextToken parameter to return the next page of results.',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of bot recommendations to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
        }),
      ]),
    ),
  },
  { ref: 'ListRecommendedIntentsRequest' },
)

export type ListRecommendedIntentsRequest = Static<typeof ListRecommendedIntentsRequestSchema>

export const SlotTypeSortBySchema = Type.Object(
  {
    attribute: Type.Intersect([
      SlotTypeSortAttributeSchema,
      Type.Any({ description: 'The attribute to use to sort the list of slot types.' }),
    ]),
    order: Type.Intersect([
      SortOrderSchema,
      Type.Any({ description: 'The order to sort the list. You can say ascending or descending.' }),
    ]),
  },
  { ref: 'SlotTypeSortBy', description: 'Specifies attributes for sorting a list of slot types.' },
)

export type SlotTypeSortBy = Static<typeof SlotTypeSortBySchema>

export const SlotTypeFiltersSchema = Type.Array(SlotTypeFilterSchema, {
  ref: 'SlotTypeFilters',
  minItems: 1,
  maxItems: 1,
})

export type SlotTypeFilters = Static<typeof SlotTypeFiltersSchema>

export const ListSlotTypesRequestSchema = Type.Object(
  {
    sortBy: Type.Optional(
      Type.Intersect([
        SlotTypeSortBySchema,
        Type.Any({
          description:
            'Determines the sort order for the response from the <code>ListSlotTypes</code> operation. You can choose to sort by the slot type name or last updated date in either ascending or descending order.',
        }),
      ]),
    ),
    filters: Type.Optional(
      Type.Intersect([
        SlotTypeFiltersSchema,
        Type.Any({
          description:
            'Provides the specification of a filter used to limit the slot types in the response to only those that match the filter specification. You can only specify one filter and only one string to filter on.',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of slot types to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If the response from the <code>ListSlotTypes</code> operation contains more results than specified in the <code>maxResults</code> parameter, a token is returned in the response. Use that token in the <code>nextToken</code> parameter to return the next page of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListSlotTypesRequest' },
)

export type ListSlotTypesRequest = Static<typeof ListSlotTypesRequestSchema>

export const SlotSortBySchema = Type.Object(
  {
    attribute: Type.Intersect([
      SlotSortAttributeSchema,
      Type.Any({ description: 'The attribute to use to sort the list.' }),
    ]),
    order: Type.Intersect([
      SortOrderSchema,
      Type.Any({
        description: 'The order to sort the list. You can choose ascending or descending.',
      }),
    ]),
  },
  { ref: 'SlotSortBy', description: 'Specifies attributes for sorting a list of bots.' },
)

export type SlotSortBy = Static<typeof SlotSortBySchema>

export const SlotFiltersSchema = Type.Array(SlotFilterSchema, {
  ref: 'SlotFilters',
  minItems: 1,
  maxItems: 1,
})

export type SlotFilters = Static<typeof SlotFiltersSchema>

export const ListSlotsRequestSchema = Type.Object(
  {
    sortBy: Type.Optional(
      Type.Intersect([
        SlotSortBySchema,
        Type.Any({
          description:
            'Determines the sort order for the response from the <code>ListSlots</code> operation. You can choose to sort by the slot name or last updated date in either ascending or descending order.',
        }),
      ]),
    ),
    filters: Type.Optional(
      Type.Intersect([
        SlotFiltersSchema,
        Type.Any({
          description:
            'Provides the specification of a filter used to limit the slots in the response to only those that match the filter specification. You can only specify one filter and only one string to filter on.',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of slots to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If the response from the <code>ListSlots</code> operation contains more results than specified in the <code>maxResults</code> parameter, a token is returned in the response. Use that token in the <code>nextToken</code> parameter to return the next page of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListSlotsRequest' },
)

export type ListSlotsRequest = Static<typeof ListSlotsRequestSchema>

export const ListTagsForResourceRequestSchema = Type.Object(
  {},
  { ref: 'ListTagsForResourceRequest' },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const PromptAttemptSchema = Type.Union(
  [
    Type.Literal('Initial'),
    Type.Literal('Retry1'),
    Type.Literal('Retry2'),
    Type.Literal('Retry3'),
    Type.Literal('Retry4'),
    Type.Literal('Retry5'),
  ],
  { ref: 'PromptAttempt', description: 'The attempt name of attempts of a prompt.' },
)

export type PromptAttempt = Static<typeof PromptAttemptSchema>

export const SearchOrderSchema = Type.Union(
  [Type.Literal('Ascending'), Type.Literal('Descending')],
  { ref: 'SearchOrder' },
)

export type SearchOrder = Static<typeof SearchOrderSchema>

export const SearchAssociatedTranscriptsRequestSchema = Type.Object(
  {
    searchOrder: Type.Optional(
      Type.Intersect([
        SearchOrderSchema,
        Type.Any({
          description:
            'How SearchResults are ordered. Valid values are Ascending or Descending. The default is Descending.',
        }),
      ]),
    ),
    filters: Type.Intersect([
      AssociatedTranscriptFiltersSchema,
      Type.Any({ description: 'A list of filter objects.' }),
    ]),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of bot recommendations to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
        }),
      ]),
    ),
    nextIndex: Type.Optional(
      Type.Intersect([
        NextIndexSchema,
        Type.Any({
          description:
            'If the response from the SearchAssociatedTranscriptsRequest operation contains more results than specified in the maxResults parameter, an index is returned in the response. Use that index in the nextIndex parameter to return the next page of results.',
        }),
      ]),
    ),
  },
  { ref: 'SearchAssociatedTranscriptsRequest' },
)

export type SearchAssociatedTranscriptsRequest = Static<
  typeof SearchAssociatedTranscriptsRequestSchema
>

export const SlotShapeSchema = Type.Union([Type.Literal('Scalar'), Type.Literal('List')], {
  ref: 'SlotShape',
})

export type SlotShape = Static<typeof SlotShapeSchema>

export const StartBotRecommendationRequestSchema = Type.Object(
  {
    transcriptSourceSetting: Type.Intersect([
      TranscriptSourceSettingSchema,
      Type.Any({
        description:
          'The object representing the Amazon S3 bucket containing the transcript, as well as the associated metadata.',
      }),
    ]),
    encryptionSetting: Type.Optional(
      Type.Intersect([
        EncryptionSettingSchema,
        Type.Any({
          description:
            'The object representing the passwords that will be used to encrypt the data related to the bot recommendation results, as well as the KMS key ARN used to encrypt the associated metadata.',
        }),
      ]),
    ),
  },
  { ref: 'StartBotRecommendationRequest' },
)

export type StartBotRecommendationRequest = Static<typeof StartBotRecommendationRequestSchema>

export const StartImportRequestSchema = Type.Object(
  {
    importId: Type.Intersect([
      IdSchema,
      Type.Any({
        description:
          'The unique identifier for the import. It is included in the response from the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_CreateUploadUrl.html">CreateUploadUrl</a> operation.',
      }),
    ]),
    resourceSpecification: Type.Intersect([
      ImportResourceSpecificationSchema,
      Type.Any({
        description: 'Parameters for creating the bot, bot locale or custom vocabulary.',
      }),
    ]),
    mergeStrategy: Type.Intersect([
      MergeStrategySchema,
      Type.Any({
        description:
          'The strategy to use when there is a name conflict between the imported resource and an existing resource. When the merge strategy is <code>FailOnConflict</code> existing resources are not overwritten and the import fails.',
      }),
    ]),
    filePassword: Type.Optional(
      Type.Intersect([
        ImportExportFilePasswordSchema,
        Type.Any({
          description:
            'The password used to encrypt the zip archive that contains the resource definition. You should always encrypt the zip archive to protect it during transit between your site and Amazon Lex.',
        }),
      ]),
    ),
  },
  { ref: 'StartImportRequest' },
)

export type StartImportRequest = Static<typeof StartImportRequestSchema>

export const StopBotRecommendationRequestSchema = Type.Object(
  {},
  { ref: 'StopBotRecommendationRequest' },
)

export type StopBotRecommendationRequest = Static<typeof StopBotRecommendationRequestSchema>

export const TagKeyListSchema = Type.Array(TagKeySchema, {
  ref: 'TagKeyList',
  minItems: 0,
  maxItems: 200,
})

export type TagKeyList = Static<typeof TagKeyListSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    tags: Type.Intersect([
      TagMapSchema,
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

export const UpdateBotAliasRequestSchema = Type.Object(
  {
    botAliasName: Type.Intersect([
      NameSchema,
      Type.Any({ description: 'The new name to assign to the bot alias.' }),
    ]),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The new description to assign to the bot alias.' }),
      ]),
    ),
    botVersion: Type.Optional(
      Type.Intersect([
        BotVersionSchema,
        Type.Any({ description: 'The new bot version to assign to the bot alias.' }),
      ]),
    ),
    botAliasLocaleSettings: Type.Optional(
      Type.Intersect([
        BotAliasLocaleSettingsMapSchema,
        Type.Any({
          description: 'The new Lambda functions to use in each locale for the bot alias.',
        }),
      ]),
    ),
    conversationLogSettings: Type.Optional(
      Type.Intersect([
        ConversationLogSettingsSchema,
        Type.Any({
          description:
            'The new settings for storing conversation logs in Amazon CloudWatch Logs and Amazon S3 buckets.',
        }),
      ]),
    ),
    sentimentAnalysisSettings: Type.Optional(SentimentAnalysisSettingsSchema),
  },
  { ref: 'UpdateBotAliasRequest' },
)

export type UpdateBotAliasRequest = Static<typeof UpdateBotAliasRequestSchema>

export const UpdateBotLocaleRequestSchema = Type.Object(
  {
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The new description of the locale.' }),
      ]),
    ),
    nluIntentConfidenceThreshold: Type.Intersect([
      ConfidenceThresholdSchema,
      Type.Any({
        description:
          'The new confidence threshold where Amazon Lex inserts the <code>AMAZON.FallbackIntent</code> and <code>AMAZON.KendraSearchIntent</code> intents in the list of possible intents for an utterance.',
      }),
    ]),
    voiceSettings: Type.Optional(
      Type.Intersect([
        VoiceSettingsSchema,
        Type.Any({
          description:
            'The new Amazon Polly voice Amazon Lex should use for voice interaction with the user.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateBotLocaleRequest' },
)

export type UpdateBotLocaleRequest = Static<typeof UpdateBotLocaleRequestSchema>

export const UpdateBotRecommendationRequestSchema = Type.Object(
  {
    encryptionSetting: Type.Intersect([
      EncryptionSettingSchema,
      Type.Any({
        description:
          'The object representing the passwords that will be used to encrypt the data related to the bot recommendation results, as well as the KMS key ARN used to encrypt the associated metadata.',
      }),
    ]),
  },
  { ref: 'UpdateBotRecommendationRequest' },
)

export type UpdateBotRecommendationRequest = Static<typeof UpdateBotRecommendationRequestSchema>

export const UpdateBotRequestSchema = Type.Object(
  {
    botName: Type.Intersect([
      NameSchema,
      Type.Any({
        description:
          'The new name of the bot. The name must be unique in the account that creates the bot.',
      }),
    ]),
    description: Type.Optional(
      Type.Intersect([DescriptionSchema, Type.Any({ description: 'A description of the bot.' })]),
    ),
    roleArn: Type.Intersect([
      RoleArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of an IAM role that has permissions to access the bot.',
      }),
    ]),
    dataPrivacy: Type.Intersect([
      DataPrivacySchema,
      Type.Any({
        description:
          "Provides information on additional privacy protections Amazon Lex should use with the bot's data.",
      }),
    ]),
    idleSessionTTLInSeconds: Type.Intersect([
      SessionTTLSchema,
      Type.Any({
        description:
          "<p>The time, in seconds, that Amazon Lex should keep information about a user's conversation with the bot.</p> <p>A user interaction remains active for the amount of time specified. If no conversation occurs during this time, the session expires and Amazon Lex deletes any data provided before the timeout.</p> <p>You can specify between 60 (1 minute) and 86,400 (24 hours) seconds.</p>",
      }),
    ]),
    botType: Type.Optional(
      Type.Intersect([
        BotTypeSchema,
        Type.Any({ description: 'The type of the bot to be updated.' }),
      ]),
    ),
    botMembers: Type.Optional(
      Type.Intersect([
        BotMembersSchema,
        Type.Any({
          description: 'The list of bot members in the network associated with the update action.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateBotRequest' },
)

export type UpdateBotRequest = Static<typeof UpdateBotRequestSchema>

export const UpdateExportRequestSchema = Type.Object(
  {
    filePassword: Type.Optional(
      Type.Intersect([
        ImportExportFilePasswordSchema,
        Type.Any({ description: 'The new password to use to encrypt the export zip archive.' }),
      ]),
    ),
  },
  { ref: 'UpdateExportRequest' },
)

export type UpdateExportRequest = Static<typeof UpdateExportRequestSchema>

export const UpdateIntentRequestSchema = Type.Object(
  {
    intentName: Type.Intersect([
      NameSchema,
      Type.Any({ description: 'The new name for the intent.' }),
    ]),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The new description of the intent.' }),
      ]),
    ),
    parentIntentSignature: Type.Optional(
      Type.Intersect([
        IntentSignatureSchema,
        Type.Any({
          description:
            'The signature of the new built-in intent to use as the parent of this intent.',
        }),
      ]),
    ),
    sampleUtterances: Type.Optional(
      Type.Intersect([
        SampleUtterancesListSchema,
        Type.Any({ description: 'New utterances used to invoke the intent.' }),
      ]),
    ),
    dialogCodeHook: Type.Optional(
      Type.Intersect([
        DialogCodeHookSettingsSchema,
        Type.Any({
          description:
            'The new Lambda function to use between each turn of the conversation with the bot.',
        }),
      ]),
    ),
    fulfillmentCodeHook: Type.Optional(
      Type.Intersect([
        FulfillmentCodeHookSettingsSchema,
        Type.Any({
          description:
            'The new Lambda function to call when all of the intents required slots are provided and the intent is ready for fulfillment.',
        }),
      ]),
    ),
    slotPriorities: Type.Optional(
      Type.Intersect([
        SlotPrioritiesListSchema,
        Type.Any({
          description: 'A new list of slots and their priorities that are contained by the intent.',
        }),
      ]),
    ),
    intentConfirmationSetting: Type.Optional(
      Type.Intersect([
        IntentConfirmationSettingSchema,
        Type.Any({
          description:
            'New prompts that Amazon Lex sends to the user to confirm the completion of an intent.',
        }),
      ]),
    ),
    intentClosingSetting: Type.Optional(
      Type.Intersect([
        IntentClosingSettingSchema,
        Type.Any({
          description: 'The new response that Amazon Lex sends the user when the intent is closed.',
        }),
      ]),
    ),
    inputContexts: Type.Optional(
      Type.Intersect([
        InputContextsListSchema,
        Type.Any({
          description:
            'A new list of contexts that must be active in order for Amazon Lex to consider the intent.',
        }),
      ]),
    ),
    outputContexts: Type.Optional(
      Type.Intersect([
        OutputContextsListSchema,
        Type.Any({
          description:
            'A new list of contexts that Amazon Lex activates when the intent is fulfilled.',
        }),
      ]),
    ),
    kendraConfiguration: Type.Optional(
      Type.Intersect([
        KendraConfigurationSchema,
        Type.Any({
          description: 'New configuration settings for connecting to an Amazon Kendra index.',
        }),
      ]),
    ),
    initialResponseSetting: Type.Optional(
      Type.Intersect([InitialResponseSettingSchema, Type.Any({ description: '<p/>' })]),
    ),
  },
  { ref: 'UpdateIntentRequest' },
)

export type UpdateIntentRequest = Static<typeof UpdateIntentRequestSchema>

export const UpdateResourcePolicyRequestSchema = Type.Object(
  {
    policy: Type.Intersect([
      PolicySchema,
      Type.Any({
        description:
          '<p>A resource policy to add to the resource. The policy is a JSON structure that contains one or more statements that define the policy. The policy must follow the IAM syntax. For more information about the contents of a JSON policy document, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies.html"> IAM JSON policy reference </a>. </p> <p>If the policy isn\'t valid, Amazon Lex returns a validation exception.</p>',
      }),
    ]),
  },
  { ref: 'UpdateResourcePolicyRequest' },
)

export type UpdateResourcePolicyRequest = Static<typeof UpdateResourcePolicyRequestSchema>

export const UpdateSlotRequestSchema = Type.Object(
  {
    slotName: Type.Intersect([NameSchema, Type.Any({ description: 'The new name for the slot.' })]),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The new description for the slot.' }),
      ]),
    ),
    slotTypeId: Type.Optional(
      Type.Intersect([
        BuiltInOrCustomSlotTypeIdSchema,
        Type.Any({
          description: 'The unique identifier of the new slot type to associate with this slot. ',
        }),
      ]),
    ),
    valueElicitationSetting: Type.Intersect([
      SlotValueElicitationSettingSchema,
      Type.Any({
        description:
          'A new set of prompts that Amazon Lex sends to the user to elicit a response the provides a value for the slot.',
      }),
    ]),
    obfuscationSetting: Type.Optional(
      Type.Intersect([
        ObfuscationSettingSchema,
        Type.Any({
          description:
            'New settings that determine how slot values are formatted in Amazon CloudWatch logs. ',
        }),
      ]),
    ),
    multipleValuesSetting: Type.Optional(
      Type.Intersect([
        MultipleValuesSettingSchema,
        Type.Any({
          description:
            '<p>Determines whether the slot accepts multiple values in one response. Multiple value slots are only available in the en-US locale. If you set this value to <code>true</code> in any other locale, Amazon Lex throws a <code>ValidationException</code>.</p> <p>If the <code>multipleValuesSetting</code> is not set, the default value is <code>false</code>.</p>',
        }),
      ]),
    ),
    subSlotSetting: Type.Optional(
      Type.Intersect([
        SubSlotSettingSchema,
        Type.Any({
          description:
            'Specifications for the constituent sub slots and the expression for the composite slot.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateSlotRequest' },
)

export type UpdateSlotRequest = Static<typeof UpdateSlotRequestSchema>

export const UpdateSlotTypeRequestSchema = Type.Object(
  {
    slotTypeName: Type.Intersect([
      NameSchema,
      Type.Any({ description: 'The new name of the slot type.' }),
    ]),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The new description of the slot type.' }),
      ]),
    ),
    slotTypeValues: Type.Optional(
      Type.Intersect([
        SlotTypeValuesSchema,
        Type.Any({
          description:
            'A new list of values and their optional synonyms that define the values that the slot type can take.',
        }),
      ]),
    ),
    valueSelectionSetting: Type.Optional(
      Type.Intersect([
        SlotValueSelectionSettingSchema,
        Type.Any({
          description:
            'The strategy that Amazon Lex should use when deciding on a value from the list of slot type values.',
        }),
      ]),
    ),
    parentSlotTypeSignature: Type.Optional(
      Type.Intersect([
        SlotTypeSignatureSchema,
        Type.Any({
          description:
            'The new built-in slot type that should be used as the parent of this slot type.',
        }),
      ]),
    ),
    externalSourceSetting: Type.Optional(ExternalSourceSettingSchema),
    compositeSlotTypeSetting: Type.Optional(
      Type.Intersect([
        CompositeSlotTypeSettingSchema,
        Type.Any({ description: 'Specifications for a composite slot type.' }),
      ]),
    ),
  },
  { ref: 'UpdateSlotTypeRequest' },
)

export type UpdateSlotTypeRequest = Static<typeof UpdateSlotTypeRequestSchema>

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
