import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const IdSchema = z
  .string()
  .regex(/^[0-9a-zA-Z]+$/)
  .length(10)

export type Id = z.infer<typeof IdSchema>

export const BotVersionSchema = z
  .string()
  .regex(/^(DRAFT|[0-9]+)$/)
  .min(1)
  .max(5)

export type BotVersion = z.infer<typeof BotVersionSchema>

export const LocaleIdSchema = z.string()

export type LocaleId = z.infer<typeof LocaleIdSchema>

export const ItemIdSchema = z.string().min(1).max(32)

export type ItemId = z.infer<typeof ItemIdSchema>

export const ErrorMessageSchema = z.string()

export type ErrorMessage = z.infer<typeof ErrorMessageSchema>

export const ErrorCodeSchema = z.enum([
  'DUPLICATE_INPUT',
  'RESOURCE_DOES_NOT_EXIST',
  'RESOURCE_ALREADY_EXISTS',
  'INTERNAL_SERVER_FAILURE',
])

export type ErrorCode = z.infer<typeof ErrorCodeSchema>

export const FailedCustomVocabularyItemSchema = z
  .object({
    itemId: z
      .intersection(
        ItemIdSchema,
        z
          .any()
          .meta({
            description:
              'The unique item identifer for the failed custom vocabulary item from the custom vocabulary list.',
          }),
      )
      .exactOptional(),
    errorMessage: z
      .intersection(
        ErrorMessageSchema,
        z
          .any()
          .meta({
            description:
              'The error message for the failed custom vocabulary item from the custom vocabulary list.',
          }),
      )
      .exactOptional(),
    errorCode: z
      .intersection(
        ErrorCodeSchema,
        z
          .any()
          .meta({
            description:
              'The unique error code for the failed custom vocabulary item from the custom vocabulary list.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'The unique failed custom vocabulary item from the custom vocabulary list.',
  })

export type FailedCustomVocabularyItem = z.infer<typeof FailedCustomVocabularyItemSchema>

export const FailedCustomVocabularyItemsSchema = z.array(FailedCustomVocabularyItemSchema)

export type FailedCustomVocabularyItems = z.infer<typeof FailedCustomVocabularyItemsSchema>

export const PhraseSchema = z.string().min(1).max(100)

export type Phrase = z.infer<typeof PhraseSchema>

export const WeightSchema = z.int().min(1).max(3)

export type Weight = z.infer<typeof WeightSchema>

export const CustomVocabularyItemSchema = z
  .object({
    itemId: z.intersection(
      ItemIdSchema,
      z
        .any()
        .meta({
          description:
            'The unique item identifer for the custom vocabulary item from the custom vocabulary list.',
        }),
    ),
    phrase: z.intersection(
      PhraseSchema,
      z
        .any()
        .meta({
          description:
            'The unique phrase for the custom vocabulary item from the custom vocabulary list.',
        }),
    ),
    weight: z
      .intersection(
        WeightSchema,
        z
          .any()
          .meta({
            description:
              'The weight assigned for the custom vocabulary item from the custom vocabulary list.',
          }),
      )
      .exactOptional(),
    displayAs: z
      .intersection(
        PhraseSchema,
        z
          .any()
          .meta({
            description:
              'The DisplayAs value for the custom vocabulary item from the custom vocabulary list.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The unique custom vocabulary item from the custom vocabulary list.' })

export type CustomVocabularyItem = z.infer<typeof CustomVocabularyItemSchema>

export const CustomVocabularyItemsSchema = z.array(CustomVocabularyItemSchema)

export type CustomVocabularyItems = z.infer<typeof CustomVocabularyItemsSchema>

export const BatchCreateCustomVocabularyItemResponseSchema = z.object({
  botId: z
    .intersection(
      IdSchema,
      z
        .any()
        .meta({ description: 'The identifier of the bot associated with this custom vocabulary.' }),
    )
    .exactOptional(),
  botVersion: z
    .intersection(
      BotVersionSchema,
      z
        .any()
        .meta({
          description:
            'The identifier of the version of the bot associated with this custom vocabulary.',
        }),
    )
    .exactOptional(),
  localeId: z
    .intersection(
      LocaleIdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier of the language and locale where this custom vocabulary is used. The string must match one of the supported locales. For more information, see <a href="https://docs.aws.amazon.com/lexv2/latest/dg/how-languages.html"> Supported Languages </a>.',
        }),
    )
    .exactOptional(),
  errors: z
    .intersection(
      FailedCustomVocabularyItemsSchema,
      z
        .any()
        .meta({
          description:
            'A list of custom vocabulary items that failed to create during the operation. The reason for the error is contained within each error object.',
        }),
    )
    .exactOptional(),
  resources: z
    .intersection(
      CustomVocabularyItemsSchema,
      z
        .any()
        .meta({
          description:
            'A list of custom vocabulary items that were successfully created during the operation.',
        }),
    )
    .exactOptional(),
})

export type BatchCreateCustomVocabularyItemResponse = z.infer<
  typeof BatchCreateCustomVocabularyItemResponseSchema
>

export const NewCustomVocabularyItemSchema = z
  .object({
    phrase: z.intersection(
      PhraseSchema,
      z
        .any()
        .meta({
          description:
            'The unique phrase for the new custom vocabulary item from the custom vocabulary list.',
        }),
    ),
    weight: z
      .intersection(
        WeightSchema,
        z
          .any()
          .meta({
            description:
              'The weight assigned to the new custom vocabulary item from the custom vocabulary list.',
          }),
      )
      .exactOptional(),
    displayAs: z
      .intersection(
        PhraseSchema,
        z
          .any()
          .meta({
            description:
              'The display as value assigned to the new custom vocabulary item from the custom vocabulary list.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The new custom vocabulary item from the custom vocabulary list.' })

export type NewCustomVocabularyItem = z.infer<typeof NewCustomVocabularyItemSchema>

export const ThrottlingExceptionSchema = z.any()

export type ThrottlingException = z.infer<typeof ThrottlingExceptionSchema>

export const ServiceQuotaExceededExceptionSchema = z.any()

export type ServiceQuotaExceededException = z.infer<typeof ServiceQuotaExceededExceptionSchema>

export const ValidationExceptionSchema = z.any()

export type ValidationException = z.infer<typeof ValidationExceptionSchema>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const InternalServerExceptionSchema = z.any()

export type InternalServerException = z.infer<typeof InternalServerExceptionSchema>

export const BatchDeleteCustomVocabularyItemResponseSchema = z.object({
  botId: z
    .intersection(
      IdSchema,
      z
        .any()
        .meta({ description: 'The identifier of the bot associated with this custom vocabulary.' }),
    )
    .exactOptional(),
  botVersion: z
    .intersection(
      BotVersionSchema,
      z
        .any()
        .meta({
          description:
            'The identifier of the version of the bot associated with this custom vocabulary.',
        }),
    )
    .exactOptional(),
  localeId: z
    .intersection(
      LocaleIdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier of the language and locale where this custom vocabulary is used. The string must match one of the supported locales. For more information, see Supported languages (https://docs.aws.amazon.com/lexv2/latest/dg/how-languages.html).',
        }),
    )
    .exactOptional(),
  errors: z
    .intersection(
      FailedCustomVocabularyItemsSchema,
      z
        .any()
        .meta({
          description:
            'A list of custom vocabulary items that failed to delete during the operation. The reason for the error is contained within each error object.',
        }),
    )
    .exactOptional(),
  resources: z
    .intersection(
      CustomVocabularyItemsSchema,
      z
        .any()
        .meta({
          description:
            'A list of custom vocabulary items that were successfully deleted during the operation.',
        }),
    )
    .exactOptional(),
})

export type BatchDeleteCustomVocabularyItemResponse = z.infer<
  typeof BatchDeleteCustomVocabularyItemResponseSchema
>

export const CustomVocabularyEntryIdSchema = z
  .object({
    itemId: z.intersection(
      ItemIdSchema,
      z.any().meta({ description: 'The unique item identifier for the custom vocabulary items.' }),
    ),
  })
  .meta({ description: 'The unique entry identifier for the custom vocabulary items.' })

export type CustomVocabularyEntryId = z.infer<typeof CustomVocabularyEntryIdSchema>

export const BatchUpdateCustomVocabularyItemResponseSchema = z.object({
  botId: z
    .intersection(
      IdSchema,
      z
        .any()
        .meta({ description: 'The identifier of the bot associated with this custom vocabulary.' }),
    )
    .exactOptional(),
  botVersion: z
    .intersection(
      BotVersionSchema,
      z
        .any()
        .meta({
          description:
            'The identifier of the version of the bot associated with this custom vocabulary.',
        }),
    )
    .exactOptional(),
  localeId: z
    .intersection(
      LocaleIdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier of the language and locale where this custom vocabulary is used. The string must match one of the supported locales. For more information, see <a href="https://docs.aws.amazon.com/lexv2/latest/dg/how-languages.html"> Supported Languages </a>.',
        }),
    )
    .exactOptional(),
  errors: z
    .intersection(
      FailedCustomVocabularyItemsSchema,
      z
        .any()
        .meta({
          description:
            'A list of custom vocabulary items that failed to update during the operation. The reason for the error is contained within each error object.',
        }),
    )
    .exactOptional(),
  resources: z
    .intersection(
      CustomVocabularyItemsSchema,
      z
        .any()
        .meta({
          description:
            'A list of custom vocabulary items that were successfully updated during the operation.',
        }),
    )
    .exactOptional(),
})

export type BatchUpdateCustomVocabularyItemResponse = z.infer<
  typeof BatchUpdateCustomVocabularyItemResponseSchema
>

export const DraftBotVersionSchema = z
  .string()
  .regex(/^DRAFT$/)
  .length(5)

export type DraftBotVersion = z.infer<typeof DraftBotVersionSchema>

export const BotLocaleStatusSchema = z.enum([
  'Creating',
  'Building',
  'Built',
  'ReadyExpressTesting',
  'Failed',
  'Deleting',
  'NotBuilt',
  'Importing',
  'Processing',
])

export type BotLocaleStatus = z.infer<typeof BotLocaleStatusSchema>

export const TimestampSchema = z.iso.datetime({ offset: true })

export type Timestamp = z.infer<typeof TimestampSchema>

export const BuildBotLocaleResponseSchema = z.object({
  botId: z
    .intersection(IdSchema, z.any().meta({ description: 'The identifier of the specified bot.' }))
    .exactOptional(),
  botVersion: z
    .intersection(
      DraftBotVersionSchema,
      z
        .any()
        .meta({
          description:
            'The version of the bot that was built. This is only the draft version of the bot.',
        }),
    )
    .exactOptional(),
  localeId: z
    .intersection(
      LocaleIdSchema,
      z
        .any()
        .meta({ description: 'The language and locale specified of where the bot can be used.' }),
    )
    .exactOptional(),
  botLocaleStatus: z
    .intersection(
      BotLocaleStatusSchema,
      z
        .any()
        .meta({
          description:
            "The bot's build status. When the status is <code>ReadyExpressTesting</code> you can test the bot using the utterances defined for the intents and slot types. When the status is <code>Built</code>, the bot is ready for use and can be tested using any utterance.",
        }),
    )
    .exactOptional(),
  lastBuildSubmittedDateTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'A timestamp indicating the date and time that the bot was last built for this locale.',
        }),
    )
    .exactOptional(),
})

export type BuildBotLocaleResponse = z.infer<typeof BuildBotLocaleResponseSchema>

export const PreconditionFailedExceptionSchema = z.any()

export type PreconditionFailedException = z.infer<typeof PreconditionFailedExceptionSchema>

export const ConflictExceptionSchema = z.any()

export type ConflictException = z.infer<typeof ConflictExceptionSchema>

export const NameSchema = z
  .string()
  .regex(/^([0-9a-zA-Z][_-]?)+$/)
  .min(1)
  .max(100)

export type Name = z.infer<typeof NameSchema>

export const DescriptionSchema = z.string().min(0).max(200)

export type Description = z.infer<typeof DescriptionSchema>

export const RoleArnSchema = z
  .string()
  .regex(/^arn:aws:iam::[0-9]{12}:role\/.*$/)
  .min(32)
  .max(2048)

export type RoleArn = z.infer<typeof RoleArnSchema>

export const ChildDirectedSchema = z.boolean()

export type ChildDirected = z.infer<typeof ChildDirectedSchema>

export const DataPrivacySchema = z
  .object({
    childDirected: z.intersection(
      ChildDirectedSchema,
      z
        .any()
        .meta({
          description:
            'For each Amazon Lex bot created with the Amazon Lex Model Building Service, you must specify whether your use of Amazon Lex is related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to the Children\'s Online Privacy Protection Act (COPPA) by specifying <code>true</code> or <code>false</code> in the <code>childDirected</code> field. By specifying <code>true</code> in the <code>childDirected</code> field, you confirm that your use of Amazon Lex <b>is</b> related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA. By specifying <code>false</code> in the <code>childDirected</code> field, you confirm that your use of Amazon Lex <b>is not</b> related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA. You may not specify a default value for the <code>childDirected</code> field that does not accurately reflect whether your use of Amazon Lex is related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA. If your use of Amazon Lex relates to a website, program, or other application that is directed in whole or in part, to children under age 13, you must obtain any required verifiable parental consent under COPPA. For information regarding the use of Amazon Lex in connection with websites, programs, or other applications that are directed or targeted, in whole or in part, to children under age 13, see the <a href="https://aws.amazon.com/lex/faqs#data-security">Amazon Lex FAQ</a>.',
        }),
    ),
  })
  .meta({
    description:
      'By default, data stored by Amazon Lex is encrypted. The <code>DataPrivacy</code> structure provides settings that determine how Amazon Lex handles special cases of securing the data for your bot. ',
  })

export type DataPrivacy = z.infer<typeof DataPrivacySchema>

export const SessionTTLSchema = z.int().min(60).max(86400)

export type SessionTTL = z.infer<typeof SessionTTLSchema>

export const BotStatusSchema = z.enum([
  'Creating',
  'Available',
  'Inactive',
  'Deleting',
  'Failed',
  'Versioning',
  'Importing',
  'Updating',
])

export type BotStatus = z.infer<typeof BotStatusSchema>

export const TagValueSchema = z.string().min(0).max(256)

export type TagValue = z.infer<typeof TagValueSchema>

export const TagMapSchema = z.record(z.string(), TagValueSchema)

export type TagMap = z.infer<typeof TagMapSchema>

export const BotTypeSchema = z.enum(['Bot', 'BotNetwork'])

export type BotType = z.infer<typeof BotTypeSchema>

export const BotAliasIdSchema = z
  .string()
  .regex(/^(\bTSTALIASID\b|[0-9a-zA-Z]+)$/)
  .length(10)

export type BotAliasId = z.infer<typeof BotAliasIdSchema>

export const BotAliasNameSchema = z
  .string()
  .regex(/^(\bAmazonLexTestAlias\b|[0-9a-zA-Z][_-]?)+$/)
  .min(1)
  .max(100)

export type BotAliasName = z.infer<typeof BotAliasNameSchema>

export const BotMemberSchema = z
  .object({
    botMemberId: z.intersection(
      IdSchema,
      z
        .any()
        .meta({ description: 'The unique ID of a bot that is a member of this network of bots.' }),
    ),
    botMemberName: z.intersection(
      NameSchema,
      z
        .any()
        .meta({
          description: 'The unique name of a bot that is a member of this network of bots.',
        }),
    ),
    botMemberAliasId: z.intersection(
      BotAliasIdSchema,
      z
        .any()
        .meta({ description: 'The alias ID of a bot that is a member of this network of bots.' }),
    ),
    botMemberAliasName: z.intersection(
      BotAliasNameSchema,
      z
        .any()
        .meta({ description: 'The alias name of a bot that is a member of this network of bots.' }),
    ),
    botMemberVersion: z.intersection(
      BotVersionSchema,
      z
        .any()
        .meta({ description: 'The version of a bot that is a member of this network of bots.' }),
    ),
  })
  .meta({ description: 'A bot that is a member of a network of bots.' })

export type BotMember = z.infer<typeof BotMemberSchema>

export const BotMembersSchema = z.array(BotMemberSchema).min(0).max(10)

export type BotMembers = z.infer<typeof BotMembersSchema>

export const CreateBotResponseSchema = z.object({
  botId: z
    .intersection(
      IdSchema,
      z
        .any()
        .meta({
          description:
            'A unique identifier for a particular bot. You use this to identify the bot when you call other Amazon Lex API operations.',
        }),
    )
    .exactOptional(),
  botName: z
    .intersection(NameSchema, z.any().meta({ description: 'The name specified for the bot.' }))
    .exactOptional(),
  description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'The description specified for the bot.' }),
    )
    .exactOptional(),
  roleArn: z
    .intersection(
      RoleArnSchema,
      z.any().meta({ description: 'The IAM role specified for the bot.' }),
    )
    .exactOptional(),
  dataPrivacy: z
    .intersection(
      DataPrivacySchema,
      z.any().meta({ description: 'The data privacy settings specified for the bot.' }),
    )
    .exactOptional(),
  idleSessionTTLInSeconds: z
    .intersection(
      SessionTTLSchema,
      z.any().meta({ description: 'The session idle time specified for the bot.' }),
    )
    .exactOptional(),
  botStatus: z
    .intersection(
      BotStatusSchema,
      z
        .any()
        .meta({
          description:
            'Shows the current status of the bot. The bot is first in the <code>Creating</code> status. Once the bot is read for use, it changes to the <code>Available</code> status. After the bot is created, you can use the <code>DRAFT</code> version of the bot.',
        }),
    )
    .exactOptional(),
  creationDateTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'A timestamp indicating the date and time that the bot was created.',
        }),
    )
    .exactOptional(),
  botTags: z
    .intersection(
      TagMapSchema,
      z.any().meta({ description: 'A list of tags associated with the bot.' }),
    )
    .exactOptional(),
  testBotAliasTags: z
    .intersection(
      TagMapSchema,
      z.any().meta({ description: 'A list of tags associated with the test alias for the bot.' }),
    )
    .exactOptional(),
  botType: z
    .intersection(
      BotTypeSchema,
      z.any().meta({ description: 'The type of a bot that was created.' }),
    )
    .exactOptional(),
  botMembers: z
    .intersection(
      BotMembersSchema,
      z.any().meta({ description: 'The list of bots in a network that was created.' }),
    )
    .exactOptional(),
})

export type CreateBotResponse = z.infer<typeof CreateBotResponseSchema>

export const NumericalBotVersionSchema = z
  .string()
  .regex(/^[0-9]+$/)
  .min(1)
  .max(5)

export type NumericalBotVersion = z.infer<typeof NumericalBotVersionSchema>

export const BooleanSchema = z.boolean()

export type Boolean = z.infer<typeof BooleanSchema>

export const LambdaARNSchema = z
  .string()
  .regex(
    /arn:aws:lambda:[a-z]+-[a-z]+-[0-9]:[0-9]{12}:function:[a-zA-Z0-9-_]+(\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})?(:[a-zA-Z0-9-_]+)?/,
  )
  .min(20)
  .max(2048)

export type LambdaARN = z.infer<typeof LambdaARNSchema>

export const CodeHookInterfaceVersionSchema = z.string().min(1).max(5)

export type CodeHookInterfaceVersion = z.infer<typeof CodeHookInterfaceVersionSchema>

export const LambdaCodeHookSchema = z
  .object({
    lambdaARN: z.intersection(
      LambdaARNSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the Lambda function.' }),
    ),
    codeHookInterfaceVersion: z.intersection(
      CodeHookInterfaceVersionSchema,
      z
        .any()
        .meta({
          description:
            'The version of the request-response that you want Amazon Lex to use to invoke your Lambda function.',
        }),
    ),
  })
  .meta({
    description:
      "Specifies a Lambda function that verifies requests to a bot or fulfills the user's request to a bot.",
  })

export type LambdaCodeHook = z.infer<typeof LambdaCodeHookSchema>

export const CodeHookSpecificationSchema = z
  .object({ lambdaCodeHook: LambdaCodeHookSchema })
  .meta({
    description:
      'Contains information about code hooks that Amazon Lex calls during a conversation.',
  })

export type CodeHookSpecification = z.infer<typeof CodeHookSpecificationSchema>

export const BotAliasLocaleSettingsSchema = z
  .object({
    enabled: z.intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            "Determines whether the locale is enabled for the bot. If the value is <code>false</code>, the locale isn't available for use.",
        }),
    ),
    codeHookSpecification: z
      .intersection(
        CodeHookSpecificationSchema,
        z
          .any()
          .meta({
            description: 'Specifies the Lambda function that should be used in the locale.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "Specifies settings that are unique to a locale. For example, you can use different Lambda function depending on the bot's locale.",
  })

export type BotAliasLocaleSettings = z.infer<typeof BotAliasLocaleSettingsSchema>

export const BotAliasLocaleSettingsMapSchema = z.record(z.string(), BotAliasLocaleSettingsSchema)

export type BotAliasLocaleSettingsMap = z.infer<typeof BotAliasLocaleSettingsMapSchema>

export const CloudWatchLogGroupArnSchema = z
  .string()
  .regex(/^arn:[\w\-]+:logs:[\w\-]+:[\d]{12}:log-group:[\.\-_\/#A-Za-z0-9]{1,512}(?::\*)?$/)
  .min(1)
  .max(2048)

export type CloudWatchLogGroupArn = z.infer<typeof CloudWatchLogGroupArnSchema>

export const LogPrefixSchema = z.string().max(1024)

export type LogPrefix = z.infer<typeof LogPrefixSchema>

export const CloudWatchLogGroupLogDestinationSchema = z
  .object({
    cloudWatchLogGroupArn: z.intersection(
      CloudWatchLogGroupArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the log group where text and metadata logs are delivered.',
        }),
    ),
    logPrefix: z.intersection(
      LogPrefixSchema,
      z
        .any()
        .meta({
          description: 'The prefix of the log stream name within the log group that you specified ',
        }),
    ),
  })
  .meta({
    description:
      'The Amazon CloudWatch Logs log group where the text and metadata logs are delivered. The log group must exist before you enable logging.',
  })

export type CloudWatchLogGroupLogDestination = z.infer<
  typeof CloudWatchLogGroupLogDestinationSchema
>

export const TextLogDestinationSchema = z
  .object({
    cloudWatch: z.intersection(
      CloudWatchLogGroupLogDestinationSchema,
      z
        .any()
        .meta({
          description:
            'Defines the Amazon CloudWatch Logs log group where text and metadata logs are delivered.',
        }),
    ),
  })
  .meta({
    description:
      'Defines the Amazon CloudWatch Logs destination log group for conversation text logs.',
  })

export type TextLogDestination = z.infer<typeof TextLogDestinationSchema>

export const TextLogSettingSchema = z
  .object({
    enabled: z.intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description: 'Determines whether conversation logs should be stored for an alias.',
        }),
    ),
    destination: TextLogDestinationSchema,
  })
  .meta({ description: 'Defines settings to enable text conversation logs.' })

export type TextLogSetting = z.infer<typeof TextLogSettingSchema>

export const TextLogSettingsListSchema = z.array(TextLogSettingSchema).length(1)

export type TextLogSettingsList = z.infer<typeof TextLogSettingsListSchema>

export const KmsKeyArnSchema = z
  .string()
  .regex(/^arn:[\w\-]+:kms:[\w\-]+:[\d]{12}:(?:key\/[\w\-]+|alias\/[a-zA-Z0-9:\/_\-]{1,256})$/)
  .min(20)
  .max(2048)

export type KmsKeyArn = z.infer<typeof KmsKeyArnSchema>

export const S3BucketArnSchema = z
  .string()
  .regex(/^arn:[\w\-]+:s3:::[a-z0-9][\.\-a-z0-9]{1,61}[a-z0-9]$/)
  .min(1)
  .max(2048)

export type S3BucketArn = z.infer<typeof S3BucketArnSchema>

export const S3BucketLogDestinationSchema = z
  .object({
    kmsKeyArn: z
      .intersection(
        KmsKeyArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of an AWS Key Management Service (KMS) key for encrypting audio log files stored in an S3 bucket.',
          }),
      )
      .exactOptional(),
    s3BucketArn: z.intersection(
      S3BucketArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of an Amazon S3 bucket where audio log files are stored.',
        }),
    ),
    logPrefix: z.intersection(
      LogPrefixSchema,
      z.any().meta({ description: 'The S3 prefix to assign to audio log files.' }),
    ),
  })
  .meta({ description: 'Specifies an Amazon S3 bucket for logging audio conversations' })

export type S3BucketLogDestination = z.infer<typeof S3BucketLogDestinationSchema>

export const AudioLogDestinationSchema = z
  .object({
    s3Bucket: z.intersection(
      S3BucketLogDestinationSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon S3 bucket where the audio log files are stored. The IAM role specified in the <code>roleArn</code> parameter of the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_CreateBot.html">CreateBot</a> operation must have permission to write to this bucket.',
        }),
    ),
  })
  .meta({
    description:
      'The location of audio log files collected when conversation logging is enabled for a bot.',
  })

export type AudioLogDestination = z.infer<typeof AudioLogDestinationSchema>

export const AudioLogSettingSchema = z
  .object({
    enabled: z.intersection(
      BooleanSchema,
      z.any().meta({ description: 'Determines whether audio logging in enabled for the bot.' }),
    ),
    destination: AudioLogDestinationSchema,
  })
  .meta({
    description:
      'Settings for logging audio of conversations between Amazon Lex and a user. You specify whether to log audio and the Amazon S3 bucket where the audio file is stored.',
  })

export type AudioLogSetting = z.infer<typeof AudioLogSettingSchema>

export const AudioLogSettingsListSchema = z.array(AudioLogSettingSchema).length(1)

export type AudioLogSettingsList = z.infer<typeof AudioLogSettingsListSchema>

export const ConversationLogSettingsSchema = z
  .object({
    textLogSettings: z
      .intersection(
        TextLogSettingsListSchema,
        z
          .any()
          .meta({
            description: 'The Amazon CloudWatch Logs settings for logging text and metadata.',
          }),
      )
      .exactOptional(),
    audioLogSettings: z
      .intersection(
        AudioLogSettingsListSchema,
        z.any().meta({ description: 'The Amazon S3 settings for logging audio to an S3 bucket.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Configures conversation logging that saves audio, text, and metadata for the conversations with your users.',
  })

export type ConversationLogSettings = z.infer<typeof ConversationLogSettingsSchema>

export const SentimentAnalysisSettingsSchema = z
  .object({
    detectSentiment: z.intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Sets whether Amazon Lex uses Amazon Comprehend to detect the sentiment of user utterances.',
        }),
    ),
  })
  .meta({
    description:
      'Determines whether Amazon Lex will use Amazon Comprehend to detect the sentiment of user utterances.',
  })

export type SentimentAnalysisSettings = z.infer<typeof SentimentAnalysisSettingsSchema>

export const BotAliasStatusSchema = z.enum(['Creating', 'Available', 'Deleting', 'Failed'])

export type BotAliasStatus = z.infer<typeof BotAliasStatusSchema>

export const CreateBotAliasResponseSchema = z.object({
  botAliasId: z
    .intersection(
      BotAliasIdSchema,
      z.any().meta({ description: 'The unique identifier of the bot alias.' }),
    )
    .exactOptional(),
  botAliasName: z
    .intersection(
      NameSchema,
      z.any().meta({ description: 'The name specified for the bot alias.' }),
    )
    .exactOptional(),
  description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'The description specified for the bot alias.' }),
    )
    .exactOptional(),
  botVersion: z
    .intersection(
      NumericalBotVersionSchema,
      z.any().meta({ description: 'The version of the bot associated with this alias.' }),
    )
    .exactOptional(),
  botAliasLocaleSettings: z
    .intersection(
      BotAliasLocaleSettingsMapSchema,
      z.any().meta({ description: 'Configuration information for a specific locale.' }),
    )
    .exactOptional(),
  conversationLogSettings: z
    .intersection(
      ConversationLogSettingsSchema,
      z.any().meta({ description: 'The conversation log settings specified for the alias.' }),
    )
    .exactOptional(),
  sentimentAnalysisSettings: SentimentAnalysisSettingsSchema.exactOptional(),
  botAliasStatus: z
    .intersection(
      BotAliasStatusSchema,
      z
        .any()
        .meta({
          description:
            'The current status of the alias. The alias is first put into the <code>Creating</code> state. When the alias is ready to be used, it is put into the <code>Available</code> state. You can use the <code>DescribeBotAlias</code> operation to get the current state of an alias.',
        }),
    )
    .exactOptional(),
  botId: z
    .intersection(
      IdSchema,
      z.any().meta({ description: 'The unique identifier of the bot that this alias applies to.' }),
    )
    .exactOptional(),
  creationDateTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'A Unix timestamp indicating the date and time that the bot alias was created.',
        }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagMapSchema,
      z.any().meta({ description: 'A list of tags associated with the bot alias.' }),
    )
    .exactOptional(),
})

export type CreateBotAliasResponse = z.infer<typeof CreateBotAliasResponseSchema>

export const LocaleNameSchema = z.string()

export type LocaleName = z.infer<typeof LocaleNameSchema>

export const ConfidenceThresholdSchema = z.number().min(0).max(1)

export type ConfidenceThreshold = z.infer<typeof ConfidenceThresholdSchema>

export const VoiceIdSchema = z.string()

export type VoiceId = z.infer<typeof VoiceIdSchema>

export const VoiceEngineSchema = z.enum(['standard', 'neural'])

export type VoiceEngine = z.infer<typeof VoiceEngineSchema>

export const VoiceSettingsSchema = z
  .object({
    voiceId: z.intersection(
      VoiceIdSchema,
      z.any().meta({ description: 'The identifier of the Amazon Polly voice to use.' }),
    ),
    engine: z
      .intersection(
        VoiceEngineSchema,
        z
          .any()
          .meta({
            description:
              '<p>Indicates the type of Amazon Polly voice that Amazon Lex should use for voice interaction with the user. For more information, see the <a href="https://docs.aws.amazon.com/polly/latest/dg/API_SynthesizeSpeech.html#polly-SynthesizeSpeech-request-Engine"> <code>engine</code> parameter of the <code>SynthesizeSpeech</code> operation</a> in the <i>Amazon Polly developer guide</i>.</p> <p>If you do not specify a value, the default is <code>standard</code>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Defines settings for using an Amazon Polly voice to communicate with a user.',
  })

export type VoiceSettings = z.infer<typeof VoiceSettingsSchema>

export const CreateBotLocaleResponseSchema = z.object({
  botId: z
    .intersection(IdSchema, z.any().meta({ description: 'The specified bot identifier.' }))
    .exactOptional(),
  botVersion: z
    .intersection(
      DraftBotVersionSchema,
      z.any().meta({ description: 'The specified bot version.' }),
    )
    .exactOptional(),
  localeName: z
    .intersection(LocaleNameSchema, z.any().meta({ description: 'The specified locale name.' }))
    .exactOptional(),
  localeId: z
    .intersection(LocaleIdSchema, z.any().meta({ description: 'The specified locale identifier.' }))
    .exactOptional(),
  description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'The specified description of the bot locale.' }),
    )
    .exactOptional(),
  nluIntentConfidenceThreshold: z
    .intersection(
      ConfidenceThresholdSchema,
      z
        .any()
        .meta({
          description:
            'The specified confidence threshold for inserting the <code>AMAZON.FallbackIntent</code> and <code>AMAZON.KendraSearchIntent</code> intents.',
        }),
    )
    .exactOptional(),
  voiceSettings: z
    .intersection(
      VoiceSettingsSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Polly voice ID that Amazon Lex uses for voice interaction with the user.',
        }),
    )
    .exactOptional(),
  botLocaleStatus: z
    .intersection(
      BotLocaleStatusSchema,
      z
        .any()
        .meta({
          description:
            "<p>The status of the bot.</p> <p>When the status is <code>Creating</code> the bot locale is being configured. When the status is <code>Building</code> Amazon Lex is building the bot for testing and use.</p> <p>If the status of the bot is <code>ReadyExpressTesting</code>, you can test the bot using the exact utterances specified in the bots' intents. When the bot is ready for full testing or to run, the status is <code>Built</code>.</p> <p>If there was a problem with building the bot, the status is <code>Failed</code>. If the bot was saved but not built, the status is <code>NotBuilt</code>.</p>",
        }),
    )
    .exactOptional(),
  creationDateTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'A timestamp specifying the date and time that the bot locale was created.',
        }),
    )
    .exactOptional(),
})

export type CreateBotLocaleResponse = z.infer<typeof CreateBotLocaleResponseSchema>

export const BotVersionLocaleDetailsSchema = z
  .object({
    sourceBotVersion: z.intersection(
      BotVersionSchema,
      z.any().meta({ description: 'The version of a bot used for a bot locale.' }),
    ),
  })
  .meta({ description: 'The version of a bot used for a bot locale.' })

export type BotVersionLocaleDetails = z.infer<typeof BotVersionLocaleDetailsSchema>

export const BotVersionLocaleSpecificationSchema = z.record(
  z.string(),
  BotVersionLocaleDetailsSchema,
)

export type BotVersionLocaleSpecification = z.infer<typeof BotVersionLocaleSpecificationSchema>

export const CreateBotVersionResponseSchema = z.object({
  botId: z
    .intersection(
      IdSchema,
      z.any().meta({ description: 'The bot identifier specified in the request.' }),
    )
    .exactOptional(),
  description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'The description of the version specified in the request.' }),
    )
    .exactOptional(),
  botVersion: z
    .intersection(
      NumericalBotVersionSchema,
      z.any().meta({ description: 'The version number assigned to the version.' }),
    )
    .exactOptional(),
  botVersionLocaleSpecification: z
    .intersection(
      BotVersionLocaleSpecificationSchema,
      z.any().meta({ description: 'The source versions used for each locale in the new version.' }),
    )
    .exactOptional(),
  botStatus: z
    .intersection(
      BotStatusSchema,
      z
        .any()
        .meta({
          description:
            "When you send a request to create or update a bot, Amazon Lex sets the status response element to <code>Creating</code>. After Amazon Lex builds the bot, it sets status to <code>Available</code>. If Amazon Lex can't build the bot, it sets status to <code>Failed</code>.",
        }),
    )
    .exactOptional(),
  creationDateTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({ description: 'A timestamp of the date and time that the version was created.' }),
    )
    .exactOptional(),
})

export type CreateBotVersionResponse = z.infer<typeof CreateBotVersionResponseSchema>

export const BotExportSpecificationSchema = z
  .object({
    botId: z.intersection(
      IdSchema,
      z.any().meta({ description: 'The identifier of the bot assigned by Amazon Lex.' }),
    ),
    botVersion: z.intersection(
      BotVersionSchema,
      z
        .any()
        .meta({
          description:
            'The version of the bot that was exported. This will be either <code>DRAFT</code> or the version number.',
        }),
    ),
  })
  .meta({ description: 'Provides the identity of a the bot that was exported.' })

export type BotExportSpecification = z.infer<typeof BotExportSpecificationSchema>

export const BotLocaleExportSpecificationSchema = z
  .object({
    botId: z.intersection(
      IdSchema,
      z.any().meta({ description: 'The identifier of the bot to create the locale for.' }),
    ),
    botVersion: z.intersection(
      BotVersionSchema,
      z.any().meta({ description: 'The version of the bot to export.' }),
    ),
    localeId: z.intersection(
      LocaleIdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier of the language and locale to export. The string must match one of the locales in the bot.',
        }),
    ),
  })
  .meta({ description: 'Provides the bot locale parameters required for exporting a bot locale.' })

export type BotLocaleExportSpecification = z.infer<typeof BotLocaleExportSpecificationSchema>

export const CustomVocabularyExportSpecificationSchema = z
  .object({
    botId: z.intersection(
      IdSchema,
      z
        .any()
        .meta({
          description: 'The identifier of the bot that contains the custom vocabulary to export.',
        }),
    ),
    botVersion: z.intersection(
      BotVersionSchema,
      z
        .any()
        .meta({
          description: 'The version of the bot that contains the custom vocabulary to export.',
        }),
    ),
    localeId: z.intersection(
      LocaleIdSchema,
      z
        .any()
        .meta({
          description: 'The locale of the bot that contains the custom vocabulary to export.',
        }),
    ),
  })
  .meta({ description: 'Provides the parameters required for exporting a custom vocabulary.' })

export type CustomVocabularyExportSpecification = z.infer<
  typeof CustomVocabularyExportSpecificationSchema
>

export const ExportResourceSpecificationSchema = z
  .object({
    botExportSpecification: z
      .intersection(
        BotExportSpecificationSchema,
        z.any().meta({ description: 'Parameters for exporting a bot.' }),
      )
      .exactOptional(),
    botLocaleExportSpecification: z
      .intersection(
        BotLocaleExportSpecificationSchema,
        z.any().meta({ description: 'Parameters for exporting a bot locale.' }),
      )
      .exactOptional(),
    customVocabularyExportSpecification: z
      .intersection(
        CustomVocabularyExportSpecificationSchema,
        z.any().meta({ description: 'The parameters required to export a custom vocabulary.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information about the bot or bot locale that you want to export. You can specify the <code>botExportSpecification</code> or the <code>botLocaleExportSpecification</code>, but not both.',
  })

export type ExportResourceSpecification = z.infer<typeof ExportResourceSpecificationSchema>

export const ImportExportFileFormatSchema = z.enum(['LexJson', 'TSV'])

export type ImportExportFileFormat = z.infer<typeof ImportExportFileFormatSchema>

export const ExportStatusSchema = z.enum(['InProgress', 'Completed', 'Failed', 'Deleting'])

export type ExportStatus = z.infer<typeof ExportStatusSchema>

export const CreateExportResponseSchema = z.object({
  exportId: z
    .intersection(
      IdSchema,
      z.any().meta({ description: 'An identifier for a specific request to create an export.' }),
    )
    .exactOptional(),
  resourceSpecification: z
    .intersection(
      ExportResourceSpecificationSchema,
      z
        .any()
        .meta({
          description:
            'A description of the type of resource that was exported, either a bot or a bot locale.',
        }),
    )
    .exactOptional(),
  fileFormat: z
    .intersection(
      ImportExportFileFormatSchema,
      z
        .any()
        .meta({ description: 'The file format used for the bot or bot locale definition files.' }),
    )
    .exactOptional(),
  exportStatus: z
    .intersection(
      ExportStatusSchema,
      z
        .any()
        .meta({
          description:
            'The status of the export. When the status is <code>Completed</code>, you can use the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_DescribeExport.html">DescribeExport</a> operation to get the pre-signed S3 URL link to your exported bot or bot locale.',
        }),
    )
    .exactOptional(),
  creationDateTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({ description: 'The date and time that the request to export a bot was created.' }),
    )
    .exactOptional(),
})

export type CreateExportResponse = z.infer<typeof CreateExportResponseSchema>

export const IntentSignatureSchema = z.string()

export type IntentSignature = z.infer<typeof IntentSignatureSchema>

export const UtteranceSchema = z.string()

export type Utterance = z.infer<typeof UtteranceSchema>

export const SampleUtteranceSchema = z
  .object({
    utterance: z.intersection(
      UtteranceSchema,
      z
        .any()
        .meta({
          description:
            'The sample utterance that Amazon Lex uses to build its machine-learning model to recognize intents.',
        }),
    ),
  })
  .meta({
    description:
      'A sample utterance that invokes an intent or respond to a slot elicitation prompt.',
  })

export type SampleUtterance = z.infer<typeof SampleUtteranceSchema>

export const SampleUtterancesListSchema = z.array(SampleUtteranceSchema)

export type SampleUtterancesList = z.infer<typeof SampleUtterancesListSchema>

export const DialogCodeHookSettingsSchema = z
  .object({
    enabled: z.intersection(
      BooleanSchema,
      z
        .any()
        .meta({ description: 'Enables the dialog code hook so that it processes user requests.' }),
    ),
  })
  .meta({
    description:
      'Settings that determine the Lambda function that Amazon Lex uses for processing user responses.',
  })

export type DialogCodeHookSettings = z.infer<typeof DialogCodeHookSettingsSchema>

export const PlainTextMessageValueSchema = z.string().min(1).max(1000)

export type PlainTextMessageValue = z.infer<typeof PlainTextMessageValueSchema>

export const PlainTextMessageSchema = z
  .object({
    value: z.intersection(
      PlainTextMessageValueSchema,
      z.any().meta({ description: 'The message to send to the user.' }),
    ),
  })
  .meta({ description: 'Defines an ASCII text message to send to the user.' })

export type PlainTextMessage = z.infer<typeof PlainTextMessageSchema>

export const CustomPayloadValueSchema = z.string().min(1).max(1000)

export type CustomPayloadValue = z.infer<typeof CustomPayloadValueSchema>

export const CustomPayloadSchema = z
  .object({
    value: z.intersection(
      CustomPayloadValueSchema,
      z.any().meta({ description: 'The string that is sent to your application.' }),
    ),
  })
  .meta({
    description:
      'A custom response string that Amazon Lex sends to your application. You define the content and structure the string.',
  })

export type CustomPayload = z.infer<typeof CustomPayloadSchema>

export const SSMLMessageValueSchema = z.string().min(1).max(1000)

export type SSMLMessageValue = z.infer<typeof SSMLMessageValueSchema>

export const SSMLMessageSchema = z
  .object({
    value: z.intersection(
      SSMLMessageValueSchema,
      z.any().meta({ description: 'The SSML text that defines the prompt.' }),
    ),
  })
  .meta({ description: 'Defines a Speech Synthesis Markup Language (SSML) prompt.' })

export type SSMLMessage = z.infer<typeof SSMLMessageSchema>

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
      z
        .any()
        .meta({
          description:
            'The text that appears on the button. Use this to tell the user what value is returned when they choose this button.',
        }),
    ),
    value: z.intersection(
      ButtonValueSchema,
      z
        .any()
        .meta({
          description:
            'The value returned to Amazon Lex when the user chooses this button. This must be one of the slot values configured for the slot.',
        }),
    ),
  })
  .meta({
    description:
      'Describes a button to use on a response card used to gather slot values from a user.',
  })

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
    plainTextMessage: z
      .intersection(
        PlainTextMessageSchema,
        z.any().meta({ description: 'A message in plain text format.' }),
      )
      .exactOptional(),
    customPayload: z
      .intersection(
        CustomPayloadSchema,
        z
          .any()
          .meta({ description: 'A message in a custom format defined by the client application.' }),
      )
      .exactOptional(),
    ssmlMessage: z
      .intersection(
        SSMLMessageSchema,
        z.any().meta({ description: 'A message in Speech Synthesis Markup Language (SSML).' }),
      )
      .exactOptional(),
    imageResponseCard: z
      .intersection(
        ImageResponseCardSchema,
        z
          .any()
          .meta({
            description:
              'A message that defines a response card that the client application can show to the user.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: "The object that provides message text and it's type." })

export type Message = z.infer<typeof MessageSchema>

export const MessageVariationsListSchema = z.array(MessageSchema).min(0).max(2)

export type MessageVariationsList = z.infer<typeof MessageVariationsListSchema>

export const MessageGroupSchema = z
  .object({
    message: z.intersection(
      MessageSchema,
      z.any().meta({ description: 'The primary message that Amazon Lex should send to the user.' }),
    ),
    variations: z
      .intersection(
        MessageVariationsListSchema,
        z
          .any()
          .meta({
            description:
              'Message variations to send to the user. When variations are defined, Amazon Lex chooses the primary message or one of the variations to send to the user.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides one or more messages that Amazon Lex should send to the user.' })

export type MessageGroup = z.infer<typeof MessageGroupSchema>

export const MessageGroupsListSchema = z.array(MessageGroupSchema).min(1).max(5)

export type MessageGroupsList = z.infer<typeof MessageGroupsListSchema>

export const BoxedBooleanSchema = z.boolean()

export type BoxedBoolean = z.infer<typeof BoxedBooleanSchema>

export const ResponseSpecificationSchema = z
  .object({
    messageGroups: z.intersection(
      MessageGroupsListSchema,
      z
        .any()
        .meta({
          description:
            'A collection of responses that Amazon Lex can send to the user. Amazon Lex chooses the actual response to send at runtime.',
        }),
    ),
    allowInterrupt: z
      .intersection(
        BoxedBooleanSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether the user can interrupt a speech response from Amazon Lex.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies a list of message groups that Amazon Lex uses to respond the user input.',
  })

export type ResponseSpecification = z.infer<typeof ResponseSpecificationSchema>

export const DialogActionTypeSchema = z.enum([
  'ElicitIntent',
  'StartIntent',
  'ElicitSlot',
  'EvaluateConditional',
  'InvokeDialogCodeHook',
  'ConfirmIntent',
  'FulfillIntent',
  'CloseIntent',
  'EndConversation',
])

export type DialogActionType = z.infer<typeof DialogActionTypeSchema>

export const DialogActionSchema = z
  .object({
    type: z.intersection(
      DialogActionTypeSchema,
      z.any().meta({ description: 'The action that the bot should execute. ' }),
    ),
    slotToElicit: z
      .intersection(
        NameSchema,
        z
          .any()
          .meta({
            description:
              'If the dialog action is <code>ElicitSlot</code>, defines the slot to elicit from the user.',
          }),
      )
      .exactOptional(),
    suppressNextMessage: z
      .intersection(
        BoxedBooleanSchema,
        z.any().meta({ description: 'When true the next message for the intent is not used.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' Defines the action that the bot executes at runtime when the conversation reaches this step.',
  })

export type DialogAction = z.infer<typeof DialogActionSchema>

export const NonEmptyStringSchema = z.string().min(1)

export type NonEmptyString = z.infer<typeof NonEmptyStringSchema>

export const SlotValueSchema = z
  .object({
    interpretedValue: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description:
              'The value that Amazon Lex determines for the slot. The actual value depends on the setting of the value selection strategy for the bot. You can choose to use the value entered by the user, or you can have Amazon Lex choose the first value in the <code>resolvedValues</code> list.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The value to set in a slot.' })

export type SlotValue = z.infer<typeof SlotValueSchema>

type SlotValueOverrideType = {
  value?: z.infer<typeof SlotValueSchema> & { [key: string]: unknown }
  values?: z.infer<typeof SlotValuesSchema> & { [key: string]: unknown }
}

export const SlotValueOverrideSchema: z.ZodType<SlotValueOverrideType> = z
  .object({
    value: z
      .intersection(
        SlotValueSchema,
        z.any().meta({ description: 'The current value of the slot.' }),
      )
      .exactOptional(),
    values: z
      .intersection(
        z.lazy(() => SlotValuesSchema),
        z
          .any()
          .meta({
            description:
              'A list of one or more values that the user provided for the slot. For example, for a slot that elicits pizza toppings, the values might be "pepperoni" and "pineapple."',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'The slot values that Amazon Lex uses when it sets slot values in a dialog step.',
  })

export type SlotValueOverride = z.infer<typeof SlotValueOverrideSchema>

type SlotValuesType = z.infer<typeof SlotValueOverrideSchema>[]

export const SlotValuesSchema: z.ZodType<SlotValuesType> = z.array(
  z.lazy(() => SlotValueOverrideSchema),
)

export type SlotValues = z.infer<typeof SlotValuesSchema>

export const SlotValueOverrideMapSchema = z.record(z.string(), SlotValueOverrideSchema)

export type SlotValueOverrideMap = z.infer<typeof SlotValueOverrideMapSchema>

export const IntentOverrideSchema = z
  .object({
    name: z
      .intersection(
        NameSchema,
        z
          .any()
          .meta({
            description: "The name of the intent. Only required when you're switching intents.",
          }),
      )
      .exactOptional(),
    slots: z
      .intersection(
        SlotValueOverrideMapSchema,
        z
          .any()
          .meta({
            description:
              "A map of all of the slot value overrides for the intent. The name of the slot maps to the value of the slot. Slots that are not included in the map aren't overridden.,",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Override settings to configure the intent state.' })

export type IntentOverride = z.infer<typeof IntentOverrideSchema>

export const StringSchema = z.string()

export type String = z.infer<typeof StringSchema>

export const StringMapSchema = z.record(z.string(), StringSchema)

export type StringMap = z.infer<typeof StringMapSchema>

export const DialogStateSchema = z
  .object({
    dialogAction: DialogActionSchema.exactOptional(),
    intent: IntentOverrideSchema.exactOptional(),
    sessionAttributes: z
      .intersection(
        StringMapSchema,
        z
          .any()
          .meta({
            description:
              'Map of key/value pairs representing session-specific context information. It contains application information passed between Amazon Lex and a client application.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The current state of the conversation with the user.' })

export type DialogState = z.infer<typeof DialogStateSchema>

export const ConditionExpressionSchema = z.string().min(1).max(1024)

export type ConditionExpression = z.infer<typeof ConditionExpressionSchema>

export const ConditionSchema = z
  .object({
    expressionString: z.intersection(
      ConditionExpressionSchema,
      z.any().meta({ description: 'The expression string that is evaluated. ' }),
    ),
  })
  .meta({ description: 'Provides an expression that evaluates to true or false. ' })

export type Condition = z.infer<typeof ConditionSchema>

export const ConditionalBranchSchema = z
  .object({
    name: z.intersection(NameSchema, z.any().meta({ description: 'The name of the branch. ' })),
    condition: z.intersection(
      ConditionSchema,
      z
        .any()
        .meta({
          description:
            "Contains the expression to evaluate. If the condition is true, the branch's actions are taken.",
        }),
    ),
    nextStep: z.intersection(
      DialogStateSchema,
      z.any().meta({ description: 'The next step in the conversation.' }),
    ),
    response: ResponseSpecificationSchema.exactOptional(),
  })
  .meta({ description: 'A set of actions that Amazon Lex should run if the condition is matched.' })

export type ConditionalBranch = z.infer<typeof ConditionalBranchSchema>

export const ConditionalBranchesSchema = z.array(ConditionalBranchSchema).min(1).max(4)

export type ConditionalBranches = z.infer<typeof ConditionalBranchesSchema>

export const DefaultConditionalBranchSchema = z
  .object({
    nextStep: z
      .intersection(
        DialogStateSchema,
        z.any().meta({ description: 'The next step in the conversation.' }),
      )
      .exactOptional(),
    response: ResponseSpecificationSchema.exactOptional(),
  })
  .meta({
    description:
      'A set of actions that Amazon Lex should run if none of the other conditions are met.',
  })

export type DefaultConditionalBranch = z.infer<typeof DefaultConditionalBranchSchema>

export const ConditionalSpecificationSchema = z
  .object({
    active: z.intersection(
      BoxedBooleanSchema,
      z
        .any()
        .meta({
          description:
            'Determines whether a conditional branch is active. When <code>active</code> is false, the conditions are not evaluated.',
        }),
    ),
    conditionalBranches: z.intersection(
      ConditionalBranchesSchema,
      z
        .any()
        .meta({
          description:
            'A list of conditional branches. A conditional branch is made up of a condition, a response and a next step. The response and next step are executed when the condition is true.',
        }),
    ),
    defaultBranch: z.intersection(
      DefaultConditionalBranchSchema,
      z
        .any()
        .meta({
          description:
            'The conditional branch that should be followed when the conditions for other branches are not satisfied. A conditional branch is made up of a condition, a response and a next step.',
        }),
    ),
  })
  .meta({
    description:
      'Provides a list of conditional branches. Branches are evaluated in the order that they are entered in the list. The first branch with a condition that evaluates to true is executed. The last branch in the list is the default branch. The default branch should not have any condition expression. The default branch is executed if no other branch has a matching condition.',
  })

export type ConditionalSpecification = z.infer<typeof ConditionalSpecificationSchema>

export const PostFulfillmentStatusSpecificationSchema = z
  .object({
    successResponse: ResponseSpecificationSchema.exactOptional(),
    failureResponse: ResponseSpecificationSchema.exactOptional(),
    timeoutResponse: ResponseSpecificationSchema.exactOptional(),
    successNextStep: z
      .intersection(
        DialogStateSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the next step in the conversation that Amazon Lex invokes when the fulfillment code hook completes successfully.',
          }),
      )
      .exactOptional(),
    successConditional: z
      .intersection(
        ConditionalSpecificationSchema,
        z
          .any()
          .meta({
            description:
              'A list of conditional branches to evaluate after the fulfillment code hook finishes successfully.',
          }),
      )
      .exactOptional(),
    failureNextStep: z
      .intersection(
        DialogStateSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the next step the bot runs after the fulfillment code hook throws an exception or returns with the <code>State</code> field of the <code>Intent</code> object set to <code>Failed</code>.',
          }),
      )
      .exactOptional(),
    failureConditional: z
      .intersection(
        ConditionalSpecificationSchema,
        z
          .any()
          .meta({
            description:
              'A list of conditional branches to evaluate after the fulfillment code hook throws an exception or returns with the <code>State</code> field of the <code>Intent</code> object set to <code>Failed</code>.',
          }),
      )
      .exactOptional(),
    timeoutNextStep: z
      .intersection(
        DialogStateSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the next step that the bot runs when the fulfillment code hook times out.',
          }),
      )
      .exactOptional(),
    timeoutConditional: z
      .intersection(
        ConditionalSpecificationSchema,
        z
          .any()
          .meta({
            description:
              'A list of conditional branches to evaluate if the fulfillment code hook times out.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides a setting that determines whether the post-fulfillment response is sent to the user. For more information, see <a href="https://docs.aws.amazon.com/lexv2/latest/dg/streaming-progress.html#progress-complete">https://docs.aws.amazon.com/lexv2/latest/dg/streaming-progress.html#progress-complete</a> ',
  })

export type PostFulfillmentStatusSpecification = z.infer<
  typeof PostFulfillmentStatusSpecificationSchema
>

export const FulfillmentStartResponseDelaySchema = z.int().min(1).max(900)

export type FulfillmentStartResponseDelay = z.infer<typeof FulfillmentStartResponseDelaySchema>

export const FulfillmentStartResponseSpecificationSchema = z
  .object({
    delayInSeconds: z.intersection(
      FulfillmentStartResponseDelaySchema,
      z
        .any()
        .meta({
          description:
            "The delay between when the Lambda fulfillment function starts running and the start message is played. If the Lambda function returns before the delay is over, the start message isn't played.",
        }),
    ),
    messageGroups: z.intersection(
      MessageGroupsListSchema,
      z
        .any()
        .meta({
          description:
            'One to 5 message groups that contain start messages. Amazon Lex chooses one of the messages to play to the user.',
        }),
    ),
    allowInterrupt: z
      .intersection(
        BoxedBooleanSchema,
        z
          .any()
          .meta({
            description:
              'Determines whether the user can interrupt the start message while it is playing.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides settings for a message that is sent to the user when a fulfillment Lambda function starts running.',
  })

export type FulfillmentStartResponseSpecification = z.infer<
  typeof FulfillmentStartResponseSpecificationSchema
>

export const FulfillmentUpdateResponseFrequencySchema = z.int().min(1).max(900)

export type FulfillmentUpdateResponseFrequency = z.infer<
  typeof FulfillmentUpdateResponseFrequencySchema
>

export const FulfillmentUpdateResponseSpecificationSchema = z
  .object({
    frequencyInSeconds: z.intersection(
      FulfillmentUpdateResponseFrequencySchema,
      z
        .any()
        .meta({
          description:
            'The frequency that a message is sent to the user. When the period ends, Amazon Lex chooses a message from the message groups and plays it to the user. If the fulfillment Lambda returns before the first period ends, an update message is not played to the user.',
        }),
    ),
    messageGroups: z.intersection(
      MessageGroupsListSchema,
      z
        .any()
        .meta({
          description:
            'One to 5 message groups that contain update messages. Amazon Lex chooses one of the messages to play to the user.',
        }),
    ),
    allowInterrupt: z
      .intersection(
        BoxedBooleanSchema,
        z
          .any()
          .meta({
            description:
              'Determines whether the user can interrupt an update message while it is playing.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides settings for a message that is sent periodically to the user while a fulfillment Lambda function is running.',
  })

export type FulfillmentUpdateResponseSpecification = z.infer<
  typeof FulfillmentUpdateResponseSpecificationSchema
>

export const FulfillmentTimeoutSchema = z.int().min(1).max(900)

export type FulfillmentTimeout = z.infer<typeof FulfillmentTimeoutSchema>

export const FulfillmentUpdatesSpecificationSchema = z
  .object({
    active: z.intersection(
      BoxedBooleanSchema,
      z
        .any()
        .meta({
          description:
            '<p>Determines whether fulfillment updates are sent to the user. When this field is true, updates are sent.</p> <p>If the <code>active</code> field is set to true, the <code>startResponse</code>, <code>updateResponse</code>, and <code>timeoutInSeconds</code> fields are required.</p>',
        }),
    ),
    startResponse: z
      .intersection(
        FulfillmentStartResponseSpecificationSchema,
        z
          .any()
          .meta({
            description:
              'Provides configuration information for the message sent to users when the fulfillment Lambda functions starts running.',
          }),
      )
      .exactOptional(),
    updateResponse: z
      .intersection(
        FulfillmentUpdateResponseSpecificationSchema,
        z
          .any()
          .meta({
            description:
              'Provides configuration information for messages sent periodically to the user while the fulfillment Lambda function is running.',
          }),
      )
      .exactOptional(),
    timeoutInSeconds: z
      .intersection(
        FulfillmentTimeoutSchema,
        z
          .any()
          .meta({
            description:
              'The length of time that the fulfillment Lambda function should run before it times out.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information for updating the user on the progress of fulfilling an intent.',
  })

export type FulfillmentUpdatesSpecification = z.infer<typeof FulfillmentUpdatesSpecificationSchema>

export const FulfillmentCodeHookSettingsSchema = z
  .object({
    enabled: z.intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Indicates whether a Lambda function should be invoked to fulfill a specific intent.',
        }),
    ),
    postFulfillmentStatusSpecification: z
      .intersection(
        PostFulfillmentStatusSpecificationSchema,
        z
          .any()
          .meta({
            description:
              'Provides settings for messages sent to the user for after the Lambda fulfillment function completes. Post-fulfillment messages can be sent for both streaming and non-streaming conversations.',
          }),
      )
      .exactOptional(),
    fulfillmentUpdatesSpecification: z
      .intersection(
        FulfillmentUpdatesSpecificationSchema,
        z
          .any()
          .meta({
            description:
              'Provides settings for update messages sent to the user for long-running Lambda fulfillment functions. Fulfillment updates can be used only with streaming conversations.',
          }),
      )
      .exactOptional(),
    active: z
      .intersection(
        BoxedBooleanSchema,
        z
          .any()
          .meta({
            description:
              "Determines whether the fulfillment code hook is used. When <code>active</code> is false, the code hook doesn't run.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Determines if a Lambda function should be invoked for a specific intent.' })

export type FulfillmentCodeHookSettings = z.infer<typeof FulfillmentCodeHookSettingsSchema>

export const PromptMaxRetriesSchema = z.int().min(0).max(5)

export type PromptMaxRetries = z.infer<typeof PromptMaxRetriesSchema>

export const MessageSelectionStrategySchema = z.enum(['Random', 'Ordered'])

export type MessageSelectionStrategy = z.infer<typeof MessageSelectionStrategySchema>

export const AllowedInputTypesSchema = z
  .object({
    allowAudioInput: z.intersection(
      BoxedBooleanSchema,
      z.any().meta({ description: 'Indicates whether audio input is allowed.' }),
    ),
    allowDTMFInput: z.intersection(
      BoxedBooleanSchema,
      z.any().meta({ description: 'Indicates whether DTMF input is allowed.' }),
    ),
  })
  .meta({ description: 'Specifies the allowed input types.' })

export type AllowedInputTypes = z.infer<typeof AllowedInputTypesSchema>

export const TimeInMilliSecondsSchema = z.int().min(1)

export type TimeInMilliSeconds = z.infer<typeof TimeInMilliSecondsSchema>

export const AudioSpecificationSchema = z
  .object({
    maxLengthMs: z.intersection(
      TimeInMilliSecondsSchema,
      z
        .any()
        .meta({
          description:
            'Time for how long Amazon Lex waits before speech input is truncated and the speech is returned to application.',
        }),
    ),
    endTimeoutMs: z.intersection(
      TimeInMilliSecondsSchema,
      z
        .any()
        .meta({
          description:
            'Time for which a bot waits after the customer stops speaking to assume the utterance is finished.',
        }),
    ),
  })
  .meta({ description: 'Specifies the audio input specifications.' })

export type AudioSpecification = z.infer<typeof AudioSpecificationSchema>

export const MaxUtteranceDigitsSchema = z.int().min(1).max(1024)

export type MaxUtteranceDigits = z.infer<typeof MaxUtteranceDigitsSchema>

export const DTMFCharacterSchema = z.string().regex(/^[A-D0-9#*]{1}$/)

export type DTMFCharacter = z.infer<typeof DTMFCharacterSchema>

export const DTMFSpecificationSchema = z
  .object({
    maxLength: z.intersection(
      MaxUtteranceDigitsSchema,
      z.any().meta({ description: 'The maximum number of DTMF digits allowed in an utterance.' }),
    ),
    endTimeoutMs: z.intersection(
      TimeInMilliSecondsSchema,
      z
        .any()
        .meta({
          description:
            'How long the bot should wait after the last DTMF character input before assuming that the input has concluded.',
        }),
    ),
    deletionCharacter: z.intersection(
      DTMFCharacterSchema,
      z
        .any()
        .meta({
          description:
            'The DTMF character that clears the accumulated DTMF digits and immediately ends the input.',
        }),
    ),
    endCharacter: z.intersection(
      DTMFCharacterSchema,
      z
        .any()
        .meta({
          description:
            'The DTMF character that immediately ends input. If the user does not press this character, the input ends after the end timeout.',
        }),
    ),
  })
  .meta({ description: 'Specifies the DTMF input specifications.' })

export type DTMFSpecification = z.infer<typeof DTMFSpecificationSchema>

export const AudioAndDTMFInputSpecificationSchema = z
  .object({
    startTimeoutMs: z.intersection(
      TimeInMilliSecondsSchema,
      z
        .any()
        .meta({
          description:
            "Time for which a bot waits before assuming that the customer isn't going to speak or press a key. This timeout is shared between Audio and DTMF inputs.",
        }),
    ),
    audioSpecification: z
      .intersection(
        AudioSpecificationSchema,
        z.any().meta({ description: 'Specifies the settings on audio input.' }),
      )
      .exactOptional(),
    dtmfSpecification: z
      .intersection(
        DTMFSpecificationSchema,
        z.any().meta({ description: 'Specifies the settings on DTMF input.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies the audio and DTMF input specification.' })

export type AudioAndDTMFInputSpecification = z.infer<typeof AudioAndDTMFInputSpecificationSchema>

export const TextInputSpecificationSchema = z
  .object({
    startTimeoutMs: z.intersection(
      TimeInMilliSecondsSchema,
      z
        .any()
        .meta({
          description: 'Time for which a bot waits before re-prompting a customer for text input.',
        }),
    ),
  })
  .meta({ description: 'Specifies the text input specifications.' })

export type TextInputSpecification = z.infer<typeof TextInputSpecificationSchema>

export const PromptAttemptSpecificationSchema = z
  .object({
    allowInterrupt: z
      .intersection(
        BoxedBooleanSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether the user can interrupt a speech prompt attempt from the bot.',
          }),
      )
      .exactOptional(),
    allowedInputTypes: z.intersection(
      AllowedInputTypesSchema,
      z.any().meta({ description: 'Indicates the allowed input types of the prompt attempt.' }),
    ),
    audioAndDTMFInputSpecification: z
      .intersection(
        AudioAndDTMFInputSpecificationSchema,
        z.any().meta({ description: 'Specifies the settings on audio and DTMF input.' }),
      )
      .exactOptional(),
    textInputSpecification: z
      .intersection(
        TextInputSpecificationSchema,
        z.any().meta({ description: 'Specifies the settings on text input.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies the settings on a prompt attempt.' })

export type PromptAttemptSpecification = z.infer<typeof PromptAttemptSpecificationSchema>

export const PromptAttemptsSpecificationMapSchema = z.record(
  z.string(),
  PromptAttemptSpecificationSchema,
)

export type PromptAttemptsSpecificationMap = z.infer<typeof PromptAttemptsSpecificationMapSchema>

export const PromptSpecificationSchema = z
  .object({
    messageGroups: z.intersection(
      MessageGroupsListSchema,
      z
        .any()
        .meta({
          description:
            'A collection of messages that Amazon Lex can send to the user. Amazon Lex chooses the actual message to send at runtime.',
        }),
    ),
    maxRetries: z.intersection(
      PromptMaxRetriesSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of times the bot tries to elicit a response from the user using this prompt.',
        }),
    ),
    allowInterrupt: z
      .intersection(
        BoxedBooleanSchema,
        z
          .any()
          .meta({
            description: 'Indicates whether the user can interrupt a speech prompt from the bot.',
          }),
      )
      .exactOptional(),
    messageSelectionStrategy: z
      .intersection(
        MessageSelectionStrategySchema,
        z
          .any()
          .meta({
            description: 'Indicates how a message is selected from a message group among retries.',
          }),
      )
      .exactOptional(),
    promptAttemptsSpecification: z
      .intersection(
        PromptAttemptsSpecificationMapSchema,
        z
          .any()
          .meta({ description: 'Specifies the advanced settings on each attempt of the prompt.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies a list of message groups that Amazon Lex sends to a user to elicit a response.',
  })

export type PromptSpecification = z.infer<typeof PromptSpecificationSchema>

export const PostDialogCodeHookInvocationSpecificationSchema = z
  .object({
    successResponse: ResponseSpecificationSchema.exactOptional(),
    successNextStep: z
      .intersection(
        DialogStateSchema,
        z
          .any()
          .meta({
            description:
              'Specifics the next step the bot runs after the dialog code hook finishes successfully. ',
          }),
      )
      .exactOptional(),
    successConditional: z
      .intersection(
        ConditionalSpecificationSchema,
        z
          .any()
          .meta({
            description:
              'A list of conditional branches to evaluate after the dialog code hook finishes successfully.',
          }),
      )
      .exactOptional(),
    failureResponse: ResponseSpecificationSchema.exactOptional(),
    failureNextStep: z
      .intersection(
        DialogStateSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the next step the bot runs after the dialog code hook throws an exception or returns with the <code>State</code> field of the <code>Intent</code> object set to <code>Failed</code>.',
          }),
      )
      .exactOptional(),
    failureConditional: z
      .intersection(
        ConditionalSpecificationSchema,
        z
          .any()
          .meta({
            description:
              'A list of conditional branches to evaluate after the dialog code hook throws an exception or returns with the <code>State</code> field of the <code>Intent</code> object set to <code>Failed</code>.',
          }),
      )
      .exactOptional(),
    timeoutResponse: ResponseSpecificationSchema.exactOptional(),
    timeoutNextStep: z
      .intersection(
        DialogStateSchema,
        z
          .any()
          .meta({
            description: 'Specifies the next step that the bot runs when the code hook times out.',
          }),
      )
      .exactOptional(),
    timeoutConditional: z
      .intersection(
        ConditionalSpecificationSchema,
        z
          .any()
          .meta({
            description: 'A list of conditional branches to evaluate if the code hook times out.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies next steps to run after the dialog code hook finishes.' })

export type PostDialogCodeHookInvocationSpecification = z.infer<
  typeof PostDialogCodeHookInvocationSpecificationSchema
>

export const DialogCodeHookInvocationSettingSchema = z
  .object({
    enableCodeHookInvocation: z.intersection(
      BoxedBooleanSchema,
      z
        .any()
        .meta({
          description: 'Indicates whether a Lambda function should be invoked for the dialog.',
        }),
    ),
    active: z.intersection(
      BoxedBooleanSchema,
      z
        .any()
        .meta({
          description:
            'Determines whether a dialog code hook is used when the intent is activated.',
        }),
    ),
    invocationLabel: z
      .intersection(
        NameSchema,
        z
          .any()
          .meta({
            description:
              'A label that indicates the dialog step from which the dialog code hook is happening.',
          }),
      )
      .exactOptional(),
    postCodeHookSpecification: z.intersection(
      PostDialogCodeHookInvocationSpecificationSchema,
      z
        .any()
        .meta({
          description:
            'Contains the responses and actions that Amazon Lex takes after the Lambda function is complete.',
        }),
    ),
  })
  .meta({
    description:
      ' Settings that specify the dialog code hook that is called by Amazon Lex at a step of the conversation. ',
  })

export type DialogCodeHookInvocationSetting = z.infer<typeof DialogCodeHookInvocationSettingSchema>

export const ElicitationCodeHookInvocationSettingSchema = z
  .object({
    enableCodeHookInvocation: z.intersection(
      BoxedBooleanSchema,
      z
        .any()
        .meta({
          description: 'Indicates whether a Lambda function should be invoked for the dialog.',
        }),
    ),
    invocationLabel: z
      .intersection(
        NameSchema,
        z
          .any()
          .meta({
            description:
              'A label that indicates the dialog step from which the dialog code hook is happening.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Settings that specify the dialog code hook that is called by Amazon Lex between eliciting slot values.',
  })

export type ElicitationCodeHookInvocationSetting = z.infer<
  typeof ElicitationCodeHookInvocationSettingSchema
>

export const IntentConfirmationSettingSchema = z
  .object({
    promptSpecification: z.intersection(
      PromptSpecificationSchema,
      z
        .any()
        .meta({
          description:
            '<p>Prompts the user to confirm the intent. This question should have a yes or no answer.</p> <p>Amazon Lex uses this prompt to ensure that the user acknowledges that the intent is ready for fulfillment. For example, with the <code>OrderPizza</code> intent, you might want to confirm that the order is correct before placing it. For other intents, such as intents that simply respond to user questions, you might not need to ask the user for confirmation before providing the information. </p>',
        }),
    ),
    declinationResponse: z
      .intersection(
        ResponseSpecificationSchema,
        z
          .any()
          .meta({
            description:
              'When the user answers "no" to the question defined in <code>promptSpecification</code>, Amazon Lex responds with this response to acknowledge that the intent was canceled. ',
          }),
      )
      .exactOptional(),
    active: z
      .intersection(
        BoxedBooleanSchema,
        z
          .any()
          .meta({
            description:
              "Specifies whether the intent's confirmation is sent to the user. When this field is false, confirmation and declination responses aren't sent. If the <code>active</code> field isn't specified, the default is true.",
          }),
      )
      .exactOptional(),
    confirmationResponse: ResponseSpecificationSchema.exactOptional(),
    confirmationNextStep: z
      .intersection(
        DialogStateSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the next step that the bot executes when the customer confirms the intent.',
          }),
      )
      .exactOptional(),
    confirmationConditional: z
      .intersection(
        ConditionalSpecificationSchema,
        z
          .any()
          .meta({
            description: 'A list of conditional branches to evaluate after the intent is closed.',
          }),
      )
      .exactOptional(),
    declinationNextStep: z
      .intersection(
        DialogStateSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the next step that the bot executes when the customer declines the intent.',
          }),
      )
      .exactOptional(),
    declinationConditional: z
      .intersection(
        ConditionalSpecificationSchema,
        z
          .any()
          .meta({
            description: 'A list of conditional branches to evaluate after the intent is declined.',
          }),
      )
      .exactOptional(),
    failureResponse: ResponseSpecificationSchema.exactOptional(),
    failureNextStep: z
      .intersection(
        DialogStateSchema,
        z
          .any()
          .meta({
            description:
              'The next step to take in the conversation if the confirmation step fails.',
          }),
      )
      .exactOptional(),
    failureConditional: ConditionalSpecificationSchema.exactOptional(),
    codeHook: z
      .intersection(
        DialogCodeHookInvocationSettingSchema,
        z
          .any()
          .meta({
            description:
              "The <code>DialogCodeHookInvocationSetting</code> object associated with intent's confirmation step. The dialog code hook is triggered based on these invocation settings when the confirmation next step or declination next step or failure next step is <code>InvokeDialogCodeHook</code>. ",
          }),
      )
      .exactOptional(),
    elicitationCodeHook: z
      .intersection(
        ElicitationCodeHookInvocationSettingSchema,
        z
          .any()
          .meta({
            description:
              'The <code>DialogCodeHookInvocationSetting</code> used when the code hook is invoked during confirmation prompt retries.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides a prompt for making sure that the user is ready for the intent to be fulfilled.',
  })

export type IntentConfirmationSetting = z.infer<typeof IntentConfirmationSettingSchema>

export const IntentClosingSettingSchema = z
  .object({
    closingResponse: z
      .intersection(
        ResponseSpecificationSchema,
        z
          .any()
          .meta({
            description:
              'The response that Amazon Lex sends to the user when the intent is complete.',
          }),
      )
      .exactOptional(),
    active: z
      .intersection(
        BoxedBooleanSchema,
        z
          .any()
          .meta({
            description:
              "Specifies whether an intent's closing response is used. When this field is false, the closing response isn't sent to the user. If the <code>active</code> field isn't specified, the default is true.",
          }),
      )
      .exactOptional(),
    nextStep: z
      .intersection(
        DialogStateSchema,
        z
          .any()
          .meta({
            description:
              "Specifies the next step that the bot executes after playing the intent's closing response.",
          }),
      )
      .exactOptional(),
    conditional: z
      .intersection(
        ConditionalSpecificationSchema,
        z
          .any()
          .meta({
            description:
              "A list of conditional branches associated with the intent's closing response. These branches are executed when the <code>nextStep</code> attribute is set to <code>EvalutateConditional</code>.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides a statement the Amazon Lex conveys to the user when the intent is successfully fulfilled.',
  })

export type IntentClosingSetting = z.infer<typeof IntentClosingSettingSchema>

export const InputContextSchema = z
  .object({
    name: z.intersection(NameSchema, z.any().meta({ description: 'The name of the context.' })),
  })
  .meta({
    description:
      'The name of a context that must be active for an intent to be selected by Amazon Lex.',
  })

export type InputContext = z.infer<typeof InputContextSchema>

export const InputContextsListSchema = z.array(InputContextSchema).min(0).max(5)

export type InputContextsList = z.infer<typeof InputContextsListSchema>

export const ContextTimeToLiveInSecondsSchema = z.int().min(5).max(86400)

export type ContextTimeToLiveInSeconds = z.infer<typeof ContextTimeToLiveInSecondsSchema>

export const ContextTurnsToLiveSchema = z.int().min(1).max(20)

export type ContextTurnsToLive = z.infer<typeof ContextTurnsToLiveSchema>

export const OutputContextSchema = z
  .object({
    name: z.intersection(
      NameSchema,
      z.any().meta({ description: 'The name of the output context.' }),
    ),
    timeToLiveInSeconds: z.intersection(
      ContextTimeToLiveInSecondsSchema,
      z
        .any()
        .meta({
          description:
            'The amount of time, in seconds, that the output context should remain active. The time is figured from the first time the context is sent to the user.',
        }),
    ),
    turnsToLive: z.intersection(
      ContextTurnsToLiveSchema,
      z
        .any()
        .meta({
          description:
            'The number of conversation turns that the output context should remain active. The number of turns is counted from the first time that the context is sent to the user.',
        }),
    ),
  })
  .meta({
    description: 'Describes a session context that is activated when an intent is fulfilled.',
  })

export type OutputContext = z.infer<typeof OutputContextSchema>

export const OutputContextsListSchema = z.array(OutputContextSchema).min(0).max(10)

export type OutputContextsList = z.infer<typeof OutputContextsListSchema>

export const KendraIndexArnSchema = z
  .string()
  .regex(/^arn:aws:kendra:[a-z]+-[a-z]+-[0-9]:[0-9]{12}:index\/[a-zA-Z0-9][a-zA-Z0-9_-]*$/)
  .min(32)
  .max(2048)

export type KendraIndexArn = z.infer<typeof KendraIndexArnSchema>

export const QueryFilterStringSchema = z.string().min(1).max(5000)

export type QueryFilterString = z.infer<typeof QueryFilterStringSchema>

export const KendraConfigurationSchema = z
  .object({
    kendraIndex: z.intersection(
      KendraIndexArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the Amazon Kendra index that you want the AMAZON.KendraSearchIntent intent to search. The index must be in the same account and Region as the Amazon Lex bot.',
        }),
    ),
    queryFilterStringEnabled: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Determines whether the AMAZON.KendraSearchIntent intent uses a custom query string to query the Amazon Kendra index.',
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
              'A query filter that Amazon Lex sends to Amazon Kendra to filter the response from a query. The filter is in the format defined by Amazon Kendra. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/filtering.html">Filtering queries</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "Provides configuration information for the AMAZON.KendraSearchIntent intent. When you use this intent, Amazon Lex searches the specified Amazon Kendra index and returns documents from the index that match the user's utterance.",
  })

export type KendraConfiguration = z.infer<typeof KendraConfigurationSchema>

export const InitialResponseSettingSchema = z
  .object({
    initialResponse: ResponseSpecificationSchema.exactOptional(),
    nextStep: z
      .intersection(
        DialogStateSchema,
        z.any().meta({ description: 'The next step in the conversation.' }),
      )
      .exactOptional(),
    conditional: ConditionalSpecificationSchema.exactOptional(),
    codeHook: DialogCodeHookInvocationSettingSchema.exactOptional(),
  })
  .meta({
    description:
      'Configuration setting for a response sent to the user before Amazon Lex starts eliciting slots.',
  })

export type InitialResponseSetting = z.infer<typeof InitialResponseSettingSchema>

export const CreateIntentResponseSchema = z.object({
  intentId: z
    .intersection(IdSchema, z.any().meta({ description: 'A unique identifier for the intent.' }))
    .exactOptional(),
  intentName: z
    .intersection(NameSchema, z.any().meta({ description: 'The name specified for the intent.' }))
    .exactOptional(),
  description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'The description specified for the intent.' }),
    )
    .exactOptional(),
  parentIntentSignature: z
    .intersection(
      IntentSignatureSchema,
      z.any().meta({ description: 'The signature of the parent intent specified for the intent.' }),
    )
    .exactOptional(),
  sampleUtterances: z
    .intersection(
      SampleUtterancesListSchema,
      z.any().meta({ description: 'The sample utterances specified for the intent.' }),
    )
    .exactOptional(),
  dialogCodeHook: z
    .intersection(
      DialogCodeHookSettingsSchema,
      z.any().meta({ description: 'The dialog Lambda function specified for the intent.' }),
    )
    .exactOptional(),
  fulfillmentCodeHook: z
    .intersection(
      FulfillmentCodeHookSettingsSchema,
      z.any().meta({ description: 'The fulfillment Lambda function specified for the intent.' }),
    )
    .exactOptional(),
  intentConfirmationSetting: z
    .intersection(
      IntentConfirmationSettingSchema,
      z.any().meta({ description: 'The confirmation setting specified for the intent.' }),
    )
    .exactOptional(),
  intentClosingSetting: z
    .intersection(
      IntentClosingSettingSchema,
      z.any().meta({ description: 'The closing setting specified for the intent.' }),
    )
    .exactOptional(),
  inputContexts: z
    .intersection(
      InputContextsListSchema,
      z.any().meta({ description: 'The list of input contexts specified for the intent.' }),
    )
    .exactOptional(),
  outputContexts: z
    .intersection(
      OutputContextsListSchema,
      z.any().meta({ description: 'The list of output contexts specified for the intent.' }),
    )
    .exactOptional(),
  kendraConfiguration: z
    .intersection(
      KendraConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'Configuration for searching a Amazon Kendra index specified for the intent.',
        }),
    )
    .exactOptional(),
  botId: z
    .intersection(
      IdSchema,
      z.any().meta({ description: 'The identifier of the bot associated with the intent.' }),
    )
    .exactOptional(),
  botVersion: z
    .intersection(
      DraftBotVersionSchema,
      z
        .any()
        .meta({
          description: 'The identifier of the version of the bot associated with the intent.',
        }),
    )
    .exactOptional(),
  localeId: z
    .intersection(
      LocaleIdSchema,
      z.any().meta({ description: 'The locale that the intent is specified to use.' }),
    )
    .exactOptional(),
  creationDateTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({ description: 'A timestamp of the date and time that the intent was created.' }),
    )
    .exactOptional(),
  initialResponseSetting: z
    .intersection(
      InitialResponseSettingSchema,
      z
        .any()
        .meta({
          description:
            'Configuration settings for the response that is sent to the user at the beginning of a conversation, before eliciting slot values.',
        }),
    )
    .exactOptional(),
})

export type CreateIntentResponse = z.infer<typeof CreateIntentResponseSchema>

export const AmazonResourceNameSchema = z.string().min(1).max(1011)

export type AmazonResourceName = z.infer<typeof AmazonResourceNameSchema>

export const RevisionIdSchema = z
  .string()
  .regex(/^[0-9]+$/)
  .min(1)
  .max(5)

export type RevisionId = z.infer<typeof RevisionIdSchema>

export const CreateResourcePolicyResponseSchema = z.object({
  resourceArn: z
    .intersection(
      AmazonResourceNameSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the bot or bot alias that the resource policy was attached to.',
        }),
    )
    .exactOptional(),
  revisionId: z
    .intersection(
      RevisionIdSchema,
      z
        .any()
        .meta({
          description:
            'The current revision of the resource policy. Use the revision ID to make sure that you are updating the most current version of a resource policy when you add a policy statement to a resource, delete a resource, or update a resource.',
        }),
    )
    .exactOptional(),
})

export type CreateResourcePolicyResponse = z.infer<typeof CreateResourcePolicyResponseSchema>

export const CreateResourcePolicyStatementResponseSchema = z.object({
  resourceArn: z
    .intersection(
      AmazonResourceNameSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the bot or bot alias that the resource policy is attached to.',
        }),
    )
    .exactOptional(),
  revisionId: z
    .intersection(
      RevisionIdSchema,
      z
        .any()
        .meta({
          description:
            'The current revision of the resource policy. Use the revision ID to make sure that you are updating the most current version of a resource policy when you add a policy statement to a resource, delete a resource, or update a resource.',
        }),
    )
    .exactOptional(),
})

export type CreateResourcePolicyStatementResponse = z.infer<
  typeof CreateResourcePolicyStatementResponseSchema
>

export const ServicePrincipalSchema = z
  .string()
  .regex(/^[0-9a-zA-Z_.]+$/)
  .min(15)
  .max(1024)

export type ServicePrincipal = z.infer<typeof ServicePrincipalSchema>

export const PrincipalArnSchema = z
  .string()
  .regex(/^arn:aws:iam::[0-9]{12}:(root|(user|role)\/.*)$/)
  .min(30)
  .max(1024)

export type PrincipalArn = z.infer<typeof PrincipalArnSchema>

export const PrincipalSchema = z
  .object({
    service: z
      .intersection(
        ServicePrincipalSchema,
        z
          .any()
          .meta({
            description:
              'The name of the AWS service that should allowed or denied access to an Amazon Lex action.',
          }),
      )
      .exactOptional(),
    arn: z
      .intersection(
        PrincipalArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the principal.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The IAM principal that you allowing or denying access to an Amazon Lex action. You must provide a <code>service</code> or an <code>arn</code>, but not both in the same statement. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_principal.html"> AWS JSON policy elements: Principal </a>.',
  })

export type Principal = z.infer<typeof PrincipalSchema>

export const OperationSchema = z
  .string()
  .regex(/lex:[a-zA-Z*]+$/)
  .min(5)
  .max(50)

export type Operation = z.infer<typeof OperationSchema>

export const ConditionValueSchema = z.string().min(1).max(1024)

export type ConditionValue = z.infer<typeof ConditionValueSchema>

export const ConditionKeyValueMapSchema = z.record(z.string(), ConditionValueSchema)

export type ConditionKeyValueMap = z.infer<typeof ConditionKeyValueMapSchema>

export const BuiltInOrCustomSlotTypeIdSchema = z
  .string()
  .regex(/^((AMAZON\.)[a-zA-Z_]+?|[0-9a-zA-Z]+)$/)
  .min(1)
  .max(25)

export type BuiltInOrCustomSlotTypeId = z.infer<typeof BuiltInOrCustomSlotTypeIdSchema>

export const SlotDefaultValueStringSchema = z.string().min(1).max(202)

export type SlotDefaultValueString = z.infer<typeof SlotDefaultValueStringSchema>

export const SlotDefaultValueSchema = z
  .object({
    defaultValue: z.intersection(
      SlotDefaultValueStringSchema,
      z
        .any()
        .meta({
          description: "The default value to use when a user doesn't provide a value for a slot.",
        }),
    ),
  })
  .meta({
    description:
      "Specifies the default value to use when a user doesn't provide a value for a slot.",
  })

export type SlotDefaultValue = z.infer<typeof SlotDefaultValueSchema>

export const SlotDefaultValueListSchema = z.array(SlotDefaultValueSchema).min(0).max(10)

export type SlotDefaultValueList = z.infer<typeof SlotDefaultValueListSchema>

export const SlotDefaultValueSpecificationSchema = z
  .object({
    defaultValueList: z.intersection(
      SlotDefaultValueListSchema,
      z
        .any()
        .meta({
          description:
            'A list of default values. Amazon Lex chooses the default value to use in the order that they are presented in the list.',
        }),
    ),
  })
  .meta({
    description:
      'Defines a list of values that Amazon Lex should use as the default value for a slot.',
  })

export type SlotDefaultValueSpecification = z.infer<typeof SlotDefaultValueSpecificationSchema>

export const SlotConstraintSchema = z.enum(['Required', 'Optional'])

export type SlotConstraint = z.infer<typeof SlotConstraintSchema>

export const StillWaitingResponseFrequencySchema = z.int().min(1).max(300)

export type StillWaitingResponseFrequency = z.infer<typeof StillWaitingResponseFrequencySchema>

export const StillWaitingResponseTimeoutSchema = z.int().min(1).max(900)

export type StillWaitingResponseTimeout = z.infer<typeof StillWaitingResponseTimeoutSchema>

export const StillWaitingResponseSpecificationSchema = z
  .object({
    messageGroups: z.intersection(
      MessageGroupsListSchema,
      z
        .any()
        .meta({
          description:
            'One or more message groups, each containing one or more messages, that define the prompts that Amazon Lex sends to the user.',
        }),
    ),
    frequencyInSeconds: z.intersection(
      StillWaitingResponseFrequencySchema,
      z
        .any()
        .meta({
          description:
            'How often a message should be sent to the user. Minimum of 1 second, maximum of 5 minutes.',
        }),
    ),
    timeoutInSeconds: z.intersection(
      StillWaitingResponseTimeoutSchema,
      z
        .any()
        .meta({
          description:
            'If Amazon Lex waits longer than this length of time for a response, it will stop sending messages.',
        }),
    ),
    allowInterrupt: z
      .intersection(
        BoxedBooleanSchema,
        z
          .any()
          .meta({
            description:
              'Indicates that the user can interrupt the response by speaking while the message is being played.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Defines the messages that Amazon Lex sends to a user to remind them that the bot is waiting for a response.',
  })

export type StillWaitingResponseSpecification = z.infer<
  typeof StillWaitingResponseSpecificationSchema
>

export const WaitAndContinueSpecificationSchema = z
  .object({
    waitingResponse: z.intersection(
      ResponseSpecificationSchema,
      z
        .any()
        .meta({
          description:
            'The response that Amazon Lex sends to indicate that the bot is waiting for the conversation to continue.',
        }),
    ),
    continueResponse: z.intersection(
      ResponseSpecificationSchema,
      z
        .any()
        .meta({
          description:
            'The response that Amazon Lex sends to indicate that the bot is ready to continue the conversation.',
        }),
    ),
    stillWaitingResponse: z
      .intersection(
        StillWaitingResponseSpecificationSchema,
        z
          .any()
          .meta({
            description:
              'A response that Amazon Lex sends periodically to the user to indicate that the bot is still waiting for input from the user.',
          }),
      )
      .exactOptional(),
    active: z
      .intersection(
        BoxedBooleanSchema,
        z
          .any()
          .meta({
            description:
              "Specifies whether the bot will wait for a user to respond. When this field is false, wait and continue responses for a slot aren't used. If the <code>active</code> field isn't specified, the default is true.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the prompts that Amazon Lex uses while a bot is waiting for customer input. ',
  })

export type WaitAndContinueSpecification = z.infer<typeof WaitAndContinueSpecificationSchema>

export const SlotCaptureSettingSchema = z
  .object({
    captureResponse: ResponseSpecificationSchema.exactOptional(),
    captureNextStep: z
      .intersection(
        DialogStateSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the next step that the bot runs when the slot value is captured before the code hook times out.',
          }),
      )
      .exactOptional(),
    captureConditional: z
      .intersection(
        ConditionalSpecificationSchema,
        z
          .any()
          .meta({
            description:
              'A list of conditional branches to evaluate after the slot value is captured.',
          }),
      )
      .exactOptional(),
    failureResponse: ResponseSpecificationSchema.exactOptional(),
    failureNextStep: z
      .intersection(
        DialogStateSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the next step that the bot runs when the slot value code is not recognized.',
          }),
      )
      .exactOptional(),
    failureConditional: z
      .intersection(
        ConditionalSpecificationSchema,
        z
          .any()
          .meta({
            description:
              "A list of conditional branches to evaluate when the slot value isn't captured.",
          }),
      )
      .exactOptional(),
    codeHook: z
      .intersection(
        DialogCodeHookInvocationSettingSchema,
        z
          .any()
          .meta({
            description: 'Code hook called after Amazon Lex successfully captures a slot value.',
          }),
      )
      .exactOptional(),
    elicitationCodeHook: z
      .intersection(
        ElicitationCodeHookInvocationSettingSchema,
        z
          .any()
          .meta({ description: "Code hook called when Amazon Lex doesn't capture a slot value." }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Settings used when Amazon Lex successfully captures a slot value from a user.',
  })

export type SlotCaptureSetting = z.infer<typeof SlotCaptureSettingSchema>

export const SlotValueElicitationSettingSchema = z
  .object({
    defaultValueSpecification: z
      .intersection(
        SlotDefaultValueSpecificationSchema,
        z
          .any()
          .meta({
            description:
              "A list of default values for a slot. Default values are used when Amazon Lex hasn't determined a value for a slot. You can specify default values from context variables, session attributes, and defined values.",
          }),
      )
      .exactOptional(),
    slotConstraint: z.intersection(
      SlotConstraintSchema,
      z.any().meta({ description: 'Specifies whether the slot is required or optional.' }),
    ),
    promptSpecification: z
      .intersection(
        PromptSpecificationSchema,
        z
          .any()
          .meta({
            description: 'The prompt that Amazon Lex uses to elicit the slot value from the user.',
          }),
      )
      .exactOptional(),
    sampleUtterances: z
      .intersection(
        SampleUtterancesListSchema,
        z
          .any()
          .meta({
            description:
              'If you know a specific pattern that users might respond to an Amazon Lex request for a slot value, you can provide those utterances to improve accuracy. This is optional. In most cases, Amazon Lex is capable of understanding user utterances.',
          }),
      )
      .exactOptional(),
    waitAndContinueSpecification: WaitAndContinueSpecificationSchema.exactOptional(),
    slotCaptureSetting: z
      .intersection(
        SlotCaptureSettingSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the settings that Amazon Lex uses when a slot value is successfully entered by a user.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the elicitation setting details for constituent sub slots of a composite slot.',
  })

export type SlotValueElicitationSetting = z.infer<typeof SlotValueElicitationSettingSchema>

export const ObfuscationSettingTypeSchema = z.enum(['None', 'DefaultObfuscation'])

export type ObfuscationSettingType = z.infer<typeof ObfuscationSettingTypeSchema>

export const ObfuscationSettingSchema = z
  .object({
    obfuscationSettingType: z.intersection(
      ObfuscationSettingTypeSchema,
      z
        .any()
        .meta({
          description:
            'Value that determines whether Amazon Lex obscures slot values in conversation logs. The default is to obscure the values.',
        }),
    ),
  })
  .meta({
    description: 'Determines whether Amazon Lex obscures slot values in conversation logs. ',
  })

export type ObfuscationSetting = z.infer<typeof ObfuscationSettingSchema>

export const MultipleValuesSettingSchema = z
  .object({
    allowMultipleValues: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              '<p>Indicates whether a slot can return multiple values. When <code>true</code>, the slot may return more than one value in a response. When <code>false</code>, the slot returns only a single value.</p> <p>Multi-value slots are only available in the en-US locale. If you set this value to <code>true</code> in any other locale, Amazon Lex throws a <code>ValidationException</code>.</p> <p>If the <code>allowMutlipleValues</code> is not set, the default value is <code>false</code>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Indicates whether a slot can return multiple values.' })

export type MultipleValuesSetting = z.infer<typeof MultipleValuesSettingSchema>

export const SubSlotExpressionSchema = z
  .string()
  .regex(/[0-9A-Za-z_\-\s\(\)]+/)
  .min(0)
  .max(640)

export type SubSlotExpression = z.infer<typeof SubSlotExpressionSchema>

export const SubSlotValueElicitationSettingSchema = z
  .object({
    defaultValueSpecification: SlotDefaultValueSpecificationSchema.exactOptional(),
    promptSpecification: PromptSpecificationSchema,
    sampleUtterances: z
      .intersection(
        SampleUtterancesListSchema,
        z
          .any()
          .meta({
            description:
              'If you know a specific pattern that users might respond to an Amazon Lex request for a sub slot value, you can provide those utterances to improve accuracy. This is optional. In most cases Amazon Lex is capable of understanding user utterances. This is similar to <code>SampleUtterances</code> for slots.',
          }),
      )
      .exactOptional(),
    waitAndContinueSpecification: WaitAndContinueSpecificationSchema.exactOptional(),
  })
  .meta({
    description:
      "<p>Subslot elicitation settings.</p> <p> <code>DefaultValueSpecification</code> is a list of default values for a constituent sub slot in a composite slot. Default values are used when Amazon Lex hasn't determined a value for a slot. You can specify default values from context variables, session attributes, and defined values. This is similar to <code>DefaultValueSpecification</code> for slots.</p> <p> <code>PromptSpecification</code> is the prompt that Amazon Lex uses to elicit the sub slot value from the user. This is similar to <code>PromptSpecification</code> for slots.</p>",
  })

export type SubSlotValueElicitationSetting = z.infer<typeof SubSlotValueElicitationSettingSchema>

export const SpecificationsSchema = z
  .object({
    slotTypeId: z.intersection(
      BuiltInOrCustomSlotTypeIdSchema,
      z.any().meta({ description: 'The unique identifier assigned to the slot type.' }),
    ),
    valueElicitationSetting: z.intersection(
      SubSlotValueElicitationSettingSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the elicitation setting details for constituent sub slots of a composite slot.',
        }),
    ),
  })
  .meta({ description: 'Subslot specifications.' })

export type Specifications = z.infer<typeof SpecificationsSchema>

export const SubSlotSpecificationMapSchema = z.record(z.string(), SpecificationsSchema)

export type SubSlotSpecificationMap = z.infer<typeof SubSlotSpecificationMapSchema>

export const SubSlotSettingSchema = z
  .object({
    expression: z
      .intersection(
        SubSlotExpressionSchema,
        z
          .any()
          .meta({
            description:
              'The expression text for defining the constituent sub slots in the composite slot using logical AND and OR operators.',
          }),
      )
      .exactOptional(),
    slotSpecifications: z
      .intersection(
        SubSlotSpecificationMapSchema,
        z
          .any()
          .meta({
            description: 'Specifications for the constituent sub slots of a composite slot.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifications for the constituent sub slots and the expression for the composite slot.',
  })

export type SubSlotSetting = z.infer<typeof SubSlotSettingSchema>

export const CreateSlotResponseSchema = z.object({
  slotId: z
    .intersection(
      IdSchema,
      z
        .any()
        .meta({
          description:
            'The unique identifier associated with the slot. Use this to identify the slot when you update or delete it.',
        }),
    )
    .exactOptional(),
  slotName: z
    .intersection(NameSchema, z.any().meta({ description: 'The name specified for the slot.' }))
    .exactOptional(),
  description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'The description associated with the slot.' }),
    )
    .exactOptional(),
  slotTypeId: z
    .intersection(
      BuiltInOrCustomSlotTypeIdSchema,
      z
        .any()
        .meta({ description: 'The unique identifier of the slot type associated with this slot.' }),
    )
    .exactOptional(),
  valueElicitationSetting: z
    .intersection(
      SlotValueElicitationSettingSchema,
      z.any().meta({ description: 'The value elicitation settings specified for the slot.' }),
    )
    .exactOptional(),
  obfuscationSetting: z
    .intersection(
      ObfuscationSettingSchema,
      z
        .any()
        .meta({
          description:
            'Indicates whether the slot is configured to obfuscate values in Amazon CloudWatch logs.',
        }),
    )
    .exactOptional(),
  botId: z
    .intersection(
      IdSchema,
      z.any().meta({ description: 'The unique identifier of the bot associated with the slot.' }),
    )
    .exactOptional(),
  botVersion: z
    .intersection(
      DraftBotVersionSchema,
      z.any().meta({ description: 'The version of the bot associated with the slot.' }),
    )
    .exactOptional(),
  localeId: z
    .intersection(
      LocaleIdSchema,
      z.any().meta({ description: 'The language and local specified for the slot.' }),
    )
    .exactOptional(),
  intentId: z
    .intersection(
      IdSchema,
      z
        .any()
        .meta({ description: 'The unique identifier of the intent associated with the slot.' }),
    )
    .exactOptional(),
  creationDateTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({ description: 'The timestamp of the date and time that the slot was created.' }),
    )
    .exactOptional(),
  multipleValuesSetting: z
    .intersection(
      MultipleValuesSettingSchema,
      z
        .any()
        .meta({
          description: 'Indicates whether the slot returns multiple values in one response.',
        }),
    )
    .exactOptional(),
  subSlotSetting: z
    .intersection(
      SubSlotSettingSchema,
      z
        .any()
        .meta({
          description:
            'Specifications for the constituent sub slots and the expression for the composite slot.',
        }),
    )
    .exactOptional(),
})

export type CreateSlotResponse = z.infer<typeof CreateSlotResponseSchema>

export const ValueSchema = z.string().min(1).max(140)

export type Value = z.infer<typeof ValueSchema>

export const SampleValueSchema = z
  .object({
    value: z.intersection(
      ValueSchema,
      z.any().meta({ description: 'The value that can be used for a slot type.' }),
    ),
  })
  .meta({ description: 'Defines one of the values for a slot type.' })

export type SampleValue = z.infer<typeof SampleValueSchema>

export const SynonymListSchema = z.array(SampleValueSchema).min(1).max(10000)

export type SynonymList = z.infer<typeof SynonymListSchema>

export const SlotTypeValueSchema = z
  .object({
    sampleValue: z
      .intersection(
        SampleValueSchema,
        z.any().meta({ description: 'The value of the slot type entry.' }),
      )
      .exactOptional(),
    synonyms: z
      .intersection(
        SynonymListSchema,
        z.any().meta({ description: 'Additional values related to the slot type entry.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Each slot type can have a set of values. Each <code>SlotTypeValue</code> represents a value that the slot type can take.',
  })

export type SlotTypeValue = z.infer<typeof SlotTypeValueSchema>

export const SlotTypeValuesSchema = z.array(SlotTypeValueSchema).min(1).max(10000)

export type SlotTypeValues = z.infer<typeof SlotTypeValuesSchema>

export const SlotValueResolutionStrategySchema = z.enum([
  'OriginalValue',
  'TopResolution',
  'Concatenation',
])

export type SlotValueResolutionStrategy = z.infer<typeof SlotValueResolutionStrategySchema>

export const RegexPatternSchema = z.string().min(1).max(300)

export type RegexPattern = z.infer<typeof RegexPatternSchema>

export const SlotValueRegexFilterSchema = z
  .object({
    pattern: z.intersection(
      RegexPatternSchema,
      z
        .any()
        .meta({
          description:
            '<p>A regular expression used to validate the value of a slot.</p> <p> Use a standard regular expression. Amazon Lex supports the following characters in the regular expression: </p> <ul> <li> <p>A-Z, a-z</p> </li> <li> <p>0-9</p> </li> <li> <p>Unicode characters ("\\ u&lt;Unicode&gt;")</p> </li> </ul> <p> Represent Unicode characters with four digits, for example "\\u0041" or "\\u005A". </p> <p> The following regular expression operators are not supported: </p> <ul> <li> <p>Infinite repeaters: *, +, or {x,} with no upper bound.</p> </li> <li> <p>Wild card (.)</p> </li> </ul>',
        }),
    ),
  })
  .meta({ description: 'Provides a regular expression used to validate the value of a slot.' })

export type SlotValueRegexFilter = z.infer<typeof SlotValueRegexFilterSchema>

export const AudioRecognitionStrategySchema = z.literal('UseSlotValuesAsCustomVocabulary')

export type AudioRecognitionStrategy = z.infer<typeof AudioRecognitionStrategySchema>

export const AdvancedRecognitionSettingSchema = z
  .object({
    audioRecognitionStrategy: z
      .intersection(
        AudioRecognitionStrategySchema,
        z
          .any()
          .meta({
            description:
              'Enables using the slot values as a custom vocabulary for recognizing user utterances.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Provides settings that enable advanced recognition settings for slot values.',
  })

export type AdvancedRecognitionSetting = z.infer<typeof AdvancedRecognitionSettingSchema>

export const SlotValueSelectionSettingSchema = z
  .object({
    resolutionStrategy: z.intersection(
      SlotValueResolutionStrategySchema,
      z
        .any()
        .meta({
          description:
            "<p>Determines the slot resolution strategy that Amazon Lex uses to return slot type values. The field can be set to one of the following values:</p> <ul> <li> <p>OriginalValue - Returns the value entered by the user, if the user value is similar to the slot value.</p> </li> <li> <p>TopResolution - If there is a resolution list for the slot, return the first value in the resolution list as the slot type value. If there is no resolution list, null is returned.</p> </li> </ul> <p>If you don't specify the valueSelectionStrategy, the default is OriginalValue. </p>",
        }),
    ),
    regexFilter: z
      .intersection(
        SlotValueRegexFilterSchema,
        z.any().meta({ description: 'A regular expression used to validate the value of a slot.' }),
      )
      .exactOptional(),
    advancedRecognitionSetting: z
      .intersection(
        AdvancedRecognitionSettingSchema,
        z
          .any()
          .meta({
            description:
              'Provides settings that enable advanced recognition settings for slot values.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains settings used by Amazon Lex to select a slot value.' })

export type SlotValueSelectionSetting = z.infer<typeof SlotValueSelectionSettingSchema>

export const SlotTypeSignatureSchema = z.string()

export type SlotTypeSignature = z.infer<typeof SlotTypeSignatureSchema>

export const S3BucketNameSchema = z
  .string()
  .regex(/^[a-z0-9][\.\-a-z0-9]{1,61}[a-z0-9]$/)
  .min(3)
  .max(63)

export type S3BucketName = z.infer<typeof S3BucketNameSchema>

export const S3ObjectPathSchema = z
  .string()
  .regex(/[\.\-\!\*\_\'\(\)a-zA-Z0-9][\.\-\!\*\_\'\(\)\/a-zA-Z0-9]*$/)
  .min(1)
  .max(1024)

export type S3ObjectPath = z.infer<typeof S3ObjectPathSchema>

export const GrammarSlotTypeSourceSchema = z
  .object({
    s3BucketName: z.intersection(
      S3BucketNameSchema,
      z.any().meta({ description: 'The name of the S3 bucket that contains the grammar source.' }),
    ),
    s3ObjectKey: z.intersection(
      S3ObjectPathSchema,
      z.any().meta({ description: 'The path to the grammar in the S3 bucket.' }),
    ),
    kmsKeyArn: z
      .intersection(
        KmsKeyArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon KMS key required to decrypt the contents of the grammar, if any.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes the Amazon S3 bucket name and location for the grammar that is the source for the slot type.',
  })

export type GrammarSlotTypeSource = z.infer<typeof GrammarSlotTypeSourceSchema>

export const GrammarSlotTypeSettingSchema = z
  .object({
    source: z
      .intersection(
        GrammarSlotTypeSourceSchema,
        z.any().meta({ description: 'The source of the grammar used to create the slot type.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Settings requried for a slot type based on a grammar that you provide.' })

export type GrammarSlotTypeSetting = z.infer<typeof GrammarSlotTypeSettingSchema>

export const ExternalSourceSettingSchema = z
  .object({
    grammarSlotTypeSetting: z
      .intersection(
        GrammarSlotTypeSettingSchema,
        z
          .any()
          .meta({
            description: 'Settings required for a slot type based on a grammar that you provide.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: "Provides information about the external source of the slot type's definition.",
  })

export type ExternalSourceSetting = z.infer<typeof ExternalSourceSettingSchema>

export const SubSlotTypeCompositionSchema = z
  .object({
    name: z.intersection(
      NameSchema,
      z.any().meta({ description: 'Name of a constituent sub slot inside a composite slot.' }),
    ),
    slotTypeId: z.intersection(
      BuiltInOrCustomSlotTypeIdSchema,
      z
        .any()
        .meta({
          description:
            'The unique identifier assigned to a slot type. This refers to either a built-in slot type or the unique slotTypeId of a custom slot type.',
        }),
    ),
  })
  .meta({ description: 'Subslot type composition.' })

export type SubSlotTypeComposition = z.infer<typeof SubSlotTypeCompositionSchema>

export const SubSlotTypeListSchema = z.array(SubSlotTypeCompositionSchema).min(0).max(6)

export type SubSlotTypeList = z.infer<typeof SubSlotTypeListSchema>

export const CompositeSlotTypeSettingSchema = z
  .object({
    subSlots: z
      .intersection(
        SubSlotTypeListSchema,
        z.any().meta({ description: 'Subslots in the composite slot.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A composite slot is a combination of two or more slots that capture multiple pieces of information in a single user input.',
  })

export type CompositeSlotTypeSetting = z.infer<typeof CompositeSlotTypeSettingSchema>

export const CreateSlotTypeResponseSchema = z.object({
  slotTypeId: z
    .intersection(
      IdSchema,
      z
        .any()
        .meta({
          description:
            'The unique identifier assigned to the slot type. Use this to identify the slot type in the <code>UpdateSlotType</code> and <code>DeleteSlotType</code> operations.',
        }),
    )
    .exactOptional(),
  slotTypeName: z
    .intersection(
      NameSchema,
      z.any().meta({ description: 'The name specified for the slot type.' }),
    )
    .exactOptional(),
  description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'The description specified for the slot type.' }),
    )
    .exactOptional(),
  slotTypeValues: z
    .intersection(
      SlotTypeValuesSchema,
      z.any().meta({ description: 'The list of values that the slot type can assume.' }),
    )
    .exactOptional(),
  valueSelectionSetting: z
    .intersection(
      SlotValueSelectionSettingSchema,
      z
        .any()
        .meta({
          description:
            'The strategy that Amazon Lex uses to select a value from the list of possible values.',
        }),
    )
    .exactOptional(),
  parentSlotTypeSignature: z
    .intersection(
      SlotTypeSignatureSchema,
      z
        .any()
        .meta({ description: 'The signature of the base slot type specified for the slot type.' }),
    )
    .exactOptional(),
  botId: z
    .intersection(
      IdSchema,
      z.any().meta({ description: 'The identifier for the bot associated with the slot type.' }),
    )
    .exactOptional(),
  botVersion: z
    .intersection(
      DraftBotVersionSchema,
      z.any().meta({ description: 'The version of the bot associated with the slot type.' }),
    )
    .exactOptional(),
  localeId: z
    .intersection(
      LocaleIdSchema,
      z
        .any()
        .meta({ description: 'The specified language and local specified for the slot type.' }),
    )
    .exactOptional(),
  creationDateTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({ description: 'A timestamp of the date and time that the slot type was created.' }),
    )
    .exactOptional(),
  externalSourceSetting: z
    .intersection(
      ExternalSourceSettingSchema,
      z
        .any()
        .meta({ description: 'The type of external information used to create the slot type.' }),
    )
    .exactOptional(),
  compositeSlotTypeSetting: z
    .intersection(
      CompositeSlotTypeSettingSchema,
      z.any().meta({ description: 'Specifications for a composite slot type.' }),
    )
    .exactOptional(),
})

export type CreateSlotTypeResponse = z.infer<typeof CreateSlotTypeResponseSchema>

export const PresignedS3UrlSchema = z.string().min(1).max(1024)

export type PresignedS3Url = z.infer<typeof PresignedS3UrlSchema>

export const CreateUploadUrlResponseSchema = z.object({
  importId: z
    .intersection(
      IdSchema,
      z
        .any()
        .meta({
          description:
            'An identifier for a unique import job. Use it when you call the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_StartImport.html">StartImport</a> operation.',
        }),
    )
    .exactOptional(),
  uploadUrl: z
    .intersection(
      PresignedS3UrlSchema,
      z
        .any()
        .meta({
          description:
            'A pre-signed S3 write URL. Upload the zip archive file that contains the definition of your bot or bot locale.',
        }),
    )
    .exactOptional(),
})

export type CreateUploadUrlResponse = z.infer<typeof CreateUploadUrlResponseSchema>

export const DeleteBotResponseSchema = z.object({
  botId: z
    .intersection(
      IdSchema,
      z
        .any()
        .meta({ description: 'The unique identifier of the bot that Amazon Lex is deleting.' }),
    )
    .exactOptional(),
  botStatus: z
    .intersection(
      BotStatusSchema,
      z
        .any()
        .meta({
          description:
            'The current status of the bot. The status is <code>Deleting</code> while the bot and its associated resources are being deleted.',
        }),
    )
    .exactOptional(),
})

export type DeleteBotResponse = z.infer<typeof DeleteBotResponseSchema>

export const DeleteBotAliasResponseSchema = z.object({
  botAliasId: z
    .intersection(
      BotAliasIdSchema,
      z.any().meta({ description: 'The unique identifier of the bot alias to delete.' }),
    )
    .exactOptional(),
  botId: z
    .intersection(
      IdSchema,
      z
        .any()
        .meta({
          description: 'The unique identifier of the bot that contains the alias to delete.',
        }),
    )
    .exactOptional(),
  botAliasStatus: z
    .intersection(
      BotAliasStatusSchema,
      z
        .any()
        .meta({
          description:
            'The current status of the alias. The status is <code>Deleting</code> while the alias is in the process of being deleted. Once the alias is deleted, it will no longer appear in the list of aliases returned by the <code>ListBotAliases</code> operation.',
        }),
    )
    .exactOptional(),
})

export type DeleteBotAliasResponse = z.infer<typeof DeleteBotAliasResponseSchema>

export const DeleteBotLocaleResponseSchema = z.object({
  botId: z
    .intersection(
      IdSchema,
      z.any().meta({ description: 'The identifier of the bot that contained the deleted locale.' }),
    )
    .exactOptional(),
  botVersion: z
    .intersection(
      DraftBotVersionSchema,
      z.any().meta({ description: 'The version of the bot that contained the deleted locale.' }),
    )
    .exactOptional(),
  localeId: z
    .intersection(
      LocaleIdSchema,
      z.any().meta({ description: 'The language and locale of the deleted locale.' }),
    )
    .exactOptional(),
  botLocaleStatus: z
    .intersection(
      BotLocaleStatusSchema,
      z
        .any()
        .meta({
          description:
            'The status of deleting the bot locale. The locale first enters the <code>Deleting</code> status. Once the locale is deleted it no longer appears in the list of locales for the bot.',
        }),
    )
    .exactOptional(),
})

export type DeleteBotLocaleResponse = z.infer<typeof DeleteBotLocaleResponseSchema>

export const DeleteBotVersionResponseSchema = z.object({
  botId: z
    .intersection(
      IdSchema,
      z.any().meta({ description: 'The identifier of the bot that is being deleted.' }),
    )
    .exactOptional(),
  botVersion: z
    .intersection(
      NumericalBotVersionSchema,
      z.any().meta({ description: 'The version of the bot that is being deleted.' }),
    )
    .exactOptional(),
  botStatus: z
    .intersection(BotStatusSchema, z.any().meta({ description: 'The current status of the bot. ' }))
    .exactOptional(),
})

export type DeleteBotVersionResponse = z.infer<typeof DeleteBotVersionResponseSchema>

export const CustomVocabularyStatusSchema = z.enum([
  'Ready',
  'Deleting',
  'Exporting',
  'Importing',
  'Creating',
])

export type CustomVocabularyStatus = z.infer<typeof CustomVocabularyStatusSchema>

export const DeleteCustomVocabularyResponseSchema = z.object({
  botId: z
    .intersection(
      IdSchema,
      z
        .any()
        .meta({
          description: 'The identifier of the bot that the custom vocabulary was removed from.',
        }),
    )
    .exactOptional(),
  botVersion: z
    .intersection(
      DraftBotVersionSchema,
      z
        .any()
        .meta({
          description: 'The version of the bot that the custom vocabulary was removed from.',
        }),
    )
    .exactOptional(),
  localeId: z
    .intersection(
      LocaleIdSchema,
      z
        .any()
        .meta({
          description:
            'The locale identifier for the locale that the custom vocabulary was removed from.',
        }),
    )
    .exactOptional(),
  customVocabularyStatus: z
    .intersection(
      CustomVocabularyStatusSchema,
      z.any().meta({ description: 'The status of removing the custom vocabulary.' }),
    )
    .exactOptional(),
})

export type DeleteCustomVocabularyResponse = z.infer<typeof DeleteCustomVocabularyResponseSchema>

export const DeleteExportResponseSchema = z.object({
  exportId: z
    .intersection(
      IdSchema,
      z.any().meta({ description: 'The unique identifier of the deleted export.' }),
    )
    .exactOptional(),
  exportStatus: z
    .intersection(
      ExportStatusSchema,
      z
        .any()
        .meta({
          description:
            'The current status of the deletion. When the deletion is complete, the export will no longer be returned by the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_ListExports.html">ListExports</a> operation and calls to the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_DescribeExport.html"> DescribeExport</a> operation with the export identifier will fail.',
        }),
    )
    .exactOptional(),
})

export type DeleteExportResponse = z.infer<typeof DeleteExportResponseSchema>

export const ImportStatusSchema = z.enum(['InProgress', 'Completed', 'Failed', 'Deleting'])

export type ImportStatus = z.infer<typeof ImportStatusSchema>

export const DeleteImportResponseSchema = z.object({
  importId: z
    .intersection(
      IdSchema,
      z.any().meta({ description: 'The unique identifier of the deleted import.' }),
    )
    .exactOptional(),
  importStatus: z
    .intersection(
      ImportStatusSchema,
      z
        .any()
        .meta({
          description:
            'The current status of the deletion. When the deletion is complete, the import will no longer be returned by the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_ListImports.html">ListImports</a> operation and calls to the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_DescribeImport.html">DescribeImport</a> operation with the import identifier will fail.',
        }),
    )
    .exactOptional(),
})

export type DeleteImportResponse = z.infer<typeof DeleteImportResponseSchema>

export const DeleteResourcePolicyResponseSchema = z.object({
  resourceArn: z
    .intersection(
      AmazonResourceNameSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the bot or bot alias that the resource policy was deleted from.',
        }),
    )
    .exactOptional(),
  revisionId: z
    .intersection(
      RevisionIdSchema,
      z
        .any()
        .meta({
          description:
            'The current revision of the resource policy. Use the revision ID to make sure that you are updating the most current version of a resource policy when you add a policy statement to a resource, delete a resource, or update a resource.',
        }),
    )
    .exactOptional(),
})

export type DeleteResourcePolicyResponse = z.infer<typeof DeleteResourcePolicyResponseSchema>

export const DeleteResourcePolicyStatementResponseSchema = z.object({
  resourceArn: z
    .intersection(
      AmazonResourceNameSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the bot or bot alias that the resource policy statement was removed from.',
        }),
    )
    .exactOptional(),
  revisionId: z
    .intersection(
      RevisionIdSchema,
      z
        .any()
        .meta({
          description:
            'The current revision of the resource policy. Use the revision ID to make sure that you are updating the most current version of a resource policy when you add a policy statement to a resource, delete a resource, or update a resource.',
        }),
    )
    .exactOptional(),
})

export type DeleteResourcePolicyStatementResponse = z.infer<
  typeof DeleteResourcePolicyStatementResponseSchema
>

export const DeleteUtterancesResponseSchema = z.object({})

export type DeleteUtterancesResponse = z.infer<typeof DeleteUtterancesResponseSchema>

export const FailureReasonSchema = z.string()

export type FailureReason = z.infer<typeof FailureReasonSchema>

export const FailureReasonsSchema = z.array(FailureReasonSchema)

export type FailureReasons = z.infer<typeof FailureReasonsSchema>

export const DescribeBotResponseSchema = z.object({
  botId: z
    .intersection(IdSchema, z.any().meta({ description: 'The unique identifier of the bot.' }))
    .exactOptional(),
  botName: z
    .intersection(NameSchema, z.any().meta({ description: 'The name of the bot.' }))
    .exactOptional(),
  description: z
    .intersection(DescriptionSchema, z.any().meta({ description: 'The description of the bot. ' }))
    .exactOptional(),
  roleArn: z
    .intersection(
      RoleArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of an IAM role that has permission to access the bot.',
        }),
    )
    .exactOptional(),
  dataPrivacy: z
    .intersection(
      DataPrivacySchema,
      z
        .any()
        .meta({
          description:
            'Settings for managing data privacy of the bot and its conversations with users.',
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
            'The maximum time in seconds that Amazon Lex retains the data gathered in a conversation.',
        }),
    )
    .exactOptional(),
  botStatus: z
    .intersection(
      BotStatusSchema,
      z
        .any()
        .meta({
          description:
            'The current status of the bot. When the status is <code>Available</code> the bot is ready to be used in conversations with users.',
        }),
    )
    .exactOptional(),
  creationDateTime: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'A timestamp of the date and time that the bot was created.' }),
    )
    .exactOptional(),
  lastUpdatedDateTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({ description: 'A timestamp of the date and time that the bot was last updated.' }),
    )
    .exactOptional(),
  botType: z
    .intersection(
      BotTypeSchema,
      z.any().meta({ description: 'The type of the bot that was described.' }),
    )
    .exactOptional(),
  botMembers: z
    .intersection(
      BotMembersSchema,
      z.any().meta({ description: 'The list of bots in the network that was described.' }),
    )
    .exactOptional(),
  failureReasons: z
    .intersection(
      FailureReasonsSchema,
      z
        .any()
        .meta({
          description:
            "If the <code>botStatus</code> is <code>Failed</code>, this contains a list of reasons that the bot couldn't be built.",
        }),
    )
    .exactOptional(),
})

export type DescribeBotResponse = z.infer<typeof DescribeBotResponseSchema>

export const BotAliasHistoryEventSchema = z
  .object({
    botVersion: z
      .intersection(
        BotVersionSchema,
        z.any().meta({ description: 'The version of the bot that was used in the event. ' }),
      )
      .exactOptional(),
    startDate: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date and time that the event started.' }),
      )
      .exactOptional(),
    endDate: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date and time that the event ended.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides a record of an event that affects a bot alias. For example, when the version of a bot that the alias points to changes.',
  })

export type BotAliasHistoryEvent = z.infer<typeof BotAliasHistoryEventSchema>

export const BotAliasHistoryEventsListSchema = z.array(BotAliasHistoryEventSchema)

export type BotAliasHistoryEventsList = z.infer<typeof BotAliasHistoryEventsListSchema>

export const ParentBotNetworkSchema = z
  .object({
    botId: z.intersection(
      IdSchema,
      z
        .any()
        .meta({ description: 'The identifier of the network of bots assigned by Amazon Lex.' }),
    ),
    botVersion: z.intersection(
      BotVersionSchema,
      z.any().meta({ description: 'The version of the network of bots.' }),
    ),
  })
  .meta({ description: 'A network of bots.' })

export type ParentBotNetwork = z.infer<typeof ParentBotNetworkSchema>

export const ParentBotNetworksSchema = z.array(ParentBotNetworkSchema).min(0).max(30)

export type ParentBotNetworks = z.infer<typeof ParentBotNetworksSchema>

export const DescribeBotAliasResponseSchema = z.object({
  botAliasId: z
    .intersection(
      BotAliasIdSchema,
      z.any().meta({ description: 'The identifier of the bot alias.' }),
    )
    .exactOptional(),
  botAliasName: z
    .intersection(NameSchema, z.any().meta({ description: 'The name of the bot alias.' }))
    .exactOptional(),
  description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'The description of the bot alias.' }),
    )
    .exactOptional(),
  botVersion: z
    .intersection(
      BotVersionSchema,
      z.any().meta({ description: 'The version of the bot associated with the bot alias.' }),
    )
    .exactOptional(),
  botAliasLocaleSettings: z
    .intersection(
      BotAliasLocaleSettingsMapSchema,
      z.any().meta({ description: 'The locale settings that are unique to the alias.' }),
    )
    .exactOptional(),
  conversationLogSettings: z
    .intersection(
      ConversationLogSettingsSchema,
      z
        .any()
        .meta({
          description:
            'Specifics of how Amazon Lex logs text and audio conversations with the bot associated with the alias.',
        }),
    )
    .exactOptional(),
  sentimentAnalysisSettings: SentimentAnalysisSettingsSchema.exactOptional(),
  botAliasHistoryEvents: z
    .intersection(
      BotAliasHistoryEventsListSchema,
      z
        .any()
        .meta({
          description:
            'A list of events that affect a bot alias. For example, an event is recorded when the version that the alias points to changes.',
        }),
    )
    .exactOptional(),
  botAliasStatus: z
    .intersection(
      BotAliasStatusSchema,
      z
        .any()
        .meta({
          description:
            'The current status of the alias. When the alias is <code>Available</code>, the alias is ready for use with your bot.',
        }),
    )
    .exactOptional(),
  botId: z
    .intersection(
      IdSchema,
      z.any().meta({ description: 'The identifier of the bot associated with the bot alias.' }),
    )
    .exactOptional(),
  creationDateTime: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'A timestamp of the date and time that the alias was created.' }),
    )
    .exactOptional(),
  lastUpdatedDateTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({ description: 'A timestamp of the date and time that the alias was last updated.' }),
    )
    .exactOptional(),
  parentBotNetworks: z
    .intersection(
      ParentBotNetworksSchema,
      z
        .any()
        .meta({
          description: 'A list of the networks to which the bot alias you described belongs.',
        }),
    )
    .exactOptional(),
})

export type DescribeBotAliasResponse = z.infer<typeof DescribeBotAliasResponseSchema>

export const ResourceCountSchema = z.int()

export type ResourceCount = z.infer<typeof ResourceCountSchema>

export const BotLocaleHistoryEventDescriptionSchema = z.string()

export type BotLocaleHistoryEventDescription = z.infer<
  typeof BotLocaleHistoryEventDescriptionSchema
>

export const BotLocaleHistoryEventSchema = z
  .object({
    event: z.intersection(
      BotLocaleHistoryEventDescriptionSchema,
      z.any().meta({ description: 'A description of the event that occurred.' }),
    ),
    eventDate: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'A timestamp of the date and time that the event occurred.' }),
    ),
  })
  .meta({
    description: 'Provides information about an event that occurred affecting the bot locale.',
  })

export type BotLocaleHistoryEvent = z.infer<typeof BotLocaleHistoryEventSchema>

export const BotLocaleHistoryEventsListSchema = z.array(BotLocaleHistoryEventSchema)

export type BotLocaleHistoryEventsList = z.infer<typeof BotLocaleHistoryEventsListSchema>

export const RecommendedActionSchema = z.string()

export type RecommendedAction = z.infer<typeof RecommendedActionSchema>

export const RecommendedActionsSchema = z.array(RecommendedActionSchema)

export type RecommendedActions = z.infer<typeof RecommendedActionsSchema>

export const DescribeBotLocaleResponseSchema = z.object({
  botId: z
    .intersection(
      IdSchema,
      z.any().meta({ description: 'The identifier of the bot associated with the locale.' }),
    )
    .exactOptional(),
  botVersion: z
    .intersection(
      BotVersionSchema,
      z
        .any()
        .meta({
          description: 'The identifier of the version of the bot associated with the locale.',
        }),
    )
    .exactOptional(),
  localeId: z
    .intersection(
      LocaleIdSchema,
      z.any().meta({ description: 'The unique identifier of the described locale.' }),
    )
    .exactOptional(),
  localeName: z
    .intersection(LocaleNameSchema, z.any().meta({ description: 'The name of the locale.' }))
    .exactOptional(),
  description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'The description of the locale.' }),
    )
    .exactOptional(),
  nluIntentConfidenceThreshold: z
    .intersection(
      ConfidenceThresholdSchema,
      z
        .any()
        .meta({
          description:
            'The confidence threshold where Amazon Lex inserts the <code>AMAZON.FallbackIntent</code> and <code>AMAZON.KendraSearchIntent</code> intents in the list of possible intents for an utterance.',
        }),
    )
    .exactOptional(),
  voiceSettings: z
    .intersection(
      VoiceSettingsSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Polly voice Amazon Lex uses for voice interaction with the user.',
        }),
    )
    .exactOptional(),
  intentsCount: z
    .intersection(
      ResourceCountSchema,
      z.any().meta({ description: 'The number of intents defined for the locale.' }),
    )
    .exactOptional(),
  slotTypesCount: z
    .intersection(
      ResourceCountSchema,
      z.any().meta({ description: 'The number of slot types defined for the locale.' }),
    )
    .exactOptional(),
  botLocaleStatus: z
    .intersection(
      BotLocaleStatusSchema,
      z
        .any()
        .meta({
          description:
            'The status of the bot. If the status is <code>Failed</code>, the reasons for the failure are listed in the <code>failureReasons</code> field.',
        }),
    )
    .exactOptional(),
  failureReasons: z
    .intersection(
      FailureReasonsSchema,
      z
        .any()
        .meta({
          description:
            'if <code>botLocaleStatus</code> is <code>Failed</code>, Amazon Lex explains why it failed to build the bot.',
        }),
    )
    .exactOptional(),
  creationDateTime: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'The date and time that the locale was created.' }),
    )
    .exactOptional(),
  lastUpdatedDateTime: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'The date and time that the locale was last updated.' }),
    )
    .exactOptional(),
  lastBuildSubmittedDateTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'The date and time that the locale was last submitted for building.',
        }),
    )
    .exactOptional(),
  botLocaleHistoryEvents: z
    .intersection(
      BotLocaleHistoryEventsListSchema,
      z
        .any()
        .meta({
          description:
            'History of changes, such as when a locale is used in an alias, that have taken place for the locale.',
        }),
    )
    .exactOptional(),
  recommendedActions: z
    .intersection(
      RecommendedActionsSchema,
      z
        .any()
        .meta({
          description:
            'Recommended actions to take to resolve an error in the <code>failureReasons</code> field.',
        }),
    )
    .exactOptional(),
})

export type DescribeBotLocaleResponse = z.infer<typeof DescribeBotLocaleResponseSchema>

export const BotRecommendationStatusSchema = z.enum([
  'Processing',
  'Deleting',
  'Deleted',
  'Downloading',
  'Updating',
  'Available',
  'Failed',
  'Stopping',
  'Stopped',
])

export type BotRecommendationStatus = z.infer<typeof BotRecommendationStatusSchema>

export const ObjectPrefixSchema = z
  .string()
  .regex(/^[\/]\?\+[a-zA-Z0-9!_.*'\(\)-]\+\(\/[a-zA-Z0-9!_.*'\(\)-]\+\)*$/)
  .min(1)

export type ObjectPrefix = z.infer<typeof ObjectPrefixSchema>

export const ObjectPrefixesSchema = z.array(ObjectPrefixSchema).min(1).max(2)

export type ObjectPrefixes = z.infer<typeof ObjectPrefixesSchema>

export const PathFormatSchema = z
  .object({
    objectPrefixes: z
      .intersection(
        ObjectPrefixesSchema,
        z
          .any()
          .meta({
            description:
              'A list of Amazon S3 prefixes that points to sub-folders in the Amazon S3 bucket. Specify this list if you only want Lex to read the files under this set of sub-folders.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The object that contains a path format that will be applied when Amazon Lex reads the transcript file in the bucket you provide. Specify this object if you only want Lex to read a subset of files in your Amazon S3 bucket.',
  })

export type PathFormat = z.infer<typeof PathFormatSchema>

export const TranscriptFormatSchema = z.literal('Lex')

export type TranscriptFormat = z.infer<typeof TranscriptFormatSchema>

export const DateRangeFilterSchema = z
  .object({
    startDateTime: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({ description: 'A timestamp indicating the start date for the date range filter.' }),
    ),
    endDateTime: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({ description: 'A timestamp indicating the end date for the date range filter.' }),
    ),
  })
  .meta({
    description:
      'The object used for specifying the data range that the customer wants Amazon Lex to read through in the input transcripts.',
  })

export type DateRangeFilter = z.infer<typeof DateRangeFilterSchema>

export const LexTranscriptFilterSchema = z
  .object({
    dateRangeFilter: z
      .intersection(
        DateRangeFilterSchema,
        z
          .any()
          .meta({
            description:
              'The object that contains a date range filter that will be applied to the transcript. Specify this object if you want Amazon Lex to only read the files that are within the date range.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The object that contains transcript filter details that are associated with a bot recommendation.',
  })

export type LexTranscriptFilter = z.infer<typeof LexTranscriptFilterSchema>

export const TranscriptFilterSchema = z
  .object({
    lexTranscriptFilter: z
      .intersection(
        LexTranscriptFilterSchema,
        z
          .any()
          .meta({
            description:
              'The object representing the filter that Amazon Lex will use to select the appropriate transcript when the transcript format is the Amazon Lex format.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The object representing the filter that Amazon Lex will use to select the appropriate transcript.',
  })

export type TranscriptFilter = z.infer<typeof TranscriptFilterSchema>

export const S3BucketTranscriptSourceSchema = z
  .object({
    s3BucketName: z.intersection(
      S3BucketNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the bucket containing the transcript and the associated metadata.',
        }),
    ),
    pathFormat: z
      .intersection(
        PathFormatSchema,
        z
          .any()
          .meta({
            description:
              'The object that contains a path format that will be applied when Amazon Lex reads the transcript file in the bucket you provide. Specify this object if you only want Lex to read a subset of files in your Amazon S3 bucket.',
          }),
      )
      .exactOptional(),
    transcriptFormat: z.intersection(
      TranscriptFormatSchema,
      z
        .any()
        .meta({
          description:
            'The format of the transcript content. Currently, Genie only supports the Amazon Lex transcript format.',
        }),
    ),
    transcriptFilter: z
      .intersection(
        TranscriptFilterSchema,
        z
          .any()
          .meta({
            description:
              'The object that contains the filter which will be applied when Amazon Lex reads through the Amazon S3 bucket. Specify this object if you want Amazon Lex to read only a subset of the Amazon S3 bucket based on the filter you provide.',
          }),
      )
      .exactOptional(),
    kmsKeyArn: z
      .intersection(
        KmsKeyArnSchema,
        z
          .any()
          .meta({
            description:
              'The ARN of the KMS key that customer use to encrypt their Amazon S3 bucket. Only use this field if your bucket is encrypted using a customer managed KMS key.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The object representing the Amazon S3 bucket containing the transcript, as well as the associated metadata.',
  })

export type S3BucketTranscriptSource = z.infer<typeof S3BucketTranscriptSourceSchema>

export const TranscriptSourceSettingSchema = z
  .object({
    s3BucketTranscriptSource: z
      .intersection(
        S3BucketTranscriptSourceSchema,
        z
          .any()
          .meta({
            description:
              'Indicates the setting of the Amazon S3 bucket where the transcript is stored.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Indicates the setting of the location where the transcript is stored.' })

export type TranscriptSourceSetting = z.infer<typeof TranscriptSourceSettingSchema>

export const FilePasswordSchema = z.string().min(0).max(1024)

export type FilePassword = z.infer<typeof FilePasswordSchema>

export const EncryptionSettingSchema = z
  .object({
    kmsKeyArn: z
      .intersection(
        KmsKeyArnSchema,
        z
          .any()
          .meta({
            description:
              'The KMS key ARN used to encrypt the metadata associated with the bot recommendation.',
          }),
      )
      .exactOptional(),
    botLocaleExportPassword: z
      .intersection(
        FilePasswordSchema,
        z
          .any()
          .meta({
            description: 'The password used to encrypt the recommended bot recommendation file.',
          }),
      )
      .exactOptional(),
    associatedTranscriptsPassword: z
      .intersection(
        FilePasswordSchema,
        z
          .any()
          .meta({ description: 'The password used to encrypt the associated transcript file.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The object representing the passwords that were used to encrypt the data related to the bot recommendation, as well as the KMS key ARN used to encrypt the associated metadata.',
  })

export type EncryptionSetting = z.infer<typeof EncryptionSettingSchema>

export const CountSchema = z.int()

export type Count = z.infer<typeof CountSchema>

export const IntentStatisticsSchema = z
  .object({
    discoveredIntentCount: z
      .intersection(
        CountSchema,
        z
          .any()
          .meta({
            description:
              'The number of recommended intents associated with the bot recommendation.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The object that contains the statistical summary of recommended intents associated with the bot recommendation.',
  })

export type IntentStatistics = z.infer<typeof IntentStatisticsSchema>

export const SlotTypeStatisticsSchema = z
  .object({
    discoveredSlotTypeCount: z
      .intersection(
        CountSchema,
        z
          .any()
          .meta({
            description:
              'The number of recommended slot types associated with the bot recommendation.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The object that contains the statistical summary of the recommended slot type associated with the bot recommendation.',
  })

export type SlotTypeStatistics = z.infer<typeof SlotTypeStatisticsSchema>

export const BotRecommendationResultStatisticsSchema = z
  .object({
    intents: z
      .intersection(
        IntentStatisticsSchema,
        z
          .any()
          .meta({
            description:
              'Statistical information about about the intents associated with the bot recommendation results.',
          }),
      )
      .exactOptional(),
    slotTypes: z
      .intersection(
        SlotTypeStatisticsSchema,
        z
          .any()
          .meta({
            description:
              'Statistical information about the slot types associated with the bot recommendation results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A statistical summary of the bot recommendation results.' })

export type BotRecommendationResultStatistics = z.infer<
  typeof BotRecommendationResultStatisticsSchema
>

export const BotRecommendationResultsSchema = z
  .object({
    botLocaleExportUrl: z
      .intersection(
        PresignedS3UrlSchema,
        z.any().meta({ description: 'The presigned URL link of the recommended bot definition.' }),
      )
      .exactOptional(),
    associatedTranscriptsUrl: z
      .intersection(
        PresignedS3UrlSchema,
        z.any().meta({ description: 'The presigned url link of the associated transcript.' }),
      )
      .exactOptional(),
    statistics: z
      .intersection(
        BotRecommendationResultStatisticsSchema,
        z.any().meta({ description: 'The statistical summary of the bot recommendation results.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The object representing the URL of the bot definition, the URL of the associated transcript, and a statistical summary of the bot recommendation results.',
  })

export type BotRecommendationResults = z.infer<typeof BotRecommendationResultsSchema>

export const DescribeBotRecommendationResponseSchema = z.object({
  botId: z
    .intersection(
      IdSchema,
      z
        .any()
        .meta({ description: 'The identifier of the bot associated with the bot recommendation.' }),
    )
    .exactOptional(),
  botVersion: z
    .intersection(
      DraftBotVersionSchema,
      z
        .any()
        .meta({ description: 'The version of the bot associated with the bot recommendation.' }),
    )
    .exactOptional(),
  localeId: z
    .intersection(
      LocaleIdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier of the language and locale of the bot recommendation to describe.',
        }),
    )
    .exactOptional(),
  botRecommendationStatus: z
    .intersection(
      BotRecommendationStatusSchema,
      z
        .any()
        .meta({
          description:
            'The status of the bot recommendation. If the status is Failed, then the reasons for the failure are listed in the failureReasons field. ',
        }),
    )
    .exactOptional(),
  botRecommendationId: z
    .intersection(
      IdSchema,
      z.any().meta({ description: 'The identifier of the bot recommendation being described.' }),
    )
    .exactOptional(),
  failureReasons: z
    .intersection(
      FailureReasonsSchema,
      z
        .any()
        .meta({ description: 'If botRecommendationStatus is Failed, Amazon Lex explains why.' }),
    )
    .exactOptional(),
  creationDateTime: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'The date and time that the bot recommendation was created.' }),
    )
    .exactOptional(),
  lastUpdatedDateTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({ description: 'The date and time that the bot recommendation was last updated.' }),
    )
    .exactOptional(),
  transcriptSourceSetting: z
    .intersection(
      TranscriptSourceSettingSchema,
      z
        .any()
        .meta({
          description:
            'The object representing the Amazon S3 bucket containing the transcript, as well as the associated metadata.',
        }),
    )
    .exactOptional(),
  encryptionSetting: z
    .intersection(
      EncryptionSettingSchema,
      z
        .any()
        .meta({
          description:
            'The object representing the passwords that were used to encrypt the data related to the bot recommendation results, as well as the KMS key ARN used to encrypt the associated metadata.',
        }),
    )
    .exactOptional(),
  botRecommendationResults: z
    .intersection(
      BotRecommendationResultsSchema,
      z
        .any()
        .meta({
          description:
            'The object representing the URL of the bot definition, the URL of the associated transcript and a statistical summary of the bot recommendation results.',
        }),
    )
    .exactOptional(),
})

export type DescribeBotRecommendationResponse = z.infer<
  typeof DescribeBotRecommendationResponseSchema
>

export const DescribeBotVersionResponseSchema = z.object({
  botId: z
    .intersection(
      IdSchema,
      z.any().meta({ description: 'The identifier of the bot that contains the version.' }),
    )
    .exactOptional(),
  botName: z
    .intersection(
      NameSchema,
      z.any().meta({ description: 'The name of the bot that contains the version.' }),
    )
    .exactOptional(),
  botVersion: z
    .intersection(
      NumericalBotVersionSchema,
      z.any().meta({ description: 'The version of the bot that was described.' }),
    )
    .exactOptional(),
  description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'The description specified for the bot.' }),
    )
    .exactOptional(),
  roleArn: z
    .intersection(
      RoleArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of an IAM role that has permission to access the bot version.',
        }),
    )
    .exactOptional(),
  dataPrivacy: z
    .intersection(
      DataPrivacySchema,
      z.any().meta({ description: 'Data privacy settings for the bot version.' }),
    )
    .exactOptional(),
  idleSessionTTLInSeconds: z
    .intersection(
      SessionTTLSchema,
      z
        .any()
        .meta({
          description:
            'The number of seconds that a session with the bot remains active before it is discarded by Amazon Lex.',
        }),
    )
    .exactOptional(),
  botStatus: z
    .intersection(
      BotStatusSchema,
      z
        .any()
        .meta({
          description:
            'The current status of the bot. When the status is <code>Available</code>, the bot version is ready for use.',
        }),
    )
    .exactOptional(),
  failureReasons: z
    .intersection(
      FailureReasonsSchema,
      z
        .any()
        .meta({
          description:
            "If the <code>botStatus</code> is <code>Failed</code>, this contains a list of reasons that the version couldn't be built.",
        }),
    )
    .exactOptional(),
  creationDateTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'A timestamp of the date and time that the bot version was created.',
        }),
    )
    .exactOptional(),
  parentBotNetworks: z
    .intersection(
      ParentBotNetworksSchema,
      z
        .any()
        .meta({
          description: 'A list of the networks to which the bot version you described belongs.',
        }),
    )
    .exactOptional(),
  botType: z
    .intersection(
      BotTypeSchema,
      z.any().meta({ description: 'The type of the bot in the version that was described.' }),
    )
    .exactOptional(),
  botMembers: z
    .intersection(
      BotMembersSchema,
      z
        .any()
        .meta({ description: 'The members of bot network in the version that was described.' }),
    )
    .exactOptional(),
})

export type DescribeBotVersionResponse = z.infer<typeof DescribeBotVersionResponseSchema>

export const DescribeCustomVocabularyMetadataResponseSchema = z.object({
  botId: z
    .intersection(
      IdSchema,
      z
        .any()
        .meta({ description: 'The identifier of the bot that contains the custom vocabulary.' }),
    )
    .exactOptional(),
  botVersion: z
    .intersection(
      BotVersionSchema,
      z
        .any()
        .meta({
          description: 'The version of the bot that contains the custom vocabulary to describe.',
        }),
    )
    .exactOptional(),
  localeId: z
    .intersection(
      LocaleIdSchema,
      z.any().meta({ description: 'The locale that contains the custom vocabulary to describe.' }),
    )
    .exactOptional(),
  customVocabularyStatus: z
    .intersection(
      CustomVocabularyStatusSchema,
      z
        .any()
        .meta({
          description:
            'The status of the custom vocabulary. If the status is <code>Ready</code> the custom vocabulary is ready to use.',
        }),
    )
    .exactOptional(),
  creationDateTime: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'The date and time that the custom vocabulary was created.' }),
    )
    .exactOptional(),
  lastUpdatedDateTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({ description: 'The date and time that the custom vocabulary was last updated.' }),
    )
    .exactOptional(),
})

export type DescribeCustomVocabularyMetadataResponse = z.infer<
  typeof DescribeCustomVocabularyMetadataResponseSchema
>

export const DescribeExportResponseSchema = z.object({
  exportId: z
    .intersection(
      IdSchema,
      z.any().meta({ description: 'The unique identifier of the described export.' }),
    )
    .exactOptional(),
  resourceSpecification: z
    .intersection(
      ExportResourceSpecificationSchema,
      z
        .any()
        .meta({
          description: 'The bot, bot ID, and optional locale ID of the exported bot or bot locale.',
        }),
    )
    .exactOptional(),
  fileFormat: z
    .intersection(
      ImportExportFileFormatSchema,
      z
        .any()
        .meta({ description: 'The file format used in the files that describe the resource. ' }),
    )
    .exactOptional(),
  exportStatus: z
    .intersection(
      ExportStatusSchema,
      z
        .any()
        .meta({
          description:
            'The status of the export. When the status is <code>Complete</code> the export archive file is available for download.',
        }),
    )
    .exactOptional(),
  failureReasons: z
    .intersection(
      FailureReasonsSchema,
      z
        .any()
        .meta({
          description:
            'If the <code>exportStatus</code> is failed, contains one or more reasons why the export could not be completed.',
        }),
    )
    .exactOptional(),
  downloadUrl: z
    .intersection(
      PresignedS3UrlSchema,
      z
        .any()
        .meta({
          description:
            'A pre-signed S3 URL that points to the bot or bot locale archive. The URL is only available for 5 minutes after calling the <code>DescribeExport</code> operation.',
        }),
    )
    .exactOptional(),
  creationDateTime: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'The date and time that the export was created.' }),
    )
    .exactOptional(),
  lastUpdatedDateTime: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'The last date and time that the export was updated.' }),
    )
    .exactOptional(),
})

export type DescribeExportResponse = z.infer<typeof DescribeExportResponseSchema>

export const BotImportSpecificationSchema = z
  .object({
    botName: z.intersection(
      NameSchema,
      z.any().meta({ description: 'The name that Amazon Lex should use for the bot.' }),
    ),
    roleArn: z.intersection(
      RoleArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the IAM role used to build and run the bot.',
        }),
    ),
    dataPrivacy: DataPrivacySchema,
    idleSessionTTLInSeconds: z
      .intersection(
        SessionTTLSchema,
        z
          .any()
          .meta({
            description:
              "<p>The time, in seconds, that Amazon Lex should keep information about a user's conversation with the bot. </p> <p>A user interaction remains active for the amount of time specified. If no conversation occurs during this time, the session expires and Amazon Lex deletes any data provided before the timeout.</p> <p>You can specify between 60 (1 minute) and 86,400 (24 hours) seconds.</p>",
          }),
      )
      .exactOptional(),
    botTags: z
      .intersection(
        TagMapSchema,
        z
          .any()
          .meta({
            description:
              "A list of tags to add to the bot. You can only add tags when you import a bot. You can't use the <code>UpdateBot</code> operation to update tags. To update tags, use the <code>TagResource</code> operation.",
          }),
      )
      .exactOptional(),
    testBotAliasTags: z
      .intersection(
        TagMapSchema,
        z
          .any()
          .meta({
            description:
              "A list of tags to add to the test alias for a bot. You can only add tags when you import a bot. You can't use the <code>UpdateAlias</code> operation to update tags. To update tags on the test alias, use the <code>TagResource</code> operation.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides the bot parameters required for importing a bot.' })

export type BotImportSpecification = z.infer<typeof BotImportSpecificationSchema>

export const BotLocaleImportSpecificationSchema = z
  .object({
    botId: z.intersection(
      IdSchema,
      z.any().meta({ description: 'The identifier of the bot to import the locale to.' }),
    ),
    botVersion: z.intersection(
      DraftBotVersionSchema,
      z
        .any()
        .meta({
          description:
            'The version of the bot to import the locale to. This can only be the <code>DRAFT</code> version of the bot.',
        }),
    ),
    localeId: z.intersection(
      LocaleIdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier of the language and locale that the bot will be used in. The string must match one of the supported locales. All of the intents, slot types, and slots used in the bot must have the same locale. For more information, see <a href="https://docs.aws.amazon.com/lexv2/latest/dg/how-languages.html">Supported languages</a>.',
        }),
    ),
    nluIntentConfidenceThreshold: z
      .intersection(
        ConfidenceThresholdSchema,
        z
          .any()
          .meta({
            description:
              '<p>Determines the threshold where Amazon Lex will insert the <code>AMAZON.FallbackIntent</code>, <code>AMAZON.KendraSearchIntent</code>, or both when returning alternative intents. <code>AMAZON.FallbackIntent</code> and <code>AMAZON.KendraSearchIntent</code> are only inserted if they are configured for the bot. </p> <p>For example, suppose a bot is configured with the confidence threshold of 0.80 and the <code>AMAZON.FallbackIntent</code>. Amazon Lex returns three alternative intents with the following confidence scores: IntentA (0.70), IntentB (0.60), IntentC (0.50). The response from the <code>PostText</code> operation would be:</p> <ul> <li> <p> <code>AMAZON.FallbackIntent</code> </p> </li> <li> <p> <code>IntentA</code> </p> </li> <li> <p> <code>IntentB</code> </p> </li> <li> <p> <code>IntentC</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    voiceSettings: VoiceSettingsSchema.exactOptional(),
  })
  .meta({ description: 'Provides the bot locale parameters required for importing a bot locale.' })

export type BotLocaleImportSpecification = z.infer<typeof BotLocaleImportSpecificationSchema>

export const CustomVocabularyImportSpecificationSchema = z
  .object({
    botId: z.intersection(
      IdSchema,
      z
        .any()
        .meta({ description: 'The identifier of the bot to import the custom vocabulary to.' }),
    ),
    botVersion: z.intersection(
      DraftBotVersionSchema,
      z.any().meta({ description: 'The version of the bot to import the custom vocabulary to.' }),
    ),
    localeId: z.intersection(
      LocaleIdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier of the local to import the custom vocabulary to. The value must be <code>en_GB</code>.',
        }),
    ),
  })
  .meta({ description: 'Provides the parameters required for importing a custom vocabulary.' })

export type CustomVocabularyImportSpecification = z.infer<
  typeof CustomVocabularyImportSpecificationSchema
>

export const ImportResourceSpecificationSchema = z
  .object({
    botImportSpecification: z
      .intersection(
        BotImportSpecificationSchema,
        z.any().meta({ description: 'Parameters for importing a bot.' }),
      )
      .exactOptional(),
    botLocaleImportSpecification: z
      .intersection(
        BotLocaleImportSpecificationSchema,
        z.any().meta({ description: 'Parameters for importing a bot locale.' }),
      )
      .exactOptional(),
    customVocabularyImportSpecification: CustomVocabularyImportSpecificationSchema.exactOptional(),
  })
  .meta({
    description:
      'Provides information about the bot or bot locale that you want to import. You can specify the <code>botImportSpecification</code> or the <code>botLocaleImportSpecification</code>, but not both.',
  })

export type ImportResourceSpecification = z.infer<typeof ImportResourceSpecificationSchema>

export const ImportedResourceIdSchema = z
  .string()
  .regex(/^([0-9a-zA-Z_])+$/)
  .min(5)
  .max(10)

export type ImportedResourceId = z.infer<typeof ImportedResourceIdSchema>

export const MergeStrategySchema = z.enum(['Overwrite', 'FailOnConflict', 'Append'])

export type MergeStrategy = z.infer<typeof MergeStrategySchema>

export const DescribeImportResponseSchema = z.object({
  importId: z
    .intersection(
      IdSchema,
      z.any().meta({ description: 'The unique identifier of the described import.' }),
    )
    .exactOptional(),
  resourceSpecification: z
    .intersection(
      ImportResourceSpecificationSchema,
      z
        .any()
        .meta({
          description: 'The specifications of the imported bot, bot locale, or custom vocabulary.',
        }),
    )
    .exactOptional(),
  importedResourceId: z
    .intersection(
      ImportedResourceIdSchema,
      z
        .any()
        .meta({
          description:
            'The unique identifier that Amazon Lex assigned to the resource created by the import.',
        }),
    )
    .exactOptional(),
  importedResourceName: z
    .intersection(NameSchema, z.any().meta({ description: 'The name of the imported resource.' }))
    .exactOptional(),
  mergeStrategy: z
    .intersection(
      MergeStrategySchema,
      z
        .any()
        .meta({
          description:
            'The strategy used when there was a name conflict between the imported resource and an existing resource. When the merge strategy is <code>FailOnConflict</code> existing resources are not overwritten and the import fails.',
        }),
    )
    .exactOptional(),
  importStatus: z
    .intersection(
      ImportStatusSchema,
      z
        .any()
        .meta({
          description:
            'The status of the import process. When the status is <code>Completed</code> the resource is imported and ready for use.',
        }),
    )
    .exactOptional(),
  failureReasons: z
    .intersection(
      FailureReasonsSchema,
      z
        .any()
        .meta({
          description:
            'If the <code>importStatus</code> field is <code>Failed</code>, this provides one or more reasons for the failure.',
        }),
    )
    .exactOptional(),
  creationDateTime: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'The date and time that the import was created.' }),
    )
    .exactOptional(),
  lastUpdatedDateTime: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'The date and time that the import was last updated.' }),
    )
    .exactOptional(),
})

export type DescribeImportResponse = z.infer<typeof DescribeImportResponseSchema>

export const PriorityValueSchema = z.int().min(0).max(100)

export type PriorityValue = z.infer<typeof PriorityValueSchema>

export const SlotPrioritySchema = z
  .object({
    priority: z.intersection(
      PriorityValueSchema,
      z.any().meta({ description: 'The priority that a slot should be elicited.' }),
    ),
    slotId: z.intersection(
      IdSchema,
      z.any().meta({ description: 'The unique identifier of the slot.' }),
    ),
  })
  .meta({
    description:
      'Sets the priority that Amazon Lex should use when eliciting slot values from a user.',
  })

export type SlotPriority = z.infer<typeof SlotPrioritySchema>

export const SlotPrioritiesListSchema = z.array(SlotPrioritySchema)

export type SlotPrioritiesList = z.infer<typeof SlotPrioritiesListSchema>

export const DescribeIntentResponseSchema = z.object({
  intentId: z
    .intersection(
      IdSchema,
      z
        .any()
        .meta({ description: 'The unique identifier assigned to the intent when it was created.' }),
    )
    .exactOptional(),
  intentName: z
    .intersection(NameSchema, z.any().meta({ description: 'The name specified for the intent.' }))
    .exactOptional(),
  description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'The description of the intent.' }),
    )
    .exactOptional(),
  parentIntentSignature: z
    .intersection(
      IntentSignatureSchema,
      z
        .any()
        .meta({
          description:
            'The identifier of the built-in intent that this intent is derived from, if any.',
        }),
    )
    .exactOptional(),
  sampleUtterances: z
    .intersection(
      SampleUtterancesListSchema,
      z.any().meta({ description: 'User utterances that trigger this intent.' }),
    )
    .exactOptional(),
  dialogCodeHook: z
    .intersection(
      DialogCodeHookSettingsSchema,
      z
        .any()
        .meta({
          description:
            'The Lambda function called during each turn of a conversation with the intent.',
        }),
    )
    .exactOptional(),
  fulfillmentCodeHook: z
    .intersection(
      FulfillmentCodeHookSettingsSchema,
      z
        .any()
        .meta({
          description:
            'The Lambda function called when the intent is complete and ready for fulfillment.',
        }),
    )
    .exactOptional(),
  slotPriorities: z
    .intersection(
      SlotPrioritiesListSchema,
      z
        .any()
        .meta({
          description:
            'The list that determines the priority that slots should be elicited from the user.',
        }),
    )
    .exactOptional(),
  intentConfirmationSetting: z
    .intersection(
      IntentConfirmationSettingSchema,
      z
        .any()
        .meta({
          description:
            'Prompts that Amazon Lex sends to the user to confirm completion of an intent.',
        }),
    )
    .exactOptional(),
  intentClosingSetting: z
    .intersection(
      IntentClosingSettingSchema,
      z
        .any()
        .meta({ description: 'The response that Amazon Lex sends to when the intent is closed.' }),
    )
    .exactOptional(),
  inputContexts: z
    .intersection(
      InputContextsListSchema,
      z
        .any()
        .meta({
          description:
            'A list of contexts that must be active for the intent to be considered for sending to the user.',
        }),
    )
    .exactOptional(),
  outputContexts: z
    .intersection(
      OutputContextsListSchema,
      z
        .any()
        .meta({
          description: 'A list of contexts that are activated when the intent is fulfilled.',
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
            'Configuration information required to use the <code>AMAZON.KendraSearchIntent</code> intent.',
        }),
    )
    .exactOptional(),
  botId: z
    .intersection(
      IdSchema,
      z.any().meta({ description: 'The identifier of the bot associated with the intent.' }),
    )
    .exactOptional(),
  botVersion: z
    .intersection(
      DraftBotVersionSchema,
      z.any().meta({ description: 'The version of the bot associated with the intent.' }),
    )
    .exactOptional(),
  localeId: z
    .intersection(
      LocaleIdSchema,
      z.any().meta({ description: 'The language and locale specified for the intent.' }),
    )
    .exactOptional(),
  creationDateTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({ description: 'A timestamp of the date and time that the intent was created.' }),
    )
    .exactOptional(),
  lastUpdatedDateTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'A timestamp of the date and time that the intent was last updated.',
        }),
    )
    .exactOptional(),
  initialResponseSetting: z
    .intersection(InitialResponseSettingSchema, z.any().meta({ description: '<p/>' }))
    .exactOptional(),
})

export type DescribeIntentResponse = z.infer<typeof DescribeIntentResponseSchema>

export const PolicySchema = z.string().min(2)

export type Policy = z.infer<typeof PolicySchema>

export const DescribeResourcePolicyResponseSchema = z.object({
  resourceArn: z
    .intersection(
      AmazonResourceNameSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the bot or bot alias that the resource policy is attached to.',
        }),
    )
    .exactOptional(),
  policy: z
    .intersection(
      PolicySchema,
      z
        .any()
        .meta({
          description:
            'The JSON structure that contains the resource policy. For more information about the contents of a JSON policy document, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies.html"> IAM JSON policy reference </a>.',
        }),
    )
    .exactOptional(),
  revisionId: z
    .intersection(
      RevisionIdSchema,
      z
        .any()
        .meta({
          description:
            'The current revision of the resource policy. Use the revision ID to make sure that you are updating the most current version of a resource policy when you add a policy statement to a resource, delete a resource, or update a resource.',
        }),
    )
    .exactOptional(),
})

export type DescribeResourcePolicyResponse = z.infer<typeof DescribeResourcePolicyResponseSchema>

export const DescribeSlotResponseSchema = z.object({
  slotId: z
    .intersection(
      IdSchema,
      z.any().meta({ description: 'The unique identifier generated for the slot.' }),
    )
    .exactOptional(),
  slotName: z
    .intersection(NameSchema, z.any().meta({ description: 'The name specified for the slot.' }))
    .exactOptional(),
  description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'The description specified for the slot.' }),
    )
    .exactOptional(),
  slotTypeId: z
    .intersection(
      BuiltInOrCustomSlotTypeIdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier of the slot type that determines the values entered into the slot.',
        }),
    )
    .exactOptional(),
  valueElicitationSetting: z
    .intersection(
      SlotValueElicitationSettingSchema,
      z.any().meta({ description: 'Prompts that Amazon Lex uses to elicit a value for the slot.' }),
    )
    .exactOptional(),
  obfuscationSetting: z
    .intersection(
      ObfuscationSettingSchema,
      z
        .any()
        .meta({
          description:
            'Whether slot values are shown in Amazon CloudWatch logs. If the value is <code>None</code>, the actual value of the slot is shown in logs.',
        }),
    )
    .exactOptional(),
  botId: z
    .intersection(
      IdSchema,
      z.any().meta({ description: 'The identifier of the bot associated with the slot.' }),
    )
    .exactOptional(),
  botVersion: z
    .intersection(
      BotVersionSchema,
      z.any().meta({ description: 'The version of the bot associated with the slot.' }),
    )
    .exactOptional(),
  localeId: z
    .intersection(
      LocaleIdSchema,
      z.any().meta({ description: 'The language and locale specified for the slot.' }),
    )
    .exactOptional(),
  intentId: z
    .intersection(
      IdSchema,
      z.any().meta({ description: 'The identifier of the intent associated with the slot.' }),
    )
    .exactOptional(),
  creationDateTime: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'A timestamp of the date and time that the slot was created.' }),
    )
    .exactOptional(),
  lastUpdatedDateTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({ description: 'A timestamp of the date and time that the slot was last updated.' }),
    )
    .exactOptional(),
  multipleValuesSetting: z
    .intersection(
      MultipleValuesSettingSchema,
      z
        .any()
        .meta({
          description:
            '<p>Indicates whether the slot accepts multiple values in a single utterance.</p> <p>If the <code>multipleValuesSetting</code> is not set, the default value is <code>false</code>.</p>',
        }),
    )
    .exactOptional(),
  subSlotSetting: z
    .intersection(
      SubSlotSettingSchema,
      z
        .any()
        .meta({
          description:
            'Specifications for the constituent sub slots and the expression for the composite slot.',
        }),
    )
    .exactOptional(),
})

export type DescribeSlotResponse = z.infer<typeof DescribeSlotResponseSchema>

export const DescribeSlotTypeResponseSchema = z.object({
  slotTypeId: z
    .intersection(
      IdSchema,
      z.any().meta({ description: 'The unique identifier for the slot type.' }),
    )
    .exactOptional(),
  slotTypeName: z
    .intersection(
      NameSchema,
      z.any().meta({ description: 'The name specified for the slot type.' }),
    )
    .exactOptional(),
  description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'The description specified for the slot type.' }),
    )
    .exactOptional(),
  slotTypeValues: z
    .intersection(
      SlotTypeValuesSchema,
      z
        .any()
        .meta({
          description:
            'The values that the slot type can take. Includes any synonyms for the slot type values.',
        }),
    )
    .exactOptional(),
  valueSelectionSetting: z
    .intersection(
      SlotValueSelectionSettingSchema,
      z
        .any()
        .meta({
          description:
            'The strategy that Amazon Lex uses to choose a value from a list of possible values.',
        }),
    )
    .exactOptional(),
  parentSlotTypeSignature: z
    .intersection(
      SlotTypeSignatureSchema,
      z.any().meta({ description: 'The built in slot type used as a parent to this slot type.' }),
    )
    .exactOptional(),
  botId: z
    .intersection(
      IdSchema,
      z.any().meta({ description: 'The identifier of the bot associated with the slot type.' }),
    )
    .exactOptional(),
  botVersion: z
    .intersection(
      BotVersionSchema,
      z.any().meta({ description: 'The version of the bot associated with the slot type.' }),
    )
    .exactOptional(),
  localeId: z
    .intersection(
      LocaleIdSchema,
      z.any().meta({ description: 'The language and locale specified for the slot type.' }),
    )
    .exactOptional(),
  creationDateTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({ description: 'A timestamp of the date and time that the slot type was created.' }),
    )
    .exactOptional(),
  lastUpdatedDateTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'A timestamp of the date and time that the slot type was last updated.',
        }),
    )
    .exactOptional(),
  externalSourceSetting: ExternalSourceSettingSchema.exactOptional(),
  compositeSlotTypeSetting: z
    .intersection(
      CompositeSlotTypeSettingSchema,
      z.any().meta({ description: 'Specifications for a composite slot type.' }),
    )
    .exactOptional(),
})

export type DescribeSlotTypeResponse = z.infer<typeof DescribeSlotTypeResponseSchema>

export const TimeDimensionSchema = z.enum(['Hours', 'Days', 'Weeks'])

export type TimeDimension = z.infer<typeof TimeDimensionSchema>

export const TimeValueSchema = z.int().min(1).max(24)

export type TimeValue = z.infer<typeof TimeValueSchema>

export const RelativeAggregationDurationSchema = z
  .object({
    timeDimension: z.intersection(
      TimeDimensionSchema,
      z
        .any()
        .meta({
          description: 'The type of time period that the <code>timeValue</code> field represents. ',
        }),
    ),
    timeValue: z.intersection(
      TimeValueSchema,
      z
        .any()
        .meta({
          description:
            '<p>The period of the time window to gather statistics for. The valid value depends on the setting of the <code>timeDimension</code> field.</p> <ul> <li> <p> <code>Hours</code> - 1/3/6/12/24</p> </li> <li> <p> <code>Days</code> - 3</p> </li> <li> <p> <code>Weeks</code> - 1/2</p> </li> </ul>',
        }),
    ),
  })
  .meta({
    description:
      '<p>Specifies the time window that utterance statistics are returned for. The time window is always relative to the last time that the that utterances were aggregated. For example, if the <code>ListAggregatedUtterances</code> operation is called at 1600, the time window is set to 1 hour, and the last refresh time was 1530, only utterances made between 1430 and 1530 are returned.</p> <p>You can choose the time window that statistics should be returned for.</p> <ul> <li> <p> <b>Hours</b> - You can request utterance statistics for 1, 3, 6, 12, or 24 hour time windows. Statistics are refreshed every half hour for 1 hour time windows, and hourly for the other time windows.</p> </li> <li> <p> <b>Days</b> - You can request utterance statistics for 3 days. Statistics are refreshed every 6 hours.</p> </li> <li> <p> <b>Weeks</b> - You can see statistics for one or two weeks. Statistics are refreshed every 12 hours for one week time windows, and once per day for two week time windows.</p> </li> </ul>',
  })

export type RelativeAggregationDuration = z.infer<typeof RelativeAggregationDurationSchema>

export const UtteranceAggregationDurationSchema = z
  .object({
    relativeAggregationDuration: z.intersection(
      RelativeAggregationDurationSchema,
      z.any().meta({ description: 'The desired time window for aggregating utterances. ' }),
    ),
  })
  .meta({
    description:
      'Provides parameters for setting the time window and duration for aggregating utterance data.',
  })

export type UtteranceAggregationDuration = z.infer<typeof UtteranceAggregationDurationSchema>

export const HitCountSchema = z.int()

export type HitCount = z.infer<typeof HitCountSchema>

export const MissedCountSchema = z.int()

export type MissedCount = z.infer<typeof MissedCountSchema>

export const AggregatedUtterancesSummarySchema = z
  .object({
    utterance: z
      .intersection(
        UtteranceSchema,
        z
          .any()
          .meta({
            description:
              'The text of the utterance. If the utterance was used with the <code>RecognizeUtterance</code> operation, the text is the transcription of the audio utterance.',
          }),
      )
      .exactOptional(),
    hitCount: z
      .intersection(
        HitCountSchema,
        z
          .any()
          .meta({
            description:
              'The number of times that the utterance was detected by Amazon Lex during the time period. When an utterance is detected, it activates an intent or a slot.',
          }),
      )
      .exactOptional(),
    missedCount: z
      .intersection(
        MissedCountSchema,
        z
          .any()
          .meta({
            description:
              "The number of times that the utterance was missed by Amazon Lex An utterance is missed when it doesn't activate an intent or slot.",
          }),
      )
      .exactOptional(),
    utteranceFirstRecordedInAggregationDuration: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The date and time that the utterance was first recorded in the time window for aggregation. An utterance may have been sent to Amazon Lex before that time, but only utterances within the time window are counted.',
          }),
      )
      .exactOptional(),
    utteranceLastRecordedInAggregationDuration: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The last date and time that an utterance was recorded in the time window for aggregation. An utterance may be sent to Amazon Lex after that time, but only utterances within the time window are counted.',
          }),
      )
      .exactOptional(),
    containsDataFromDeletedResources: z
      .intersection(
        BoxedBooleanSchema,
        z
          .any()
          .meta({
            description:
              'Aggregated utterance data may contain utterances from versions of your bot that have since been deleted. When the aggregated contains this kind of data, this field is set to true.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides summary information for aggregated utterances. The <code>ListAggregatedUtterances</code> operations combines all instances of the same utterance into a single aggregated summary.',
  })

export type AggregatedUtterancesSummary = z.infer<typeof AggregatedUtterancesSummarySchema>

export const AggregatedUtterancesSummaryListSchema = z.array(AggregatedUtterancesSummarySchema)

export type AggregatedUtterancesSummaryList = z.infer<typeof AggregatedUtterancesSummaryListSchema>

export const NextTokenSchema = z.string()

export type NextToken = z.infer<typeof NextTokenSchema>

export const ListAggregatedUtterancesResponseSchema = z.object({
  botId: z
    .intersection(
      IdSchema,
      z.any().meta({ description: 'The identifier of the bot that contains the utterances.' }),
    )
    .exactOptional(),
  botAliasId: z
    .intersection(
      BotAliasIdSchema,
      z
        .any()
        .meta({
          description:
            "The identifier of the bot alias that contains the utterances. If you specified the bot version, the bot alias ID isn't returned.",
        }),
    )
    .exactOptional(),
  botVersion: z
    .intersection(
      BotVersionSchema,
      z
        .any()
        .meta({
          description:
            "The identifier of the bot version that contains the utterances. If you specified the bot alias, the bot version isn't returned.",
        }),
    )
    .exactOptional(),
  localeId: z
    .intersection(
      LocaleIdSchema,
      z
        .any()
        .meta({
          description: 'The identifier of the language and locale that the utterances are in.',
        }),
    )
    .exactOptional(),
  aggregationDuration: z
    .intersection(
      UtteranceAggregationDurationSchema,
      z.any().meta({ description: 'The time period used to aggregate the utterance data.' }),
    )
    .exactOptional(),
  aggregationWindowStartTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The date and time that the aggregation window begins. Only data collected after this time is returned in the results.',
        }),
    )
    .exactOptional(),
  aggregationWindowEndTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The date and time that the aggregation window ends. Only data collected between the start time and the end time are returned in the results. ',
        }),
    )
    .exactOptional(),
  aggregationLastRefreshedDateTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            '<p>The last date and time that the aggregated data was collected. The time period depends on the length of the aggregation window.</p> <ul> <li> <p> <b>Hours</b> - for 1 hour time window, every half hour; otherwise every hour.</p> </li> <li> <p> <b>Days</b> - every 6 hours</p> </li> <li> <p> <b>Weeks</b> - for a one week time window, every 12 hours; otherwise, every day</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  aggregatedUtterancesSummaries: z
    .intersection(
      AggregatedUtterancesSummaryListSchema,
      z
        .any()
        .meta({
          description:
            'Summaries of the aggregated utterance data. Each response contains information about the number of times that the utterance was seen during the time period, whether it was detected or missed, and when it was seen during the time period.',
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
            'A token that indicates whether there are more results to return in a response to the <code>ListAggregatedUtterances</code> operation. If the <code>nextToken</code> field is present, you send the contents as the <code>nextToken</code> parameter of a <code>ListAggregatedUtterances</code> operation request to get the next page of results.',
        }),
    )
    .exactOptional(),
})

export type ListAggregatedUtterancesResponse = z.infer<
  typeof ListAggregatedUtterancesResponseSchema
>

export const AggregatedUtterancesSortAttributeSchema = z.enum(['HitCount', 'MissedCount'])

export type AggregatedUtterancesSortAttribute = z.infer<
  typeof AggregatedUtterancesSortAttributeSchema
>

export const SortOrderSchema = z.enum(['Ascending', 'Descending'])

export type SortOrder = z.infer<typeof SortOrderSchema>

export const AggregatedUtterancesFilterNameSchema = z.literal('Utterance')

export type AggregatedUtterancesFilterName = z.infer<typeof AggregatedUtterancesFilterNameSchema>

export const FilterValueSchema = z
  .string()
  .regex(/^[0-9a-zA-Z_()\s-]+$/)
  .min(1)
  .max(100)

export type FilterValue = z.infer<typeof FilterValueSchema>

export const FilterValuesSchema = z.array(FilterValueSchema).length(1)

export type FilterValues = z.infer<typeof FilterValuesSchema>

export const AggregatedUtterancesFilterOperatorSchema = z.enum(['CO', 'EQ'])

export type AggregatedUtterancesFilterOperator = z.infer<
  typeof AggregatedUtterancesFilterOperatorSchema
>

export const AggregatedUtterancesFilterSchema = z
  .object({
    name: z.intersection(
      AggregatedUtterancesFilterNameSchema,
      z.any().meta({ description: 'The name of the field to filter the utterance list.' }),
    ),
    values: z.intersection(
      FilterValuesSchema,
      z.any().meta({ description: 'The value to use for filtering the list of bots.' }),
    ),
    operator: z.intersection(
      AggregatedUtterancesFilterOperatorSchema,
      z
        .any()
        .meta({
          description:
            'The operator to use for the filter. Specify <code>EQ</code> when the <code>ListAggregatedUtterances</code> operation should return only utterances that equal the specified value. Specify <code>CO</code> when the <code>ListAggregatedUtterances</code> operation should return utterances that contain the specified value.',
        }),
    ),
  })
  .meta({
    description:
      'Filters responses returned by the <code>ListAggregatedUtterances</code> operation.',
  })

export type AggregatedUtterancesFilter = z.infer<typeof AggregatedUtterancesFilterSchema>

export const BotAliasSummarySchema = z
  .object({
    botAliasId: z
      .intersection(
        BotAliasIdSchema,
        z
          .any()
          .meta({
            description:
              'The unique identifier assigned to the bot alias. You can use this ID to get detailed information about the alias using the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_DescribeBotAlias.html">DescribeBotAlias</a> operation.',
          }),
      )
      .exactOptional(),
    botAliasName: z
      .intersection(NameSchema, z.any().meta({ description: 'The name of the bot alias.' }))
      .exactOptional(),
    description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'The description of the bot alias.' }),
      )
      .exactOptional(),
    botVersion: z
      .intersection(
        BotVersionSchema,
        z.any().meta({ description: 'The version of the bot that the bot alias references.' }),
      )
      .exactOptional(),
    botAliasStatus: z
      .intersection(
        BotAliasStatusSchema,
        z
          .any()
          .meta({
            description:
              'The current state of the bot alias. If the status is <code>Available</code>, the alias is ready for use.',
          }),
      )
      .exactOptional(),
    creationDateTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: 'A timestamp of the date and time that the bot alias was created.',
          }),
      )
      .exactOptional(),
    lastUpdatedDateTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: 'A timestamp of the date and time that the bot alias was last updated.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Summary information about bot aliases returned from the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_ListBotAliases.html">ListBotAliases</a> operation.',
  })

export type BotAliasSummary = z.infer<typeof BotAliasSummarySchema>

export const BotAliasSummaryListSchema = z.array(BotAliasSummarySchema)

export type BotAliasSummaryList = z.infer<typeof BotAliasSummaryListSchema>

export const ListBotAliasesResponseSchema = z.object({
  botAliasSummaries: z
    .intersection(
      BotAliasSummaryListSchema,
      z
        .any()
        .meta({
          description:
            'Summary information for the bot aliases that meet the filter criteria specified in the request. The length of the list is specified in the <code>maxResults</code> parameter of the request. If there are more aliases available, the <code>nextToken</code> field contains a token to get the next page of results.',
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
            'A token that indicates whether there are more results to return in a response to the <code>ListBotAliases</code> operation. If the <code>nextToken</code> field is present, you send the contents as the <code>nextToken</code> parameter of a <code>ListBotAliases</code> operation request to get the next page of results.',
        }),
    )
    .exactOptional(),
  botId: z
    .intersection(
      IdSchema,
      z.any().meta({ description: 'The identifier of the bot associated with the aliases.' }),
    )
    .exactOptional(),
})

export type ListBotAliasesResponse = z.infer<typeof ListBotAliasesResponseSchema>

export const BotLocaleSummarySchema = z
  .object({
    localeId: z
      .intersection(
        LocaleIdSchema,
        z.any().meta({ description: 'The language and locale of the bot locale.' }),
      )
      .exactOptional(),
    localeName: z
      .intersection(LocaleNameSchema, z.any().meta({ description: 'The name of the bot locale.' }))
      .exactOptional(),
    description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'The description of the bot locale.' }),
      )
      .exactOptional(),
    botLocaleStatus: z
      .intersection(
        BotLocaleStatusSchema,
        z
          .any()
          .meta({
            description:
              'The current status of the bot locale. When the status is <code>Built</code> the locale is ready for use.',
          }),
      )
      .exactOptional(),
    lastUpdatedDateTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: 'A timestamp of the date and time that the bot locale was last updated.',
          }),
      )
      .exactOptional(),
    lastBuildSubmittedDateTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: 'A timestamp of the date and time that the bot locale was last built.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Summary information about bot locales returned by the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_ListBotLocales.html">ListBotLocales</a> operation.',
  })

export type BotLocaleSummary = z.infer<typeof BotLocaleSummarySchema>

export const BotLocaleSummaryListSchema = z.array(BotLocaleSummarySchema)

export type BotLocaleSummaryList = z.infer<typeof BotLocaleSummaryListSchema>

export const ListBotLocalesResponseSchema = z.object({
  botId: z
    .intersection(
      IdSchema,
      z.any().meta({ description: 'The identifier of the bot to list locales for.' }),
    )
    .exactOptional(),
  botVersion: z
    .intersection(BotVersionSchema, z.any().meta({ description: 'The version of the bot.' }))
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token that indicates whether there are more results to return in a response to the <code>ListBotLocales</code> operation. If the <code>nextToken</code> field is present, you send the contents as the <code>nextToken</code> parameter of a <code>ListBotLocales</code> operation request to get the next page of results.',
        }),
    )
    .exactOptional(),
  botLocaleSummaries: z
    .intersection(
      BotLocaleSummaryListSchema,
      z
        .any()
        .meta({
          description:
            'Summary information for the locales that meet the filter criteria specified in the request. The length of the list is specified in the <code>maxResults</code> parameter of the request. If there are more locales available, the <code>nextToken</code> field contains a token to get the next page of results.',
        }),
    )
    .exactOptional(),
})

export type ListBotLocalesResponse = z.infer<typeof ListBotLocalesResponseSchema>

export const BotLocaleSortAttributeSchema = z.literal('BotLocaleName')

export type BotLocaleSortAttribute = z.infer<typeof BotLocaleSortAttributeSchema>

export const BotLocaleFilterNameSchema = z.literal('BotLocaleName')

export type BotLocaleFilterName = z.infer<typeof BotLocaleFilterNameSchema>

export const BotLocaleFilterOperatorSchema = z.enum(['CO', 'EQ'])

export type BotLocaleFilterOperator = z.infer<typeof BotLocaleFilterOperatorSchema>

export const BotLocaleFilterSchema = z
  .object({
    name: z.intersection(
      BotLocaleFilterNameSchema,
      z.any().meta({ description: 'The name of the field to filter the list of bots.' }),
    ),
    values: z.intersection(
      FilterValuesSchema,
      z.any().meta({ description: 'The value to use for filtering the list of bots.' }),
    ),
    operator: z.intersection(
      BotLocaleFilterOperatorSchema,
      z
        .any()
        .meta({
          description:
            'The operator to use for the filter. Specify <code>EQ</code> when the <code>ListBotLocales</code> operation should return only aliases that equal the specified value. Specify <code>CO</code> when the <code>ListBotLocales</code> operation should return aliases that contain the specified value.',
        }),
    ),
  })
  .meta({ description: 'Filters responses returned by the <code>ListBotLocales</code> operation.' })

export type BotLocaleFilter = z.infer<typeof BotLocaleFilterSchema>

export const BotRecommendationSummarySchema = z
  .object({
    botRecommendationStatus: z.intersection(
      BotRecommendationStatusSchema,
      z
        .any()
        .meta({
          description:
            '<p>The status of the bot recommendation.</p> <p>If the status is Failed, then the reasons for the failure are listed in the failureReasons field. </p>',
        }),
    ),
    botRecommendationId: z.intersection(
      IdSchema,
      z
        .any()
        .meta({ description: 'The unique identifier of the bot recommendation to be updated.' }),
    ),
    creationDateTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'A timestamp of the date and time that the bot recommendation was created.',
          }),
      )
      .exactOptional(),
    lastUpdatedDateTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'A timestamp of the date and time that the bot recommendation was last updated.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A summary of the bot recommendation.' })

export type BotRecommendationSummary = z.infer<typeof BotRecommendationSummarySchema>

export const BotRecommendationSummaryListSchema = z.array(BotRecommendationSummarySchema)

export type BotRecommendationSummaryList = z.infer<typeof BotRecommendationSummaryListSchema>

export const ListBotRecommendationsResponseSchema = z.object({
  botId: z
    .intersection(
      IdSchema,
      z
        .any()
        .meta({
          description:
            'The unique identifier of the bot that contains the bot recommendation list.',
        }),
    )
    .exactOptional(),
  botVersion: z
    .intersection(
      DraftBotVersionSchema,
      z
        .any()
        .meta({ description: 'The version of the bot that contains the bot recommendation list.' }),
    )
    .exactOptional(),
  localeId: z
    .intersection(
      LocaleIdSchema,
      z
        .any()
        .meta({
          description: 'The identifier of the language and locale of the bot recommendation list.',
        }),
    )
    .exactOptional(),
  botRecommendationSummaries: z
    .intersection(
      BotRecommendationSummaryListSchema,
      z
        .any()
        .meta({
          description:
            'Summary information for the bot recommendations that meet the filter specified in this request. The length of the list is specified in the maxResults parameter of the request. If there are more bot recommendations available, the nextToken field contains a token to get the next page of results.',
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
            'A token that indicates whether there are more results to return in a response to the ListBotRecommendations operation. If the nextToken field is present, you send the contents as the nextToken parameter of a ListBotRecommendations operation request to get the next page of results. ',
        }),
    )
    .exactOptional(),
})

export type ListBotRecommendationsResponse = z.infer<typeof ListBotRecommendationsResponseSchema>

export const BotVersionSummarySchema = z
  .object({
    botName: z
      .intersection(
        NameSchema,
        z.any().meta({ description: 'The name of the bot associated with the version.' }),
      )
      .exactOptional(),
    botVersion: z
      .intersection(
        BotVersionSchema,
        z
          .any()
          .meta({
            description:
              'The numeric version of the bot, or <code>DRAFT</code> to indicate that this is the version of the bot that can be updated..',
          }),
      )
      .exactOptional(),
    description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'The description of the version.' }),
      )
      .exactOptional(),
    botStatus: z
      .intersection(
        BotStatusSchema,
        z
          .any()
          .meta({
            description:
              'The status of the bot. When the status is available, the version of the bot is ready for use.',
          }),
      )
      .exactOptional(),
    creationDateTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({ description: 'A timestamp of the date and time that the version was created.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Summary information about a bot version returned by the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_ListBotVersions.html">ListBotVersions</a> operation.',
  })

export type BotVersionSummary = z.infer<typeof BotVersionSummarySchema>

export const BotVersionSummaryListSchema = z.array(BotVersionSummarySchema)

export type BotVersionSummaryList = z.infer<typeof BotVersionSummaryListSchema>

export const ListBotVersionsResponseSchema = z.object({
  botId: z
    .intersection(
      IdSchema,
      z.any().meta({ description: 'The identifier of the bot to list versions for.' }),
    )
    .exactOptional(),
  botVersionSummaries: z
    .intersection(
      BotVersionSummaryListSchema,
      z
        .any()
        .meta({
          description:
            'Summary information for the bot versions that meet the filter criteria specified in the request. The length of the list is specified in the <code>maxResults</code> parameter of the request. If there are more versions available, the <code>nextToken</code> field contains a token to get the next page of results.',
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
            'A token that indicates whether there are more results to return in a response to the <code>ListBotVersions</code> operation. If the <code>nextToken</code> field is present, you send the contents as the <code>nextToken</code> parameter of a <code>ListBotAliases</code> operation request to get the next page of results.',
        }),
    )
    .exactOptional(),
})

export type ListBotVersionsResponse = z.infer<typeof ListBotVersionsResponseSchema>

export const BotVersionSortAttributeSchema = z.literal('BotVersion')

export type BotVersionSortAttribute = z.infer<typeof BotVersionSortAttributeSchema>

export const BotSummarySchema = z
  .object({
    botId: z
      .intersection(
        IdSchema,
        z
          .any()
          .meta({
            description:
              'The unique identifier assigned to the bot. Use this ID to get detailed information about the bot with the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_DescribeBot.html">DescribeBot</a> operation.',
          }),
      )
      .exactOptional(),
    botName: z
      .intersection(NameSchema, z.any().meta({ description: 'The name of the bot.' }))
      .exactOptional(),
    description: z
      .intersection(DescriptionSchema, z.any().meta({ description: 'The description of the bot.' }))
      .exactOptional(),
    botStatus: z
      .intersection(
        BotStatusSchema,
        z
          .any()
          .meta({
            description:
              'The current status of the bot. When the status is <code>Available</code> the bot is ready for use.',
          }),
      )
      .exactOptional(),
    latestBotVersion: z
      .intersection(
        NumericalBotVersionSchema,
        z.any().meta({ description: 'The latest numerical version in use for the bot.' }),
      )
      .exactOptional(),
    lastUpdatedDateTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date and time that the bot was last updated.' }),
      )
      .exactOptional(),
    botType: z
      .intersection(BotTypeSchema, z.any().meta({ description: 'The type of the bot.' }))
      .exactOptional(),
  })
  .meta({
    description:
      'Summary information about a bot returned by the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_ListBots.html">ListBots</a> operation.',
  })

export type BotSummary = z.infer<typeof BotSummarySchema>

export const BotSummaryListSchema = z.array(BotSummarySchema)

export type BotSummaryList = z.infer<typeof BotSummaryListSchema>

export const ListBotsResponseSchema = z.object({
  botSummaries: z
    .intersection(
      BotSummaryListSchema,
      z
        .any()
        .meta({
          description:
            'Summary information for the bots that meet the filter criteria specified in the request. The length of the list is specified in the <code>maxResults</code> parameter of the request. If there are more bots available, the <code>nextToken</code> field contains a token to the next page of results.',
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
            'A token that indicates whether there are more results to return in a response to the <code>ListBots</code> operation. If the <code>nextToken</code> field is present, you send the contents as the <code>nextToken</code> parameter of a <code>ListBots</code> operation request to get the next page of results.',
        }),
    )
    .exactOptional(),
})

export type ListBotsResponse = z.infer<typeof ListBotsResponseSchema>

export const BotSortAttributeSchema = z.literal('BotName')

export type BotSortAttribute = z.infer<typeof BotSortAttributeSchema>

export const BotFilterNameSchema = z.enum(['BotName', 'BotType'])

export type BotFilterName = z.infer<typeof BotFilterNameSchema>

export const BotFilterOperatorSchema = z.enum(['CO', 'EQ', 'NE'])

export type BotFilterOperator = z.infer<typeof BotFilterOperatorSchema>

export const BotFilterSchema = z
  .object({
    name: z.intersection(
      BotFilterNameSchema,
      z.any().meta({ description: 'The name of the field to filter the list of bots.' }),
    ),
    values: z.intersection(
      FilterValuesSchema,
      z.any().meta({ description: 'The value to use for filtering the list of bots.' }),
    ),
    operator: z.intersection(
      BotFilterOperatorSchema,
      z
        .any()
        .meta({
          description:
            'The operator to use for the filter. Specify <code>EQ</code> when the <code>ListBots</code> operation should return only aliases that equal the specified value. Specify <code>CO</code> when the <code>ListBots</code> operation should return aliases that contain the specified value.',
        }),
    ),
  })
  .meta({ description: 'Filters the responses returned by the <code>ListBots</code> operation.' })

export type BotFilter = z.infer<typeof BotFilterSchema>

export const BuiltInIntentSummarySchema = z
  .object({
    intentSignature: z
      .intersection(
        IntentSignatureSchema,
        z
          .any()
          .meta({
            description:
              'The signature of the built-in intent. Use this to specify the parent intent of a derived intent.',
          }),
      )
      .exactOptional(),
    description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'The description of the intent.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides summary information about a built-in intent for the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_ListBuiltInIntents.html"> ListBuiltInIntents </a> operation.',
  })

export type BuiltInIntentSummary = z.infer<typeof BuiltInIntentSummarySchema>

export const BuiltInIntentSummaryListSchema = z.array(BuiltInIntentSummarySchema)

export type BuiltInIntentSummaryList = z.infer<typeof BuiltInIntentSummaryListSchema>

export const ListBuiltInIntentsResponseSchema = z.object({
  builtInIntentSummaries: z
    .intersection(
      BuiltInIntentSummaryListSchema,
      z
        .any()
        .meta({
          description:
            'Summary information for the built-in intents that meet the filter criteria specified in the request. The length of the list is specified in the <code>maxResults</code> parameter of the request. If there are more intents available, the <code>nextToken</code> field contains a token to get the next page of results.',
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
            'A token that indicates whether there are more results to return in a response to the <code>ListBuiltInIntents</code> operation. If the <code>nextToken</code> field is present, you send the contents as the <code>nextToken</code> parameter of a <code>ListBotAliases</code> operation request to get the next page of results.',
        }),
    )
    .exactOptional(),
  localeId: z
    .intersection(
      LocaleIdSchema,
      z.any().meta({ description: 'The language and locale of the intents in the list.' }),
    )
    .exactOptional(),
})

export type ListBuiltInIntentsResponse = z.infer<typeof ListBuiltInIntentsResponseSchema>

export const BuiltInIntentSortAttributeSchema = z.literal('IntentSignature')

export type BuiltInIntentSortAttribute = z.infer<typeof BuiltInIntentSortAttributeSchema>

export const BuiltInSlotTypeSummarySchema = z
  .object({
    slotTypeSignature: z
      .intersection(
        SlotTypeSignatureSchema,
        z
          .any()
          .meta({
            description:
              'The signature of the built-in slot type. Use this to specify the parent slot type of a derived slot type.',
          }),
      )
      .exactOptional(),
    description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'The description of the built-in slot type.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides summary information about a built-in slot type for the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_ListBuiltInSlotTypes.html"> ListBuiltInSlotTypes </a> operation.',
  })

export type BuiltInSlotTypeSummary = z.infer<typeof BuiltInSlotTypeSummarySchema>

export const BuiltInSlotTypeSummaryListSchema = z.array(BuiltInSlotTypeSummarySchema)

export type BuiltInSlotTypeSummaryList = z.infer<typeof BuiltInSlotTypeSummaryListSchema>

export const ListBuiltInSlotTypesResponseSchema = z.object({
  builtInSlotTypeSummaries: z
    .intersection(
      BuiltInSlotTypeSummaryListSchema,
      z
        .any()
        .meta({
          description:
            'Summary information for the built-in slot types that meet the filter criteria specified in the request. The length of the list is specified in the <code>maxResults</code> parameter of the request. If there are more slot types available, the <code>nextToken</code> field contains a token to get the next page of results.',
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
            'A token that indicates whether there are more results to return in a response to the <code>ListBuiltInSlotTypes</code> operation. If the <code>nextToken</code> field is present, you send the contents as the <code>nextToken</code> parameter of a <code>LIstBuiltInSlotTypes</code> operation request to get the next page of results.',
        }),
    )
    .exactOptional(),
  localeId: z
    .intersection(
      LocaleIdSchema,
      z.any().meta({ description: 'The language and locale of the slot types in the list.' }),
    )
    .exactOptional(),
})

export type ListBuiltInSlotTypesResponse = z.infer<typeof ListBuiltInSlotTypesResponseSchema>

export const BuiltInSlotTypeSortAttributeSchema = z.literal('SlotTypeSignature')

export type BuiltInSlotTypeSortAttribute = z.infer<typeof BuiltInSlotTypeSortAttributeSchema>

export const ListCustomVocabularyItemsResponseSchema = z.object({
  botId: z
    .intersection(
      IdSchema,
      z
        .any()
        .meta({ description: 'The identifier of the bot associated with this custom vocabulary.' }),
    )
    .exactOptional(),
  botVersion: z
    .intersection(
      BotVersionSchema,
      z
        .any()
        .meta({
          description:
            'The identifier of the version of the bot associated with this custom vocabulary.',
        }),
    )
    .exactOptional(),
  localeId: z
    .intersection(
      LocaleIdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier of the language and locale where this custom vocabulary is used. The string must match one of the supported locales. For more information, see <a href="https://docs.aws.amazon.com/lexv2/latest/dg/how-languages.html"> Supported Languages </a>.',
        }),
    )
    .exactOptional(),
  customVocabularyItems: z
    .intersection(
      CustomVocabularyItemsSchema,
      z
        .any()
        .meta({
          description: 'The custom vocabulary items from the list custom vocabulary response.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({ description: 'The nextToken identifier to the list custom vocabulary response.' }),
    )
    .exactOptional(),
})

export type ListCustomVocabularyItemsResponse = z.infer<
  typeof ListCustomVocabularyItemsResponseSchema
>

export const ExportSummarySchema = z
  .object({
    exportId: z
      .intersection(
        IdSchema,
        z
          .any()
          .meta({ description: 'The unique identifier that Amazon Lex assigned to the export.' }),
      )
      .exactOptional(),
    resourceSpecification: z
      .intersection(
        ExportResourceSpecificationSchema,
        z.any().meta({ description: 'Information about the bot or bot locale that was exported.' }),
      )
      .exactOptional(),
    fileFormat: z
      .intersection(
        ImportExportFileFormatSchema,
        z.any().meta({ description: 'The file format used in the export files.' }),
      )
      .exactOptional(),
    exportStatus: z
      .intersection(
        ExportStatusSchema,
        z
          .any()
          .meta({
            description:
              'The status of the export. When the status is <code>Completed</code> the export is ready to download.',
          }),
      )
      .exactOptional(),
    creationDateTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date and time that the export was created.' }),
      )
      .exactOptional(),
    lastUpdatedDateTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date and time that the export was last updated.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides summary information about an export in an export list. ' })

export type ExportSummary = z.infer<typeof ExportSummarySchema>

export const ExportSummaryListSchema = z.array(ExportSummarySchema)

export type ExportSummaryList = z.infer<typeof ExportSummaryListSchema>

export const ListExportsResponseSchema = z.object({
  botId: z
    .intersection(
      IdSchema,
      z.any().meta({ description: 'The unique identifier assigned to the bot by Amazon Lex.' }),
    )
    .exactOptional(),
  botVersion: z
    .intersection(
      BotVersionSchema,
      z.any().meta({ description: 'The version of the bot that was exported.' }),
    )
    .exactOptional(),
  exportSummaries: z
    .intersection(
      ExportSummaryListSchema,
      z
        .any()
        .meta({
          description:
            'Summary information for the exports that meet the filter criteria specified in the request. The length of the list is specified in the <code>maxResults</code> parameter. If there are more exports available, the <code>nextToken</code> field contains a token to get the next page of results.',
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
            'A token that indicates whether there are more results to return in a response to the <code>ListExports</code> operation. If the <code>nextToken</code> field is present, you send the contents as the <code>nextToken</code> parameter of a <code>ListExports</code> operation request to get the next page of results.',
        }),
    )
    .exactOptional(),
  localeId: z
    .intersection(
      LocaleIdSchema,
      z.any().meta({ description: 'The locale specified in the request.' }),
    )
    .exactOptional(),
})

export type ListExportsResponse = z.infer<typeof ListExportsResponseSchema>

export const ExportSortAttributeSchema = z.literal('LastUpdatedDateTime')

export type ExportSortAttribute = z.infer<typeof ExportSortAttributeSchema>

export const ExportFilterNameSchema = z.literal('ExportResourceType')

export type ExportFilterName = z.infer<typeof ExportFilterNameSchema>

export const ExportFilterOperatorSchema = z.enum(['CO', 'EQ'])

export type ExportFilterOperator = z.infer<typeof ExportFilterOperatorSchema>

export const ExportFilterSchema = z
  .object({
    name: z.intersection(
      ExportFilterNameSchema,
      z.any().meta({ description: 'The name of the field to use for filtering.' }),
    ),
    values: z.intersection(
      FilterValuesSchema,
      z
        .any()
        .meta({
          description:
            'The values to use to filter the response. The values must be <code>Bot</code>, <code>BotLocale</code>, or <code>CustomVocabulary</code>.',
        }),
    ),
    operator: z.intersection(
      ExportFilterOperatorSchema,
      z
        .any()
        .meta({
          description:
            'The operator to use for the filter. Specify EQ when the <code>ListExports</code> operation should return only resource types that equal the specified value. Specify CO when the <code>ListExports</code> operation should return resource types that contain the specified value.',
        }),
    ),
  })
  .meta({
    description:
      'Filters the response form the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_ListExports.html">ListExports</a> operation',
  })

export type ExportFilter = z.infer<typeof ExportFilterSchema>

export const ImportResourceTypeSchema = z.enum(['Bot', 'BotLocale', 'CustomVocabulary'])

export type ImportResourceType = z.infer<typeof ImportResourceTypeSchema>

export const ImportSummarySchema = z
  .object({
    importId: z
      .intersection(
        IdSchema,
        z
          .any()
          .meta({ description: 'The unique identifier that Amazon Lex assigned to the import.' }),
      )
      .exactOptional(),
    importedResourceId: z
      .intersection(
        ImportedResourceIdSchema,
        z
          .any()
          .meta({
            description: 'The unique identifier that Amazon Lex assigned to the imported resource.',
          }),
      )
      .exactOptional(),
    importedResourceName: z
      .intersection(
        NameSchema,
        z.any().meta({ description: 'The name that you gave the imported resource.' }),
      )
      .exactOptional(),
    importStatus: z
      .intersection(
        ImportStatusSchema,
        z
          .any()
          .meta({
            description:
              'The status of the resource. When the status is <code>Completed</code> the resource is ready to build.',
          }),
      )
      .exactOptional(),
    mergeStrategy: z
      .intersection(
        MergeStrategySchema,
        z
          .any()
          .meta({
            description:
              'The strategy used to merge existing bot or bot locale definitions with the imported definition.',
          }),
      )
      .exactOptional(),
    creationDateTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date and time that the import was created.' }),
      )
      .exactOptional(),
    lastUpdatedDateTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date and time that the import was last updated.' }),
      )
      .exactOptional(),
    importedResourceType: z
      .intersection(
        ImportResourceTypeSchema,
        z.any().meta({ description: 'The type of resource that was imported.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides summary information about an import in an import list.' })

export type ImportSummary = z.infer<typeof ImportSummarySchema>

export const ImportSummaryListSchema = z.array(ImportSummarySchema)

export type ImportSummaryList = z.infer<typeof ImportSummaryListSchema>

export const ListImportsResponseSchema = z.object({
  botId: z
    .intersection(
      IdSchema,
      z.any().meta({ description: 'The unique identifier assigned by Amazon Lex to the bot.' }),
    )
    .exactOptional(),
  botVersion: z
    .intersection(
      DraftBotVersionSchema,
      z
        .any()
        .meta({
          description:
            'The version of the bot that was imported. It will always be <code>DRAFT</code>.',
        }),
    )
    .exactOptional(),
  importSummaries: z
    .intersection(
      ImportSummaryListSchema,
      z
        .any()
        .meta({
          description:
            'Summary information for the imports that meet the filter criteria specified in the request. The length of the list is specified in the <code>maxResults</code> parameter. If there are more imports available, the <code>nextToken</code> field contains a token to get the next page of results.',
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
            'A token that indicates whether there are more results to return in a response to the <code>ListImports</code> operation. If the <code>nextToken</code> field is present, you send the contents as the <code>nextToken</code> parameter of a <code>ListImports</code> operation request to get the next page of results.',
        }),
    )
    .exactOptional(),
  localeId: z
    .intersection(
      LocaleIdSchema,
      z.any().meta({ description: 'The locale specified in the request.' }),
    )
    .exactOptional(),
})

export type ListImportsResponse = z.infer<typeof ListImportsResponseSchema>

export const ImportSortAttributeSchema = z.literal('LastUpdatedDateTime')

export type ImportSortAttribute = z.infer<typeof ImportSortAttributeSchema>

export const ImportFilterNameSchema = z.literal('ImportResourceType')

export type ImportFilterName = z.infer<typeof ImportFilterNameSchema>

export const ImportFilterOperatorSchema = z.enum(['CO', 'EQ'])

export type ImportFilterOperator = z.infer<typeof ImportFilterOperatorSchema>

export const ImportFilterSchema = z
  .object({
    name: z.intersection(
      ImportFilterNameSchema,
      z.any().meta({ description: 'The name of the field to use for filtering.' }),
    ),
    values: z.intersection(
      FilterValuesSchema,
      z
        .any()
        .meta({
          description:
            'The values to use to filter the response. The values must be <code>Bot</code>, <code>BotLocale</code>, or <code>CustomVocabulary</code>.',
        }),
    ),
    operator: z.intersection(
      ImportFilterOperatorSchema,
      z
        .any()
        .meta({
          description:
            'The operator to use for the filter. Specify EQ when the <code>ListImports</code> operation should return only resource types that equal the specified value. Specify CO when the <code>ListImports</code> operation should return resource types that contain the specified value.',
        }),
    ),
  })
  .meta({
    description:
      'Filters the response from the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_ListImports.html">ListImports</a> operation.',
  })

export type ImportFilter = z.infer<typeof ImportFilterSchema>

export const IntentSummarySchema = z
  .object({
    intentId: z
      .intersection(
        IdSchema,
        z
          .any()
          .meta({
            description:
              'The unique identifier assigned to the intent. Use this ID to get detailed information about the intent with the <code>DescribeIntent</code> operation.',
          }),
      )
      .exactOptional(),
    intentName: z
      .intersection(NameSchema, z.any().meta({ description: 'The name of the intent.' }))
      .exactOptional(),
    description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'The description of the intent.' }),
      )
      .exactOptional(),
    parentIntentSignature: z
      .intersection(
        IntentSignatureSchema,
        z
          .any()
          .meta({
            description:
              'If this intent is derived from a built-in intent, the name of the parent intent.',
          }),
      )
      .exactOptional(),
    inputContexts: z
      .intersection(
        InputContextsListSchema,
        z
          .any()
          .meta({
            description:
              'The input contexts that must be active for this intent to be considered for recognition.',
          }),
      )
      .exactOptional(),
    outputContexts: z
      .intersection(
        OutputContextsListSchema,
        z
          .any()
          .meta({
            description: 'The output contexts that are activated when this intent is fulfilled.',
          }),
      )
      .exactOptional(),
    lastUpdatedDateTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: 'The timestamp of the date and time that the intent was last updated.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Summary information about an intent returned by the <code>ListIntents</code> operation.',
  })

export type IntentSummary = z.infer<typeof IntentSummarySchema>

export const IntentSummaryListSchema = z.array(IntentSummarySchema)

export type IntentSummaryList = z.infer<typeof IntentSummaryListSchema>

export const ListIntentsResponseSchema = z.object({
  botId: z
    .intersection(
      IdSchema,
      z.any().meta({ description: 'The identifier of the bot that contains the intent.' }),
    )
    .exactOptional(),
  botVersion: z
    .intersection(
      BotVersionSchema,
      z.any().meta({ description: 'The version of the bot that contains the intent.' }),
    )
    .exactOptional(),
  localeId: z
    .intersection(
      LocaleIdSchema,
      z.any().meta({ description: 'The language and locale of the intents in the list.' }),
    )
    .exactOptional(),
  intentSummaries: z
    .intersection(
      IntentSummaryListSchema,
      z
        .any()
        .meta({
          description:
            'Summary information for the intents that meet the filter criteria specified in the request. The length of the list is specified in the <code>maxResults</code> parameter of the request. If there are more intents available, the <code>nextToken</code> field contains a token to get the next page of results.',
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
            'A token that indicates whether there are more results to return in a response to the <code>ListIntents</code> operation. If the <code>nextToken</code> field is present, you send the contents as the <code>nextToken</code> parameter of a <code>ListIntents</code> operation request to get the next page of results.',
        }),
    )
    .exactOptional(),
})

export type ListIntentsResponse = z.infer<typeof ListIntentsResponseSchema>

export const IntentSortAttributeSchema = z.enum(['IntentName', 'LastUpdatedDateTime'])

export type IntentSortAttribute = z.infer<typeof IntentSortAttributeSchema>

export const IntentFilterNameSchema = z.literal('IntentName')

export type IntentFilterName = z.infer<typeof IntentFilterNameSchema>

export const IntentFilterOperatorSchema = z.enum(['CO', 'EQ'])

export type IntentFilterOperator = z.infer<typeof IntentFilterOperatorSchema>

export const IntentFilterSchema = z
  .object({
    name: z.intersection(
      IntentFilterNameSchema,
      z.any().meta({ description: 'The name of the field to use for the filter.' }),
    ),
    values: z.intersection(
      FilterValuesSchema,
      z.any().meta({ description: 'The value to use for the filter.' }),
    ),
    operator: z.intersection(
      IntentFilterOperatorSchema,
      z
        .any()
        .meta({
          description:
            'The operator to use for the filter. Specify <code>EQ</code> when the <code>ListIntents</code> operation should return only aliases that equal the specified value. Specify <code>CO</code> when the <code>ListIntents</code> operation should return aliases that contain the specified value.',
        }),
    ),
  })
  .meta({ description: 'Filters the response from the <code>ListIntents</code> operation.' })

export type IntentFilter = z.infer<typeof IntentFilterSchema>

export const SampleUtterancesCountSchema = z.int()

export type SampleUtterancesCount = z.infer<typeof SampleUtterancesCountSchema>

export const RecommendedIntentSummarySchema = z
  .object({
    intentId: z
      .intersection(
        IdSchema,
        z
          .any()
          .meta({
            description:
              'The unique identifier of a recommended intent associated with the bot recommendation.',
          }),
      )
      .exactOptional(),
    intentName: z
      .intersection(
        NameSchema,
        z
          .any()
          .meta({
            description: 'The name of a recommended intent associated with the bot recommendation.',
          }),
      )
      .exactOptional(),
    sampleUtterancesCount: z
      .intersection(
        SampleUtterancesCountSchema,
        z
          .any()
          .meta({
            description:
              'The count of sample utterances of a recommended intent that is associated with a bot recommendation.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An object that contains a summary of a recommended intent.' })

export type RecommendedIntentSummary = z.infer<typeof RecommendedIntentSummarySchema>

export const RecommendedIntentSummaryListSchema = z.array(RecommendedIntentSummarySchema)

export type RecommendedIntentSummaryList = z.infer<typeof RecommendedIntentSummaryListSchema>

export const ListRecommendedIntentsResponseSchema = z.object({
  botId: z
    .intersection(
      IdSchema,
      z
        .any()
        .meta({
          description: 'The unique identifier of the bot associated with the recommended intent.',
        }),
    )
    .exactOptional(),
  botVersion: z
    .intersection(
      DraftBotVersionSchema,
      z.any().meta({ description: 'The version of the bot that contains the intent.' }),
    )
    .exactOptional(),
  localeId: z
    .intersection(
      LocaleIdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier of the language and locale of the intents to list. The string must match one of the supported locales. For more information, see <a href="https://docs.aws.amazon.com/lexv2/latest/dg/how-languages.html">Supported languages</a>.',
        }),
    )
    .exactOptional(),
  botRecommendationId: z
    .intersection(
      IdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier of the bot recommendation that contains the recommended intent.',
        }),
    )
    .exactOptional(),
  summaryList: z
    .intersection(
      RecommendedIntentSummaryListSchema,
      z
        .any()
        .meta({
          description:
            'Summary information for the intents that meet the filter criteria specified in the request. The length of the list is specified in the maxResults parameter of the request. If there are more intents available, the nextToken field contains a token to get the next page of results.',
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
            'A token that indicates whether there are more results to return in a response to the ListRecommendedIntents operation. If the nextToken field is present, you send the contents as the nextToken parameter of a ListRecommendedIntents operation request to get the next page of results.',
        }),
    )
    .exactOptional(),
})

export type ListRecommendedIntentsResponse = z.infer<typeof ListRecommendedIntentsResponseSchema>

export const SlotTypeCategorySchema = z.enum(['Custom', 'Extended', 'ExternalGrammar', 'Composite'])

export type SlotTypeCategory = z.infer<typeof SlotTypeCategorySchema>

export const SlotTypeSummarySchema = z
  .object({
    slotTypeId: z
      .intersection(
        IdSchema,
        z.any().meta({ description: 'The unique identifier assigned to the slot type.' }),
      )
      .exactOptional(),
    slotTypeName: z
      .intersection(NameSchema, z.any().meta({ description: 'The name of the slot type.' }))
      .exactOptional(),
    description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'The description of the slot type.' }),
      )
      .exactOptional(),
    parentSlotTypeSignature: z
      .intersection(
        SlotTypeSignatureSchema,
        z
          .any()
          .meta({
            description:
              'If the slot type is derived from a built-on slot type, the name of the parent slot type.',
          }),
      )
      .exactOptional(),
    lastUpdatedDateTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: 'A timestamp of the date and time that the slot type was last updated.',
          }),
      )
      .exactOptional(),
    slotTypeCategory: z
      .intersection(
        SlotTypeCategorySchema,
        z
          .any()
          .meta({
            description:
              '<p>Indicates the type of the slot type.</p> <ul> <li> <p> <code>Custom</code> - A slot type that you created using custom values. For more information, see <a href="https://docs.aws.amazon.com/lexv2/latest/dg/custom-slot-types.html">Creating custom slot types</a>.</p> </li> <li> <p> <code>Extended</code> - A slot type created by extending the AMAZON.AlphaNumeric built-in slot type. For more information, see <a href="https://docs.aws.amazon.com/lexv2/latest/dg/built-in-slot-alphanumerice.html">AMAZON.AlphaNumeric</a>.</p> </li> <li> <p> <code>ExternalGrammar</code> - A slot type using a custom GRXML grammar to define values. For more information, see <a href="https://docs.aws.amazon.com/lexv2/latest/dg/building-grxml.html">Using a custom grammar slot type</a>.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides summary information about a slot type.' })

export type SlotTypeSummary = z.infer<typeof SlotTypeSummarySchema>

export const SlotTypeSummaryListSchema = z.array(SlotTypeSummarySchema)

export type SlotTypeSummaryList = z.infer<typeof SlotTypeSummaryListSchema>

export const ListSlotTypesResponseSchema = z.object({
  botId: z
    .intersection(
      IdSchema,
      z.any().meta({ description: 'The identifier of the bot that contains the slot types.' }),
    )
    .exactOptional(),
  botVersion: z
    .intersection(
      BotVersionSchema,
      z.any().meta({ description: 'The version of the bot that contains the slot types.' }),
    )
    .exactOptional(),
  localeId: z
    .intersection(
      LocaleIdSchema,
      z.any().meta({ description: 'The language and local of the slot types in the list.' }),
    )
    .exactOptional(),
  slotTypeSummaries: z
    .intersection(
      SlotTypeSummaryListSchema,
      z
        .any()
        .meta({
          description:
            'Summary information for the slot types that meet the filter criteria specified in the request. The length of the list is specified in the <code>maxResults</code> parameter of the request. If there are more slot types available, the <code>nextToken</code> field contains a token to get the next page of results.',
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
            'A token that indicates whether there are more results to return in a response to the <code>ListSlotTypes</code> operation. If the <code>nextToken</code> field is present, you send the contents as the <code>nextToken</code> parameter of a <code>ListSlotTypes</code> operation request to get the next page of results.',
        }),
    )
    .exactOptional(),
})

export type ListSlotTypesResponse = z.infer<typeof ListSlotTypesResponseSchema>

export const SlotTypeSortAttributeSchema = z.enum(['SlotTypeName', 'LastUpdatedDateTime'])

export type SlotTypeSortAttribute = z.infer<typeof SlotTypeSortAttributeSchema>

export const SlotTypeFilterNameSchema = z.enum(['SlotTypeName', 'ExternalSourceType'])

export type SlotTypeFilterName = z.infer<typeof SlotTypeFilterNameSchema>

export const SlotTypeFilterOperatorSchema = z.enum(['CO', 'EQ'])

export type SlotTypeFilterOperator = z.infer<typeof SlotTypeFilterOperatorSchema>

export const SlotTypeFilterSchema = z
  .object({
    name: z.intersection(
      SlotTypeFilterNameSchema,
      z.any().meta({ description: 'The name of the field to use for filtering.' }),
    ),
    values: z.intersection(
      FilterValuesSchema,
      z.any().meta({ description: 'The value to use to filter the response.' }),
    ),
    operator: z.intersection(
      SlotTypeFilterOperatorSchema,
      z
        .any()
        .meta({
          description:
            'The operator to use for the filter. Specify <code>EQ</code> when the <code>ListSlotTypes</code> operation should return only aliases that equal the specified value. Specify <code>CO</code> when the <code>ListSlotTypes</code> operation should return aliases that contain the specified value.',
        }),
    ),
  })
  .meta({ description: 'Filters the response from the <code>ListSlotTypes</code> operation.' })

export type SlotTypeFilter = z.infer<typeof SlotTypeFilterSchema>

export const SlotSummarySchema = z
  .object({
    slotId: z
      .intersection(IdSchema, z.any().meta({ description: 'The unique identifier of the slot.' }))
      .exactOptional(),
    slotName: z
      .intersection(NameSchema, z.any().meta({ description: 'The name given to the slot.' }))
      .exactOptional(),
    description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'The description of the slot.' }),
      )
      .exactOptional(),
    slotConstraint: z
      .intersection(
        SlotConstraintSchema,
        z
          .any()
          .meta({
            description:
              'Whether the slot is required or optional. An intent is complete when all required slots are filled.',
          }),
      )
      .exactOptional(),
    slotTypeId: z
      .intersection(
        BuiltInOrCustomSlotTypeIdSchema,
        z
          .any()
          .meta({
            description:
              'The unique identifier for the slot type that defines the values for the slot.',
          }),
      )
      .exactOptional(),
    valueElicitationPromptSpecification: z
      .intersection(
        PromptSpecificationSchema,
        z
          .any()
          .meta({
            description: 'Prompts that are sent to the user to elicit a value for the slot.',
          }),
      )
      .exactOptional(),
    lastUpdatedDateTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: 'The timestamp of the last date and time that the slot was updated.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Summary information about a slot, a value that the bot elicits from the user.',
  })

export type SlotSummary = z.infer<typeof SlotSummarySchema>

export const SlotSummaryListSchema = z.array(SlotSummarySchema)

export type SlotSummaryList = z.infer<typeof SlotSummaryListSchema>

export const ListSlotsResponseSchema = z.object({
  botId: z
    .intersection(
      IdSchema,
      z.any().meta({ description: 'The identifier of the bot that contains the slots.' }),
    )
    .exactOptional(),
  botVersion: z
    .intersection(
      BotVersionSchema,
      z.any().meta({ description: 'The version of the bot that contains the slots.' }),
    )
    .exactOptional(),
  localeId: z
    .intersection(
      LocaleIdSchema,
      z.any().meta({ description: 'The language and locale of the slots in the list.' }),
    )
    .exactOptional(),
  intentId: z
    .intersection(
      IdSchema,
      z.any().meta({ description: 'The identifier of the intent that contains the slots.' }),
    )
    .exactOptional(),
  slotSummaries: z
    .intersection(
      SlotSummaryListSchema,
      z
        .any()
        .meta({
          description:
            'Summary information for the slots that meet the filter criteria specified in the request. The length of the list is specified in the <code>maxResults</code> parameter of the request. If there are more slots available, the <code>nextToken</code> field contains a token to get the next page of results.',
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
            'A token that indicates whether there are more results to return in a response to the <code>ListSlots</code> operation. If the <code>nextToken</code> field is present, you send the contents as the <code>nextToken</code> parameter of a <code>ListSlots</code> operation request to get the next page of results.',
        }),
    )
    .exactOptional(),
})

export type ListSlotsResponse = z.infer<typeof ListSlotsResponseSchema>

export const SlotSortAttributeSchema = z.enum(['SlotName', 'LastUpdatedDateTime'])

export type SlotSortAttribute = z.infer<typeof SlotSortAttributeSchema>

export const SlotFilterNameSchema = z.literal('SlotName')

export type SlotFilterName = z.infer<typeof SlotFilterNameSchema>

export const SlotFilterOperatorSchema = z.enum(['CO', 'EQ'])

export type SlotFilterOperator = z.infer<typeof SlotFilterOperatorSchema>

export const SlotFilterSchema = z
  .object({
    name: z.intersection(
      SlotFilterNameSchema,
      z.any().meta({ description: 'The name of the field to use for filtering.' }),
    ),
    values: z.intersection(
      FilterValuesSchema,
      z.any().meta({ description: 'The value to use to filter the response.' }),
    ),
    operator: z.intersection(
      SlotFilterOperatorSchema,
      z
        .any()
        .meta({
          description:
            'The operator to use for the filter. Specify <code>EQ</code> when the <code>ListSlots</code> operation should return only aliases that equal the specified value. Specify <code>CO</code> when the <code>ListSlots</code> operation should return aliases that contain the specified value.',
        }),
    ),
  })
  .meta({ description: 'Filters the response from the <code>ListSlots</code> operation.' })

export type SlotFilter = z.infer<typeof SlotFilterSchema>

export const ListTagsForResourceResponseSchema = z.object({
  tags: z
    .intersection(
      TagMapSchema,
      z.any().meta({ description: 'The tags associated with a resource.' }),
    )
    .exactOptional(),
})

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const NextIndexSchema = z.int().min(0).max(10000000)

export type NextIndex = z.infer<typeof NextIndexSchema>

export const TranscriptSchema = z.string().regex(/.*/).min(1).max(6000000)

export type Transcript = z.infer<typeof TranscriptSchema>

export const AssociatedTranscriptSchema = z
  .object({
    transcript: z
      .intersection(
        TranscriptSchema,
        z
          .any()
          .meta({
            description:
              'The content of the transcript that meets the search filter criteria. For the JSON format of the transcript, see <a href="https://docs.aws.amazon.com/lexv2/latest/dg/designing-output-format.html">Output transcript format</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The object containing information that associates the recommended intent/slot type with a conversation.',
  })

export type AssociatedTranscript = z.infer<typeof AssociatedTranscriptSchema>

export const AssociatedTranscriptListSchema = z.array(AssociatedTranscriptSchema)

export type AssociatedTranscriptList = z.infer<typeof AssociatedTranscriptListSchema>

export const MaxResultsSchema = z.int().min(1).max(1000)

export type MaxResults = z.infer<typeof MaxResultsSchema>

export const SearchAssociatedTranscriptsResponseSchema = z.object({
  botId: z
    .intersection(
      IdSchema,
      z
        .any()
        .meta({
          description:
            'The unique identifier of the bot associated with the transcripts that you are searching.',
        }),
    )
    .exactOptional(),
  botVersion: z
    .intersection(
      BotVersionSchema,
      z
        .any()
        .meta({
          description: 'The version of the bot containing the transcripts that you are searching.',
        }),
    )
    .exactOptional(),
  localeId: z
    .intersection(
      LocaleIdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier of the language and locale of the transcripts to search. The string must match one of the supported locales. For more information, see <a href="https://docs.aws.amazon.com/lexv2/latest/dg/how-languages.html">Supported languages</a> ',
        }),
    )
    .exactOptional(),
  botRecommendationId: z
    .intersection(
      IdSchema,
      z
        .any()
        .meta({
          description:
            ' The unique identifier of the bot recommendation associated with the transcripts to search.',
        }),
    )
    .exactOptional(),
  nextIndex: z
    .intersection(
      NextIndexSchema,
      z
        .any()
        .meta({
          description:
            'A index that indicates whether there are more results to return in a response to the SearchAssociatedTranscripts operation. If the nextIndex field is present, you send the contents as the nextIndex parameter of a SearchAssociatedTranscriptsRequest operation to get the next page of results.',
        }),
    )
    .exactOptional(),
  associatedTranscripts: z
    .intersection(
      AssociatedTranscriptListSchema,
      z
        .any()
        .meta({
          description:
            'The object that contains the associated transcript that meet the criteria you specified.',
        }),
    )
    .exactOptional(),
  totalResults: z
    .intersection(
      MaxResultsSchema,
      z.any().meta({ description: 'The total number of transcripts returned by the search.' }),
    )
    .exactOptional(),
})

export type SearchAssociatedTranscriptsResponse = z.infer<
  typeof SearchAssociatedTranscriptsResponseSchema
>

export const AssociatedTranscriptFilterNameSchema = z.enum(['IntentId', 'SlotTypeId'])

export type AssociatedTranscriptFilterName = z.infer<typeof AssociatedTranscriptFilterNameSchema>

export const AssociatedTranscriptFilterSchema = z
  .object({
    name: z.intersection(
      AssociatedTranscriptFilterNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the field to use for filtering. The allowed names are IntentId and SlotTypeId.',
        }),
    ),
    values: z.intersection(
      FilterValuesSchema,
      z.any().meta({ description: 'The values to use to filter the transcript.' }),
    ),
  })
  .meta({ description: 'Filters to search for the associated transcript.' })

export type AssociatedTranscriptFilter = z.infer<typeof AssociatedTranscriptFilterSchema>

export const StartBotRecommendationResponseSchema = z.object({
  botId: z
    .intersection(
      IdSchema,
      z
        .any()
        .meta({
          description: 'The unique identifier of the bot containing the bot recommendation.',
        }),
    )
    .exactOptional(),
  botVersion: z
    .intersection(
      DraftBotVersionSchema,
      z.any().meta({ description: 'The version of the bot containing the bot recommendation.' }),
    )
    .exactOptional(),
  localeId: z
    .intersection(
      LocaleIdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier of the language and locale of the bot recommendation to start. The string must match one of the supported locales. For more information, see <a href="https://docs.aws.amazon.com/lexv2/latest/dg/how-languages.html">Supported languages</a> ',
        }),
    )
    .exactOptional(),
  botRecommendationStatus: z
    .intersection(
      BotRecommendationStatusSchema,
      z
        .any()
        .meta({
          description:
            '<p>The status of the bot recommendation.</p> <p>If the status is Failed, then the reasons for the failure are listed in the failureReasons field. </p>',
        }),
    )
    .exactOptional(),
  botRecommendationId: z
    .intersection(
      IdSchema,
      z
        .any()
        .meta({ description: 'The identifier of the bot recommendation that you have created.' }),
    )
    .exactOptional(),
  creationDateTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'A timestamp of the date and time that the bot recommendation was created.',
        }),
    )
    .exactOptional(),
  transcriptSourceSetting: z
    .intersection(
      TranscriptSourceSettingSchema,
      z
        .any()
        .meta({
          description:
            'The object representing the Amazon S3 bucket containing the transcript, as well as the associated metadata.',
        }),
    )
    .exactOptional(),
  encryptionSetting: z
    .intersection(
      EncryptionSettingSchema,
      z
        .any()
        .meta({
          description:
            'The object representing the passwords that were used to encrypt the data related to the bot recommendation results, as well as the KMS key ARN used to encrypt the associated metadata.',
        }),
    )
    .exactOptional(),
})

export type StartBotRecommendationResponse = z.infer<typeof StartBotRecommendationResponseSchema>

export const StartImportResponseSchema = z.object({
  importId: z
    .intersection(IdSchema, z.any().meta({ description: 'A unique identifier for the import.' }))
    .exactOptional(),
  resourceSpecification: z
    .intersection(
      ImportResourceSpecificationSchema,
      z.any().meta({ description: 'The parameters used when importing the resource.' }),
    )
    .exactOptional(),
  mergeStrategy: z
    .intersection(
      MergeStrategySchema,
      z
        .any()
        .meta({
          description:
            'The strategy used when there was a name conflict between the imported resource and an existing resource. When the merge strategy is <code>FailOnConflict</code> existing resources are not overwritten and the import fails.',
        }),
    )
    .exactOptional(),
  importStatus: z
    .intersection(
      ImportStatusSchema,
      z
        .any()
        .meta({
          description:
            'The current status of the import. When the status is <code>Complete</code> the bot, bot alias, or custom vocabulary is ready to use.',
        }),
    )
    .exactOptional(),
  creationDateTime: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'The date and time that the import request was created.' }),
    )
    .exactOptional(),
})

export type StartImportResponse = z.infer<typeof StartImportResponseSchema>

export const StopBotRecommendationResponseSchema = z.object({
  botId: z
    .intersection(
      IdSchema,
      z
        .any()
        .meta({
          description:
            'The unique identifier of the bot containing the bot recommendation that is being stopped.',
        }),
    )
    .exactOptional(),
  botVersion: z
    .intersection(
      DraftBotVersionSchema,
      z
        .any()
        .meta({
          description:
            'The version of the bot containing the recommendation that is being stopped.',
        }),
    )
    .exactOptional(),
  localeId: z
    .intersection(
      LocaleIdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier of the language and locale of the bot response to stop. The string must match one of the supported locales. For more information, see <a href="https://docs.aws.amazon.com/lexv2/latest/dg/how-languages.html">Supported languages</a> ',
        }),
    )
    .exactOptional(),
  botRecommendationStatus: z
    .intersection(
      BotRecommendationStatusSchema,
      z
        .any()
        .meta({
          description:
            'The status of the bot recommendation. If the status is Failed, then the reasons for the failure are listed in the failureReasons field.',
        }),
    )
    .exactOptional(),
  botRecommendationId: z
    .intersection(
      IdSchema,
      z
        .any()
        .meta({
          description: 'The unique identifier of the bot recommendation that is being stopped.',
        }),
    )
    .exactOptional(),
})

export type StopBotRecommendationResponse = z.infer<typeof StopBotRecommendationResponseSchema>

export const TagResourceResponseSchema = z.object({})

export type TagResourceResponse = z.infer<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = z.object({})

export type UntagResourceResponse = z.infer<typeof UntagResourceResponseSchema>

export const TagKeySchema = z.string().min(1).max(128)

export type TagKey = z.infer<typeof TagKeySchema>

export const UpdateBotResponseSchema = z.object({
  botId: z
    .intersection(
      IdSchema,
      z.any().meta({ description: 'The unique identifier of the bot that was updated.' }),
    )
    .exactOptional(),
  botName: z
    .intersection(
      NameSchema,
      z.any().meta({ description: 'The name of the bot after the update.' }),
    )
    .exactOptional(),
  description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'The description of the bot after the update.' }),
    )
    .exactOptional(),
  roleArn: z
    .intersection(
      RoleArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the IAM role used by the bot after the update.',
        }),
    )
    .exactOptional(),
  dataPrivacy: z
    .intersection(
      DataPrivacySchema,
      z.any().meta({ description: 'The data privacy settings for the bot after the update.' }),
    )
    .exactOptional(),
  idleSessionTTLInSeconds: z
    .intersection(
      SessionTTLSchema,
      z
        .any()
        .meta({ description: 'The session timeout, in seconds, for the bot after the update.' }),
    )
    .exactOptional(),
  botStatus: z
    .intersection(
      BotStatusSchema,
      z
        .any()
        .meta({
          description:
            'Shows the current status of the bot. The bot is first in the <code>Creating</code> status. Once the bot is read for use, it changes to the <code>Available</code> status. After the bot is created, you can use the <code>DRAFT</code> version of the bot.',
        }),
    )
    .exactOptional(),
  creationDateTime: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'A timestamp of the date and time that the bot was created.' }),
    )
    .exactOptional(),
  lastUpdatedDateTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({ description: 'A timestamp of the date and time that the bot was last updated.' }),
    )
    .exactOptional(),
  botType: z
    .intersection(
      BotTypeSchema,
      z.any().meta({ description: 'The type of the bot that was updated.' }),
    )
    .exactOptional(),
  botMembers: z
    .intersection(
      BotMembersSchema,
      z.any().meta({ description: 'The list of bot members in the network that was updated.' }),
    )
    .exactOptional(),
})

export type UpdateBotResponse = z.infer<typeof UpdateBotResponseSchema>

export const UpdateBotAliasResponseSchema = z.object({
  botAliasId: z
    .intersection(
      BotAliasIdSchema,
      z.any().meta({ description: 'The identifier of the updated bot alias.' }),
    )
    .exactOptional(),
  botAliasName: z
    .intersection(NameSchema, z.any().meta({ description: 'The updated name of the bot alias.' }))
    .exactOptional(),
  description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'The updated description of the bot alias.' }),
    )
    .exactOptional(),
  botVersion: z
    .intersection(
      BotVersionSchema,
      z.any().meta({ description: 'The updated version of the bot that the alias points to.' }),
    )
    .exactOptional(),
  botAliasLocaleSettings: z
    .intersection(
      BotAliasLocaleSettingsMapSchema,
      z
        .any()
        .meta({
          description: 'The updated Lambda functions to use in each locale for the bot alias.',
        }),
    )
    .exactOptional(),
  conversationLogSettings: z
    .intersection(
      ConversationLogSettingsSchema,
      z
        .any()
        .meta({
          description:
            'The updated settings for storing conversation logs in Amazon CloudWatch Logs and Amazon S3 buckets.',
        }),
    )
    .exactOptional(),
  sentimentAnalysisSettings: SentimentAnalysisSettingsSchema.exactOptional(),
  botAliasStatus: z
    .intersection(
      BotAliasStatusSchema,
      z
        .any()
        .meta({
          description:
            'The current status of the bot alias. When the status is <code>Available</code> the alias is ready for use.',
        }),
    )
    .exactOptional(),
  botId: z
    .intersection(
      IdSchema,
      z.any().meta({ description: 'The identifier of the bot with the updated alias.' }),
    )
    .exactOptional(),
  creationDateTime: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'A timestamp of the date and time that the bot was created.' }),
    )
    .exactOptional(),
  lastUpdatedDateTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({ description: 'A timestamp of the date and time that the bot was last updated.' }),
    )
    .exactOptional(),
})

export type UpdateBotAliasResponse = z.infer<typeof UpdateBotAliasResponseSchema>

export const UpdateBotLocaleResponseSchema = z.object({
  botId: z
    .intersection(
      IdSchema,
      z.any().meta({ description: 'The identifier of the bot that contains the updated locale.' }),
    )
    .exactOptional(),
  botVersion: z
    .intersection(
      DraftBotVersionSchema,
      z.any().meta({ description: 'The version of the bot that contains the updated locale.' }),
    )
    .exactOptional(),
  localeId: z
    .intersection(
      LocaleIdSchema,
      z.any().meta({ description: 'The language and locale of the updated bot locale.' }),
    )
    .exactOptional(),
  localeName: z
    .intersection(
      LocaleNameSchema,
      z.any().meta({ description: 'The updated locale name for the locale.' }),
    )
    .exactOptional(),
  description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'The updated description of the locale.' }),
    )
    .exactOptional(),
  nluIntentConfidenceThreshold: z
    .intersection(
      ConfidenceThresholdSchema,
      z
        .any()
        .meta({
          description:
            'The updated confidence threshold for inserting the <code>AMAZON.FallbackIntent</code> and <code>AMAZON.KendraSearchIntent</code> intents in the list of possible intents for an utterance.',
        }),
    )
    .exactOptional(),
  voiceSettings: z
    .intersection(
      VoiceSettingsSchema,
      z
        .any()
        .meta({
          description: 'The updated Amazon Polly voice to use for voice interaction with the user.',
        }),
    )
    .exactOptional(),
  botLocaleStatus: z
    .intersection(
      BotLocaleStatusSchema,
      z
        .any()
        .meta({
          description:
            'The current status of the locale. When the bot status is <code>Built</code> the locale is ready for use.',
        }),
    )
    .exactOptional(),
  failureReasons: z
    .intersection(
      FailureReasonsSchema,
      z
        .any()
        .meta({
          description:
            'If the <code>botLocaleStatus</code> is <code>Failed</code>, the <code>failureReasons</code> field lists the errors that occurred while building the bot.',
        }),
    )
    .exactOptional(),
  creationDateTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({ description: 'A timestamp of the date and time that the locale was created.' }),
    )
    .exactOptional(),
  lastUpdatedDateTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'A timestamp of the date and time that the locale was last updated.',
        }),
    )
    .exactOptional(),
  recommendedActions: z
    .intersection(
      RecommendedActionsSchema,
      z
        .any()
        .meta({
          description:
            'Recommended actions to take to resolve an error in the <code>failureReasons</code> field.',
        }),
    )
    .exactOptional(),
})

export type UpdateBotLocaleResponse = z.infer<typeof UpdateBotLocaleResponseSchema>

export const UpdateBotRecommendationResponseSchema = z.object({
  botId: z
    .intersection(
      IdSchema,
      z
        .any()
        .meta({
          description:
            'The unique identifier of the bot containing the bot recommendation that has been updated.',
        }),
    )
    .exactOptional(),
  botVersion: z
    .intersection(
      DraftBotVersionSchema,
      z
        .any()
        .meta({
          description:
            'The version of the bot containing the bot recommendation that has been updated.',
        }),
    )
    .exactOptional(),
  localeId: z
    .intersection(
      LocaleIdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier of the language and locale of the bot recommendation to update. The string must match one of the supported locales. For more information, see <a href="https://docs.aws.amazon.com/lexv2/latest/dg/how-languages.html">Supported languages</a> ',
        }),
    )
    .exactOptional(),
  botRecommendationStatus: z
    .intersection(
      BotRecommendationStatusSchema,
      z
        .any()
        .meta({
          description:
            '<p>The status of the bot recommendation.</p> <p>If the status is Failed, then the reasons for the failure are listed in the failureReasons field. </p>',
        }),
    )
    .exactOptional(),
  botRecommendationId: z
    .intersection(
      IdSchema,
      z
        .any()
        .meta({ description: 'The unique identifier of the bot recommendation to be updated.' }),
    )
    .exactOptional(),
  creationDateTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'A timestamp of the date and time that the bot recommendation was created.',
        }),
    )
    .exactOptional(),
  lastUpdatedDateTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'A timestamp of the date and time that the bot recommendation was last updated.',
        }),
    )
    .exactOptional(),
  transcriptSourceSetting: z
    .intersection(
      TranscriptSourceSettingSchema,
      z
        .any()
        .meta({
          description:
            'The object representing the Amazon S3 bucket containing the transcript, as well as the associated metadata.',
        }),
    )
    .exactOptional(),
  encryptionSetting: z
    .intersection(
      EncryptionSettingSchema,
      z
        .any()
        .meta({
          description:
            'The object representing the passwords that were used to encrypt the data related to the bot recommendation results, as well as the KMS key ARN used to encrypt the associated metadata.',
        }),
    )
    .exactOptional(),
})

export type UpdateBotRecommendationResponse = z.infer<typeof UpdateBotRecommendationResponseSchema>

export const UpdateExportResponseSchema = z.object({
  exportId: z
    .intersection(
      IdSchema,
      z.any().meta({ description: 'The unique identifier Amazon Lex assigned to the export.' }),
    )
    .exactOptional(),
  resourceSpecification: z
    .intersection(
      ExportResourceSpecificationSchema,
      z
        .any()
        .meta({
          description:
            'A description of the type of resource that was exported, either a bot or a bot locale.',
        }),
    )
    .exactOptional(),
  fileFormat: z
    .intersection(
      ImportExportFileFormatSchema,
      z
        .any()
        .meta({
          description:
            'The file format used for the files that define the resource. The <code>TSV</code> format is required to export a custom vocabulary only; otherwise use <code>LexJson</code> format.',
        }),
    )
    .exactOptional(),
  exportStatus: z
    .intersection(
      ExportStatusSchema,
      z
        .any()
        .meta({
          description:
            'The status of the export. When the status is <code>Completed</code> the export archive is available for download.',
        }),
    )
    .exactOptional(),
  creationDateTime: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'The date and time that the export was created.' }),
    )
    .exactOptional(),
  lastUpdatedDateTime: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'The date and time that the export was last updated.' }),
    )
    .exactOptional(),
})

export type UpdateExportResponse = z.infer<typeof UpdateExportResponseSchema>

export const UpdateIntentResponseSchema = z.object({
  intentId: z
    .intersection(
      IdSchema,
      z.any().meta({ description: 'The identifier of the intent that was updated.' }),
    )
    .exactOptional(),
  intentName: z
    .intersection(NameSchema, z.any().meta({ description: 'The updated name of the intent.' }))
    .exactOptional(),
  description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'The updated description of the intent.' }),
    )
    .exactOptional(),
  parentIntentSignature: z
    .intersection(
      IntentSignatureSchema,
      z
        .any()
        .meta({ description: 'The updated built-in intent that is the parent of this intent.' }),
    )
    .exactOptional(),
  sampleUtterances: z
    .intersection(
      SampleUtterancesListSchema,
      z.any().meta({ description: 'The updated list of sample utterances for the intent.' }),
    )
    .exactOptional(),
  dialogCodeHook: z
    .intersection(
      DialogCodeHookSettingsSchema,
      z
        .any()
        .meta({
          description:
            'The updated Lambda function called during each turn of the conversation with the user.',
        }),
    )
    .exactOptional(),
  fulfillmentCodeHook: z
    .intersection(
      FulfillmentCodeHookSettingsSchema,
      z
        .any()
        .meta({
          description:
            'The updated Lambda function called when the intent is ready for fulfillment.',
        }),
    )
    .exactOptional(),
  slotPriorities: z
    .intersection(
      SlotPrioritiesListSchema,
      z
        .any()
        .meta({
          description:
            'The updated list of slots and their priorities that are elicited from the user for the intent.',
        }),
    )
    .exactOptional(),
  intentConfirmationSetting: z
    .intersection(
      IntentConfirmationSettingSchema,
      z
        .any()
        .meta({
          description:
            'The updated prompts that Amazon Lex sends to the user to confirm the completion of an intent.',
        }),
    )
    .exactOptional(),
  intentClosingSetting: z
    .intersection(
      IntentClosingSettingSchema,
      z
        .any()
        .meta({
          description:
            'The updated response that Amazon Lex sends the user when the intent is closed.',
        }),
    )
    .exactOptional(),
  inputContexts: z
    .intersection(
      InputContextsListSchema,
      z
        .any()
        .meta({
          description:
            'The updated list of contexts that must be active for the intent to be considered by Amazon Lex.',
        }),
    )
    .exactOptional(),
  outputContexts: z
    .intersection(
      OutputContextsListSchema,
      z
        .any()
        .meta({
          description:
            'The updated list of contexts that Amazon Lex activates when the intent is fulfilled.',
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
            'The updated configuration for connecting to an Amazon Kendra index with the <code>AMAZON.KendraSearchIntent</code> intent.',
        }),
    )
    .exactOptional(),
  botId: z
    .intersection(
      IdSchema,
      z.any().meta({ description: 'The identifier of the bot that contains the intent.' }),
    )
    .exactOptional(),
  botVersion: z
    .intersection(
      DraftBotVersionSchema,
      z
        .any()
        .meta({
          description:
            'The version of the bot that contains the intent. Will always be <code>DRAFT</code>.',
        }),
    )
    .exactOptional(),
  localeId: z
    .intersection(
      LocaleIdSchema,
      z.any().meta({ description: 'The updated language and locale of the intent.' }),
    )
    .exactOptional(),
  creationDateTime: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'A timestamp of when the intent was created.' }),
    )
    .exactOptional(),
  lastUpdatedDateTime: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'A timestamp of the last time that the intent was modified.' }),
    )
    .exactOptional(),
  initialResponseSetting: z
    .intersection(InitialResponseSettingSchema, z.any().meta({ description: '<p/>' }))
    .exactOptional(),
})

export type UpdateIntentResponse = z.infer<typeof UpdateIntentResponseSchema>

export const UpdateResourcePolicyResponseSchema = z.object({
  resourceArn: z
    .intersection(
      AmazonResourceNameSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the bot or bot alias that the resource policy is attached to.',
        }),
    )
    .exactOptional(),
  revisionId: z
    .intersection(
      RevisionIdSchema,
      z
        .any()
        .meta({
          description:
            'The current revision of the resource policy. Use the revision ID to make sure that you are updating the most current version of a resource policy when you add a policy statement to a resource, delete a resource, or update a resource.',
        }),
    )
    .exactOptional(),
})

export type UpdateResourcePolicyResponse = z.infer<typeof UpdateResourcePolicyResponseSchema>

export const UpdateSlotResponseSchema = z.object({
  slotId: z
    .intersection(
      IdSchema,
      z.any().meta({ description: 'The unique identifier of the slot that was updated.' }),
    )
    .exactOptional(),
  slotName: z
    .intersection(NameSchema, z.any().meta({ description: 'The updated name of the slot.' }))
    .exactOptional(),
  description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'The updated description of the bot.' }),
    )
    .exactOptional(),
  slotTypeId: z
    .intersection(
      BuiltInOrCustomSlotTypeIdSchema,
      z
        .any()
        .meta({
          description: 'The updated identifier of the slot type that provides values for the slot.',
        }),
    )
    .exactOptional(),
  valueElicitationSetting: z
    .intersection(
      SlotValueElicitationSettingSchema,
      z
        .any()
        .meta({
          description:
            'The updated prompts that Amazon Lex sends to the user to elicit a response that provides a value for the slot.',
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
            'The updated setting that determines whether the slot value is obfuscated in the Amazon CloudWatch logs.',
        }),
    )
    .exactOptional(),
  botId: z
    .intersection(
      IdSchema,
      z.any().meta({ description: 'The identifier of the bot that contains the slot.' }),
    )
    .exactOptional(),
  botVersion: z
    .intersection(
      DraftBotVersionSchema,
      z
        .any()
        .meta({
          description:
            'The identifier of the slot version that contains the slot. Will always be <code>DRAFT</code>.',
        }),
    )
    .exactOptional(),
  localeId: z
    .intersection(
      LocaleIdSchema,
      z.any().meta({ description: 'The locale that contains the slot.' }),
    )
    .exactOptional(),
  intentId: z
    .intersection(IdSchema, z.any().meta({ description: 'The intent that contains the slot.' }))
    .exactOptional(),
  creationDateTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({ description: 'The timestamp of the date and time that the slot was created.' }),
    )
    .exactOptional(),
  lastUpdatedDateTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'The timestamp of the date and time that the slot was last updated.',
        }),
    )
    .exactOptional(),
  multipleValuesSetting: z
    .intersection(
      MultipleValuesSettingSchema,
      z
        .any()
        .meta({
          description: 'Indicates whether the slot accepts multiple values in one response.',
        }),
    )
    .exactOptional(),
  subSlotSetting: z
    .intersection(
      SubSlotSettingSchema,
      z
        .any()
        .meta({
          description:
            'Specifications for the constituent sub slots and the expression for the composite slot.',
        }),
    )
    .exactOptional(),
})

export type UpdateSlotResponse = z.infer<typeof UpdateSlotResponseSchema>

export const UpdateSlotTypeResponseSchema = z.object({
  slotTypeId: z
    .intersection(
      IdSchema,
      z.any().meta({ description: 'The unique identifier of the updated slot type.' }),
    )
    .exactOptional(),
  slotTypeName: z
    .intersection(NameSchema, z.any().meta({ description: 'The updated name of the slot type.' }))
    .exactOptional(),
  description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'The updated description of the slot type.' }),
    )
    .exactOptional(),
  slotTypeValues: z
    .intersection(
      SlotTypeValuesSchema,
      z.any().meta({ description: 'The updated values that the slot type provides.' }),
    )
    .exactOptional(),
  valueSelectionSetting: z
    .intersection(
      SlotValueSelectionSettingSchema,
      z
        .any()
        .meta({
          description:
            'The updated strategy that Amazon Lex uses to determine which value to select from the slot type.',
        }),
    )
    .exactOptional(),
  parentSlotTypeSignature: z
    .intersection(
      SlotTypeSignatureSchema,
      z
        .any()
        .meta({
          description:
            'The updated signature of the built-in slot type that is the parent of this slot type.',
        }),
    )
    .exactOptional(),
  botId: z
    .intersection(
      IdSchema,
      z.any().meta({ description: 'The identifier of the bot that contains the slot type.' }),
    )
    .exactOptional(),
  botVersion: z
    .intersection(
      DraftBotVersionSchema,
      z
        .any()
        .meta({
          description:
            'The version of the bot that contains the slot type. This is always <code>DRAFT</code>.',
        }),
    )
    .exactOptional(),
  localeId: z
    .intersection(
      LocaleIdSchema,
      z.any().meta({ description: 'The language and locale of the updated slot type.' }),
    )
    .exactOptional(),
  creationDateTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'The timestamp of the date and time that the slot type was created.',
        }),
    )
    .exactOptional(),
  lastUpdatedDateTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'A timestamp of the date and time that the slot type was last updated.',
        }),
    )
    .exactOptional(),
  externalSourceSetting: ExternalSourceSettingSchema.exactOptional(),
  compositeSlotTypeSetting: z
    .intersection(
      CompositeSlotTypeSettingSchema,
      z.any().meta({ description: 'Specifications for a composite slot type.' }),
    )
    .exactOptional(),
})

export type UpdateSlotTypeResponse = z.infer<typeof UpdateSlotTypeResponseSchema>

export const AggregatedUtterancesFiltersSchema = z.array(AggregatedUtterancesFilterSchema).length(1)

export type AggregatedUtterancesFilters = z.infer<typeof AggregatedUtterancesFiltersSchema>

export const AggregatedUtterancesSortBySchema = z
  .object({
    attribute: z.intersection(
      AggregatedUtterancesSortAttributeSchema,
      z.any().meta({ description: 'The utterance attribute to sort by.' }),
    ),
    order: z.intersection(
      SortOrderSchema,
      z
        .any()
        .meta({
          description:
            'Specifies whether to sort the aggregated utterances in ascending or descending order.',
        }),
    ),
  })
  .meta({ description: 'Specifies attributes for sorting a list of utterances.' })

export type AggregatedUtterancesSortBy = z.infer<typeof AggregatedUtterancesSortBySchema>

export const AssociatedTranscriptFiltersSchema = z.array(AssociatedTranscriptFilterSchema).length(1)

export type AssociatedTranscriptFilters = z.infer<typeof AssociatedTranscriptFiltersSchema>

export const CreateCustomVocabularyItemsListSchema = z
  .array(NewCustomVocabularyItemSchema)
  .min(1)
  .max(10)

export type CreateCustomVocabularyItemsList = z.infer<typeof CreateCustomVocabularyItemsListSchema>

export const BatchCreateCustomVocabularyItemRequestSchema = z.object({
  customVocabularyItemList: z.intersection(
    CreateCustomVocabularyItemsListSchema,
    z
      .any()
      .meta({
        description:
          'A list of new custom vocabulary items. Each entry must contain a phrase and can optionally contain a displayAs and/or a weight.',
      }),
  ),
})

export type BatchCreateCustomVocabularyItemRequest = z.infer<
  typeof BatchCreateCustomVocabularyItemRequestSchema
>

export const DeleteCustomVocabularyItemsListSchema = z
  .array(CustomVocabularyEntryIdSchema)
  .min(1)
  .max(10)

export type DeleteCustomVocabularyItemsList = z.infer<typeof DeleteCustomVocabularyItemsListSchema>

export const BatchDeleteCustomVocabularyItemRequestSchema = z.object({
  customVocabularyItemList: z.intersection(
    DeleteCustomVocabularyItemsListSchema,
    z
      .any()
      .meta({
        description:
          'A list of custom vocabulary items requested to be deleted. Each entry must contain the unique custom vocabulary entry identifier.',
      }),
  ),
})

export type BatchDeleteCustomVocabularyItemRequest = z.infer<
  typeof BatchDeleteCustomVocabularyItemRequestSchema
>

export const UpdateCustomVocabularyItemsListSchema = z
  .array(CustomVocabularyItemSchema)
  .min(1)
  .max(10)

export type UpdateCustomVocabularyItemsList = z.infer<typeof UpdateCustomVocabularyItemsListSchema>

export const BatchUpdateCustomVocabularyItemRequestSchema = z.object({
  customVocabularyItemList: z.intersection(
    UpdateCustomVocabularyItemsListSchema,
    z
      .any()
      .meta({
        description:
          'A list of custom vocabulary items with updated fields. Each entry must contain a phrase and can optionally contain a displayAs and/or a weight.',
      }),
  ),
})

export type BatchUpdateCustomVocabularyItemRequest = z.infer<
  typeof BatchUpdateCustomVocabularyItemRequestSchema
>

export const BotFiltersSchema = z.array(BotFilterSchema).min(1).max(2)

export type BotFilters = z.infer<typeof BotFiltersSchema>

export const BotLocaleFiltersSchema = z.array(BotLocaleFilterSchema).length(1)

export type BotLocaleFilters = z.infer<typeof BotLocaleFiltersSchema>

export const BotLocaleSortBySchema = z
  .object({
    attribute: z.intersection(
      BotLocaleSortAttributeSchema,
      z.any().meta({ description: 'The bot locale attribute to sort by.' }),
    ),
    order: z.intersection(
      SortOrderSchema,
      z
        .any()
        .meta({
          description:
            'Specifies whether to sort the bot locales in ascending or descending order.',
        }),
    ),
  })
  .meta({ description: 'Specifies attributes for sorting a list of bot locales.' })

export type BotLocaleSortBy = z.infer<typeof BotLocaleSortBySchema>

export const BotSortBySchema = z
  .object({
    attribute: z.intersection(
      BotSortAttributeSchema,
      z.any().meta({ description: 'The attribute to use to sort the list of bots.' }),
    ),
    order: z.intersection(
      SortOrderSchema,
      z
        .any()
        .meta({
          description: 'The order to sort the list. You can choose ascending or descending.',
        }),
    ),
  })
  .meta({ description: 'Specifies attributes for sorting a list of bots.' })

export type BotSortBy = z.infer<typeof BotSortBySchema>

export const BotVersionSortBySchema = z
  .object({
    attribute: z.intersection(
      BotVersionSortAttributeSchema,
      z.any().meta({ description: 'The attribute to use to sort the list of versions.' }),
    ),
    order: z.intersection(
      SortOrderSchema,
      z
        .any()
        .meta({
          description: 'The order to sort the list. You can specify ascending or descending order.',
        }),
    ),
  })
  .meta({ description: 'Specifies attributes for sorting a list of bot versions.' })

export type BotVersionSortBy = z.infer<typeof BotVersionSortBySchema>

export const BuildBotLocaleRequestSchema = z.object({})

export type BuildBotLocaleRequest = z.infer<typeof BuildBotLocaleRequestSchema>

export const BuiltInIntentSortBySchema = z
  .object({
    attribute: z.intersection(
      BuiltInIntentSortAttributeSchema,
      z.any().meta({ description: 'The attribute to use to sort the list of built-in intents.' }),
    ),
    order: z.intersection(
      SortOrderSchema,
      z
        .any()
        .meta({
          description: 'The order to sort the list. You can specify ascending or descending order.',
        }),
    ),
  })
  .meta({ description: 'Specifies attributes for sorting a list of built-in intents.' })

export type BuiltInIntentSortBy = z.infer<typeof BuiltInIntentSortBySchema>

export const BuiltInSlotTypeSortBySchema = z
  .object({
    attribute: z.intersection(
      BuiltInSlotTypeSortAttributeSchema,
      z.any().meta({ description: 'The attribute to use to sort the list of built-in intents.' }),
    ),
    order: z.intersection(
      SortOrderSchema,
      z
        .any()
        .meta({
          description: 'The order to sort the list. You can choose ascending or descending.',
        }),
    ),
  })
  .meta({ description: 'Specifies attributes for sorting a list of built-in slot types.' })

export type BuiltInSlotTypeSortBy = z.infer<typeof BuiltInSlotTypeSortBySchema>

export const BuiltInsMaxResultsSchema = z.int().min(20).max(20)

export type BuiltInsMaxResults = z.infer<typeof BuiltInsMaxResultsSchema>

export const ConditionKeySchema = z.string().min(1).max(1024)

export type ConditionKey = z.infer<typeof ConditionKeySchema>

export const ConditionMapSchema = z.record(z.string(), ConditionKeyValueMapSchema)

export type ConditionMap = z.infer<typeof ConditionMapSchema>

export const ConditionOperatorSchema = z.string().min(1)

export type ConditionOperator = z.infer<typeof ConditionOperatorSchema>

export const CreateBotAliasRequestSchema = z.object({
  botAliasName: z.intersection(
    NameSchema,
    z.any().meta({ description: 'The alias to create. The name must be unique for the bot.' }),
  ),
  description: z
    .intersection(
      DescriptionSchema,
      z
        .any()
        .meta({
          description:
            'A description of the alias. Use this description to help identify the alias.',
        }),
    )
    .exactOptional(),
  botVersion: z
    .intersection(
      NumericalBotVersionSchema,
      z
        .any()
        .meta({
          description:
            'The version of the bot that this alias points to. You can use the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_UpdateBotAlias.html">UpdateBotAlias</a> operation to change the bot version associated with the alias.',
        }),
    )
    .exactOptional(),
  botAliasLocaleSettings: z
    .intersection(
      BotAliasLocaleSettingsMapSchema,
      z
        .any()
        .meta({
          description:
            'Maps configuration information to a specific locale. You can use this parameter to specify a specific Lambda function to run different functions in different locales.',
        }),
    )
    .exactOptional(),
  conversationLogSettings: z
    .intersection(
      ConversationLogSettingsSchema,
      z
        .any()
        .meta({
          description:
            'Specifies whether Amazon Lex logs text and audio for a conversation with the bot. When you enable conversation logs, text logs store text input, transcripts of audio input, and associated metadata in Amazon CloudWatch Logs. Audio logs store audio input in Amazon S3.',
        }),
    )
    .exactOptional(),
  sentimentAnalysisSettings: SentimentAnalysisSettingsSchema.exactOptional(),
  tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description:
            "A list of tags to add to the bot alias. You can only add tags when you create an alias, you can't use the <code>UpdateBotAlias</code> operation to update the tags on a bot alias. To update tags, use the <code>TagResource</code> operation.",
        }),
    )
    .exactOptional(),
})

export type CreateBotAliasRequest = z.infer<typeof CreateBotAliasRequestSchema>

export const CreateBotLocaleRequestSchema = z.object({
  localeId: z.intersection(
    LocaleIdSchema,
    z
      .any()
      .meta({
        description:
          'The identifier of the language and locale that the bot will be used in. The string must match one of the supported locales. All of the intents, slot types, and slots used in the bot must have the same locale. For more information, see <a href="https://docs.aws.amazon.com/lexv2/latest/dg/how-languages.html">Supported languages</a>.',
      }),
  ),
  description: z
    .intersection(
      DescriptionSchema,
      z
        .any()
        .meta({
          description:
            'A description of the bot locale. Use this to help identify the bot locale in lists.',
        }),
    )
    .exactOptional(),
  nluIntentConfidenceThreshold: z.intersection(
    ConfidenceThresholdSchema,
    z
      .any()
      .meta({
        description:
          '<p>Determines the threshold where Amazon Lex will insert the <code>AMAZON.FallbackIntent</code>, <code>AMAZON.KendraSearchIntent</code>, or both when returning alternative intents. <code>AMAZON.FallbackIntent</code> and <code>AMAZON.KendraSearchIntent</code> are only inserted if they are configured for the bot.</p> <p>For example, suppose a bot is configured with the confidence threshold of 0.80 and the <code>AMAZON.FallbackIntent</code>. Amazon Lex returns three alternative intents with the following confidence scores: IntentA (0.70), IntentB (0.60), IntentC (0.50). The response from the <code>RecognizeText</code> operation would be:</p> <ul> <li> <p>AMAZON.FallbackIntent</p> </li> <li> <p>IntentA</p> </li> <li> <p>IntentB</p> </li> <li> <p>IntentC</p> </li> </ul>',
      }),
  ),
  voiceSettings: z
    .intersection(
      VoiceSettingsSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Polly voice ID that Amazon Lex uses for voice interaction with the user.',
        }),
    )
    .exactOptional(),
})

export type CreateBotLocaleRequest = z.infer<typeof CreateBotLocaleRequestSchema>

export const CreateBotRequestSchema = z.object({
  botName: z.intersection(
    NameSchema,
    z
      .any()
      .meta({
        description:
          'The name of the bot. The bot name must be unique in the account that creates the bot.',
      }),
  ),
  description: z
    .intersection(
      DescriptionSchema,
      z
        .any()
        .meta({
          description:
            'A description of the bot. It appears in lists to help you identify a particular bot.',
        }),
    )
    .exactOptional(),
  roleArn: z.intersection(
    RoleArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of an IAM role that has permission to access the bot.',
      }),
  ),
  dataPrivacy: z.intersection(
    DataPrivacySchema,
    z
      .any()
      .meta({
        description:
          "Provides information on additional privacy protections Amazon Lex should use with the bot's data.",
      }),
  ),
  idleSessionTTLInSeconds: z.intersection(
    SessionTTLSchema,
    z
      .any()
      .meta({
        description:
          "<p>The time, in seconds, that Amazon Lex should keep information about a user's conversation with the bot. </p> <p>A user interaction remains active for the amount of time specified. If no conversation occurs during this time, the session expires and Amazon Lex deletes any data provided before the timeout.</p> <p>You can specify between 60 (1 minute) and 86,400 (24 hours) seconds.</p>",
      }),
  ),
  botTags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description:
            "A list of tags to add to the bot. You can only add tags when you create a bot. You can't use the <code>UpdateBot</code> operation to update tags. To update tags, use the <code>TagResource</code> operation.",
        }),
    )
    .exactOptional(),
  testBotAliasTags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description:
            "A list of tags to add to the test alias for a bot. You can only add tags when you create a bot. You can't use the <code>UpdateAlias</code> operation to update tags. To update tags on the test alias, use the <code>TagResource</code> operation.",
        }),
    )
    .exactOptional(),
  botType: z
    .intersection(BotTypeSchema, z.any().meta({ description: 'The type of a bot to create.' }))
    .exactOptional(),
  botMembers: z
    .intersection(
      BotMembersSchema,
      z.any().meta({ description: 'The list of bot members in a network to be created.' }),
    )
    .exactOptional(),
})

export type CreateBotRequest = z.infer<typeof CreateBotRequestSchema>

export const CreateBotVersionRequestSchema = z.object({
  description: z
    .intersection(
      DescriptionSchema,
      z
        .any()
        .meta({
          description:
            'A description of the version. Use the description to help identify the version in lists.',
        }),
    )
    .exactOptional(),
  botVersionLocaleSpecification: z.intersection(
    BotVersionLocaleSpecificationSchema,
    z
      .any()
      .meta({
        description:
          'Specifies the locales that Amazon Lex adds to this version. You can choose the <code>Draft</code> version or any other previously published version for each locale. When you specify a source version, the locale data is copied from the source version to the new version.',
      }),
  ),
})

export type CreateBotVersionRequest = z.infer<typeof CreateBotVersionRequestSchema>

export const ImportExportFilePasswordSchema = z.string().min(1).max(1024)

export type ImportExportFilePassword = z.infer<typeof ImportExportFilePasswordSchema>

export const CreateExportRequestSchema = z.object({
  resourceSpecification: z.intersection(
    ExportResourceSpecificationSchema,
    z
      .any()
      .meta({
        description:
          'Specifies the type of resource to export, either a bot or a bot locale. You can only specify one type of resource to export.',
      }),
  ),
  fileFormat: z.intersection(
    ImportExportFileFormatSchema,
    z.any().meta({ description: 'The file format of the bot or bot locale definition files.' }),
  ),
  filePassword: z
    .intersection(
      ImportExportFilePasswordSchema,
      z
        .any()
        .meta({
          description:
            'An password to use to encrypt the exported archive. Using a password is optional, but you should encrypt the archive to protect the data in transit between Amazon Lex and your local computer.',
        }),
    )
    .exactOptional(),
})

export type CreateExportRequest = z.infer<typeof CreateExportRequestSchema>

export const CreateIntentRequestSchema = z.object({
  intentName: z.intersection(
    NameSchema,
    z
      .any()
      .meta({
        description:
          'The name of the intent. Intent names must be unique in the locale that contains the intent and cannot match the name of any built-in intent.',
      }),
  ),
  description: z
    .intersection(
      DescriptionSchema,
      z
        .any()
        .meta({
          description:
            'A description of the intent. Use the description to help identify the intent in lists.',
        }),
    )
    .exactOptional(),
  parentIntentSignature: z
    .intersection(
      IntentSignatureSchema,
      z
        .any()
        .meta({
          description: 'A unique identifier for the built-in intent to base this intent on.',
        }),
    )
    .exactOptional(),
  sampleUtterances: z
    .intersection(
      SampleUtterancesListSchema,
      z
        .any()
        .meta({
          description:
            '<p>An array of strings that a user might say to signal the intent. For example, "I want a pizza", or "I want a {PizzaSize} pizza". </p> <p>In an utterance, slot names are enclosed in curly braces ("{", "}") to indicate where they should be displayed in the utterance shown to the user.. </p>',
        }),
    )
    .exactOptional(),
  dialogCodeHook: z
    .intersection(
      DialogCodeHookSettingsSchema,
      z
        .any()
        .meta({
          description:
            "<p>Specifies that Amazon Lex invokes the alias Lambda function for each user input. You can invoke this Lambda function to personalize user interaction.</p> <p>For example, suppose that your bot determines that the user's name is John. You Lambda function might retrieve John's information from a backend database and prepopulate some of the values. For example, if you find that John is gluten intolerant, you might set the corresponding intent slot, <code>glutenIntolerant</code> to <code>true</code>. You might find John's phone number and set the corresponding session attribute.</p>",
        }),
    )
    .exactOptional(),
  fulfillmentCodeHook: z
    .intersection(
      FulfillmentCodeHookSettingsSchema,
      z
        .any()
        .meta({
          description:
            "<p>Specifies that Amazon Lex invokes the alias Lambda function when the intent is ready for fulfillment. You can invoke this function to complete the bot's transaction with the user.</p> <p>For example, in a pizza ordering bot, the Lambda function can look up the closest pizza restaurant to the customer's location and then place an order on the customer's behalf.</p>",
        }),
    )
    .exactOptional(),
  intentConfirmationSetting: z
    .intersection(
      IntentConfirmationSettingSchema,
      z
        .any()
        .meta({
          description:
            'Provides prompts that Amazon Lex sends to the user to confirm the completion of an intent. If the user answers "no," the settings contain a statement that is sent to the user to end the intent.',
        }),
    )
    .exactOptional(),
  intentClosingSetting: z
    .intersection(
      IntentClosingSettingSchema,
      z
        .any()
        .meta({
          description:
            'Sets the response that Amazon Lex sends to the user when the intent is closed.',
        }),
    )
    .exactOptional(),
  inputContexts: z
    .intersection(
      InputContextsListSchema,
      z
        .any()
        .meta({
          description:
            '<p>A list of contexts that must be active for this intent to be considered by Amazon Lex.</p> <p>When an intent has an input context list, Amazon Lex only considers using the intent in an interaction with the user when the specified contexts are included in the active context list for the session. If the contexts are not active, then Amazon Lex will not use the intent.</p> <p>A context can be automatically activated using the <code>outputContexts</code> property or it can be set at runtime.</p> <p> For example, if there are two intents with different input contexts that respond to the same utterances, only the intent with the active context will respond.</p> <p>An intent may have up to 5 input contexts. If an intent has multiple input contexts, all of the contexts must be active to consider the intent.</p>',
        }),
    )
    .exactOptional(),
  outputContexts: z
    .intersection(
      OutputContextsListSchema,
      z
        .any()
        .meta({
          description:
            '<p>A lists of contexts that the intent activates when it is fulfilled.</p> <p>You can use an output context to indicate the intents that Amazon Lex should consider for the next turn of the conversation with a customer. </p> <p>When you use the <code>outputContextsList</code> property, all of the contexts specified in the list are activated when the intent is fulfilled. You can set up to 10 output contexts. You can also set the number of conversation turns that the context should be active, or the length of time that the context should be active.</p>',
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
            "Configuration information required to use the <code>AMAZON.KendraSearchIntent</code> intent to connect to an Amazon Kendra index. The <code>AMAZON.KendraSearchIntent</code> intent is called when Amazon Lex can't determine another intent to invoke.",
        }),
    )
    .exactOptional(),
  initialResponseSetting: z
    .intersection(
      InitialResponseSettingSchema,
      z
        .any()
        .meta({
          description:
            'Configuration settings for the response that is sent to the user at the beginning of a conversation, before eliciting slot values.',
        }),
    )
    .exactOptional(),
})

export type CreateIntentRequest = z.infer<typeof CreateIntentRequestSchema>

export const CreateResourcePolicyRequestSchema = z.object({
  policy: z.intersection(
    PolicySchema,
    z
      .any()
      .meta({
        description:
          '<p>A resource policy to add to the resource. The policy is a JSON structure that contains one or more statements that define the policy. The policy must follow the IAM syntax. For more information about the contents of a JSON policy document, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies.html"> IAM JSON policy reference </a>. </p> <p>If the policy isn\'t valid, Amazon Lex returns a validation exception.</p>',
      }),
  ),
})

export type CreateResourcePolicyRequest = z.infer<typeof CreateResourcePolicyRequestSchema>

export const EffectSchema = z.enum(['Allow', 'Deny'])

export type Effect = z.infer<typeof EffectSchema>

export const PrincipalListSchema = z.array(PrincipalSchema)

export type PrincipalList = z.infer<typeof PrincipalListSchema>

export const OperationListSchema = z.array(OperationSchema)

export type OperationList = z.infer<typeof OperationListSchema>

export const CreateResourcePolicyStatementRequestSchema = z.object({
  statementId: z.intersection(
    NameSchema,
    z
      .any()
      .meta({
        description:
          'The name of the statement. The ID is the same as the <code>Sid</code> IAM property. The statement name must be unique within the policy. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_sid.html">IAM JSON policy elements: Sid</a>. ',
      }),
  ),
  effect: z.intersection(
    EffectSchema,
    z
      .any()
      .meta({
        description: 'Determines whether the statement allows or denies access to the resource.',
      }),
  ),
  principal: z.intersection(
    PrincipalListSchema,
    z
      .any()
      .meta({
        description:
          'An IAM principal, such as an IAM users, IAM roles, or AWS services that is allowed or denied access to a resource. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_principal.html">AWS JSON policy elements: Principal</a>.',
      }),
  ),
  action: z.intersection(
    OperationListSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Lex action that this policy either allows or denies. The action must apply to the resource type of the specified ARN. For more information, see <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_amazonlexv2.html"> Actions, resources, and condition keys for Amazon Lex V2</a>.',
      }),
  ),
  condition: z
    .intersection(
      ConditionMapSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies a condition when the policy is in effect. If the principal of the policy is a service principal, you must provide two condition blocks, one with a SourceAccount global condition key and one with a SourceArn global condition key.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_condition.html">IAM JSON policy elements: Condition </a>.</p>',
        }),
    )
    .exactOptional(),
})

export type CreateResourcePolicyStatementRequest = z.infer<
  typeof CreateResourcePolicyStatementRequestSchema
>

export const CreateSlotRequestSchema = z.object({
  slotName: z.intersection(
    NameSchema,
    z
      .any()
      .meta({
        description:
          'The name of the slot. Slot names must be unique within the bot that contains the slot.',
      }),
  ),
  description: z
    .intersection(
      DescriptionSchema,
      z
        .any()
        .meta({
          description: 'A description of the slot. Use this to help identify the slot in lists.',
        }),
    )
    .exactOptional(),
  slotTypeId: z
    .intersection(
      BuiltInOrCustomSlotTypeIdSchema,
      z
        .any()
        .meta({
          description:
            'The unique identifier for the slot type associated with this slot. The slot type determines the values that can be entered into the slot.',
        }),
    )
    .exactOptional(),
  valueElicitationSetting: z.intersection(
    SlotValueElicitationSettingSchema,
    z
      .any()
      .meta({
        description:
          'Specifies prompts that Amazon Lex sends to the user to elicit a response that provides the value for the slot. ',
      }),
  ),
  obfuscationSetting: z
    .intersection(
      ObfuscationSettingSchema,
      z
        .any()
        .meta({
          description:
            '<p>Determines how slot values are used in Amazon CloudWatch logs. If the value of the <code>obfuscationSetting</code> parameter is <code>DefaultObfuscation</code>, slot values are obfuscated in the log output. If the value is <code>None</code>, the actual value is present in the log output.</p> <p>The default is to obfuscate values in the CloudWatch logs.</p>',
        }),
    )
    .exactOptional(),
  multipleValuesSetting: z
    .intersection(
      MultipleValuesSettingSchema,
      z
        .any()
        .meta({
          description:
            '<p>Indicates whether the slot returns multiple values in one response. Multi-value slots are only available in the en-US locale. If you set this value to <code>true</code> in any other locale, Amazon Lex throws a <code>ValidationException</code>. </p> <p>If the <code>multipleValuesSetting</code> is not set, the default value is <code>false</code>.</p>',
        }),
    )
    .exactOptional(),
  subSlotSetting: z
    .intersection(
      SubSlotSettingSchema,
      z
        .any()
        .meta({
          description:
            'Specifications for the constituent sub slots and the expression for the composite slot.',
        }),
    )
    .exactOptional(),
})

export type CreateSlotRequest = z.infer<typeof CreateSlotRequestSchema>

export const CreateSlotTypeRequestSchema = z.object({
  slotTypeName: z.intersection(
    NameSchema,
    z
      .any()
      .meta({
        description: 'The name for the slot. A slot type name must be unique within the account.',
      }),
  ),
  description: z
    .intersection(
      DescriptionSchema,
      z
        .any()
        .meta({
          description:
            'A description of the slot type. Use the description to help identify the slot type in lists.',
        }),
    )
    .exactOptional(),
  slotTypeValues: z
    .intersection(
      SlotTypeValuesSchema,
      z
        .any()
        .meta({
          description:
            'A list of <code>SlotTypeValue</code> objects that defines the values that the slot type can take. Each value can have a list of synonyms, additional values that help train the machine learning model about the values that it resolves for a slot.',
        }),
    )
    .exactOptional(),
  valueSelectionSetting: z
    .intersection(
      SlotValueSelectionSettingSchema,
      z
        .any()
        .meta({
          description:
            "<p>Determines the strategy that Amazon Lex uses to select a value from the list of possible values. The field can be set to one of the following values:</p> <ul> <li> <p> <code>OriginalValue</code> - Returns the value entered by the user, if the user value is similar to the slot value.</p> </li> <li> <p> <code>TopResolution</code> - If there is a resolution list for the slot, return the first value in the resolution list. If there is no resolution list, return null.</p> </li> </ul> <p>If you don't specify the <code>valueSelectionSetting</code> parameter, the default is <code>OriginalValue</code>.</p>",
        }),
    )
    .exactOptional(),
  parentSlotTypeSignature: z
    .intersection(
      SlotTypeSignatureSchema,
      z
        .any()
        .meta({
          description:
            '<p>The built-in slot type used as a parent of this slot type. When you define a parent slot type, the new slot type has the configuration of the parent slot type.</p> <p>Only <code>AMAZON.AlphaNumeric</code> is supported.</p>',
        }),
    )
    .exactOptional(),
  externalSourceSetting: z
    .intersection(
      ExternalSourceSettingSchema,
      z
        .any()
        .meta({
          description: 'Sets the type of external information used to create the slot type.',
        }),
    )
    .exactOptional(),
  compositeSlotTypeSetting: z
    .intersection(
      CompositeSlotTypeSettingSchema,
      z.any().meta({ description: 'Specifications for a composite slot type.' }),
    )
    .exactOptional(),
})

export type CreateSlotTypeRequest = z.infer<typeof CreateSlotTypeRequestSchema>

export const CreateUploadUrlRequestSchema = z.object({})

export type CreateUploadUrlRequest = z.infer<typeof CreateUploadUrlRequestSchema>

export const SkipResourceInUseCheckSchema = z.boolean()

export type SkipResourceInUseCheck = z.infer<typeof SkipResourceInUseCheckSchema>

export const DeleteBotAliasRequestSchema = z.object({})

export type DeleteBotAliasRequest = z.infer<typeof DeleteBotAliasRequestSchema>

export const DeleteBotLocaleRequestSchema = z.object({})

export type DeleteBotLocaleRequest = z.infer<typeof DeleteBotLocaleRequestSchema>

export const DeleteBotRequestSchema = z.object({})

export type DeleteBotRequest = z.infer<typeof DeleteBotRequestSchema>

export const DeleteBotVersionRequestSchema = z.object({})

export type DeleteBotVersionRequest = z.infer<typeof DeleteBotVersionRequestSchema>

export const DeleteCustomVocabularyRequestSchema = z.object({})

export type DeleteCustomVocabularyRequest = z.infer<typeof DeleteCustomVocabularyRequestSchema>

export const DeleteExportRequestSchema = z.object({})

export type DeleteExportRequest = z.infer<typeof DeleteExportRequestSchema>

export const DeleteImportRequestSchema = z.object({})

export type DeleteImportRequest = z.infer<typeof DeleteImportRequestSchema>

export const DeleteIntentRequestSchema = z.object({})

export type DeleteIntentRequest = z.infer<typeof DeleteIntentRequestSchema>

export const DeleteResourcePolicyRequestSchema = z.object({})

export type DeleteResourcePolicyRequest = z.infer<typeof DeleteResourcePolicyRequestSchema>

export const DeleteResourcePolicyStatementRequestSchema = z.object({})

export type DeleteResourcePolicyStatementRequest = z.infer<
  typeof DeleteResourcePolicyStatementRequestSchema
>

export const DeleteSlotRequestSchema = z.object({})

export type DeleteSlotRequest = z.infer<typeof DeleteSlotRequestSchema>

export const DeleteSlotTypeRequestSchema = z.object({})

export type DeleteSlotTypeRequest = z.infer<typeof DeleteSlotTypeRequestSchema>

export const SessionIdSchema = z
  .string()
  .regex(/[0-9a-zA-Z._:-]+/)
  .min(2)
  .max(100)

export type SessionId = z.infer<typeof SessionIdSchema>

export const DeleteUtterancesRequestSchema = z.object({})

export type DeleteUtterancesRequest = z.infer<typeof DeleteUtterancesRequestSchema>

export const DescribeBotAliasRequestSchema = z.object({})

export type DescribeBotAliasRequest = z.infer<typeof DescribeBotAliasRequestSchema>

export const DescribeBotLocaleRequestSchema = z.object({})

export type DescribeBotLocaleRequest = z.infer<typeof DescribeBotLocaleRequestSchema>

export const DescribeBotRecommendationRequestSchema = z.object({})

export type DescribeBotRecommendationRequest = z.infer<
  typeof DescribeBotRecommendationRequestSchema
>

export const DescribeBotRequestSchema = z.object({})

export type DescribeBotRequest = z.infer<typeof DescribeBotRequestSchema>

export const DescribeBotVersionRequestSchema = z.object({})

export type DescribeBotVersionRequest = z.infer<typeof DescribeBotVersionRequestSchema>

export const DescribeCustomVocabularyMetadataRequestSchema = z.object({})

export type DescribeCustomVocabularyMetadataRequest = z.infer<
  typeof DescribeCustomVocabularyMetadataRequestSchema
>

export const DescribeExportRequestSchema = z.object({})

export type DescribeExportRequest = z.infer<typeof DescribeExportRequestSchema>

export const DescribeImportRequestSchema = z.object({})

export type DescribeImportRequest = z.infer<typeof DescribeImportRequestSchema>

export const DescribeIntentRequestSchema = z.object({})

export type DescribeIntentRequest = z.infer<typeof DescribeIntentRequestSchema>

export const DescribeResourcePolicyRequestSchema = z.object({})

export type DescribeResourcePolicyRequest = z.infer<typeof DescribeResourcePolicyRequestSchema>

export const DescribeSlotRequestSchema = z.object({})

export type DescribeSlotRequest = z.infer<typeof DescribeSlotRequestSchema>

export const DescribeSlotTypeRequestSchema = z.object({})

export type DescribeSlotTypeRequest = z.infer<typeof DescribeSlotTypeRequestSchema>

export const ExportFiltersSchema = z.array(ExportFilterSchema).length(1)

export type ExportFilters = z.infer<typeof ExportFiltersSchema>

export const ExportSortBySchema = z
  .object({
    attribute: z.intersection(
      ExportSortAttributeSchema,
      z.any().meta({ description: 'The export field to use for sorting.' }),
    ),
    order: z.intersection(
      SortOrderSchema,
      z.any().meta({ description: 'The order to sort the list.' }),
    ),
  })
  .meta({ description: 'Provides information about sorting a list of exports.' })

export type ExportSortBy = z.infer<typeof ExportSortBySchema>

export const ImportFiltersSchema = z.array(ImportFilterSchema).length(1)

export type ImportFilters = z.infer<typeof ImportFiltersSchema>

export const ImportSortBySchema = z
  .object({
    attribute: z.intersection(
      ImportSortAttributeSchema,
      z.any().meta({ description: 'The export field to use for sorting.' }),
    ),
    order: z.intersection(
      SortOrderSchema,
      z.any().meta({ description: 'The order to sort the list.' }),
    ),
  })
  .meta({ description: 'Provides information for sorting a list of imports.' })

export type ImportSortBy = z.infer<typeof ImportSortBySchema>

export const IntentFiltersSchema = z.array(IntentFilterSchema).length(1)

export type IntentFilters = z.infer<typeof IntentFiltersSchema>

export const IntentSortBySchema = z
  .object({
    attribute: z.intersection(
      IntentSortAttributeSchema,
      z.any().meta({ description: 'The attribute to use to sort the list of intents.' }),
    ),
    order: z.intersection(
      SortOrderSchema,
      z
        .any()
        .meta({
          description: 'The order to sort the list. You can choose ascending or descending.',
        }),
    ),
  })
  .meta({ description: 'Specifies attributes for sorting a list of intents.' })

export type IntentSortBy = z.infer<typeof IntentSortBySchema>

export const ListAggregatedUtterancesRequestSchema = z.object({
  botAliasId: z
    .intersection(
      BotAliasIdSchema,
      z
        .any()
        .meta({
          description:
            "The identifier of the bot alias associated with this request. If you specify the bot alias, you can't specify the bot version.",
        }),
    )
    .exactOptional(),
  botVersion: z
    .intersection(
      BotVersionSchema,
      z
        .any()
        .meta({
          description:
            "The identifier of the bot version associated with this request. If you specify the bot version, you can't specify the bot alias.",
        }),
    )
    .exactOptional(),
  localeId: z.intersection(
    LocaleIdSchema,
    z
      .any()
      .meta({
        description:
          'The identifier of the language and locale where the utterances were collected. For more information, see <a href="https://docs.aws.amazon.com/lexv2/latest/dg/how-languages.html">Supported languages</a>.',
      }),
  ),
  aggregationDuration: z.intersection(
    UtteranceAggregationDurationSchema,
    z
      .any()
      .meta({
        description:
          'The time window for aggregating the utterance information. You can specify a time between one hour and two weeks.',
      }),
  ),
  sortBy: z
    .intersection(
      AggregatedUtterancesSortBySchema,
      z
        .any()
        .meta({
          description:
            'Specifies sorting parameters for the list of utterances. You can sort by the hit count, the missed count, or the number of distinct sessions the utterance appeared in.',
        }),
    )
    .exactOptional(),
  filters: z
    .intersection(
      AggregatedUtterancesFiltersSchema,
      z
        .any()
        .meta({
          description:
            'Provides the specification of a filter used to limit the utterances in the response to only those that match the filter specification. You can only specify one filter and one string to filter on.',
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            "The maximum number of utterances to return in each page of results. If there are fewer results than the maximum page size, only the actual number of results are returned. If you don't specify the <code>maxResults</code> parameter, 1,000 results are returned.",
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
            'If the response from the <code>ListAggregatedUtterances</code> operation contains more results that specified in the <code>maxResults</code> parameter, a token is returned in the response. Use that token in the <code>nextToken</code> parameter to return the next page of results.',
        }),
    )
    .exactOptional(),
})

export type ListAggregatedUtterancesRequest = z.infer<typeof ListAggregatedUtterancesRequestSchema>

export const ListBotAliasesRequestSchema = z.object({
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of aliases to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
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
            'If the response from the <code>ListBotAliases</code> operation contains more results than specified in the <code>maxResults</code> parameter, a token is returned in the response. Use that token in the <code>nextToken</code> parameter to return the next page of results.',
        }),
    )
    .exactOptional(),
})

export type ListBotAliasesRequest = z.infer<typeof ListBotAliasesRequestSchema>

export const ListBotLocalesRequestSchema = z.object({
  sortBy: z
    .intersection(
      BotLocaleSortBySchema,
      z
        .any()
        .meta({
          description:
            'Specifies sorting parameters for the list of locales. You can sort by locale name in ascending or descending order.',
        }),
    )
    .exactOptional(),
  filters: z
    .intersection(
      BotLocaleFiltersSchema,
      z
        .any()
        .meta({
          description:
            'Provides the specification for a filter used to limit the response to only those locales that match the filter specification. You can only specify one filter and one value to filter on.',
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of aliases to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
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
            'If the response from the <code>ListBotLocales</code> operation contains more results than specified in the <code>maxResults</code> parameter, a token is returned in the response. Use that token as the <code>nextToken</code> parameter to return the next page of results. ',
        }),
    )
    .exactOptional(),
})

export type ListBotLocalesRequest = z.infer<typeof ListBotLocalesRequestSchema>

export const ListBotRecommendationsRequestSchema = z.object({
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of bot recommendations to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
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
            'If the response from the ListBotRecommendation operation contains more results than specified in the maxResults parameter, a token is returned in the response. Use that token in the nextToken parameter to return the next page of results.',
        }),
    )
    .exactOptional(),
})

export type ListBotRecommendationsRequest = z.infer<typeof ListBotRecommendationsRequestSchema>

export const ListBotVersionsRequestSchema = z.object({
  sortBy: z
    .intersection(
      BotVersionSortBySchema,
      z
        .any()
        .meta({
          description:
            'Specifies sorting parameters for the list of versions. You can specify that the list be sorted by version name in either ascending or descending order.',
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of versions to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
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
            'If the response to the <code>ListBotVersion</code> operation contains more results than specified in the <code>maxResults</code> parameter, a token is returned in the response. Use that token in the <code>nextToken</code> parameter to return the next page of results.',
        }),
    )
    .exactOptional(),
})

export type ListBotVersionsRequest = z.infer<typeof ListBotVersionsRequestSchema>

export const ListBotsRequestSchema = z.object({
  sortBy: z
    .intersection(
      BotSortBySchema,
      z
        .any()
        .meta({
          description:
            'Specifies sorting parameters for the list of bots. You can specify that the list be sorted by bot name in ascending or descending order.',
        }),
    )
    .exactOptional(),
  filters: z
    .intersection(
      BotFiltersSchema,
      z
        .any()
        .meta({
          description:
            'Provides the specification of a filter used to limit the bots in the response to only those that match the filter specification. You can only specify one filter and one string to filter on.',
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of bots to return in each page of results. If there are fewer results than the maximum page size, only the actual number of results are returned.',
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
            '<p>If the response from the <code>ListBots</code> operation contains more results than specified in the <code>maxResults</code> parameter, a token is returned in the response. </p> <p>Use the returned token in the <code>nextToken</code> parameter of a <code>ListBots</code> request to return the next page of results. For a complete set of results, call the <code>ListBots</code> operation until the <code>nextToken</code> returned in the response is null.</p>',
        }),
    )
    .exactOptional(),
})

export type ListBotsRequest = z.infer<typeof ListBotsRequestSchema>

export const ListBuiltInIntentsRequestSchema = z.object({
  sortBy: z
    .intersection(
      BuiltInIntentSortBySchema,
      z
        .any()
        .meta({
          description:
            'Specifies sorting parameters for the list of built-in intents. You can specify that the list be sorted by the built-in intent signature in either ascending or descending order.',
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      BuiltInsMaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of built-in intents to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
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
            'If the response from the <code>ListBuiltInIntents</code> operation contains more results than specified in the <code>maxResults</code> parameter, a token is returned in the response. Use that token in the <code>nextToken</code> parameter to return the next page of results.',
        }),
    )
    .exactOptional(),
})

export type ListBuiltInIntentsRequest = z.infer<typeof ListBuiltInIntentsRequestSchema>

export const ListBuiltInSlotTypesRequestSchema = z.object({
  sortBy: z
    .intersection(
      BuiltInSlotTypeSortBySchema,
      z
        .any()
        .meta({
          description:
            'Determines the sort order for the response from the <code>ListBuiltInSlotTypes</code> operation. You can choose to sort by the slot type signature in either ascending or descending order.',
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      BuiltInsMaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of built-in slot types to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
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
            'If the response from the <code>ListBuiltInSlotTypes</code> operation contains more results than specified in the <code>maxResults</code> parameter, a token is returned in the response. Use that token in the <code>nextToken</code> parameter to return the next page of results.',
        }),
    )
    .exactOptional(),
})

export type ListBuiltInSlotTypesRequest = z.infer<typeof ListBuiltInSlotTypesRequestSchema>

export const ListCustomVocabularyItemsRequestSchema = z.object({
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z.any().meta({ description: 'The maximum number of items returned by the list operation.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({ description: 'The nextToken identifier to the list custom vocabulary request.' }),
    )
    .exactOptional(),
})

export type ListCustomVocabularyItemsRequest = z.infer<
  typeof ListCustomVocabularyItemsRequestSchema
>

export const ListExportsRequestSchema = z.object({
  botId: z
    .intersection(
      IdSchema,
      z.any().meta({ description: 'The unique identifier that Amazon Lex assigned to the bot.' }),
    )
    .exactOptional(),
  botVersion: z
    .intersection(
      BotVersionSchema,
      z.any().meta({ description: 'The version of the bot to list exports for. ' }),
    )
    .exactOptional(),
  sortBy: z
    .intersection(
      ExportSortBySchema,
      z
        .any()
        .meta({
          description:
            'Determines the field that the list of exports is sorted by. You can sort by the <code>LastUpdatedDateTime</code> field in ascending or descending order.',
        }),
    )
    .exactOptional(),
  filters: z
    .intersection(
      ExportFiltersSchema,
      z
        .any()
        .meta({
          description:
            'Provides the specification of a filter used to limit the exports in the response to only those that match the filter specification. You can only specify one filter and one string to filter on.',
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of exports to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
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
            '<p>If the response from the <code>ListExports</code> operation contains more results that specified in the <code>maxResults</code> parameter, a token is returned in the response. </p> <p>Use the returned token in the <code>nextToken</code> parameter of a <code>ListExports</code> request to return the next page of results. For a complete set of results, call the <code>ListExports</code> operation until the <code>nextToken</code> returned in the response is null.</p>',
        }),
    )
    .exactOptional(),
  localeId: z
    .intersection(
      LocaleIdSchema,
      z
        .any()
        .meta({
          description:
            "Specifies the resources that should be exported. If you don't specify a resource type in the <code>filters</code> parameter, both bot locales and custom vocabularies are exported.",
        }),
    )
    .exactOptional(),
})

export type ListExportsRequest = z.infer<typeof ListExportsRequestSchema>

export const ListImportsRequestSchema = z.object({
  botId: z
    .intersection(
      IdSchema,
      z.any().meta({ description: 'The unique identifier that Amazon Lex assigned to the bot.' }),
    )
    .exactOptional(),
  botVersion: z
    .intersection(
      DraftBotVersionSchema,
      z.any().meta({ description: 'The version of the bot to list imports for.' }),
    )
    .exactOptional(),
  sortBy: z
    .intersection(
      ImportSortBySchema,
      z
        .any()
        .meta({
          description:
            'Determines the field that the list of imports is sorted by. You can sort by the <code>LastUpdatedDateTime</code> field in ascending or descending order.',
        }),
    )
    .exactOptional(),
  filters: z
    .intersection(
      ImportFiltersSchema,
      z
        .any()
        .meta({
          description:
            'Provides the specification of a filter used to limit the bots in the response to only those that match the filter specification. You can only specify one filter and one string to filter on.',
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of imports to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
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
            '<p>If the response from the <code>ListImports</code> operation contains more results than specified in the <code>maxResults</code> parameter, a token is returned in the response.</p> <p>Use the returned token in the <code>nextToken</code> parameter of a <code>ListImports</code> request to return the next page of results. For a complete set of results, call the <code>ListImports</code> operation until the <code>nextToken</code> returned in the response is null.</p>',
        }),
    )
    .exactOptional(),
  localeId: z
    .intersection(
      LocaleIdSchema,
      z
        .any()
        .meta({
          description:
            "Specifies the locale that should be present in the list. If you don't specify a resource type in the <code>filters</code> parameter, the list contains both bot locales and custom vocabularies.",
        }),
    )
    .exactOptional(),
})

export type ListImportsRequest = z.infer<typeof ListImportsRequestSchema>

export const ListIntentsRequestSchema = z.object({
  sortBy: z
    .intersection(
      IntentSortBySchema,
      z
        .any()
        .meta({
          description:
            'Determines the sort order for the response from the <code>ListIntents</code> operation. You can choose to sort by the intent name or last updated date in either ascending or descending order.',
        }),
    )
    .exactOptional(),
  filters: z
    .intersection(
      IntentFiltersSchema,
      z
        .any()
        .meta({
          description:
            'Provides the specification of a filter used to limit the intents in the response to only those that match the filter specification. You can only specify one filter and only one string to filter on.',
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of intents to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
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
            '<p>If the response from the <code>ListIntents</code> operation contains more results than specified in the <code>maxResults</code> parameter, a token is returned in the response.</p> <p>Use the returned token in the <code>nextToken</code> parameter of a <code>ListIntents</code> request to return the next page of results. For a complete set of results, call the <code>ListIntents</code> operation until the <code>nextToken</code> returned in the response is null.</p>',
        }),
    )
    .exactOptional(),
})

export type ListIntentsRequest = z.infer<typeof ListIntentsRequestSchema>

export const ListRecommendedIntentsRequestSchema = z.object({
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the response from the ListRecommendedIntents operation contains more results than specified in the maxResults parameter, a token is returned in the response. Use that token in the nextToken parameter to return the next page of results.',
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of bot recommendations to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
        }),
    )
    .exactOptional(),
})

export type ListRecommendedIntentsRequest = z.infer<typeof ListRecommendedIntentsRequestSchema>

export const SlotTypeSortBySchema = z
  .object({
    attribute: z.intersection(
      SlotTypeSortAttributeSchema,
      z.any().meta({ description: 'The attribute to use to sort the list of slot types.' }),
    ),
    order: z.intersection(
      SortOrderSchema,
      z
        .any()
        .meta({ description: 'The order to sort the list. You can say ascending or descending.' }),
    ),
  })
  .meta({ description: 'Specifies attributes for sorting a list of slot types.' })

export type SlotTypeSortBy = z.infer<typeof SlotTypeSortBySchema>

export const SlotTypeFiltersSchema = z.array(SlotTypeFilterSchema).length(1)

export type SlotTypeFilters = z.infer<typeof SlotTypeFiltersSchema>

export const ListSlotTypesRequestSchema = z.object({
  sortBy: z
    .intersection(
      SlotTypeSortBySchema,
      z
        .any()
        .meta({
          description:
            'Determines the sort order for the response from the <code>ListSlotTypes</code> operation. You can choose to sort by the slot type name or last updated date in either ascending or descending order.',
        }),
    )
    .exactOptional(),
  filters: z
    .intersection(
      SlotTypeFiltersSchema,
      z
        .any()
        .meta({
          description:
            'Provides the specification of a filter used to limit the slot types in the response to only those that match the filter specification. You can only specify one filter and only one string to filter on.',
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of slot types to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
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
            'If the response from the <code>ListSlotTypes</code> operation contains more results than specified in the <code>maxResults</code> parameter, a token is returned in the response. Use that token in the <code>nextToken</code> parameter to return the next page of results.',
        }),
    )
    .exactOptional(),
})

export type ListSlotTypesRequest = z.infer<typeof ListSlotTypesRequestSchema>

export const SlotSortBySchema = z
  .object({
    attribute: z.intersection(
      SlotSortAttributeSchema,
      z.any().meta({ description: 'The attribute to use to sort the list.' }),
    ),
    order: z.intersection(
      SortOrderSchema,
      z
        .any()
        .meta({
          description: 'The order to sort the list. You can choose ascending or descending.',
        }),
    ),
  })
  .meta({ description: 'Specifies attributes for sorting a list of bots.' })

export type SlotSortBy = z.infer<typeof SlotSortBySchema>

export const SlotFiltersSchema = z.array(SlotFilterSchema).length(1)

export type SlotFilters = z.infer<typeof SlotFiltersSchema>

export const ListSlotsRequestSchema = z.object({
  sortBy: z
    .intersection(
      SlotSortBySchema,
      z
        .any()
        .meta({
          description:
            'Determines the sort order for the response from the <code>ListSlots</code> operation. You can choose to sort by the slot name or last updated date in either ascending or descending order.',
        }),
    )
    .exactOptional(),
  filters: z
    .intersection(
      SlotFiltersSchema,
      z
        .any()
        .meta({
          description:
            'Provides the specification of a filter used to limit the slots in the response to only those that match the filter specification. You can only specify one filter and only one string to filter on.',
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of slots to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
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
            'If the response from the <code>ListSlots</code> operation contains more results than specified in the <code>maxResults</code> parameter, a token is returned in the response. Use that token in the <code>nextToken</code> parameter to return the next page of results.',
        }),
    )
    .exactOptional(),
})

export type ListSlotsRequest = z.infer<typeof ListSlotsRequestSchema>

export const ListTagsForResourceRequestSchema = z.object({})

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const PromptAttemptSchema = z
  .enum(['Initial', 'Retry1', 'Retry2', 'Retry3', 'Retry4', 'Retry5'])
  .meta({ description: 'The attempt name of attempts of a prompt.' })

export type PromptAttempt = z.infer<typeof PromptAttemptSchema>

export const SearchOrderSchema = z.enum(['Ascending', 'Descending'])

export type SearchOrder = z.infer<typeof SearchOrderSchema>

export const SearchAssociatedTranscriptsRequestSchema = z.object({
  searchOrder: z
    .intersection(
      SearchOrderSchema,
      z
        .any()
        .meta({
          description:
            'How SearchResults are ordered. Valid values are Ascending or Descending. The default is Descending.',
        }),
    )
    .exactOptional(),
  filters: z.intersection(
    AssociatedTranscriptFiltersSchema,
    z.any().meta({ description: 'A list of filter objects.' }),
  ),
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of bot recommendations to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
        }),
    )
    .exactOptional(),
  nextIndex: z
    .intersection(
      NextIndexSchema,
      z
        .any()
        .meta({
          description:
            'If the response from the SearchAssociatedTranscriptsRequest operation contains more results than specified in the maxResults parameter, an index is returned in the response. Use that index in the nextIndex parameter to return the next page of results.',
        }),
    )
    .exactOptional(),
})

export type SearchAssociatedTranscriptsRequest = z.infer<
  typeof SearchAssociatedTranscriptsRequestSchema
>

export const SlotShapeSchema = z.enum(['Scalar', 'List'])

export type SlotShape = z.infer<typeof SlotShapeSchema>

export const StartBotRecommendationRequestSchema = z.object({
  transcriptSourceSetting: z.intersection(
    TranscriptSourceSettingSchema,
    z
      .any()
      .meta({
        description:
          'The object representing the Amazon S3 bucket containing the transcript, as well as the associated metadata.',
      }),
  ),
  encryptionSetting: z
    .intersection(
      EncryptionSettingSchema,
      z
        .any()
        .meta({
          description:
            'The object representing the passwords that will be used to encrypt the data related to the bot recommendation results, as well as the KMS key ARN used to encrypt the associated metadata.',
        }),
    )
    .exactOptional(),
})

export type StartBotRecommendationRequest = z.infer<typeof StartBotRecommendationRequestSchema>

export const StartImportRequestSchema = z.object({
  importId: z.intersection(
    IdSchema,
    z
      .any()
      .meta({
        description:
          'The unique identifier for the import. It is included in the response from the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_CreateUploadUrl.html">CreateUploadUrl</a> operation.',
      }),
  ),
  resourceSpecification: z.intersection(
    ImportResourceSpecificationSchema,
    z
      .any()
      .meta({ description: 'Parameters for creating the bot, bot locale or custom vocabulary.' }),
  ),
  mergeStrategy: z.intersection(
    MergeStrategySchema,
    z
      .any()
      .meta({
        description:
          'The strategy to use when there is a name conflict between the imported resource and an existing resource. When the merge strategy is <code>FailOnConflict</code> existing resources are not overwritten and the import fails.',
      }),
  ),
  filePassword: z
    .intersection(
      ImportExportFilePasswordSchema,
      z
        .any()
        .meta({
          description:
            'The password used to encrypt the zip archive that contains the resource definition. You should always encrypt the zip archive to protect it during transit between your site and Amazon Lex.',
        }),
    )
    .exactOptional(),
})

export type StartImportRequest = z.infer<typeof StartImportRequestSchema>

export const StopBotRecommendationRequestSchema = z.object({})

export type StopBotRecommendationRequest = z.infer<typeof StopBotRecommendationRequestSchema>

export const TagKeyListSchema = z.array(TagKeySchema).min(0).max(200)

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const TagResourceRequestSchema = z.object({
  tags: z.intersection(
    TagMapSchema,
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

export const UpdateBotAliasRequestSchema = z.object({
  botAliasName: z.intersection(
    NameSchema,
    z.any().meta({ description: 'The new name to assign to the bot alias.' }),
  ),
  description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'The new description to assign to the bot alias.' }),
    )
    .exactOptional(),
  botVersion: z
    .intersection(
      BotVersionSchema,
      z.any().meta({ description: 'The new bot version to assign to the bot alias.' }),
    )
    .exactOptional(),
  botAliasLocaleSettings: z
    .intersection(
      BotAliasLocaleSettingsMapSchema,
      z
        .any()
        .meta({ description: 'The new Lambda functions to use in each locale for the bot alias.' }),
    )
    .exactOptional(),
  conversationLogSettings: z
    .intersection(
      ConversationLogSettingsSchema,
      z
        .any()
        .meta({
          description:
            'The new settings for storing conversation logs in Amazon CloudWatch Logs and Amazon S3 buckets.',
        }),
    )
    .exactOptional(),
  sentimentAnalysisSettings: SentimentAnalysisSettingsSchema.exactOptional(),
})

export type UpdateBotAliasRequest = z.infer<typeof UpdateBotAliasRequestSchema>

export const UpdateBotLocaleRequestSchema = z.object({
  description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'The new description of the locale.' }),
    )
    .exactOptional(),
  nluIntentConfidenceThreshold: z.intersection(
    ConfidenceThresholdSchema,
    z
      .any()
      .meta({
        description:
          'The new confidence threshold where Amazon Lex inserts the <code>AMAZON.FallbackIntent</code> and <code>AMAZON.KendraSearchIntent</code> intents in the list of possible intents for an utterance.',
      }),
  ),
  voiceSettings: z
    .intersection(
      VoiceSettingsSchema,
      z
        .any()
        .meta({
          description:
            'The new Amazon Polly voice Amazon Lex should use for voice interaction with the user.',
        }),
    )
    .exactOptional(),
})

export type UpdateBotLocaleRequest = z.infer<typeof UpdateBotLocaleRequestSchema>

export const UpdateBotRecommendationRequestSchema = z.object({
  encryptionSetting: z.intersection(
    EncryptionSettingSchema,
    z
      .any()
      .meta({
        description:
          'The object representing the passwords that will be used to encrypt the data related to the bot recommendation results, as well as the KMS key ARN used to encrypt the associated metadata.',
      }),
  ),
})

export type UpdateBotRecommendationRequest = z.infer<typeof UpdateBotRecommendationRequestSchema>

export const UpdateBotRequestSchema = z.object({
  botName: z.intersection(
    NameSchema,
    z
      .any()
      .meta({
        description:
          'The new name of the bot. The name must be unique in the account that creates the bot.',
      }),
  ),
  description: z
    .intersection(DescriptionSchema, z.any().meta({ description: 'A description of the bot.' }))
    .exactOptional(),
  roleArn: z.intersection(
    RoleArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of an IAM role that has permissions to access the bot.',
      }),
  ),
  dataPrivacy: z.intersection(
    DataPrivacySchema,
    z
      .any()
      .meta({
        description:
          "Provides information on additional privacy protections Amazon Lex should use with the bot's data.",
      }),
  ),
  idleSessionTTLInSeconds: z.intersection(
    SessionTTLSchema,
    z
      .any()
      .meta({
        description:
          "<p>The time, in seconds, that Amazon Lex should keep information about a user's conversation with the bot.</p> <p>A user interaction remains active for the amount of time specified. If no conversation occurs during this time, the session expires and Amazon Lex deletes any data provided before the timeout.</p> <p>You can specify between 60 (1 minute) and 86,400 (24 hours) seconds.</p>",
      }),
  ),
  botType: z
    .intersection(
      BotTypeSchema,
      z.any().meta({ description: 'The type of the bot to be updated.' }),
    )
    .exactOptional(),
  botMembers: z
    .intersection(
      BotMembersSchema,
      z
        .any()
        .meta({
          description: 'The list of bot members in the network associated with the update action.',
        }),
    )
    .exactOptional(),
})

export type UpdateBotRequest = z.infer<typeof UpdateBotRequestSchema>

export const UpdateExportRequestSchema = z.object({
  filePassword: z
    .intersection(
      ImportExportFilePasswordSchema,
      z.any().meta({ description: 'The new password to use to encrypt the export zip archive.' }),
    )
    .exactOptional(),
})

export type UpdateExportRequest = z.infer<typeof UpdateExportRequestSchema>

export const UpdateIntentRequestSchema = z.object({
  intentName: z.intersection(
    NameSchema,
    z.any().meta({ description: 'The new name for the intent.' }),
  ),
  description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'The new description of the intent.' }),
    )
    .exactOptional(),
  parentIntentSignature: z
    .intersection(
      IntentSignatureSchema,
      z
        .any()
        .meta({
          description:
            'The signature of the new built-in intent to use as the parent of this intent.',
        }),
    )
    .exactOptional(),
  sampleUtterances: z
    .intersection(
      SampleUtterancesListSchema,
      z.any().meta({ description: 'New utterances used to invoke the intent.' }),
    )
    .exactOptional(),
  dialogCodeHook: z
    .intersection(
      DialogCodeHookSettingsSchema,
      z
        .any()
        .meta({
          description:
            'The new Lambda function to use between each turn of the conversation with the bot.',
        }),
    )
    .exactOptional(),
  fulfillmentCodeHook: z
    .intersection(
      FulfillmentCodeHookSettingsSchema,
      z
        .any()
        .meta({
          description:
            'The new Lambda function to call when all of the intents required slots are provided and the intent is ready for fulfillment.',
        }),
    )
    .exactOptional(),
  slotPriorities: z
    .intersection(
      SlotPrioritiesListSchema,
      z
        .any()
        .meta({
          description: 'A new list of slots and their priorities that are contained by the intent.',
        }),
    )
    .exactOptional(),
  intentConfirmationSetting: z
    .intersection(
      IntentConfirmationSettingSchema,
      z
        .any()
        .meta({
          description:
            'New prompts that Amazon Lex sends to the user to confirm the completion of an intent.',
        }),
    )
    .exactOptional(),
  intentClosingSetting: z
    .intersection(
      IntentClosingSettingSchema,
      z
        .any()
        .meta({
          description: 'The new response that Amazon Lex sends the user when the intent is closed.',
        }),
    )
    .exactOptional(),
  inputContexts: z
    .intersection(
      InputContextsListSchema,
      z
        .any()
        .meta({
          description:
            'A new list of contexts that must be active in order for Amazon Lex to consider the intent.',
        }),
    )
    .exactOptional(),
  outputContexts: z
    .intersection(
      OutputContextsListSchema,
      z
        .any()
        .meta({
          description:
            'A new list of contexts that Amazon Lex activates when the intent is fulfilled.',
        }),
    )
    .exactOptional(),
  kendraConfiguration: z
    .intersection(
      KendraConfigurationSchema,
      z
        .any()
        .meta({
          description: 'New configuration settings for connecting to an Amazon Kendra index.',
        }),
    )
    .exactOptional(),
  initialResponseSetting: z
    .intersection(InitialResponseSettingSchema, z.any().meta({ description: '<p/>' }))
    .exactOptional(),
})

export type UpdateIntentRequest = z.infer<typeof UpdateIntentRequestSchema>

export const UpdateResourcePolicyRequestSchema = z.object({
  policy: z.intersection(
    PolicySchema,
    z
      .any()
      .meta({
        description:
          '<p>A resource policy to add to the resource. The policy is a JSON structure that contains one or more statements that define the policy. The policy must follow the IAM syntax. For more information about the contents of a JSON policy document, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies.html"> IAM JSON policy reference </a>. </p> <p>If the policy isn\'t valid, Amazon Lex returns a validation exception.</p>',
      }),
  ),
})

export type UpdateResourcePolicyRequest = z.infer<typeof UpdateResourcePolicyRequestSchema>

export const UpdateSlotRequestSchema = z.object({
  slotName: z.intersection(NameSchema, z.any().meta({ description: 'The new name for the slot.' })),
  description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'The new description for the slot.' }),
    )
    .exactOptional(),
  slotTypeId: z
    .intersection(
      BuiltInOrCustomSlotTypeIdSchema,
      z
        .any()
        .meta({
          description: 'The unique identifier of the new slot type to associate with this slot. ',
        }),
    )
    .exactOptional(),
  valueElicitationSetting: z.intersection(
    SlotValueElicitationSettingSchema,
    z
      .any()
      .meta({
        description:
          'A new set of prompts that Amazon Lex sends to the user to elicit a response the provides a value for the slot.',
      }),
  ),
  obfuscationSetting: z
    .intersection(
      ObfuscationSettingSchema,
      z
        .any()
        .meta({
          description:
            'New settings that determine how slot values are formatted in Amazon CloudWatch logs. ',
        }),
    )
    .exactOptional(),
  multipleValuesSetting: z
    .intersection(
      MultipleValuesSettingSchema,
      z
        .any()
        .meta({
          description:
            '<p>Determines whether the slot accepts multiple values in one response. Multiple value slots are only available in the en-US locale. If you set this value to <code>true</code> in any other locale, Amazon Lex throws a <code>ValidationException</code>.</p> <p>If the <code>multipleValuesSetting</code> is not set, the default value is <code>false</code>.</p>',
        }),
    )
    .exactOptional(),
  subSlotSetting: z
    .intersection(
      SubSlotSettingSchema,
      z
        .any()
        .meta({
          description:
            'Specifications for the constituent sub slots and the expression for the composite slot.',
        }),
    )
    .exactOptional(),
})

export type UpdateSlotRequest = z.infer<typeof UpdateSlotRequestSchema>

export const UpdateSlotTypeRequestSchema = z.object({
  slotTypeName: z.intersection(
    NameSchema,
    z.any().meta({ description: 'The new name of the slot type.' }),
  ),
  description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'The new description of the slot type.' }),
    )
    .exactOptional(),
  slotTypeValues: z
    .intersection(
      SlotTypeValuesSchema,
      z
        .any()
        .meta({
          description:
            'A new list of values and their optional synonyms that define the values that the slot type can take.',
        }),
    )
    .exactOptional(),
  valueSelectionSetting: z
    .intersection(
      SlotValueSelectionSettingSchema,
      z
        .any()
        .meta({
          description:
            'The strategy that Amazon Lex should use when deciding on a value from the list of slot type values.',
        }),
    )
    .exactOptional(),
  parentSlotTypeSignature: z
    .intersection(
      SlotTypeSignatureSchema,
      z
        .any()
        .meta({
          description:
            'The new built-in slot type that should be used as the parent of this slot type.',
        }),
    )
    .exactOptional(),
  externalSourceSetting: ExternalSourceSettingSchema.exactOptional(),
  compositeSlotTypeSetting: z
    .intersection(
      CompositeSlotTypeSettingSchema,
      z.any().meta({ description: 'Specifications for a composite slot type.' }),
    )
    .exactOptional(),
})

export type UpdateSlotTypeRequest = z.infer<typeof UpdateSlotTypeRequestSchema>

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

export const putBotsBotIdBotversionsBotVersionBotlocalesLocaleIdCustomvocabularyDEFAULTBatchcreateHandler =
  defineHandler({
    param: z.object({
      botId: z
        .string()
        .regex(/^[0-9a-zA-Z]+$/)
        .length(10),
      botVersion: z
        .string()
        .regex(/^(DRAFT|[0-9]+)$/)
        .min(1)
        .max(5),
      localeId: z.string(),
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
      customVocabularyItemList: z
        .array(NewCustomVocabularyItemSchema)
        .min(1)
        .max(10)
        .meta({
          description:
            'A list of new custom vocabulary items. Each entry must contain a phrase and can optionally contain a displayAs and/or a weight.',
        }),
    }),
    response: BatchCreateCustomVocabularyItemResponseSchema,
  })

export const postBotsBotIdBotversionsBotVersionBotlocalesLocaleIdCustomvocabularyDEFAULTBatchdeleteHandler =
  defineHandler({
    param: z.object({
      botId: z
        .string()
        .regex(/^[0-9a-zA-Z]+$/)
        .length(10),
      botVersion: z
        .string()
        .regex(/^(DRAFT|[0-9]+)$/)
        .min(1)
        .max(5),
      localeId: z.string(),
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
      customVocabularyItemList: z
        .array(CustomVocabularyEntryIdSchema)
        .min(1)
        .max(10)
        .meta({
          description:
            'A list of custom vocabulary items requested to be deleted. Each entry must contain the unique custom vocabulary entry identifier.',
        }),
    }),
    response: BatchDeleteCustomVocabularyItemResponseSchema,
  })

export const putBotsBotIdBotversionsBotVersionBotlocalesLocaleIdCustomvocabularyDEFAULTBatchupdateHandler =
  defineHandler({
    param: z.object({
      botId: z
        .string()
        .regex(/^[0-9a-zA-Z]+$/)
        .length(10),
      botVersion: z
        .string()
        .regex(/^(DRAFT|[0-9]+)$/)
        .min(1)
        .max(5),
      localeId: z.string(),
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
      customVocabularyItemList: z
        .array(CustomVocabularyItemSchema)
        .min(1)
        .max(10)
        .meta({
          description:
            'A list of custom vocabulary items with updated fields. Each entry must contain a phrase and can optionally contain a displayAs and/or a weight.',
        }),
    }),
    response: BatchUpdateCustomVocabularyItemResponseSchema,
  })

export const getBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIndexHandler = defineHandler({
  param: z.object({
    botId: z
      .string()
      .regex(/^[0-9a-zA-Z]+$/)
      .length(10),
    botVersion: z
      .string()
      .regex(/^(DRAFT|[0-9]+)$/)
      .min(1)
      .max(5),
    localeId: z.string(),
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
  response: DescribeBotLocaleResponseSchema,
})

export const putBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIndexHandler = defineHandler({
  param: z.object({
    botId: z
      .string()
      .regex(/^[0-9a-zA-Z]+$/)
      .length(10),
    botVersion: z
      .string()
      .regex(/^DRAFT$/)
      .length(5),
    localeId: z.string(),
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
      .meta({ description: 'The new description of the locale.' })
      .exactOptional(),
    nluIntentConfidenceThreshold: z
      .number()
      .min(0)
      .max(1)
      .meta({
        description:
          'The new confidence threshold where Amazon Lex inserts the <code>AMAZON.FallbackIntent</code> and <code>AMAZON.KendraSearchIntent</code> intents in the list of possible intents for an utterance.',
      }),
    voiceSettings: z
      .object({
        voiceId: z
          .intersection(
            VoiceIdSchema,
            z.any().meta({ description: 'The identifier of the Amazon Polly voice to use.' }),
          )
          .exactOptional(),
        engine: z
          .intersection(
            VoiceEngineSchema,
            z
              .any()
              .meta({
                description:
                  '<p>Indicates the type of Amazon Polly voice that Amazon Lex should use for voice interaction with the user. For more information, see the <a href="https://docs.aws.amazon.com/polly/latest/dg/API_SynthesizeSpeech.html#polly-SynthesizeSpeech-request-Engine"> <code>engine</code> parameter of the <code>SynthesizeSpeech</code> operation</a> in the <i>Amazon Polly developer guide</i>.</p> <p>If you do not specify a value, the default is <code>standard</code>.</p>',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description: 'Defines settings for using an Amazon Polly voice to communicate with a user.',
      })
      .exactOptional(),
  }),
  response: UpdateBotLocaleResponseSchema,
})

export const postBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIndexHandler = defineHandler({
  param: z.object({
    botId: z
      .string()
      .regex(/^[0-9a-zA-Z]+$/)
      .length(10),
    botVersion: z
      .string()
      .regex(/^DRAFT$/)
      .length(5),
    localeId: z.string(),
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
  response: BuildBotLocaleResponseSchema,
})

export const deleteBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIndexHandler = defineHandler({
  param: z.object({
    botId: z
      .string()
      .regex(/^[0-9a-zA-Z]+$/)
      .length(10),
    botVersion: z
      .string()
      .regex(/^DRAFT$/)
      .length(5),
    localeId: z.string(),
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
  response: DeleteBotLocaleResponseSchema,
})

export const putBotsIndexHandler = defineHandler({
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
    botName: z
      .string()
      .regex(/^([0-9a-zA-Z][_-]?)+$/)
      .min(1)
      .max(100)
      .meta({
        description:
          'The name of the bot. The bot name must be unique in the account that creates the bot.',
      }),
    description: z
      .string()
      .min(0)
      .max(200)
      .meta({
        description:
          'A description of the bot. It appears in lists to help you identify a particular bot.',
      })
      .exactOptional(),
    roleArn: z
      .string()
      .regex(/^arn:aws:iam::[0-9]{12}:role\/.*$/)
      .min(32)
      .max(2048)
      .meta({
        description:
          'The Amazon Resource Name (ARN) of an IAM role that has permission to access the bot.',
      }),
    dataPrivacy: z
      .object({
        childDirected: z
          .intersection(
            ChildDirectedSchema,
            z
              .any()
              .meta({
                description:
                  'For each Amazon Lex bot created with the Amazon Lex Model Building Service, you must specify whether your use of Amazon Lex is related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to the Children\'s Online Privacy Protection Act (COPPA) by specifying <code>true</code> or <code>false</code> in the <code>childDirected</code> field. By specifying <code>true</code> in the <code>childDirected</code> field, you confirm that your use of Amazon Lex <b>is</b> related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA. By specifying <code>false</code> in the <code>childDirected</code> field, you confirm that your use of Amazon Lex <b>is not</b> related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA. You may not specify a default value for the <code>childDirected</code> field that does not accurately reflect whether your use of Amazon Lex is related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA. If your use of Amazon Lex relates to a website, program, or other application that is directed in whole or in part, to children under age 13, you must obtain any required verifiable parental consent under COPPA. For information regarding the use of Amazon Lex in connection with websites, programs, or other applications that are directed or targeted, in whole or in part, to children under age 13, see the <a href="https://aws.amazon.com/lex/faqs#data-security">Amazon Lex FAQ</a>.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'By default, data stored by Amazon Lex is encrypted. The <code>DataPrivacy</code> structure provides settings that determine how Amazon Lex handles special cases of securing the data for your bot. ',
      }),
    idleSessionTTLInSeconds: z
      .int()
      .min(60)
      .max(86400)
      .meta({
        description:
          "<p>The time, in seconds, that Amazon Lex should keep information about a user's conversation with the bot. </p> <p>A user interaction remains active for the amount of time specified. If no conversation occurs during this time, the session expires and Amazon Lex deletes any data provided before the timeout.</p> <p>You can specify between 60 (1 minute) and 86,400 (24 hours) seconds.</p>",
      }),
    botTags: z
      .record(z.string(), TagValueSchema)
      .meta({
        description:
          "A list of tags to add to the bot. You can only add tags when you create a bot. You can't use the <code>UpdateBot</code> operation to update tags. To update tags, use the <code>TagResource</code> operation.",
      })
      .exactOptional(),
    testBotAliasTags: z
      .record(z.string(), TagValueSchema)
      .meta({
        description:
          "A list of tags to add to the test alias for a bot. You can only add tags when you create a bot. You can't use the <code>UpdateAlias</code> operation to update tags. To update tags on the test alias, use the <code>TagResource</code> operation.",
      })
      .exactOptional(),
    botType: z
      .enum(['Bot', 'BotNetwork'])
      .meta({ description: 'The type of a bot to create.' })
      .exactOptional(),
    botMembers: z
      .array(BotMemberSchema)
      .min(0)
      .max(10)
      .meta({ description: 'The list of bot members in a network to be created.' })
      .exactOptional(),
  }),
  response: CreateBotResponseSchema,
})

export const postBotsIndexHandler = defineHandler({
  query: z.object({
    maxResults: z.string().exactOptional(),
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
  json: z.object({
    sortBy: z
      .object({
        attribute: z
          .intersection(
            BotSortAttributeSchema,
            z.any().meta({ description: 'The attribute to use to sort the list of bots.' }),
          )
          .exactOptional(),
        order: z
          .intersection(
            SortOrderSchema,
            z
              .any()
              .meta({
                description: 'The order to sort the list. You can choose ascending or descending.',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Specifies attributes for sorting a list of bots.' })
      .exactOptional(),
    filters: z
      .array(BotFilterSchema)
      .min(1)
      .max(2)
      .meta({
        description:
          'Provides the specification of a filter used to limit the bots in the response to only those that match the filter specification. You can only specify one filter and one string to filter on.',
      })
      .exactOptional(),
    maxResults: z
      .int()
      .min(1)
      .max(1000)
      .meta({
        description:
          'The maximum number of bots to return in each page of results. If there are fewer results than the maximum page size, only the actual number of results are returned.',
      })
      .exactOptional(),
    nextToken: z
      .string()
      .meta({
        description:
          '<p>If the response from the <code>ListBots</code> operation contains more results than specified in the <code>maxResults</code> parameter, a token is returned in the response. </p> <p>Use the returned token in the <code>nextToken</code> parameter of a <code>ListBots</code> request to return the next page of results. For a complete set of results, call the <code>ListBots</code> operation until the <code>nextToken</code> returned in the response is null.</p>',
      })
      .exactOptional(),
  }),
  response: ListBotsResponseSchema,
})

export const putBotsBotIdBotaliasesIndexHandler = defineHandler({
  param: z.object({
    botId: z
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
  json: z.object({
    botAliasName: z
      .string()
      .regex(/^([0-9a-zA-Z][_-]?)+$/)
      .min(1)
      .max(100)
      .meta({ description: 'The alias to create. The name must be unique for the bot.' }),
    description: z
      .string()
      .min(0)
      .max(200)
      .meta({
        description: 'A description of the alias. Use this description to help identify the alias.',
      })
      .exactOptional(),
    botVersion: z
      .string()
      .regex(/^[0-9]+$/)
      .min(1)
      .max(5)
      .meta({
        description:
          'The version of the bot that this alias points to. You can use the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_UpdateBotAlias.html">UpdateBotAlias</a> operation to change the bot version associated with the alias.',
      })
      .exactOptional(),
    botAliasLocaleSettings: z
      .record(z.string(), BotAliasLocaleSettingsSchema)
      .meta({
        description:
          'Maps configuration information to a specific locale. You can use this parameter to specify a specific Lambda function to run different functions in different locales.',
      })
      .exactOptional(),
    conversationLogSettings: z
      .object({
        textLogSettings: z
          .intersection(
            TextLogSettingsListSchema,
            z
              .any()
              .meta({
                description: 'The Amazon CloudWatch Logs settings for logging text and metadata.',
              }),
          )
          .exactOptional(),
        audioLogSettings: z
          .intersection(
            AudioLogSettingsListSchema,
            z
              .any()
              .meta({ description: 'The Amazon S3 settings for logging audio to an S3 bucket.' }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Configures conversation logging that saves audio, text, and metadata for the conversations with your users.',
      })
      .exactOptional(),
    sentimentAnalysisSettings: z
      .object({
        detectSentiment: z
          .intersection(
            BooleanSchema,
            z
              .any()
              .meta({
                description:
                  'Sets whether Amazon Lex uses Amazon Comprehend to detect the sentiment of user utterances.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Determines whether Amazon Lex will use Amazon Comprehend to detect the sentiment of user utterances.',
      })
      .exactOptional(),
    tags: z
      .record(z.string(), TagValueSchema)
      .meta({
        description:
          "A list of tags to add to the bot alias. You can only add tags when you create an alias, you can't use the <code>UpdateBotAlias</code> operation to update the tags on a bot alias. To update tags, use the <code>TagResource</code> operation.",
      })
      .exactOptional(),
  }),
  response: CreateBotAliasResponseSchema,
})

export const postBotsBotIdBotaliasesIndexHandler = defineHandler({
  param: z.object({
    botId: z
      .string()
      .regex(/^[0-9a-zA-Z]+$/)
      .length(10),
  }),
  query: z.object({
    maxResults: z.string().exactOptional(),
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
  json: z.object({
    maxResults: z
      .int()
      .min(1)
      .max(1000)
      .meta({
        description:
          'The maximum number of aliases to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
      })
      .exactOptional(),
    nextToken: z
      .string()
      .meta({
        description:
          'If the response from the <code>ListBotAliases</code> operation contains more results than specified in the <code>maxResults</code> parameter, a token is returned in the response. Use that token in the <code>nextToken</code> parameter to return the next page of results.',
      })
      .exactOptional(),
  }),
  response: ListBotAliasesResponseSchema,
})

export const putBotsBotIdBotversionsBotVersionBotlocalesIndexHandler = defineHandler({
  param: z.object({
    botId: z
      .string()
      .regex(/^[0-9a-zA-Z]+$/)
      .length(10),
    botVersion: z
      .string()
      .regex(/^DRAFT$/)
      .length(5),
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
    localeId: z
      .string()
      .meta({
        description:
          'The identifier of the language and locale that the bot will be used in. The string must match one of the supported locales. All of the intents, slot types, and slots used in the bot must have the same locale. For more information, see <a href="https://docs.aws.amazon.com/lexv2/latest/dg/how-languages.html">Supported languages</a>.',
      }),
    description: z
      .string()
      .min(0)
      .max(200)
      .meta({
        description:
          'A description of the bot locale. Use this to help identify the bot locale in lists.',
      })
      .exactOptional(),
    nluIntentConfidenceThreshold: z
      .number()
      .min(0)
      .max(1)
      .meta({
        description:
          '<p>Determines the threshold where Amazon Lex will insert the <code>AMAZON.FallbackIntent</code>, <code>AMAZON.KendraSearchIntent</code>, or both when returning alternative intents. <code>AMAZON.FallbackIntent</code> and <code>AMAZON.KendraSearchIntent</code> are only inserted if they are configured for the bot.</p> <p>For example, suppose a bot is configured with the confidence threshold of 0.80 and the <code>AMAZON.FallbackIntent</code>. Amazon Lex returns three alternative intents with the following confidence scores: IntentA (0.70), IntentB (0.60), IntentC (0.50). The response from the <code>RecognizeText</code> operation would be:</p> <ul> <li> <p>AMAZON.FallbackIntent</p> </li> <li> <p>IntentA</p> </li> <li> <p>IntentB</p> </li> <li> <p>IntentC</p> </li> </ul>',
      }),
    voiceSettings: z
      .object({
        voiceId: z
          .intersection(
            VoiceIdSchema,
            z.any().meta({ description: 'The identifier of the Amazon Polly voice to use.' }),
          )
          .exactOptional(),
        engine: z
          .intersection(
            VoiceEngineSchema,
            z
              .any()
              .meta({
                description:
                  '<p>Indicates the type of Amazon Polly voice that Amazon Lex should use for voice interaction with the user. For more information, see the <a href="https://docs.aws.amazon.com/polly/latest/dg/API_SynthesizeSpeech.html#polly-SynthesizeSpeech-request-Engine"> <code>engine</code> parameter of the <code>SynthesizeSpeech</code> operation</a> in the <i>Amazon Polly developer guide</i>.</p> <p>If you do not specify a value, the default is <code>standard</code>.</p>',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description: 'Defines settings for using an Amazon Polly voice to communicate with a user.',
      })
      .exactOptional(),
  }),
  response: CreateBotLocaleResponseSchema,
})

export const postBotsBotIdBotversionsBotVersionBotlocalesIndexHandler = defineHandler({
  param: z.object({
    botId: z
      .string()
      .regex(/^[0-9a-zA-Z]+$/)
      .length(10),
    botVersion: z
      .string()
      .regex(/^(DRAFT|[0-9]+)$/)
      .min(1)
      .max(5),
  }),
  query: z.object({
    maxResults: z.string().exactOptional(),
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
  json: z.object({
    sortBy: z
      .object({
        attribute: z
          .intersection(
            BotLocaleSortAttributeSchema,
            z.any().meta({ description: 'The bot locale attribute to sort by.' }),
          )
          .exactOptional(),
        order: z
          .intersection(
            SortOrderSchema,
            z
              .any()
              .meta({
                description:
                  'Specifies whether to sort the bot locales in ascending or descending order.',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Specifies attributes for sorting a list of bot locales.' })
      .exactOptional(),
    filters: z
      .array(BotLocaleFilterSchema)
      .length(1)
      .meta({
        description:
          'Provides the specification for a filter used to limit the response to only those locales that match the filter specification. You can only specify one filter and one value to filter on.',
      })
      .exactOptional(),
    maxResults: z
      .int()
      .min(1)
      .max(1000)
      .meta({
        description:
          'The maximum number of aliases to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
      })
      .exactOptional(),
    nextToken: z
      .string()
      .meta({
        description:
          'If the response from the <code>ListBotLocales</code> operation contains more results than specified in the <code>maxResults</code> parameter, a token is returned in the response. Use that token as the <code>nextToken</code> parameter to return the next page of results. ',
      })
      .exactOptional(),
  }),
  response: ListBotLocalesResponseSchema,
})

export const putBotsBotIdBotversionsIndexHandler = defineHandler({
  param: z.object({
    botId: z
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
  json: z.object({
    description: z
      .string()
      .min(0)
      .max(200)
      .meta({
        description:
          'A description of the version. Use the description to help identify the version in lists.',
      })
      .exactOptional(),
    botVersionLocaleSpecification: z
      .record(z.string(), BotVersionLocaleDetailsSchema)
      .meta({
        description:
          'Specifies the locales that Amazon Lex adds to this version. You can choose the <code>Draft</code> version or any other previously published version for each locale. When you specify a source version, the locale data is copied from the source version to the new version.',
      }),
  }),
  response: CreateBotVersionResponseSchema,
})

export const postBotsBotIdBotversionsIndexHandler = defineHandler({
  param: z.object({
    botId: z
      .string()
      .regex(/^[0-9a-zA-Z]+$/)
      .length(10),
  }),
  query: z.object({
    maxResults: z.string().exactOptional(),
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
  json: z.object({
    sortBy: z
      .object({
        attribute: z
          .intersection(
            BotVersionSortAttributeSchema,
            z.any().meta({ description: 'The attribute to use to sort the list of versions.' }),
          )
          .exactOptional(),
        order: z
          .intersection(
            SortOrderSchema,
            z
              .any()
              .meta({
                description:
                  'The order to sort the list. You can specify ascending or descending order.',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Specifies attributes for sorting a list of bot versions.' })
      .exactOptional(),
    maxResults: z
      .int()
      .min(1)
      .max(1000)
      .meta({
        description:
          'The maximum number of versions to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
      })
      .exactOptional(),
    nextToken: z
      .string()
      .meta({
        description:
          'If the response to the <code>ListBotVersion</code> operation contains more results than specified in the <code>maxResults</code> parameter, a token is returned in the response. Use that token in the <code>nextToken</code> parameter to return the next page of results.',
      })
      .exactOptional(),
  }),
  response: ListBotVersionsResponseSchema,
})

export const putBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIndexHandler = defineHandler(
  {
    param: z.object({
      botId: z
        .string()
        .regex(/^[0-9a-zA-Z]+$/)
        .length(10),
      botVersion: z
        .string()
        .regex(/^DRAFT$/)
        .length(5),
      localeId: z.string(),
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
      intentName: z
        .string()
        .regex(/^([0-9a-zA-Z][_-]?)+$/)
        .min(1)
        .max(100)
        .meta({
          description:
            'The name of the intent. Intent names must be unique in the locale that contains the intent and cannot match the name of any built-in intent.',
        }),
      description: z
        .string()
        .min(0)
        .max(200)
        .meta({
          description:
            'A description of the intent. Use the description to help identify the intent in lists.',
        })
        .exactOptional(),
      parentIntentSignature: z
        .string()
        .meta({
          description: 'A unique identifier for the built-in intent to base this intent on.',
        })
        .exactOptional(),
      sampleUtterances: z
        .array(SampleUtteranceSchema)
        .meta({
          description:
            '<p>An array of strings that a user might say to signal the intent. For example, "I want a pizza", or "I want a {PizzaSize} pizza". </p> <p>In an utterance, slot names are enclosed in curly braces ("{", "}") to indicate where they should be displayed in the utterance shown to the user.. </p>',
        })
        .exactOptional(),
      dialogCodeHook: z
        .object({
          enabled: z
            .intersection(
              BooleanSchema,
              z
                .any()
                .meta({
                  description: 'Enables the dialog code hook so that it processes user requests.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'Settings that determine the Lambda function that Amazon Lex uses for processing user responses.',
        })
        .exactOptional(),
      fulfillmentCodeHook: z
        .object({
          enabled: z
            .intersection(
              BooleanSchema,
              z
                .any()
                .meta({
                  description:
                    'Indicates whether a Lambda function should be invoked to fulfill a specific intent.',
                }),
            )
            .exactOptional(),
          postFulfillmentStatusSpecification: z
            .intersection(
              PostFulfillmentStatusSpecificationSchema,
              z
                .any()
                .meta({
                  description:
                    'Provides settings for messages sent to the user for after the Lambda fulfillment function completes. Post-fulfillment messages can be sent for both streaming and non-streaming conversations.',
                }),
            )
            .exactOptional(),
          fulfillmentUpdatesSpecification: z
            .intersection(
              FulfillmentUpdatesSpecificationSchema,
              z
                .any()
                .meta({
                  description:
                    'Provides settings for update messages sent to the user for long-running Lambda fulfillment functions. Fulfillment updates can be used only with streaming conversations.',
                }),
            )
            .exactOptional(),
          active: z
            .intersection(
              BoxedBooleanSchema,
              z
                .any()
                .meta({
                  description:
                    "Determines whether the fulfillment code hook is used. When <code>active</code> is false, the code hook doesn't run.",
                }),
            )
            .exactOptional(),
        })
        .meta({
          description: 'Determines if a Lambda function should be invoked for a specific intent.',
        })
        .exactOptional(),
      intentConfirmationSetting: z
        .object({
          promptSpecification: z
            .intersection(
              PromptSpecificationSchema,
              z
                .any()
                .meta({
                  description:
                    '<p>Prompts the user to confirm the intent. This question should have a yes or no answer.</p> <p>Amazon Lex uses this prompt to ensure that the user acknowledges that the intent is ready for fulfillment. For example, with the <code>OrderPizza</code> intent, you might want to confirm that the order is correct before placing it. For other intents, such as intents that simply respond to user questions, you might not need to ask the user for confirmation before providing the information. </p>',
                }),
            )
            .exactOptional(),
          declinationResponse: z
            .intersection(
              ResponseSpecificationSchema,
              z
                .any()
                .meta({
                  description:
                    'When the user answers "no" to the question defined in <code>promptSpecification</code>, Amazon Lex responds with this response to acknowledge that the intent was canceled. ',
                }),
            )
            .exactOptional(),
          active: z
            .intersection(
              BoxedBooleanSchema,
              z
                .any()
                .meta({
                  description:
                    "Specifies whether the intent's confirmation is sent to the user. When this field is false, confirmation and declination responses aren't sent. If the <code>active</code> field isn't specified, the default is true.",
                }),
            )
            .exactOptional(),
          confirmationResponse: ResponseSpecificationSchema.exactOptional(),
          confirmationNextStep: z
            .intersection(
              DialogStateSchema,
              z
                .any()
                .meta({
                  description:
                    'Specifies the next step that the bot executes when the customer confirms the intent.',
                }),
            )
            .exactOptional(),
          confirmationConditional: z
            .intersection(
              ConditionalSpecificationSchema,
              z
                .any()
                .meta({
                  description:
                    'A list of conditional branches to evaluate after the intent is closed.',
                }),
            )
            .exactOptional(),
          declinationNextStep: z
            .intersection(
              DialogStateSchema,
              z
                .any()
                .meta({
                  description:
                    'Specifies the next step that the bot executes when the customer declines the intent.',
                }),
            )
            .exactOptional(),
          declinationConditional: z
            .intersection(
              ConditionalSpecificationSchema,
              z
                .any()
                .meta({
                  description:
                    'A list of conditional branches to evaluate after the intent is declined.',
                }),
            )
            .exactOptional(),
          failureResponse: ResponseSpecificationSchema.exactOptional(),
          failureNextStep: z
            .intersection(
              DialogStateSchema,
              z
                .any()
                .meta({
                  description:
                    'The next step to take in the conversation if the confirmation step fails.',
                }),
            )
            .exactOptional(),
          failureConditional: ConditionalSpecificationSchema.exactOptional(),
          codeHook: z
            .intersection(
              DialogCodeHookInvocationSettingSchema,
              z
                .any()
                .meta({
                  description:
                    "The <code>DialogCodeHookInvocationSetting</code> object associated with intent's confirmation step. The dialog code hook is triggered based on these invocation settings when the confirmation next step or declination next step or failure next step is <code>InvokeDialogCodeHook</code>. ",
                }),
            )
            .exactOptional(),
          elicitationCodeHook: z
            .intersection(
              ElicitationCodeHookInvocationSettingSchema,
              z
                .any()
                .meta({
                  description:
                    'The <code>DialogCodeHookInvocationSetting</code> used when the code hook is invoked during confirmation prompt retries.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'Provides a prompt for making sure that the user is ready for the intent to be fulfilled.',
        })
        .exactOptional(),
      intentClosingSetting: z
        .object({
          closingResponse: z
            .intersection(
              ResponseSpecificationSchema,
              z
                .any()
                .meta({
                  description:
                    'The response that Amazon Lex sends to the user when the intent is complete.',
                }),
            )
            .exactOptional(),
          active: z
            .intersection(
              BoxedBooleanSchema,
              z
                .any()
                .meta({
                  description:
                    "Specifies whether an intent's closing response is used. When this field is false, the closing response isn't sent to the user. If the <code>active</code> field isn't specified, the default is true.",
                }),
            )
            .exactOptional(),
          nextStep: z
            .intersection(
              DialogStateSchema,
              z
                .any()
                .meta({
                  description:
                    "Specifies the next step that the bot executes after playing the intent's closing response.",
                }),
            )
            .exactOptional(),
          conditional: z
            .intersection(
              ConditionalSpecificationSchema,
              z
                .any()
                .meta({
                  description:
                    "A list of conditional branches associated with the intent's closing response. These branches are executed when the <code>nextStep</code> attribute is set to <code>EvalutateConditional</code>.",
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'Provides a statement the Amazon Lex conveys to the user when the intent is successfully fulfilled.',
        })
        .exactOptional(),
      inputContexts: z
        .array(InputContextSchema)
        .min(0)
        .max(5)
        .meta({
          description:
            '<p>A list of contexts that must be active for this intent to be considered by Amazon Lex.</p> <p>When an intent has an input context list, Amazon Lex only considers using the intent in an interaction with the user when the specified contexts are included in the active context list for the session. If the contexts are not active, then Amazon Lex will not use the intent.</p> <p>A context can be automatically activated using the <code>outputContexts</code> property or it can be set at runtime.</p> <p> For example, if there are two intents with different input contexts that respond to the same utterances, only the intent with the active context will respond.</p> <p>An intent may have up to 5 input contexts. If an intent has multiple input contexts, all of the contexts must be active to consider the intent.</p>',
        })
        .exactOptional(),
      outputContexts: z
        .array(OutputContextSchema)
        .min(0)
        .max(10)
        .meta({
          description:
            '<p>A lists of contexts that the intent activates when it is fulfilled.</p> <p>You can use an output context to indicate the intents that Amazon Lex should consider for the next turn of the conversation with a customer. </p> <p>When you use the <code>outputContextsList</code> property, all of the contexts specified in the list are activated when the intent is fulfilled. You can set up to 10 output contexts. You can also set the number of conversation turns that the context should be active, or the length of time that the context should be active.</p>',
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
                    'The Amazon Resource Name (ARN) of the Amazon Kendra index that you want the AMAZON.KendraSearchIntent intent to search. The index must be in the same account and Region as the Amazon Lex bot.',
                }),
            )
            .exactOptional(),
          queryFilterStringEnabled: z
            .intersection(
              BooleanSchema,
              z
                .any()
                .meta({
                  description:
                    'Determines whether the AMAZON.KendraSearchIntent intent uses a custom query string to query the Amazon Kendra index.',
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
                    'A query filter that Amazon Lex sends to Amazon Kendra to filter the response from a query. The filter is in the format defined by Amazon Kendra. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/filtering.html">Filtering queries</a>.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            "Provides configuration information for the AMAZON.KendraSearchIntent intent. When you use this intent, Amazon Lex searches the specified Amazon Kendra index and returns documents from the index that match the user's utterance.",
        })
        .exactOptional(),
      initialResponseSetting: z
        .object({
          initialResponse: ResponseSpecificationSchema.exactOptional(),
          nextStep: z
            .intersection(
              DialogStateSchema,
              z.any().meta({ description: 'The next step in the conversation.' }),
            )
            .exactOptional(),
          conditional: ConditionalSpecificationSchema.exactOptional(),
          codeHook: DialogCodeHookInvocationSettingSchema.exactOptional(),
        })
        .meta({
          description:
            'Configuration setting for a response sent to the user before Amazon Lex starts eliciting slots.',
        })
        .exactOptional(),
    }),
    response: CreateIntentResponseSchema,
  },
)

export const postBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIndexHandler =
  defineHandler({
    param: z.object({
      botId: z
        .string()
        .regex(/^[0-9a-zA-Z]+$/)
        .length(10),
      botVersion: z
        .string()
        .regex(/^(DRAFT|[0-9]+)$/)
        .min(1)
        .max(5),
      localeId: z.string(),
    }),
    query: z.object({
      maxResults: z.string().exactOptional(),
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
    json: z.object({
      sortBy: z
        .object({
          attribute: z
            .intersection(
              IntentSortAttributeSchema,
              z.any().meta({ description: 'The attribute to use to sort the list of intents.' }),
            )
            .exactOptional(),
          order: z
            .intersection(
              SortOrderSchema,
              z
                .any()
                .meta({
                  description:
                    'The order to sort the list. You can choose ascending or descending.',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'Specifies attributes for sorting a list of intents.' })
        .exactOptional(),
      filters: z
        .array(IntentFilterSchema)
        .length(1)
        .meta({
          description:
            'Provides the specification of a filter used to limit the intents in the response to only those that match the filter specification. You can only specify one filter and only one string to filter on.',
        })
        .exactOptional(),
      maxResults: z
        .int()
        .min(1)
        .max(1000)
        .meta({
          description:
            'The maximum number of intents to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
        })
        .exactOptional(),
      nextToken: z
        .string()
        .meta({
          description:
            '<p>If the response from the <code>ListIntents</code> operation contains more results than specified in the <code>maxResults</code> parameter, a token is returned in the response.</p> <p>Use the returned token in the <code>nextToken</code> parameter of a <code>ListIntents</code> request to return the next page of results. For a complete set of results, call the <code>ListIntents</code> operation until the <code>nextToken</code> returned in the response is null.</p>',
        })
        .exactOptional(),
    }),
    response: ListIntentsResponseSchema,
  })

export const putBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdSlotsIndexHandler =
  defineHandler({
    param: z.object({
      botId: z
        .string()
        .regex(/^[0-9a-zA-Z]+$/)
        .length(10),
      botVersion: z
        .string()
        .regex(/^DRAFT$/)
        .length(5),
      localeId: z.string(),
      intentId: z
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
    json: z.object({
      slotName: z
        .string()
        .regex(/^([0-9a-zA-Z][_-]?)+$/)
        .min(1)
        .max(100)
        .meta({
          description:
            'The name of the slot. Slot names must be unique within the bot that contains the slot.',
        }),
      description: z
        .string()
        .min(0)
        .max(200)
        .meta({
          description: 'A description of the slot. Use this to help identify the slot in lists.',
        })
        .exactOptional(),
      slotTypeId: z
        .string()
        .regex(/^((AMAZON\.)[a-zA-Z_]+?|[0-9a-zA-Z]+)$/)
        .min(1)
        .max(25)
        .meta({
          description:
            'The unique identifier for the slot type associated with this slot. The slot type determines the values that can be entered into the slot.',
        })
        .exactOptional(),
      valueElicitationSetting: z
        .object({
          defaultValueSpecification: z
            .intersection(
              SlotDefaultValueSpecificationSchema,
              z
                .any()
                .meta({
                  description:
                    "A list of default values for a slot. Default values are used when Amazon Lex hasn't determined a value for a slot. You can specify default values from context variables, session attributes, and defined values.",
                }),
            )
            .exactOptional(),
          slotConstraint: z
            .intersection(
              SlotConstraintSchema,
              z.any().meta({ description: 'Specifies whether the slot is required or optional.' }),
            )
            .exactOptional(),
          promptSpecification: z
            .intersection(
              PromptSpecificationSchema,
              z
                .any()
                .meta({
                  description:
                    'The prompt that Amazon Lex uses to elicit the slot value from the user.',
                }),
            )
            .exactOptional(),
          sampleUtterances: z
            .intersection(
              SampleUtterancesListSchema,
              z
                .any()
                .meta({
                  description:
                    'If you know a specific pattern that users might respond to an Amazon Lex request for a slot value, you can provide those utterances to improve accuracy. This is optional. In most cases, Amazon Lex is capable of understanding user utterances.',
                }),
            )
            .exactOptional(),
          waitAndContinueSpecification: WaitAndContinueSpecificationSchema.exactOptional(),
          slotCaptureSetting: z
            .intersection(
              SlotCaptureSettingSchema,
              z
                .any()
                .meta({
                  description:
                    'Specifies the settings that Amazon Lex uses when a slot value is successfully entered by a user.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'Specifies the elicitation setting details for constituent sub slots of a composite slot.',
        }),
      obfuscationSetting: z
        .object({
          obfuscationSettingType: z
            .intersection(
              ObfuscationSettingTypeSchema,
              z
                .any()
                .meta({
                  description:
                    'Value that determines whether Amazon Lex obscures slot values in conversation logs. The default is to obscure the values.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description: 'Determines whether Amazon Lex obscures slot values in conversation logs. ',
        })
        .exactOptional(),
      multipleValuesSetting: z
        .object({
          allowMultipleValues: z
            .intersection(
              BooleanSchema,
              z
                .any()
                .meta({
                  description:
                    '<p>Indicates whether a slot can return multiple values. When <code>true</code>, the slot may return more than one value in a response. When <code>false</code>, the slot returns only a single value.</p> <p>Multi-value slots are only available in the en-US locale. If you set this value to <code>true</code> in any other locale, Amazon Lex throws a <code>ValidationException</code>.</p> <p>If the <code>allowMutlipleValues</code> is not set, the default value is <code>false</code>.</p>',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'Indicates whether a slot can return multiple values.' })
        .exactOptional(),
      subSlotSetting: z
        .object({
          expression: z
            .intersection(
              SubSlotExpressionSchema,
              z
                .any()
                .meta({
                  description:
                    'The expression text for defining the constituent sub slots in the composite slot using logical AND and OR operators.',
                }),
            )
            .exactOptional(),
          slotSpecifications: z
            .intersection(
              SubSlotSpecificationMapSchema,
              z
                .any()
                .meta({
                  description: 'Specifications for the constituent sub slots of a composite slot.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'Specifications for the constituent sub slots and the expression for the composite slot.',
        })
        .exactOptional(),
    }),
    response: CreateSlotResponseSchema,
  })

export const postBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdSlotsIndexHandler =
  defineHandler({
    param: z.object({
      botId: z
        .string()
        .regex(/^[0-9a-zA-Z]+$/)
        .length(10),
      botVersion: z
        .string()
        .regex(/^(DRAFT|[0-9]+)$/)
        .min(1)
        .max(5),
      localeId: z.string(),
      intentId: z
        .string()
        .regex(/^[0-9a-zA-Z]+$/)
        .length(10),
    }),
    query: z.object({
      maxResults: z.string().exactOptional(),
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
    json: z.object({
      sortBy: z
        .object({
          attribute: z
            .intersection(
              SlotSortAttributeSchema,
              z.any().meta({ description: 'The attribute to use to sort the list.' }),
            )
            .exactOptional(),
          order: z
            .intersection(
              SortOrderSchema,
              z
                .any()
                .meta({
                  description:
                    'The order to sort the list. You can choose ascending or descending.',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'Specifies attributes for sorting a list of bots.' })
        .exactOptional(),
      filters: z
        .array(SlotFilterSchema)
        .length(1)
        .meta({
          description:
            'Provides the specification of a filter used to limit the slots in the response to only those that match the filter specification. You can only specify one filter and only one string to filter on.',
        })
        .exactOptional(),
      maxResults: z
        .int()
        .min(1)
        .max(1000)
        .meta({
          description:
            'The maximum number of slots to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
        })
        .exactOptional(),
      nextToken: z
        .string()
        .meta({
          description:
            'If the response from the <code>ListSlots</code> operation contains more results than specified in the <code>maxResults</code> parameter, a token is returned in the response. Use that token in the <code>nextToken</code> parameter to return the next page of results.',
        })
        .exactOptional(),
    }),
    response: ListSlotsResponseSchema,
  })

export const putBotsBotIdBotversionsBotVersionBotlocalesLocaleIdSlottypesIndexHandler =
  defineHandler({
    param: z.object({
      botId: z
        .string()
        .regex(/^[0-9a-zA-Z]+$/)
        .length(10),
      botVersion: z
        .string()
        .regex(/^DRAFT$/)
        .length(5),
      localeId: z.string(),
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
      slotTypeName: z
        .string()
        .regex(/^([0-9a-zA-Z][_-]?)+$/)
        .min(1)
        .max(100)
        .meta({
          description: 'The name for the slot. A slot type name must be unique within the account.',
        }),
      description: z
        .string()
        .min(0)
        .max(200)
        .meta({
          description:
            'A description of the slot type. Use the description to help identify the slot type in lists.',
        })
        .exactOptional(),
      slotTypeValues: z
        .array(SlotTypeValueSchema)
        .min(1)
        .max(10000)
        .meta({
          description:
            'A list of <code>SlotTypeValue</code> objects that defines the values that the slot type can take. Each value can have a list of synonyms, additional values that help train the machine learning model about the values that it resolves for a slot.',
        })
        .exactOptional(),
      valueSelectionSetting: z
        .object({
          resolutionStrategy: z
            .intersection(
              SlotValueResolutionStrategySchema,
              z
                .any()
                .meta({
                  description:
                    "<p>Determines the slot resolution strategy that Amazon Lex uses to return slot type values. The field can be set to one of the following values:</p> <ul> <li> <p>OriginalValue - Returns the value entered by the user, if the user value is similar to the slot value.</p> </li> <li> <p>TopResolution - If there is a resolution list for the slot, return the first value in the resolution list as the slot type value. If there is no resolution list, null is returned.</p> </li> </ul> <p>If you don't specify the valueSelectionStrategy, the default is OriginalValue. </p>",
                }),
            )
            .exactOptional(),
          regexFilter: z
            .intersection(
              SlotValueRegexFilterSchema,
              z
                .any()
                .meta({
                  description: 'A regular expression used to validate the value of a slot.',
                }),
            )
            .exactOptional(),
          advancedRecognitionSetting: z
            .intersection(
              AdvancedRecognitionSettingSchema,
              z
                .any()
                .meta({
                  description:
                    'Provides settings that enable advanced recognition settings for slot values.',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'Contains settings used by Amazon Lex to select a slot value.' })
        .exactOptional(),
      parentSlotTypeSignature: z
        .string()
        .meta({
          description:
            '<p>The built-in slot type used as a parent of this slot type. When you define a parent slot type, the new slot type has the configuration of the parent slot type.</p> <p>Only <code>AMAZON.AlphaNumeric</code> is supported.</p>',
        })
        .exactOptional(),
      externalSourceSetting: z
        .object({
          grammarSlotTypeSetting: z
            .intersection(
              GrammarSlotTypeSettingSchema,
              z
                .any()
                .meta({
                  description:
                    'Settings required for a slot type based on a grammar that you provide.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            "Provides information about the external source of the slot type's definition.",
        })
        .exactOptional(),
      compositeSlotTypeSetting: z
        .object({
          subSlots: z
            .intersection(
              SubSlotTypeListSchema,
              z.any().meta({ description: 'Subslots in the composite slot.' }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'A composite slot is a combination of two or more slots that capture multiple pieces of information in a single user input.',
        })
        .exactOptional(),
    }),
    response: CreateSlotTypeResponseSchema,
  })

export const postBotsBotIdBotversionsBotVersionBotlocalesLocaleIdSlottypesIndexHandler =
  defineHandler({
    param: z.object({
      botId: z
        .string()
        .regex(/^[0-9a-zA-Z]+$/)
        .length(10),
      botVersion: z
        .string()
        .regex(/^(DRAFT|[0-9]+)$/)
        .min(1)
        .max(5),
      localeId: z.string(),
    }),
    query: z.object({
      maxResults: z.string().exactOptional(),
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
    json: z.object({
      sortBy: z
        .object({
          attribute: z
            .intersection(
              SlotTypeSortAttributeSchema,
              z.any().meta({ description: 'The attribute to use to sort the list of slot types.' }),
            )
            .exactOptional(),
          order: z
            .intersection(
              SortOrderSchema,
              z
                .any()
                .meta({
                  description: 'The order to sort the list. You can say ascending or descending.',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'Specifies attributes for sorting a list of slot types.' })
        .exactOptional(),
      filters: z
        .array(SlotTypeFilterSchema)
        .length(1)
        .meta({
          description:
            'Provides the specification of a filter used to limit the slot types in the response to only those that match the filter specification. You can only specify one filter and only one string to filter on.',
        })
        .exactOptional(),
      maxResults: z
        .int()
        .min(1)
        .max(1000)
        .meta({
          description:
            'The maximum number of slot types to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
        })
        .exactOptional(),
      nextToken: z
        .string()
        .meta({
          description:
            'If the response from the <code>ListSlotTypes</code> operation contains more results than specified in the <code>maxResults</code> parameter, a token is returned in the response. Use that token in the <code>nextToken</code> parameter to return the next page of results.',
        })
        .exactOptional(),
    }),
    response: ListSlotTypesResponseSchema,
  })

export const getBotsBotIdIndexHandler = defineHandler({
  param: z.object({
    botId: z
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
  response: DescribeBotResponseSchema,
})

export const putBotsBotIdIndexHandler = defineHandler({
  param: z.object({
    botId: z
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
  json: z.object({
    botName: z
      .string()
      .regex(/^([0-9a-zA-Z][_-]?)+$/)
      .min(1)
      .max(100)
      .meta({
        description:
          'The new name of the bot. The name must be unique in the account that creates the bot.',
      }),
    description: z
      .string()
      .min(0)
      .max(200)
      .meta({ description: 'A description of the bot.' })
      .exactOptional(),
    roleArn: z
      .string()
      .regex(/^arn:aws:iam::[0-9]{12}:role\/.*$/)
      .min(32)
      .max(2048)
      .meta({
        description:
          'The Amazon Resource Name (ARN) of an IAM role that has permissions to access the bot.',
      }),
    dataPrivacy: z
      .object({
        childDirected: z
          .intersection(
            ChildDirectedSchema,
            z
              .any()
              .meta({
                description:
                  'For each Amazon Lex bot created with the Amazon Lex Model Building Service, you must specify whether your use of Amazon Lex is related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to the Children\'s Online Privacy Protection Act (COPPA) by specifying <code>true</code> or <code>false</code> in the <code>childDirected</code> field. By specifying <code>true</code> in the <code>childDirected</code> field, you confirm that your use of Amazon Lex <b>is</b> related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA. By specifying <code>false</code> in the <code>childDirected</code> field, you confirm that your use of Amazon Lex <b>is not</b> related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA. You may not specify a default value for the <code>childDirected</code> field that does not accurately reflect whether your use of Amazon Lex is related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA. If your use of Amazon Lex relates to a website, program, or other application that is directed in whole or in part, to children under age 13, you must obtain any required verifiable parental consent under COPPA. For information regarding the use of Amazon Lex in connection with websites, programs, or other applications that are directed or targeted, in whole or in part, to children under age 13, see the <a href="https://aws.amazon.com/lex/faqs#data-security">Amazon Lex FAQ</a>.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'By default, data stored by Amazon Lex is encrypted. The <code>DataPrivacy</code> structure provides settings that determine how Amazon Lex handles special cases of securing the data for your bot. ',
      }),
    idleSessionTTLInSeconds: z
      .int()
      .min(60)
      .max(86400)
      .meta({
        description:
          "<p>The time, in seconds, that Amazon Lex should keep information about a user's conversation with the bot.</p> <p>A user interaction remains active for the amount of time specified. If no conversation occurs during this time, the session expires and Amazon Lex deletes any data provided before the timeout.</p> <p>You can specify between 60 (1 minute) and 86,400 (24 hours) seconds.</p>",
      }),
    botType: z
      .enum(['Bot', 'BotNetwork'])
      .meta({ description: 'The type of the bot to be updated.' })
      .exactOptional(),
    botMembers: z
      .array(BotMemberSchema)
      .min(0)
      .max(10)
      .meta({
        description: 'The list of bot members in the network associated with the update action.',
      })
      .exactOptional(),
  }),
  response: UpdateBotResponseSchema,
})

export const deleteBotsBotIdIndexHandler = defineHandler({
  param: z.object({
    botId: z
      .string()
      .regex(/^[0-9a-zA-Z]+$/)
      .length(10),
  }),
  query: z.object({ skipResourceInUseCheck: z.stringbool().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteBotResponseSchema,
})

export const getBotsBotIdBotaliasesBotAliasIdIndexHandler = defineHandler({
  param: z.object({
    botAliasId: z
      .string()
      .regex(/^(\bTSTALIASID\b|[0-9a-zA-Z]+)$/)
      .length(10),
    botId: z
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
  response: DescribeBotAliasResponseSchema,
})

export const putBotsBotIdBotaliasesBotAliasIdIndexHandler = defineHandler({
  param: z.object({
    botAliasId: z
      .string()
      .regex(/^(\bTSTALIASID\b|[0-9a-zA-Z]+)$/)
      .length(10),
    botId: z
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
  json: z.object({
    botAliasName: z
      .string()
      .regex(/^([0-9a-zA-Z][_-]?)+$/)
      .min(1)
      .max(100)
      .meta({ description: 'The new name to assign to the bot alias.' }),
    description: z
      .string()
      .min(0)
      .max(200)
      .meta({ description: 'The new description to assign to the bot alias.' })
      .exactOptional(),
    botVersion: z
      .string()
      .regex(/^(DRAFT|[0-9]+)$/)
      .min(1)
      .max(5)
      .meta({ description: 'The new bot version to assign to the bot alias.' })
      .exactOptional(),
    botAliasLocaleSettings: z
      .record(z.string(), BotAliasLocaleSettingsSchema)
      .meta({ description: 'The new Lambda functions to use in each locale for the bot alias.' })
      .exactOptional(),
    conversationLogSettings: z
      .object({
        textLogSettings: z
          .intersection(
            TextLogSettingsListSchema,
            z
              .any()
              .meta({
                description: 'The Amazon CloudWatch Logs settings for logging text and metadata.',
              }),
          )
          .exactOptional(),
        audioLogSettings: z
          .intersection(
            AudioLogSettingsListSchema,
            z
              .any()
              .meta({ description: 'The Amazon S3 settings for logging audio to an S3 bucket.' }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Configures conversation logging that saves audio, text, and metadata for the conversations with your users.',
      })
      .exactOptional(),
    sentimentAnalysisSettings: z
      .object({
        detectSentiment: z
          .intersection(
            BooleanSchema,
            z
              .any()
              .meta({
                description:
                  'Sets whether Amazon Lex uses Amazon Comprehend to detect the sentiment of user utterances.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Determines whether Amazon Lex will use Amazon Comprehend to detect the sentiment of user utterances.',
      })
      .exactOptional(),
  }),
  response: UpdateBotAliasResponseSchema,
})

export const deleteBotsBotIdBotaliasesBotAliasIdIndexHandler = defineHandler({
  param: z.object({
    botAliasId: z
      .string()
      .regex(/^(\bTSTALIASID\b|[0-9a-zA-Z]+)$/)
      .length(10),
    botId: z
      .string()
      .regex(/^[0-9a-zA-Z]+$/)
      .length(10),
  }),
  query: z.object({ skipResourceInUseCheck: z.stringbool().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteBotAliasResponseSchema,
})

export const getBotsBotIdBotversionsBotVersionIndexHandler = defineHandler({
  param: z.object({
    botId: z
      .string()
      .regex(/^[0-9a-zA-Z]+$/)
      .length(10),
    botVersion: z
      .string()
      .regex(/^[0-9]+$/)
      .min(1)
      .max(5),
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
  response: DescribeBotVersionResponseSchema,
})

export const deleteBotsBotIdBotversionsBotVersionIndexHandler = defineHandler({
  param: z.object({
    botId: z
      .string()
      .regex(/^[0-9a-zA-Z]+$/)
      .length(10),
    botVersion: z
      .string()
      .regex(/^[0-9]+$/)
      .min(1)
      .max(5),
  }),
  query: z.object({ skipResourceInUseCheck: z.stringbool().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteBotVersionResponseSchema,
})

export const deleteBotsBotIdBotversionsBotVersionBotlocalesLocaleIdCustomvocabularyHandler =
  defineHandler({
    param: z.object({
      botId: z
        .string()
        .regex(/^[0-9a-zA-Z]+$/)
        .length(10),
      botVersion: z
        .string()
        .regex(/^DRAFT$/)
        .length(5),
      localeId: z.string(),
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
    response: DeleteCustomVocabularyResponseSchema,
  })

export const getBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdIndexHandler =
  defineHandler({
    param: z.object({
      intentId: z
        .string()
        .regex(/^[0-9a-zA-Z]+$/)
        .length(10),
      botId: z
        .string()
        .regex(/^[0-9a-zA-Z]+$/)
        .length(10),
      botVersion: z
        .string()
        .regex(/^(DRAFT|[0-9]+)$/)
        .min(1)
        .max(5),
      localeId: z.string(),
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
    response: DescribeIntentResponseSchema,
  })

export const putBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdIndexHandler =
  defineHandler({
    param: z.object({
      intentId: z
        .string()
        .regex(/^[0-9a-zA-Z]+$/)
        .length(10),
      botId: z
        .string()
        .regex(/^[0-9a-zA-Z]+$/)
        .length(10),
      botVersion: z
        .string()
        .regex(/^DRAFT$/)
        .length(5),
      localeId: z.string(),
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
      intentName: z
        .string()
        .regex(/^([0-9a-zA-Z][_-]?)+$/)
        .min(1)
        .max(100)
        .meta({ description: 'The new name for the intent.' }),
      description: z
        .string()
        .min(0)
        .max(200)
        .meta({ description: 'The new description of the intent.' })
        .exactOptional(),
      parentIntentSignature: z
        .string()
        .meta({
          description:
            'The signature of the new built-in intent to use as the parent of this intent.',
        })
        .exactOptional(),
      sampleUtterances: z
        .array(SampleUtteranceSchema)
        .meta({ description: 'New utterances used to invoke the intent.' })
        .exactOptional(),
      dialogCodeHook: z
        .object({
          enabled: z
            .intersection(
              BooleanSchema,
              z
                .any()
                .meta({
                  description: 'Enables the dialog code hook so that it processes user requests.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'Settings that determine the Lambda function that Amazon Lex uses for processing user responses.',
        })
        .exactOptional(),
      fulfillmentCodeHook: z
        .object({
          enabled: z
            .intersection(
              BooleanSchema,
              z
                .any()
                .meta({
                  description:
                    'Indicates whether a Lambda function should be invoked to fulfill a specific intent.',
                }),
            )
            .exactOptional(),
          postFulfillmentStatusSpecification: z
            .intersection(
              PostFulfillmentStatusSpecificationSchema,
              z
                .any()
                .meta({
                  description:
                    'Provides settings for messages sent to the user for after the Lambda fulfillment function completes. Post-fulfillment messages can be sent for both streaming and non-streaming conversations.',
                }),
            )
            .exactOptional(),
          fulfillmentUpdatesSpecification: z
            .intersection(
              FulfillmentUpdatesSpecificationSchema,
              z
                .any()
                .meta({
                  description:
                    'Provides settings for update messages sent to the user for long-running Lambda fulfillment functions. Fulfillment updates can be used only with streaming conversations.',
                }),
            )
            .exactOptional(),
          active: z
            .intersection(
              BoxedBooleanSchema,
              z
                .any()
                .meta({
                  description:
                    "Determines whether the fulfillment code hook is used. When <code>active</code> is false, the code hook doesn't run.",
                }),
            )
            .exactOptional(),
        })
        .meta({
          description: 'Determines if a Lambda function should be invoked for a specific intent.',
        })
        .exactOptional(),
      slotPriorities: z
        .array(SlotPrioritySchema)
        .meta({
          description: 'A new list of slots and their priorities that are contained by the intent.',
        })
        .exactOptional(),
      intentConfirmationSetting: z
        .object({
          promptSpecification: z
            .intersection(
              PromptSpecificationSchema,
              z
                .any()
                .meta({
                  description:
                    '<p>Prompts the user to confirm the intent. This question should have a yes or no answer.</p> <p>Amazon Lex uses this prompt to ensure that the user acknowledges that the intent is ready for fulfillment. For example, with the <code>OrderPizza</code> intent, you might want to confirm that the order is correct before placing it. For other intents, such as intents that simply respond to user questions, you might not need to ask the user for confirmation before providing the information. </p>',
                }),
            )
            .exactOptional(),
          declinationResponse: z
            .intersection(
              ResponseSpecificationSchema,
              z
                .any()
                .meta({
                  description:
                    'When the user answers "no" to the question defined in <code>promptSpecification</code>, Amazon Lex responds with this response to acknowledge that the intent was canceled. ',
                }),
            )
            .exactOptional(),
          active: z
            .intersection(
              BoxedBooleanSchema,
              z
                .any()
                .meta({
                  description:
                    "Specifies whether the intent's confirmation is sent to the user. When this field is false, confirmation and declination responses aren't sent. If the <code>active</code> field isn't specified, the default is true.",
                }),
            )
            .exactOptional(),
          confirmationResponse: ResponseSpecificationSchema.exactOptional(),
          confirmationNextStep: z
            .intersection(
              DialogStateSchema,
              z
                .any()
                .meta({
                  description:
                    'Specifies the next step that the bot executes when the customer confirms the intent.',
                }),
            )
            .exactOptional(),
          confirmationConditional: z
            .intersection(
              ConditionalSpecificationSchema,
              z
                .any()
                .meta({
                  description:
                    'A list of conditional branches to evaluate after the intent is closed.',
                }),
            )
            .exactOptional(),
          declinationNextStep: z
            .intersection(
              DialogStateSchema,
              z
                .any()
                .meta({
                  description:
                    'Specifies the next step that the bot executes when the customer declines the intent.',
                }),
            )
            .exactOptional(),
          declinationConditional: z
            .intersection(
              ConditionalSpecificationSchema,
              z
                .any()
                .meta({
                  description:
                    'A list of conditional branches to evaluate after the intent is declined.',
                }),
            )
            .exactOptional(),
          failureResponse: ResponseSpecificationSchema.exactOptional(),
          failureNextStep: z
            .intersection(
              DialogStateSchema,
              z
                .any()
                .meta({
                  description:
                    'The next step to take in the conversation if the confirmation step fails.',
                }),
            )
            .exactOptional(),
          failureConditional: ConditionalSpecificationSchema.exactOptional(),
          codeHook: z
            .intersection(
              DialogCodeHookInvocationSettingSchema,
              z
                .any()
                .meta({
                  description:
                    "The <code>DialogCodeHookInvocationSetting</code> object associated with intent's confirmation step. The dialog code hook is triggered based on these invocation settings when the confirmation next step or declination next step or failure next step is <code>InvokeDialogCodeHook</code>. ",
                }),
            )
            .exactOptional(),
          elicitationCodeHook: z
            .intersection(
              ElicitationCodeHookInvocationSettingSchema,
              z
                .any()
                .meta({
                  description:
                    'The <code>DialogCodeHookInvocationSetting</code> used when the code hook is invoked during confirmation prompt retries.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'Provides a prompt for making sure that the user is ready for the intent to be fulfilled.',
        })
        .exactOptional(),
      intentClosingSetting: z
        .object({
          closingResponse: z
            .intersection(
              ResponseSpecificationSchema,
              z
                .any()
                .meta({
                  description:
                    'The response that Amazon Lex sends to the user when the intent is complete.',
                }),
            )
            .exactOptional(),
          active: z
            .intersection(
              BoxedBooleanSchema,
              z
                .any()
                .meta({
                  description:
                    "Specifies whether an intent's closing response is used. When this field is false, the closing response isn't sent to the user. If the <code>active</code> field isn't specified, the default is true.",
                }),
            )
            .exactOptional(),
          nextStep: z
            .intersection(
              DialogStateSchema,
              z
                .any()
                .meta({
                  description:
                    "Specifies the next step that the bot executes after playing the intent's closing response.",
                }),
            )
            .exactOptional(),
          conditional: z
            .intersection(
              ConditionalSpecificationSchema,
              z
                .any()
                .meta({
                  description:
                    "A list of conditional branches associated with the intent's closing response. These branches are executed when the <code>nextStep</code> attribute is set to <code>EvalutateConditional</code>.",
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'Provides a statement the Amazon Lex conveys to the user when the intent is successfully fulfilled.',
        })
        .exactOptional(),
      inputContexts: z
        .array(InputContextSchema)
        .min(0)
        .max(5)
        .meta({
          description:
            'A new list of contexts that must be active in order for Amazon Lex to consider the intent.',
        })
        .exactOptional(),
      outputContexts: z
        .array(OutputContextSchema)
        .min(0)
        .max(10)
        .meta({
          description:
            'A new list of contexts that Amazon Lex activates when the intent is fulfilled.',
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
                    'The Amazon Resource Name (ARN) of the Amazon Kendra index that you want the AMAZON.KendraSearchIntent intent to search. The index must be in the same account and Region as the Amazon Lex bot.',
                }),
            )
            .exactOptional(),
          queryFilterStringEnabled: z
            .intersection(
              BooleanSchema,
              z
                .any()
                .meta({
                  description:
                    'Determines whether the AMAZON.KendraSearchIntent intent uses a custom query string to query the Amazon Kendra index.',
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
                    'A query filter that Amazon Lex sends to Amazon Kendra to filter the response from a query. The filter is in the format defined by Amazon Kendra. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/filtering.html">Filtering queries</a>.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            "Provides configuration information for the AMAZON.KendraSearchIntent intent. When you use this intent, Amazon Lex searches the specified Amazon Kendra index and returns documents from the index that match the user's utterance.",
        })
        .exactOptional(),
      initialResponseSetting: z
        .object({
          initialResponse: ResponseSpecificationSchema.exactOptional(),
          nextStep: z
            .intersection(
              DialogStateSchema,
              z.any().meta({ description: 'The next step in the conversation.' }),
            )
            .exactOptional(),
          conditional: ConditionalSpecificationSchema.exactOptional(),
          codeHook: DialogCodeHookInvocationSettingSchema.exactOptional(),
        })
        .meta({
          description:
            'Configuration setting for a response sent to the user before Amazon Lex starts eliciting slots.',
        })
        .exactOptional(),
    }),
    response: UpdateIntentResponseSchema,
  })

export const deleteBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdIndexHandler =
  defineHandler({
    param: z.object({
      intentId: z
        .string()
        .regex(/^[0-9a-zA-Z]+$/)
        .length(10),
      botId: z
        .string()
        .regex(/^[0-9a-zA-Z]+$/)
        .length(10),
      botVersion: z
        .string()
        .regex(/^DRAFT$/)
        .length(5),
      localeId: z.string(),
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

export const getBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdSlotsSlotIdIndexHandler =
  defineHandler({
    param: z.object({
      slotId: z
        .string()
        .regex(/^[0-9a-zA-Z]+$/)
        .length(10),
      botId: z
        .string()
        .regex(/^[0-9a-zA-Z]+$/)
        .length(10),
      botVersion: z
        .string()
        .regex(/^(DRAFT|[0-9]+)$/)
        .min(1)
        .max(5),
      localeId: z.string(),
      intentId: z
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
    response: DescribeSlotResponseSchema,
  })

export const putBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdSlotsSlotIdIndexHandler =
  defineHandler({
    param: z.object({
      slotId: z
        .string()
        .regex(/^[0-9a-zA-Z]+$/)
        .length(10),
      botId: z
        .string()
        .regex(/^[0-9a-zA-Z]+$/)
        .length(10),
      botVersion: z
        .string()
        .regex(/^DRAFT$/)
        .length(5),
      localeId: z.string(),
      intentId: z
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
    json: z.object({
      slotName: z
        .string()
        .regex(/^([0-9a-zA-Z][_-]?)+$/)
        .min(1)
        .max(100)
        .meta({ description: 'The new name for the slot.' }),
      description: z
        .string()
        .min(0)
        .max(200)
        .meta({ description: 'The new description for the slot.' })
        .exactOptional(),
      slotTypeId: z
        .string()
        .regex(/^((AMAZON\.)[a-zA-Z_]+?|[0-9a-zA-Z]+)$/)
        .min(1)
        .max(25)
        .meta({
          description: 'The unique identifier of the new slot type to associate with this slot. ',
        })
        .exactOptional(),
      valueElicitationSetting: z
        .object({
          defaultValueSpecification: z
            .intersection(
              SlotDefaultValueSpecificationSchema,
              z
                .any()
                .meta({
                  description:
                    "A list of default values for a slot. Default values are used when Amazon Lex hasn't determined a value for a slot. You can specify default values from context variables, session attributes, and defined values.",
                }),
            )
            .exactOptional(),
          slotConstraint: z
            .intersection(
              SlotConstraintSchema,
              z.any().meta({ description: 'Specifies whether the slot is required or optional.' }),
            )
            .exactOptional(),
          promptSpecification: z
            .intersection(
              PromptSpecificationSchema,
              z
                .any()
                .meta({
                  description:
                    'The prompt that Amazon Lex uses to elicit the slot value from the user.',
                }),
            )
            .exactOptional(),
          sampleUtterances: z
            .intersection(
              SampleUtterancesListSchema,
              z
                .any()
                .meta({
                  description:
                    'If you know a specific pattern that users might respond to an Amazon Lex request for a slot value, you can provide those utterances to improve accuracy. This is optional. In most cases, Amazon Lex is capable of understanding user utterances.',
                }),
            )
            .exactOptional(),
          waitAndContinueSpecification: WaitAndContinueSpecificationSchema.exactOptional(),
          slotCaptureSetting: z
            .intersection(
              SlotCaptureSettingSchema,
              z
                .any()
                .meta({
                  description:
                    'Specifies the settings that Amazon Lex uses when a slot value is successfully entered by a user.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'Specifies the elicitation setting details for constituent sub slots of a composite slot.',
        }),
      obfuscationSetting: z
        .object({
          obfuscationSettingType: z
            .intersection(
              ObfuscationSettingTypeSchema,
              z
                .any()
                .meta({
                  description:
                    'Value that determines whether Amazon Lex obscures slot values in conversation logs. The default is to obscure the values.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description: 'Determines whether Amazon Lex obscures slot values in conversation logs. ',
        })
        .exactOptional(),
      multipleValuesSetting: z
        .object({
          allowMultipleValues: z
            .intersection(
              BooleanSchema,
              z
                .any()
                .meta({
                  description:
                    '<p>Indicates whether a slot can return multiple values. When <code>true</code>, the slot may return more than one value in a response. When <code>false</code>, the slot returns only a single value.</p> <p>Multi-value slots are only available in the en-US locale. If you set this value to <code>true</code> in any other locale, Amazon Lex throws a <code>ValidationException</code>.</p> <p>If the <code>allowMutlipleValues</code> is not set, the default value is <code>false</code>.</p>',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'Indicates whether a slot can return multiple values.' })
        .exactOptional(),
      subSlotSetting: z
        .object({
          expression: z
            .intersection(
              SubSlotExpressionSchema,
              z
                .any()
                .meta({
                  description:
                    'The expression text for defining the constituent sub slots in the composite slot using logical AND and OR operators.',
                }),
            )
            .exactOptional(),
          slotSpecifications: z
            .intersection(
              SubSlotSpecificationMapSchema,
              z
                .any()
                .meta({
                  description: 'Specifications for the constituent sub slots of a composite slot.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'Specifications for the constituent sub slots and the expression for the composite slot.',
        })
        .exactOptional(),
    }),
    response: UpdateSlotResponseSchema,
  })

export const deleteBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdSlotsSlotIdIndexHandler =
  defineHandler({
    param: z.object({
      slotId: z
        .string()
        .regex(/^[0-9a-zA-Z]+$/)
        .length(10),
      botId: z
        .string()
        .regex(/^[0-9a-zA-Z]+$/)
        .length(10),
      botVersion: z
        .string()
        .regex(/^DRAFT$/)
        .length(5),
      localeId: z.string(),
      intentId: z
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
  })

export const getBotsBotIdBotversionsBotVersionBotlocalesLocaleIdSlottypesSlotTypeIdIndexHandler =
  defineHandler({
    param: z.object({
      slotTypeId: z
        .string()
        .regex(/^[0-9a-zA-Z]+$/)
        .length(10),
      botId: z
        .string()
        .regex(/^[0-9a-zA-Z]+$/)
        .length(10),
      botVersion: z
        .string()
        .regex(/^(DRAFT|[0-9]+)$/)
        .min(1)
        .max(5),
      localeId: z.string(),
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
    response: DescribeSlotTypeResponseSchema,
  })

export const putBotsBotIdBotversionsBotVersionBotlocalesLocaleIdSlottypesSlotTypeIdIndexHandler =
  defineHandler({
    param: z.object({
      slotTypeId: z
        .string()
        .regex(/^[0-9a-zA-Z]+$/)
        .length(10),
      botId: z
        .string()
        .regex(/^[0-9a-zA-Z]+$/)
        .length(10),
      botVersion: z
        .string()
        .regex(/^DRAFT$/)
        .length(5),
      localeId: z.string(),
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
      slotTypeName: z
        .string()
        .regex(/^([0-9a-zA-Z][_-]?)+$/)
        .min(1)
        .max(100)
        .meta({ description: 'The new name of the slot type.' }),
      description: z
        .string()
        .min(0)
        .max(200)
        .meta({ description: 'The new description of the slot type.' })
        .exactOptional(),
      slotTypeValues: z
        .array(SlotTypeValueSchema)
        .min(1)
        .max(10000)
        .meta({
          description:
            'A new list of values and their optional synonyms that define the values that the slot type can take.',
        })
        .exactOptional(),
      valueSelectionSetting: z
        .object({
          resolutionStrategy: z
            .intersection(
              SlotValueResolutionStrategySchema,
              z
                .any()
                .meta({
                  description:
                    "<p>Determines the slot resolution strategy that Amazon Lex uses to return slot type values. The field can be set to one of the following values:</p> <ul> <li> <p>OriginalValue - Returns the value entered by the user, if the user value is similar to the slot value.</p> </li> <li> <p>TopResolution - If there is a resolution list for the slot, return the first value in the resolution list as the slot type value. If there is no resolution list, null is returned.</p> </li> </ul> <p>If you don't specify the valueSelectionStrategy, the default is OriginalValue. </p>",
                }),
            )
            .exactOptional(),
          regexFilter: z
            .intersection(
              SlotValueRegexFilterSchema,
              z
                .any()
                .meta({
                  description: 'A regular expression used to validate the value of a slot.',
                }),
            )
            .exactOptional(),
          advancedRecognitionSetting: z
            .intersection(
              AdvancedRecognitionSettingSchema,
              z
                .any()
                .meta({
                  description:
                    'Provides settings that enable advanced recognition settings for slot values.',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'Contains settings used by Amazon Lex to select a slot value.' })
        .exactOptional(),
      parentSlotTypeSignature: z
        .string()
        .meta({
          description:
            'The new built-in slot type that should be used as the parent of this slot type.',
        })
        .exactOptional(),
      externalSourceSetting: z
        .object({
          grammarSlotTypeSetting: z
            .intersection(
              GrammarSlotTypeSettingSchema,
              z
                .any()
                .meta({
                  description:
                    'Settings required for a slot type based on a grammar that you provide.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            "Provides information about the external source of the slot type's definition.",
        })
        .exactOptional(),
      compositeSlotTypeSetting: z
        .object({
          subSlots: z
            .intersection(
              SubSlotTypeListSchema,
              z.any().meta({ description: 'Subslots in the composite slot.' }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'A composite slot is a combination of two or more slots that capture multiple pieces of information in a single user input.',
        })
        .exactOptional(),
    }),
    response: UpdateSlotTypeResponseSchema,
  })

export const deleteBotsBotIdBotversionsBotVersionBotlocalesLocaleIdSlottypesSlotTypeIdIndexHandler =
  defineHandler({
    param: z.object({
      slotTypeId: z
        .string()
        .regex(/^[0-9a-zA-Z]+$/)
        .length(10),
      botId: z
        .string()
        .regex(/^[0-9a-zA-Z]+$/)
        .length(10),
      botVersion: z
        .string()
        .regex(/^DRAFT$/)
        .length(5),
      localeId: z.string(),
    }),
    query: z.object({ skipResourceInUseCheck: z.stringbool().exactOptional() }),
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

export const deleteBotsBotIdUtterancesIndexHandler = defineHandler({
  param: z.object({
    botId: z
      .string()
      .regex(/^[0-9a-zA-Z]+$/)
      .length(10),
  }),
  query: z.object({
    localeId: z.string().exactOptional(),
    sessionId: z
      .string()
      .regex(/[0-9a-zA-Z._:-]+/)
      .min(2)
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
  response: DeleteUtterancesResponseSchema,
})

export const getBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsBotRecommendationIdIndexHandler =
  defineHandler({
    param: z.object({
      botId: z
        .string()
        .regex(/^[0-9a-zA-Z]+$/)
        .length(10),
      botVersion: z
        .string()
        .regex(/^DRAFT$/)
        .length(5),
      localeId: z.string(),
      botRecommendationId: z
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
    response: DescribeBotRecommendationResponseSchema,
  })

export const putBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsBotRecommendationIdIndexHandler =
  defineHandler({
    param: z.object({
      botId: z
        .string()
        .regex(/^[0-9a-zA-Z]+$/)
        .length(10),
      botVersion: z
        .string()
        .regex(/^DRAFT$/)
        .length(5),
      localeId: z.string(),
      botRecommendationId: z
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
    json: z.object({
      encryptionSetting: z
        .object({
          kmsKeyArn: z
            .intersection(
              KmsKeyArnSchema,
              z
                .any()
                .meta({
                  description:
                    'The KMS key ARN used to encrypt the metadata associated with the bot recommendation.',
                }),
            )
            .exactOptional(),
          botLocaleExportPassword: z
            .intersection(
              FilePasswordSchema,
              z
                .any()
                .meta({
                  description:
                    'The password used to encrypt the recommended bot recommendation file.',
                }),
            )
            .exactOptional(),
          associatedTranscriptsPassword: z
            .intersection(
              FilePasswordSchema,
              z
                .any()
                .meta({
                  description: 'The password used to encrypt the associated transcript file.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'The object representing the passwords that were used to encrypt the data related to the bot recommendation, as well as the KMS key ARN used to encrypt the associated metadata.',
        }),
    }),
    response: UpdateBotRecommendationResponseSchema,
  })

export const getBotsBotIdBotversionsBotVersionBotlocalesLocaleIdCustomvocabularyDEFAULTMetadataHandler =
  defineHandler({
    param: z.object({
      botId: z
        .string()
        .regex(/^[0-9a-zA-Z]+$/)
        .length(10),
      botVersion: z
        .string()
        .regex(/^(DRAFT|[0-9]+)$/)
        .min(1)
        .max(5),
      localeId: z.string(),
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
    response: DescribeCustomVocabularyMetadataResponseSchema,
  })

export const postBotsBotIdAggregatedutterancesIndexHandler = defineHandler({
  param: z.object({
    botId: z
      .string()
      .regex(/^[0-9a-zA-Z]+$/)
      .length(10),
  }),
  query: z.object({
    maxResults: z.string().exactOptional(),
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
  json: z.object({
    botAliasId: z
      .string()
      .regex(/^(\bTSTALIASID\b|[0-9a-zA-Z]+)$/)
      .length(10)
      .meta({
        description:
          "The identifier of the bot alias associated with this request. If you specify the bot alias, you can't specify the bot version.",
      })
      .exactOptional(),
    botVersion: z
      .string()
      .regex(/^(DRAFT|[0-9]+)$/)
      .min(1)
      .max(5)
      .meta({
        description:
          "The identifier of the bot version associated with this request. If you specify the bot version, you can't specify the bot alias.",
      })
      .exactOptional(),
    localeId: z
      .string()
      .meta({
        description:
          'The identifier of the language and locale where the utterances were collected. For more information, see <a href="https://docs.aws.amazon.com/lexv2/latest/dg/how-languages.html">Supported languages</a>.',
      }),
    aggregationDuration: z
      .object({
        relativeAggregationDuration: z
          .intersection(
            RelativeAggregationDurationSchema,
            z.any().meta({ description: 'The desired time window for aggregating utterances. ' }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Provides parameters for setting the time window and duration for aggregating utterance data.',
      }),
    sortBy: z
      .object({
        attribute: z
          .intersection(
            AggregatedUtterancesSortAttributeSchema,
            z.any().meta({ description: 'The utterance attribute to sort by.' }),
          )
          .exactOptional(),
        order: z
          .intersection(
            SortOrderSchema,
            z
              .any()
              .meta({
                description:
                  'Specifies whether to sort the aggregated utterances in ascending or descending order.',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Specifies attributes for sorting a list of utterances.' })
      .exactOptional(),
    filters: z
      .array(AggregatedUtterancesFilterSchema)
      .length(1)
      .meta({
        description:
          'Provides the specification of a filter used to limit the utterances in the response to only those that match the filter specification. You can only specify one filter and one string to filter on.',
      })
      .exactOptional(),
    maxResults: z
      .int()
      .min(1)
      .max(1000)
      .meta({
        description:
          "The maximum number of utterances to return in each page of results. If there are fewer results than the maximum page size, only the actual number of results are returned. If you don't specify the <code>maxResults</code> parameter, 1,000 results are returned.",
      })
      .exactOptional(),
    nextToken: z
      .string()
      .meta({
        description:
          'If the response from the <code>ListAggregatedUtterances</code> operation contains more results that specified in the <code>maxResults</code> parameter, a token is returned in the response. Use that token in the <code>nextToken</code> parameter to return the next page of results.',
      })
      .exactOptional(),
  }),
  response: ListAggregatedUtterancesResponseSchema,
})

export const putBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsIndexHandler =
  defineHandler({
    param: z.object({
      botId: z
        .string()
        .regex(/^[0-9a-zA-Z]+$/)
        .length(10),
      botVersion: z
        .string()
        .regex(/^DRAFT$/)
        .length(5),
      localeId: z.string(),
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
      transcriptSourceSetting: z
        .object({
          s3BucketTranscriptSource: z
            .intersection(
              S3BucketTranscriptSourceSchema,
              z
                .any()
                .meta({
                  description:
                    'Indicates the setting of the Amazon S3 bucket where the transcript is stored.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description: 'Indicates the setting of the location where the transcript is stored.',
        }),
      encryptionSetting: z
        .object({
          kmsKeyArn: z
            .intersection(
              KmsKeyArnSchema,
              z
                .any()
                .meta({
                  description:
                    'The KMS key ARN used to encrypt the metadata associated with the bot recommendation.',
                }),
            )
            .exactOptional(),
          botLocaleExportPassword: z
            .intersection(
              FilePasswordSchema,
              z
                .any()
                .meta({
                  description:
                    'The password used to encrypt the recommended bot recommendation file.',
                }),
            )
            .exactOptional(),
          associatedTranscriptsPassword: z
            .intersection(
              FilePasswordSchema,
              z
                .any()
                .meta({
                  description: 'The password used to encrypt the associated transcript file.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'The object representing the passwords that were used to encrypt the data related to the bot recommendation, as well as the KMS key ARN used to encrypt the associated metadata.',
        })
        .exactOptional(),
    }),
    response: StartBotRecommendationResponseSchema,
  })

export const postBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsIndexHandler =
  defineHandler({
    param: z.object({
      botId: z
        .string()
        .regex(/^[0-9a-zA-Z]+$/)
        .length(10),
      botVersion: z
        .string()
        .regex(/^DRAFT$/)
        .length(5),
      localeId: z.string(),
    }),
    query: z.object({
      maxResults: z.string().exactOptional(),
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
    json: z.object({
      maxResults: z
        .int()
        .min(1)
        .max(1000)
        .meta({
          description:
            'The maximum number of bot recommendations to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
        })
        .exactOptional(),
      nextToken: z
        .string()
        .meta({
          description:
            'If the response from the ListBotRecommendation operation contains more results than specified in the maxResults parameter, a token is returned in the response. Use that token in the nextToken parameter to return the next page of results.',
        })
        .exactOptional(),
    }),
    response: ListBotRecommendationsResponseSchema,
  })

export const postBotsBotIdBotversionsBotVersionBotlocalesLocaleIdCustomvocabularyDEFAULTListHandler =
  defineHandler({
    param: z.object({
      botId: z
        .string()
        .regex(/^[0-9a-zA-Z]+$/)
        .length(10),
      botVersion: z
        .string()
        .regex(/^(DRAFT|[0-9]+)$/)
        .min(1)
        .max(5),
      localeId: z.string(),
    }),
    query: z.object({
      maxResults: z.string().exactOptional(),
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
    json: z.object({
      maxResults: z
        .int()
        .min(1)
        .max(1000)
        .meta({ description: 'The maximum number of items returned by the list operation.' })
        .exactOptional(),
      nextToken: z
        .string()
        .meta({ description: 'The nextToken identifier to the list custom vocabulary request.' })
        .exactOptional(),
    }),
    response: ListCustomVocabularyItemsResponseSchema,
  })

export const postBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsBotRecommendationIdIntentsHandler =
  defineHandler({
    param: z.object({
      botId: z
        .string()
        .regex(/^[0-9a-zA-Z]+$/)
        .length(10),
      botVersion: z
        .string()
        .regex(/^DRAFT$/)
        .length(5),
      localeId: z.string(),
      botRecommendationId: z
        .string()
        .regex(/^[0-9a-zA-Z]+$/)
        .length(10),
    }),
    query: z.object({
      maxResults: z.string().exactOptional(),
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
    json: z.object({
      nextToken: z
        .string()
        .meta({
          description:
            'If the response from the ListRecommendedIntents operation contains more results than specified in the maxResults parameter, a token is returned in the response. Use that token in the nextToken parameter to return the next page of results.',
        })
        .exactOptional(),
      maxResults: z
        .int()
        .min(1)
        .max(1000)
        .meta({
          description:
            'The maximum number of bot recommendations to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
        })
        .exactOptional(),
    }),
    response: ListRecommendedIntentsResponseSchema,
  })

export const postBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsBotRecommendationIdAssociatedtranscriptsHandler =
  defineHandler({
    param: z.object({
      botId: z
        .string()
        .regex(/^[0-9a-zA-Z]+$/)
        .length(10),
      botVersion: z
        .string()
        .regex(/^(DRAFT|[0-9]+)$/)
        .min(1)
        .max(5),
      localeId: z.string(),
      botRecommendationId: z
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
    json: z.object({
      searchOrder: z
        .enum(['Ascending', 'Descending'])
        .meta({
          description:
            'How SearchResults are ordered. Valid values are Ascending or Descending. The default is Descending.',
        })
        .exactOptional(),
      filters: z
        .array(AssociatedTranscriptFilterSchema)
        .length(1)
        .meta({ description: 'A list of filter objects.' }),
      maxResults: z
        .int()
        .min(1)
        .max(1000)
        .meta({
          description:
            'The maximum number of bot recommendations to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
        })
        .exactOptional(),
      nextIndex: z
        .int()
        .min(0)
        .max(10000000)
        .meta({
          description:
            'If the response from the SearchAssociatedTranscriptsRequest operation contains more results than specified in the maxResults parameter, an index is returned in the response. Use that index in the nextIndex parameter to return the next page of results.',
        })
        .exactOptional(),
    }),
    response: SearchAssociatedTranscriptsResponseSchema,
  })

export const putBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsBotRecommendationIdStopbotrecommendationHandler =
  defineHandler({
    param: z.object({
      botId: z
        .string()
        .regex(/^[0-9a-zA-Z]+$/)
        .length(10),
      botVersion: z
        .string()
        .regex(/^DRAFT$/)
        .length(5),
      localeId: z.string(),
      botRecommendationId: z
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
    response: StopBotRecommendationResponseSchema,
  })

export const putExportsIndexHandler = defineHandler({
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
    resourceSpecification: z
      .object({
        botExportSpecification: z
          .intersection(
            BotExportSpecificationSchema,
            z.any().meta({ description: 'Parameters for exporting a bot.' }),
          )
          .exactOptional(),
        botLocaleExportSpecification: z
          .intersection(
            BotLocaleExportSpecificationSchema,
            z.any().meta({ description: 'Parameters for exporting a bot locale.' }),
          )
          .exactOptional(),
        customVocabularyExportSpecification: z
          .intersection(
            CustomVocabularyExportSpecificationSchema,
            z.any().meta({ description: 'The parameters required to export a custom vocabulary.' }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Provides information about the bot or bot locale that you want to export. You can specify the <code>botExportSpecification</code> or the <code>botLocaleExportSpecification</code>, but not both.',
      }),
    fileFormat: z
      .enum(['LexJson', 'TSV'])
      .meta({ description: 'The file format of the bot or bot locale definition files.' }),
    filePassword: z
      .string()
      .min(1)
      .max(1024)
      .meta({
        description:
          'An password to use to encrypt the exported archive. Using a password is optional, but you should encrypt the archive to protect the data in transit between Amazon Lex and your local computer.',
      })
      .exactOptional(),
  }),
  response: CreateExportResponseSchema,
})

export const postExportsIndexHandler = defineHandler({
  query: z.object({
    maxResults: z.string().exactOptional(),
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
  json: z.object({
    botId: z
      .string()
      .regex(/^[0-9a-zA-Z]+$/)
      .length(10)
      .meta({ description: 'The unique identifier that Amazon Lex assigned to the bot.' })
      .exactOptional(),
    botVersion: z
      .string()
      .regex(/^(DRAFT|[0-9]+)$/)
      .min(1)
      .max(5)
      .meta({ description: 'The version of the bot to list exports for. ' })
      .exactOptional(),
    sortBy: z
      .object({
        attribute: z
          .intersection(
            ExportSortAttributeSchema,
            z.any().meta({ description: 'The export field to use for sorting.' }),
          )
          .exactOptional(),
        order: z
          .intersection(
            SortOrderSchema,
            z.any().meta({ description: 'The order to sort the list.' }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Provides information about sorting a list of exports.' })
      .exactOptional(),
    filters: z
      .array(ExportFilterSchema)
      .length(1)
      .meta({
        description:
          'Provides the specification of a filter used to limit the exports in the response to only those that match the filter specification. You can only specify one filter and one string to filter on.',
      })
      .exactOptional(),
    maxResults: z
      .int()
      .min(1)
      .max(1000)
      .meta({
        description:
          'The maximum number of exports to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
      })
      .exactOptional(),
    nextToken: z
      .string()
      .meta({
        description:
          '<p>If the response from the <code>ListExports</code> operation contains more results that specified in the <code>maxResults</code> parameter, a token is returned in the response. </p> <p>Use the returned token in the <code>nextToken</code> parameter of a <code>ListExports</code> request to return the next page of results. For a complete set of results, call the <code>ListExports</code> operation until the <code>nextToken</code> returned in the response is null.</p>',
      })
      .exactOptional(),
    localeId: z
      .string()
      .meta({
        description:
          "Specifies the resources that should be exported. If you don't specify a resource type in the <code>filters</code> parameter, both bot locales and custom vocabularies are exported.",
      })
      .exactOptional(),
  }),
  response: ListExportsResponseSchema,
})

export const getExportsExportIdIndexHandler = defineHandler({
  param: z.object({
    exportId: z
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
  response: DescribeExportResponseSchema,
})

export const putExportsExportIdIndexHandler = defineHandler({
  param: z.object({
    exportId: z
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
  json: z.object({
    filePassword: z
      .string()
      .min(1)
      .max(1024)
      .meta({ description: 'The new password to use to encrypt the export zip archive.' })
      .exactOptional(),
  }),
  response: UpdateExportResponseSchema,
})

export const deleteExportsExportIdIndexHandler = defineHandler({
  param: z.object({
    exportId: z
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
  response: DeleteExportResponseSchema,
})

export const getPolicyResourceArnIndexHandler = defineHandler({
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
  response: DescribeResourcePolicyResponseSchema,
})

export const putPolicyResourceArnIndexHandler = defineHandler({
  param: z.object({ resourceArn: z.string().min(1).max(1011) }),
  query: z.object({
    expectedRevisionId: z
      .string()
      .regex(/^[0-9]+$/)
      .min(1)
      .max(5)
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
  json: z.object({
    policy: z
      .string()
      .min(2)
      .meta({
        description:
          '<p>A resource policy to add to the resource. The policy is a JSON structure that contains one or more statements that define the policy. The policy must follow the IAM syntax. For more information about the contents of a JSON policy document, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies.html"> IAM JSON policy reference </a>. </p> <p>If the policy isn\'t valid, Amazon Lex returns a validation exception.</p>',
      }),
  }),
  response: UpdateResourcePolicyResponseSchema,
})

export const postPolicyResourceArnIndexHandler = defineHandler({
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
    policy: z
      .string()
      .min(2)
      .meta({
        description:
          '<p>A resource policy to add to the resource. The policy is a JSON structure that contains one or more statements that define the policy. The policy must follow the IAM syntax. For more information about the contents of a JSON policy document, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies.html"> IAM JSON policy reference </a>. </p> <p>If the policy isn\'t valid, Amazon Lex returns a validation exception.</p>',
      }),
  }),
  response: CreateResourcePolicyResponseSchema,
})

export const deletePolicyResourceArnIndexHandler = defineHandler({
  param: z.object({ resourceArn: z.string().min(1).max(1011) }),
  query: z.object({
    expectedRevisionId: z
      .string()
      .regex(/^[0-9]+$/)
      .min(1)
      .max(5)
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
  response: DeleteResourcePolicyResponseSchema,
})

export const postPolicyResourceArnStatementsIndexHandler = defineHandler({
  param: z.object({ resourceArn: z.string().min(1).max(1011) }),
  query: z.object({
    expectedRevisionId: z
      .string()
      .regex(/^[0-9]+$/)
      .min(1)
      .max(5)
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
  json: z.object({
    statementId: z
      .string()
      .regex(/^([0-9a-zA-Z][_-]?)+$/)
      .min(1)
      .max(100)
      .meta({
        description:
          'The name of the statement. The ID is the same as the <code>Sid</code> IAM property. The statement name must be unique within the policy. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_sid.html">IAM JSON policy elements: Sid</a>. ',
      }),
    effect: z
      .enum(['Allow', 'Deny'])
      .meta({
        description: 'Determines whether the statement allows or denies access to the resource.',
      }),
    principal: z
      .array(PrincipalSchema)
      .meta({
        description:
          'An IAM principal, such as an IAM users, IAM roles, or AWS services that is allowed or denied access to a resource. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_principal.html">AWS JSON policy elements: Principal</a>.',
      }),
    action: z
      .array(OperationSchema)
      .meta({
        description:
          'The Amazon Lex action that this policy either allows or denies. The action must apply to the resource type of the specified ARN. For more information, see <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_amazonlexv2.html"> Actions, resources, and condition keys for Amazon Lex V2</a>.',
      }),
    condition: z
      .record(z.string(), ConditionKeyValueMapSchema)
      .meta({
        description:
          '<p>Specifies a condition when the policy is in effect. If the principal of the policy is a service principal, you must provide two condition blocks, one with a SourceAccount global condition key and one with a SourceArn global condition key.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_condition.html">IAM JSON policy elements: Condition </a>.</p>',
      })
      .exactOptional(),
  }),
  response: CreateResourcePolicyStatementResponseSchema,
})

export const deletePolicyResourceArnStatementsStatementIdIndexHandler = defineHandler({
  param: z.object({
    resourceArn: z.string().min(1).max(1011),
    statementId: z
      .string()
      .regex(/^([0-9a-zA-Z][_-]?)+$/)
      .min(1)
      .max(100),
  }),
  query: z.object({
    expectedRevisionId: z
      .string()
      .regex(/^[0-9]+$/)
      .min(1)
      .max(5)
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
  response: DeleteResourcePolicyStatementResponseSchema,
})

export const postCreateuploadurlIndexHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: CreateUploadUrlResponseSchema,
})

export const getImportsImportIdIndexHandler = defineHandler({
  param: z.object({
    importId: z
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
  response: DescribeImportResponseSchema,
})

export const deleteImportsImportIdIndexHandler = defineHandler({
  param: z.object({
    importId: z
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
  response: DeleteImportResponseSchema,
})

export const putImportsIndexHandler = defineHandler({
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
    importId: z
      .string()
      .regex(/^[0-9a-zA-Z]+$/)
      .length(10)
      .meta({
        description:
          'The unique identifier for the import. It is included in the response from the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_CreateUploadUrl.html">CreateUploadUrl</a> operation.',
      }),
    resourceSpecification: z
      .object({
        botImportSpecification: z
          .intersection(
            BotImportSpecificationSchema,
            z.any().meta({ description: 'Parameters for importing a bot.' }),
          )
          .exactOptional(),
        botLocaleImportSpecification: z
          .intersection(
            BotLocaleImportSpecificationSchema,
            z.any().meta({ description: 'Parameters for importing a bot locale.' }),
          )
          .exactOptional(),
        customVocabularyImportSpecification:
          CustomVocabularyImportSpecificationSchema.exactOptional(),
      })
      .meta({
        description:
          'Provides information about the bot or bot locale that you want to import. You can specify the <code>botImportSpecification</code> or the <code>botLocaleImportSpecification</code>, but not both.',
      }),
    mergeStrategy: z
      .enum(['Overwrite', 'FailOnConflict', 'Append'])
      .meta({
        description:
          'The strategy to use when there is a name conflict between the imported resource and an existing resource. When the merge strategy is <code>FailOnConflict</code> existing resources are not overwritten and the import fails.',
      }),
    filePassword: z
      .string()
      .min(1)
      .max(1024)
      .meta({
        description:
          'The password used to encrypt the zip archive that contains the resource definition. You should always encrypt the zip archive to protect it during transit between your site and Amazon Lex.',
      })
      .exactOptional(),
  }),
  response: StartImportResponseSchema,
})

export const postImportsIndexHandler = defineHandler({
  query: z.object({
    maxResults: z.string().exactOptional(),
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
  json: z.object({
    botId: z
      .string()
      .regex(/^[0-9a-zA-Z]+$/)
      .length(10)
      .meta({ description: 'The unique identifier that Amazon Lex assigned to the bot.' })
      .exactOptional(),
    botVersion: z
      .string()
      .regex(/^DRAFT$/)
      .length(5)
      .meta({ description: 'The version of the bot to list imports for.' })
      .exactOptional(),
    sortBy: z
      .object({
        attribute: z
          .intersection(
            ImportSortAttributeSchema,
            z.any().meta({ description: 'The export field to use for sorting.' }),
          )
          .exactOptional(),
        order: z
          .intersection(
            SortOrderSchema,
            z.any().meta({ description: 'The order to sort the list.' }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Provides information for sorting a list of imports.' })
      .exactOptional(),
    filters: z
      .array(ImportFilterSchema)
      .length(1)
      .meta({
        description:
          'Provides the specification of a filter used to limit the bots in the response to only those that match the filter specification. You can only specify one filter and one string to filter on.',
      })
      .exactOptional(),
    maxResults: z
      .int()
      .min(1)
      .max(1000)
      .meta({
        description:
          'The maximum number of imports to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
      })
      .exactOptional(),
    nextToken: z
      .string()
      .meta({
        description:
          '<p>If the response from the <code>ListImports</code> operation contains more results than specified in the <code>maxResults</code> parameter, a token is returned in the response.</p> <p>Use the returned token in the <code>nextToken</code> parameter of a <code>ListImports</code> request to return the next page of results. For a complete set of results, call the <code>ListImports</code> operation until the <code>nextToken</code> returned in the response is null.</p>',
      })
      .exactOptional(),
    localeId: z
      .string()
      .meta({
        description:
          "Specifies the locale that should be present in the list. If you don't specify a resource type in the <code>filters</code> parameter, the list contains both bot locales and custom vocabularies.",
      })
      .exactOptional(),
  }),
  response: ListImportsResponseSchema,
})

export const postBuiltinsLocalesLocaleIdIntentsIndexHandler = defineHandler({
  param: z.object({ localeId: z.string() }),
  query: z.object({
    maxResults: z.string().exactOptional(),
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
  json: z.object({
    sortBy: z
      .object({
        attribute: z
          .intersection(
            BuiltInIntentSortAttributeSchema,
            z
              .any()
              .meta({ description: 'The attribute to use to sort the list of built-in intents.' }),
          )
          .exactOptional(),
        order: z
          .intersection(
            SortOrderSchema,
            z
              .any()
              .meta({
                description:
                  'The order to sort the list. You can specify ascending or descending order.',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Specifies attributes for sorting a list of built-in intents.' })
      .exactOptional(),
    maxResults: z
      .int()
      .min(20)
      .max(20)
      .meta({
        description:
          'The maximum number of built-in intents to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
      })
      .exactOptional(),
    nextToken: z
      .string()
      .meta({
        description:
          'If the response from the <code>ListBuiltInIntents</code> operation contains more results than specified in the <code>maxResults</code> parameter, a token is returned in the response. Use that token in the <code>nextToken</code> parameter to return the next page of results.',
      })
      .exactOptional(),
  }),
  response: ListBuiltInIntentsResponseSchema,
})

export const postBuiltinsLocalesLocaleIdSlottypesIndexHandler = defineHandler({
  param: z.object({ localeId: z.string() }),
  query: z.object({
    maxResults: z.string().exactOptional(),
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
  json: z.object({
    sortBy: z
      .object({
        attribute: z
          .intersection(
            BuiltInSlotTypeSortAttributeSchema,
            z
              .any()
              .meta({ description: 'The attribute to use to sort the list of built-in intents.' }),
          )
          .exactOptional(),
        order: z
          .intersection(
            SortOrderSchema,
            z
              .any()
              .meta({
                description: 'The order to sort the list. You can choose ascending or descending.',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Specifies attributes for sorting a list of built-in slot types.' })
      .exactOptional(),
    maxResults: z
      .int()
      .min(20)
      .max(20)
      .meta({
        description:
          'The maximum number of built-in slot types to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
      })
      .exactOptional(),
    nextToken: z
      .string()
      .meta({
        description:
          'If the response from the <code>ListBuiltInSlotTypes</code> operation contains more results than specified in the <code>maxResults</code> parameter, a token is returned in the response. Use that token in the <code>nextToken</code> parameter to return the next page of results.',
      })
      .exactOptional(),
  }),
  response: ListBuiltInSlotTypesResponseSchema,
})

export const getTagsResourceARNHandler = defineHandler({
  param: z.object({ resourceARN: z.string().min(1).max(1011) }),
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

export const postTagsResourceARNHandler = defineHandler({
  param: z.object({ resourceARN: z.string().min(1).max(1011) }),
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
      .record(z.string(), TagValueSchema)
      .meta({
        description:
          'A list of tag keys to add to the resource. If a tag key already exists, the existing value is replaced with the new value.',
      }),
  }),
  response: TagResourceResponseSchema,
})

export const deleteTagsResourceARNTagKeysHandler = defineHandler({
  param: z.object({ resourceARN: z.string().min(1).max(1011) }),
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
