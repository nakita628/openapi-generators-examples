import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const IdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)),
  v.metadata({ ref: 'Id' }),
)

export type Id = v.InferOutput<typeof IdSchema>

export const BotVersionSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^(DRAFT|[0-9]+)$/), v.minCodePoints(1), v.maxCodePoints(5)),
  v.metadata({ ref: 'BotVersion' }),
)

export type BotVersion = v.InferOutput<typeof BotVersionSchema>

export const LocaleIdSchema = v.pipe(v.string(), v.metadata({ ref: 'LocaleId' }))

export type LocaleId = v.InferOutput<typeof LocaleIdSchema>

export const ItemIdSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
  v.metadata({ ref: 'ItemId' }),
)

export type ItemId = v.InferOutput<typeof ItemIdSchema>

export const ErrorMessageSchema = v.pipe(v.string(), v.metadata({ ref: 'ErrorMessage' }))

export type ErrorMessage = v.InferOutput<typeof ErrorMessageSchema>

export const ErrorCodeSchema = v.pipe(
  v.picklist([
    'DUPLICATE_INPUT',
    'RESOURCE_DOES_NOT_EXIST',
    'RESOURCE_ALREADY_EXISTS',
    'INTERNAL_SERVER_FAILURE',
  ]),
  v.metadata({ ref: 'ErrorCode' }),
)

export type ErrorCode = v.InferOutput<typeof ErrorCodeSchema>

export const FailedCustomVocabularyItemSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        itemId: v.intersect([
          ItemIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The unique item identifer for the failed custom vocabulary item from the custom vocabulary list.',
            ),
          ),
        ]),
        errorMessage: v.intersect([
          ErrorMessageSchema,
          v.pipe(
            v.any(),
            v.description(
              'The error message for the failed custom vocabulary item from the custom vocabulary list.',
            ),
          ),
        ]),
        errorCode: v.intersect([
          ErrorCodeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The unique error code for the failed custom vocabulary item from the custom vocabulary list.',
            ),
          ),
        ]),
      }),
    ),
    v.description('The unique failed custom vocabulary item from the custom vocabulary list.'),
  ),
  v.metadata({ ref: 'FailedCustomVocabularyItem' }),
)

export type FailedCustomVocabularyItem = v.InferOutput<typeof FailedCustomVocabularyItemSchema>

export const FailedCustomVocabularyItemsSchema = v.pipe(
  v.array(FailedCustomVocabularyItemSchema),
  v.metadata({ ref: 'FailedCustomVocabularyItems' }),
)

export type FailedCustomVocabularyItems = v.InferOutput<typeof FailedCustomVocabularyItemsSchema>

export const PhraseSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  v.metadata({ ref: 'Phrase' }),
)

export type Phrase = v.InferOutput<typeof PhraseSchema>

export const WeightSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(3)),
  v.metadata({ ref: 'Weight' }),
)

export type Weight = v.InferOutput<typeof WeightSchema>

export const CustomVocabularyItemSchema = v.pipe(
  v.pipe(
    v.object({
      itemId: v.intersect([
        ItemIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique item identifer for the custom vocabulary item from the custom vocabulary list.',
          ),
        ),
      ]),
      phrase: v.intersect([
        PhraseSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique phrase for the custom vocabulary item from the custom vocabulary list.',
          ),
        ),
      ]),
      weight: v.optional(
        v.intersect([
          WeightSchema,
          v.pipe(
            v.any(),
            v.description(
              'The weight assigned for the custom vocabulary item from the custom vocabulary list.',
            ),
          ),
        ]),
      ),
      displayAs: v.optional(
        v.intersect([
          PhraseSchema,
          v.pipe(
            v.any(),
            v.description(
              'The DisplayAs value for the custom vocabulary item from the custom vocabulary list.',
            ),
          ),
        ]),
      ),
    }),
    v.description('The unique custom vocabulary item from the custom vocabulary list.'),
  ),
  v.metadata({ ref: 'CustomVocabularyItem' }),
)

export type CustomVocabularyItem = v.InferOutput<typeof CustomVocabularyItemSchema>

export const CustomVocabularyItemsSchema = v.pipe(
  v.array(CustomVocabularyItemSchema),
  v.metadata({ ref: 'CustomVocabularyItems' }),
)

export type CustomVocabularyItems = v.InferOutput<typeof CustomVocabularyItemsSchema>

export const BatchCreateCustomVocabularyItemResponseSchema = v.pipe(
  v.partial(
    v.object({
      botId: v.intersect([
        IdSchema,
        v.pipe(
          v.any(),
          v.description('The identifier of the bot associated with this custom vocabulary.'),
        ),
      ]),
      botVersion: v.intersect([
        BotVersionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier of the version of the bot associated with this custom vocabulary.',
          ),
        ),
      ]),
      localeId: v.intersect([
        LocaleIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier of the language and locale where this custom vocabulary is used. The string must match one of the supported locales. For more information, see <a href="https://docs.aws.amazon.com/lexv2/latest/dg/how-languages.html"> Supported Languages </a>.',
          ),
        ),
      ]),
      errors: v.intersect([
        FailedCustomVocabularyItemsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of custom vocabulary items that failed to create during the operation. The reason for the error is contained within each error object.',
          ),
        ),
      ]),
      resources: v.intersect([
        CustomVocabularyItemsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of custom vocabulary items that were successfully created during the operation.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'BatchCreateCustomVocabularyItemResponse' }),
)

export type BatchCreateCustomVocabularyItemResponse = v.InferOutput<
  typeof BatchCreateCustomVocabularyItemResponseSchema
>

export const NewCustomVocabularyItemSchema = v.pipe(
  v.pipe(
    v.object({
      phrase: v.intersect([
        PhraseSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique phrase for the new custom vocabulary item from the custom vocabulary list.',
          ),
        ),
      ]),
      weight: v.optional(
        v.intersect([
          WeightSchema,
          v.pipe(
            v.any(),
            v.description(
              'The weight assigned to the new custom vocabulary item from the custom vocabulary list.',
            ),
          ),
        ]),
      ),
      displayAs: v.optional(
        v.intersect([
          PhraseSchema,
          v.pipe(
            v.any(),
            v.description(
              'The display as value assigned to the new custom vocabulary item from the custom vocabulary list.',
            ),
          ),
        ]),
      ),
    }),
    v.description('The new custom vocabulary item from the custom vocabulary list.'),
  ),
  v.metadata({ ref: 'NewCustomVocabularyItem' }),
)

export type NewCustomVocabularyItem = v.InferOutput<typeof NewCustomVocabularyItemSchema>

export const ThrottlingExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ThrottlingException' }))

export type ThrottlingException = v.InferOutput<typeof ThrottlingExceptionSchema>

export const ServiceQuotaExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ServiceQuotaExceededException' }),
)

export type ServiceQuotaExceededException = v.InferOutput<
  typeof ServiceQuotaExceededExceptionSchema
>

export const ValidationExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ValidationException' }))

export type ValidationException = v.InferOutput<typeof ValidationExceptionSchema>

export const ResourceNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceNotFoundException' }),
)

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const InternalServerExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InternalServerException' }),
)

export type InternalServerException = v.InferOutput<typeof InternalServerExceptionSchema>

export const BatchDeleteCustomVocabularyItemResponseSchema = v.pipe(
  v.partial(
    v.object({
      botId: v.intersect([
        IdSchema,
        v.pipe(
          v.any(),
          v.description('The identifier of the bot associated with this custom vocabulary.'),
        ),
      ]),
      botVersion: v.intersect([
        BotVersionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier of the version of the bot associated with this custom vocabulary.',
          ),
        ),
      ]),
      localeId: v.intersect([
        LocaleIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier of the language and locale where this custom vocabulary is used. The string must match one of the supported locales. For more information, see Supported languages (https://docs.aws.amazon.com/lexv2/latest/dg/how-languages.html).',
          ),
        ),
      ]),
      errors: v.intersect([
        FailedCustomVocabularyItemsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of custom vocabulary items that failed to delete during the operation. The reason for the error is contained within each error object.',
          ),
        ),
      ]),
      resources: v.intersect([
        CustomVocabularyItemsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of custom vocabulary items that were successfully deleted during the operation.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'BatchDeleteCustomVocabularyItemResponse' }),
)

export type BatchDeleteCustomVocabularyItemResponse = v.InferOutput<
  typeof BatchDeleteCustomVocabularyItemResponseSchema
>

export const CustomVocabularyEntryIdSchema = v.pipe(
  v.pipe(
    v.object({
      itemId: v.intersect([
        ItemIdSchema,
        v.pipe(
          v.any(),
          v.description('The unique item identifier for the custom vocabulary items.'),
        ),
      ]),
    }),
    v.description('The unique entry identifier for the custom vocabulary items.'),
  ),
  v.metadata({ ref: 'CustomVocabularyEntryId' }),
)

export type CustomVocabularyEntryId = v.InferOutput<typeof CustomVocabularyEntryIdSchema>

export const BatchUpdateCustomVocabularyItemResponseSchema = v.pipe(
  v.partial(
    v.object({
      botId: v.intersect([
        IdSchema,
        v.pipe(
          v.any(),
          v.description('The identifier of the bot associated with this custom vocabulary.'),
        ),
      ]),
      botVersion: v.intersect([
        BotVersionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier of the version of the bot associated with this custom vocabulary.',
          ),
        ),
      ]),
      localeId: v.intersect([
        LocaleIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier of the language and locale where this custom vocabulary is used. The string must match one of the supported locales. For more information, see <a href="https://docs.aws.amazon.com/lexv2/latest/dg/how-languages.html"> Supported Languages </a>.',
          ),
        ),
      ]),
      errors: v.intersect([
        FailedCustomVocabularyItemsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of custom vocabulary items that failed to update during the operation. The reason for the error is contained within each error object.',
          ),
        ),
      ]),
      resources: v.intersect([
        CustomVocabularyItemsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of custom vocabulary items that were successfully updated during the operation.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'BatchUpdateCustomVocabularyItemResponse' }),
)

export type BatchUpdateCustomVocabularyItemResponse = v.InferOutput<
  typeof BatchUpdateCustomVocabularyItemResponseSchema
>

export const DraftBotVersionSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^DRAFT$/), v.codePoints(5)),
  v.metadata({ ref: 'DraftBotVersion' }),
)

export type DraftBotVersion = v.InferOutput<typeof DraftBotVersionSchema>

export const BotLocaleStatusSchema = v.pipe(
  v.picklist([
    'Creating',
    'Building',
    'Built',
    'ReadyExpressTesting',
    'Failed',
    'Deleting',
    'NotBuilt',
    'Importing',
    'Processing',
  ]),
  v.metadata({ ref: 'BotLocaleStatus' }),
)

export type BotLocaleStatus = v.InferOutput<typeof BotLocaleStatusSchema>

export const TimestampSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'Timestamp' }),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const BuildBotLocaleResponseSchema = v.pipe(
  v.partial(
    v.object({
      botId: v.intersect([
        IdSchema,
        v.pipe(v.any(), v.description('The identifier of the specified bot.')),
      ]),
      botVersion: v.intersect([
        DraftBotVersionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The version of the bot that was built. This is only the draft version of the bot.',
          ),
        ),
      ]),
      localeId: v.intersect([
        LocaleIdSchema,
        v.pipe(
          v.any(),
          v.description('The language and locale specified of where the bot can be used.'),
        ),
      ]),
      botLocaleStatus: v.intersect([
        BotLocaleStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            "The bot's build status. When the status is <code>ReadyExpressTesting</code> you can test the bot using the utterances defined for the intents and slot types. When the status is <code>Built</code>, the bot is ready for use and can be tested using any utterance.",
          ),
        ),
      ]),
      lastBuildSubmittedDateTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'A timestamp indicating the date and time that the bot was last built for this locale.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'BuildBotLocaleResponse' }),
)

export type BuildBotLocaleResponse = v.InferOutput<typeof BuildBotLocaleResponseSchema>

export const PreconditionFailedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'PreconditionFailedException' }),
)

export type PreconditionFailedException = v.InferOutput<typeof PreconditionFailedExceptionSchema>

export const ConflictExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ConflictException' }))

export type ConflictException = v.InferOutput<typeof ConflictExceptionSchema>

export const NameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^([0-9a-zA-Z][_-]?)+$/), v.minCodePoints(1), v.maxCodePoints(100)),
  v.metadata({ ref: 'Name' }),
)

export type Name = v.InferOutput<typeof NameSchema>

export const DescriptionSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(200)),
  v.metadata({ ref: 'Description' }),
)

export type Description = v.InferOutput<typeof DescriptionSchema>

export const RoleArnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^arn:aws:iam::[0-9]{12}:role\/.*$/),
    v.minCodePoints(32),
    v.maxCodePoints(2048),
  ),
  v.metadata({ ref: 'RoleArn' }),
)

export type RoleArn = v.InferOutput<typeof RoleArnSchema>

export const ChildDirectedSchema = v.pipe(v.boolean(), v.metadata({ ref: 'ChildDirected' }))

export type ChildDirected = v.InferOutput<typeof ChildDirectedSchema>

export const DataPrivacySchema = v.pipe(
  v.pipe(
    v.object({
      childDirected: v.intersect([
        ChildDirectedSchema,
        v.pipe(
          v.any(),
          v.description(
            'For each Amazon Lex bot created with the Amazon Lex Model Building Service, you must specify whether your use of Amazon Lex is related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to the Children\'s Online Privacy Protection Act (COPPA) by specifying <code>true</code> or <code>false</code> in the <code>childDirected</code> field. By specifying <code>true</code> in the <code>childDirected</code> field, you confirm that your use of Amazon Lex <b>is</b> related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA. By specifying <code>false</code> in the <code>childDirected</code> field, you confirm that your use of Amazon Lex <b>is not</b> related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA. You may not specify a default value for the <code>childDirected</code> field that does not accurately reflect whether your use of Amazon Lex is related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA. If your use of Amazon Lex relates to a website, program, or other application that is directed in whole or in part, to children under age 13, you must obtain any required verifiable parental consent under COPPA. For information regarding the use of Amazon Lex in connection with websites, programs, or other applications that are directed or targeted, in whole or in part, to children under age 13, see the <a href="https://aws.amazon.com/lex/faqs#data-security">Amazon Lex FAQ</a>.',
          ),
        ),
      ]),
    }),
    v.description(
      'By default, data stored by Amazon Lex is encrypted. The <code>DataPrivacy</code> structure provides settings that determine how Amazon Lex handles special cases of securing the data for your bot. ',
    ),
  ),
  v.metadata({ ref: 'DataPrivacy' }),
)

export type DataPrivacy = v.InferOutput<typeof DataPrivacySchema>

export const SessionTTLSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(60), v.maxValue(86400)),
  v.metadata({ ref: 'SessionTTL' }),
)

export type SessionTTL = v.InferOutput<typeof SessionTTLSchema>

export const BotStatusSchema = v.pipe(
  v.picklist([
    'Creating',
    'Available',
    'Inactive',
    'Deleting',
    'Failed',
    'Versioning',
    'Importing',
    'Updating',
  ]),
  v.metadata({ ref: 'BotStatus' }),
)

export type BotStatus = v.InferOutput<typeof BotStatusSchema>

export const TagValueSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256)),
  v.metadata({ ref: 'TagValue' }),
)

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagMapSchema = v.pipe(
  v.record(v.string(), TagValueSchema),
  v.metadata({ ref: 'TagMap' }),
)

export type TagMap = v.InferOutput<typeof TagMapSchema>

export const BotTypeSchema = v.pipe(
  v.picklist(['Bot', 'BotNetwork']),
  v.metadata({ ref: 'BotType' }),
)

export type BotType = v.InferOutput<typeof BotTypeSchema>

export const BotAliasIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^(\bTSTALIASID\b|[0-9a-zA-Z]+)$/), v.codePoints(10)),
  v.metadata({ ref: 'BotAliasId' }),
)

export type BotAliasId = v.InferOutput<typeof BotAliasIdSchema>

export const BotAliasNameSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^(\bAmazonLexTestAlias\b|[0-9a-zA-Z][_-]?)+$/),
    v.minCodePoints(1),
    v.maxCodePoints(100),
  ),
  v.metadata({ ref: 'BotAliasName' }),
)

export type BotAliasName = v.InferOutput<typeof BotAliasNameSchema>

export const BotMemberSchema = v.pipe(
  v.pipe(
    v.object({
      botMemberId: v.intersect([
        IdSchema,
        v.pipe(
          v.any(),
          v.description('The unique ID of a bot that is a member of this network of bots.'),
        ),
      ]),
      botMemberName: v.intersect([
        NameSchema,
        v.pipe(
          v.any(),
          v.description('The unique name of a bot that is a member of this network of bots.'),
        ),
      ]),
      botMemberAliasId: v.intersect([
        BotAliasIdSchema,
        v.pipe(
          v.any(),
          v.description('The alias ID of a bot that is a member of this network of bots.'),
        ),
      ]),
      botMemberAliasName: v.intersect([
        BotAliasNameSchema,
        v.pipe(
          v.any(),
          v.description('The alias name of a bot that is a member of this network of bots.'),
        ),
      ]),
      botMemberVersion: v.intersect([
        BotVersionSchema,
        v.pipe(
          v.any(),
          v.description('The version of a bot that is a member of this network of bots.'),
        ),
      ]),
    }),
    v.description('A bot that is a member of a network of bots.'),
  ),
  v.metadata({ ref: 'BotMember' }),
)

export type BotMember = v.InferOutput<typeof BotMemberSchema>

export const BotMembersSchema = v.pipe(
  v.pipe(v.array(BotMemberSchema), v.minLength(0), v.maxLength(10)),
  v.metadata({ ref: 'BotMembers' }),
)

export type BotMembers = v.InferOutput<typeof BotMembersSchema>

export const CreateBotResponseSchema = v.pipe(
  v.partial(
    v.object({
      botId: v.intersect([
        IdSchema,
        v.pipe(
          v.any(),
          v.description(
            'A unique identifier for a particular bot. You use this to identify the bot when you call other Amazon Lex API operations.',
          ),
        ),
      ]),
      botName: v.intersect([
        NameSchema,
        v.pipe(v.any(), v.description('The name specified for the bot.')),
      ]),
      description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('The description specified for the bot.')),
      ]),
      roleArn: v.intersect([
        RoleArnSchema,
        v.pipe(v.any(), v.description('The IAM role specified for the bot.')),
      ]),
      dataPrivacy: v.intersect([
        DataPrivacySchema,
        v.pipe(v.any(), v.description('The data privacy settings specified for the bot.')),
      ]),
      idleSessionTTLInSeconds: v.intersect([
        SessionTTLSchema,
        v.pipe(v.any(), v.description('The session idle time specified for the bot.')),
      ]),
      botStatus: v.intersect([
        BotStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'Shows the current status of the bot. The bot is first in the <code>Creating</code> status. Once the bot is read for use, it changes to the <code>Available</code> status. After the bot is created, you can use the <code>DRAFT</code> version of the bot.',
          ),
        ),
      ]),
      creationDateTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('A timestamp indicating the date and time that the bot was created.'),
        ),
      ]),
      botTags: v.intersect([
        TagMapSchema,
        v.pipe(v.any(), v.description('A list of tags associated with the bot.')),
      ]),
      testBotAliasTags: v.intersect([
        TagMapSchema,
        v.pipe(
          v.any(),
          v.description('A list of tags associated with the test alias for the bot.'),
        ),
      ]),
      botType: v.intersect([
        BotTypeSchema,
        v.pipe(v.any(), v.description('The type of a bot that was created.')),
      ]),
      botMembers: v.intersect([
        BotMembersSchema,
        v.pipe(v.any(), v.description('The list of bots in a network that was created.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateBotResponse' }),
)

export type CreateBotResponse = v.InferOutput<typeof CreateBotResponseSchema>

export const NumericalBotVersionSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[0-9]+$/), v.minCodePoints(1), v.maxCodePoints(5)),
  v.metadata({ ref: 'NumericalBotVersion' }),
)

export type NumericalBotVersion = v.InferOutput<typeof NumericalBotVersionSchema>

export const BooleanSchema = v.pipe(v.boolean(), v.metadata({ ref: 'Boolean' }))

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const LambdaARNSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /arn:aws:lambda:[a-z]+-[a-z]+-[0-9]:[0-9]{12}:function:[a-zA-Z0-9-_]+(\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})?(:[a-zA-Z0-9-_]+)?/,
    ),
    v.minCodePoints(20),
    v.maxCodePoints(2048),
  ),
  v.metadata({ ref: 'LambdaARN' }),
)

export type LambdaARN = v.InferOutput<typeof LambdaARNSchema>

export const CodeHookInterfaceVersionSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(5)),
  v.metadata({ ref: 'CodeHookInterfaceVersion' }),
)

export type CodeHookInterfaceVersion = v.InferOutput<typeof CodeHookInterfaceVersionSchema>

export const LambdaCodeHookSchema = v.pipe(
  v.pipe(
    v.object({
      lambdaARN: v.intersect([
        LambdaARNSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the Lambda function.')),
      ]),
      codeHookInterfaceVersion: v.intersect([
        CodeHookInterfaceVersionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The version of the request-response that you want Amazon Lex to use to invoke your Lambda function.',
          ),
        ),
      ]),
    }),
    v.description(
      "Specifies a Lambda function that verifies requests to a bot or fulfills the user's request to a bot.",
    ),
  ),
  v.metadata({ ref: 'LambdaCodeHook' }),
)

export type LambdaCodeHook = v.InferOutput<typeof LambdaCodeHookSchema>

export const CodeHookSpecificationSchema = v.pipe(
  v.pipe(
    v.object({ lambdaCodeHook: LambdaCodeHookSchema }),
    v.description(
      'Contains information about code hooks that Amazon Lex calls during a conversation.',
    ),
  ),
  v.metadata({ ref: 'CodeHookSpecification' }),
)

export type CodeHookSpecification = v.InferOutput<typeof CodeHookSpecificationSchema>

export const BotAliasLocaleSettingsSchema = v.pipe(
  v.pipe(
    v.object({
      enabled: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            "Determines whether the locale is enabled for the bot. If the value is <code>false</code>, the locale isn't available for use.",
          ),
        ),
      ]),
      codeHookSpecification: v.optional(
        v.intersect([
          CodeHookSpecificationSchema,
          v.pipe(
            v.any(),
            v.description('Specifies the Lambda function that should be used in the locale.'),
          ),
        ]),
      ),
    }),
    v.description(
      "Specifies settings that are unique to a locale. For example, you can use different Lambda function depending on the bot's locale.",
    ),
  ),
  v.metadata({ ref: 'BotAliasLocaleSettings' }),
)

export type BotAliasLocaleSettings = v.InferOutput<typeof BotAliasLocaleSettingsSchema>

export const BotAliasLocaleSettingsMapSchema = v.pipe(
  v.record(v.string(), BotAliasLocaleSettingsSchema),
  v.metadata({ ref: 'BotAliasLocaleSettingsMap' }),
)

export type BotAliasLocaleSettingsMap = v.InferOutput<typeof BotAliasLocaleSettingsMapSchema>

export const CloudWatchLogGroupArnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^arn:[\w\-]+:logs:[\w\-]+:[\d]{12}:log-group:[\.\-_\/#A-Za-z0-9]{1,512}(?::\*)?$/),
    v.minCodePoints(1),
    v.maxCodePoints(2048),
  ),
  v.metadata({ ref: 'CloudWatchLogGroupArn' }),
)

export type CloudWatchLogGroupArn = v.InferOutput<typeof CloudWatchLogGroupArnSchema>

export const LogPrefixSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(1024)),
  v.metadata({ ref: 'LogPrefix' }),
)

export type LogPrefix = v.InferOutput<typeof LogPrefixSchema>

export const CloudWatchLogGroupLogDestinationSchema = v.pipe(
  v.pipe(
    v.object({
      cloudWatchLogGroupArn: v.intersect([
        CloudWatchLogGroupArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the log group where text and metadata logs are delivered.',
          ),
        ),
      ]),
      logPrefix: v.intersect([
        LogPrefixSchema,
        v.pipe(
          v.any(),
          v.description(
            'The prefix of the log stream name within the log group that you specified ',
          ),
        ),
      ]),
    }),
    v.description(
      'The Amazon CloudWatch Logs log group where the text and metadata logs are delivered. The log group must exist before you enable logging.',
    ),
  ),
  v.metadata({ ref: 'CloudWatchLogGroupLogDestination' }),
)

export type CloudWatchLogGroupLogDestination = v.InferOutput<
  typeof CloudWatchLogGroupLogDestinationSchema
>

export const TextLogDestinationSchema = v.pipe(
  v.pipe(
    v.object({
      cloudWatch: v.intersect([
        CloudWatchLogGroupLogDestinationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Defines the Amazon CloudWatch Logs log group where text and metadata logs are delivered.',
          ),
        ),
      ]),
    }),
    v.description(
      'Defines the Amazon CloudWatch Logs destination log group for conversation text logs.',
    ),
  ),
  v.metadata({ ref: 'TextLogDestination' }),
)

export type TextLogDestination = v.InferOutput<typeof TextLogDestinationSchema>

export const TextLogSettingSchema = v.pipe(
  v.pipe(
    v.object({
      enabled: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('Determines whether conversation logs should be stored for an alias.'),
        ),
      ]),
      destination: TextLogDestinationSchema,
    }),
    v.description('Defines settings to enable text conversation logs.'),
  ),
  v.metadata({ ref: 'TextLogSetting' }),
)

export type TextLogSetting = v.InferOutput<typeof TextLogSettingSchema>

export const TextLogSettingsListSchema = v.pipe(
  v.pipe(v.array(TextLogSettingSchema), v.length(1)),
  v.metadata({ ref: 'TextLogSettingsList' }),
)

export type TextLogSettingsList = v.InferOutput<typeof TextLogSettingsListSchema>

export const KmsKeyArnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^arn:[\w\-]+:kms:[\w\-]+:[\d]{12}:(?:key\/[\w\-]+|alias\/[a-zA-Z0-9:\/_\-]{1,256})$/),
    v.minCodePoints(20),
    v.maxCodePoints(2048),
  ),
  v.metadata({ ref: 'KmsKeyArn' }),
)

export type KmsKeyArn = v.InferOutput<typeof KmsKeyArnSchema>

export const S3BucketArnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^arn:[\w\-]+:s3:::[a-z0-9][\.\-a-z0-9]{1,61}[a-z0-9]$/),
    v.minCodePoints(1),
    v.maxCodePoints(2048),
  ),
  v.metadata({ ref: 'S3BucketArn' }),
)

export type S3BucketArn = v.InferOutput<typeof S3BucketArnSchema>

export const S3BucketLogDestinationSchema = v.pipe(
  v.pipe(
    v.object({
      kmsKeyArn: v.optional(
        v.intersect([
          KmsKeyArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of an AWS Key Management Service (KMS) key for encrypting audio log files stored in an S3 bucket.',
            ),
          ),
        ]),
      ),
      s3BucketArn: v.intersect([
        S3BucketArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of an Amazon S3 bucket where audio log files are stored.',
          ),
        ),
      ]),
      logPrefix: v.intersect([
        LogPrefixSchema,
        v.pipe(v.any(), v.description('The S3 prefix to assign to audio log files.')),
      ]),
    }),
    v.description('Specifies an Amazon S3 bucket for logging audio conversations'),
  ),
  v.metadata({ ref: 'S3BucketLogDestination' }),
)

export type S3BucketLogDestination = v.InferOutput<typeof S3BucketLogDestinationSchema>

export const AudioLogDestinationSchema = v.pipe(
  v.pipe(
    v.object({
      s3Bucket: v.intersect([
        S3BucketLogDestinationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon S3 bucket where the audio log files are stored. The IAM role specified in the <code>roleArn</code> parameter of the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_CreateBot.html">CreateBot</a> operation must have permission to write to this bucket.',
          ),
        ),
      ]),
    }),
    v.description(
      'The location of audio log files collected when conversation logging is enabled for a bot.',
    ),
  ),
  v.metadata({ ref: 'AudioLogDestination' }),
)

export type AudioLogDestination = v.InferOutput<typeof AudioLogDestinationSchema>

export const AudioLogSettingSchema = v.pipe(
  v.pipe(
    v.object({
      enabled: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Determines whether audio logging in enabled for the bot.')),
      ]),
      destination: AudioLogDestinationSchema,
    }),
    v.description(
      'Settings for logging audio of conversations between Amazon Lex and a user. You specify whether to log audio and the Amazon S3 bucket where the audio file is stored.',
    ),
  ),
  v.metadata({ ref: 'AudioLogSetting' }),
)

export type AudioLogSetting = v.InferOutput<typeof AudioLogSettingSchema>

export const AudioLogSettingsListSchema = v.pipe(
  v.pipe(v.array(AudioLogSettingSchema), v.length(1)),
  v.metadata({ ref: 'AudioLogSettingsList' }),
)

export type AudioLogSettingsList = v.InferOutput<typeof AudioLogSettingsListSchema>

export const ConversationLogSettingsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        textLogSettings: v.intersect([
          TextLogSettingsListSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon CloudWatch Logs settings for logging text and metadata.'),
          ),
        ]),
        audioLogSettings: v.intersect([
          AudioLogSettingsListSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon S3 settings for logging audio to an S3 bucket.'),
          ),
        ]),
      }),
    ),
    v.description(
      'Configures conversation logging that saves audio, text, and metadata for the conversations with your users.',
    ),
  ),
  v.metadata({ ref: 'ConversationLogSettings' }),
)

export type ConversationLogSettings = v.InferOutput<typeof ConversationLogSettingsSchema>

export const SentimentAnalysisSettingsSchema = v.pipe(
  v.pipe(
    v.object({
      detectSentiment: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Sets whether Amazon Lex uses Amazon Comprehend to detect the sentiment of user utterances.',
          ),
        ),
      ]),
    }),
    v.description(
      'Determines whether Amazon Lex will use Amazon Comprehend to detect the sentiment of user utterances.',
    ),
  ),
  v.metadata({ ref: 'SentimentAnalysisSettings' }),
)

export type SentimentAnalysisSettings = v.InferOutput<typeof SentimentAnalysisSettingsSchema>

export const BotAliasStatusSchema = v.pipe(
  v.picklist(['Creating', 'Available', 'Deleting', 'Failed']),
  v.metadata({ ref: 'BotAliasStatus' }),
)

export type BotAliasStatus = v.InferOutput<typeof BotAliasStatusSchema>

export const CreateBotAliasResponseSchema = v.pipe(
  v.partial(
    v.object({
      botAliasId: v.intersect([
        BotAliasIdSchema,
        v.pipe(v.any(), v.description('The unique identifier of the bot alias.')),
      ]),
      botAliasName: v.intersect([
        NameSchema,
        v.pipe(v.any(), v.description('The name specified for the bot alias.')),
      ]),
      description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('The description specified for the bot alias.')),
      ]),
      botVersion: v.intersect([
        NumericalBotVersionSchema,
        v.pipe(v.any(), v.description('The version of the bot associated with this alias.')),
      ]),
      botAliasLocaleSettings: v.intersect([
        BotAliasLocaleSettingsMapSchema,
        v.pipe(v.any(), v.description('Configuration information for a specific locale.')),
      ]),
      conversationLogSettings: v.intersect([
        ConversationLogSettingsSchema,
        v.pipe(v.any(), v.description('The conversation log settings specified for the alias.')),
      ]),
      sentimentAnalysisSettings: SentimentAnalysisSettingsSchema,
      botAliasStatus: v.intersect([
        BotAliasStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The current status of the alias. The alias is first put into the <code>Creating</code> state. When the alias is ready to be used, it is put into the <code>Available</code> state. You can use the <code>DescribeBotAlias</code> operation to get the current state of an alias.',
          ),
        ),
      ]),
      botId: v.intersect([
        IdSchema,
        v.pipe(
          v.any(),
          v.description('The unique identifier of the bot that this alias applies to.'),
        ),
      ]),
      creationDateTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'A Unix timestamp indicating the date and time that the bot alias was created.',
          ),
        ),
      ]),
      tags: v.intersect([
        TagMapSchema,
        v.pipe(v.any(), v.description('A list of tags associated with the bot alias.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateBotAliasResponse' }),
)

export type CreateBotAliasResponse = v.InferOutput<typeof CreateBotAliasResponseSchema>

export const LocaleNameSchema = v.pipe(v.string(), v.metadata({ ref: 'LocaleName' }))

export type LocaleName = v.InferOutput<typeof LocaleNameSchema>

export const ConfidenceThresholdSchema = v.pipe(
  v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
  v.metadata({ ref: 'ConfidenceThreshold' }),
)

export type ConfidenceThreshold = v.InferOutput<typeof ConfidenceThresholdSchema>

export const VoiceIdSchema = v.pipe(v.string(), v.metadata({ ref: 'VoiceId' }))

export type VoiceId = v.InferOutput<typeof VoiceIdSchema>

export const VoiceEngineSchema = v.pipe(
  v.picklist(['standard', 'neural']),
  v.metadata({ ref: 'VoiceEngine' }),
)

export type VoiceEngine = v.InferOutput<typeof VoiceEngineSchema>

export const VoiceSettingsSchema = v.pipe(
  v.pipe(
    v.object({
      voiceId: v.intersect([
        VoiceIdSchema,
        v.pipe(v.any(), v.description('The identifier of the Amazon Polly voice to use.')),
      ]),
      engine: v.optional(
        v.intersect([
          VoiceEngineSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Indicates the type of Amazon Polly voice that Amazon Lex should use for voice interaction with the user. For more information, see the <a href="https://docs.aws.amazon.com/polly/latest/dg/API_SynthesizeSpeech.html#polly-SynthesizeSpeech-request-Engine"> <code>engine</code> parameter of the <code>SynthesizeSpeech</code> operation</a> in the <i>Amazon Polly developer guide</i>.</p> <p>If you do not specify a value, the default is <code>standard</code>.</p>',
            ),
          ),
        ]),
      ),
    }),
    v.description('Defines settings for using an Amazon Polly voice to communicate with a user.'),
  ),
  v.metadata({ ref: 'VoiceSettings' }),
)

export type VoiceSettings = v.InferOutput<typeof VoiceSettingsSchema>

export const CreateBotLocaleResponseSchema = v.pipe(
  v.partial(
    v.object({
      botId: v.intersect([
        IdSchema,
        v.pipe(v.any(), v.description('The specified bot identifier.')),
      ]),
      botVersion: v.intersect([
        DraftBotVersionSchema,
        v.pipe(v.any(), v.description('The specified bot version.')),
      ]),
      localeName: v.intersect([
        LocaleNameSchema,
        v.pipe(v.any(), v.description('The specified locale name.')),
      ]),
      localeId: v.intersect([
        LocaleIdSchema,
        v.pipe(v.any(), v.description('The specified locale identifier.')),
      ]),
      description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('The specified description of the bot locale.')),
      ]),
      nluIntentConfidenceThreshold: v.intersect([
        ConfidenceThresholdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The specified confidence threshold for inserting the <code>AMAZON.FallbackIntent</code> and <code>AMAZON.KendraSearchIntent</code> intents.',
          ),
        ),
      ]),
      voiceSettings: v.intersect([
        VoiceSettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Polly voice ID that Amazon Lex uses for voice interaction with the user.',
          ),
        ),
      ]),
      botLocaleStatus: v.intersect([
        BotLocaleStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The status of the bot.</p> <p>When the status is <code>Creating</code> the bot locale is being configured. When the status is <code>Building</code> Amazon Lex is building the bot for testing and use.</p> <p>If the status of the bot is <code>ReadyExpressTesting</code>, you can test the bot using the exact utterances specified in the bots' intents. When the bot is ready for full testing or to run, the status is <code>Built</code>.</p> <p>If there was a problem with building the bot, the status is <code>Failed</code>. If the bot was saved but not built, the status is <code>NotBuilt</code>.</p>",
          ),
        ),
      ]),
      creationDateTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'A timestamp specifying the date and time that the bot locale was created.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateBotLocaleResponse' }),
)

export type CreateBotLocaleResponse = v.InferOutput<typeof CreateBotLocaleResponseSchema>

export const BotVersionLocaleDetailsSchema = v.pipe(
  v.pipe(
    v.object({
      sourceBotVersion: v.intersect([
        BotVersionSchema,
        v.pipe(v.any(), v.description('The version of a bot used for a bot locale.')),
      ]),
    }),
    v.description('The version of a bot used for a bot locale.'),
  ),
  v.metadata({ ref: 'BotVersionLocaleDetails' }),
)

export type BotVersionLocaleDetails = v.InferOutput<typeof BotVersionLocaleDetailsSchema>

export const BotVersionLocaleSpecificationSchema = v.pipe(
  v.record(v.string(), BotVersionLocaleDetailsSchema),
  v.metadata({ ref: 'BotVersionLocaleSpecification' }),
)

export type BotVersionLocaleSpecification = v.InferOutput<
  typeof BotVersionLocaleSpecificationSchema
>

export const CreateBotVersionResponseSchema = v.pipe(
  v.partial(
    v.object({
      botId: v.intersect([
        IdSchema,
        v.pipe(v.any(), v.description('The bot identifier specified in the request.')),
      ]),
      description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('The description of the version specified in the request.')),
      ]),
      botVersion: v.intersect([
        NumericalBotVersionSchema,
        v.pipe(v.any(), v.description('The version number assigned to the version.')),
      ]),
      botVersionLocaleSpecification: v.intersect([
        BotVersionLocaleSpecificationSchema,
        v.pipe(
          v.any(),
          v.description('The source versions used for each locale in the new version.'),
        ),
      ]),
      botStatus: v.intersect([
        BotStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            "When you send a request to create or update a bot, Amazon Lex sets the status response element to <code>Creating</code>. After Amazon Lex builds the bot, it sets status to <code>Available</code>. If Amazon Lex can't build the bot, it sets status to <code>Failed</code>.",
          ),
        ),
      ]),
      creationDateTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('A timestamp of the date and time that the version was created.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateBotVersionResponse' }),
)

export type CreateBotVersionResponse = v.InferOutput<typeof CreateBotVersionResponseSchema>

export const BotExportSpecificationSchema = v.pipe(
  v.pipe(
    v.object({
      botId: v.intersect([
        IdSchema,
        v.pipe(v.any(), v.description('The identifier of the bot assigned by Amazon Lex.')),
      ]),
      botVersion: v.intersect([
        BotVersionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The version of the bot that was exported. This will be either <code>DRAFT</code> or the version number.',
          ),
        ),
      ]),
    }),
    v.description('Provides the identity of a the bot that was exported.'),
  ),
  v.metadata({ ref: 'BotExportSpecification' }),
)

export type BotExportSpecification = v.InferOutput<typeof BotExportSpecificationSchema>

export const BotLocaleExportSpecificationSchema = v.pipe(
  v.pipe(
    v.object({
      botId: v.intersect([
        IdSchema,
        v.pipe(v.any(), v.description('The identifier of the bot to create the locale for.')),
      ]),
      botVersion: v.intersect([
        BotVersionSchema,
        v.pipe(v.any(), v.description('The version of the bot to export.')),
      ]),
      localeId: v.intersect([
        LocaleIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier of the language and locale to export. The string must match one of the locales in the bot.',
          ),
        ),
      ]),
    }),
    v.description('Provides the bot locale parameters required for exporting a bot locale.'),
  ),
  v.metadata({ ref: 'BotLocaleExportSpecification' }),
)

export type BotLocaleExportSpecification = v.InferOutput<typeof BotLocaleExportSpecificationSchema>

export const CustomVocabularyExportSpecificationSchema = v.pipe(
  v.pipe(
    v.object({
      botId: v.intersect([
        IdSchema,
        v.pipe(
          v.any(),
          v.description('The identifier of the bot that contains the custom vocabulary to export.'),
        ),
      ]),
      botVersion: v.intersect([
        BotVersionSchema,
        v.pipe(
          v.any(),
          v.description('The version of the bot that contains the custom vocabulary to export.'),
        ),
      ]),
      localeId: v.intersect([
        LocaleIdSchema,
        v.pipe(
          v.any(),
          v.description('The locale of the bot that contains the custom vocabulary to export.'),
        ),
      ]),
    }),
    v.description('Provides the parameters required for exporting a custom vocabulary.'),
  ),
  v.metadata({ ref: 'CustomVocabularyExportSpecification' }),
)

export type CustomVocabularyExportSpecification = v.InferOutput<
  typeof CustomVocabularyExportSpecificationSchema
>

export const ExportResourceSpecificationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        botExportSpecification: v.intersect([
          BotExportSpecificationSchema,
          v.pipe(v.any(), v.description('Parameters for exporting a bot.')),
        ]),
        botLocaleExportSpecification: v.intersect([
          BotLocaleExportSpecificationSchema,
          v.pipe(v.any(), v.description('Parameters for exporting a bot locale.')),
        ]),
        customVocabularyExportSpecification: v.intersect([
          CustomVocabularyExportSpecificationSchema,
          v.pipe(v.any(), v.description('The parameters required to export a custom vocabulary.')),
        ]),
      }),
    ),
    v.description(
      'Provides information about the bot or bot locale that you want to export. You can specify the <code>botExportSpecification</code> or the <code>botLocaleExportSpecification</code>, but not both.',
    ),
  ),
  v.metadata({ ref: 'ExportResourceSpecification' }),
)

export type ExportResourceSpecification = v.InferOutput<typeof ExportResourceSpecificationSchema>

export const ImportExportFileFormatSchema = v.pipe(
  v.picklist(['LexJson', 'TSV']),
  v.metadata({ ref: 'ImportExportFileFormat' }),
)

export type ImportExportFileFormat = v.InferOutput<typeof ImportExportFileFormatSchema>

export const ExportStatusSchema = v.pipe(
  v.picklist(['InProgress', 'Completed', 'Failed', 'Deleting']),
  v.metadata({ ref: 'ExportStatus' }),
)

export type ExportStatus = v.InferOutput<typeof ExportStatusSchema>

export const CreateExportResponseSchema = v.pipe(
  v.partial(
    v.object({
      exportId: v.intersect([
        IdSchema,
        v.pipe(v.any(), v.description('An identifier for a specific request to create an export.')),
      ]),
      resourceSpecification: v.intersect([
        ExportResourceSpecificationSchema,
        v.pipe(
          v.any(),
          v.description(
            'A description of the type of resource that was exported, either a bot or a bot locale.',
          ),
        ),
      ]),
      fileFormat: v.intersect([
        ImportExportFileFormatSchema,
        v.pipe(
          v.any(),
          v.description('The file format used for the bot or bot locale definition files.'),
        ),
      ]),
      exportStatus: v.intersect([
        ExportStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The status of the export. When the status is <code>Completed</code>, you can use the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_DescribeExport.html">DescribeExport</a> operation to get the pre-signed S3 URL link to your exported bot or bot locale.',
          ),
        ),
      ]),
      creationDateTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The date and time that the request to export a bot was created.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateExportResponse' }),
)

export type CreateExportResponse = v.InferOutput<typeof CreateExportResponseSchema>

export const IntentSignatureSchema = v.pipe(v.string(), v.metadata({ ref: 'IntentSignature' }))

export type IntentSignature = v.InferOutput<typeof IntentSignatureSchema>

export const UtteranceSchema = v.pipe(v.string(), v.metadata({ ref: 'Utterance' }))

export type Utterance = v.InferOutput<typeof UtteranceSchema>

export const SampleUtteranceSchema = v.pipe(
  v.pipe(
    v.object({
      utterance: v.intersect([
        UtteranceSchema,
        v.pipe(
          v.any(),
          v.description(
            'The sample utterance that Amazon Lex uses to build its machine-learning model to recognize intents.',
          ),
        ),
      ]),
    }),
    v.description(
      'A sample utterance that invokes an intent or respond to a slot elicitation prompt.',
    ),
  ),
  v.metadata({ ref: 'SampleUtterance' }),
)

export type SampleUtterance = v.InferOutput<typeof SampleUtteranceSchema>

export const SampleUtterancesListSchema = v.pipe(
  v.array(SampleUtteranceSchema),
  v.metadata({ ref: 'SampleUtterancesList' }),
)

export type SampleUtterancesList = v.InferOutput<typeof SampleUtterancesListSchema>

export const DialogCodeHookSettingsSchema = v.pipe(
  v.pipe(
    v.object({
      enabled: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('Enables the dialog code hook so that it processes user requests.'),
        ),
      ]),
    }),
    v.description(
      'Settings that determine the Lambda function that Amazon Lex uses for processing user responses.',
    ),
  ),
  v.metadata({ ref: 'DialogCodeHookSettings' }),
)

export type DialogCodeHookSettings = v.InferOutput<typeof DialogCodeHookSettingsSchema>

export const PlainTextMessageValueSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1000)),
  v.metadata({ ref: 'PlainTextMessageValue' }),
)

export type PlainTextMessageValue = v.InferOutput<typeof PlainTextMessageValueSchema>

export const PlainTextMessageSchema = v.pipe(
  v.pipe(
    v.object({
      value: v.intersect([
        PlainTextMessageValueSchema,
        v.pipe(v.any(), v.description('The message to send to the user.')),
      ]),
    }),
    v.description('Defines an ASCII text message to send to the user.'),
  ),
  v.metadata({ ref: 'PlainTextMessage' }),
)

export type PlainTextMessage = v.InferOutput<typeof PlainTextMessageSchema>

export const CustomPayloadValueSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1000)),
  v.metadata({ ref: 'CustomPayloadValue' }),
)

export type CustomPayloadValue = v.InferOutput<typeof CustomPayloadValueSchema>

export const CustomPayloadSchema = v.pipe(
  v.pipe(
    v.object({
      value: v.intersect([
        CustomPayloadValueSchema,
        v.pipe(v.any(), v.description('The string that is sent to your application.')),
      ]),
    }),
    v.description(
      'A custom response string that Amazon Lex sends to your application. You define the content and structure the string.',
    ),
  ),
  v.metadata({ ref: 'CustomPayload' }),
)

export type CustomPayload = v.InferOutput<typeof CustomPayloadSchema>

export const SSMLMessageValueSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1000)),
  v.metadata({ ref: 'SSMLMessageValue' }),
)

export type SSMLMessageValue = v.InferOutput<typeof SSMLMessageValueSchema>

export const SSMLMessageSchema = v.pipe(
  v.pipe(
    v.object({
      value: v.intersect([
        SSMLMessageValueSchema,
        v.pipe(v.any(), v.description('The SSML text that defines the prompt.')),
      ]),
    }),
    v.description('Defines a Speech Synthesis Markup Language (SSML) prompt.'),
  ),
  v.metadata({ ref: 'SSMLMessage' }),
)

export type SSMLMessage = v.InferOutput<typeof SSMLMessageSchema>

export const AttachmentTitleSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(250)),
  v.metadata({ ref: 'AttachmentTitle' }),
)

export type AttachmentTitle = v.InferOutput<typeof AttachmentTitleSchema>

export const AttachmentUrlSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(250)),
  v.metadata({ ref: 'AttachmentUrl' }),
)

export type AttachmentUrl = v.InferOutput<typeof AttachmentUrlSchema>

export const ButtonTextSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  v.metadata({ ref: 'ButtonText' }),
)

export type ButtonText = v.InferOutput<typeof ButtonTextSchema>

export const ButtonValueSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  v.metadata({ ref: 'ButtonValue' }),
)

export type ButtonValue = v.InferOutput<typeof ButtonValueSchema>

export const ButtonSchema = v.pipe(
  v.pipe(
    v.object({
      text: v.intersect([
        ButtonTextSchema,
        v.pipe(
          v.any(),
          v.description(
            'The text that appears on the button. Use this to tell the user what value is returned when they choose this button.',
          ),
        ),
      ]),
      value: v.intersect([
        ButtonValueSchema,
        v.pipe(
          v.any(),
          v.description(
            'The value returned to Amazon Lex when the user chooses this button. This must be one of the slot values configured for the slot.',
          ),
        ),
      ]),
    }),
    v.description(
      'Describes a button to use on a response card used to gather slot values from a user.',
    ),
  ),
  v.metadata({ ref: 'Button' }),
)

export type Button = v.InferOutput<typeof ButtonSchema>

export const ButtonsListSchema = v.pipe(
  v.pipe(v.array(ButtonSchema), v.minLength(0), v.maxLength(5)),
  v.metadata({ ref: 'ButtonsList' }),
)

export type ButtonsList = v.InferOutput<typeof ButtonsListSchema>

export const ImageResponseCardSchema = v.pipe(
  v.pipe(
    v.object({
      title: v.intersect([
        AttachmentTitleSchema,
        v.pipe(
          v.any(),
          v.description(
            'The title to display on the response card. The format of the title is determined by the platform displaying the response card.',
          ),
        ),
      ]),
      subtitle: v.optional(
        v.intersect([
          AttachmentTitleSchema,
          v.pipe(
            v.any(),
            v.description(
              'The subtitle to display on the response card. The format of the subtitle is determined by the platform displaying the response card.',
            ),
          ),
        ]),
      ),
      imageUrl: v.optional(
        v.intersect([
          AttachmentUrlSchema,
          v.pipe(
            v.any(),
            v.description(
              'The URL of an image to display on the response card. The image URL must be publicly available so that the platform displaying the response card has access to the image.',
            ),
          ),
        ]),
      ),
      buttons: v.optional(
        v.intersect([
          ButtonsListSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of buttons that should be displayed on the response card. The arrangement of the buttons is determined by the platform that displays the button.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      '<p>A card that is shown to the user by a messaging platform. You define the contents of the card, the card is displayed by the platform. </p> <p>When you use a response card, the response from the user is constrained to the text associated with a button on the card.</p>',
    ),
  ),
  v.metadata({ ref: 'ImageResponseCard' }),
)

export type ImageResponseCard = v.InferOutput<typeof ImageResponseCardSchema>

export const MessageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        plainTextMessage: v.intersect([
          PlainTextMessageSchema,
          v.pipe(v.any(), v.description('A message in plain text format.')),
        ]),
        customPayload: v.intersect([
          CustomPayloadSchema,
          v.pipe(
            v.any(),
            v.description('A message in a custom format defined by the client application.'),
          ),
        ]),
        ssmlMessage: v.intersect([
          SSMLMessageSchema,
          v.pipe(v.any(), v.description('A message in Speech Synthesis Markup Language (SSML).')),
        ]),
        imageResponseCard: v.intersect([
          ImageResponseCardSchema,
          v.pipe(
            v.any(),
            v.description(
              'A message that defines a response card that the client application can show to the user.',
            ),
          ),
        ]),
      }),
    ),
    v.description("The object that provides message text and it's type."),
  ),
  v.metadata({ ref: 'Message' }),
)

export type Message = v.InferOutput<typeof MessageSchema>

export const MessageVariationsListSchema = v.pipe(
  v.pipe(v.array(MessageSchema), v.minLength(0), v.maxLength(2)),
  v.metadata({ ref: 'MessageVariationsList' }),
)

export type MessageVariationsList = v.InferOutput<typeof MessageVariationsListSchema>

export const MessageGroupSchema = v.pipe(
  v.pipe(
    v.object({
      message: v.intersect([
        MessageSchema,
        v.pipe(
          v.any(),
          v.description('The primary message that Amazon Lex should send to the user.'),
        ),
      ]),
      variations: v.optional(
        v.intersect([
          MessageVariationsListSchema,
          v.pipe(
            v.any(),
            v.description(
              'Message variations to send to the user. When variations are defined, Amazon Lex chooses the primary message or one of the variations to send to the user.',
            ),
          ),
        ]),
      ),
    }),
    v.description('Provides one or more messages that Amazon Lex should send to the user.'),
  ),
  v.metadata({ ref: 'MessageGroup' }),
)

export type MessageGroup = v.InferOutput<typeof MessageGroupSchema>

export const MessageGroupsListSchema = v.pipe(
  v.pipe(v.array(MessageGroupSchema), v.minLength(1), v.maxLength(5)),
  v.metadata({ ref: 'MessageGroupsList' }),
)

export type MessageGroupsList = v.InferOutput<typeof MessageGroupsListSchema>

export const BoxedBooleanSchema = v.pipe(v.boolean(), v.metadata({ ref: 'BoxedBoolean' }))

export type BoxedBoolean = v.InferOutput<typeof BoxedBooleanSchema>

export const ResponseSpecificationSchema = v.pipe(
  v.pipe(
    v.object({
      messageGroups: v.intersect([
        MessageGroupsListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A collection of responses that Amazon Lex can send to the user. Amazon Lex chooses the actual response to send at runtime.',
          ),
        ),
      ]),
      allowInterrupt: v.optional(
        v.intersect([
          BoxedBooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates whether the user can interrupt a speech response from Amazon Lex.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'Specifies a list of message groups that Amazon Lex uses to respond the user input.',
    ),
  ),
  v.metadata({ ref: 'ResponseSpecification' }),
)

export type ResponseSpecification = v.InferOutput<typeof ResponseSpecificationSchema>

export const DialogActionTypeSchema = v.pipe(
  v.picklist([
    'ElicitIntent',
    'StartIntent',
    'ElicitSlot',
    'EvaluateConditional',
    'InvokeDialogCodeHook',
    'ConfirmIntent',
    'FulfillIntent',
    'CloseIntent',
    'EndConversation',
  ]),
  v.metadata({ ref: 'DialogActionType' }),
)

export type DialogActionType = v.InferOutput<typeof DialogActionTypeSchema>

export const DialogActionSchema = v.pipe(
  v.pipe(
    v.object({
      type: v.intersect([
        DialogActionTypeSchema,
        v.pipe(v.any(), v.description('The action that the bot should execute. ')),
      ]),
      slotToElicit: v.optional(
        v.intersect([
          NameSchema,
          v.pipe(
            v.any(),
            v.description(
              'If the dialog action is <code>ElicitSlot</code>, defines the slot to elicit from the user.',
            ),
          ),
        ]),
      ),
      suppressNextMessage: v.optional(
        v.intersect([
          BoxedBooleanSchema,
          v.pipe(v.any(), v.description('When true the next message for the intent is not used.')),
        ]),
      ),
    }),
    v.description(
      ' Defines the action that the bot executes at runtime when the conversation reaches this step.',
    ),
  ),
  v.metadata({ ref: 'DialogAction' }),
)

export type DialogAction = v.InferOutput<typeof DialogActionSchema>

export const NonEmptyStringSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1)),
  v.metadata({ ref: 'NonEmptyString' }),
)

export type NonEmptyString = v.InferOutput<typeof NonEmptyStringSchema>

export const SlotValueSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        interpretedValue: v.intersect([
          NonEmptyStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The value that Amazon Lex determines for the slot. The actual value depends on the setting of the value selection strategy for the bot. You can choose to use the value entered by the user, or you can have Amazon Lex choose the first value in the <code>resolvedValues</code> list.',
            ),
          ),
        ]),
      }),
    ),
    v.description('The value to set in a slot.'),
  ),
  v.metadata({ ref: 'SlotValue' }),
)

export type SlotValue = v.InferOutput<typeof SlotValueSchema>

type SlotValueOverrideType = {
  value?: (v.InferOutput<typeof SlotValueSchema> & { [key: string]: unknown }) | undefined
  values?: (v.InferOutput<typeof SlotValuesSchema> & { [key: string]: unknown }) | undefined
}

export const SlotValueOverrideSchema: v.GenericSchema<SlotValueOverrideType> = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        value: v.intersect([
          SlotValueSchema,
          v.pipe(v.any(), v.description('The current value of the slot.')),
        ]),
        values: v.intersect([
          v.lazy(() => SlotValuesSchema),
          v.pipe(
            v.any(),
            v.description(
              'A list of one or more values that the user provided for the slot. For example, for a slot that elicits pizza toppings, the values might be "pepperoni" and "pineapple."',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'The slot values that Amazon Lex uses when it sets slot values in a dialog step.',
    ),
  ),
  v.metadata({ ref: 'SlotValueOverride' }),
)

export type SlotValueOverride = v.InferOutput<typeof SlotValueOverrideSchema>

type SlotValuesType = v.InferOutput<typeof SlotValueOverrideSchema>[]

export const SlotValuesSchema: v.GenericSchema<SlotValuesType> = v.pipe(
  v.array(v.lazy(() => SlotValueOverrideSchema)),
  v.metadata({ ref: 'SlotValues' }),
)

export type SlotValues = v.InferOutput<typeof SlotValuesSchema>

export const SlotValueOverrideMapSchema = v.pipe(
  v.record(v.string(), SlotValueOverrideSchema),
  v.metadata({ ref: 'SlotValueOverrideMap' }),
)

export type SlotValueOverrideMap = v.InferOutput<typeof SlotValueOverrideMapSchema>

export const IntentOverrideSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.intersect([
          NameSchema,
          v.pipe(
            v.any(),
            v.description("The name of the intent. Only required when you're switching intents."),
          ),
        ]),
        slots: v.intersect([
          SlotValueOverrideMapSchema,
          v.pipe(
            v.any(),
            v.description(
              "A map of all of the slot value overrides for the intent. The name of the slot maps to the value of the slot. Slots that are not included in the map aren't overridden.,",
            ),
          ),
        ]),
      }),
    ),
    v.description('Override settings to configure the intent state.'),
  ),
  v.metadata({ ref: 'IntentOverride' }),
)

export type IntentOverride = v.InferOutput<typeof IntentOverrideSchema>

export const StringSchema = v.pipe(v.string(), v.metadata({ ref: 'String' }))

export type String = v.InferOutput<typeof StringSchema>

export const StringMapSchema = v.pipe(
  v.record(v.string(), StringSchema),
  v.metadata({ ref: 'StringMap' }),
)

export type StringMap = v.InferOutput<typeof StringMapSchema>

export const DialogStateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dialogAction: DialogActionSchema,
        intent: IntentOverrideSchema,
        sessionAttributes: v.intersect([
          StringMapSchema,
          v.pipe(
            v.any(),
            v.description(
              'Map of key/value pairs representing session-specific context information. It contains application information passed between Amazon Lex and a client application.',
            ),
          ),
        ]),
      }),
    ),
    v.description('The current state of the conversation with the user.'),
  ),
  v.metadata({ ref: 'DialogState' }),
)

export type DialogState = v.InferOutput<typeof DialogStateSchema>

export const ConditionExpressionSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
  v.metadata({ ref: 'ConditionExpression' }),
)

export type ConditionExpression = v.InferOutput<typeof ConditionExpressionSchema>

export const ConditionSchema = v.pipe(
  v.pipe(
    v.object({
      expressionString: v.intersect([
        ConditionExpressionSchema,
        v.pipe(v.any(), v.description('The expression string that is evaluated. ')),
      ]),
    }),
    v.description('Provides an expression that evaluates to true or false. '),
  ),
  v.metadata({ ref: 'Condition' }),
)

export type Condition = v.InferOutput<typeof ConditionSchema>

export const ConditionalBranchSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.intersect([NameSchema, v.pipe(v.any(), v.description('The name of the branch. '))]),
      condition: v.intersect([
        ConditionSchema,
        v.pipe(
          v.any(),
          v.description(
            "Contains the expression to evaluate. If the condition is true, the branch's actions are taken.",
          ),
        ),
      ]),
      nextStep: v.intersect([
        DialogStateSchema,
        v.pipe(v.any(), v.description('The next step in the conversation.')),
      ]),
      response: v.optional(ResponseSpecificationSchema),
    }),
    v.description('A set of actions that Amazon Lex should run if the condition is matched.'),
  ),
  v.metadata({ ref: 'ConditionalBranch' }),
)

export type ConditionalBranch = v.InferOutput<typeof ConditionalBranchSchema>

export const ConditionalBranchesSchema = v.pipe(
  v.pipe(v.array(ConditionalBranchSchema), v.minLength(1), v.maxLength(4)),
  v.metadata({ ref: 'ConditionalBranches' }),
)

export type ConditionalBranches = v.InferOutput<typeof ConditionalBranchesSchema>

export const DefaultConditionalBranchSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        nextStep: v.intersect([
          DialogStateSchema,
          v.pipe(v.any(), v.description('The next step in the conversation.')),
        ]),
        response: ResponseSpecificationSchema,
      }),
    ),
    v.description(
      'A set of actions that Amazon Lex should run if none of the other conditions are met.',
    ),
  ),
  v.metadata({ ref: 'DefaultConditionalBranch' }),
)

export type DefaultConditionalBranch = v.InferOutput<typeof DefaultConditionalBranchSchema>

export const ConditionalSpecificationSchema = v.pipe(
  v.pipe(
    v.object({
      active: v.intersect([
        BoxedBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Determines whether a conditional branch is active. When <code>active</code> is false, the conditions are not evaluated.',
          ),
        ),
      ]),
      conditionalBranches: v.intersect([
        ConditionalBranchesSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of conditional branches. A conditional branch is made up of a condition, a response and a next step. The response and next step are executed when the condition is true.',
          ),
        ),
      ]),
      defaultBranch: v.intersect([
        DefaultConditionalBranchSchema,
        v.pipe(
          v.any(),
          v.description(
            'The conditional branch that should be followed when the conditions for other branches are not satisfied. A conditional branch is made up of a condition, a response and a next step.',
          ),
        ),
      ]),
    }),
    v.description(
      'Provides a list of conditional branches. Branches are evaluated in the order that they are entered in the list. The first branch with a condition that evaluates to true is executed. The last branch in the list is the default branch. The default branch should not have any condition expression. The default branch is executed if no other branch has a matching condition.',
    ),
  ),
  v.metadata({ ref: 'ConditionalSpecification' }),
)

export type ConditionalSpecification = v.InferOutput<typeof ConditionalSpecificationSchema>

export const PostFulfillmentStatusSpecificationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        successResponse: ResponseSpecificationSchema,
        failureResponse: ResponseSpecificationSchema,
        timeoutResponse: ResponseSpecificationSchema,
        successNextStep: v.intersect([
          DialogStateSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies the next step in the conversation that Amazon Lex invokes when the fulfillment code hook completes successfully.',
            ),
          ),
        ]),
        successConditional: v.intersect([
          ConditionalSpecificationSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of conditional branches to evaluate after the fulfillment code hook finishes successfully.',
            ),
          ),
        ]),
        failureNextStep: v.intersect([
          DialogStateSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies the next step the bot runs after the fulfillment code hook throws an exception or returns with the <code>State</code> field of the <code>Intent</code> object set to <code>Failed</code>.',
            ),
          ),
        ]),
        failureConditional: v.intersect([
          ConditionalSpecificationSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of conditional branches to evaluate after the fulfillment code hook throws an exception or returns with the <code>State</code> field of the <code>Intent</code> object set to <code>Failed</code>.',
            ),
          ),
        ]),
        timeoutNextStep: v.intersect([
          DialogStateSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies the next step that the bot runs when the fulfillment code hook times out.',
            ),
          ),
        ]),
        timeoutConditional: v.intersect([
          ConditionalSpecificationSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of conditional branches to evaluate if the fulfillment code hook times out.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Provides a setting that determines whether the post-fulfillment response is sent to the user. For more information, see <a href="https://docs.aws.amazon.com/lexv2/latest/dg/streaming-progress.html#progress-complete">https://docs.aws.amazon.com/lexv2/latest/dg/streaming-progress.html#progress-complete</a> ',
    ),
  ),
  v.metadata({ ref: 'PostFulfillmentStatusSpecification' }),
)

export type PostFulfillmentStatusSpecification = v.InferOutput<
  typeof PostFulfillmentStatusSpecificationSchema
>

export const FulfillmentStartResponseDelaySchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(900)),
  v.metadata({ ref: 'FulfillmentStartResponseDelay' }),
)

export type FulfillmentStartResponseDelay = v.InferOutput<
  typeof FulfillmentStartResponseDelaySchema
>

export const FulfillmentStartResponseSpecificationSchema = v.pipe(
  v.pipe(
    v.object({
      delayInSeconds: v.intersect([
        FulfillmentStartResponseDelaySchema,
        v.pipe(
          v.any(),
          v.description(
            "The delay between when the Lambda fulfillment function starts running and the start message is played. If the Lambda function returns before the delay is over, the start message isn't played.",
          ),
        ),
      ]),
      messageGroups: v.intersect([
        MessageGroupsListSchema,
        v.pipe(
          v.any(),
          v.description(
            'One to 5 message groups that contain start messages. Amazon Lex chooses one of the messages to play to the user.',
          ),
        ),
      ]),
      allowInterrupt: v.optional(
        v.intersect([
          BoxedBooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'Determines whether the user can interrupt the start message while it is playing.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'Provides settings for a message that is sent to the user when a fulfillment Lambda function starts running.',
    ),
  ),
  v.metadata({ ref: 'FulfillmentStartResponseSpecification' }),
)

export type FulfillmentStartResponseSpecification = v.InferOutput<
  typeof FulfillmentStartResponseSpecificationSchema
>

export const FulfillmentUpdateResponseFrequencySchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(900)),
  v.metadata({ ref: 'FulfillmentUpdateResponseFrequency' }),
)

export type FulfillmentUpdateResponseFrequency = v.InferOutput<
  typeof FulfillmentUpdateResponseFrequencySchema
>

export const FulfillmentUpdateResponseSpecificationSchema = v.pipe(
  v.pipe(
    v.object({
      frequencyInSeconds: v.intersect([
        FulfillmentUpdateResponseFrequencySchema,
        v.pipe(
          v.any(),
          v.description(
            'The frequency that a message is sent to the user. When the period ends, Amazon Lex chooses a message from the message groups and plays it to the user. If the fulfillment Lambda returns before the first period ends, an update message is not played to the user.',
          ),
        ),
      ]),
      messageGroups: v.intersect([
        MessageGroupsListSchema,
        v.pipe(
          v.any(),
          v.description(
            'One to 5 message groups that contain update messages. Amazon Lex chooses one of the messages to play to the user.',
          ),
        ),
      ]),
      allowInterrupt: v.optional(
        v.intersect([
          BoxedBooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'Determines whether the user can interrupt an update message while it is playing.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'Provides settings for a message that is sent periodically to the user while a fulfillment Lambda function is running.',
    ),
  ),
  v.metadata({ ref: 'FulfillmentUpdateResponseSpecification' }),
)

export type FulfillmentUpdateResponseSpecification = v.InferOutput<
  typeof FulfillmentUpdateResponseSpecificationSchema
>

export const FulfillmentTimeoutSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(900)),
  v.metadata({ ref: 'FulfillmentTimeout' }),
)

export type FulfillmentTimeout = v.InferOutput<typeof FulfillmentTimeoutSchema>

export const FulfillmentUpdatesSpecificationSchema = v.pipe(
  v.pipe(
    v.object({
      active: v.intersect([
        BoxedBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Determines whether fulfillment updates are sent to the user. When this field is true, updates are sent.</p> <p>If the <code>active</code> field is set to true, the <code>startResponse</code>, <code>updateResponse</code>, and <code>timeoutInSeconds</code> fields are required.</p>',
          ),
        ),
      ]),
      startResponse: v.optional(
        v.intersect([
          FulfillmentStartResponseSpecificationSchema,
          v.pipe(
            v.any(),
            v.description(
              'Provides configuration information for the message sent to users when the fulfillment Lambda functions starts running.',
            ),
          ),
        ]),
      ),
      updateResponse: v.optional(
        v.intersect([
          FulfillmentUpdateResponseSpecificationSchema,
          v.pipe(
            v.any(),
            v.description(
              'Provides configuration information for messages sent periodically to the user while the fulfillment Lambda function is running.',
            ),
          ),
        ]),
      ),
      timeoutInSeconds: v.optional(
        v.intersect([
          FulfillmentTimeoutSchema,
          v.pipe(
            v.any(),
            v.description(
              'The length of time that the fulfillment Lambda function should run before it times out.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'Provides information for updating the user on the progress of fulfilling an intent.',
    ),
  ),
  v.metadata({ ref: 'FulfillmentUpdatesSpecification' }),
)

export type FulfillmentUpdatesSpecification = v.InferOutput<
  typeof FulfillmentUpdatesSpecificationSchema
>

export const FulfillmentCodeHookSettingsSchema = v.pipe(
  v.pipe(
    v.object({
      enabled: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether a Lambda function should be invoked to fulfill a specific intent.',
          ),
        ),
      ]),
      postFulfillmentStatusSpecification: v.optional(
        v.intersect([
          PostFulfillmentStatusSpecificationSchema,
          v.pipe(
            v.any(),
            v.description(
              'Provides settings for messages sent to the user for after the Lambda fulfillment function completes. Post-fulfillment messages can be sent for both streaming and non-streaming conversations.',
            ),
          ),
        ]),
      ),
      fulfillmentUpdatesSpecification: v.optional(
        v.intersect([
          FulfillmentUpdatesSpecificationSchema,
          v.pipe(
            v.any(),
            v.description(
              'Provides settings for update messages sent to the user for long-running Lambda fulfillment functions. Fulfillment updates can be used only with streaming conversations.',
            ),
          ),
        ]),
      ),
      active: v.optional(
        v.intersect([
          BoxedBooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              "Determines whether the fulfillment code hook is used. When <code>active</code> is false, the code hook doesn't run.",
            ),
          ),
        ]),
      ),
    }),
    v.description('Determines if a Lambda function should be invoked for a specific intent.'),
  ),
  v.metadata({ ref: 'FulfillmentCodeHookSettings' }),
)

export type FulfillmentCodeHookSettings = v.InferOutput<typeof FulfillmentCodeHookSettingsSchema>

export const PromptMaxRetriesSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(5)),
  v.metadata({ ref: 'PromptMaxRetries' }),
)

export type PromptMaxRetries = v.InferOutput<typeof PromptMaxRetriesSchema>

export const MessageSelectionStrategySchema = v.pipe(
  v.picklist(['Random', 'Ordered']),
  v.metadata({ ref: 'MessageSelectionStrategy' }),
)

export type MessageSelectionStrategy = v.InferOutput<typeof MessageSelectionStrategySchema>

export const AllowedInputTypesSchema = v.pipe(
  v.pipe(
    v.object({
      allowAudioInput: v.intersect([
        BoxedBooleanSchema,
        v.pipe(v.any(), v.description('Indicates whether audio input is allowed.')),
      ]),
      allowDTMFInput: v.intersect([
        BoxedBooleanSchema,
        v.pipe(v.any(), v.description('Indicates whether DTMF input is allowed.')),
      ]),
    }),
    v.description('Specifies the allowed input types.'),
  ),
  v.metadata({ ref: 'AllowedInputTypes' }),
)

export type AllowedInputTypes = v.InferOutput<typeof AllowedInputTypesSchema>

export const TimeInMilliSecondsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1)),
  v.metadata({ ref: 'TimeInMilliSeconds' }),
)

export type TimeInMilliSeconds = v.InferOutput<typeof TimeInMilliSecondsSchema>

export const AudioSpecificationSchema = v.pipe(
  v.pipe(
    v.object({
      maxLengthMs: v.intersect([
        TimeInMilliSecondsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Time for how long Amazon Lex waits before speech input is truncated and the speech is returned to application.',
          ),
        ),
      ]),
      endTimeoutMs: v.intersect([
        TimeInMilliSecondsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Time for which a bot waits after the customer stops speaking to assume the utterance is finished.',
          ),
        ),
      ]),
    }),
    v.description('Specifies the audio input specifications.'),
  ),
  v.metadata({ ref: 'AudioSpecification' }),
)

export type AudioSpecification = v.InferOutput<typeof AudioSpecificationSchema>

export const MaxUtteranceDigitsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1024)),
  v.metadata({ ref: 'MaxUtteranceDigits' }),
)

export type MaxUtteranceDigits = v.InferOutput<typeof MaxUtteranceDigitsSchema>

export const DTMFCharacterSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[A-D0-9#*]{1}$/)),
  v.metadata({ ref: 'DTMFCharacter' }),
)

export type DTMFCharacter = v.InferOutput<typeof DTMFCharacterSchema>

export const DTMFSpecificationSchema = v.pipe(
  v.pipe(
    v.object({
      maxLength: v.intersect([
        MaxUtteranceDigitsSchema,
        v.pipe(
          v.any(),
          v.description('The maximum number of DTMF digits allowed in an utterance.'),
        ),
      ]),
      endTimeoutMs: v.intersect([
        TimeInMilliSecondsSchema,
        v.pipe(
          v.any(),
          v.description(
            'How long the bot should wait after the last DTMF character input before assuming that the input has concluded.',
          ),
        ),
      ]),
      deletionCharacter: v.intersect([
        DTMFCharacterSchema,
        v.pipe(
          v.any(),
          v.description(
            'The DTMF character that clears the accumulated DTMF digits and immediately ends the input.',
          ),
        ),
      ]),
      endCharacter: v.intersect([
        DTMFCharacterSchema,
        v.pipe(
          v.any(),
          v.description(
            'The DTMF character that immediately ends input. If the user does not press this character, the input ends after the end timeout.',
          ),
        ),
      ]),
    }),
    v.description('Specifies the DTMF input specifications.'),
  ),
  v.metadata({ ref: 'DTMFSpecification' }),
)

export type DTMFSpecification = v.InferOutput<typeof DTMFSpecificationSchema>

export const AudioAndDTMFInputSpecificationSchema = v.pipe(
  v.pipe(
    v.object({
      startTimeoutMs: v.intersect([
        TimeInMilliSecondsSchema,
        v.pipe(
          v.any(),
          v.description(
            "Time for which a bot waits before assuming that the customer isn't going to speak or press a key. This timeout is shared between Audio and DTMF inputs.",
          ),
        ),
      ]),
      audioSpecification: v.optional(
        v.intersect([
          AudioSpecificationSchema,
          v.pipe(v.any(), v.description('Specifies the settings on audio input.')),
        ]),
      ),
      dtmfSpecification: v.optional(
        v.intersect([
          DTMFSpecificationSchema,
          v.pipe(v.any(), v.description('Specifies the settings on DTMF input.')),
        ]),
      ),
    }),
    v.description('Specifies the audio and DTMF input specification.'),
  ),
  v.metadata({ ref: 'AudioAndDTMFInputSpecification' }),
)

export type AudioAndDTMFInputSpecification = v.InferOutput<
  typeof AudioAndDTMFInputSpecificationSchema
>

export const TextInputSpecificationSchema = v.pipe(
  v.pipe(
    v.object({
      startTimeoutMs: v.intersect([
        TimeInMilliSecondsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Time for which a bot waits before re-prompting a customer for text input.',
          ),
        ),
      ]),
    }),
    v.description('Specifies the text input specifications.'),
  ),
  v.metadata({ ref: 'TextInputSpecification' }),
)

export type TextInputSpecification = v.InferOutput<typeof TextInputSpecificationSchema>

export const PromptAttemptSpecificationSchema = v.pipe(
  v.pipe(
    v.object({
      allowInterrupt: v.optional(
        v.intersect([
          BoxedBooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates whether the user can interrupt a speech prompt attempt from the bot.',
            ),
          ),
        ]),
      ),
      allowedInputTypes: v.intersect([
        AllowedInputTypesSchema,
        v.pipe(v.any(), v.description('Indicates the allowed input types of the prompt attempt.')),
      ]),
      audioAndDTMFInputSpecification: v.optional(
        v.intersect([
          AudioAndDTMFInputSpecificationSchema,
          v.pipe(v.any(), v.description('Specifies the settings on audio and DTMF input.')),
        ]),
      ),
      textInputSpecification: v.optional(
        v.intersect([
          TextInputSpecificationSchema,
          v.pipe(v.any(), v.description('Specifies the settings on text input.')),
        ]),
      ),
    }),
    v.description('Specifies the settings on a prompt attempt.'),
  ),
  v.metadata({ ref: 'PromptAttemptSpecification' }),
)

export type PromptAttemptSpecification = v.InferOutput<typeof PromptAttemptSpecificationSchema>

export const PromptAttemptsSpecificationMapSchema = v.pipe(
  v.record(v.string(), PromptAttemptSpecificationSchema),
  v.metadata({ ref: 'PromptAttemptsSpecificationMap' }),
)

export type PromptAttemptsSpecificationMap = v.InferOutput<
  typeof PromptAttemptsSpecificationMapSchema
>

export const PromptSpecificationSchema = v.pipe(
  v.pipe(
    v.object({
      messageGroups: v.intersect([
        MessageGroupsListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A collection of messages that Amazon Lex can send to the user. Amazon Lex chooses the actual message to send at runtime.',
          ),
        ),
      ]),
      maxRetries: v.intersect([
        PromptMaxRetriesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of times the bot tries to elicit a response from the user using this prompt.',
          ),
        ),
      ]),
      allowInterrupt: v.optional(
        v.intersect([
          BoxedBooleanSchema,
          v.pipe(
            v.any(),
            v.description('Indicates whether the user can interrupt a speech prompt from the bot.'),
          ),
        ]),
      ),
      messageSelectionStrategy: v.optional(
        v.intersect([
          MessageSelectionStrategySchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates how a message is selected from a message group among retries.',
            ),
          ),
        ]),
      ),
      promptAttemptsSpecification: v.optional(
        v.intersect([
          PromptAttemptsSpecificationMapSchema,
          v.pipe(
            v.any(),
            v.description('Specifies the advanced settings on each attempt of the prompt.'),
          ),
        ]),
      ),
    }),
    v.description(
      'Specifies a list of message groups that Amazon Lex sends to a user to elicit a response.',
    ),
  ),
  v.metadata({ ref: 'PromptSpecification' }),
)

export type PromptSpecification = v.InferOutput<typeof PromptSpecificationSchema>

export const PostDialogCodeHookInvocationSpecificationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        successResponse: ResponseSpecificationSchema,
        successNextStep: v.intersect([
          DialogStateSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifics the next step the bot runs after the dialog code hook finishes successfully. ',
            ),
          ),
        ]),
        successConditional: v.intersect([
          ConditionalSpecificationSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of conditional branches to evaluate after the dialog code hook finishes successfully.',
            ),
          ),
        ]),
        failureResponse: ResponseSpecificationSchema,
        failureNextStep: v.intersect([
          DialogStateSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies the next step the bot runs after the dialog code hook throws an exception or returns with the <code>State</code> field of the <code>Intent</code> object set to <code>Failed</code>.',
            ),
          ),
        ]),
        failureConditional: v.intersect([
          ConditionalSpecificationSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of conditional branches to evaluate after the dialog code hook throws an exception or returns with the <code>State</code> field of the <code>Intent</code> object set to <code>Failed</code>.',
            ),
          ),
        ]),
        timeoutResponse: ResponseSpecificationSchema,
        timeoutNextStep: v.intersect([
          DialogStateSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies the next step that the bot runs when the code hook times out.',
            ),
          ),
        ]),
        timeoutConditional: v.intersect([
          ConditionalSpecificationSchema,
          v.pipe(
            v.any(),
            v.description('A list of conditional branches to evaluate if the code hook times out.'),
          ),
        ]),
      }),
    ),
    v.description('Specifies next steps to run after the dialog code hook finishes.'),
  ),
  v.metadata({ ref: 'PostDialogCodeHookInvocationSpecification' }),
)

export type PostDialogCodeHookInvocationSpecification = v.InferOutput<
  typeof PostDialogCodeHookInvocationSpecificationSchema
>

export const DialogCodeHookInvocationSettingSchema = v.pipe(
  v.pipe(
    v.object({
      enableCodeHookInvocation: v.intersect([
        BoxedBooleanSchema,
        v.pipe(
          v.any(),
          v.description('Indicates whether a Lambda function should be invoked for the dialog.'),
        ),
      ]),
      active: v.intersect([
        BoxedBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Determines whether a dialog code hook is used when the intent is activated.',
          ),
        ),
      ]),
      invocationLabel: v.optional(
        v.intersect([
          NameSchema,
          v.pipe(
            v.any(),
            v.description(
              'A label that indicates the dialog step from which the dialog code hook is happening.',
            ),
          ),
        ]),
      ),
      postCodeHookSpecification: v.intersect([
        PostDialogCodeHookInvocationSpecificationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains the responses and actions that Amazon Lex takes after the Lambda function is complete.',
          ),
        ),
      ]),
    }),
    v.description(
      ' Settings that specify the dialog code hook that is called by Amazon Lex at a step of the conversation. ',
    ),
  ),
  v.metadata({ ref: 'DialogCodeHookInvocationSetting' }),
)

export type DialogCodeHookInvocationSetting = v.InferOutput<
  typeof DialogCodeHookInvocationSettingSchema
>

export const ElicitationCodeHookInvocationSettingSchema = v.pipe(
  v.pipe(
    v.object({
      enableCodeHookInvocation: v.intersect([
        BoxedBooleanSchema,
        v.pipe(
          v.any(),
          v.description('Indicates whether a Lambda function should be invoked for the dialog.'),
        ),
      ]),
      invocationLabel: v.optional(
        v.intersect([
          NameSchema,
          v.pipe(
            v.any(),
            v.description(
              'A label that indicates the dialog step from which the dialog code hook is happening.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'Settings that specify the dialog code hook that is called by Amazon Lex between eliciting slot values.',
    ),
  ),
  v.metadata({ ref: 'ElicitationCodeHookInvocationSetting' }),
)

export type ElicitationCodeHookInvocationSetting = v.InferOutput<
  typeof ElicitationCodeHookInvocationSettingSchema
>

export const IntentConfirmationSettingSchema = v.pipe(
  v.pipe(
    v.object({
      promptSpecification: v.intersect([
        PromptSpecificationSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Prompts the user to confirm the intent. This question should have a yes or no answer.</p> <p>Amazon Lex uses this prompt to ensure that the user acknowledges that the intent is ready for fulfillment. For example, with the <code>OrderPizza</code> intent, you might want to confirm that the order is correct before placing it. For other intents, such as intents that simply respond to user questions, you might not need to ask the user for confirmation before providing the information. </p>',
          ),
        ),
      ]),
      declinationResponse: v.optional(
        v.intersect([
          ResponseSpecificationSchema,
          v.pipe(
            v.any(),
            v.description(
              'When the user answers "no" to the question defined in <code>promptSpecification</code>, Amazon Lex responds with this response to acknowledge that the intent was canceled. ',
            ),
          ),
        ]),
      ),
      active: v.optional(
        v.intersect([
          BoxedBooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              "Specifies whether the intent's confirmation is sent to the user. When this field is false, confirmation and declination responses aren't sent. If the <code>active</code> field isn't specified, the default is true.",
            ),
          ),
        ]),
      ),
      confirmationResponse: v.optional(ResponseSpecificationSchema),
      confirmationNextStep: v.optional(
        v.intersect([
          DialogStateSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies the next step that the bot executes when the customer confirms the intent.',
            ),
          ),
        ]),
      ),
      confirmationConditional: v.optional(
        v.intersect([
          ConditionalSpecificationSchema,
          v.pipe(
            v.any(),
            v.description('A list of conditional branches to evaluate after the intent is closed.'),
          ),
        ]),
      ),
      declinationNextStep: v.optional(
        v.intersect([
          DialogStateSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies the next step that the bot executes when the customer declines the intent.',
            ),
          ),
        ]),
      ),
      declinationConditional: v.optional(
        v.intersect([
          ConditionalSpecificationSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of conditional branches to evaluate after the intent is declined.',
            ),
          ),
        ]),
      ),
      failureResponse: v.optional(ResponseSpecificationSchema),
      failureNextStep: v.optional(
        v.intersect([
          DialogStateSchema,
          v.pipe(
            v.any(),
            v.description(
              'The next step to take in the conversation if the confirmation step fails.',
            ),
          ),
        ]),
      ),
      failureConditional: v.optional(ConditionalSpecificationSchema),
      codeHook: v.optional(
        v.intersect([
          DialogCodeHookInvocationSettingSchema,
          v.pipe(
            v.any(),
            v.description(
              "The <code>DialogCodeHookInvocationSetting</code> object associated with intent's confirmation step. The dialog code hook is triggered based on these invocation settings when the confirmation next step or declination next step or failure next step is <code>InvokeDialogCodeHook</code>. ",
            ),
          ),
        ]),
      ),
      elicitationCodeHook: v.optional(
        v.intersect([
          ElicitationCodeHookInvocationSettingSchema,
          v.pipe(
            v.any(),
            v.description(
              'The <code>DialogCodeHookInvocationSetting</code> used when the code hook is invoked during confirmation prompt retries.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'Provides a prompt for making sure that the user is ready for the intent to be fulfilled.',
    ),
  ),
  v.metadata({ ref: 'IntentConfirmationSetting' }),
)

export type IntentConfirmationSetting = v.InferOutput<typeof IntentConfirmationSettingSchema>

export const IntentClosingSettingSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        closingResponse: v.intersect([
          ResponseSpecificationSchema,
          v.pipe(
            v.any(),
            v.description(
              'The response that Amazon Lex sends to the user when the intent is complete.',
            ),
          ),
        ]),
        active: v.intersect([
          BoxedBooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              "Specifies whether an intent's closing response is used. When this field is false, the closing response isn't sent to the user. If the <code>active</code> field isn't specified, the default is true.",
            ),
          ),
        ]),
        nextStep: v.intersect([
          DialogStateSchema,
          v.pipe(
            v.any(),
            v.description(
              "Specifies the next step that the bot executes after playing the intent's closing response.",
            ),
          ),
        ]),
        conditional: v.intersect([
          ConditionalSpecificationSchema,
          v.pipe(
            v.any(),
            v.description(
              "A list of conditional branches associated with the intent's closing response. These branches are executed when the <code>nextStep</code> attribute is set to <code>EvalutateConditional</code>.",
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Provides a statement the Amazon Lex conveys to the user when the intent is successfully fulfilled.',
    ),
  ),
  v.metadata({ ref: 'IntentClosingSetting' }),
)

export type IntentClosingSetting = v.InferOutput<typeof IntentClosingSettingSchema>

export const InputContextSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.intersect([NameSchema, v.pipe(v.any(), v.description('The name of the context.'))]),
    }),
    v.description(
      'The name of a context that must be active for an intent to be selected by Amazon Lex.',
    ),
  ),
  v.metadata({ ref: 'InputContext' }),
)

export type InputContext = v.InferOutput<typeof InputContextSchema>

export const InputContextsListSchema = v.pipe(
  v.pipe(v.array(InputContextSchema), v.minLength(0), v.maxLength(5)),
  v.metadata({ ref: 'InputContextsList' }),
)

export type InputContextsList = v.InferOutput<typeof InputContextsListSchema>

export const ContextTimeToLiveInSecondsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(5), v.maxValue(86400)),
  v.metadata({ ref: 'ContextTimeToLiveInSeconds' }),
)

export type ContextTimeToLiveInSeconds = v.InferOutput<typeof ContextTimeToLiveInSecondsSchema>

export const ContextTurnsToLiveSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(20)),
  v.metadata({ ref: 'ContextTurnsToLive' }),
)

export type ContextTurnsToLive = v.InferOutput<typeof ContextTurnsToLiveSchema>

export const OutputContextSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.intersect([
        NameSchema,
        v.pipe(v.any(), v.description('The name of the output context.')),
      ]),
      timeToLiveInSeconds: v.intersect([
        ContextTimeToLiveInSecondsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The amount of time, in seconds, that the output context should remain active. The time is figured from the first time the context is sent to the user.',
          ),
        ),
      ]),
      turnsToLive: v.intersect([
        ContextTurnsToLiveSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of conversation turns that the output context should remain active. The number of turns is counted from the first time that the context is sent to the user.',
          ),
        ),
      ]),
    }),
    v.description('Describes a session context that is activated when an intent is fulfilled.'),
  ),
  v.metadata({ ref: 'OutputContext' }),
)

export type OutputContext = v.InferOutput<typeof OutputContextSchema>

export const OutputContextsListSchema = v.pipe(
  v.pipe(v.array(OutputContextSchema), v.minLength(0), v.maxLength(10)),
  v.metadata({ ref: 'OutputContextsList' }),
)

export type OutputContextsList = v.InferOutput<typeof OutputContextsListSchema>

export const KendraIndexArnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^arn:aws:kendra:[a-z]+-[a-z]+-[0-9]:[0-9]{12}:index\/[a-zA-Z0-9][a-zA-Z0-9_-]*$/),
    v.minCodePoints(32),
    v.maxCodePoints(2048),
  ),
  v.metadata({ ref: 'KendraIndexArn' }),
)

export type KendraIndexArn = v.InferOutput<typeof KendraIndexArnSchema>

export const QueryFilterStringSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(5000)),
  v.metadata({ ref: 'QueryFilterString' }),
)

export type QueryFilterString = v.InferOutput<typeof QueryFilterStringSchema>

export const KendraConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      kendraIndex: v.intersect([
        KendraIndexArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the Amazon Kendra index that you want the AMAZON.KendraSearchIntent intent to search. The index must be in the same account and Region as the Amazon Lex bot.',
          ),
        ),
      ]),
      queryFilterStringEnabled: v.optional(
        v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'Determines whether the AMAZON.KendraSearchIntent intent uses a custom query string to query the Amazon Kendra index.',
            ),
          ),
        ]),
      ),
      queryFilterString: v.optional(
        v.intersect([
          QueryFilterStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'A query filter that Amazon Lex sends to Amazon Kendra to filter the response from a query. The filter is in the format defined by Amazon Kendra. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/filtering.html">Filtering queries</a>.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      "Provides configuration information for the AMAZON.KendraSearchIntent intent. When you use this intent, Amazon Lex searches the specified Amazon Kendra index and returns documents from the index that match the user's utterance.",
    ),
  ),
  v.metadata({ ref: 'KendraConfiguration' }),
)

export type KendraConfiguration = v.InferOutput<typeof KendraConfigurationSchema>

export const InitialResponseSettingSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        initialResponse: ResponseSpecificationSchema,
        nextStep: v.intersect([
          DialogStateSchema,
          v.pipe(v.any(), v.description('The next step in the conversation.')),
        ]),
        conditional: ConditionalSpecificationSchema,
        codeHook: DialogCodeHookInvocationSettingSchema,
      }),
    ),
    v.description(
      'Configuration setting for a response sent to the user before Amazon Lex starts eliciting slots.',
    ),
  ),
  v.metadata({ ref: 'InitialResponseSetting' }),
)

export type InitialResponseSetting = v.InferOutput<typeof InitialResponseSettingSchema>

export const CreateIntentResponseSchema = v.pipe(
  v.partial(
    v.object({
      intentId: v.intersect([
        IdSchema,
        v.pipe(v.any(), v.description('A unique identifier for the intent.')),
      ]),
      intentName: v.intersect([
        NameSchema,
        v.pipe(v.any(), v.description('The name specified for the intent.')),
      ]),
      description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('The description specified for the intent.')),
      ]),
      parentIntentSignature: v.intersect([
        IntentSignatureSchema,
        v.pipe(
          v.any(),
          v.description('The signature of the parent intent specified for the intent.'),
        ),
      ]),
      sampleUtterances: v.intersect([
        SampleUtterancesListSchema,
        v.pipe(v.any(), v.description('The sample utterances specified for the intent.')),
      ]),
      dialogCodeHook: v.intersect([
        DialogCodeHookSettingsSchema,
        v.pipe(v.any(), v.description('The dialog Lambda function specified for the intent.')),
      ]),
      fulfillmentCodeHook: v.intersect([
        FulfillmentCodeHookSettingsSchema,
        v.pipe(v.any(), v.description('The fulfillment Lambda function specified for the intent.')),
      ]),
      intentConfirmationSetting: v.intersect([
        IntentConfirmationSettingSchema,
        v.pipe(v.any(), v.description('The confirmation setting specified for the intent.')),
      ]),
      intentClosingSetting: v.intersect([
        IntentClosingSettingSchema,
        v.pipe(v.any(), v.description('The closing setting specified for the intent.')),
      ]),
      inputContexts: v.intersect([
        InputContextsListSchema,
        v.pipe(v.any(), v.description('The list of input contexts specified for the intent.')),
      ]),
      outputContexts: v.intersect([
        OutputContextsListSchema,
        v.pipe(v.any(), v.description('The list of output contexts specified for the intent.')),
      ]),
      kendraConfiguration: v.intersect([
        KendraConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Configuration for searching a Amazon Kendra index specified for the intent.',
          ),
        ),
      ]),
      botId: v.intersect([
        IdSchema,
        v.pipe(v.any(), v.description('The identifier of the bot associated with the intent.')),
      ]),
      botVersion: v.intersect([
        DraftBotVersionSchema,
        v.pipe(
          v.any(),
          v.description('The identifier of the version of the bot associated with the intent.'),
        ),
      ]),
      localeId: v.intersect([
        LocaleIdSchema,
        v.pipe(v.any(), v.description('The locale that the intent is specified to use.')),
      ]),
      creationDateTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('A timestamp of the date and time that the intent was created.'),
        ),
      ]),
      initialResponseSetting: v.intersect([
        InitialResponseSettingSchema,
        v.pipe(
          v.any(),
          v.description(
            'Configuration settings for the response that is sent to the user at the beginning of a conversation, before eliciting slot values.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateIntentResponse' }),
)

export type CreateIntentResponse = v.InferOutput<typeof CreateIntentResponseSchema>

export const AmazonResourceNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1011)),
  v.metadata({ ref: 'AmazonResourceName' }),
)

export type AmazonResourceName = v.InferOutput<typeof AmazonResourceNameSchema>

export const RevisionIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[0-9]+$/), v.minCodePoints(1), v.maxCodePoints(5)),
  v.metadata({ ref: 'RevisionId' }),
)

export type RevisionId = v.InferOutput<typeof RevisionIdSchema>

export const CreateResourcePolicyResponseSchema = v.pipe(
  v.partial(
    v.object({
      resourceArn: v.intersect([
        AmazonResourceNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the bot or bot alias that the resource policy was attached to.',
          ),
        ),
      ]),
      revisionId: v.intersect([
        RevisionIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The current revision of the resource policy. Use the revision ID to make sure that you are updating the most current version of a resource policy when you add a policy statement to a resource, delete a resource, or update a resource.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateResourcePolicyResponse' }),
)

export type CreateResourcePolicyResponse = v.InferOutput<typeof CreateResourcePolicyResponseSchema>

export const CreateResourcePolicyStatementResponseSchema = v.pipe(
  v.partial(
    v.object({
      resourceArn: v.intersect([
        AmazonResourceNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the bot or bot alias that the resource policy is attached to.',
          ),
        ),
      ]),
      revisionId: v.intersect([
        RevisionIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The current revision of the resource policy. Use the revision ID to make sure that you are updating the most current version of a resource policy when you add a policy statement to a resource, delete a resource, or update a resource.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateResourcePolicyStatementResponse' }),
)

export type CreateResourcePolicyStatementResponse = v.InferOutput<
  typeof CreateResourcePolicyStatementResponseSchema
>

export const ServicePrincipalSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[0-9a-zA-Z_.]+$/), v.minCodePoints(15), v.maxCodePoints(1024)),
  v.metadata({ ref: 'ServicePrincipal' }),
)

export type ServicePrincipal = v.InferOutput<typeof ServicePrincipalSchema>

export const PrincipalArnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^arn:aws:iam::[0-9]{12}:(root|(user|role)\/.*)$/),
    v.minCodePoints(30),
    v.maxCodePoints(1024),
  ),
  v.metadata({ ref: 'PrincipalArn' }),
)

export type PrincipalArn = v.InferOutput<typeof PrincipalArnSchema>

export const PrincipalSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        service: v.intersect([
          ServicePrincipalSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the AWS service that should allowed or denied access to an Amazon Lex action.',
            ),
          ),
        ]),
        arn: v.intersect([
          PrincipalArnSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the principal.')),
        ]),
      }),
    ),
    v.description(
      'The IAM principal that you allowing or denying access to an Amazon Lex action. You must provide a <code>service</code> or an <code>arn</code>, but not both in the same statement. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_principal.html"> AWS JSON policy elements: Principal </a>.',
    ),
  ),
  v.metadata({ ref: 'Principal' }),
)

export type Principal = v.InferOutput<typeof PrincipalSchema>

export const OperationSchema = v.pipe(
  v.pipe(v.string(), v.regex(/lex:[a-zA-Z*]+$/), v.minCodePoints(5), v.maxCodePoints(50)),
  v.metadata({ ref: 'Operation' }),
)

export type Operation = v.InferOutput<typeof OperationSchema>

export const ConditionValueSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
  v.metadata({ ref: 'ConditionValue' }),
)

export type ConditionValue = v.InferOutput<typeof ConditionValueSchema>

export const ConditionKeyValueMapSchema = v.pipe(
  v.record(v.string(), ConditionValueSchema),
  v.metadata({ ref: 'ConditionKeyValueMap' }),
)

export type ConditionKeyValueMap = v.InferOutput<typeof ConditionKeyValueMapSchema>

export const BuiltInOrCustomSlotTypeIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^((AMAZON\.)[a-zA-Z_]+?|[0-9a-zA-Z]+)$/),
    v.minCodePoints(1),
    v.maxCodePoints(25),
  ),
  v.metadata({ ref: 'BuiltInOrCustomSlotTypeId' }),
)

export type BuiltInOrCustomSlotTypeId = v.InferOutput<typeof BuiltInOrCustomSlotTypeIdSchema>

export const SlotDefaultValueStringSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(202)),
  v.metadata({ ref: 'SlotDefaultValueString' }),
)

export type SlotDefaultValueString = v.InferOutput<typeof SlotDefaultValueStringSchema>

export const SlotDefaultValueSchema = v.pipe(
  v.pipe(
    v.object({
      defaultValue: v.intersect([
        SlotDefaultValueStringSchema,
        v.pipe(
          v.any(),
          v.description("The default value to use when a user doesn't provide a value for a slot."),
        ),
      ]),
    }),
    v.description(
      "Specifies the default value to use when a user doesn't provide a value for a slot.",
    ),
  ),
  v.metadata({ ref: 'SlotDefaultValue' }),
)

export type SlotDefaultValue = v.InferOutput<typeof SlotDefaultValueSchema>

export const SlotDefaultValueListSchema = v.pipe(
  v.pipe(v.array(SlotDefaultValueSchema), v.minLength(0), v.maxLength(10)),
  v.metadata({ ref: 'SlotDefaultValueList' }),
)

export type SlotDefaultValueList = v.InferOutput<typeof SlotDefaultValueListSchema>

export const SlotDefaultValueSpecificationSchema = v.pipe(
  v.pipe(
    v.object({
      defaultValueList: v.intersect([
        SlotDefaultValueListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of default values. Amazon Lex chooses the default value to use in the order that they are presented in the list.',
          ),
        ),
      ]),
    }),
    v.description(
      'Defines a list of values that Amazon Lex should use as the default value for a slot.',
    ),
  ),
  v.metadata({ ref: 'SlotDefaultValueSpecification' }),
)

export type SlotDefaultValueSpecification = v.InferOutput<
  typeof SlotDefaultValueSpecificationSchema
>

export const SlotConstraintSchema = v.pipe(
  v.picklist(['Required', 'Optional']),
  v.metadata({ ref: 'SlotConstraint' }),
)

export type SlotConstraint = v.InferOutput<typeof SlotConstraintSchema>

export const StillWaitingResponseFrequencySchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(300)),
  v.metadata({ ref: 'StillWaitingResponseFrequency' }),
)

export type StillWaitingResponseFrequency = v.InferOutput<
  typeof StillWaitingResponseFrequencySchema
>

export const StillWaitingResponseTimeoutSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(900)),
  v.metadata({ ref: 'StillWaitingResponseTimeout' }),
)

export type StillWaitingResponseTimeout = v.InferOutput<typeof StillWaitingResponseTimeoutSchema>

export const StillWaitingResponseSpecificationSchema = v.pipe(
  v.pipe(
    v.object({
      messageGroups: v.intersect([
        MessageGroupsListSchema,
        v.pipe(
          v.any(),
          v.description(
            'One or more message groups, each containing one or more messages, that define the prompts that Amazon Lex sends to the user.',
          ),
        ),
      ]),
      frequencyInSeconds: v.intersect([
        StillWaitingResponseFrequencySchema,
        v.pipe(
          v.any(),
          v.description(
            'How often a message should be sent to the user. Minimum of 1 second, maximum of 5 minutes.',
          ),
        ),
      ]),
      timeoutInSeconds: v.intersect([
        StillWaitingResponseTimeoutSchema,
        v.pipe(
          v.any(),
          v.description(
            'If Amazon Lex waits longer than this length of time for a response, it will stop sending messages.',
          ),
        ),
      ]),
      allowInterrupt: v.optional(
        v.intersect([
          BoxedBooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates that the user can interrupt the response by speaking while the message is being played.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'Defines the messages that Amazon Lex sends to a user to remind them that the bot is waiting for a response.',
    ),
  ),
  v.metadata({ ref: 'StillWaitingResponseSpecification' }),
)

export type StillWaitingResponseSpecification = v.InferOutput<
  typeof StillWaitingResponseSpecificationSchema
>

export const WaitAndContinueSpecificationSchema = v.pipe(
  v.pipe(
    v.object({
      waitingResponse: v.intersect([
        ResponseSpecificationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The response that Amazon Lex sends to indicate that the bot is waiting for the conversation to continue.',
          ),
        ),
      ]),
      continueResponse: v.intersect([
        ResponseSpecificationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The response that Amazon Lex sends to indicate that the bot is ready to continue the conversation.',
          ),
        ),
      ]),
      stillWaitingResponse: v.optional(
        v.intersect([
          StillWaitingResponseSpecificationSchema,
          v.pipe(
            v.any(),
            v.description(
              'A response that Amazon Lex sends periodically to the user to indicate that the bot is still waiting for input from the user.',
            ),
          ),
        ]),
      ),
      active: v.optional(
        v.intersect([
          BoxedBooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              "Specifies whether the bot will wait for a user to respond. When this field is false, wait and continue responses for a slot aren't used. If the <code>active</code> field isn't specified, the default is true.",
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'Specifies the prompts that Amazon Lex uses while a bot is waiting for customer input. ',
    ),
  ),
  v.metadata({ ref: 'WaitAndContinueSpecification' }),
)

export type WaitAndContinueSpecification = v.InferOutput<typeof WaitAndContinueSpecificationSchema>

export const SlotCaptureSettingSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        captureResponse: ResponseSpecificationSchema,
        captureNextStep: v.intersect([
          DialogStateSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies the next step that the bot runs when the slot value is captured before the code hook times out.',
            ),
          ),
        ]),
        captureConditional: v.intersect([
          ConditionalSpecificationSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of conditional branches to evaluate after the slot value is captured.',
            ),
          ),
        ]),
        failureResponse: ResponseSpecificationSchema,
        failureNextStep: v.intersect([
          DialogStateSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies the next step that the bot runs when the slot value code is not recognized.',
            ),
          ),
        ]),
        failureConditional: v.intersect([
          ConditionalSpecificationSchema,
          v.pipe(
            v.any(),
            v.description(
              "A list of conditional branches to evaluate when the slot value isn't captured.",
            ),
          ),
        ]),
        codeHook: v.intersect([
          DialogCodeHookInvocationSettingSchema,
          v.pipe(
            v.any(),
            v.description('Code hook called after Amazon Lex successfully captures a slot value.'),
          ),
        ]),
        elicitationCodeHook: v.intersect([
          ElicitationCodeHookInvocationSettingSchema,
          v.pipe(
            v.any(),
            v.description("Code hook called when Amazon Lex doesn't capture a slot value."),
          ),
        ]),
      }),
    ),
    v.description('Settings used when Amazon Lex successfully captures a slot value from a user.'),
  ),
  v.metadata({ ref: 'SlotCaptureSetting' }),
)

export type SlotCaptureSetting = v.InferOutput<typeof SlotCaptureSettingSchema>

export const SlotValueElicitationSettingSchema = v.pipe(
  v.pipe(
    v.object({
      defaultValueSpecification: v.optional(
        v.intersect([
          SlotDefaultValueSpecificationSchema,
          v.pipe(
            v.any(),
            v.description(
              "A list of default values for a slot. Default values are used when Amazon Lex hasn't determined a value for a slot. You can specify default values from context variables, session attributes, and defined values.",
            ),
          ),
        ]),
      ),
      slotConstraint: v.intersect([
        SlotConstraintSchema,
        v.pipe(v.any(), v.description('Specifies whether the slot is required or optional.')),
      ]),
      promptSpecification: v.optional(
        v.intersect([
          PromptSpecificationSchema,
          v.pipe(
            v.any(),
            v.description(
              'The prompt that Amazon Lex uses to elicit the slot value from the user.',
            ),
          ),
        ]),
      ),
      sampleUtterances: v.optional(
        v.intersect([
          SampleUtterancesListSchema,
          v.pipe(
            v.any(),
            v.description(
              'If you know a specific pattern that users might respond to an Amazon Lex request for a slot value, you can provide those utterances to improve accuracy. This is optional. In most cases, Amazon Lex is capable of understanding user utterances.',
            ),
          ),
        ]),
      ),
      waitAndContinueSpecification: v.optional(WaitAndContinueSpecificationSchema),
      slotCaptureSetting: v.optional(
        v.intersect([
          SlotCaptureSettingSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies the settings that Amazon Lex uses when a slot value is successfully entered by a user.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'Specifies the elicitation setting details for constituent sub slots of a composite slot.',
    ),
  ),
  v.metadata({ ref: 'SlotValueElicitationSetting' }),
)

export type SlotValueElicitationSetting = v.InferOutput<typeof SlotValueElicitationSettingSchema>

export const ObfuscationSettingTypeSchema = v.pipe(
  v.picklist(['None', 'DefaultObfuscation']),
  v.metadata({ ref: 'ObfuscationSettingType' }),
)

export type ObfuscationSettingType = v.InferOutput<typeof ObfuscationSettingTypeSchema>

export const ObfuscationSettingSchema = v.pipe(
  v.pipe(
    v.object({
      obfuscationSettingType: v.intersect([
        ObfuscationSettingTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Value that determines whether Amazon Lex obscures slot values in conversation logs. The default is to obscure the values.',
          ),
        ),
      ]),
    }),
    v.description('Determines whether Amazon Lex obscures slot values in conversation logs. '),
  ),
  v.metadata({ ref: 'ObfuscationSetting' }),
)

export type ObfuscationSetting = v.InferOutput<typeof ObfuscationSettingSchema>

export const MultipleValuesSettingSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        allowMultipleValues: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Indicates whether a slot can return multiple values. When <code>true</code>, the slot may return more than one value in a response. When <code>false</code>, the slot returns only a single value.</p> <p>Multi-value slots are only available in the en-US locale. If you set this value to <code>true</code> in any other locale, Amazon Lex throws a <code>ValidationException</code>.</p> <p>If the <code>allowMutlipleValues</code> is not set, the default value is <code>false</code>.</p>',
            ),
          ),
        ]),
      }),
    ),
    v.description('Indicates whether a slot can return multiple values.'),
  ),
  v.metadata({ ref: 'MultipleValuesSetting' }),
)

export type MultipleValuesSetting = v.InferOutput<typeof MultipleValuesSettingSchema>

export const SubSlotExpressionSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[0-9A-Za-z_\-\s\(\)]+/), v.minCodePoints(0), v.maxCodePoints(640)),
  v.metadata({ ref: 'SubSlotExpression' }),
)

export type SubSlotExpression = v.InferOutput<typeof SubSlotExpressionSchema>

export const SubSlotValueElicitationSettingSchema = v.pipe(
  v.pipe(
    v.object({
      defaultValueSpecification: v.optional(SlotDefaultValueSpecificationSchema),
      promptSpecification: PromptSpecificationSchema,
      sampleUtterances: v.optional(
        v.intersect([
          SampleUtterancesListSchema,
          v.pipe(
            v.any(),
            v.description(
              'If you know a specific pattern that users might respond to an Amazon Lex request for a sub slot value, you can provide those utterances to improve accuracy. This is optional. In most cases Amazon Lex is capable of understanding user utterances. This is similar to <code>SampleUtterances</code> for slots.',
            ),
          ),
        ]),
      ),
      waitAndContinueSpecification: v.optional(WaitAndContinueSpecificationSchema),
    }),
    v.description(
      "<p>Subslot elicitation settings.</p> <p> <code>DefaultValueSpecification</code> is a list of default values for a constituent sub slot in a composite slot. Default values are used when Amazon Lex hasn't determined a value for a slot. You can specify default values from context variables, session attributes, and defined values. This is similar to <code>DefaultValueSpecification</code> for slots.</p> <p> <code>PromptSpecification</code> is the prompt that Amazon Lex uses to elicit the sub slot value from the user. This is similar to <code>PromptSpecification</code> for slots.</p>",
    ),
  ),
  v.metadata({ ref: 'SubSlotValueElicitationSetting' }),
)

export type SubSlotValueElicitationSetting = v.InferOutput<
  typeof SubSlotValueElicitationSettingSchema
>

export const SpecificationsSchema = v.pipe(
  v.pipe(
    v.object({
      slotTypeId: v.intersect([
        BuiltInOrCustomSlotTypeIdSchema,
        v.pipe(v.any(), v.description('The unique identifier assigned to the slot type.')),
      ]),
      valueElicitationSetting: v.intersect([
        SubSlotValueElicitationSettingSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the elicitation setting details for constituent sub slots of a composite slot.',
          ),
        ),
      ]),
    }),
    v.description('Subslot specifications.'),
  ),
  v.metadata({ ref: 'Specifications' }),
)

export type Specifications = v.InferOutput<typeof SpecificationsSchema>

export const SubSlotSpecificationMapSchema = v.pipe(
  v.record(v.string(), SpecificationsSchema),
  v.metadata({ ref: 'SubSlotSpecificationMap' }),
)

export type SubSlotSpecificationMap = v.InferOutput<typeof SubSlotSpecificationMapSchema>

export const SubSlotSettingSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        expression: v.intersect([
          SubSlotExpressionSchema,
          v.pipe(
            v.any(),
            v.description(
              'The expression text for defining the constituent sub slots in the composite slot using logical AND and OR operators.',
            ),
          ),
        ]),
        slotSpecifications: v.intersect([
          SubSlotSpecificationMapSchema,
          v.pipe(
            v.any(),
            v.description('Specifications for the constituent sub slots of a composite slot.'),
          ),
        ]),
      }),
    ),
    v.description(
      'Specifications for the constituent sub slots and the expression for the composite slot.',
    ),
  ),
  v.metadata({ ref: 'SubSlotSetting' }),
)

export type SubSlotSetting = v.InferOutput<typeof SubSlotSettingSchema>

export const CreateSlotResponseSchema = v.pipe(
  v.partial(
    v.object({
      slotId: v.intersect([
        IdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique identifier associated with the slot. Use this to identify the slot when you update or delete it.',
          ),
        ),
      ]),
      slotName: v.intersect([
        NameSchema,
        v.pipe(v.any(), v.description('The name specified for the slot.')),
      ]),
      description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('The description associated with the slot.')),
      ]),
      slotTypeId: v.intersect([
        BuiltInOrCustomSlotTypeIdSchema,
        v.pipe(
          v.any(),
          v.description('The unique identifier of the slot type associated with this slot.'),
        ),
      ]),
      valueElicitationSetting: v.intersect([
        SlotValueElicitationSettingSchema,
        v.pipe(v.any(), v.description('The value elicitation settings specified for the slot.')),
      ]),
      obfuscationSetting: v.intersect([
        ObfuscationSettingSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether the slot is configured to obfuscate values in Amazon CloudWatch logs.',
          ),
        ),
      ]),
      botId: v.intersect([
        IdSchema,
        v.pipe(
          v.any(),
          v.description('The unique identifier of the bot associated with the slot.'),
        ),
      ]),
      botVersion: v.intersect([
        DraftBotVersionSchema,
        v.pipe(v.any(), v.description('The version of the bot associated with the slot.')),
      ]),
      localeId: v.intersect([
        LocaleIdSchema,
        v.pipe(v.any(), v.description('The language and local specified for the slot.')),
      ]),
      intentId: v.intersect([
        IdSchema,
        v.pipe(
          v.any(),
          v.description('The unique identifier of the intent associated with the slot.'),
        ),
      ]),
      creationDateTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The timestamp of the date and time that the slot was created.'),
        ),
      ]),
      multipleValuesSetting: v.intersect([
        MultipleValuesSettingSchema,
        v.pipe(
          v.any(),
          v.description('Indicates whether the slot returns multiple values in one response.'),
        ),
      ]),
      subSlotSetting: v.intersect([
        SubSlotSettingSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifications for the constituent sub slots and the expression for the composite slot.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateSlotResponse' }),
)

export type CreateSlotResponse = v.InferOutput<typeof CreateSlotResponseSchema>

export const ValueSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140)),
  v.metadata({ ref: 'Value' }),
)

export type Value = v.InferOutput<typeof ValueSchema>

export const SampleValueSchema = v.pipe(
  v.pipe(
    v.object({
      value: v.intersect([
        ValueSchema,
        v.pipe(v.any(), v.description('The value that can be used for a slot type.')),
      ]),
    }),
    v.description('Defines one of the values for a slot type.'),
  ),
  v.metadata({ ref: 'SampleValue' }),
)

export type SampleValue = v.InferOutput<typeof SampleValueSchema>

export const SynonymListSchema = v.pipe(
  v.pipe(v.array(SampleValueSchema), v.minLength(1), v.maxLength(10000)),
  v.metadata({ ref: 'SynonymList' }),
)

export type SynonymList = v.InferOutput<typeof SynonymListSchema>

export const SlotTypeValueSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        sampleValue: v.intersect([
          SampleValueSchema,
          v.pipe(v.any(), v.description('The value of the slot type entry.')),
        ]),
        synonyms: v.intersect([
          SynonymListSchema,
          v.pipe(v.any(), v.description('Additional values related to the slot type entry.')),
        ]),
      }),
    ),
    v.description(
      'Each slot type can have a set of values. Each <code>SlotTypeValue</code> represents a value that the slot type can take.',
    ),
  ),
  v.metadata({ ref: 'SlotTypeValue' }),
)

export type SlotTypeValue = v.InferOutput<typeof SlotTypeValueSchema>

export const SlotTypeValuesSchema = v.pipe(
  v.pipe(v.array(SlotTypeValueSchema), v.minLength(1), v.maxLength(10000)),
  v.metadata({ ref: 'SlotTypeValues' }),
)

export type SlotTypeValues = v.InferOutput<typeof SlotTypeValuesSchema>

export const SlotValueResolutionStrategySchema = v.pipe(
  v.picklist(['OriginalValue', 'TopResolution', 'Concatenation']),
  v.metadata({ ref: 'SlotValueResolutionStrategy' }),
)

export type SlotValueResolutionStrategy = v.InferOutput<typeof SlotValueResolutionStrategySchema>

export const RegexPatternSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)),
  v.metadata({ ref: 'RegexPattern' }),
)

export type RegexPattern = v.InferOutput<typeof RegexPatternSchema>

export const SlotValueRegexFilterSchema = v.pipe(
  v.pipe(
    v.object({
      pattern: v.intersect([
        RegexPatternSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A regular expression used to validate the value of a slot.</p> <p> Use a standard regular expression. Amazon Lex supports the following characters in the regular expression: </p> <ul> <li> <p>A-Z, a-z</p> </li> <li> <p>0-9</p> </li> <li> <p>Unicode characters ("\\ u&lt;Unicode&gt;")</p> </li> </ul> <p> Represent Unicode characters with four digits, for example "\\u0041" or "\\u005A". </p> <p> The following regular expression operators are not supported: </p> <ul> <li> <p>Infinite repeaters: *, +, or {x,} with no upper bound.</p> </li> <li> <p>Wild card (.)</p> </li> </ul>',
          ),
        ),
      ]),
    }),
    v.description('Provides a regular expression used to validate the value of a slot.'),
  ),
  v.metadata({ ref: 'SlotValueRegexFilter' }),
)

export type SlotValueRegexFilter = v.InferOutput<typeof SlotValueRegexFilterSchema>

export const AudioRecognitionStrategySchema = v.pipe(
  v.literal('UseSlotValuesAsCustomVocabulary'),
  v.metadata({ ref: 'AudioRecognitionStrategy' }),
)

export type AudioRecognitionStrategy = v.InferOutput<typeof AudioRecognitionStrategySchema>

export const AdvancedRecognitionSettingSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        audioRecognitionStrategy: v.intersect([
          AudioRecognitionStrategySchema,
          v.pipe(
            v.any(),
            v.description(
              'Enables using the slot values as a custom vocabulary for recognizing user utterances.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Provides settings that enable advanced recognition settings for slot values.'),
  ),
  v.metadata({ ref: 'AdvancedRecognitionSetting' }),
)

export type AdvancedRecognitionSetting = v.InferOutput<typeof AdvancedRecognitionSettingSchema>

export const SlotValueSelectionSettingSchema = v.pipe(
  v.pipe(
    v.object({
      resolutionStrategy: v.intersect([
        SlotValueResolutionStrategySchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Determines the slot resolution strategy that Amazon Lex uses to return slot type values. The field can be set to one of the following values:</p> <ul> <li> <p>OriginalValue - Returns the value entered by the user, if the user value is similar to the slot value.</p> </li> <li> <p>TopResolution - If there is a resolution list for the slot, return the first value in the resolution list as the slot type value. If there is no resolution list, null is returned.</p> </li> </ul> <p>If you don't specify the valueSelectionStrategy, the default is OriginalValue. </p>",
          ),
        ),
      ]),
      regexFilter: v.optional(
        v.intersect([
          SlotValueRegexFilterSchema,
          v.pipe(
            v.any(),
            v.description('A regular expression used to validate the value of a slot.'),
          ),
        ]),
      ),
      advancedRecognitionSetting: v.optional(
        v.intersect([
          AdvancedRecognitionSettingSchema,
          v.pipe(
            v.any(),
            v.description(
              'Provides settings that enable advanced recognition settings for slot values.',
            ),
          ),
        ]),
      ),
    }),
    v.description('Contains settings used by Amazon Lex to select a slot value.'),
  ),
  v.metadata({ ref: 'SlotValueSelectionSetting' }),
)

export type SlotValueSelectionSetting = v.InferOutput<typeof SlotValueSelectionSettingSchema>

export const SlotTypeSignatureSchema = v.pipe(v.string(), v.metadata({ ref: 'SlotTypeSignature' }))

export type SlotTypeSignature = v.InferOutput<typeof SlotTypeSignatureSchema>

export const S3BucketNameSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^[a-z0-9][\.\-a-z0-9]{1,61}[a-z0-9]$/),
    v.minCodePoints(3),
    v.maxCodePoints(63),
  ),
  v.metadata({ ref: 'S3BucketName' }),
)

export type S3BucketName = v.InferOutput<typeof S3BucketNameSchema>

export const S3ObjectPathSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/[\.\-\!\*\_\'\(\)a-zA-Z0-9][\.\-\!\*\_\'\(\)\/a-zA-Z0-9]*$/),
    v.minCodePoints(1),
    v.maxCodePoints(1024),
  ),
  v.metadata({ ref: 'S3ObjectPath' }),
)

export type S3ObjectPath = v.InferOutput<typeof S3ObjectPathSchema>

export const GrammarSlotTypeSourceSchema = v.pipe(
  v.pipe(
    v.object({
      s3BucketName: v.intersect([
        S3BucketNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the S3 bucket that contains the grammar source.'),
        ),
      ]),
      s3ObjectKey: v.intersect([
        S3ObjectPathSchema,
        v.pipe(v.any(), v.description('The path to the grammar in the S3 bucket.')),
      ]),
      kmsKeyArn: v.optional(
        v.intersect([
          KmsKeyArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon KMS key required to decrypt the contents of the grammar, if any.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'Describes the Amazon S3 bucket name and location for the grammar that is the source for the slot type.',
    ),
  ),
  v.metadata({ ref: 'GrammarSlotTypeSource' }),
)

export type GrammarSlotTypeSource = v.InferOutput<typeof GrammarSlotTypeSourceSchema>

export const GrammarSlotTypeSettingSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        source: v.intersect([
          GrammarSlotTypeSourceSchema,
          v.pipe(v.any(), v.description('The source of the grammar used to create the slot type.')),
        ]),
      }),
    ),
    v.description('Settings requried for a slot type based on a grammar that you provide.'),
  ),
  v.metadata({ ref: 'GrammarSlotTypeSetting' }),
)

export type GrammarSlotTypeSetting = v.InferOutput<typeof GrammarSlotTypeSettingSchema>

export const ExternalSourceSettingSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        grammarSlotTypeSetting: v.intersect([
          GrammarSlotTypeSettingSchema,
          v.pipe(
            v.any(),
            v.description('Settings required for a slot type based on a grammar that you provide.'),
          ),
        ]),
      }),
    ),
    v.description("Provides information about the external source of the slot type's definition."),
  ),
  v.metadata({ ref: 'ExternalSourceSetting' }),
)

export type ExternalSourceSetting = v.InferOutput<typeof ExternalSourceSettingSchema>

export const SubSlotTypeCompositionSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.intersect([
        NameSchema,
        v.pipe(v.any(), v.description('Name of a constituent sub slot inside a composite slot.')),
      ]),
      slotTypeId: v.intersect([
        BuiltInOrCustomSlotTypeIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique identifier assigned to a slot type. This refers to either a built-in slot type or the unique slotTypeId of a custom slot type.',
          ),
        ),
      ]),
    }),
    v.description('Subslot type composition.'),
  ),
  v.metadata({ ref: 'SubSlotTypeComposition' }),
)

export type SubSlotTypeComposition = v.InferOutput<typeof SubSlotTypeCompositionSchema>

export const SubSlotTypeListSchema = v.pipe(
  v.pipe(v.array(SubSlotTypeCompositionSchema), v.minLength(0), v.maxLength(6)),
  v.metadata({ ref: 'SubSlotTypeList' }),
)

export type SubSlotTypeList = v.InferOutput<typeof SubSlotTypeListSchema>

export const CompositeSlotTypeSettingSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        subSlots: v.intersect([
          SubSlotTypeListSchema,
          v.pipe(v.any(), v.description('Subslots in the composite slot.')),
        ]),
      }),
    ),
    v.description(
      'A composite slot is a combination of two or more slots that capture multiple pieces of information in a single user input.',
    ),
  ),
  v.metadata({ ref: 'CompositeSlotTypeSetting' }),
)

export type CompositeSlotTypeSetting = v.InferOutput<typeof CompositeSlotTypeSettingSchema>

export const CreateSlotTypeResponseSchema = v.pipe(
  v.partial(
    v.object({
      slotTypeId: v.intersect([
        IdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique identifier assigned to the slot type. Use this to identify the slot type in the <code>UpdateSlotType</code> and <code>DeleteSlotType</code> operations.',
          ),
        ),
      ]),
      slotTypeName: v.intersect([
        NameSchema,
        v.pipe(v.any(), v.description('The name specified for the slot type.')),
      ]),
      description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('The description specified for the slot type.')),
      ]),
      slotTypeValues: v.intersect([
        SlotTypeValuesSchema,
        v.pipe(v.any(), v.description('The list of values that the slot type can assume.')),
      ]),
      valueSelectionSetting: v.intersect([
        SlotValueSelectionSettingSchema,
        v.pipe(
          v.any(),
          v.description(
            'The strategy that Amazon Lex uses to select a value from the list of possible values.',
          ),
        ),
      ]),
      parentSlotTypeSignature: v.intersect([
        SlotTypeSignatureSchema,
        v.pipe(
          v.any(),
          v.description('The signature of the base slot type specified for the slot type.'),
        ),
      ]),
      botId: v.intersect([
        IdSchema,
        v.pipe(v.any(), v.description('The identifier for the bot associated with the slot type.')),
      ]),
      botVersion: v.intersect([
        DraftBotVersionSchema,
        v.pipe(v.any(), v.description('The version of the bot associated with the slot type.')),
      ]),
      localeId: v.intersect([
        LocaleIdSchema,
        v.pipe(
          v.any(),
          v.description('The specified language and local specified for the slot type.'),
        ),
      ]),
      creationDateTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('A timestamp of the date and time that the slot type was created.'),
        ),
      ]),
      externalSourceSetting: v.intersect([
        ExternalSourceSettingSchema,
        v.pipe(
          v.any(),
          v.description('The type of external information used to create the slot type.'),
        ),
      ]),
      compositeSlotTypeSetting: v.intersect([
        CompositeSlotTypeSettingSchema,
        v.pipe(v.any(), v.description('Specifications for a composite slot type.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateSlotTypeResponse' }),
)

export type CreateSlotTypeResponse = v.InferOutput<typeof CreateSlotTypeResponseSchema>

export const PresignedS3UrlSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
  v.metadata({ ref: 'PresignedS3Url' }),
)

export type PresignedS3Url = v.InferOutput<typeof PresignedS3UrlSchema>

export const CreateUploadUrlResponseSchema = v.pipe(
  v.partial(
    v.object({
      importId: v.intersect([
        IdSchema,
        v.pipe(
          v.any(),
          v.description(
            'An identifier for a unique import job. Use it when you call the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_StartImport.html">StartImport</a> operation.',
          ),
        ),
      ]),
      uploadUrl: v.intersect([
        PresignedS3UrlSchema,
        v.pipe(
          v.any(),
          v.description(
            'A pre-signed S3 write URL. Upload the zip archive file that contains the definition of your bot or bot locale.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateUploadUrlResponse' }),
)

export type CreateUploadUrlResponse = v.InferOutput<typeof CreateUploadUrlResponseSchema>

export const DeleteBotResponseSchema = v.pipe(
  v.partial(
    v.object({
      botId: v.intersect([
        IdSchema,
        v.pipe(
          v.any(),
          v.description('The unique identifier of the bot that Amazon Lex is deleting.'),
        ),
      ]),
      botStatus: v.intersect([
        BotStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The current status of the bot. The status is <code>Deleting</code> while the bot and its associated resources are being deleted.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeleteBotResponse' }),
)

export type DeleteBotResponse = v.InferOutput<typeof DeleteBotResponseSchema>

export const DeleteBotAliasResponseSchema = v.pipe(
  v.partial(
    v.object({
      botAliasId: v.intersect([
        BotAliasIdSchema,
        v.pipe(v.any(), v.description('The unique identifier of the bot alias to delete.')),
      ]),
      botId: v.intersect([
        IdSchema,
        v.pipe(
          v.any(),
          v.description('The unique identifier of the bot that contains the alias to delete.'),
        ),
      ]),
      botAliasStatus: v.intersect([
        BotAliasStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The current status of the alias. The status is <code>Deleting</code> while the alias is in the process of being deleted. Once the alias is deleted, it will no longer appear in the list of aliases returned by the <code>ListBotAliases</code> operation.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeleteBotAliasResponse' }),
)

export type DeleteBotAliasResponse = v.InferOutput<typeof DeleteBotAliasResponseSchema>

export const DeleteBotLocaleResponseSchema = v.pipe(
  v.partial(
    v.object({
      botId: v.intersect([
        IdSchema,
        v.pipe(
          v.any(),
          v.description('The identifier of the bot that contained the deleted locale.'),
        ),
      ]),
      botVersion: v.intersect([
        DraftBotVersionSchema,
        v.pipe(v.any(), v.description('The version of the bot that contained the deleted locale.')),
      ]),
      localeId: v.intersect([
        LocaleIdSchema,
        v.pipe(v.any(), v.description('The language and locale of the deleted locale.')),
      ]),
      botLocaleStatus: v.intersect([
        BotLocaleStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The status of deleting the bot locale. The locale first enters the <code>Deleting</code> status. Once the locale is deleted it no longer appears in the list of locales for the bot.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeleteBotLocaleResponse' }),
)

export type DeleteBotLocaleResponse = v.InferOutput<typeof DeleteBotLocaleResponseSchema>

export const DeleteBotVersionResponseSchema = v.pipe(
  v.partial(
    v.object({
      botId: v.intersect([
        IdSchema,
        v.pipe(v.any(), v.description('The identifier of the bot that is being deleted.')),
      ]),
      botVersion: v.intersect([
        NumericalBotVersionSchema,
        v.pipe(v.any(), v.description('The version of the bot that is being deleted.')),
      ]),
      botStatus: v.intersect([
        BotStatusSchema,
        v.pipe(v.any(), v.description('The current status of the bot. ')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeleteBotVersionResponse' }),
)

export type DeleteBotVersionResponse = v.InferOutput<typeof DeleteBotVersionResponseSchema>

export const CustomVocabularyStatusSchema = v.pipe(
  v.picklist(['Ready', 'Deleting', 'Exporting', 'Importing', 'Creating']),
  v.metadata({ ref: 'CustomVocabularyStatus' }),
)

export type CustomVocabularyStatus = v.InferOutput<typeof CustomVocabularyStatusSchema>

export const DeleteCustomVocabularyResponseSchema = v.pipe(
  v.partial(
    v.object({
      botId: v.intersect([
        IdSchema,
        v.pipe(
          v.any(),
          v.description('The identifier of the bot that the custom vocabulary was removed from.'),
        ),
      ]),
      botVersion: v.intersect([
        DraftBotVersionSchema,
        v.pipe(
          v.any(),
          v.description('The version of the bot that the custom vocabulary was removed from.'),
        ),
      ]),
      localeId: v.intersect([
        LocaleIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The locale identifier for the locale that the custom vocabulary was removed from.',
          ),
        ),
      ]),
      customVocabularyStatus: v.intersect([
        CustomVocabularyStatusSchema,
        v.pipe(v.any(), v.description('The status of removing the custom vocabulary.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeleteCustomVocabularyResponse' }),
)

export type DeleteCustomVocabularyResponse = v.InferOutput<
  typeof DeleteCustomVocabularyResponseSchema
>

export const DeleteExportResponseSchema = v.pipe(
  v.partial(
    v.object({
      exportId: v.intersect([
        IdSchema,
        v.pipe(v.any(), v.description('The unique identifier of the deleted export.')),
      ]),
      exportStatus: v.intersect([
        ExportStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The current status of the deletion. When the deletion is complete, the export will no longer be returned by the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_ListExports.html">ListExports</a> operation and calls to the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_DescribeExport.html"> DescribeExport</a> operation with the export identifier will fail.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeleteExportResponse' }),
)

export type DeleteExportResponse = v.InferOutput<typeof DeleteExportResponseSchema>

export const ImportStatusSchema = v.pipe(
  v.picklist(['InProgress', 'Completed', 'Failed', 'Deleting']),
  v.metadata({ ref: 'ImportStatus' }),
)

export type ImportStatus = v.InferOutput<typeof ImportStatusSchema>

export const DeleteImportResponseSchema = v.pipe(
  v.partial(
    v.object({
      importId: v.intersect([
        IdSchema,
        v.pipe(v.any(), v.description('The unique identifier of the deleted import.')),
      ]),
      importStatus: v.intersect([
        ImportStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The current status of the deletion. When the deletion is complete, the import will no longer be returned by the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_ListImports.html">ListImports</a> operation and calls to the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_DescribeImport.html">DescribeImport</a> operation with the import identifier will fail.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeleteImportResponse' }),
)

export type DeleteImportResponse = v.InferOutput<typeof DeleteImportResponseSchema>

export const DeleteResourcePolicyResponseSchema = v.pipe(
  v.partial(
    v.object({
      resourceArn: v.intersect([
        AmazonResourceNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the bot or bot alias that the resource policy was deleted from.',
          ),
        ),
      ]),
      revisionId: v.intersect([
        RevisionIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The current revision of the resource policy. Use the revision ID to make sure that you are updating the most current version of a resource policy when you add a policy statement to a resource, delete a resource, or update a resource.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeleteResourcePolicyResponse' }),
)

export type DeleteResourcePolicyResponse = v.InferOutput<typeof DeleteResourcePolicyResponseSchema>

export const DeleteResourcePolicyStatementResponseSchema = v.pipe(
  v.partial(
    v.object({
      resourceArn: v.intersect([
        AmazonResourceNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the bot or bot alias that the resource policy statement was removed from.',
          ),
        ),
      ]),
      revisionId: v.intersect([
        RevisionIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The current revision of the resource policy. Use the revision ID to make sure that you are updating the most current version of a resource policy when you add a policy statement to a resource, delete a resource, or update a resource.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeleteResourcePolicyStatementResponse' }),
)

export type DeleteResourcePolicyStatementResponse = v.InferOutput<
  typeof DeleteResourcePolicyStatementResponseSchema
>

export const DeleteUtterancesResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteUtterancesResponse' }),
)

export type DeleteUtterancesResponse = v.InferOutput<typeof DeleteUtterancesResponseSchema>

export const FailureReasonSchema = v.pipe(v.string(), v.metadata({ ref: 'FailureReason' }))

export type FailureReason = v.InferOutput<typeof FailureReasonSchema>

export const FailureReasonsSchema = v.pipe(
  v.array(FailureReasonSchema),
  v.metadata({ ref: 'FailureReasons' }),
)

export type FailureReasons = v.InferOutput<typeof FailureReasonsSchema>

export const DescribeBotResponseSchema = v.pipe(
  v.partial(
    v.object({
      botId: v.intersect([
        IdSchema,
        v.pipe(v.any(), v.description('The unique identifier of the bot.')),
      ]),
      botName: v.intersect([NameSchema, v.pipe(v.any(), v.description('The name of the bot.'))]),
      description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('The description of the bot. ')),
      ]),
      roleArn: v.intersect([
        RoleArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of an IAM role that has permission to access the bot.',
          ),
        ),
      ]),
      dataPrivacy: v.intersect([
        DataPrivacySchema,
        v.pipe(
          v.any(),
          v.description(
            'Settings for managing data privacy of the bot and its conversations with users.',
          ),
        ),
      ]),
      idleSessionTTLInSeconds: v.intersect([
        SessionTTLSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum time in seconds that Amazon Lex retains the data gathered in a conversation.',
          ),
        ),
      ]),
      botStatus: v.intersect([
        BotStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The current status of the bot. When the status is <code>Available</code> the bot is ready to be used in conversations with users.',
          ),
        ),
      ]),
      creationDateTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('A timestamp of the date and time that the bot was created.'),
        ),
      ]),
      lastUpdatedDateTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('A timestamp of the date and time that the bot was last updated.'),
        ),
      ]),
      botType: v.intersect([
        BotTypeSchema,
        v.pipe(v.any(), v.description('The type of the bot that was described.')),
      ]),
      botMembers: v.intersect([
        BotMembersSchema,
        v.pipe(v.any(), v.description('The list of bots in the network that was described.')),
      ]),
      failureReasons: v.intersect([
        FailureReasonsSchema,
        v.pipe(
          v.any(),
          v.description(
            "If the <code>botStatus</code> is <code>Failed</code>, this contains a list of reasons that the bot couldn't be built.",
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeBotResponse' }),
)

export type DescribeBotResponse = v.InferOutput<typeof DescribeBotResponseSchema>

export const BotAliasHistoryEventSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        botVersion: v.intersect([
          BotVersionSchema,
          v.pipe(v.any(), v.description('The version of the bot that was used in the event. ')),
        ]),
        startDate: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The date and time that the event started.')),
        ]),
        endDate: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The date and time that the event ended.')),
        ]),
      }),
    ),
    v.description(
      'Provides a record of an event that affects a bot alias. For example, when the version of a bot that the alias points to changes.',
    ),
  ),
  v.metadata({ ref: 'BotAliasHistoryEvent' }),
)

export type BotAliasHistoryEvent = v.InferOutput<typeof BotAliasHistoryEventSchema>

export const BotAliasHistoryEventsListSchema = v.pipe(
  v.array(BotAliasHistoryEventSchema),
  v.metadata({ ref: 'BotAliasHistoryEventsList' }),
)

export type BotAliasHistoryEventsList = v.InferOutput<typeof BotAliasHistoryEventsListSchema>

export const ParentBotNetworkSchema = v.pipe(
  v.pipe(
    v.object({
      botId: v.intersect([
        IdSchema,
        v.pipe(
          v.any(),
          v.description('The identifier of the network of bots assigned by Amazon Lex.'),
        ),
      ]),
      botVersion: v.intersect([
        BotVersionSchema,
        v.pipe(v.any(), v.description('The version of the network of bots.')),
      ]),
    }),
    v.description('A network of bots.'),
  ),
  v.metadata({ ref: 'ParentBotNetwork' }),
)

export type ParentBotNetwork = v.InferOutput<typeof ParentBotNetworkSchema>

export const ParentBotNetworksSchema = v.pipe(
  v.pipe(v.array(ParentBotNetworkSchema), v.minLength(0), v.maxLength(30)),
  v.metadata({ ref: 'ParentBotNetworks' }),
)

export type ParentBotNetworks = v.InferOutput<typeof ParentBotNetworksSchema>

export const DescribeBotAliasResponseSchema = v.pipe(
  v.partial(
    v.object({
      botAliasId: v.intersect([
        BotAliasIdSchema,
        v.pipe(v.any(), v.description('The identifier of the bot alias.')),
      ]),
      botAliasName: v.intersect([
        NameSchema,
        v.pipe(v.any(), v.description('The name of the bot alias.')),
      ]),
      description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('The description of the bot alias.')),
      ]),
      botVersion: v.intersect([
        BotVersionSchema,
        v.pipe(v.any(), v.description('The version of the bot associated with the bot alias.')),
      ]),
      botAliasLocaleSettings: v.intersect([
        BotAliasLocaleSettingsMapSchema,
        v.pipe(v.any(), v.description('The locale settings that are unique to the alias.')),
      ]),
      conversationLogSettings: v.intersect([
        ConversationLogSettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifics of how Amazon Lex logs text and audio conversations with the bot associated with the alias.',
          ),
        ),
      ]),
      sentimentAnalysisSettings: SentimentAnalysisSettingsSchema,
      botAliasHistoryEvents: v.intersect([
        BotAliasHistoryEventsListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of events that affect a bot alias. For example, an event is recorded when the version that the alias points to changes.',
          ),
        ),
      ]),
      botAliasStatus: v.intersect([
        BotAliasStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The current status of the alias. When the alias is <code>Available</code>, the alias is ready for use with your bot.',
          ),
        ),
      ]),
      botId: v.intersect([
        IdSchema,
        v.pipe(v.any(), v.description('The identifier of the bot associated with the bot alias.')),
      ]),
      creationDateTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('A timestamp of the date and time that the alias was created.'),
        ),
      ]),
      lastUpdatedDateTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('A timestamp of the date and time that the alias was last updated.'),
        ),
      ]),
      parentBotNetworks: v.intersect([
        ParentBotNetworksSchema,
        v.pipe(
          v.any(),
          v.description('A list of the networks to which the bot alias you described belongs.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeBotAliasResponse' }),
)

export type DescribeBotAliasResponse = v.InferOutput<typeof DescribeBotAliasResponseSchema>

export const ResourceCountSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'ResourceCount' }),
)

export type ResourceCount = v.InferOutput<typeof ResourceCountSchema>

export const BotLocaleHistoryEventDescriptionSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'BotLocaleHistoryEventDescription' }),
)

export type BotLocaleHistoryEventDescription = v.InferOutput<
  typeof BotLocaleHistoryEventDescriptionSchema
>

export const BotLocaleHistoryEventSchema = v.pipe(
  v.pipe(
    v.object({
      event: v.intersect([
        BotLocaleHistoryEventDescriptionSchema,
        v.pipe(v.any(), v.description('A description of the event that occurred.')),
      ]),
      eventDate: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('A timestamp of the date and time that the event occurred.')),
      ]),
    }),
    v.description('Provides information about an event that occurred affecting the bot locale.'),
  ),
  v.metadata({ ref: 'BotLocaleHistoryEvent' }),
)

export type BotLocaleHistoryEvent = v.InferOutput<typeof BotLocaleHistoryEventSchema>

export const BotLocaleHistoryEventsListSchema = v.pipe(
  v.array(BotLocaleHistoryEventSchema),
  v.metadata({ ref: 'BotLocaleHistoryEventsList' }),
)

export type BotLocaleHistoryEventsList = v.InferOutput<typeof BotLocaleHistoryEventsListSchema>

export const RecommendedActionSchema = v.pipe(v.string(), v.metadata({ ref: 'RecommendedAction' }))

export type RecommendedAction = v.InferOutput<typeof RecommendedActionSchema>

export const RecommendedActionsSchema = v.pipe(
  v.array(RecommendedActionSchema),
  v.metadata({ ref: 'RecommendedActions' }),
)

export type RecommendedActions = v.InferOutput<typeof RecommendedActionsSchema>

export const DescribeBotLocaleResponseSchema = v.pipe(
  v.partial(
    v.object({
      botId: v.intersect([
        IdSchema,
        v.pipe(v.any(), v.description('The identifier of the bot associated with the locale.')),
      ]),
      botVersion: v.intersect([
        BotVersionSchema,
        v.pipe(
          v.any(),
          v.description('The identifier of the version of the bot associated with the locale.'),
        ),
      ]),
      localeId: v.intersect([
        LocaleIdSchema,
        v.pipe(v.any(), v.description('The unique identifier of the described locale.')),
      ]),
      localeName: v.intersect([
        LocaleNameSchema,
        v.pipe(v.any(), v.description('The name of the locale.')),
      ]),
      description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('The description of the locale.')),
      ]),
      nluIntentConfidenceThreshold: v.intersect([
        ConfidenceThresholdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The confidence threshold where Amazon Lex inserts the <code>AMAZON.FallbackIntent</code> and <code>AMAZON.KendraSearchIntent</code> intents in the list of possible intents for an utterance.',
          ),
        ),
      ]),
      voiceSettings: v.intersect([
        VoiceSettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Polly voice Amazon Lex uses for voice interaction with the user.',
          ),
        ),
      ]),
      intentsCount: v.intersect([
        ResourceCountSchema,
        v.pipe(v.any(), v.description('The number of intents defined for the locale.')),
      ]),
      slotTypesCount: v.intersect([
        ResourceCountSchema,
        v.pipe(v.any(), v.description('The number of slot types defined for the locale.')),
      ]),
      botLocaleStatus: v.intersect([
        BotLocaleStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The status of the bot. If the status is <code>Failed</code>, the reasons for the failure are listed in the <code>failureReasons</code> field.',
          ),
        ),
      ]),
      failureReasons: v.intersect([
        FailureReasonsSchema,
        v.pipe(
          v.any(),
          v.description(
            'if <code>botLocaleStatus</code> is <code>Failed</code>, Amazon Lex explains why it failed to build the bot.',
          ),
        ),
      ]),
      creationDateTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The date and time that the locale was created.')),
      ]),
      lastUpdatedDateTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The date and time that the locale was last updated.')),
      ]),
      lastBuildSubmittedDateTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The date and time that the locale was last submitted for building.'),
        ),
      ]),
      botLocaleHistoryEvents: v.intersect([
        BotLocaleHistoryEventsListSchema,
        v.pipe(
          v.any(),
          v.description(
            'History of changes, such as when a locale is used in an alias, that have taken place for the locale.',
          ),
        ),
      ]),
      recommendedActions: v.intersect([
        RecommendedActionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Recommended actions to take to resolve an error in the <code>failureReasons</code> field.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeBotLocaleResponse' }),
)

export type DescribeBotLocaleResponse = v.InferOutput<typeof DescribeBotLocaleResponseSchema>

export const BotRecommendationStatusSchema = v.pipe(
  v.picklist([
    'Processing',
    'Deleting',
    'Deleted',
    'Downloading',
    'Updating',
    'Available',
    'Failed',
    'Stopping',
    'Stopped',
  ]),
  v.metadata({ ref: 'BotRecommendationStatus' }),
)

export type BotRecommendationStatus = v.InferOutput<typeof BotRecommendationStatusSchema>

export const ObjectPrefixSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^[\/]\?\+[a-zA-Z0-9!_.*'\(\)-]\+\(\/[a-zA-Z0-9!_.*'\(\)-]\+\)*$/),
    v.minCodePoints(1),
  ),
  v.metadata({ ref: 'ObjectPrefix' }),
)

export type ObjectPrefix = v.InferOutput<typeof ObjectPrefixSchema>

export const ObjectPrefixesSchema = v.pipe(
  v.pipe(v.array(ObjectPrefixSchema), v.minLength(1), v.maxLength(2)),
  v.metadata({ ref: 'ObjectPrefixes' }),
)

export type ObjectPrefixes = v.InferOutput<typeof ObjectPrefixesSchema>

export const PathFormatSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        objectPrefixes: v.intersect([
          ObjectPrefixesSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of Amazon S3 prefixes that points to sub-folders in the Amazon S3 bucket. Specify this list if you only want Lex to read the files under this set of sub-folders.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'The object that contains a path format that will be applied when Amazon Lex reads the transcript file in the bucket you provide. Specify this object if you only want Lex to read a subset of files in your Amazon S3 bucket.',
    ),
  ),
  v.metadata({ ref: 'PathFormat' }),
)

export type PathFormat = v.InferOutput<typeof PathFormatSchema>

export const TranscriptFormatSchema = v.pipe(
  v.literal('Lex'),
  v.metadata({ ref: 'TranscriptFormat' }),
)

export type TranscriptFormat = v.InferOutput<typeof TranscriptFormatSchema>

export const DateRangeFilterSchema = v.pipe(
  v.pipe(
    v.object({
      startDateTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('A timestamp indicating the start date for the date range filter.'),
        ),
      ]),
      endDateTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('A timestamp indicating the end date for the date range filter.'),
        ),
      ]),
    }),
    v.description(
      'The object used for specifying the data range that the customer wants Amazon Lex to read through in the input transcripts.',
    ),
  ),
  v.metadata({ ref: 'DateRangeFilter' }),
)

export type DateRangeFilter = v.InferOutput<typeof DateRangeFilterSchema>

export const LexTranscriptFilterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dateRangeFilter: v.intersect([
          DateRangeFilterSchema,
          v.pipe(
            v.any(),
            v.description(
              'The object that contains a date range filter that will be applied to the transcript. Specify this object if you want Amazon Lex to only read the files that are within the date range.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'The object that contains transcript filter details that are associated with a bot recommendation.',
    ),
  ),
  v.metadata({ ref: 'LexTranscriptFilter' }),
)

export type LexTranscriptFilter = v.InferOutput<typeof LexTranscriptFilterSchema>

export const TranscriptFilterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        lexTranscriptFilter: v.intersect([
          LexTranscriptFilterSchema,
          v.pipe(
            v.any(),
            v.description(
              'The object representing the filter that Amazon Lex will use to select the appropriate transcript when the transcript format is the Amazon Lex format.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'The object representing the filter that Amazon Lex will use to select the appropriate transcript.',
    ),
  ),
  v.metadata({ ref: 'TranscriptFilter' }),
)

export type TranscriptFilter = v.InferOutput<typeof TranscriptFilterSchema>

export const S3BucketTranscriptSourceSchema = v.pipe(
  v.pipe(
    v.object({
      s3BucketName: v.intersect([
        S3BucketNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the bucket containing the transcript and the associated metadata.',
          ),
        ),
      ]),
      pathFormat: v.optional(
        v.intersect([
          PathFormatSchema,
          v.pipe(
            v.any(),
            v.description(
              'The object that contains a path format that will be applied when Amazon Lex reads the transcript file in the bucket you provide. Specify this object if you only want Lex to read a subset of files in your Amazon S3 bucket.',
            ),
          ),
        ]),
      ),
      transcriptFormat: v.intersect([
        TranscriptFormatSchema,
        v.pipe(
          v.any(),
          v.description(
            'The format of the transcript content. Currently, Genie only supports the Amazon Lex transcript format.',
          ),
        ),
      ]),
      transcriptFilter: v.optional(
        v.intersect([
          TranscriptFilterSchema,
          v.pipe(
            v.any(),
            v.description(
              'The object that contains the filter which will be applied when Amazon Lex reads through the Amazon S3 bucket. Specify this object if you want Amazon Lex to read only a subset of the Amazon S3 bucket based on the filter you provide.',
            ),
          ),
        ]),
      ),
      kmsKeyArn: v.optional(
        v.intersect([
          KmsKeyArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The ARN of the KMS key that customer use to encrypt their Amazon S3 bucket. Only use this field if your bucket is encrypted using a customer managed KMS key.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'The object representing the Amazon S3 bucket containing the transcript, as well as the associated metadata.',
    ),
  ),
  v.metadata({ ref: 'S3BucketTranscriptSource' }),
)

export type S3BucketTranscriptSource = v.InferOutput<typeof S3BucketTranscriptSourceSchema>

export const TranscriptSourceSettingSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        s3BucketTranscriptSource: v.intersect([
          S3BucketTranscriptSourceSchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates the setting of the Amazon S3 bucket where the transcript is stored.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Indicates the setting of the location where the transcript is stored.'),
  ),
  v.metadata({ ref: 'TranscriptSourceSetting' }),
)

export type TranscriptSourceSetting = v.InferOutput<typeof TranscriptSourceSettingSchema>

export const FilePasswordSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1024)),
  v.metadata({ ref: 'FilePassword' }),
)

export type FilePassword = v.InferOutput<typeof FilePasswordSchema>

export const EncryptionSettingSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        kmsKeyArn: v.intersect([
          KmsKeyArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The KMS key ARN used to encrypt the metadata associated with the bot recommendation.',
            ),
          ),
        ]),
        botLocaleExportPassword: v.intersect([
          FilePasswordSchema,
          v.pipe(
            v.any(),
            v.description('The password used to encrypt the recommended bot recommendation file.'),
          ),
        ]),
        associatedTranscriptsPassword: v.intersect([
          FilePasswordSchema,
          v.pipe(
            v.any(),
            v.description('The password used to encrypt the associated transcript file.'),
          ),
        ]),
      }),
    ),
    v.description(
      'The object representing the passwords that were used to encrypt the data related to the bot recommendation, as well as the KMS key ARN used to encrypt the associated metadata.',
    ),
  ),
  v.metadata({ ref: 'EncryptionSetting' }),
)

export type EncryptionSetting = v.InferOutput<typeof EncryptionSettingSchema>

export const CountSchema = v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ ref: 'Count' }))

export type Count = v.InferOutput<typeof CountSchema>

export const IntentStatisticsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        discoveredIntentCount: v.intersect([
          CountSchema,
          v.pipe(
            v.any(),
            v.description(
              'The number of recommended intents associated with the bot recommendation.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'The object that contains the statistical summary of recommended intents associated with the bot recommendation.',
    ),
  ),
  v.metadata({ ref: 'IntentStatistics' }),
)

export type IntentStatistics = v.InferOutput<typeof IntentStatisticsSchema>

export const SlotTypeStatisticsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        discoveredSlotTypeCount: v.intersect([
          CountSchema,
          v.pipe(
            v.any(),
            v.description(
              'The number of recommended slot types associated with the bot recommendation.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'The object that contains the statistical summary of the recommended slot type associated with the bot recommendation.',
    ),
  ),
  v.metadata({ ref: 'SlotTypeStatistics' }),
)

export type SlotTypeStatistics = v.InferOutput<typeof SlotTypeStatisticsSchema>

export const BotRecommendationResultStatisticsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        intents: v.intersect([
          IntentStatisticsSchema,
          v.pipe(
            v.any(),
            v.description(
              'Statistical information about about the intents associated with the bot recommendation results.',
            ),
          ),
        ]),
        slotTypes: v.intersect([
          SlotTypeStatisticsSchema,
          v.pipe(
            v.any(),
            v.description(
              'Statistical information about the slot types associated with the bot recommendation results.',
            ),
          ),
        ]),
      }),
    ),
    v.description('A statistical summary of the bot recommendation results.'),
  ),
  v.metadata({ ref: 'BotRecommendationResultStatistics' }),
)

export type BotRecommendationResultStatistics = v.InferOutput<
  typeof BotRecommendationResultStatisticsSchema
>

export const BotRecommendationResultsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        botLocaleExportUrl: v.intersect([
          PresignedS3UrlSchema,
          v.pipe(
            v.any(),
            v.description('The presigned URL link of the recommended bot definition.'),
          ),
        ]),
        associatedTranscriptsUrl: v.intersect([
          PresignedS3UrlSchema,
          v.pipe(v.any(), v.description('The presigned url link of the associated transcript.')),
        ]),
        statistics: v.intersect([
          BotRecommendationResultStatisticsSchema,
          v.pipe(
            v.any(),
            v.description('The statistical summary of the bot recommendation results.'),
          ),
        ]),
      }),
    ),
    v.description(
      'The object representing the URL of the bot definition, the URL of the associated transcript, and a statistical summary of the bot recommendation results.',
    ),
  ),
  v.metadata({ ref: 'BotRecommendationResults' }),
)

export type BotRecommendationResults = v.InferOutput<typeof BotRecommendationResultsSchema>

export const DescribeBotRecommendationResponseSchema = v.pipe(
  v.partial(
    v.object({
      botId: v.intersect([
        IdSchema,
        v.pipe(
          v.any(),
          v.description('The identifier of the bot associated with the bot recommendation.'),
        ),
      ]),
      botVersion: v.intersect([
        DraftBotVersionSchema,
        v.pipe(
          v.any(),
          v.description('The version of the bot associated with the bot recommendation.'),
        ),
      ]),
      localeId: v.intersect([
        LocaleIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier of the language and locale of the bot recommendation to describe.',
          ),
        ),
      ]),
      botRecommendationStatus: v.intersect([
        BotRecommendationStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The status of the bot recommendation. If the status is Failed, then the reasons for the failure are listed in the failureReasons field. ',
          ),
        ),
      ]),
      botRecommendationId: v.intersect([
        IdSchema,
        v.pipe(v.any(), v.description('The identifier of the bot recommendation being described.')),
      ]),
      failureReasons: v.intersect([
        FailureReasonsSchema,
        v.pipe(
          v.any(),
          v.description('If botRecommendationStatus is Failed, Amazon Lex explains why.'),
        ),
      ]),
      creationDateTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The date and time that the bot recommendation was created.'),
        ),
      ]),
      lastUpdatedDateTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The date and time that the bot recommendation was last updated.'),
        ),
      ]),
      transcriptSourceSetting: v.intersect([
        TranscriptSourceSettingSchema,
        v.pipe(
          v.any(),
          v.description(
            'The object representing the Amazon S3 bucket containing the transcript, as well as the associated metadata.',
          ),
        ),
      ]),
      encryptionSetting: v.intersect([
        EncryptionSettingSchema,
        v.pipe(
          v.any(),
          v.description(
            'The object representing the passwords that were used to encrypt the data related to the bot recommendation results, as well as the KMS key ARN used to encrypt the associated metadata.',
          ),
        ),
      ]),
      botRecommendationResults: v.intersect([
        BotRecommendationResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The object representing the URL of the bot definition, the URL of the associated transcript and a statistical summary of the bot recommendation results.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeBotRecommendationResponse' }),
)

export type DescribeBotRecommendationResponse = v.InferOutput<
  typeof DescribeBotRecommendationResponseSchema
>

export const DescribeBotVersionResponseSchema = v.pipe(
  v.partial(
    v.object({
      botId: v.intersect([
        IdSchema,
        v.pipe(v.any(), v.description('The identifier of the bot that contains the version.')),
      ]),
      botName: v.intersect([
        NameSchema,
        v.pipe(v.any(), v.description('The name of the bot that contains the version.')),
      ]),
      botVersion: v.intersect([
        NumericalBotVersionSchema,
        v.pipe(v.any(), v.description('The version of the bot that was described.')),
      ]),
      description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('The description specified for the bot.')),
      ]),
      roleArn: v.intersect([
        RoleArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of an IAM role that has permission to access the bot version.',
          ),
        ),
      ]),
      dataPrivacy: v.intersect([
        DataPrivacySchema,
        v.pipe(v.any(), v.description('Data privacy settings for the bot version.')),
      ]),
      idleSessionTTLInSeconds: v.intersect([
        SessionTTLSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of seconds that a session with the bot remains active before it is discarded by Amazon Lex.',
          ),
        ),
      ]),
      botStatus: v.intersect([
        BotStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The current status of the bot. When the status is <code>Available</code>, the bot version is ready for use.',
          ),
        ),
      ]),
      failureReasons: v.intersect([
        FailureReasonsSchema,
        v.pipe(
          v.any(),
          v.description(
            "If the <code>botStatus</code> is <code>Failed</code>, this contains a list of reasons that the version couldn't be built.",
          ),
        ),
      ]),
      creationDateTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('A timestamp of the date and time that the bot version was created.'),
        ),
      ]),
      parentBotNetworks: v.intersect([
        ParentBotNetworksSchema,
        v.pipe(
          v.any(),
          v.description('A list of the networks to which the bot version you described belongs.'),
        ),
      ]),
      botType: v.intersect([
        BotTypeSchema,
        v.pipe(v.any(), v.description('The type of the bot in the version that was described.')),
      ]),
      botMembers: v.intersect([
        BotMembersSchema,
        v.pipe(
          v.any(),
          v.description('The members of bot network in the version that was described.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeBotVersionResponse' }),
)

export type DescribeBotVersionResponse = v.InferOutput<typeof DescribeBotVersionResponseSchema>

export const DescribeCustomVocabularyMetadataResponseSchema = v.pipe(
  v.partial(
    v.object({
      botId: v.intersect([
        IdSchema,
        v.pipe(
          v.any(),
          v.description('The identifier of the bot that contains the custom vocabulary.'),
        ),
      ]),
      botVersion: v.intersect([
        BotVersionSchema,
        v.pipe(
          v.any(),
          v.description('The version of the bot that contains the custom vocabulary to describe.'),
        ),
      ]),
      localeId: v.intersect([
        LocaleIdSchema,
        v.pipe(
          v.any(),
          v.description('The locale that contains the custom vocabulary to describe.'),
        ),
      ]),
      customVocabularyStatus: v.intersect([
        CustomVocabularyStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The status of the custom vocabulary. If the status is <code>Ready</code> the custom vocabulary is ready to use.',
          ),
        ),
      ]),
      creationDateTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The date and time that the custom vocabulary was created.')),
      ]),
      lastUpdatedDateTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The date and time that the custom vocabulary was last updated.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeCustomVocabularyMetadataResponse' }),
)

export type DescribeCustomVocabularyMetadataResponse = v.InferOutput<
  typeof DescribeCustomVocabularyMetadataResponseSchema
>

export const DescribeExportResponseSchema = v.pipe(
  v.partial(
    v.object({
      exportId: v.intersect([
        IdSchema,
        v.pipe(v.any(), v.description('The unique identifier of the described export.')),
      ]),
      resourceSpecification: v.intersect([
        ExportResourceSpecificationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The bot, bot ID, and optional locale ID of the exported bot or bot locale.',
          ),
        ),
      ]),
      fileFormat: v.intersect([
        ImportExportFileFormatSchema,
        v.pipe(
          v.any(),
          v.description('The file format used in the files that describe the resource. '),
        ),
      ]),
      exportStatus: v.intersect([
        ExportStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The status of the export. When the status is <code>Complete</code> the export archive file is available for download.',
          ),
        ),
      ]),
      failureReasons: v.intersect([
        FailureReasonsSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the <code>exportStatus</code> is failed, contains one or more reasons why the export could not be completed.',
          ),
        ),
      ]),
      downloadUrl: v.intersect([
        PresignedS3UrlSchema,
        v.pipe(
          v.any(),
          v.description(
            'A pre-signed S3 URL that points to the bot or bot locale archive. The URL is only available for 5 minutes after calling the <code>DescribeExport</code> operation.',
          ),
        ),
      ]),
      creationDateTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The date and time that the export was created.')),
      ]),
      lastUpdatedDateTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The last date and time that the export was updated.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeExportResponse' }),
)

export type DescribeExportResponse = v.InferOutput<typeof DescribeExportResponseSchema>

export const BotImportSpecificationSchema = v.pipe(
  v.pipe(
    v.object({
      botName: v.intersect([
        NameSchema,
        v.pipe(v.any(), v.description('The name that Amazon Lex should use for the bot.')),
      ]),
      roleArn: v.intersect([
        RoleArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the IAM role used to build and run the bot.',
          ),
        ),
      ]),
      dataPrivacy: DataPrivacySchema,
      idleSessionTTLInSeconds: v.optional(
        v.intersect([
          SessionTTLSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The time, in seconds, that Amazon Lex should keep information about a user's conversation with the bot. </p> <p>A user interaction remains active for the amount of time specified. If no conversation occurs during this time, the session expires and Amazon Lex deletes any data provided before the timeout.</p> <p>You can specify between 60 (1 minute) and 86,400 (24 hours) seconds.</p>",
            ),
          ),
        ]),
      ),
      botTags: v.optional(
        v.intersect([
          TagMapSchema,
          v.pipe(
            v.any(),
            v.description(
              "A list of tags to add to the bot. You can only add tags when you import a bot. You can't use the <code>UpdateBot</code> operation to update tags. To update tags, use the <code>TagResource</code> operation.",
            ),
          ),
        ]),
      ),
      testBotAliasTags: v.optional(
        v.intersect([
          TagMapSchema,
          v.pipe(
            v.any(),
            v.description(
              "A list of tags to add to the test alias for a bot. You can only add tags when you import a bot. You can't use the <code>UpdateAlias</code> operation to update tags. To update tags on the test alias, use the <code>TagResource</code> operation.",
            ),
          ),
        ]),
      ),
    }),
    v.description('Provides the bot parameters required for importing a bot.'),
  ),
  v.metadata({ ref: 'BotImportSpecification' }),
)

export type BotImportSpecification = v.InferOutput<typeof BotImportSpecificationSchema>

export const BotLocaleImportSpecificationSchema = v.pipe(
  v.pipe(
    v.object({
      botId: v.intersect([
        IdSchema,
        v.pipe(v.any(), v.description('The identifier of the bot to import the locale to.')),
      ]),
      botVersion: v.intersect([
        DraftBotVersionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The version of the bot to import the locale to. This can only be the <code>DRAFT</code> version of the bot.',
          ),
        ),
      ]),
      localeId: v.intersect([
        LocaleIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier of the language and locale that the bot will be used in. The string must match one of the supported locales. All of the intents, slot types, and slots used in the bot must have the same locale. For more information, see <a href="https://docs.aws.amazon.com/lexv2/latest/dg/how-languages.html">Supported languages</a>.',
          ),
        ),
      ]),
      nluIntentConfidenceThreshold: v.optional(
        v.intersect([
          ConfidenceThresholdSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Determines the threshold where Amazon Lex will insert the <code>AMAZON.FallbackIntent</code>, <code>AMAZON.KendraSearchIntent</code>, or both when returning alternative intents. <code>AMAZON.FallbackIntent</code> and <code>AMAZON.KendraSearchIntent</code> are only inserted if they are configured for the bot. </p> <p>For example, suppose a bot is configured with the confidence threshold of 0.80 and the <code>AMAZON.FallbackIntent</code>. Amazon Lex returns three alternative intents with the following confidence scores: IntentA (0.70), IntentB (0.60), IntentC (0.50). The response from the <code>PostText</code> operation would be:</p> <ul> <li> <p> <code>AMAZON.FallbackIntent</code> </p> </li> <li> <p> <code>IntentA</code> </p> </li> <li> <p> <code>IntentB</code> </p> </li> <li> <p> <code>IntentC</code> </p> </li> </ul>',
            ),
          ),
        ]),
      ),
      voiceSettings: v.optional(VoiceSettingsSchema),
    }),
    v.description('Provides the bot locale parameters required for importing a bot locale.'),
  ),
  v.metadata({ ref: 'BotLocaleImportSpecification' }),
)

export type BotLocaleImportSpecification = v.InferOutput<typeof BotLocaleImportSpecificationSchema>

export const CustomVocabularyImportSpecificationSchema = v.pipe(
  v.pipe(
    v.object({
      botId: v.intersect([
        IdSchema,
        v.pipe(
          v.any(),
          v.description('The identifier of the bot to import the custom vocabulary to.'),
        ),
      ]),
      botVersion: v.intersect([
        DraftBotVersionSchema,
        v.pipe(
          v.any(),
          v.description('The version of the bot to import the custom vocabulary to.'),
        ),
      ]),
      localeId: v.intersect([
        LocaleIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier of the local to import the custom vocabulary to. The value must be <code>en_GB</code>.',
          ),
        ),
      ]),
    }),
    v.description('Provides the parameters required for importing a custom vocabulary.'),
  ),
  v.metadata({ ref: 'CustomVocabularyImportSpecification' }),
)

export type CustomVocabularyImportSpecification = v.InferOutput<
  typeof CustomVocabularyImportSpecificationSchema
>

export const ImportResourceSpecificationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        botImportSpecification: v.intersect([
          BotImportSpecificationSchema,
          v.pipe(v.any(), v.description('Parameters for importing a bot.')),
        ]),
        botLocaleImportSpecification: v.intersect([
          BotLocaleImportSpecificationSchema,
          v.pipe(v.any(), v.description('Parameters for importing a bot locale.')),
        ]),
        customVocabularyImportSpecification: CustomVocabularyImportSpecificationSchema,
      }),
    ),
    v.description(
      'Provides information about the bot or bot locale that you want to import. You can specify the <code>botImportSpecification</code> or the <code>botLocaleImportSpecification</code>, but not both.',
    ),
  ),
  v.metadata({ ref: 'ImportResourceSpecification' }),
)

export type ImportResourceSpecification = v.InferOutput<typeof ImportResourceSpecificationSchema>

export const ImportedResourceIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^([0-9a-zA-Z_])+$/), v.minCodePoints(5), v.maxCodePoints(10)),
  v.metadata({ ref: 'ImportedResourceId' }),
)

export type ImportedResourceId = v.InferOutput<typeof ImportedResourceIdSchema>

export const MergeStrategySchema = v.pipe(
  v.picklist(['Overwrite', 'FailOnConflict', 'Append']),
  v.metadata({ ref: 'MergeStrategy' }),
)

export type MergeStrategy = v.InferOutput<typeof MergeStrategySchema>

export const DescribeImportResponseSchema = v.pipe(
  v.partial(
    v.object({
      importId: v.intersect([
        IdSchema,
        v.pipe(v.any(), v.description('The unique identifier of the described import.')),
      ]),
      resourceSpecification: v.intersect([
        ImportResourceSpecificationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The specifications of the imported bot, bot locale, or custom vocabulary.',
          ),
        ),
      ]),
      importedResourceId: v.intersect([
        ImportedResourceIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique identifier that Amazon Lex assigned to the resource created by the import.',
          ),
        ),
      ]),
      importedResourceName: v.intersect([
        NameSchema,
        v.pipe(v.any(), v.description('The name of the imported resource.')),
      ]),
      mergeStrategy: v.intersect([
        MergeStrategySchema,
        v.pipe(
          v.any(),
          v.description(
            'The strategy used when there was a name conflict between the imported resource and an existing resource. When the merge strategy is <code>FailOnConflict</code> existing resources are not overwritten and the import fails.',
          ),
        ),
      ]),
      importStatus: v.intersect([
        ImportStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The status of the import process. When the status is <code>Completed</code> the resource is imported and ready for use.',
          ),
        ),
      ]),
      failureReasons: v.intersect([
        FailureReasonsSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the <code>importStatus</code> field is <code>Failed</code>, this provides one or more reasons for the failure.',
          ),
        ),
      ]),
      creationDateTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The date and time that the import was created.')),
      ]),
      lastUpdatedDateTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The date and time that the import was last updated.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeImportResponse' }),
)

export type DescribeImportResponse = v.InferOutput<typeof DescribeImportResponseSchema>

export const PriorityValueSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
  v.metadata({ ref: 'PriorityValue' }),
)

export type PriorityValue = v.InferOutput<typeof PriorityValueSchema>

export const SlotPrioritySchema = v.pipe(
  v.pipe(
    v.object({
      priority: v.intersect([
        PriorityValueSchema,
        v.pipe(v.any(), v.description('The priority that a slot should be elicited.')),
      ]),
      slotId: v.intersect([
        IdSchema,
        v.pipe(v.any(), v.description('The unique identifier of the slot.')),
      ]),
    }),
    v.description(
      'Sets the priority that Amazon Lex should use when eliciting slot values from a user.',
    ),
  ),
  v.metadata({ ref: 'SlotPriority' }),
)

export type SlotPriority = v.InferOutput<typeof SlotPrioritySchema>

export const SlotPrioritiesListSchema = v.pipe(
  v.array(SlotPrioritySchema),
  v.metadata({ ref: 'SlotPrioritiesList' }),
)

export type SlotPrioritiesList = v.InferOutput<typeof SlotPrioritiesListSchema>

export const DescribeIntentResponseSchema = v.pipe(
  v.partial(
    v.object({
      intentId: v.intersect([
        IdSchema,
        v.pipe(
          v.any(),
          v.description('The unique identifier assigned to the intent when it was created.'),
        ),
      ]),
      intentName: v.intersect([
        NameSchema,
        v.pipe(v.any(), v.description('The name specified for the intent.')),
      ]),
      description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('The description of the intent.')),
      ]),
      parentIntentSignature: v.intersect([
        IntentSignatureSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier of the built-in intent that this intent is derived from, if any.',
          ),
        ),
      ]),
      sampleUtterances: v.intersect([
        SampleUtterancesListSchema,
        v.pipe(v.any(), v.description('User utterances that trigger this intent.')),
      ]),
      dialogCodeHook: v.intersect([
        DialogCodeHookSettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Lambda function called during each turn of a conversation with the intent.',
          ),
        ),
      ]),
      fulfillmentCodeHook: v.intersect([
        FulfillmentCodeHookSettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Lambda function called when the intent is complete and ready for fulfillment.',
          ),
        ),
      ]),
      slotPriorities: v.intersect([
        SlotPrioritiesListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The list that determines the priority that slots should be elicited from the user.',
          ),
        ),
      ]),
      intentConfirmationSetting: v.intersect([
        IntentConfirmationSettingSchema,
        v.pipe(
          v.any(),
          v.description(
            'Prompts that Amazon Lex sends to the user to confirm completion of an intent.',
          ),
        ),
      ]),
      intentClosingSetting: v.intersect([
        IntentClosingSettingSchema,
        v.pipe(
          v.any(),
          v.description('The response that Amazon Lex sends to when the intent is closed.'),
        ),
      ]),
      inputContexts: v.intersect([
        InputContextsListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of contexts that must be active for the intent to be considered for sending to the user.',
          ),
        ),
      ]),
      outputContexts: v.intersect([
        OutputContextsListSchema,
        v.pipe(
          v.any(),
          v.description('A list of contexts that are activated when the intent is fulfilled.'),
        ),
      ]),
      kendraConfiguration: v.intersect([
        KendraConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Configuration information required to use the <code>AMAZON.KendraSearchIntent</code> intent.',
          ),
        ),
      ]),
      botId: v.intersect([
        IdSchema,
        v.pipe(v.any(), v.description('The identifier of the bot associated with the intent.')),
      ]),
      botVersion: v.intersect([
        DraftBotVersionSchema,
        v.pipe(v.any(), v.description('The version of the bot associated with the intent.')),
      ]),
      localeId: v.intersect([
        LocaleIdSchema,
        v.pipe(v.any(), v.description('The language and locale specified for the intent.')),
      ]),
      creationDateTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('A timestamp of the date and time that the intent was created.'),
        ),
      ]),
      lastUpdatedDateTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('A timestamp of the date and time that the intent was last updated.'),
        ),
      ]),
      initialResponseSetting: v.intersect([
        InitialResponseSettingSchema,
        v.pipe(v.any(), v.description('<p/>')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeIntentResponse' }),
)

export type DescribeIntentResponse = v.InferOutput<typeof DescribeIntentResponseSchema>

export const PolicySchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(2)),
  v.metadata({ ref: 'Policy' }),
)

export type Policy = v.InferOutput<typeof PolicySchema>

export const DescribeResourcePolicyResponseSchema = v.pipe(
  v.partial(
    v.object({
      resourceArn: v.intersect([
        AmazonResourceNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the bot or bot alias that the resource policy is attached to.',
          ),
        ),
      ]),
      policy: v.intersect([
        PolicySchema,
        v.pipe(
          v.any(),
          v.description(
            'The JSON structure that contains the resource policy. For more information about the contents of a JSON policy document, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies.html"> IAM JSON policy reference </a>.',
          ),
        ),
      ]),
      revisionId: v.intersect([
        RevisionIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The current revision of the resource policy. Use the revision ID to make sure that you are updating the most current version of a resource policy when you add a policy statement to a resource, delete a resource, or update a resource.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeResourcePolicyResponse' }),
)

export type DescribeResourcePolicyResponse = v.InferOutput<
  typeof DescribeResourcePolicyResponseSchema
>

export const DescribeSlotResponseSchema = v.pipe(
  v.partial(
    v.object({
      slotId: v.intersect([
        IdSchema,
        v.pipe(v.any(), v.description('The unique identifier generated for the slot.')),
      ]),
      slotName: v.intersect([
        NameSchema,
        v.pipe(v.any(), v.description('The name specified for the slot.')),
      ]),
      description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('The description specified for the slot.')),
      ]),
      slotTypeId: v.intersect([
        BuiltInOrCustomSlotTypeIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier of the slot type that determines the values entered into the slot.',
          ),
        ),
      ]),
      valueElicitationSetting: v.intersect([
        SlotValueElicitationSettingSchema,
        v.pipe(
          v.any(),
          v.description('Prompts that Amazon Lex uses to elicit a value for the slot.'),
        ),
      ]),
      obfuscationSetting: v.intersect([
        ObfuscationSettingSchema,
        v.pipe(
          v.any(),
          v.description(
            'Whether slot values are shown in Amazon CloudWatch logs. If the value is <code>None</code>, the actual value of the slot is shown in logs.',
          ),
        ),
      ]),
      botId: v.intersect([
        IdSchema,
        v.pipe(v.any(), v.description('The identifier of the bot associated with the slot.')),
      ]),
      botVersion: v.intersect([
        BotVersionSchema,
        v.pipe(v.any(), v.description('The version of the bot associated with the slot.')),
      ]),
      localeId: v.intersect([
        LocaleIdSchema,
        v.pipe(v.any(), v.description('The language and locale specified for the slot.')),
      ]),
      intentId: v.intersect([
        IdSchema,
        v.pipe(v.any(), v.description('The identifier of the intent associated with the slot.')),
      ]),
      creationDateTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('A timestamp of the date and time that the slot was created.'),
        ),
      ]),
      lastUpdatedDateTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('A timestamp of the date and time that the slot was last updated.'),
        ),
      ]),
      multipleValuesSetting: v.intersect([
        MultipleValuesSettingSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Indicates whether the slot accepts multiple values in a single utterance.</p> <p>If the <code>multipleValuesSetting</code> is not set, the default value is <code>false</code>.</p>',
          ),
        ),
      ]),
      subSlotSetting: v.intersect([
        SubSlotSettingSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifications for the constituent sub slots and the expression for the composite slot.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeSlotResponse' }),
)

export type DescribeSlotResponse = v.InferOutput<typeof DescribeSlotResponseSchema>

export const DescribeSlotTypeResponseSchema = v.pipe(
  v.partial(
    v.object({
      slotTypeId: v.intersect([
        IdSchema,
        v.pipe(v.any(), v.description('The unique identifier for the slot type.')),
      ]),
      slotTypeName: v.intersect([
        NameSchema,
        v.pipe(v.any(), v.description('The name specified for the slot type.')),
      ]),
      description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('The description specified for the slot type.')),
      ]),
      slotTypeValues: v.intersect([
        SlotTypeValuesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The values that the slot type can take. Includes any synonyms for the slot type values.',
          ),
        ),
      ]),
      valueSelectionSetting: v.intersect([
        SlotValueSelectionSettingSchema,
        v.pipe(
          v.any(),
          v.description(
            'The strategy that Amazon Lex uses to choose a value from a list of possible values.',
          ),
        ),
      ]),
      parentSlotTypeSignature: v.intersect([
        SlotTypeSignatureSchema,
        v.pipe(
          v.any(),
          v.description('The built in slot type used as a parent to this slot type.'),
        ),
      ]),
      botId: v.intersect([
        IdSchema,
        v.pipe(v.any(), v.description('The identifier of the bot associated with the slot type.')),
      ]),
      botVersion: v.intersect([
        BotVersionSchema,
        v.pipe(v.any(), v.description('The version of the bot associated with the slot type.')),
      ]),
      localeId: v.intersect([
        LocaleIdSchema,
        v.pipe(v.any(), v.description('The language and locale specified for the slot type.')),
      ]),
      creationDateTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('A timestamp of the date and time that the slot type was created.'),
        ),
      ]),
      lastUpdatedDateTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('A timestamp of the date and time that the slot type was last updated.'),
        ),
      ]),
      externalSourceSetting: ExternalSourceSettingSchema,
      compositeSlotTypeSetting: v.intersect([
        CompositeSlotTypeSettingSchema,
        v.pipe(v.any(), v.description('Specifications for a composite slot type.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeSlotTypeResponse' }),
)

export type DescribeSlotTypeResponse = v.InferOutput<typeof DescribeSlotTypeResponseSchema>

export const TimeDimensionSchema = v.pipe(
  v.picklist(['Hours', 'Days', 'Weeks']),
  v.metadata({ ref: 'TimeDimension' }),
)

export type TimeDimension = v.InferOutput<typeof TimeDimensionSchema>

export const TimeValueSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(24)),
  v.metadata({ ref: 'TimeValue' }),
)

export type TimeValue = v.InferOutput<typeof TimeValueSchema>

export const RelativeAggregationDurationSchema = v.pipe(
  v.pipe(
    v.object({
      timeDimension: v.intersect([
        TimeDimensionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of time period that the <code>timeValue</code> field represents. ',
          ),
        ),
      ]),
      timeValue: v.intersect([
        TimeValueSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The period of the time window to gather statistics for. The valid value depends on the setting of the <code>timeDimension</code> field.</p> <ul> <li> <p> <code>Hours</code> - 1/3/6/12/24</p> </li> <li> <p> <code>Days</code> - 3</p> </li> <li> <p> <code>Weeks</code> - 1/2</p> </li> </ul>',
          ),
        ),
      ]),
    }),
    v.description(
      '<p>Specifies the time window that utterance statistics are returned for. The time window is always relative to the last time that the that utterances were aggregated. For example, if the <code>ListAggregatedUtterances</code> operation is called at 1600, the time window is set to 1 hour, and the last refresh time was 1530, only utterances made between 1430 and 1530 are returned.</p> <p>You can choose the time window that statistics should be returned for.</p> <ul> <li> <p> <b>Hours</b> - You can request utterance statistics for 1, 3, 6, 12, or 24 hour time windows. Statistics are refreshed every half hour for 1 hour time windows, and hourly for the other time windows.</p> </li> <li> <p> <b>Days</b> - You can request utterance statistics for 3 days. Statistics are refreshed every 6 hours.</p> </li> <li> <p> <b>Weeks</b> - You can see statistics for one or two weeks. Statistics are refreshed every 12 hours for one week time windows, and once per day for two week time windows.</p> </li> </ul>',
    ),
  ),
  v.metadata({ ref: 'RelativeAggregationDuration' }),
)

export type RelativeAggregationDuration = v.InferOutput<typeof RelativeAggregationDurationSchema>

export const UtteranceAggregationDurationSchema = v.pipe(
  v.pipe(
    v.object({
      relativeAggregationDuration: v.intersect([
        RelativeAggregationDurationSchema,
        v.pipe(v.any(), v.description('The desired time window for aggregating utterances. ')),
      ]),
    }),
    v.description(
      'Provides parameters for setting the time window and duration for aggregating utterance data.',
    ),
  ),
  v.metadata({ ref: 'UtteranceAggregationDuration' }),
)

export type UtteranceAggregationDuration = v.InferOutput<typeof UtteranceAggregationDurationSchema>

export const HitCountSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'HitCount' }),
)

export type HitCount = v.InferOutput<typeof HitCountSchema>

export const MissedCountSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'MissedCount' }),
)

export type MissedCount = v.InferOutput<typeof MissedCountSchema>

export const AggregatedUtterancesSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        utterance: v.intersect([
          UtteranceSchema,
          v.pipe(
            v.any(),
            v.description(
              'The text of the utterance. If the utterance was used with the <code>RecognizeUtterance</code> operation, the text is the transcription of the audio utterance.',
            ),
          ),
        ]),
        hitCount: v.intersect([
          HitCountSchema,
          v.pipe(
            v.any(),
            v.description(
              'The number of times that the utterance was detected by Amazon Lex during the time period. When an utterance is detected, it activates an intent or a slot.',
            ),
          ),
        ]),
        missedCount: v.intersect([
          MissedCountSchema,
          v.pipe(
            v.any(),
            v.description(
              "The number of times that the utterance was missed by Amazon Lex An utterance is missed when it doesn't activate an intent or slot.",
            ),
          ),
        ]),
        utteranceFirstRecordedInAggregationDuration: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The date and time that the utterance was first recorded in the time window for aggregation. An utterance may have been sent to Amazon Lex before that time, but only utterances within the time window are counted.',
            ),
          ),
        ]),
        utteranceLastRecordedInAggregationDuration: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The last date and time that an utterance was recorded in the time window for aggregation. An utterance may be sent to Amazon Lex after that time, but only utterances within the time window are counted.',
            ),
          ),
        ]),
        containsDataFromDeletedResources: v.intersect([
          BoxedBooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'Aggregated utterance data may contain utterances from versions of your bot that have since been deleted. When the aggregated contains this kind of data, this field is set to true.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Provides summary information for aggregated utterances. The <code>ListAggregatedUtterances</code> operations combines all instances of the same utterance into a single aggregated summary.',
    ),
  ),
  v.metadata({ ref: 'AggregatedUtterancesSummary' }),
)

export type AggregatedUtterancesSummary = v.InferOutput<typeof AggregatedUtterancesSummarySchema>

export const AggregatedUtterancesSummaryListSchema = v.pipe(
  v.array(AggregatedUtterancesSummarySchema),
  v.metadata({ ref: 'AggregatedUtterancesSummaryList' }),
)

export type AggregatedUtterancesSummaryList = v.InferOutput<
  typeof AggregatedUtterancesSummaryListSchema
>

export const NextTokenSchema = v.pipe(v.string(), v.metadata({ ref: 'NextToken' }))

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const ListAggregatedUtterancesResponseSchema = v.pipe(
  v.partial(
    v.object({
      botId: v.intersect([
        IdSchema,
        v.pipe(v.any(), v.description('The identifier of the bot that contains the utterances.')),
      ]),
      botAliasId: v.intersect([
        BotAliasIdSchema,
        v.pipe(
          v.any(),
          v.description(
            "The identifier of the bot alias that contains the utterances. If you specified the bot version, the bot alias ID isn't returned.",
          ),
        ),
      ]),
      botVersion: v.intersect([
        BotVersionSchema,
        v.pipe(
          v.any(),
          v.description(
            "The identifier of the bot version that contains the utterances. If you specified the bot alias, the bot version isn't returned.",
          ),
        ),
      ]),
      localeId: v.intersect([
        LocaleIdSchema,
        v.pipe(
          v.any(),
          v.description('The identifier of the language and locale that the utterances are in.'),
        ),
      ]),
      aggregationDuration: v.intersect([
        UtteranceAggregationDurationSchema,
        v.pipe(v.any(), v.description('The time period used to aggregate the utterance data.')),
      ]),
      aggregationWindowStartTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time that the aggregation window begins. Only data collected after this time is returned in the results.',
          ),
        ),
      ]),
      aggregationWindowEndTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time that the aggregation window ends. Only data collected between the start time and the end time are returned in the results. ',
          ),
        ),
      ]),
      aggregationLastRefreshedDateTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The last date and time that the aggregated data was collected. The time period depends on the length of the aggregation window.</p> <ul> <li> <p> <b>Hours</b> - for 1 hour time window, every half hour; otherwise every hour.</p> </li> <li> <p> <b>Days</b> - every 6 hours</p> </li> <li> <p> <b>Weeks</b> - for a one week time window, every 12 hours; otherwise, every day</p> </li> </ul>',
          ),
        ),
      ]),
      aggregatedUtterancesSummaries: v.intersect([
        AggregatedUtterancesSummaryListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Summaries of the aggregated utterance data. Each response contains information about the number of times that the utterance was seen during the time period, whether it was detected or missed, and when it was seen during the time period.',
          ),
        ),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token that indicates whether there are more results to return in a response to the <code>ListAggregatedUtterances</code> operation. If the <code>nextToken</code> field is present, you send the contents as the <code>nextToken</code> parameter of a <code>ListAggregatedUtterances</code> operation request to get the next page of results.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListAggregatedUtterancesResponse' }),
)

export type ListAggregatedUtterancesResponse = v.InferOutput<
  typeof ListAggregatedUtterancesResponseSchema
>

export const AggregatedUtterancesSortAttributeSchema = v.pipe(
  v.picklist(['HitCount', 'MissedCount']),
  v.metadata({ ref: 'AggregatedUtterancesSortAttribute' }),
)

export type AggregatedUtterancesSortAttribute = v.InferOutput<
  typeof AggregatedUtterancesSortAttributeSchema
>

export const SortOrderSchema = v.pipe(
  v.picklist(['Ascending', 'Descending']),
  v.metadata({ ref: 'SortOrder' }),
)

export type SortOrder = v.InferOutput<typeof SortOrderSchema>

export const AggregatedUtterancesFilterNameSchema = v.pipe(
  v.literal('Utterance'),
  v.metadata({ ref: 'AggregatedUtterancesFilterName' }),
)

export type AggregatedUtterancesFilterName = v.InferOutput<
  typeof AggregatedUtterancesFilterNameSchema
>

export const FilterValueSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[0-9a-zA-Z_()\s-]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
  v.metadata({ ref: 'FilterValue' }),
)

export type FilterValue = v.InferOutput<typeof FilterValueSchema>

export const FilterValuesSchema = v.pipe(
  v.pipe(v.array(FilterValueSchema), v.length(1)),
  v.metadata({ ref: 'FilterValues' }),
)

export type FilterValues = v.InferOutput<typeof FilterValuesSchema>

export const AggregatedUtterancesFilterOperatorSchema = v.pipe(
  v.picklist(['CO', 'EQ']),
  v.metadata({ ref: 'AggregatedUtterancesFilterOperator' }),
)

export type AggregatedUtterancesFilterOperator = v.InferOutput<
  typeof AggregatedUtterancesFilterOperatorSchema
>

export const AggregatedUtterancesFilterSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.intersect([
        AggregatedUtterancesFilterNameSchema,
        v.pipe(v.any(), v.description('The name of the field to filter the utterance list.')),
      ]),
      values: v.intersect([
        FilterValuesSchema,
        v.pipe(v.any(), v.description('The value to use for filtering the list of bots.')),
      ]),
      operator: v.intersect([
        AggregatedUtterancesFilterOperatorSchema,
        v.pipe(
          v.any(),
          v.description(
            'The operator to use for the filter. Specify <code>EQ</code> when the <code>ListAggregatedUtterances</code> operation should return only utterances that equal the specified value. Specify <code>CO</code> when the <code>ListAggregatedUtterances</code> operation should return utterances that contain the specified value.',
          ),
        ),
      ]),
    }),
    v.description(
      'Filters responses returned by the <code>ListAggregatedUtterances</code> operation.',
    ),
  ),
  v.metadata({ ref: 'AggregatedUtterancesFilter' }),
)

export type AggregatedUtterancesFilter = v.InferOutput<typeof AggregatedUtterancesFilterSchema>

export const BotAliasSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        botAliasId: v.intersect([
          BotAliasIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The unique identifier assigned to the bot alias. You can use this ID to get detailed information about the alias using the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_DescribeBotAlias.html">DescribeBotAlias</a> operation.',
            ),
          ),
        ]),
        botAliasName: v.intersect([
          NameSchema,
          v.pipe(v.any(), v.description('The name of the bot alias.')),
        ]),
        description: v.intersect([
          DescriptionSchema,
          v.pipe(v.any(), v.description('The description of the bot alias.')),
        ]),
        botVersion: v.intersect([
          BotVersionSchema,
          v.pipe(v.any(), v.description('The version of the bot that the bot alias references.')),
        ]),
        botAliasStatus: v.intersect([
          BotAliasStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              'The current state of the bot alias. If the status is <code>Available</code>, the alias is ready for use.',
            ),
          ),
        ]),
        creationDateTime: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description('A timestamp of the date and time that the bot alias was created.'),
          ),
        ]),
        lastUpdatedDateTime: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description('A timestamp of the date and time that the bot alias was last updated.'),
          ),
        ]),
      }),
    ),
    v.description(
      'Summary information about bot aliases returned from the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_ListBotAliases.html">ListBotAliases</a> operation.',
    ),
  ),
  v.metadata({ ref: 'BotAliasSummary' }),
)

export type BotAliasSummary = v.InferOutput<typeof BotAliasSummarySchema>

export const BotAliasSummaryListSchema = v.pipe(
  v.array(BotAliasSummarySchema),
  v.metadata({ ref: 'BotAliasSummaryList' }),
)

export type BotAliasSummaryList = v.InferOutput<typeof BotAliasSummaryListSchema>

export const ListBotAliasesResponseSchema = v.pipe(
  v.partial(
    v.object({
      botAliasSummaries: v.intersect([
        BotAliasSummaryListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Summary information for the bot aliases that meet the filter criteria specified in the request. The length of the list is specified in the <code>maxResults</code> parameter of the request. If there are more aliases available, the <code>nextToken</code> field contains a token to get the next page of results.',
          ),
        ),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token that indicates whether there are more results to return in a response to the <code>ListBotAliases</code> operation. If the <code>nextToken</code> field is present, you send the contents as the <code>nextToken</code> parameter of a <code>ListBotAliases</code> operation request to get the next page of results.',
          ),
        ),
      ]),
      botId: v.intersect([
        IdSchema,
        v.pipe(v.any(), v.description('The identifier of the bot associated with the aliases.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListBotAliasesResponse' }),
)

export type ListBotAliasesResponse = v.InferOutput<typeof ListBotAliasesResponseSchema>

export const BotLocaleSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        localeId: v.intersect([
          LocaleIdSchema,
          v.pipe(v.any(), v.description('The language and locale of the bot locale.')),
        ]),
        localeName: v.intersect([
          LocaleNameSchema,
          v.pipe(v.any(), v.description('The name of the bot locale.')),
        ]),
        description: v.intersect([
          DescriptionSchema,
          v.pipe(v.any(), v.description('The description of the bot locale.')),
        ]),
        botLocaleStatus: v.intersect([
          BotLocaleStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              'The current status of the bot locale. When the status is <code>Built</code> the locale is ready for use.',
            ),
          ),
        ]),
        lastUpdatedDateTime: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description('A timestamp of the date and time that the bot locale was last updated.'),
          ),
        ]),
        lastBuildSubmittedDateTime: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description('A timestamp of the date and time that the bot locale was last built.'),
          ),
        ]),
      }),
    ),
    v.description(
      'Summary information about bot locales returned by the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_ListBotLocales.html">ListBotLocales</a> operation.',
    ),
  ),
  v.metadata({ ref: 'BotLocaleSummary' }),
)

export type BotLocaleSummary = v.InferOutput<typeof BotLocaleSummarySchema>

export const BotLocaleSummaryListSchema = v.pipe(
  v.array(BotLocaleSummarySchema),
  v.metadata({ ref: 'BotLocaleSummaryList' }),
)

export type BotLocaleSummaryList = v.InferOutput<typeof BotLocaleSummaryListSchema>

export const ListBotLocalesResponseSchema = v.pipe(
  v.partial(
    v.object({
      botId: v.intersect([
        IdSchema,
        v.pipe(v.any(), v.description('The identifier of the bot to list locales for.')),
      ]),
      botVersion: v.intersect([
        BotVersionSchema,
        v.pipe(v.any(), v.description('The version of the bot.')),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token that indicates whether there are more results to return in a response to the <code>ListBotLocales</code> operation. If the <code>nextToken</code> field is present, you send the contents as the <code>nextToken</code> parameter of a <code>ListBotLocales</code> operation request to get the next page of results.',
          ),
        ),
      ]),
      botLocaleSummaries: v.intersect([
        BotLocaleSummaryListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Summary information for the locales that meet the filter criteria specified in the request. The length of the list is specified in the <code>maxResults</code> parameter of the request. If there are more locales available, the <code>nextToken</code> field contains a token to get the next page of results.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListBotLocalesResponse' }),
)

export type ListBotLocalesResponse = v.InferOutput<typeof ListBotLocalesResponseSchema>

export const BotLocaleSortAttributeSchema = v.pipe(
  v.literal('BotLocaleName'),
  v.metadata({ ref: 'BotLocaleSortAttribute' }),
)

export type BotLocaleSortAttribute = v.InferOutput<typeof BotLocaleSortAttributeSchema>

export const BotLocaleFilterNameSchema = v.pipe(
  v.literal('BotLocaleName'),
  v.metadata({ ref: 'BotLocaleFilterName' }),
)

export type BotLocaleFilterName = v.InferOutput<typeof BotLocaleFilterNameSchema>

export const BotLocaleFilterOperatorSchema = v.pipe(
  v.picklist(['CO', 'EQ']),
  v.metadata({ ref: 'BotLocaleFilterOperator' }),
)

export type BotLocaleFilterOperator = v.InferOutput<typeof BotLocaleFilterOperatorSchema>

export const BotLocaleFilterSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.intersect([
        BotLocaleFilterNameSchema,
        v.pipe(v.any(), v.description('The name of the field to filter the list of bots.')),
      ]),
      values: v.intersect([
        FilterValuesSchema,
        v.pipe(v.any(), v.description('The value to use for filtering the list of bots.')),
      ]),
      operator: v.intersect([
        BotLocaleFilterOperatorSchema,
        v.pipe(
          v.any(),
          v.description(
            'The operator to use for the filter. Specify <code>EQ</code> when the <code>ListBotLocales</code> operation should return only aliases that equal the specified value. Specify <code>CO</code> when the <code>ListBotLocales</code> operation should return aliases that contain the specified value.',
          ),
        ),
      ]),
    }),
    v.description('Filters responses returned by the <code>ListBotLocales</code> operation.'),
  ),
  v.metadata({ ref: 'BotLocaleFilter' }),
)

export type BotLocaleFilter = v.InferOutput<typeof BotLocaleFilterSchema>

export const BotRecommendationSummarySchema = v.pipe(
  v.pipe(
    v.object({
      botRecommendationStatus: v.intersect([
        BotRecommendationStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The status of the bot recommendation.</p> <p>If the status is Failed, then the reasons for the failure are listed in the failureReasons field. </p>',
          ),
        ),
      ]),
      botRecommendationId: v.intersect([
        IdSchema,
        v.pipe(
          v.any(),
          v.description('The unique identifier of the bot recommendation to be updated.'),
        ),
      ]),
      creationDateTime: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'A timestamp of the date and time that the bot recommendation was created.',
            ),
          ),
        ]),
      ),
      lastUpdatedDateTime: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'A timestamp of the date and time that the bot recommendation was last updated.',
            ),
          ),
        ]),
      ),
    }),
    v.description('A summary of the bot recommendation.'),
  ),
  v.metadata({ ref: 'BotRecommendationSummary' }),
)

export type BotRecommendationSummary = v.InferOutput<typeof BotRecommendationSummarySchema>

export const BotRecommendationSummaryListSchema = v.pipe(
  v.array(BotRecommendationSummarySchema),
  v.metadata({ ref: 'BotRecommendationSummaryList' }),
)

export type BotRecommendationSummaryList = v.InferOutput<typeof BotRecommendationSummaryListSchema>

export const ListBotRecommendationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      botId: v.intersect([
        IdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique identifier of the bot that contains the bot recommendation list.',
          ),
        ),
      ]),
      botVersion: v.intersect([
        DraftBotVersionSchema,
        v.pipe(
          v.any(),
          v.description('The version of the bot that contains the bot recommendation list.'),
        ),
      ]),
      localeId: v.intersect([
        LocaleIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier of the language and locale of the bot recommendation list.',
          ),
        ),
      ]),
      botRecommendationSummaries: v.intersect([
        BotRecommendationSummaryListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Summary information for the bot recommendations that meet the filter specified in this request. The length of the list is specified in the maxResults parameter of the request. If there are more bot recommendations available, the nextToken field contains a token to get the next page of results.',
          ),
        ),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token that indicates whether there are more results to return in a response to the ListBotRecommendations operation. If the nextToken field is present, you send the contents as the nextToken parameter of a ListBotRecommendations operation request to get the next page of results. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListBotRecommendationsResponse' }),
)

export type ListBotRecommendationsResponse = v.InferOutput<
  typeof ListBotRecommendationsResponseSchema
>

export const BotVersionSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        botName: v.intersect([
          NameSchema,
          v.pipe(v.any(), v.description('The name of the bot associated with the version.')),
        ]),
        botVersion: v.intersect([
          BotVersionSchema,
          v.pipe(
            v.any(),
            v.description(
              'The numeric version of the bot, or <code>DRAFT</code> to indicate that this is the version of the bot that can be updated..',
            ),
          ),
        ]),
        description: v.intersect([
          DescriptionSchema,
          v.pipe(v.any(), v.description('The description of the version.')),
        ]),
        botStatus: v.intersect([
          BotStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              'The status of the bot. When the status is available, the version of the bot is ready for use.',
            ),
          ),
        ]),
        creationDateTime: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description('A timestamp of the date and time that the version was created.'),
          ),
        ]),
      }),
    ),
    v.description(
      'Summary information about a bot version returned by the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_ListBotVersions.html">ListBotVersions</a> operation.',
    ),
  ),
  v.metadata({ ref: 'BotVersionSummary' }),
)

export type BotVersionSummary = v.InferOutput<typeof BotVersionSummarySchema>

export const BotVersionSummaryListSchema = v.pipe(
  v.array(BotVersionSummarySchema),
  v.metadata({ ref: 'BotVersionSummaryList' }),
)

export type BotVersionSummaryList = v.InferOutput<typeof BotVersionSummaryListSchema>

export const ListBotVersionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      botId: v.intersect([
        IdSchema,
        v.pipe(v.any(), v.description('The identifier of the bot to list versions for.')),
      ]),
      botVersionSummaries: v.intersect([
        BotVersionSummaryListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Summary information for the bot versions that meet the filter criteria specified in the request. The length of the list is specified in the <code>maxResults</code> parameter of the request. If there are more versions available, the <code>nextToken</code> field contains a token to get the next page of results.',
          ),
        ),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token that indicates whether there are more results to return in a response to the <code>ListBotVersions</code> operation. If the <code>nextToken</code> field is present, you send the contents as the <code>nextToken</code> parameter of a <code>ListBotAliases</code> operation request to get the next page of results.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListBotVersionsResponse' }),
)

export type ListBotVersionsResponse = v.InferOutput<typeof ListBotVersionsResponseSchema>

export const BotVersionSortAttributeSchema = v.pipe(
  v.literal('BotVersion'),
  v.metadata({ ref: 'BotVersionSortAttribute' }),
)

export type BotVersionSortAttribute = v.InferOutput<typeof BotVersionSortAttributeSchema>

export const BotSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        botId: v.intersect([
          IdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The unique identifier assigned to the bot. Use this ID to get detailed information about the bot with the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_DescribeBot.html">DescribeBot</a> operation.',
            ),
          ),
        ]),
        botName: v.intersect([NameSchema, v.pipe(v.any(), v.description('The name of the bot.'))]),
        description: v.intersect([
          DescriptionSchema,
          v.pipe(v.any(), v.description('The description of the bot.')),
        ]),
        botStatus: v.intersect([
          BotStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              'The current status of the bot. When the status is <code>Available</code> the bot is ready for use.',
            ),
          ),
        ]),
        latestBotVersion: v.intersect([
          NumericalBotVersionSchema,
          v.pipe(v.any(), v.description('The latest numerical version in use for the bot.')),
        ]),
        lastUpdatedDateTime: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The date and time that the bot was last updated.')),
        ]),
        botType: v.intersect([
          BotTypeSchema,
          v.pipe(v.any(), v.description('The type of the bot.')),
        ]),
      }),
    ),
    v.description(
      'Summary information about a bot returned by the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_ListBots.html">ListBots</a> operation.',
    ),
  ),
  v.metadata({ ref: 'BotSummary' }),
)

export type BotSummary = v.InferOutput<typeof BotSummarySchema>

export const BotSummaryListSchema = v.pipe(
  v.array(BotSummarySchema),
  v.metadata({ ref: 'BotSummaryList' }),
)

export type BotSummaryList = v.InferOutput<typeof BotSummaryListSchema>

export const ListBotsResponseSchema = v.pipe(
  v.partial(
    v.object({
      botSummaries: v.intersect([
        BotSummaryListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Summary information for the bots that meet the filter criteria specified in the request. The length of the list is specified in the <code>maxResults</code> parameter of the request. If there are more bots available, the <code>nextToken</code> field contains a token to the next page of results.',
          ),
        ),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token that indicates whether there are more results to return in a response to the <code>ListBots</code> operation. If the <code>nextToken</code> field is present, you send the contents as the <code>nextToken</code> parameter of a <code>ListBots</code> operation request to get the next page of results.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListBotsResponse' }),
)

export type ListBotsResponse = v.InferOutput<typeof ListBotsResponseSchema>

export const BotSortAttributeSchema = v.pipe(
  v.literal('BotName'),
  v.metadata({ ref: 'BotSortAttribute' }),
)

export type BotSortAttribute = v.InferOutput<typeof BotSortAttributeSchema>

export const BotFilterNameSchema = v.pipe(
  v.picklist(['BotName', 'BotType']),
  v.metadata({ ref: 'BotFilterName' }),
)

export type BotFilterName = v.InferOutput<typeof BotFilterNameSchema>

export const BotFilterOperatorSchema = v.pipe(
  v.picklist(['CO', 'EQ', 'NE']),
  v.metadata({ ref: 'BotFilterOperator' }),
)

export type BotFilterOperator = v.InferOutput<typeof BotFilterOperatorSchema>

export const BotFilterSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.intersect([
        BotFilterNameSchema,
        v.pipe(v.any(), v.description('The name of the field to filter the list of bots.')),
      ]),
      values: v.intersect([
        FilterValuesSchema,
        v.pipe(v.any(), v.description('The value to use for filtering the list of bots.')),
      ]),
      operator: v.intersect([
        BotFilterOperatorSchema,
        v.pipe(
          v.any(),
          v.description(
            'The operator to use for the filter. Specify <code>EQ</code> when the <code>ListBots</code> operation should return only aliases that equal the specified value. Specify <code>CO</code> when the <code>ListBots</code> operation should return aliases that contain the specified value.',
          ),
        ),
      ]),
    }),
    v.description('Filters the responses returned by the <code>ListBots</code> operation.'),
  ),
  v.metadata({ ref: 'BotFilter' }),
)

export type BotFilter = v.InferOutput<typeof BotFilterSchema>

export const BuiltInIntentSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        intentSignature: v.intersect([
          IntentSignatureSchema,
          v.pipe(
            v.any(),
            v.description(
              'The signature of the built-in intent. Use this to specify the parent intent of a derived intent.',
            ),
          ),
        ]),
        description: v.intersect([
          DescriptionSchema,
          v.pipe(v.any(), v.description('The description of the intent.')),
        ]),
      }),
    ),
    v.description(
      'Provides summary information about a built-in intent for the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_ListBuiltInIntents.html"> ListBuiltInIntents </a> operation.',
    ),
  ),
  v.metadata({ ref: 'BuiltInIntentSummary' }),
)

export type BuiltInIntentSummary = v.InferOutput<typeof BuiltInIntentSummarySchema>

export const BuiltInIntentSummaryListSchema = v.pipe(
  v.array(BuiltInIntentSummarySchema),
  v.metadata({ ref: 'BuiltInIntentSummaryList' }),
)

export type BuiltInIntentSummaryList = v.InferOutput<typeof BuiltInIntentSummaryListSchema>

export const ListBuiltInIntentsResponseSchema = v.pipe(
  v.partial(
    v.object({
      builtInIntentSummaries: v.intersect([
        BuiltInIntentSummaryListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Summary information for the built-in intents that meet the filter criteria specified in the request. The length of the list is specified in the <code>maxResults</code> parameter of the request. If there are more intents available, the <code>nextToken</code> field contains a token to get the next page of results.',
          ),
        ),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token that indicates whether there are more results to return in a response to the <code>ListBuiltInIntents</code> operation. If the <code>nextToken</code> field is present, you send the contents as the <code>nextToken</code> parameter of a <code>ListBotAliases</code> operation request to get the next page of results.',
          ),
        ),
      ]),
      localeId: v.intersect([
        LocaleIdSchema,
        v.pipe(v.any(), v.description('The language and locale of the intents in the list.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListBuiltInIntentsResponse' }),
)

export type ListBuiltInIntentsResponse = v.InferOutput<typeof ListBuiltInIntentsResponseSchema>

export const BuiltInIntentSortAttributeSchema = v.pipe(
  v.literal('IntentSignature'),
  v.metadata({ ref: 'BuiltInIntentSortAttribute' }),
)

export type BuiltInIntentSortAttribute = v.InferOutput<typeof BuiltInIntentSortAttributeSchema>

export const BuiltInSlotTypeSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        slotTypeSignature: v.intersect([
          SlotTypeSignatureSchema,
          v.pipe(
            v.any(),
            v.description(
              'The signature of the built-in slot type. Use this to specify the parent slot type of a derived slot type.',
            ),
          ),
        ]),
        description: v.intersect([
          DescriptionSchema,
          v.pipe(v.any(), v.description('The description of the built-in slot type.')),
        ]),
      }),
    ),
    v.description(
      'Provides summary information about a built-in slot type for the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_ListBuiltInSlotTypes.html"> ListBuiltInSlotTypes </a> operation.',
    ),
  ),
  v.metadata({ ref: 'BuiltInSlotTypeSummary' }),
)

export type BuiltInSlotTypeSummary = v.InferOutput<typeof BuiltInSlotTypeSummarySchema>

export const BuiltInSlotTypeSummaryListSchema = v.pipe(
  v.array(BuiltInSlotTypeSummarySchema),
  v.metadata({ ref: 'BuiltInSlotTypeSummaryList' }),
)

export type BuiltInSlotTypeSummaryList = v.InferOutput<typeof BuiltInSlotTypeSummaryListSchema>

export const ListBuiltInSlotTypesResponseSchema = v.pipe(
  v.partial(
    v.object({
      builtInSlotTypeSummaries: v.intersect([
        BuiltInSlotTypeSummaryListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Summary information for the built-in slot types that meet the filter criteria specified in the request. The length of the list is specified in the <code>maxResults</code> parameter of the request. If there are more slot types available, the <code>nextToken</code> field contains a token to get the next page of results.',
          ),
        ),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token that indicates whether there are more results to return in a response to the <code>ListBuiltInSlotTypes</code> operation. If the <code>nextToken</code> field is present, you send the contents as the <code>nextToken</code> parameter of a <code>LIstBuiltInSlotTypes</code> operation request to get the next page of results.',
          ),
        ),
      ]),
      localeId: v.intersect([
        LocaleIdSchema,
        v.pipe(v.any(), v.description('The language and locale of the slot types in the list.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListBuiltInSlotTypesResponse' }),
)

export type ListBuiltInSlotTypesResponse = v.InferOutput<typeof ListBuiltInSlotTypesResponseSchema>

export const BuiltInSlotTypeSortAttributeSchema = v.pipe(
  v.literal('SlotTypeSignature'),
  v.metadata({ ref: 'BuiltInSlotTypeSortAttribute' }),
)

export type BuiltInSlotTypeSortAttribute = v.InferOutput<typeof BuiltInSlotTypeSortAttributeSchema>

export const ListCustomVocabularyItemsResponseSchema = v.pipe(
  v.partial(
    v.object({
      botId: v.intersect([
        IdSchema,
        v.pipe(
          v.any(),
          v.description('The identifier of the bot associated with this custom vocabulary.'),
        ),
      ]),
      botVersion: v.intersect([
        BotVersionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier of the version of the bot associated with this custom vocabulary.',
          ),
        ),
      ]),
      localeId: v.intersect([
        LocaleIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier of the language and locale where this custom vocabulary is used. The string must match one of the supported locales. For more information, see <a href="https://docs.aws.amazon.com/lexv2/latest/dg/how-languages.html"> Supported Languages </a>.',
          ),
        ),
      ]),
      customVocabularyItems: v.intersect([
        CustomVocabularyItemsSchema,
        v.pipe(
          v.any(),
          v.description('The custom vocabulary items from the list custom vocabulary response.'),
        ),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description('The nextToken identifier to the list custom vocabulary response.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListCustomVocabularyItemsResponse' }),
)

export type ListCustomVocabularyItemsResponse = v.InferOutput<
  typeof ListCustomVocabularyItemsResponseSchema
>

export const ExportSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        exportId: v.intersect([
          IdSchema,
          v.pipe(
            v.any(),
            v.description('The unique identifier that Amazon Lex assigned to the export.'),
          ),
        ]),
        resourceSpecification: v.intersect([
          ExportResourceSpecificationSchema,
          v.pipe(
            v.any(),
            v.description('Information about the bot or bot locale that was exported.'),
          ),
        ]),
        fileFormat: v.intersect([
          ImportExportFileFormatSchema,
          v.pipe(v.any(), v.description('The file format used in the export files.')),
        ]),
        exportStatus: v.intersect([
          ExportStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              'The status of the export. When the status is <code>Completed</code> the export is ready to download.',
            ),
          ),
        ]),
        creationDateTime: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The date and time that the export was created.')),
        ]),
        lastUpdatedDateTime: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The date and time that the export was last updated.')),
        ]),
      }),
    ),
    v.description('Provides summary information about an export in an export list. '),
  ),
  v.metadata({ ref: 'ExportSummary' }),
)

export type ExportSummary = v.InferOutput<typeof ExportSummarySchema>

export const ExportSummaryListSchema = v.pipe(
  v.array(ExportSummarySchema),
  v.metadata({ ref: 'ExportSummaryList' }),
)

export type ExportSummaryList = v.InferOutput<typeof ExportSummaryListSchema>

export const ListExportsResponseSchema = v.pipe(
  v.partial(
    v.object({
      botId: v.intersect([
        IdSchema,
        v.pipe(v.any(), v.description('The unique identifier assigned to the bot by Amazon Lex.')),
      ]),
      botVersion: v.intersect([
        BotVersionSchema,
        v.pipe(v.any(), v.description('The version of the bot that was exported.')),
      ]),
      exportSummaries: v.intersect([
        ExportSummaryListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Summary information for the exports that meet the filter criteria specified in the request. The length of the list is specified in the <code>maxResults</code> parameter. If there are more exports available, the <code>nextToken</code> field contains a token to get the next page of results.',
          ),
        ),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token that indicates whether there are more results to return in a response to the <code>ListExports</code> operation. If the <code>nextToken</code> field is present, you send the contents as the <code>nextToken</code> parameter of a <code>ListExports</code> operation request to get the next page of results.',
          ),
        ),
      ]),
      localeId: v.intersect([
        LocaleIdSchema,
        v.pipe(v.any(), v.description('The locale specified in the request.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListExportsResponse' }),
)

export type ListExportsResponse = v.InferOutput<typeof ListExportsResponseSchema>

export const ExportSortAttributeSchema = v.pipe(
  v.literal('LastUpdatedDateTime'),
  v.metadata({ ref: 'ExportSortAttribute' }),
)

export type ExportSortAttribute = v.InferOutput<typeof ExportSortAttributeSchema>

export const ExportFilterNameSchema = v.pipe(
  v.literal('ExportResourceType'),
  v.metadata({ ref: 'ExportFilterName' }),
)

export type ExportFilterName = v.InferOutput<typeof ExportFilterNameSchema>

export const ExportFilterOperatorSchema = v.pipe(
  v.picklist(['CO', 'EQ']),
  v.metadata({ ref: 'ExportFilterOperator' }),
)

export type ExportFilterOperator = v.InferOutput<typeof ExportFilterOperatorSchema>

export const ExportFilterSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.intersect([
        ExportFilterNameSchema,
        v.pipe(v.any(), v.description('The name of the field to use for filtering.')),
      ]),
      values: v.intersect([
        FilterValuesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The values to use to filter the response. The values must be <code>Bot</code>, <code>BotLocale</code>, or <code>CustomVocabulary</code>.',
          ),
        ),
      ]),
      operator: v.intersect([
        ExportFilterOperatorSchema,
        v.pipe(
          v.any(),
          v.description(
            'The operator to use for the filter. Specify EQ when the <code>ListExports</code> operation should return only resource types that equal the specified value. Specify CO when the <code>ListExports</code> operation should return resource types that contain the specified value.',
          ),
        ),
      ]),
    }),
    v.description(
      'Filters the response form the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_ListExports.html">ListExports</a> operation',
    ),
  ),
  v.metadata({ ref: 'ExportFilter' }),
)

export type ExportFilter = v.InferOutput<typeof ExportFilterSchema>

export const ImportResourceTypeSchema = v.pipe(
  v.picklist(['Bot', 'BotLocale', 'CustomVocabulary']),
  v.metadata({ ref: 'ImportResourceType' }),
)

export type ImportResourceType = v.InferOutput<typeof ImportResourceTypeSchema>

export const ImportSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        importId: v.intersect([
          IdSchema,
          v.pipe(
            v.any(),
            v.description('The unique identifier that Amazon Lex assigned to the import.'),
          ),
        ]),
        importedResourceId: v.intersect([
          ImportedResourceIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The unique identifier that Amazon Lex assigned to the imported resource.',
            ),
          ),
        ]),
        importedResourceName: v.intersect([
          NameSchema,
          v.pipe(v.any(), v.description('The name that you gave the imported resource.')),
        ]),
        importStatus: v.intersect([
          ImportStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              'The status of the resource. When the status is <code>Completed</code> the resource is ready to build.',
            ),
          ),
        ]),
        mergeStrategy: v.intersect([
          MergeStrategySchema,
          v.pipe(
            v.any(),
            v.description(
              'The strategy used to merge existing bot or bot locale definitions with the imported definition.',
            ),
          ),
        ]),
        creationDateTime: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The date and time that the import was created.')),
        ]),
        lastUpdatedDateTime: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The date and time that the import was last updated.')),
        ]),
        importedResourceType: v.intersect([
          ImportResourceTypeSchema,
          v.pipe(v.any(), v.description('The type of resource that was imported.')),
        ]),
      }),
    ),
    v.description('Provides summary information about an import in an import list.'),
  ),
  v.metadata({ ref: 'ImportSummary' }),
)

export type ImportSummary = v.InferOutput<typeof ImportSummarySchema>

export const ImportSummaryListSchema = v.pipe(
  v.array(ImportSummarySchema),
  v.metadata({ ref: 'ImportSummaryList' }),
)

export type ImportSummaryList = v.InferOutput<typeof ImportSummaryListSchema>

export const ListImportsResponseSchema = v.pipe(
  v.partial(
    v.object({
      botId: v.intersect([
        IdSchema,
        v.pipe(v.any(), v.description('The unique identifier assigned by Amazon Lex to the bot.')),
      ]),
      botVersion: v.intersect([
        DraftBotVersionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The version of the bot that was imported. It will always be <code>DRAFT</code>.',
          ),
        ),
      ]),
      importSummaries: v.intersect([
        ImportSummaryListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Summary information for the imports that meet the filter criteria specified in the request. The length of the list is specified in the <code>maxResults</code> parameter. If there are more imports available, the <code>nextToken</code> field contains a token to get the next page of results.',
          ),
        ),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token that indicates whether there are more results to return in a response to the <code>ListImports</code> operation. If the <code>nextToken</code> field is present, you send the contents as the <code>nextToken</code> parameter of a <code>ListImports</code> operation request to get the next page of results.',
          ),
        ),
      ]),
      localeId: v.intersect([
        LocaleIdSchema,
        v.pipe(v.any(), v.description('The locale specified in the request.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListImportsResponse' }),
)

export type ListImportsResponse = v.InferOutput<typeof ListImportsResponseSchema>

export const ImportSortAttributeSchema = v.pipe(
  v.literal('LastUpdatedDateTime'),
  v.metadata({ ref: 'ImportSortAttribute' }),
)

export type ImportSortAttribute = v.InferOutput<typeof ImportSortAttributeSchema>

export const ImportFilterNameSchema = v.pipe(
  v.literal('ImportResourceType'),
  v.metadata({ ref: 'ImportFilterName' }),
)

export type ImportFilterName = v.InferOutput<typeof ImportFilterNameSchema>

export const ImportFilterOperatorSchema = v.pipe(
  v.picklist(['CO', 'EQ']),
  v.metadata({ ref: 'ImportFilterOperator' }),
)

export type ImportFilterOperator = v.InferOutput<typeof ImportFilterOperatorSchema>

export const ImportFilterSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.intersect([
        ImportFilterNameSchema,
        v.pipe(v.any(), v.description('The name of the field to use for filtering.')),
      ]),
      values: v.intersect([
        FilterValuesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The values to use to filter the response. The values must be <code>Bot</code>, <code>BotLocale</code>, or <code>CustomVocabulary</code>.',
          ),
        ),
      ]),
      operator: v.intersect([
        ImportFilterOperatorSchema,
        v.pipe(
          v.any(),
          v.description(
            'The operator to use for the filter. Specify EQ when the <code>ListImports</code> operation should return only resource types that equal the specified value. Specify CO when the <code>ListImports</code> operation should return resource types that contain the specified value.',
          ),
        ),
      ]),
    }),
    v.description(
      'Filters the response from the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_ListImports.html">ListImports</a> operation.',
    ),
  ),
  v.metadata({ ref: 'ImportFilter' }),
)

export type ImportFilter = v.InferOutput<typeof ImportFilterSchema>

export const IntentSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        intentId: v.intersect([
          IdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The unique identifier assigned to the intent. Use this ID to get detailed information about the intent with the <code>DescribeIntent</code> operation.',
            ),
          ),
        ]),
        intentName: v.intersect([
          NameSchema,
          v.pipe(v.any(), v.description('The name of the intent.')),
        ]),
        description: v.intersect([
          DescriptionSchema,
          v.pipe(v.any(), v.description('The description of the intent.')),
        ]),
        parentIntentSignature: v.intersect([
          IntentSignatureSchema,
          v.pipe(
            v.any(),
            v.description(
              'If this intent is derived from a built-in intent, the name of the parent intent.',
            ),
          ),
        ]),
        inputContexts: v.intersect([
          InputContextsListSchema,
          v.pipe(
            v.any(),
            v.description(
              'The input contexts that must be active for this intent to be considered for recognition.',
            ),
          ),
        ]),
        outputContexts: v.intersect([
          OutputContextsListSchema,
          v.pipe(
            v.any(),
            v.description('The output contexts that are activated when this intent is fulfilled.'),
          ),
        ]),
        lastUpdatedDateTime: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description('The timestamp of the date and time that the intent was last updated.'),
          ),
        ]),
      }),
    ),
    v.description(
      'Summary information about an intent returned by the <code>ListIntents</code> operation.',
    ),
  ),
  v.metadata({ ref: 'IntentSummary' }),
)

export type IntentSummary = v.InferOutput<typeof IntentSummarySchema>

export const IntentSummaryListSchema = v.pipe(
  v.array(IntentSummarySchema),
  v.metadata({ ref: 'IntentSummaryList' }),
)

export type IntentSummaryList = v.InferOutput<typeof IntentSummaryListSchema>

export const ListIntentsResponseSchema = v.pipe(
  v.partial(
    v.object({
      botId: v.intersect([
        IdSchema,
        v.pipe(v.any(), v.description('The identifier of the bot that contains the intent.')),
      ]),
      botVersion: v.intersect([
        BotVersionSchema,
        v.pipe(v.any(), v.description('The version of the bot that contains the intent.')),
      ]),
      localeId: v.intersect([
        LocaleIdSchema,
        v.pipe(v.any(), v.description('The language and locale of the intents in the list.')),
      ]),
      intentSummaries: v.intersect([
        IntentSummaryListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Summary information for the intents that meet the filter criteria specified in the request. The length of the list is specified in the <code>maxResults</code> parameter of the request. If there are more intents available, the <code>nextToken</code> field contains a token to get the next page of results.',
          ),
        ),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token that indicates whether there are more results to return in a response to the <code>ListIntents</code> operation. If the <code>nextToken</code> field is present, you send the contents as the <code>nextToken</code> parameter of a <code>ListIntents</code> operation request to get the next page of results.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListIntentsResponse' }),
)

export type ListIntentsResponse = v.InferOutput<typeof ListIntentsResponseSchema>

export const IntentSortAttributeSchema = v.pipe(
  v.picklist(['IntentName', 'LastUpdatedDateTime']),
  v.metadata({ ref: 'IntentSortAttribute' }),
)

export type IntentSortAttribute = v.InferOutput<typeof IntentSortAttributeSchema>

export const IntentFilterNameSchema = v.pipe(
  v.literal('IntentName'),
  v.metadata({ ref: 'IntentFilterName' }),
)

export type IntentFilterName = v.InferOutput<typeof IntentFilterNameSchema>

export const IntentFilterOperatorSchema = v.pipe(
  v.picklist(['CO', 'EQ']),
  v.metadata({ ref: 'IntentFilterOperator' }),
)

export type IntentFilterOperator = v.InferOutput<typeof IntentFilterOperatorSchema>

export const IntentFilterSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.intersect([
        IntentFilterNameSchema,
        v.pipe(v.any(), v.description('The name of the field to use for the filter.')),
      ]),
      values: v.intersect([
        FilterValuesSchema,
        v.pipe(v.any(), v.description('The value to use for the filter.')),
      ]),
      operator: v.intersect([
        IntentFilterOperatorSchema,
        v.pipe(
          v.any(),
          v.description(
            'The operator to use for the filter. Specify <code>EQ</code> when the <code>ListIntents</code> operation should return only aliases that equal the specified value. Specify <code>CO</code> when the <code>ListIntents</code> operation should return aliases that contain the specified value.',
          ),
        ),
      ]),
    }),
    v.description('Filters the response from the <code>ListIntents</code> operation.'),
  ),
  v.metadata({ ref: 'IntentFilter' }),
)

export type IntentFilter = v.InferOutput<typeof IntentFilterSchema>

export const SampleUtterancesCountSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'SampleUtterancesCount' }),
)

export type SampleUtterancesCount = v.InferOutput<typeof SampleUtterancesCountSchema>

export const RecommendedIntentSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        intentId: v.intersect([
          IdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The unique identifier of a recommended intent associated with the bot recommendation.',
            ),
          ),
        ]),
        intentName: v.intersect([
          NameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of a recommended intent associated with the bot recommendation.',
            ),
          ),
        ]),
        sampleUtterancesCount: v.intersect([
          SampleUtterancesCountSchema,
          v.pipe(
            v.any(),
            v.description(
              'The count of sample utterances of a recommended intent that is associated with a bot recommendation.',
            ),
          ),
        ]),
      }),
    ),
    v.description('An object that contains a summary of a recommended intent.'),
  ),
  v.metadata({ ref: 'RecommendedIntentSummary' }),
)

export type RecommendedIntentSummary = v.InferOutput<typeof RecommendedIntentSummarySchema>

export const RecommendedIntentSummaryListSchema = v.pipe(
  v.array(RecommendedIntentSummarySchema),
  v.metadata({ ref: 'RecommendedIntentSummaryList' }),
)

export type RecommendedIntentSummaryList = v.InferOutput<typeof RecommendedIntentSummaryListSchema>

export const ListRecommendedIntentsResponseSchema = v.pipe(
  v.partial(
    v.object({
      botId: v.intersect([
        IdSchema,
        v.pipe(
          v.any(),
          v.description('The unique identifier of the bot associated with the recommended intent.'),
        ),
      ]),
      botVersion: v.intersect([
        DraftBotVersionSchema,
        v.pipe(v.any(), v.description('The version of the bot that contains the intent.')),
      ]),
      localeId: v.intersect([
        LocaleIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier of the language and locale of the intents to list. The string must match one of the supported locales. For more information, see <a href="https://docs.aws.amazon.com/lexv2/latest/dg/how-languages.html">Supported languages</a>.',
          ),
        ),
      ]),
      botRecommendationId: v.intersect([
        IdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier of the bot recommendation that contains the recommended intent.',
          ),
        ),
      ]),
      summaryList: v.intersect([
        RecommendedIntentSummaryListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Summary information for the intents that meet the filter criteria specified in the request. The length of the list is specified in the maxResults parameter of the request. If there are more intents available, the nextToken field contains a token to get the next page of results.',
          ),
        ),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token that indicates whether there are more results to return in a response to the ListRecommendedIntents operation. If the nextToken field is present, you send the contents as the nextToken parameter of a ListRecommendedIntents operation request to get the next page of results.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListRecommendedIntentsResponse' }),
)

export type ListRecommendedIntentsResponse = v.InferOutput<
  typeof ListRecommendedIntentsResponseSchema
>

export const SlotTypeCategorySchema = v.pipe(
  v.picklist(['Custom', 'Extended', 'ExternalGrammar', 'Composite']),
  v.metadata({ ref: 'SlotTypeCategory' }),
)

export type SlotTypeCategory = v.InferOutput<typeof SlotTypeCategorySchema>

export const SlotTypeSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        slotTypeId: v.intersect([
          IdSchema,
          v.pipe(v.any(), v.description('The unique identifier assigned to the slot type.')),
        ]),
        slotTypeName: v.intersect([
          NameSchema,
          v.pipe(v.any(), v.description('The name of the slot type.')),
        ]),
        description: v.intersect([
          DescriptionSchema,
          v.pipe(v.any(), v.description('The description of the slot type.')),
        ]),
        parentSlotTypeSignature: v.intersect([
          SlotTypeSignatureSchema,
          v.pipe(
            v.any(),
            v.description(
              'If the slot type is derived from a built-on slot type, the name of the parent slot type.',
            ),
          ),
        ]),
        lastUpdatedDateTime: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description('A timestamp of the date and time that the slot type was last updated.'),
          ),
        ]),
        slotTypeCategory: v.intersect([
          SlotTypeCategorySchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Indicates the type of the slot type.</p> <ul> <li> <p> <code>Custom</code> - A slot type that you created using custom values. For more information, see <a href="https://docs.aws.amazon.com/lexv2/latest/dg/custom-slot-types.html">Creating custom slot types</a>.</p> </li> <li> <p> <code>Extended</code> - A slot type created by extending the AMAZON.AlphaNumeric built-in slot type. For more information, see <a href="https://docs.aws.amazon.com/lexv2/latest/dg/built-in-slot-alphanumerice.html">AMAZON.AlphaNumeric</a>.</p> </li> <li> <p> <code>ExternalGrammar</code> - A slot type using a custom GRXML grammar to define values. For more information, see <a href="https://docs.aws.amazon.com/lexv2/latest/dg/building-grxml.html">Using a custom grammar slot type</a>.</p> </li> </ul>',
            ),
          ),
        ]),
      }),
    ),
    v.description('Provides summary information about a slot type.'),
  ),
  v.metadata({ ref: 'SlotTypeSummary' }),
)

export type SlotTypeSummary = v.InferOutput<typeof SlotTypeSummarySchema>

export const SlotTypeSummaryListSchema = v.pipe(
  v.array(SlotTypeSummarySchema),
  v.metadata({ ref: 'SlotTypeSummaryList' }),
)

export type SlotTypeSummaryList = v.InferOutput<typeof SlotTypeSummaryListSchema>

export const ListSlotTypesResponseSchema = v.pipe(
  v.partial(
    v.object({
      botId: v.intersect([
        IdSchema,
        v.pipe(v.any(), v.description('The identifier of the bot that contains the slot types.')),
      ]),
      botVersion: v.intersect([
        BotVersionSchema,
        v.pipe(v.any(), v.description('The version of the bot that contains the slot types.')),
      ]),
      localeId: v.intersect([
        LocaleIdSchema,
        v.pipe(v.any(), v.description('The language and local of the slot types in the list.')),
      ]),
      slotTypeSummaries: v.intersect([
        SlotTypeSummaryListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Summary information for the slot types that meet the filter criteria specified in the request. The length of the list is specified in the <code>maxResults</code> parameter of the request. If there are more slot types available, the <code>nextToken</code> field contains a token to get the next page of results.',
          ),
        ),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token that indicates whether there are more results to return in a response to the <code>ListSlotTypes</code> operation. If the <code>nextToken</code> field is present, you send the contents as the <code>nextToken</code> parameter of a <code>ListSlotTypes</code> operation request to get the next page of results.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListSlotTypesResponse' }),
)

export type ListSlotTypesResponse = v.InferOutput<typeof ListSlotTypesResponseSchema>

export const SlotTypeSortAttributeSchema = v.pipe(
  v.picklist(['SlotTypeName', 'LastUpdatedDateTime']),
  v.metadata({ ref: 'SlotTypeSortAttribute' }),
)

export type SlotTypeSortAttribute = v.InferOutput<typeof SlotTypeSortAttributeSchema>

export const SlotTypeFilterNameSchema = v.pipe(
  v.picklist(['SlotTypeName', 'ExternalSourceType']),
  v.metadata({ ref: 'SlotTypeFilterName' }),
)

export type SlotTypeFilterName = v.InferOutput<typeof SlotTypeFilterNameSchema>

export const SlotTypeFilterOperatorSchema = v.pipe(
  v.picklist(['CO', 'EQ']),
  v.metadata({ ref: 'SlotTypeFilterOperator' }),
)

export type SlotTypeFilterOperator = v.InferOutput<typeof SlotTypeFilterOperatorSchema>

export const SlotTypeFilterSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.intersect([
        SlotTypeFilterNameSchema,
        v.pipe(v.any(), v.description('The name of the field to use for filtering.')),
      ]),
      values: v.intersect([
        FilterValuesSchema,
        v.pipe(v.any(), v.description('The value to use to filter the response.')),
      ]),
      operator: v.intersect([
        SlotTypeFilterOperatorSchema,
        v.pipe(
          v.any(),
          v.description(
            'The operator to use for the filter. Specify <code>EQ</code> when the <code>ListSlotTypes</code> operation should return only aliases that equal the specified value. Specify <code>CO</code> when the <code>ListSlotTypes</code> operation should return aliases that contain the specified value.',
          ),
        ),
      ]),
    }),
    v.description('Filters the response from the <code>ListSlotTypes</code> operation.'),
  ),
  v.metadata({ ref: 'SlotTypeFilter' }),
)

export type SlotTypeFilter = v.InferOutput<typeof SlotTypeFilterSchema>

export const SlotSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        slotId: v.intersect([
          IdSchema,
          v.pipe(v.any(), v.description('The unique identifier of the slot.')),
        ]),
        slotName: v.intersect([
          NameSchema,
          v.pipe(v.any(), v.description('The name given to the slot.')),
        ]),
        description: v.intersect([
          DescriptionSchema,
          v.pipe(v.any(), v.description('The description of the slot.')),
        ]),
        slotConstraint: v.intersect([
          SlotConstraintSchema,
          v.pipe(
            v.any(),
            v.description(
              'Whether the slot is required or optional. An intent is complete when all required slots are filled.',
            ),
          ),
        ]),
        slotTypeId: v.intersect([
          BuiltInOrCustomSlotTypeIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The unique identifier for the slot type that defines the values for the slot.',
            ),
          ),
        ]),
        valueElicitationPromptSpecification: v.intersect([
          PromptSpecificationSchema,
          v.pipe(
            v.any(),
            v.description('Prompts that are sent to the user to elicit a value for the slot.'),
          ),
        ]),
        lastUpdatedDateTime: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description('The timestamp of the last date and time that the slot was updated.'),
          ),
        ]),
      }),
    ),
    v.description('Summary information about a slot, a value that the bot elicits from the user.'),
  ),
  v.metadata({ ref: 'SlotSummary' }),
)

export type SlotSummary = v.InferOutput<typeof SlotSummarySchema>

export const SlotSummaryListSchema = v.pipe(
  v.array(SlotSummarySchema),
  v.metadata({ ref: 'SlotSummaryList' }),
)

export type SlotSummaryList = v.InferOutput<typeof SlotSummaryListSchema>

export const ListSlotsResponseSchema = v.pipe(
  v.partial(
    v.object({
      botId: v.intersect([
        IdSchema,
        v.pipe(v.any(), v.description('The identifier of the bot that contains the slots.')),
      ]),
      botVersion: v.intersect([
        BotVersionSchema,
        v.pipe(v.any(), v.description('The version of the bot that contains the slots.')),
      ]),
      localeId: v.intersect([
        LocaleIdSchema,
        v.pipe(v.any(), v.description('The language and locale of the slots in the list.')),
      ]),
      intentId: v.intersect([
        IdSchema,
        v.pipe(v.any(), v.description('The identifier of the intent that contains the slots.')),
      ]),
      slotSummaries: v.intersect([
        SlotSummaryListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Summary information for the slots that meet the filter criteria specified in the request. The length of the list is specified in the <code>maxResults</code> parameter of the request. If there are more slots available, the <code>nextToken</code> field contains a token to get the next page of results.',
          ),
        ),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token that indicates whether there are more results to return in a response to the <code>ListSlots</code> operation. If the <code>nextToken</code> field is present, you send the contents as the <code>nextToken</code> parameter of a <code>ListSlots</code> operation request to get the next page of results.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListSlotsResponse' }),
)

export type ListSlotsResponse = v.InferOutput<typeof ListSlotsResponseSchema>

export const SlotSortAttributeSchema = v.pipe(
  v.picklist(['SlotName', 'LastUpdatedDateTime']),
  v.metadata({ ref: 'SlotSortAttribute' }),
)

export type SlotSortAttribute = v.InferOutput<typeof SlotSortAttributeSchema>

export const SlotFilterNameSchema = v.pipe(
  v.literal('SlotName'),
  v.metadata({ ref: 'SlotFilterName' }),
)

export type SlotFilterName = v.InferOutput<typeof SlotFilterNameSchema>

export const SlotFilterOperatorSchema = v.pipe(
  v.picklist(['CO', 'EQ']),
  v.metadata({ ref: 'SlotFilterOperator' }),
)

export type SlotFilterOperator = v.InferOutput<typeof SlotFilterOperatorSchema>

export const SlotFilterSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.intersect([
        SlotFilterNameSchema,
        v.pipe(v.any(), v.description('The name of the field to use for filtering.')),
      ]),
      values: v.intersect([
        FilterValuesSchema,
        v.pipe(v.any(), v.description('The value to use to filter the response.')),
      ]),
      operator: v.intersect([
        SlotFilterOperatorSchema,
        v.pipe(
          v.any(),
          v.description(
            'The operator to use for the filter. Specify <code>EQ</code> when the <code>ListSlots</code> operation should return only aliases that equal the specified value. Specify <code>CO</code> when the <code>ListSlots</code> operation should return aliases that contain the specified value.',
          ),
        ),
      ]),
    }),
    v.description('Filters the response from the <code>ListSlots</code> operation.'),
  ),
  v.metadata({ ref: 'SlotFilter' }),
)

export type SlotFilter = v.InferOutput<typeof SlotFilterSchema>

export const ListTagsForResourceResponseSchema = v.pipe(
  v.partial(
    v.object({
      tags: v.intersect([
        TagMapSchema,
        v.pipe(v.any(), v.description('The tags associated with a resource.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListTagsForResourceResponse' }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const NextIndexSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(10000000)),
  v.metadata({ ref: 'NextIndex' }),
)

export type NextIndex = v.InferOutput<typeof NextIndexSchema>

export const TranscriptSchema = v.pipe(
  v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(1), v.maxCodePoints(6000000)),
  v.metadata({ ref: 'Transcript' }),
)

export type Transcript = v.InferOutput<typeof TranscriptSchema>

export const AssociatedTranscriptSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        transcript: v.intersect([
          TranscriptSchema,
          v.pipe(
            v.any(),
            v.description(
              'The content of the transcript that meets the search filter criteria. For the JSON format of the transcript, see <a href="https://docs.aws.amazon.com/lexv2/latest/dg/designing-output-format.html">Output transcript format</a>.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'The object containing information that associates the recommended intent/slot type with a conversation.',
    ),
  ),
  v.metadata({ ref: 'AssociatedTranscript' }),
)

export type AssociatedTranscript = v.InferOutput<typeof AssociatedTranscriptSchema>

export const AssociatedTranscriptListSchema = v.pipe(
  v.array(AssociatedTranscriptSchema),
  v.metadata({ ref: 'AssociatedTranscriptList' }),
)

export type AssociatedTranscriptList = v.InferOutput<typeof AssociatedTranscriptListSchema>

export const MaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
  v.metadata({ ref: 'MaxResults' }),
)

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const SearchAssociatedTranscriptsResponseSchema = v.pipe(
  v.partial(
    v.object({
      botId: v.intersect([
        IdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique identifier of the bot associated with the transcripts that you are searching.',
          ),
        ),
      ]),
      botVersion: v.intersect([
        BotVersionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The version of the bot containing the transcripts that you are searching.',
          ),
        ),
      ]),
      localeId: v.intersect([
        LocaleIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier of the language and locale of the transcripts to search. The string must match one of the supported locales. For more information, see <a href="https://docs.aws.amazon.com/lexv2/latest/dg/how-languages.html">Supported languages</a> ',
          ),
        ),
      ]),
      botRecommendationId: v.intersect([
        IdSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The unique identifier of the bot recommendation associated with the transcripts to search.',
          ),
        ),
      ]),
      nextIndex: v.intersect([
        NextIndexSchema,
        v.pipe(
          v.any(),
          v.description(
            'A index that indicates whether there are more results to return in a response to the SearchAssociatedTranscripts operation. If the nextIndex field is present, you send the contents as the nextIndex parameter of a SearchAssociatedTranscriptsRequest operation to get the next page of results.',
          ),
        ),
      ]),
      associatedTranscripts: v.intersect([
        AssociatedTranscriptListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The object that contains the associated transcript that meet the criteria you specified.',
          ),
        ),
      ]),
      totalResults: v.intersect([
        MaxResultsSchema,
        v.pipe(v.any(), v.description('The total number of transcripts returned by the search.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'SearchAssociatedTranscriptsResponse' }),
)

export type SearchAssociatedTranscriptsResponse = v.InferOutput<
  typeof SearchAssociatedTranscriptsResponseSchema
>

export const AssociatedTranscriptFilterNameSchema = v.pipe(
  v.picklist(['IntentId', 'SlotTypeId']),
  v.metadata({ ref: 'AssociatedTranscriptFilterName' }),
)

export type AssociatedTranscriptFilterName = v.InferOutput<
  typeof AssociatedTranscriptFilterNameSchema
>

export const AssociatedTranscriptFilterSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.intersect([
        AssociatedTranscriptFilterNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the field to use for filtering. The allowed names are IntentId and SlotTypeId.',
          ),
        ),
      ]),
      values: v.intersect([
        FilterValuesSchema,
        v.pipe(v.any(), v.description('The values to use to filter the transcript.')),
      ]),
    }),
    v.description('Filters to search for the associated transcript.'),
  ),
  v.metadata({ ref: 'AssociatedTranscriptFilter' }),
)

export type AssociatedTranscriptFilter = v.InferOutput<typeof AssociatedTranscriptFilterSchema>

export const StartBotRecommendationResponseSchema = v.pipe(
  v.partial(
    v.object({
      botId: v.intersect([
        IdSchema,
        v.pipe(
          v.any(),
          v.description('The unique identifier of the bot containing the bot recommendation.'),
        ),
      ]),
      botVersion: v.intersect([
        DraftBotVersionSchema,
        v.pipe(v.any(), v.description('The version of the bot containing the bot recommendation.')),
      ]),
      localeId: v.intersect([
        LocaleIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier of the language and locale of the bot recommendation to start. The string must match one of the supported locales. For more information, see <a href="https://docs.aws.amazon.com/lexv2/latest/dg/how-languages.html">Supported languages</a> ',
          ),
        ),
      ]),
      botRecommendationStatus: v.intersect([
        BotRecommendationStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The status of the bot recommendation.</p> <p>If the status is Failed, then the reasons for the failure are listed in the failureReasons field. </p>',
          ),
        ),
      ]),
      botRecommendationId: v.intersect([
        IdSchema,
        v.pipe(
          v.any(),
          v.description('The identifier of the bot recommendation that you have created.'),
        ),
      ]),
      creationDateTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'A timestamp of the date and time that the bot recommendation was created.',
          ),
        ),
      ]),
      transcriptSourceSetting: v.intersect([
        TranscriptSourceSettingSchema,
        v.pipe(
          v.any(),
          v.description(
            'The object representing the Amazon S3 bucket containing the transcript, as well as the associated metadata.',
          ),
        ),
      ]),
      encryptionSetting: v.intersect([
        EncryptionSettingSchema,
        v.pipe(
          v.any(),
          v.description(
            'The object representing the passwords that were used to encrypt the data related to the bot recommendation results, as well as the KMS key ARN used to encrypt the associated metadata.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'StartBotRecommendationResponse' }),
)

export type StartBotRecommendationResponse = v.InferOutput<
  typeof StartBotRecommendationResponseSchema
>

export const StartImportResponseSchema = v.pipe(
  v.partial(
    v.object({
      importId: v.intersect([
        IdSchema,
        v.pipe(v.any(), v.description('A unique identifier for the import.')),
      ]),
      resourceSpecification: v.intersect([
        ImportResourceSpecificationSchema,
        v.pipe(v.any(), v.description('The parameters used when importing the resource.')),
      ]),
      mergeStrategy: v.intersect([
        MergeStrategySchema,
        v.pipe(
          v.any(),
          v.description(
            'The strategy used when there was a name conflict between the imported resource and an existing resource. When the merge strategy is <code>FailOnConflict</code> existing resources are not overwritten and the import fails.',
          ),
        ),
      ]),
      importStatus: v.intersect([
        ImportStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The current status of the import. When the status is <code>Complete</code> the bot, bot alias, or custom vocabulary is ready to use.',
          ),
        ),
      ]),
      creationDateTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The date and time that the import request was created.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'StartImportResponse' }),
)

export type StartImportResponse = v.InferOutput<typeof StartImportResponseSchema>

export const StopBotRecommendationResponseSchema = v.pipe(
  v.partial(
    v.object({
      botId: v.intersect([
        IdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique identifier of the bot containing the bot recommendation that is being stopped.',
          ),
        ),
      ]),
      botVersion: v.intersect([
        DraftBotVersionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The version of the bot containing the recommendation that is being stopped.',
          ),
        ),
      ]),
      localeId: v.intersect([
        LocaleIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier of the language and locale of the bot response to stop. The string must match one of the supported locales. For more information, see <a href="https://docs.aws.amazon.com/lexv2/latest/dg/how-languages.html">Supported languages</a> ',
          ),
        ),
      ]),
      botRecommendationStatus: v.intersect([
        BotRecommendationStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The status of the bot recommendation. If the status is Failed, then the reasons for the failure are listed in the failureReasons field.',
          ),
        ),
      ]),
      botRecommendationId: v.intersect([
        IdSchema,
        v.pipe(
          v.any(),
          v.description('The unique identifier of the bot recommendation that is being stopped.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'StopBotRecommendationResponse' }),
)

export type StopBotRecommendationResponse = v.InferOutput<
  typeof StopBotRecommendationResponseSchema
>

export const TagResourceResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'TagResourceResponse' }),
)

export type TagResourceResponse = v.InferOutput<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UntagResourceResponse' }),
)

export type UntagResourceResponse = v.InferOutput<typeof UntagResourceResponseSchema>

export const TagKeySchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
  v.metadata({ ref: 'TagKey' }),
)

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const UpdateBotResponseSchema = v.pipe(
  v.partial(
    v.object({
      botId: v.intersect([
        IdSchema,
        v.pipe(v.any(), v.description('The unique identifier of the bot that was updated.')),
      ]),
      botName: v.intersect([
        NameSchema,
        v.pipe(v.any(), v.description('The name of the bot after the update.')),
      ]),
      description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('The description of the bot after the update.')),
      ]),
      roleArn: v.intersect([
        RoleArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the IAM role used by the bot after the update.',
          ),
        ),
      ]),
      dataPrivacy: v.intersect([
        DataPrivacySchema,
        v.pipe(v.any(), v.description('The data privacy settings for the bot after the update.')),
      ]),
      idleSessionTTLInSeconds: v.intersect([
        SessionTTLSchema,
        v.pipe(
          v.any(),
          v.description('The session timeout, in seconds, for the bot after the update.'),
        ),
      ]),
      botStatus: v.intersect([
        BotStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'Shows the current status of the bot. The bot is first in the <code>Creating</code> status. Once the bot is read for use, it changes to the <code>Available</code> status. After the bot is created, you can use the <code>DRAFT</code> version of the bot.',
          ),
        ),
      ]),
      creationDateTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('A timestamp of the date and time that the bot was created.'),
        ),
      ]),
      lastUpdatedDateTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('A timestamp of the date and time that the bot was last updated.'),
        ),
      ]),
      botType: v.intersect([
        BotTypeSchema,
        v.pipe(v.any(), v.description('The type of the bot that was updated.')),
      ]),
      botMembers: v.intersect([
        BotMembersSchema,
        v.pipe(v.any(), v.description('The list of bot members in the network that was updated.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateBotResponse' }),
)

export type UpdateBotResponse = v.InferOutput<typeof UpdateBotResponseSchema>

export const UpdateBotAliasResponseSchema = v.pipe(
  v.partial(
    v.object({
      botAliasId: v.intersect([
        BotAliasIdSchema,
        v.pipe(v.any(), v.description('The identifier of the updated bot alias.')),
      ]),
      botAliasName: v.intersect([
        NameSchema,
        v.pipe(v.any(), v.description('The updated name of the bot alias.')),
      ]),
      description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('The updated description of the bot alias.')),
      ]),
      botVersion: v.intersect([
        BotVersionSchema,
        v.pipe(v.any(), v.description('The updated version of the bot that the alias points to.')),
      ]),
      botAliasLocaleSettings: v.intersect([
        BotAliasLocaleSettingsMapSchema,
        v.pipe(
          v.any(),
          v.description('The updated Lambda functions to use in each locale for the bot alias.'),
        ),
      ]),
      conversationLogSettings: v.intersect([
        ConversationLogSettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The updated settings for storing conversation logs in Amazon CloudWatch Logs and Amazon S3 buckets.',
          ),
        ),
      ]),
      sentimentAnalysisSettings: SentimentAnalysisSettingsSchema,
      botAliasStatus: v.intersect([
        BotAliasStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The current status of the bot alias. When the status is <code>Available</code> the alias is ready for use.',
          ),
        ),
      ]),
      botId: v.intersect([
        IdSchema,
        v.pipe(v.any(), v.description('The identifier of the bot with the updated alias.')),
      ]),
      creationDateTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('A timestamp of the date and time that the bot was created.'),
        ),
      ]),
      lastUpdatedDateTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('A timestamp of the date and time that the bot was last updated.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateBotAliasResponse' }),
)

export type UpdateBotAliasResponse = v.InferOutput<typeof UpdateBotAliasResponseSchema>

export const UpdateBotLocaleResponseSchema = v.pipe(
  v.partial(
    v.object({
      botId: v.intersect([
        IdSchema,
        v.pipe(
          v.any(),
          v.description('The identifier of the bot that contains the updated locale.'),
        ),
      ]),
      botVersion: v.intersect([
        DraftBotVersionSchema,
        v.pipe(v.any(), v.description('The version of the bot that contains the updated locale.')),
      ]),
      localeId: v.intersect([
        LocaleIdSchema,
        v.pipe(v.any(), v.description('The language and locale of the updated bot locale.')),
      ]),
      localeName: v.intersect([
        LocaleNameSchema,
        v.pipe(v.any(), v.description('The updated locale name for the locale.')),
      ]),
      description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('The updated description of the locale.')),
      ]),
      nluIntentConfidenceThreshold: v.intersect([
        ConfidenceThresholdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The updated confidence threshold for inserting the <code>AMAZON.FallbackIntent</code> and <code>AMAZON.KendraSearchIntent</code> intents in the list of possible intents for an utterance.',
          ),
        ),
      ]),
      voiceSettings: v.intersect([
        VoiceSettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The updated Amazon Polly voice to use for voice interaction with the user.',
          ),
        ),
      ]),
      botLocaleStatus: v.intersect([
        BotLocaleStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The current status of the locale. When the bot status is <code>Built</code> the locale is ready for use.',
          ),
        ),
      ]),
      failureReasons: v.intersect([
        FailureReasonsSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the <code>botLocaleStatus</code> is <code>Failed</code>, the <code>failureReasons</code> field lists the errors that occurred while building the bot.',
          ),
        ),
      ]),
      creationDateTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('A timestamp of the date and time that the locale was created.'),
        ),
      ]),
      lastUpdatedDateTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('A timestamp of the date and time that the locale was last updated.'),
        ),
      ]),
      recommendedActions: v.intersect([
        RecommendedActionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Recommended actions to take to resolve an error in the <code>failureReasons</code> field.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateBotLocaleResponse' }),
)

export type UpdateBotLocaleResponse = v.InferOutput<typeof UpdateBotLocaleResponseSchema>

export const UpdateBotRecommendationResponseSchema = v.pipe(
  v.partial(
    v.object({
      botId: v.intersect([
        IdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique identifier of the bot containing the bot recommendation that has been updated.',
          ),
        ),
      ]),
      botVersion: v.intersect([
        DraftBotVersionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The version of the bot containing the bot recommendation that has been updated.',
          ),
        ),
      ]),
      localeId: v.intersect([
        LocaleIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier of the language and locale of the bot recommendation to update. The string must match one of the supported locales. For more information, see <a href="https://docs.aws.amazon.com/lexv2/latest/dg/how-languages.html">Supported languages</a> ',
          ),
        ),
      ]),
      botRecommendationStatus: v.intersect([
        BotRecommendationStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The status of the bot recommendation.</p> <p>If the status is Failed, then the reasons for the failure are listed in the failureReasons field. </p>',
          ),
        ),
      ]),
      botRecommendationId: v.intersect([
        IdSchema,
        v.pipe(
          v.any(),
          v.description('The unique identifier of the bot recommendation to be updated.'),
        ),
      ]),
      creationDateTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'A timestamp of the date and time that the bot recommendation was created.',
          ),
        ),
      ]),
      lastUpdatedDateTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'A timestamp of the date and time that the bot recommendation was last updated.',
          ),
        ),
      ]),
      transcriptSourceSetting: v.intersect([
        TranscriptSourceSettingSchema,
        v.pipe(
          v.any(),
          v.description(
            'The object representing the Amazon S3 bucket containing the transcript, as well as the associated metadata.',
          ),
        ),
      ]),
      encryptionSetting: v.intersect([
        EncryptionSettingSchema,
        v.pipe(
          v.any(),
          v.description(
            'The object representing the passwords that were used to encrypt the data related to the bot recommendation results, as well as the KMS key ARN used to encrypt the associated metadata.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateBotRecommendationResponse' }),
)

export type UpdateBotRecommendationResponse = v.InferOutput<
  typeof UpdateBotRecommendationResponseSchema
>

export const UpdateExportResponseSchema = v.pipe(
  v.partial(
    v.object({
      exportId: v.intersect([
        IdSchema,
        v.pipe(v.any(), v.description('The unique identifier Amazon Lex assigned to the export.')),
      ]),
      resourceSpecification: v.intersect([
        ExportResourceSpecificationSchema,
        v.pipe(
          v.any(),
          v.description(
            'A description of the type of resource that was exported, either a bot or a bot locale.',
          ),
        ),
      ]),
      fileFormat: v.intersect([
        ImportExportFileFormatSchema,
        v.pipe(
          v.any(),
          v.description(
            'The file format used for the files that define the resource. The <code>TSV</code> format is required to export a custom vocabulary only; otherwise use <code>LexJson</code> format.',
          ),
        ),
      ]),
      exportStatus: v.intersect([
        ExportStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The status of the export. When the status is <code>Completed</code> the export archive is available for download.',
          ),
        ),
      ]),
      creationDateTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The date and time that the export was created.')),
      ]),
      lastUpdatedDateTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The date and time that the export was last updated.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateExportResponse' }),
)

export type UpdateExportResponse = v.InferOutput<typeof UpdateExportResponseSchema>

export const UpdateIntentResponseSchema = v.pipe(
  v.partial(
    v.object({
      intentId: v.intersect([
        IdSchema,
        v.pipe(v.any(), v.description('The identifier of the intent that was updated.')),
      ]),
      intentName: v.intersect([
        NameSchema,
        v.pipe(v.any(), v.description('The updated name of the intent.')),
      ]),
      description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('The updated description of the intent.')),
      ]),
      parentIntentSignature: v.intersect([
        IntentSignatureSchema,
        v.pipe(
          v.any(),
          v.description('The updated built-in intent that is the parent of this intent.'),
        ),
      ]),
      sampleUtterances: v.intersect([
        SampleUtterancesListSchema,
        v.pipe(v.any(), v.description('The updated list of sample utterances for the intent.')),
      ]),
      dialogCodeHook: v.intersect([
        DialogCodeHookSettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The updated Lambda function called during each turn of the conversation with the user.',
          ),
        ),
      ]),
      fulfillmentCodeHook: v.intersect([
        FulfillmentCodeHookSettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The updated Lambda function called when the intent is ready for fulfillment.',
          ),
        ),
      ]),
      slotPriorities: v.intersect([
        SlotPrioritiesListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The updated list of slots and their priorities that are elicited from the user for the intent.',
          ),
        ),
      ]),
      intentConfirmationSetting: v.intersect([
        IntentConfirmationSettingSchema,
        v.pipe(
          v.any(),
          v.description(
            'The updated prompts that Amazon Lex sends to the user to confirm the completion of an intent.',
          ),
        ),
      ]),
      intentClosingSetting: v.intersect([
        IntentClosingSettingSchema,
        v.pipe(
          v.any(),
          v.description(
            'The updated response that Amazon Lex sends the user when the intent is closed.',
          ),
        ),
      ]),
      inputContexts: v.intersect([
        InputContextsListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The updated list of contexts that must be active for the intent to be considered by Amazon Lex.',
          ),
        ),
      ]),
      outputContexts: v.intersect([
        OutputContextsListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The updated list of contexts that Amazon Lex activates when the intent is fulfilled.',
          ),
        ),
      ]),
      kendraConfiguration: v.intersect([
        KendraConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The updated configuration for connecting to an Amazon Kendra index with the <code>AMAZON.KendraSearchIntent</code> intent.',
          ),
        ),
      ]),
      botId: v.intersect([
        IdSchema,
        v.pipe(v.any(), v.description('The identifier of the bot that contains the intent.')),
      ]),
      botVersion: v.intersect([
        DraftBotVersionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The version of the bot that contains the intent. Will always be <code>DRAFT</code>.',
          ),
        ),
      ]),
      localeId: v.intersect([
        LocaleIdSchema,
        v.pipe(v.any(), v.description('The updated language and locale of the intent.')),
      ]),
      creationDateTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('A timestamp of when the intent was created.')),
      ]),
      lastUpdatedDateTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('A timestamp of the last time that the intent was modified.'),
        ),
      ]),
      initialResponseSetting: v.intersect([
        InitialResponseSettingSchema,
        v.pipe(v.any(), v.description('<p/>')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateIntentResponse' }),
)

export type UpdateIntentResponse = v.InferOutput<typeof UpdateIntentResponseSchema>

export const UpdateResourcePolicyResponseSchema = v.pipe(
  v.partial(
    v.object({
      resourceArn: v.intersect([
        AmazonResourceNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the bot or bot alias that the resource policy is attached to.',
          ),
        ),
      ]),
      revisionId: v.intersect([
        RevisionIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The current revision of the resource policy. Use the revision ID to make sure that you are updating the most current version of a resource policy when you add a policy statement to a resource, delete a resource, or update a resource.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateResourcePolicyResponse' }),
)

export type UpdateResourcePolicyResponse = v.InferOutput<typeof UpdateResourcePolicyResponseSchema>

export const UpdateSlotResponseSchema = v.pipe(
  v.partial(
    v.object({
      slotId: v.intersect([
        IdSchema,
        v.pipe(v.any(), v.description('The unique identifier of the slot that was updated.')),
      ]),
      slotName: v.intersect([
        NameSchema,
        v.pipe(v.any(), v.description('The updated name of the slot.')),
      ]),
      description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('The updated description of the bot.')),
      ]),
      slotTypeId: v.intersect([
        BuiltInOrCustomSlotTypeIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The updated identifier of the slot type that provides values for the slot.',
          ),
        ),
      ]),
      valueElicitationSetting: v.intersect([
        SlotValueElicitationSettingSchema,
        v.pipe(
          v.any(),
          v.description(
            'The updated prompts that Amazon Lex sends to the user to elicit a response that provides a value for the slot.',
          ),
        ),
      ]),
      obfuscationSetting: v.intersect([
        ObfuscationSettingSchema,
        v.pipe(
          v.any(),
          v.description(
            'The updated setting that determines whether the slot value is obfuscated in the Amazon CloudWatch logs.',
          ),
        ),
      ]),
      botId: v.intersect([
        IdSchema,
        v.pipe(v.any(), v.description('The identifier of the bot that contains the slot.')),
      ]),
      botVersion: v.intersect([
        DraftBotVersionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier of the slot version that contains the slot. Will always be <code>DRAFT</code>.',
          ),
        ),
      ]),
      localeId: v.intersect([
        LocaleIdSchema,
        v.pipe(v.any(), v.description('The locale that contains the slot.')),
      ]),
      intentId: v.intersect([
        IdSchema,
        v.pipe(v.any(), v.description('The intent that contains the slot.')),
      ]),
      creationDateTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The timestamp of the date and time that the slot was created.'),
        ),
      ]),
      lastUpdatedDateTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The timestamp of the date and time that the slot was last updated.'),
        ),
      ]),
      multipleValuesSetting: v.intersect([
        MultipleValuesSettingSchema,
        v.pipe(
          v.any(),
          v.description('Indicates whether the slot accepts multiple values in one response.'),
        ),
      ]),
      subSlotSetting: v.intersect([
        SubSlotSettingSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifications for the constituent sub slots and the expression for the composite slot.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateSlotResponse' }),
)

export type UpdateSlotResponse = v.InferOutput<typeof UpdateSlotResponseSchema>

export const UpdateSlotTypeResponseSchema = v.pipe(
  v.partial(
    v.object({
      slotTypeId: v.intersect([
        IdSchema,
        v.pipe(v.any(), v.description('The unique identifier of the updated slot type.')),
      ]),
      slotTypeName: v.intersect([
        NameSchema,
        v.pipe(v.any(), v.description('The updated name of the slot type.')),
      ]),
      description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('The updated description of the slot type.')),
      ]),
      slotTypeValues: v.intersect([
        SlotTypeValuesSchema,
        v.pipe(v.any(), v.description('The updated values that the slot type provides.')),
      ]),
      valueSelectionSetting: v.intersect([
        SlotValueSelectionSettingSchema,
        v.pipe(
          v.any(),
          v.description(
            'The updated strategy that Amazon Lex uses to determine which value to select from the slot type.',
          ),
        ),
      ]),
      parentSlotTypeSignature: v.intersect([
        SlotTypeSignatureSchema,
        v.pipe(
          v.any(),
          v.description(
            'The updated signature of the built-in slot type that is the parent of this slot type.',
          ),
        ),
      ]),
      botId: v.intersect([
        IdSchema,
        v.pipe(v.any(), v.description('The identifier of the bot that contains the slot type.')),
      ]),
      botVersion: v.intersect([
        DraftBotVersionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The version of the bot that contains the slot type. This is always <code>DRAFT</code>.',
          ),
        ),
      ]),
      localeId: v.intersect([
        LocaleIdSchema,
        v.pipe(v.any(), v.description('The language and locale of the updated slot type.')),
      ]),
      creationDateTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The timestamp of the date and time that the slot type was created.'),
        ),
      ]),
      lastUpdatedDateTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('A timestamp of the date and time that the slot type was last updated.'),
        ),
      ]),
      externalSourceSetting: ExternalSourceSettingSchema,
      compositeSlotTypeSetting: v.intersect([
        CompositeSlotTypeSettingSchema,
        v.pipe(v.any(), v.description('Specifications for a composite slot type.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateSlotTypeResponse' }),
)

export type UpdateSlotTypeResponse = v.InferOutput<typeof UpdateSlotTypeResponseSchema>

export const AggregatedUtterancesFiltersSchema = v.pipe(
  v.pipe(v.array(AggregatedUtterancesFilterSchema), v.length(1)),
  v.metadata({ ref: 'AggregatedUtterancesFilters' }),
)

export type AggregatedUtterancesFilters = v.InferOutput<typeof AggregatedUtterancesFiltersSchema>

export const AggregatedUtterancesSortBySchema = v.pipe(
  v.pipe(
    v.object({
      attribute: v.intersect([
        AggregatedUtterancesSortAttributeSchema,
        v.pipe(v.any(), v.description('The utterance attribute to sort by.')),
      ]),
      order: v.intersect([
        SortOrderSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether to sort the aggregated utterances in ascending or descending order.',
          ),
        ),
      ]),
    }),
    v.description('Specifies attributes for sorting a list of utterances.'),
  ),
  v.metadata({ ref: 'AggregatedUtterancesSortBy' }),
)

export type AggregatedUtterancesSortBy = v.InferOutput<typeof AggregatedUtterancesSortBySchema>

export const AssociatedTranscriptFiltersSchema = v.pipe(
  v.pipe(v.array(AssociatedTranscriptFilterSchema), v.length(1)),
  v.metadata({ ref: 'AssociatedTranscriptFilters' }),
)

export type AssociatedTranscriptFilters = v.InferOutput<typeof AssociatedTranscriptFiltersSchema>

export const CreateCustomVocabularyItemsListSchema = v.pipe(
  v.pipe(v.array(NewCustomVocabularyItemSchema), v.minLength(1), v.maxLength(10)),
  v.metadata({ ref: 'CreateCustomVocabularyItemsList' }),
)

export type CreateCustomVocabularyItemsList = v.InferOutput<
  typeof CreateCustomVocabularyItemsListSchema
>

export const BatchCreateCustomVocabularyItemRequestSchema = v.pipe(
  v.object({
    customVocabularyItemList: v.intersect([
      CreateCustomVocabularyItemsListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of new custom vocabulary items. Each entry must contain a phrase and can optionally contain a displayAs and/or a weight.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'BatchCreateCustomVocabularyItemRequest' }),
)

export type BatchCreateCustomVocabularyItemRequest = v.InferOutput<
  typeof BatchCreateCustomVocabularyItemRequestSchema
>

export const DeleteCustomVocabularyItemsListSchema = v.pipe(
  v.pipe(v.array(CustomVocabularyEntryIdSchema), v.minLength(1), v.maxLength(10)),
  v.metadata({ ref: 'DeleteCustomVocabularyItemsList' }),
)

export type DeleteCustomVocabularyItemsList = v.InferOutput<
  typeof DeleteCustomVocabularyItemsListSchema
>

export const BatchDeleteCustomVocabularyItemRequestSchema = v.pipe(
  v.object({
    customVocabularyItemList: v.intersect([
      DeleteCustomVocabularyItemsListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of custom vocabulary items requested to be deleted. Each entry must contain the unique custom vocabulary entry identifier.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'BatchDeleteCustomVocabularyItemRequest' }),
)

export type BatchDeleteCustomVocabularyItemRequest = v.InferOutput<
  typeof BatchDeleteCustomVocabularyItemRequestSchema
>

export const UpdateCustomVocabularyItemsListSchema = v.pipe(
  v.pipe(v.array(CustomVocabularyItemSchema), v.minLength(1), v.maxLength(10)),
  v.metadata({ ref: 'UpdateCustomVocabularyItemsList' }),
)

export type UpdateCustomVocabularyItemsList = v.InferOutput<
  typeof UpdateCustomVocabularyItemsListSchema
>

export const BatchUpdateCustomVocabularyItemRequestSchema = v.pipe(
  v.object({
    customVocabularyItemList: v.intersect([
      UpdateCustomVocabularyItemsListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of custom vocabulary items with updated fields. Each entry must contain a phrase and can optionally contain a displayAs and/or a weight.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'BatchUpdateCustomVocabularyItemRequest' }),
)

export type BatchUpdateCustomVocabularyItemRequest = v.InferOutput<
  typeof BatchUpdateCustomVocabularyItemRequestSchema
>

export const BotFiltersSchema = v.pipe(
  v.pipe(v.array(BotFilterSchema), v.minLength(1), v.maxLength(2)),
  v.metadata({ ref: 'BotFilters' }),
)

export type BotFilters = v.InferOutput<typeof BotFiltersSchema>

export const BotLocaleFiltersSchema = v.pipe(
  v.pipe(v.array(BotLocaleFilterSchema), v.length(1)),
  v.metadata({ ref: 'BotLocaleFilters' }),
)

export type BotLocaleFilters = v.InferOutput<typeof BotLocaleFiltersSchema>

export const BotLocaleSortBySchema = v.pipe(
  v.pipe(
    v.object({
      attribute: v.intersect([
        BotLocaleSortAttributeSchema,
        v.pipe(v.any(), v.description('The bot locale attribute to sort by.')),
      ]),
      order: v.intersect([
        SortOrderSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether to sort the bot locales in ascending or descending order.',
          ),
        ),
      ]),
    }),
    v.description('Specifies attributes for sorting a list of bot locales.'),
  ),
  v.metadata({ ref: 'BotLocaleSortBy' }),
)

export type BotLocaleSortBy = v.InferOutput<typeof BotLocaleSortBySchema>

export const BotSortBySchema = v.pipe(
  v.pipe(
    v.object({
      attribute: v.intersect([
        BotSortAttributeSchema,
        v.pipe(v.any(), v.description('The attribute to use to sort the list of bots.')),
      ]),
      order: v.intersect([
        SortOrderSchema,
        v.pipe(
          v.any(),
          v.description('The order to sort the list. You can choose ascending or descending.'),
        ),
      ]),
    }),
    v.description('Specifies attributes for sorting a list of bots.'),
  ),
  v.metadata({ ref: 'BotSortBy' }),
)

export type BotSortBy = v.InferOutput<typeof BotSortBySchema>

export const BotVersionSortBySchema = v.pipe(
  v.pipe(
    v.object({
      attribute: v.intersect([
        BotVersionSortAttributeSchema,
        v.pipe(v.any(), v.description('The attribute to use to sort the list of versions.')),
      ]),
      order: v.intersect([
        SortOrderSchema,
        v.pipe(
          v.any(),
          v.description(
            'The order to sort the list. You can specify ascending or descending order.',
          ),
        ),
      ]),
    }),
    v.description('Specifies attributes for sorting a list of bot versions.'),
  ),
  v.metadata({ ref: 'BotVersionSortBy' }),
)

export type BotVersionSortBy = v.InferOutput<typeof BotVersionSortBySchema>

export const BuildBotLocaleRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'BuildBotLocaleRequest' }),
)

export type BuildBotLocaleRequest = v.InferOutput<typeof BuildBotLocaleRequestSchema>

export const BuiltInIntentSortBySchema = v.pipe(
  v.pipe(
    v.object({
      attribute: v.intersect([
        BuiltInIntentSortAttributeSchema,
        v.pipe(
          v.any(),
          v.description('The attribute to use to sort the list of built-in intents.'),
        ),
      ]),
      order: v.intersect([
        SortOrderSchema,
        v.pipe(
          v.any(),
          v.description(
            'The order to sort the list. You can specify ascending or descending order.',
          ),
        ),
      ]),
    }),
    v.description('Specifies attributes for sorting a list of built-in intents.'),
  ),
  v.metadata({ ref: 'BuiltInIntentSortBy' }),
)

export type BuiltInIntentSortBy = v.InferOutput<typeof BuiltInIntentSortBySchema>

export const BuiltInSlotTypeSortBySchema = v.pipe(
  v.pipe(
    v.object({
      attribute: v.intersect([
        BuiltInSlotTypeSortAttributeSchema,
        v.pipe(
          v.any(),
          v.description('The attribute to use to sort the list of built-in intents.'),
        ),
      ]),
      order: v.intersect([
        SortOrderSchema,
        v.pipe(
          v.any(),
          v.description('The order to sort the list. You can choose ascending or descending.'),
        ),
      ]),
    }),
    v.description('Specifies attributes for sorting a list of built-in slot types.'),
  ),
  v.metadata({ ref: 'BuiltInSlotTypeSortBy' }),
)

export type BuiltInSlotTypeSortBy = v.InferOutput<typeof BuiltInSlotTypeSortBySchema>

export const BuiltInsMaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(20), v.maxValue(20)),
  v.metadata({ ref: 'BuiltInsMaxResults' }),
)

export type BuiltInsMaxResults = v.InferOutput<typeof BuiltInsMaxResultsSchema>

export const ConditionKeySchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
  v.metadata({ ref: 'ConditionKey' }),
)

export type ConditionKey = v.InferOutput<typeof ConditionKeySchema>

export const ConditionMapSchema = v.pipe(
  v.record(v.string(), ConditionKeyValueMapSchema),
  v.metadata({ ref: 'ConditionMap' }),
)

export type ConditionMap = v.InferOutput<typeof ConditionMapSchema>

export const ConditionOperatorSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1)),
  v.metadata({ ref: 'ConditionOperator' }),
)

export type ConditionOperator = v.InferOutput<typeof ConditionOperatorSchema>

export const CreateBotAliasRequestSchema = v.pipe(
  v.object({
    botAliasName: v.intersect([
      NameSchema,
      v.pipe(v.any(), v.description('The alias to create. The name must be unique for the bot.')),
    ]),
    description: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(
          v.any(),
          v.description(
            'A description of the alias. Use this description to help identify the alias.',
          ),
        ),
      ]),
    ),
    botVersion: v.optional(
      v.intersect([
        NumericalBotVersionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The version of the bot that this alias points to. You can use the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_UpdateBotAlias.html">UpdateBotAlias</a> operation to change the bot version associated with the alias.',
          ),
        ),
      ]),
    ),
    botAliasLocaleSettings: v.optional(
      v.intersect([
        BotAliasLocaleSettingsMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'Maps configuration information to a specific locale. You can use this parameter to specify a specific Lambda function to run different functions in different locales.',
          ),
        ),
      ]),
    ),
    conversationLogSettings: v.optional(
      v.intersect([
        ConversationLogSettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether Amazon Lex logs text and audio for a conversation with the bot. When you enable conversation logs, text logs store text input, transcripts of audio input, and associated metadata in Amazon CloudWatch Logs. Audio logs store audio input in Amazon S3.',
          ),
        ),
      ]),
    ),
    sentimentAnalysisSettings: v.optional(SentimentAnalysisSettingsSchema),
    tags: v.optional(
      v.intersect([
        TagMapSchema,
        v.pipe(
          v.any(),
          v.description(
            "A list of tags to add to the bot alias. You can only add tags when you create an alias, you can't use the <code>UpdateBotAlias</code> operation to update the tags on a bot alias. To update tags, use the <code>TagResource</code> operation.",
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateBotAliasRequest' }),
)

export type CreateBotAliasRequest = v.InferOutput<typeof CreateBotAliasRequestSchema>

export const CreateBotLocaleRequestSchema = v.pipe(
  v.object({
    localeId: v.intersect([
      LocaleIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The identifier of the language and locale that the bot will be used in. The string must match one of the supported locales. All of the intents, slot types, and slots used in the bot must have the same locale. For more information, see <a href="https://docs.aws.amazon.com/lexv2/latest/dg/how-languages.html">Supported languages</a>.',
        ),
      ),
    ]),
    description: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(
          v.any(),
          v.description(
            'A description of the bot locale. Use this to help identify the bot locale in lists.',
          ),
        ),
      ]),
    ),
    nluIntentConfidenceThreshold: v.intersect([
      ConfidenceThresholdSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Determines the threshold where Amazon Lex will insert the <code>AMAZON.FallbackIntent</code>, <code>AMAZON.KendraSearchIntent</code>, or both when returning alternative intents. <code>AMAZON.FallbackIntent</code> and <code>AMAZON.KendraSearchIntent</code> are only inserted if they are configured for the bot.</p> <p>For example, suppose a bot is configured with the confidence threshold of 0.80 and the <code>AMAZON.FallbackIntent</code>. Amazon Lex returns three alternative intents with the following confidence scores: IntentA (0.70), IntentB (0.60), IntentC (0.50). The response from the <code>RecognizeText</code> operation would be:</p> <ul> <li> <p>AMAZON.FallbackIntent</p> </li> <li> <p>IntentA</p> </li> <li> <p>IntentB</p> </li> <li> <p>IntentC</p> </li> </ul>',
        ),
      ),
    ]),
    voiceSettings: v.optional(
      v.intersect([
        VoiceSettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Polly voice ID that Amazon Lex uses for voice interaction with the user.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateBotLocaleRequest' }),
)

export type CreateBotLocaleRequest = v.InferOutput<typeof CreateBotLocaleRequestSchema>

export const CreateBotRequestSchema = v.pipe(
  v.object({
    botName: v.intersect([
      NameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the bot. The bot name must be unique in the account that creates the bot.',
        ),
      ),
    ]),
    description: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(
          v.any(),
          v.description(
            'A description of the bot. It appears in lists to help you identify a particular bot.',
          ),
        ),
      ]),
    ),
    roleArn: v.intersect([
      RoleArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of an IAM role that has permission to access the bot.',
        ),
      ),
    ]),
    dataPrivacy: v.intersect([
      DataPrivacySchema,
      v.pipe(
        v.any(),
        v.description(
          "Provides information on additional privacy protections Amazon Lex should use with the bot's data.",
        ),
      ),
    ]),
    idleSessionTTLInSeconds: v.intersect([
      SessionTTLSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The time, in seconds, that Amazon Lex should keep information about a user's conversation with the bot. </p> <p>A user interaction remains active for the amount of time specified. If no conversation occurs during this time, the session expires and Amazon Lex deletes any data provided before the timeout.</p> <p>You can specify between 60 (1 minute) and 86,400 (24 hours) seconds.</p>",
        ),
      ),
    ]),
    botTags: v.optional(
      v.intersect([
        TagMapSchema,
        v.pipe(
          v.any(),
          v.description(
            "A list of tags to add to the bot. You can only add tags when you create a bot. You can't use the <code>UpdateBot</code> operation to update tags. To update tags, use the <code>TagResource</code> operation.",
          ),
        ),
      ]),
    ),
    testBotAliasTags: v.optional(
      v.intersect([
        TagMapSchema,
        v.pipe(
          v.any(),
          v.description(
            "A list of tags to add to the test alias for a bot. You can only add tags when you create a bot. You can't use the <code>UpdateAlias</code> operation to update tags. To update tags on the test alias, use the <code>TagResource</code> operation.",
          ),
        ),
      ]),
    ),
    botType: v.optional(
      v.intersect([BotTypeSchema, v.pipe(v.any(), v.description('The type of a bot to create.'))]),
    ),
    botMembers: v.optional(
      v.intersect([
        BotMembersSchema,
        v.pipe(v.any(), v.description('The list of bot members in a network to be created.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateBotRequest' }),
)

export type CreateBotRequest = v.InferOutput<typeof CreateBotRequestSchema>

export const CreateBotVersionRequestSchema = v.pipe(
  v.object({
    description: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(
          v.any(),
          v.description(
            'A description of the version. Use the description to help identify the version in lists.',
          ),
        ),
      ]),
    ),
    botVersionLocaleSpecification: v.intersect([
      BotVersionLocaleSpecificationSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the locales that Amazon Lex adds to this version. You can choose the <code>Draft</code> version or any other previously published version for each locale. When you specify a source version, the locale data is copied from the source version to the new version.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'CreateBotVersionRequest' }),
)

export type CreateBotVersionRequest = v.InferOutput<typeof CreateBotVersionRequestSchema>

export const ImportExportFilePasswordSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
  v.metadata({ ref: 'ImportExportFilePassword' }),
)

export type ImportExportFilePassword = v.InferOutput<typeof ImportExportFilePasswordSchema>

export const CreateExportRequestSchema = v.pipe(
  v.object({
    resourceSpecification: v.intersect([
      ExportResourceSpecificationSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the type of resource to export, either a bot or a bot locale. You can only specify one type of resource to export.',
        ),
      ),
    ]),
    fileFormat: v.intersect([
      ImportExportFileFormatSchema,
      v.pipe(v.any(), v.description('The file format of the bot or bot locale definition files.')),
    ]),
    filePassword: v.optional(
      v.intersect([
        ImportExportFilePasswordSchema,
        v.pipe(
          v.any(),
          v.description(
            'An password to use to encrypt the exported archive. Using a password is optional, but you should encrypt the archive to protect the data in transit between Amazon Lex and your local computer.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateExportRequest' }),
)

export type CreateExportRequest = v.InferOutput<typeof CreateExportRequestSchema>

export const CreateIntentRequestSchema = v.pipe(
  v.object({
    intentName: v.intersect([
      NameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the intent. Intent names must be unique in the locale that contains the intent and cannot match the name of any built-in intent.',
        ),
      ),
    ]),
    description: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(
          v.any(),
          v.description(
            'A description of the intent. Use the description to help identify the intent in lists.',
          ),
        ),
      ]),
    ),
    parentIntentSignature: v.optional(
      v.intersect([
        IntentSignatureSchema,
        v.pipe(
          v.any(),
          v.description('A unique identifier for the built-in intent to base this intent on.'),
        ),
      ]),
    ),
    sampleUtterances: v.optional(
      v.intersect([
        SampleUtterancesListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An array of strings that a user might say to signal the intent. For example, "I want a pizza", or "I want a {PizzaSize} pizza". </p> <p>In an utterance, slot names are enclosed in curly braces ("{", "}") to indicate where they should be displayed in the utterance shown to the user.. </p>',
          ),
        ),
      ]),
    ),
    dialogCodeHook: v.optional(
      v.intersect([
        DialogCodeHookSettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Specifies that Amazon Lex invokes the alias Lambda function for each user input. You can invoke this Lambda function to personalize user interaction.</p> <p>For example, suppose that your bot determines that the user's name is John. You Lambda function might retrieve John's information from a backend database and prepopulate some of the values. For example, if you find that John is gluten intolerant, you might set the corresponding intent slot, <code>glutenIntolerant</code> to <code>true</code>. You might find John's phone number and set the corresponding session attribute.</p>",
          ),
        ),
      ]),
    ),
    fulfillmentCodeHook: v.optional(
      v.intersect([
        FulfillmentCodeHookSettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Specifies that Amazon Lex invokes the alias Lambda function when the intent is ready for fulfillment. You can invoke this function to complete the bot's transaction with the user.</p> <p>For example, in a pizza ordering bot, the Lambda function can look up the closest pizza restaurant to the customer's location and then place an order on the customer's behalf.</p>",
          ),
        ),
      ]),
    ),
    intentConfirmationSetting: v.optional(
      v.intersect([
        IntentConfirmationSettingSchema,
        v.pipe(
          v.any(),
          v.description(
            'Provides prompts that Amazon Lex sends to the user to confirm the completion of an intent. If the user answers "no," the settings contain a statement that is sent to the user to end the intent.',
          ),
        ),
      ]),
    ),
    intentClosingSetting: v.optional(
      v.intersect([
        IntentClosingSettingSchema,
        v.pipe(
          v.any(),
          v.description(
            'Sets the response that Amazon Lex sends to the user when the intent is closed.',
          ),
        ),
      ]),
    ),
    inputContexts: v.optional(
      v.intersect([
        InputContextsListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A list of contexts that must be active for this intent to be considered by Amazon Lex.</p> <p>When an intent has an input context list, Amazon Lex only considers using the intent in an interaction with the user when the specified contexts are included in the active context list for the session. If the contexts are not active, then Amazon Lex will not use the intent.</p> <p>A context can be automatically activated using the <code>outputContexts</code> property or it can be set at runtime.</p> <p> For example, if there are two intents with different input contexts that respond to the same utterances, only the intent with the active context will respond.</p> <p>An intent may have up to 5 input contexts. If an intent has multiple input contexts, all of the contexts must be active to consider the intent.</p>',
          ),
        ),
      ]),
    ),
    outputContexts: v.optional(
      v.intersect([
        OutputContextsListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A lists of contexts that the intent activates when it is fulfilled.</p> <p>You can use an output context to indicate the intents that Amazon Lex should consider for the next turn of the conversation with a customer. </p> <p>When you use the <code>outputContextsList</code> property, all of the contexts specified in the list are activated when the intent is fulfilled. You can set up to 10 output contexts. You can also set the number of conversation turns that the context should be active, or the length of time that the context should be active.</p>',
          ),
        ),
      ]),
    ),
    kendraConfiguration: v.optional(
      v.intersect([
        KendraConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            "Configuration information required to use the <code>AMAZON.KendraSearchIntent</code> intent to connect to an Amazon Kendra index. The <code>AMAZON.KendraSearchIntent</code> intent is called when Amazon Lex can't determine another intent to invoke.",
          ),
        ),
      ]),
    ),
    initialResponseSetting: v.optional(
      v.intersect([
        InitialResponseSettingSchema,
        v.pipe(
          v.any(),
          v.description(
            'Configuration settings for the response that is sent to the user at the beginning of a conversation, before eliciting slot values.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateIntentRequest' }),
)

export type CreateIntentRequest = v.InferOutput<typeof CreateIntentRequestSchema>

export const CreateResourcePolicyRequestSchema = v.pipe(
  v.object({
    policy: v.intersect([
      PolicySchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A resource policy to add to the resource. The policy is a JSON structure that contains one or more statements that define the policy. The policy must follow the IAM syntax. For more information about the contents of a JSON policy document, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies.html"> IAM JSON policy reference </a>. </p> <p>If the policy isn\'t valid, Amazon Lex returns a validation exception.</p>',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'CreateResourcePolicyRequest' }),
)

export type CreateResourcePolicyRequest = v.InferOutput<typeof CreateResourcePolicyRequestSchema>

export const EffectSchema = v.pipe(v.picklist(['Allow', 'Deny']), v.metadata({ ref: 'Effect' }))

export type Effect = v.InferOutput<typeof EffectSchema>

export const PrincipalListSchema = v.pipe(
  v.array(PrincipalSchema),
  v.metadata({ ref: 'PrincipalList' }),
)

export type PrincipalList = v.InferOutput<typeof PrincipalListSchema>

export const OperationListSchema = v.pipe(
  v.array(OperationSchema),
  v.metadata({ ref: 'OperationList' }),
)

export type OperationList = v.InferOutput<typeof OperationListSchema>

export const CreateResourcePolicyStatementRequestSchema = v.pipe(
  v.object({
    statementId: v.intersect([
      NameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the statement. The ID is the same as the <code>Sid</code> IAM property. The statement name must be unique within the policy. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_sid.html">IAM JSON policy elements: Sid</a>. ',
        ),
      ),
    ]),
    effect: v.intersect([
      EffectSchema,
      v.pipe(
        v.any(),
        v.description('Determines whether the statement allows or denies access to the resource.'),
      ),
    ]),
    principal: v.intersect([
      PrincipalListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An IAM principal, such as an IAM users, IAM roles, or AWS services that is allowed or denied access to a resource. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_principal.html">AWS JSON policy elements: Principal</a>.',
        ),
      ),
    ]),
    action: v.intersect([
      OperationListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Lex action that this policy either allows or denies. The action must apply to the resource type of the specified ARN. For more information, see <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_amazonlexv2.html"> Actions, resources, and condition keys for Amazon Lex V2</a>.',
        ),
      ),
    ]),
    condition: v.optional(
      v.intersect([
        ConditionMapSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies a condition when the policy is in effect. If the principal of the policy is a service principal, you must provide two condition blocks, one with a SourceAccount global condition key and one with a SourceArn global condition key.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_condition.html">IAM JSON policy elements: Condition </a>.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateResourcePolicyStatementRequest' }),
)

export type CreateResourcePolicyStatementRequest = v.InferOutput<
  typeof CreateResourcePolicyStatementRequestSchema
>

export const CreateSlotRequestSchema = v.pipe(
  v.object({
    slotName: v.intersect([
      NameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the slot. Slot names must be unique within the bot that contains the slot.',
        ),
      ),
    ]),
    description: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(
          v.any(),
          v.description('A description of the slot. Use this to help identify the slot in lists.'),
        ),
      ]),
    ),
    slotTypeId: v.optional(
      v.intersect([
        BuiltInOrCustomSlotTypeIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique identifier for the slot type associated with this slot. The slot type determines the values that can be entered into the slot.',
          ),
        ),
      ]),
    ),
    valueElicitationSetting: v.intersect([
      SlotValueElicitationSettingSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies prompts that Amazon Lex sends to the user to elicit a response that provides the value for the slot. ',
        ),
      ),
    ]),
    obfuscationSetting: v.optional(
      v.intersect([
        ObfuscationSettingSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Determines how slot values are used in Amazon CloudWatch logs. If the value of the <code>obfuscationSetting</code> parameter is <code>DefaultObfuscation</code>, slot values are obfuscated in the log output. If the value is <code>None</code>, the actual value is present in the log output.</p> <p>The default is to obfuscate values in the CloudWatch logs.</p>',
          ),
        ),
      ]),
    ),
    multipleValuesSetting: v.optional(
      v.intersect([
        MultipleValuesSettingSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Indicates whether the slot returns multiple values in one response. Multi-value slots are only available in the en-US locale. If you set this value to <code>true</code> in any other locale, Amazon Lex throws a <code>ValidationException</code>. </p> <p>If the <code>multipleValuesSetting</code> is not set, the default value is <code>false</code>.</p>',
          ),
        ),
      ]),
    ),
    subSlotSetting: v.optional(
      v.intersect([
        SubSlotSettingSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifications for the constituent sub slots and the expression for the composite slot.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateSlotRequest' }),
)

export type CreateSlotRequest = v.InferOutput<typeof CreateSlotRequestSchema>

export const CreateSlotTypeRequestSchema = v.pipe(
  v.object({
    slotTypeName: v.intersect([
      NameSchema,
      v.pipe(
        v.any(),
        v.description('The name for the slot. A slot type name must be unique within the account.'),
      ),
    ]),
    description: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(
          v.any(),
          v.description(
            'A description of the slot type. Use the description to help identify the slot type in lists.',
          ),
        ),
      ]),
    ),
    slotTypeValues: v.optional(
      v.intersect([
        SlotTypeValuesSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of <code>SlotTypeValue</code> objects that defines the values that the slot type can take. Each value can have a list of synonyms, additional values that help train the machine learning model about the values that it resolves for a slot.',
          ),
        ),
      ]),
    ),
    valueSelectionSetting: v.optional(
      v.intersect([
        SlotValueSelectionSettingSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Determines the strategy that Amazon Lex uses to select a value from the list of possible values. The field can be set to one of the following values:</p> <ul> <li> <p> <code>OriginalValue</code> - Returns the value entered by the user, if the user value is similar to the slot value.</p> </li> <li> <p> <code>TopResolution</code> - If there is a resolution list for the slot, return the first value in the resolution list. If there is no resolution list, return null.</p> </li> </ul> <p>If you don't specify the <code>valueSelectionSetting</code> parameter, the default is <code>OriginalValue</code>.</p>",
          ),
        ),
      ]),
    ),
    parentSlotTypeSignature: v.optional(
      v.intersect([
        SlotTypeSignatureSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The built-in slot type used as a parent of this slot type. When you define a parent slot type, the new slot type has the configuration of the parent slot type.</p> <p>Only <code>AMAZON.AlphaNumeric</code> is supported.</p>',
          ),
        ),
      ]),
    ),
    externalSourceSetting: v.optional(
      v.intersect([
        ExternalSourceSettingSchema,
        v.pipe(
          v.any(),
          v.description('Sets the type of external information used to create the slot type.'),
        ),
      ]),
    ),
    compositeSlotTypeSetting: v.optional(
      v.intersect([
        CompositeSlotTypeSettingSchema,
        v.pipe(v.any(), v.description('Specifications for a composite slot type.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateSlotTypeRequest' }),
)

export type CreateSlotTypeRequest = v.InferOutput<typeof CreateSlotTypeRequestSchema>

export const CreateUploadUrlRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'CreateUploadUrlRequest' }),
)

export type CreateUploadUrlRequest = v.InferOutput<typeof CreateUploadUrlRequestSchema>

export const SkipResourceInUseCheckSchema = v.pipe(
  v.boolean(),
  v.metadata({ ref: 'SkipResourceInUseCheck' }),
)

export type SkipResourceInUseCheck = v.InferOutput<typeof SkipResourceInUseCheckSchema>

export const DeleteBotAliasRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteBotAliasRequest' }),
)

export type DeleteBotAliasRequest = v.InferOutput<typeof DeleteBotAliasRequestSchema>

export const DeleteBotLocaleRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteBotLocaleRequest' }),
)

export type DeleteBotLocaleRequest = v.InferOutput<typeof DeleteBotLocaleRequestSchema>

export const DeleteBotRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteBotRequest' }),
)

export type DeleteBotRequest = v.InferOutput<typeof DeleteBotRequestSchema>

export const DeleteBotVersionRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteBotVersionRequest' }),
)

export type DeleteBotVersionRequest = v.InferOutput<typeof DeleteBotVersionRequestSchema>

export const DeleteCustomVocabularyRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteCustomVocabularyRequest' }),
)

export type DeleteCustomVocabularyRequest = v.InferOutput<
  typeof DeleteCustomVocabularyRequestSchema
>

export const DeleteExportRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteExportRequest' }),
)

export type DeleteExportRequest = v.InferOutput<typeof DeleteExportRequestSchema>

export const DeleteImportRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteImportRequest' }),
)

export type DeleteImportRequest = v.InferOutput<typeof DeleteImportRequestSchema>

export const DeleteIntentRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteIntentRequest' }),
)

export type DeleteIntentRequest = v.InferOutput<typeof DeleteIntentRequestSchema>

export const DeleteResourcePolicyRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteResourcePolicyRequest' }),
)

export type DeleteResourcePolicyRequest = v.InferOutput<typeof DeleteResourcePolicyRequestSchema>

export const DeleteResourcePolicyStatementRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteResourcePolicyStatementRequest' }),
)

export type DeleteResourcePolicyStatementRequest = v.InferOutput<
  typeof DeleteResourcePolicyStatementRequestSchema
>

export const DeleteSlotRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteSlotRequest' }),
)

export type DeleteSlotRequest = v.InferOutput<typeof DeleteSlotRequestSchema>

export const DeleteSlotTypeRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteSlotTypeRequest' }),
)

export type DeleteSlotTypeRequest = v.InferOutput<typeof DeleteSlotTypeRequestSchema>

export const SessionIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[0-9a-zA-Z._:-]+/), v.minCodePoints(2), v.maxCodePoints(100)),
  v.metadata({ ref: 'SessionId' }),
)

export type SessionId = v.InferOutput<typeof SessionIdSchema>

export const DeleteUtterancesRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteUtterancesRequest' }),
)

export type DeleteUtterancesRequest = v.InferOutput<typeof DeleteUtterancesRequestSchema>

export const DescribeBotAliasRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeBotAliasRequest' }),
)

export type DescribeBotAliasRequest = v.InferOutput<typeof DescribeBotAliasRequestSchema>

export const DescribeBotLocaleRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeBotLocaleRequest' }),
)

export type DescribeBotLocaleRequest = v.InferOutput<typeof DescribeBotLocaleRequestSchema>

export const DescribeBotRecommendationRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeBotRecommendationRequest' }),
)

export type DescribeBotRecommendationRequest = v.InferOutput<
  typeof DescribeBotRecommendationRequestSchema
>

export const DescribeBotRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeBotRequest' }),
)

export type DescribeBotRequest = v.InferOutput<typeof DescribeBotRequestSchema>

export const DescribeBotVersionRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeBotVersionRequest' }),
)

export type DescribeBotVersionRequest = v.InferOutput<typeof DescribeBotVersionRequestSchema>

export const DescribeCustomVocabularyMetadataRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeCustomVocabularyMetadataRequest' }),
)

export type DescribeCustomVocabularyMetadataRequest = v.InferOutput<
  typeof DescribeCustomVocabularyMetadataRequestSchema
>

export const DescribeExportRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeExportRequest' }),
)

export type DescribeExportRequest = v.InferOutput<typeof DescribeExportRequestSchema>

export const DescribeImportRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeImportRequest' }),
)

export type DescribeImportRequest = v.InferOutput<typeof DescribeImportRequestSchema>

export const DescribeIntentRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeIntentRequest' }),
)

export type DescribeIntentRequest = v.InferOutput<typeof DescribeIntentRequestSchema>

export const DescribeResourcePolicyRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeResourcePolicyRequest' }),
)

export type DescribeResourcePolicyRequest = v.InferOutput<
  typeof DescribeResourcePolicyRequestSchema
>

export const DescribeSlotRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeSlotRequest' }),
)

export type DescribeSlotRequest = v.InferOutput<typeof DescribeSlotRequestSchema>

export const DescribeSlotTypeRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeSlotTypeRequest' }),
)

export type DescribeSlotTypeRequest = v.InferOutput<typeof DescribeSlotTypeRequestSchema>

export const ExportFiltersSchema = v.pipe(
  v.pipe(v.array(ExportFilterSchema), v.length(1)),
  v.metadata({ ref: 'ExportFilters' }),
)

export type ExportFilters = v.InferOutput<typeof ExportFiltersSchema>

export const ExportSortBySchema = v.pipe(
  v.pipe(
    v.object({
      attribute: v.intersect([
        ExportSortAttributeSchema,
        v.pipe(v.any(), v.description('The export field to use for sorting.')),
      ]),
      order: v.intersect([
        SortOrderSchema,
        v.pipe(v.any(), v.description('The order to sort the list.')),
      ]),
    }),
    v.description('Provides information about sorting a list of exports.'),
  ),
  v.metadata({ ref: 'ExportSortBy' }),
)

export type ExportSortBy = v.InferOutput<typeof ExportSortBySchema>

export const ImportFiltersSchema = v.pipe(
  v.pipe(v.array(ImportFilterSchema), v.length(1)),
  v.metadata({ ref: 'ImportFilters' }),
)

export type ImportFilters = v.InferOutput<typeof ImportFiltersSchema>

export const ImportSortBySchema = v.pipe(
  v.pipe(
    v.object({
      attribute: v.intersect([
        ImportSortAttributeSchema,
        v.pipe(v.any(), v.description('The export field to use for sorting.')),
      ]),
      order: v.intersect([
        SortOrderSchema,
        v.pipe(v.any(), v.description('The order to sort the list.')),
      ]),
    }),
    v.description('Provides information for sorting a list of imports.'),
  ),
  v.metadata({ ref: 'ImportSortBy' }),
)

export type ImportSortBy = v.InferOutput<typeof ImportSortBySchema>

export const IntentFiltersSchema = v.pipe(
  v.pipe(v.array(IntentFilterSchema), v.length(1)),
  v.metadata({ ref: 'IntentFilters' }),
)

export type IntentFilters = v.InferOutput<typeof IntentFiltersSchema>

export const IntentSortBySchema = v.pipe(
  v.pipe(
    v.object({
      attribute: v.intersect([
        IntentSortAttributeSchema,
        v.pipe(v.any(), v.description('The attribute to use to sort the list of intents.')),
      ]),
      order: v.intersect([
        SortOrderSchema,
        v.pipe(
          v.any(),
          v.description('The order to sort the list. You can choose ascending or descending.'),
        ),
      ]),
    }),
    v.description('Specifies attributes for sorting a list of intents.'),
  ),
  v.metadata({ ref: 'IntentSortBy' }),
)

export type IntentSortBy = v.InferOutput<typeof IntentSortBySchema>

export const ListAggregatedUtterancesRequestSchema = v.pipe(
  v.object({
    botAliasId: v.optional(
      v.intersect([
        BotAliasIdSchema,
        v.pipe(
          v.any(),
          v.description(
            "The identifier of the bot alias associated with this request. If you specify the bot alias, you can't specify the bot version.",
          ),
        ),
      ]),
    ),
    botVersion: v.optional(
      v.intersect([
        BotVersionSchema,
        v.pipe(
          v.any(),
          v.description(
            "The identifier of the bot version associated with this request. If you specify the bot version, you can't specify the bot alias.",
          ),
        ),
      ]),
    ),
    localeId: v.intersect([
      LocaleIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The identifier of the language and locale where the utterances were collected. For more information, see <a href="https://docs.aws.amazon.com/lexv2/latest/dg/how-languages.html">Supported languages</a>.',
        ),
      ),
    ]),
    aggregationDuration: v.intersect([
      UtteranceAggregationDurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'The time window for aggregating the utterance information. You can specify a time between one hour and two weeks.',
        ),
      ),
    ]),
    sortBy: v.optional(
      v.intersect([
        AggregatedUtterancesSortBySchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies sorting parameters for the list of utterances. You can sort by the hit count, the missed count, or the number of distinct sessions the utterance appeared in.',
          ),
        ),
      ]),
    ),
    filters: v.optional(
      v.intersect([
        AggregatedUtterancesFiltersSchema,
        v.pipe(
          v.any(),
          v.description(
            'Provides the specification of a filter used to limit the utterances in the response to only those that match the filter specification. You can only specify one filter and one string to filter on.',
          ),
        ),
      ]),
    ),
    maxResults: v.optional(
      v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            "The maximum number of utterances to return in each page of results. If there are fewer results than the maximum page size, only the actual number of results are returned. If you don't specify the <code>maxResults</code> parameter, 1,000 results are returned.",
          ),
        ),
      ]),
    ),
    nextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the response from the <code>ListAggregatedUtterances</code> operation contains more results that specified in the <code>maxResults</code> parameter, a token is returned in the response. Use that token in the <code>nextToken</code> parameter to return the next page of results.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListAggregatedUtterancesRequest' }),
)

export type ListAggregatedUtterancesRequest = v.InferOutput<
  typeof ListAggregatedUtterancesRequestSchema
>

export const ListBotAliasesRequestSchema = v.pipe(
  v.partial(
    v.object({
      maxResults: v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of aliases to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
          ),
        ),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the response from the <code>ListBotAliases</code> operation contains more results than specified in the <code>maxResults</code> parameter, a token is returned in the response. Use that token in the <code>nextToken</code> parameter to return the next page of results.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListBotAliasesRequest' }),
)

export type ListBotAliasesRequest = v.InferOutput<typeof ListBotAliasesRequestSchema>

export const ListBotLocalesRequestSchema = v.pipe(
  v.partial(
    v.object({
      sortBy: v.intersect([
        BotLocaleSortBySchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies sorting parameters for the list of locales. You can sort by locale name in ascending or descending order.',
          ),
        ),
      ]),
      filters: v.intersect([
        BotLocaleFiltersSchema,
        v.pipe(
          v.any(),
          v.description(
            'Provides the specification for a filter used to limit the response to only those locales that match the filter specification. You can only specify one filter and one value to filter on.',
          ),
        ),
      ]),
      maxResults: v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of aliases to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
          ),
        ),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the response from the <code>ListBotLocales</code> operation contains more results than specified in the <code>maxResults</code> parameter, a token is returned in the response. Use that token as the <code>nextToken</code> parameter to return the next page of results. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListBotLocalesRequest' }),
)

export type ListBotLocalesRequest = v.InferOutput<typeof ListBotLocalesRequestSchema>

export const ListBotRecommendationsRequestSchema = v.pipe(
  v.partial(
    v.object({
      maxResults: v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of bot recommendations to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
          ),
        ),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the response from the ListBotRecommendation operation contains more results than specified in the maxResults parameter, a token is returned in the response. Use that token in the nextToken parameter to return the next page of results.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListBotRecommendationsRequest' }),
)

export type ListBotRecommendationsRequest = v.InferOutput<
  typeof ListBotRecommendationsRequestSchema
>

export const ListBotVersionsRequestSchema = v.pipe(
  v.partial(
    v.object({
      sortBy: v.intersect([
        BotVersionSortBySchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies sorting parameters for the list of versions. You can specify that the list be sorted by version name in either ascending or descending order.',
          ),
        ),
      ]),
      maxResults: v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of versions to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
          ),
        ),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the response to the <code>ListBotVersion</code> operation contains more results than specified in the <code>maxResults</code> parameter, a token is returned in the response. Use that token in the <code>nextToken</code> parameter to return the next page of results.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListBotVersionsRequest' }),
)

export type ListBotVersionsRequest = v.InferOutput<typeof ListBotVersionsRequestSchema>

export const ListBotsRequestSchema = v.pipe(
  v.partial(
    v.object({
      sortBy: v.intersect([
        BotSortBySchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies sorting parameters for the list of bots. You can specify that the list be sorted by bot name in ascending or descending order.',
          ),
        ),
      ]),
      filters: v.intersect([
        BotFiltersSchema,
        v.pipe(
          v.any(),
          v.description(
            'Provides the specification of a filter used to limit the bots in the response to only those that match the filter specification. You can only specify one filter and one string to filter on.',
          ),
        ),
      ]),
      maxResults: v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of bots to return in each page of results. If there are fewer results than the maximum page size, only the actual number of results are returned.',
          ),
        ),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>If the response from the <code>ListBots</code> operation contains more results than specified in the <code>maxResults</code> parameter, a token is returned in the response. </p> <p>Use the returned token in the <code>nextToken</code> parameter of a <code>ListBots</code> request to return the next page of results. For a complete set of results, call the <code>ListBots</code> operation until the <code>nextToken</code> returned in the response is null.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListBotsRequest' }),
)

export type ListBotsRequest = v.InferOutput<typeof ListBotsRequestSchema>

export const ListBuiltInIntentsRequestSchema = v.pipe(
  v.partial(
    v.object({
      sortBy: v.intersect([
        BuiltInIntentSortBySchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies sorting parameters for the list of built-in intents. You can specify that the list be sorted by the built-in intent signature in either ascending or descending order.',
          ),
        ),
      ]),
      maxResults: v.intersect([
        BuiltInsMaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of built-in intents to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
          ),
        ),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the response from the <code>ListBuiltInIntents</code> operation contains more results than specified in the <code>maxResults</code> parameter, a token is returned in the response. Use that token in the <code>nextToken</code> parameter to return the next page of results.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListBuiltInIntentsRequest' }),
)

export type ListBuiltInIntentsRequest = v.InferOutput<typeof ListBuiltInIntentsRequestSchema>

export const ListBuiltInSlotTypesRequestSchema = v.pipe(
  v.partial(
    v.object({
      sortBy: v.intersect([
        BuiltInSlotTypeSortBySchema,
        v.pipe(
          v.any(),
          v.description(
            'Determines the sort order for the response from the <code>ListBuiltInSlotTypes</code> operation. You can choose to sort by the slot type signature in either ascending or descending order.',
          ),
        ),
      ]),
      maxResults: v.intersect([
        BuiltInsMaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of built-in slot types to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
          ),
        ),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the response from the <code>ListBuiltInSlotTypes</code> operation contains more results than specified in the <code>maxResults</code> parameter, a token is returned in the response. Use that token in the <code>nextToken</code> parameter to return the next page of results.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListBuiltInSlotTypesRequest' }),
)

export type ListBuiltInSlotTypesRequest = v.InferOutput<typeof ListBuiltInSlotTypesRequestSchema>

export const ListCustomVocabularyItemsRequestSchema = v.pipe(
  v.partial(
    v.object({
      maxResults: v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description('The maximum number of items returned by the list operation.'),
        ),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description('The nextToken identifier to the list custom vocabulary request.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListCustomVocabularyItemsRequest' }),
)

export type ListCustomVocabularyItemsRequest = v.InferOutput<
  typeof ListCustomVocabularyItemsRequestSchema
>

export const ListExportsRequestSchema = v.pipe(
  v.partial(
    v.object({
      botId: v.intersect([
        IdSchema,
        v.pipe(
          v.any(),
          v.description('The unique identifier that Amazon Lex assigned to the bot.'),
        ),
      ]),
      botVersion: v.intersect([
        BotVersionSchema,
        v.pipe(v.any(), v.description('The version of the bot to list exports for. ')),
      ]),
      sortBy: v.intersect([
        ExportSortBySchema,
        v.pipe(
          v.any(),
          v.description(
            'Determines the field that the list of exports is sorted by. You can sort by the <code>LastUpdatedDateTime</code> field in ascending or descending order.',
          ),
        ),
      ]),
      filters: v.intersect([
        ExportFiltersSchema,
        v.pipe(
          v.any(),
          v.description(
            'Provides the specification of a filter used to limit the exports in the response to only those that match the filter specification. You can only specify one filter and one string to filter on.',
          ),
        ),
      ]),
      maxResults: v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of exports to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
          ),
        ),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>If the response from the <code>ListExports</code> operation contains more results that specified in the <code>maxResults</code> parameter, a token is returned in the response. </p> <p>Use the returned token in the <code>nextToken</code> parameter of a <code>ListExports</code> request to return the next page of results. For a complete set of results, call the <code>ListExports</code> operation until the <code>nextToken</code> returned in the response is null.</p>',
          ),
        ),
      ]),
      localeId: v.intersect([
        LocaleIdSchema,
        v.pipe(
          v.any(),
          v.description(
            "Specifies the resources that should be exported. If you don't specify a resource type in the <code>filters</code> parameter, both bot locales and custom vocabularies are exported.",
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListExportsRequest' }),
)

export type ListExportsRequest = v.InferOutput<typeof ListExportsRequestSchema>

export const ListImportsRequestSchema = v.pipe(
  v.partial(
    v.object({
      botId: v.intersect([
        IdSchema,
        v.pipe(
          v.any(),
          v.description('The unique identifier that Amazon Lex assigned to the bot.'),
        ),
      ]),
      botVersion: v.intersect([
        DraftBotVersionSchema,
        v.pipe(v.any(), v.description('The version of the bot to list imports for.')),
      ]),
      sortBy: v.intersect([
        ImportSortBySchema,
        v.pipe(
          v.any(),
          v.description(
            'Determines the field that the list of imports is sorted by. You can sort by the <code>LastUpdatedDateTime</code> field in ascending or descending order.',
          ),
        ),
      ]),
      filters: v.intersect([
        ImportFiltersSchema,
        v.pipe(
          v.any(),
          v.description(
            'Provides the specification of a filter used to limit the bots in the response to only those that match the filter specification. You can only specify one filter and one string to filter on.',
          ),
        ),
      ]),
      maxResults: v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of imports to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
          ),
        ),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>If the response from the <code>ListImports</code> operation contains more results than specified in the <code>maxResults</code> parameter, a token is returned in the response.</p> <p>Use the returned token in the <code>nextToken</code> parameter of a <code>ListImports</code> request to return the next page of results. For a complete set of results, call the <code>ListImports</code> operation until the <code>nextToken</code> returned in the response is null.</p>',
          ),
        ),
      ]),
      localeId: v.intersect([
        LocaleIdSchema,
        v.pipe(
          v.any(),
          v.description(
            "Specifies the locale that should be present in the list. If you don't specify a resource type in the <code>filters</code> parameter, the list contains both bot locales and custom vocabularies.",
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListImportsRequest' }),
)

export type ListImportsRequest = v.InferOutput<typeof ListImportsRequestSchema>

export const ListIntentsRequestSchema = v.pipe(
  v.partial(
    v.object({
      sortBy: v.intersect([
        IntentSortBySchema,
        v.pipe(
          v.any(),
          v.description(
            'Determines the sort order for the response from the <code>ListIntents</code> operation. You can choose to sort by the intent name or last updated date in either ascending or descending order.',
          ),
        ),
      ]),
      filters: v.intersect([
        IntentFiltersSchema,
        v.pipe(
          v.any(),
          v.description(
            'Provides the specification of a filter used to limit the intents in the response to only those that match the filter specification. You can only specify one filter and only one string to filter on.',
          ),
        ),
      ]),
      maxResults: v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of intents to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
          ),
        ),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>If the response from the <code>ListIntents</code> operation contains more results than specified in the <code>maxResults</code> parameter, a token is returned in the response.</p> <p>Use the returned token in the <code>nextToken</code> parameter of a <code>ListIntents</code> request to return the next page of results. For a complete set of results, call the <code>ListIntents</code> operation until the <code>nextToken</code> returned in the response is null.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListIntentsRequest' }),
)

export type ListIntentsRequest = v.InferOutput<typeof ListIntentsRequestSchema>

export const ListRecommendedIntentsRequestSchema = v.pipe(
  v.partial(
    v.object({
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the response from the ListRecommendedIntents operation contains more results than specified in the maxResults parameter, a token is returned in the response. Use that token in the nextToken parameter to return the next page of results.',
          ),
        ),
      ]),
      maxResults: v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of bot recommendations to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListRecommendedIntentsRequest' }),
)

export type ListRecommendedIntentsRequest = v.InferOutput<
  typeof ListRecommendedIntentsRequestSchema
>

export const SlotTypeSortBySchema = v.pipe(
  v.pipe(
    v.object({
      attribute: v.intersect([
        SlotTypeSortAttributeSchema,
        v.pipe(v.any(), v.description('The attribute to use to sort the list of slot types.')),
      ]),
      order: v.intersect([
        SortOrderSchema,
        v.pipe(
          v.any(),
          v.description('The order to sort the list. You can say ascending or descending.'),
        ),
      ]),
    }),
    v.description('Specifies attributes for sorting a list of slot types.'),
  ),
  v.metadata({ ref: 'SlotTypeSortBy' }),
)

export type SlotTypeSortBy = v.InferOutput<typeof SlotTypeSortBySchema>

export const SlotTypeFiltersSchema = v.pipe(
  v.pipe(v.array(SlotTypeFilterSchema), v.length(1)),
  v.metadata({ ref: 'SlotTypeFilters' }),
)

export type SlotTypeFilters = v.InferOutput<typeof SlotTypeFiltersSchema>

export const ListSlotTypesRequestSchema = v.pipe(
  v.partial(
    v.object({
      sortBy: v.intersect([
        SlotTypeSortBySchema,
        v.pipe(
          v.any(),
          v.description(
            'Determines the sort order for the response from the <code>ListSlotTypes</code> operation. You can choose to sort by the slot type name or last updated date in either ascending or descending order.',
          ),
        ),
      ]),
      filters: v.intersect([
        SlotTypeFiltersSchema,
        v.pipe(
          v.any(),
          v.description(
            'Provides the specification of a filter used to limit the slot types in the response to only those that match the filter specification. You can only specify one filter and only one string to filter on.',
          ),
        ),
      ]),
      maxResults: v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of slot types to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
          ),
        ),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the response from the <code>ListSlotTypes</code> operation contains more results than specified in the <code>maxResults</code> parameter, a token is returned in the response. Use that token in the <code>nextToken</code> parameter to return the next page of results.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListSlotTypesRequest' }),
)

export type ListSlotTypesRequest = v.InferOutput<typeof ListSlotTypesRequestSchema>

export const SlotSortBySchema = v.pipe(
  v.pipe(
    v.object({
      attribute: v.intersect([
        SlotSortAttributeSchema,
        v.pipe(v.any(), v.description('The attribute to use to sort the list.')),
      ]),
      order: v.intersect([
        SortOrderSchema,
        v.pipe(
          v.any(),
          v.description('The order to sort the list. You can choose ascending or descending.'),
        ),
      ]),
    }),
    v.description('Specifies attributes for sorting a list of bots.'),
  ),
  v.metadata({ ref: 'SlotSortBy' }),
)

export type SlotSortBy = v.InferOutput<typeof SlotSortBySchema>

export const SlotFiltersSchema = v.pipe(
  v.pipe(v.array(SlotFilterSchema), v.length(1)),
  v.metadata({ ref: 'SlotFilters' }),
)

export type SlotFilters = v.InferOutput<typeof SlotFiltersSchema>

export const ListSlotsRequestSchema = v.pipe(
  v.partial(
    v.object({
      sortBy: v.intersect([
        SlotSortBySchema,
        v.pipe(
          v.any(),
          v.description(
            'Determines the sort order for the response from the <code>ListSlots</code> operation. You can choose to sort by the slot name or last updated date in either ascending or descending order.',
          ),
        ),
      ]),
      filters: v.intersect([
        SlotFiltersSchema,
        v.pipe(
          v.any(),
          v.description(
            'Provides the specification of a filter used to limit the slots in the response to only those that match the filter specification. You can only specify one filter and only one string to filter on.',
          ),
        ),
      ]),
      maxResults: v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of slots to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
          ),
        ),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the response from the <code>ListSlots</code> operation contains more results than specified in the <code>maxResults</code> parameter, a token is returned in the response. Use that token in the <code>nextToken</code> parameter to return the next page of results.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListSlotsRequest' }),
)

export type ListSlotsRequest = v.InferOutput<typeof ListSlotsRequestSchema>

export const ListTagsForResourceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListTagsForResourceRequest' }),
)

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const PromptAttemptSchema = v.pipe(
  v.pipe(
    v.picklist(['Initial', 'Retry1', 'Retry2', 'Retry3', 'Retry4', 'Retry5']),
    v.description('The attempt name of attempts of a prompt.'),
  ),
  v.metadata({ ref: 'PromptAttempt' }),
)

export type PromptAttempt = v.InferOutput<typeof PromptAttemptSchema>

export const SearchOrderSchema = v.pipe(
  v.picklist(['Ascending', 'Descending']),
  v.metadata({ ref: 'SearchOrder' }),
)

export type SearchOrder = v.InferOutput<typeof SearchOrderSchema>

export const SearchAssociatedTranscriptsRequestSchema = v.pipe(
  v.object({
    searchOrder: v.optional(
      v.intersect([
        SearchOrderSchema,
        v.pipe(
          v.any(),
          v.description(
            'How SearchResults are ordered. Valid values are Ascending or Descending. The default is Descending.',
          ),
        ),
      ]),
    ),
    filters: v.intersect([
      AssociatedTranscriptFiltersSchema,
      v.pipe(v.any(), v.description('A list of filter objects.')),
    ]),
    maxResults: v.optional(
      v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of bot recommendations to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
          ),
        ),
      ]),
    ),
    nextIndex: v.optional(
      v.intersect([
        NextIndexSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the response from the SearchAssociatedTranscriptsRequest operation contains more results than specified in the maxResults parameter, an index is returned in the response. Use that index in the nextIndex parameter to return the next page of results.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'SearchAssociatedTranscriptsRequest' }),
)

export type SearchAssociatedTranscriptsRequest = v.InferOutput<
  typeof SearchAssociatedTranscriptsRequestSchema
>

export const SlotShapeSchema = v.pipe(
  v.picklist(['Scalar', 'List']),
  v.metadata({ ref: 'SlotShape' }),
)

export type SlotShape = v.InferOutput<typeof SlotShapeSchema>

export const StartBotRecommendationRequestSchema = v.pipe(
  v.object({
    transcriptSourceSetting: v.intersect([
      TranscriptSourceSettingSchema,
      v.pipe(
        v.any(),
        v.description(
          'The object representing the Amazon S3 bucket containing the transcript, as well as the associated metadata.',
        ),
      ),
    ]),
    encryptionSetting: v.optional(
      v.intersect([
        EncryptionSettingSchema,
        v.pipe(
          v.any(),
          v.description(
            'The object representing the passwords that will be used to encrypt the data related to the bot recommendation results, as well as the KMS key ARN used to encrypt the associated metadata.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'StartBotRecommendationRequest' }),
)

export type StartBotRecommendationRequest = v.InferOutput<
  typeof StartBotRecommendationRequestSchema
>

export const StartImportRequestSchema = v.pipe(
  v.object({
    importId: v.intersect([
      IdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The unique identifier for the import. It is included in the response from the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_CreateUploadUrl.html">CreateUploadUrl</a> operation.',
        ),
      ),
    ]),
    resourceSpecification: v.intersect([
      ImportResourceSpecificationSchema,
      v.pipe(
        v.any(),
        v.description('Parameters for creating the bot, bot locale or custom vocabulary.'),
      ),
    ]),
    mergeStrategy: v.intersect([
      MergeStrategySchema,
      v.pipe(
        v.any(),
        v.description(
          'The strategy to use when there is a name conflict between the imported resource and an existing resource. When the merge strategy is <code>FailOnConflict</code> existing resources are not overwritten and the import fails.',
        ),
      ),
    ]),
    filePassword: v.optional(
      v.intersect([
        ImportExportFilePasswordSchema,
        v.pipe(
          v.any(),
          v.description(
            'The password used to encrypt the zip archive that contains the resource definition. You should always encrypt the zip archive to protect it during transit between your site and Amazon Lex.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'StartImportRequest' }),
)

export type StartImportRequest = v.InferOutput<typeof StartImportRequestSchema>

export const StopBotRecommendationRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'StopBotRecommendationRequest' }),
)

export type StopBotRecommendationRequest = v.InferOutput<typeof StopBotRecommendationRequestSchema>

export const TagKeyListSchema = v.pipe(
  v.pipe(v.array(TagKeySchema), v.minLength(0), v.maxLength(200)),
  v.metadata({ ref: 'TagKeyList' }),
)

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const TagResourceRequestSchema = v.pipe(
  v.object({
    tags: v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of tag keys to add to the resource. If a tag key already exists, the existing value is replaced with the new value.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'TagResourceRequest' }),
)

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UntagResourceRequest' }),
)

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateBotAliasRequestSchema = v.pipe(
  v.object({
    botAliasName: v.intersect([
      NameSchema,
      v.pipe(v.any(), v.description('The new name to assign to the bot alias.')),
    ]),
    description: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('The new description to assign to the bot alias.')),
      ]),
    ),
    botVersion: v.optional(
      v.intersect([
        BotVersionSchema,
        v.pipe(v.any(), v.description('The new bot version to assign to the bot alias.')),
      ]),
    ),
    botAliasLocaleSettings: v.optional(
      v.intersect([
        BotAliasLocaleSettingsMapSchema,
        v.pipe(
          v.any(),
          v.description('The new Lambda functions to use in each locale for the bot alias.'),
        ),
      ]),
    ),
    conversationLogSettings: v.optional(
      v.intersect([
        ConversationLogSettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The new settings for storing conversation logs in Amazon CloudWatch Logs and Amazon S3 buckets.',
          ),
        ),
      ]),
    ),
    sentimentAnalysisSettings: v.optional(SentimentAnalysisSettingsSchema),
  }),
  v.metadata({ ref: 'UpdateBotAliasRequest' }),
)

export type UpdateBotAliasRequest = v.InferOutput<typeof UpdateBotAliasRequestSchema>

export const UpdateBotLocaleRequestSchema = v.pipe(
  v.object({
    description: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('The new description of the locale.')),
      ]),
    ),
    nluIntentConfidenceThreshold: v.intersect([
      ConfidenceThresholdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The new confidence threshold where Amazon Lex inserts the <code>AMAZON.FallbackIntent</code> and <code>AMAZON.KendraSearchIntent</code> intents in the list of possible intents for an utterance.',
        ),
      ),
    ]),
    voiceSettings: v.optional(
      v.intersect([
        VoiceSettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The new Amazon Polly voice Amazon Lex should use for voice interaction with the user.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'UpdateBotLocaleRequest' }),
)

export type UpdateBotLocaleRequest = v.InferOutput<typeof UpdateBotLocaleRequestSchema>

export const UpdateBotRecommendationRequestSchema = v.pipe(
  v.object({
    encryptionSetting: v.intersect([
      EncryptionSettingSchema,
      v.pipe(
        v.any(),
        v.description(
          'The object representing the passwords that will be used to encrypt the data related to the bot recommendation results, as well as the KMS key ARN used to encrypt the associated metadata.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'UpdateBotRecommendationRequest' }),
)

export type UpdateBotRecommendationRequest = v.InferOutput<
  typeof UpdateBotRecommendationRequestSchema
>

export const UpdateBotRequestSchema = v.pipe(
  v.object({
    botName: v.intersect([
      NameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The new name of the bot. The name must be unique in the account that creates the bot.',
        ),
      ),
    ]),
    description: v.optional(
      v.intersect([DescriptionSchema, v.pipe(v.any(), v.description('A description of the bot.'))]),
    ),
    roleArn: v.intersect([
      RoleArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of an IAM role that has permissions to access the bot.',
        ),
      ),
    ]),
    dataPrivacy: v.intersect([
      DataPrivacySchema,
      v.pipe(
        v.any(),
        v.description(
          "Provides information on additional privacy protections Amazon Lex should use with the bot's data.",
        ),
      ),
    ]),
    idleSessionTTLInSeconds: v.intersect([
      SessionTTLSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The time, in seconds, that Amazon Lex should keep information about a user's conversation with the bot.</p> <p>A user interaction remains active for the amount of time specified. If no conversation occurs during this time, the session expires and Amazon Lex deletes any data provided before the timeout.</p> <p>You can specify between 60 (1 minute) and 86,400 (24 hours) seconds.</p>",
        ),
      ),
    ]),
    botType: v.optional(
      v.intersect([
        BotTypeSchema,
        v.pipe(v.any(), v.description('The type of the bot to be updated.')),
      ]),
    ),
    botMembers: v.optional(
      v.intersect([
        BotMembersSchema,
        v.pipe(
          v.any(),
          v.description(
            'The list of bot members in the network associated with the update action.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'UpdateBotRequest' }),
)

export type UpdateBotRequest = v.InferOutput<typeof UpdateBotRequestSchema>

export const UpdateExportRequestSchema = v.pipe(
  v.partial(
    v.object({
      filePassword: v.intersect([
        ImportExportFilePasswordSchema,
        v.pipe(
          v.any(),
          v.description('The new password to use to encrypt the export zip archive.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateExportRequest' }),
)

export type UpdateExportRequest = v.InferOutput<typeof UpdateExportRequestSchema>

export const UpdateIntentRequestSchema = v.pipe(
  v.object({
    intentName: v.intersect([
      NameSchema,
      v.pipe(v.any(), v.description('The new name for the intent.')),
    ]),
    description: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('The new description of the intent.')),
      ]),
    ),
    parentIntentSignature: v.optional(
      v.intersect([
        IntentSignatureSchema,
        v.pipe(
          v.any(),
          v.description(
            'The signature of the new built-in intent to use as the parent of this intent.',
          ),
        ),
      ]),
    ),
    sampleUtterances: v.optional(
      v.intersect([
        SampleUtterancesListSchema,
        v.pipe(v.any(), v.description('New utterances used to invoke the intent.')),
      ]),
    ),
    dialogCodeHook: v.optional(
      v.intersect([
        DialogCodeHookSettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The new Lambda function to use between each turn of the conversation with the bot.',
          ),
        ),
      ]),
    ),
    fulfillmentCodeHook: v.optional(
      v.intersect([
        FulfillmentCodeHookSettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The new Lambda function to call when all of the intents required slots are provided and the intent is ready for fulfillment.',
          ),
        ),
      ]),
    ),
    slotPriorities: v.optional(
      v.intersect([
        SlotPrioritiesListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A new list of slots and their priorities that are contained by the intent.',
          ),
        ),
      ]),
    ),
    intentConfirmationSetting: v.optional(
      v.intersect([
        IntentConfirmationSettingSchema,
        v.pipe(
          v.any(),
          v.description(
            'New prompts that Amazon Lex sends to the user to confirm the completion of an intent.',
          ),
        ),
      ]),
    ),
    intentClosingSetting: v.optional(
      v.intersect([
        IntentClosingSettingSchema,
        v.pipe(
          v.any(),
          v.description(
            'The new response that Amazon Lex sends the user when the intent is closed.',
          ),
        ),
      ]),
    ),
    inputContexts: v.optional(
      v.intersect([
        InputContextsListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A new list of contexts that must be active in order for Amazon Lex to consider the intent.',
          ),
        ),
      ]),
    ),
    outputContexts: v.optional(
      v.intersect([
        OutputContextsListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A new list of contexts that Amazon Lex activates when the intent is fulfilled.',
          ),
        ),
      ]),
    ),
    kendraConfiguration: v.optional(
      v.intersect([
        KendraConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('New configuration settings for connecting to an Amazon Kendra index.'),
        ),
      ]),
    ),
    initialResponseSetting: v.optional(
      v.intersect([InitialResponseSettingSchema, v.pipe(v.any(), v.description('<p/>'))]),
    ),
  }),
  v.metadata({ ref: 'UpdateIntentRequest' }),
)

export type UpdateIntentRequest = v.InferOutput<typeof UpdateIntentRequestSchema>

export const UpdateResourcePolicyRequestSchema = v.pipe(
  v.object({
    policy: v.intersect([
      PolicySchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A resource policy to add to the resource. The policy is a JSON structure that contains one or more statements that define the policy. The policy must follow the IAM syntax. For more information about the contents of a JSON policy document, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies.html"> IAM JSON policy reference </a>. </p> <p>If the policy isn\'t valid, Amazon Lex returns a validation exception.</p>',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'UpdateResourcePolicyRequest' }),
)

export type UpdateResourcePolicyRequest = v.InferOutput<typeof UpdateResourcePolicyRequestSchema>

export const UpdateSlotRequestSchema = v.pipe(
  v.object({
    slotName: v.intersect([
      NameSchema,
      v.pipe(v.any(), v.description('The new name for the slot.')),
    ]),
    description: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('The new description for the slot.')),
      ]),
    ),
    slotTypeId: v.optional(
      v.intersect([
        BuiltInOrCustomSlotTypeIdSchema,
        v.pipe(
          v.any(),
          v.description('The unique identifier of the new slot type to associate with this slot. '),
        ),
      ]),
    ),
    valueElicitationSetting: v.intersect([
      SlotValueElicitationSettingSchema,
      v.pipe(
        v.any(),
        v.description(
          'A new set of prompts that Amazon Lex sends to the user to elicit a response the provides a value for the slot.',
        ),
      ),
    ]),
    obfuscationSetting: v.optional(
      v.intersect([
        ObfuscationSettingSchema,
        v.pipe(
          v.any(),
          v.description(
            'New settings that determine how slot values are formatted in Amazon CloudWatch logs. ',
          ),
        ),
      ]),
    ),
    multipleValuesSetting: v.optional(
      v.intersect([
        MultipleValuesSettingSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Determines whether the slot accepts multiple values in one response. Multiple value slots are only available in the en-US locale. If you set this value to <code>true</code> in any other locale, Amazon Lex throws a <code>ValidationException</code>.</p> <p>If the <code>multipleValuesSetting</code> is not set, the default value is <code>false</code>.</p>',
          ),
        ),
      ]),
    ),
    subSlotSetting: v.optional(
      v.intersect([
        SubSlotSettingSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifications for the constituent sub slots and the expression for the composite slot.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'UpdateSlotRequest' }),
)

export type UpdateSlotRequest = v.InferOutput<typeof UpdateSlotRequestSchema>

export const UpdateSlotTypeRequestSchema = v.pipe(
  v.object({
    slotTypeName: v.intersect([
      NameSchema,
      v.pipe(v.any(), v.description('The new name of the slot type.')),
    ]),
    description: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('The new description of the slot type.')),
      ]),
    ),
    slotTypeValues: v.optional(
      v.intersect([
        SlotTypeValuesSchema,
        v.pipe(
          v.any(),
          v.description(
            'A new list of values and their optional synonyms that define the values that the slot type can take.',
          ),
        ),
      ]),
    ),
    valueSelectionSetting: v.optional(
      v.intersect([
        SlotValueSelectionSettingSchema,
        v.pipe(
          v.any(),
          v.description(
            'The strategy that Amazon Lex should use when deciding on a value from the list of slot type values.',
          ),
        ),
      ]),
    ),
    parentSlotTypeSignature: v.optional(
      v.intersect([
        SlotTypeSignatureSchema,
        v.pipe(
          v.any(),
          v.description(
            'The new built-in slot type that should be used as the parent of this slot type.',
          ),
        ),
      ]),
    ),
    externalSourceSetting: v.optional(ExternalSourceSettingSchema),
    compositeSlotTypeSetting: v.optional(
      v.intersect([
        CompositeSlotTypeSettingSchema,
        v.pipe(v.any(), v.description('Specifications for a composite slot type.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'UpdateSlotTypeRequest' }),
)

export type UpdateSlotTypeRequest = v.InferOutput<typeof UpdateSlotTypeRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(v.string())
export const XAmzDateParamsSchema = resolver(v.string())
export const XAmzAlgorithmParamsSchema = resolver(v.string())
export const XAmzCredentialParamsSchema = resolver(v.string())
export const XAmzSecurityTokenParamsSchema = resolver(v.string())
export const XAmzSignatureParamsSchema = resolver(v.string())
export const XAmzSignedHeadersParamsSchema = resolver(v.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
