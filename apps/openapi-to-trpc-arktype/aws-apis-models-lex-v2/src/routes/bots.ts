import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AdvancedRecognitionSettingSchema,
  AggregatedUtterancesFilterSchema,
  AggregatedUtterancesSortAttributeSchema,
  AssociatedTranscriptFilterSchema,
  AudioLogSettingsListSchema,
  BatchCreateCustomVocabularyItemResponseSchema,
  BatchDeleteCustomVocabularyItemResponseSchema,
  BatchUpdateCustomVocabularyItemResponseSchema,
  BooleanSchema,
  BotAliasLocaleSettingsSchema,
  BotFilterSchema,
  BotLocaleFilterSchema,
  BotLocaleSortAttributeSchema,
  BotMemberSchema,
  BotSortAttributeSchema,
  BotVersionLocaleDetailsSchema,
  BotVersionSortAttributeSchema,
  BoxedBooleanSchema,
  BuildBotLocaleResponseSchema,
  ChildDirectedSchema,
  ConditionalSpecificationSchema,
  CreateBotAliasResponseSchema,
  CreateBotLocaleResponseSchema,
  CreateBotResponseSchema,
  CreateBotVersionResponseSchema,
  CreateIntentResponseSchema,
  CreateSlotResponseSchema,
  CreateSlotTypeResponseSchema,
  CustomVocabularyEntryIdSchema,
  CustomVocabularyItemSchema,
  DeleteBotAliasResponseSchema,
  DeleteBotLocaleResponseSchema,
  DeleteBotResponseSchema,
  DeleteBotVersionResponseSchema,
  DeleteCustomVocabularyResponseSchema,
  DeleteUtterancesResponseSchema,
  DescribeBotAliasResponseSchema,
  DescribeBotLocaleResponseSchema,
  DescribeBotRecommendationResponseSchema,
  DescribeBotResponseSchema,
  DescribeBotVersionResponseSchema,
  DescribeCustomVocabularyMetadataResponseSchema,
  DescribeIntentResponseSchema,
  DescribeSlotResponseSchema,
  DescribeSlotTypeResponseSchema,
  DialogCodeHookInvocationSettingSchema,
  DialogStateSchema,
  ElicitationCodeHookInvocationSettingSchema,
  FilePasswordSchema,
  FulfillmentUpdatesSpecificationSchema,
  GrammarSlotTypeSettingSchema,
  InputContextSchema,
  IntentFilterSchema,
  IntentSortAttributeSchema,
  KendraIndexArnSchema,
  KmsKeyArnSchema,
  ListAggregatedUtterancesResponseSchema,
  ListBotAliasesResponseSchema,
  ListBotLocalesResponseSchema,
  ListBotRecommendationsResponseSchema,
  ListBotVersionsResponseSchema,
  ListBotsResponseSchema,
  ListCustomVocabularyItemsResponseSchema,
  ListIntentsResponseSchema,
  ListRecommendedIntentsResponseSchema,
  ListSlotTypesResponseSchema,
  ListSlotsResponseSchema,
  NewCustomVocabularyItemSchema,
  ObfuscationSettingTypeSchema,
  OutputContextSchema,
  PostFulfillmentStatusSpecificationSchema,
  PromptSpecificationSchema,
  QueryFilterStringSchema,
  RelativeAggregationDurationSchema,
  ResponseSpecificationSchema,
  S3BucketTranscriptSourceSchema,
  SampleUtteranceSchema,
  SampleUtterancesListSchema,
  SearchAssociatedTranscriptsResponseSchema,
  SlotCaptureSettingSchema,
  SlotConstraintSchema,
  SlotDefaultValueSpecificationSchema,
  SlotFilterSchema,
  SlotPrioritySchema,
  SlotSortAttributeSchema,
  SlotTypeFilterSchema,
  SlotTypeSortAttributeSchema,
  SlotTypeValueSchema,
  SlotValueRegexFilterSchema,
  SlotValueResolutionStrategySchema,
  SortOrderSchema,
  StartBotRecommendationResponseSchema,
  StopBotRecommendationResponseSchema,
  SubSlotExpressionSchema,
  SubSlotSpecificationMapSchema,
  SubSlotTypeListSchema,
  TagValueSchema,
  TextLogSettingsListSchema,
  UpdateBotAliasResponseSchema,
  UpdateBotLocaleResponseSchema,
  UpdateBotRecommendationResponseSchema,
  UpdateBotResponseSchema,
  UpdateIntentResponseSchema,
  UpdateSlotResponseSchema,
  UpdateSlotTypeResponseSchema,
  VoiceEngineSchema,
  VoiceIdSchema,
  WaitAndContinueSpecificationSchema,
} from '../components'

const t = initTRPC.create()

export const botsRouter = t.router({
  putBotsBotIdBotversionsBotVersionBotlocalesLocaleIdCustomvocabularyDEFAULTBatchcreate: t.procedure
    .input(
      type({
        botId: type('string')
          .and(/^[0-9a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
        botVersion: type('string')
          .and(/^(DRAFT|[0-9]+)$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 5 || ctx.mustBe('at most 5 characters')),
        localeId: 'string',
        customVocabularyItemList: type(type(NewCustomVocabularyItemSchema).array())
          .and(type('1 <= unknown[] <= 10'))
          .describe(
            'A list of new custom vocabulary items. Each entry must contain a phrase and can optionally contain a displayAs and/or a weight.',
          ),
      }),
    )
    .output(BatchCreateCustomVocabularyItemResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBotsBotIdBotversionsBotVersionBotlocalesLocaleIdCustomvocabularyDEFAULTBatchdelete:
    t.procedure
      .input(
        type({
          botId: type('string')
            .and(/^[0-9a-zA-Z]+$/)
            .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
          botVersion: type('string')
            .and(/^(DRAFT|[0-9]+)$/)
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 5 || ctx.mustBe('at most 5 characters')),
          localeId: 'string',
          customVocabularyItemList: type(type(CustomVocabularyEntryIdSchema).array())
            .and(type('1 <= unknown[] <= 10'))
            .describe(
              'A list of custom vocabulary items requested to be deleted. Each entry must contain the unique custom vocabulary entry identifier.',
            ),
        }),
      )
      .output(BatchDeleteCustomVocabularyItemResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putBotsBotIdBotversionsBotVersionBotlocalesLocaleIdCustomvocabularyDEFAULTBatchupdate: t.procedure
    .input(
      type({
        botId: type('string')
          .and(/^[0-9a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
        botVersion: type('string')
          .and(/^(DRAFT|[0-9]+)$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 5 || ctx.mustBe('at most 5 characters')),
        localeId: 'string',
        customVocabularyItemList: type(type(CustomVocabularyItemSchema).array())
          .and(type('1 <= unknown[] <= 10'))
          .describe(
            'A list of custom vocabulary items with updated fields. Each entry must contain a phrase and can optionally contain a displayAs and/or a weight.',
          ),
      }),
    )
    .output(BatchUpdateCustomVocabularyItemResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBotsBotIdBotversionsBotVersionBotlocalesLocaleId: t.procedure
    .input(
      type({
        botId: type('string')
          .and(/^[0-9a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
        botVersion: type('string')
          .and(/^(DRAFT|[0-9]+)$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 5 || ctx.mustBe('at most 5 characters')),
        localeId: 'string',
      }),
    )
    .output(DescribeBotLocaleResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBotsBotIdBotversionsBotVersionBotlocalesLocaleId: t.procedure
    .input(
      type({
        botId: type('string')
          .and(/^[0-9a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
        botVersion: type('string')
          .and(/^DRAFT$/)
          .narrow((data, ctx) => [...data].length === 5 || ctx.mustBe('exactly 5 characters')),
        localeId: 'string',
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
      }),
    )
    .output(UpdateBotLocaleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBotsBotIdBotversionsBotVersionBotlocalesLocaleId: t.procedure
    .input(
      type({
        botId: type('string')
          .and(/^[0-9a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
        botVersion: type('string')
          .and(/^DRAFT$/)
          .narrow((data, ctx) => [...data].length === 5 || ctx.mustBe('exactly 5 characters')),
        localeId: 'string',
      }),
    )
    .output(BuildBotLocaleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBotsBotIdBotversionsBotVersionBotlocalesLocaleId: t.procedure
    .input(
      type({
        botId: type('string')
          .and(/^[0-9a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
        botVersion: type('string')
          .and(/^DRAFT$/)
          .narrow((data, ctx) => [...data].length === 5 || ctx.mustBe('exactly 5 characters')),
        localeId: 'string',
      }),
    )
    .output(DeleteBotLocaleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBots: t.procedure
    .input(
      type({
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
      }),
    )
    .output(CreateBotResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBots: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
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
      }),
    )
    .output(ListBotsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBotsBotIdBotaliases: t.procedure
    .input(
      type({
        botId: type('string')
          .and(/^[0-9a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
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
      }),
    )
    .output(CreateBotAliasResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBotsBotIdBotaliases: t.procedure
    .input(
      type({
        botId: type('string')
          .and(/^[0-9a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
        'maxResults?': 'string',
        'nextToken?': 'string',
      }),
    )
    .output(ListBotAliasesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBotsBotIdBotversionsBotVersionBotlocales: t.procedure
    .input(
      type({
        botId: type('string')
          .and(/^[0-9a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
        botVersion: type('string')
          .and(/^DRAFT$/)
          .narrow((data, ctx) => [...data].length === 5 || ctx.mustBe('exactly 5 characters')),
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
      }),
    )
    .output(CreateBotLocaleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBotsBotIdBotversionsBotVersionBotlocales: t.procedure
    .input(
      type({
        botId: type('string')
          .and(/^[0-9a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
        botVersion: type('string')
          .and(/^(DRAFT|[0-9]+)$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 5 || ctx.mustBe('at most 5 characters')),
        'maxResults?': 'string',
        'nextToken?': 'string',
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
      }),
    )
    .output(ListBotLocalesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBotsBotIdBotversions: t.procedure
    .input(
      type({
        botId: type('string')
          .and(/^[0-9a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
          .describe(
            'A description of the version. Use the description to help identify the version in lists.',
          ),
        botVersionLocaleSpecification: type({ '[string]': BotVersionLocaleDetailsSchema }).describe(
          'Specifies the locales that Amazon Lex adds to this version. You can choose the <code>Draft</code> version or any other previously published version for each locale. When you specify a source version, the locale data is copied from the source version to the new version.',
        ),
      }),
    )
    .output(CreateBotVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBotsBotIdBotversions: t.procedure
    .input(
      type({
        botId: type('string')
          .and(/^[0-9a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
        'maxResults?': 'string',
        'nextToken?': 'string',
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
      }),
    )
    .output(ListBotVersionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntents: t.procedure
    .input(
      type({
        botId: type('string')
          .and(/^[0-9a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
        botVersion: type('string')
          .and(/^DRAFT$/)
          .narrow((data, ctx) => [...data].length === 5 || ctx.mustBe('exactly 5 characters')),
        localeId: 'string',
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
      }),
    )
    .output(CreateIntentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntents: t.procedure
    .input(
      type({
        botId: type('string')
          .and(/^[0-9a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
        botVersion: type('string')
          .and(/^(DRAFT|[0-9]+)$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 5 || ctx.mustBe('at most 5 characters')),
        localeId: 'string',
        'maxResults?': 'string',
        'nextToken?': 'string',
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
      }),
    )
    .output(ListIntentsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdSlots: t.procedure
    .input(
      type({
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
      }),
    )
    .output(CreateSlotResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdSlots: t.procedure
    .input(
      type({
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
        'maxResults?': 'string',
        'nextToken?': 'string',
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
      }),
    )
    .output(ListSlotsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBotsBotIdBotversionsBotVersionBotlocalesLocaleIdSlottypes: t.procedure
    .input(
      type({
        botId: type('string')
          .and(/^[0-9a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
        botVersion: type('string')
          .and(/^DRAFT$/)
          .narrow((data, ctx) => [...data].length === 5 || ctx.mustBe('exactly 5 characters')),
        localeId: 'string',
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
      }),
    )
    .output(CreateSlotTypeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBotsBotIdBotversionsBotVersionBotlocalesLocaleIdSlottypes: t.procedure
    .input(
      type({
        botId: type('string')
          .and(/^[0-9a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
        botVersion: type('string')
          .and(/^(DRAFT|[0-9]+)$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 5 || ctx.mustBe('at most 5 characters')),
        localeId: 'string',
        'maxResults?': 'string',
        'nextToken?': 'string',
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
      }),
    )
    .output(ListSlotTypesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBotsBotId: t.procedure
    .input(
      type({
        botId: type('string')
          .and(/^[0-9a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
      }),
    )
    .output(DescribeBotResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBotsBotId: t.procedure
    .input(
      type({
        botId: type('string')
          .and(/^[0-9a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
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
      }),
    )
    .output(UpdateBotResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBotsBotId: t.procedure
    .input(
      type({
        botId: type('string')
          .and(/^[0-9a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
        'skipResourceInUseCheck?': 'boolean',
      }),
    )
    .output(DeleteBotResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBotsBotIdBotaliasesBotAliasId: t.procedure
    .input(
      type({
        botAliasId: type('string')
          .and(/^(\bTSTALIASID\b|[0-9a-zA-Z]+)$/)
          .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
        botId: type('string')
          .and(/^[0-9a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
      }),
    )
    .output(DescribeBotAliasResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBotsBotIdBotaliasesBotAliasId: t.procedure
    .input(
      type({
        botAliasId: type('string')
          .and(/^(\bTSTALIASID\b|[0-9a-zA-Z]+)$/)
          .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
        botId: type('string')
          .and(/^[0-9a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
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
      }),
    )
    .output(UpdateBotAliasResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBotsBotIdBotaliasesBotAliasId: t.procedure
    .input(
      type({
        botAliasId: type('string')
          .and(/^(\bTSTALIASID\b|[0-9a-zA-Z]+)$/)
          .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
        botId: type('string')
          .and(/^[0-9a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
        'skipResourceInUseCheck?': 'boolean',
      }),
    )
    .output(DeleteBotAliasResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBotsBotIdBotversionsBotVersion: t.procedure
    .input(
      type({
        botId: type('string')
          .and(/^[0-9a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
        botVersion: type('string')
          .and(/^[0-9]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 5 || ctx.mustBe('at most 5 characters')),
      }),
    )
    .output(DescribeBotVersionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBotsBotIdBotversionsBotVersion: t.procedure
    .input(
      type({
        botId: type('string')
          .and(/^[0-9a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
        botVersion: type('string')
          .and(/^[0-9]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 5 || ctx.mustBe('at most 5 characters')),
        'skipResourceInUseCheck?': 'boolean',
      }),
    )
    .output(DeleteBotVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBotsBotIdBotversionsBotVersionBotlocalesLocaleIdCustomvocabulary: t.procedure
    .input(
      type({
        botId: type('string')
          .and(/^[0-9a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
        botVersion: type('string')
          .and(/^DRAFT$/)
          .narrow((data, ctx) => [...data].length === 5 || ctx.mustBe('exactly 5 characters')),
        localeId: 'string',
      }),
    )
    .output(DeleteCustomVocabularyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentId: t.procedure
    .input(
      type({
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
      }),
    )
    .output(DescribeIntentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentId: t.procedure
    .input(
      type({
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
      }),
    )
    .output(UpdateIntentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentId: t.procedure
    .input(
      type({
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdSlotsSlotId: t.procedure
    .input(
      type({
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
      }),
    )
    .output(DescribeSlotResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdSlotsSlotId: t.procedure
    .input(
      type({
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
      }),
    )
    .output(UpdateSlotResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdSlotsSlotId: t.procedure
    .input(
      type({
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBotsBotIdBotversionsBotVersionBotlocalesLocaleIdSlottypesSlotTypeId: t.procedure
    .input(
      type({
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
      }),
    )
    .output(DescribeSlotTypeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBotsBotIdBotversionsBotVersionBotlocalesLocaleIdSlottypesSlotTypeId: t.procedure
    .input(
      type({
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
      }),
    )
    .output(UpdateSlotTypeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBotsBotIdBotversionsBotVersionBotlocalesLocaleIdSlottypesSlotTypeId: t.procedure
    .input(
      type({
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
        'skipResourceInUseCheck?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBotsBotIdUtterances: t.procedure
    .input(
      type({
        botId: type('string')
          .and(/^[0-9a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
        'localeId?': 'string',
        'sessionId?': type('string')
          .and(/[0-9a-zA-Z._:-]+/)
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      }),
    )
    .output(DeleteUtterancesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsBotRecommendationId:
    t.procedure
      .input(
        type({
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
        }),
      )
      .output(DescribeBotRecommendationResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsBotRecommendationId:
    t.procedure
      .input(
        type({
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
        }),
      )
      .output(UpdateBotRecommendationResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getBotsBotIdBotversionsBotVersionBotlocalesLocaleIdCustomvocabularyDEFAULTMetadata: t.procedure
    .input(
      type({
        botId: type('string')
          .and(/^[0-9a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
        botVersion: type('string')
          .and(/^(DRAFT|[0-9]+)$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 5 || ctx.mustBe('at most 5 characters')),
        localeId: 'string',
      }),
    )
    .output(DescribeCustomVocabularyMetadataResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBotsBotIdAggregatedutterances: t.procedure
    .input(
      type({
        botId: type('string')
          .and(/^[0-9a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
        'maxResults?': 'string',
        'nextToken?': 'string',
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
      }),
    )
    .output(ListAggregatedUtterancesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendations: t.procedure
    .input(
      type({
        botId: type('string')
          .and(/^[0-9a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
        botVersion: type('string')
          .and(/^DRAFT$/)
          .narrow((data, ctx) => [...data].length === 5 || ctx.mustBe('exactly 5 characters')),
        localeId: 'string',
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
      }),
    )
    .output(StartBotRecommendationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendations: t.procedure
    .input(
      type({
        botId: type('string')
          .and(/^[0-9a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
        botVersion: type('string')
          .and(/^DRAFT$/)
          .narrow((data, ctx) => [...data].length === 5 || ctx.mustBe('exactly 5 characters')),
        localeId: 'string',
        'maxResults?': 'string',
        'nextToken?': 'string',
      }),
    )
    .output(ListBotRecommendationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBotsBotIdBotversionsBotVersionBotlocalesLocaleIdCustomvocabularyDEFAULTList: t.procedure
    .input(
      type({
        botId: type('string')
          .and(/^[0-9a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
        botVersion: type('string')
          .and(/^(DRAFT|[0-9]+)$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 5 || ctx.mustBe('at most 5 characters')),
        localeId: 'string',
        'maxResults?': 'string',
        'nextToken?': 'string',
      }),
    )
    .output(ListCustomVocabularyItemsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsBotRecommendationIdIntents:
    t.procedure
      .input(
        type({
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
          'maxResults?': 'string',
          'nextToken?': 'string',
        }),
      )
      .output(ListRecommendedIntentsResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsBotRecommendationIdAssociatedtranscripts:
    t.procedure
      .input(
        type({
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
        }),
      )
      .output(SearchAssociatedTranscriptsResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsBotRecommendationIdStopbotrecommendation:
    t.procedure
      .input(
        type({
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
        }),
      )
      .output(StopBotRecommendationResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
})
