import { t, type UnwrapSchema } from 'elysia'
import {
  AdvancedRecognitionSettingSchema,
  AggregatedUtterancesFilterSchema,
  AggregatedUtterancesSortAttributeSchema,
  AssociatedTranscriptFilterSchema,
  AudioLogSettingsListSchema,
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
  ChildDirectedSchema,
  ConditionalSpecificationSchema,
  CustomVocabularyEntryIdSchema,
  CustomVocabularyItemSchema,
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
  SubSlotExpressionSchema,
  SubSlotSpecificationMapSchema,
  SubSlotTypeListSchema,
  TagValueSchema,
  TextLogSettingsListSchema,
  VoiceEngineSchema,
  VoiceIdSchema,
  WaitAndContinueSpecificationSchema,
} from '../../components/schemas'

export const BotsModel = {
  BatchCreateCustomVocabularyItemParams: t.Object({
    botId: t.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
    botVersion: t.String({ pattern: '^(DRAFT|[0-9]+)$', minLength: 1, maxLength: 5 }),
    localeId: t.String(),
  }),
  BatchCreateCustomVocabularyItemHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  BatchCreateCustomVocabularyItemBody: t.Object({
    customVocabularyItemList: t.Array(NewCustomVocabularyItemSchema, {
      minItems: 1,
      maxItems: 10,
      description:
        'A list of new custom vocabulary items. Each entry must contain a phrase and can optionally contain a displayAs and/or a weight.',
    }),
  }),
  BatchDeleteCustomVocabularyItemParams: t.Object({
    botId: t.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
    botVersion: t.String({ pattern: '^(DRAFT|[0-9]+)$', minLength: 1, maxLength: 5 }),
    localeId: t.String(),
  }),
  BatchDeleteCustomVocabularyItemHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  BatchDeleteCustomVocabularyItemBody: t.Object({
    customVocabularyItemList: t.Array(CustomVocabularyEntryIdSchema, {
      minItems: 1,
      maxItems: 10,
      description:
        'A list of custom vocabulary items requested to be deleted. Each entry must contain the unique custom vocabulary entry identifier.',
    }),
  }),
  BatchUpdateCustomVocabularyItemParams: t.Object({
    botId: t.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
    botVersion: t.String({ pattern: '^(DRAFT|[0-9]+)$', minLength: 1, maxLength: 5 }),
    localeId: t.String(),
  }),
  BatchUpdateCustomVocabularyItemHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  BatchUpdateCustomVocabularyItemBody: t.Object({
    customVocabularyItemList: t.Array(CustomVocabularyItemSchema, {
      minItems: 1,
      maxItems: 10,
      description:
        'A list of custom vocabulary items with updated fields. Each entry must contain a phrase and can optionally contain a displayAs and/or a weight.',
    }),
  }),
  DescribeBotLocaleParams: t.Object({
    botId: t.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
    botVersion: t.String({ pattern: '^(DRAFT|[0-9]+)$', minLength: 1, maxLength: 5 }),
    localeId: t.String(),
  }),
  DescribeBotLocaleHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateBotLocaleParams: t.Object({
    botId: t.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
    botVersion: t.String({ pattern: '^DRAFT$', minLength: 5, maxLength: 5 }),
    localeId: t.String(),
  }),
  UpdateBotLocaleHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateBotLocaleBody: t.Object({
    description: t.Optional(
      t.String({ minLength: 0, maxLength: 200, description: 'The new description of the locale.' }),
    ),
    nluIntentConfidenceThreshold: t.Number({
      format: 'double',
      minimum: 0,
      maximum: 1,
      description:
        'The new confidence threshold where Amazon Lex inserts the <code>AMAZON.FallbackIntent</code> and <code>AMAZON.KendraSearchIntent</code> intents in the list of possible intents for an utterance.',
    }),
    voiceSettings: t.Optional(
      t.Object(
        {
          voiceId: t.Optional(t.Intersect([VoiceIdSchema, t.Unknown()])),
          engine: t.Optional(t.Intersect([VoiceEngineSchema, t.Unknown()])),
        },
        {
          description:
            'Defines settings for using an Amazon Polly voice to communicate with a user.',
        },
      ),
    ),
  }),
  BuildBotLocaleParams: t.Object({
    botId: t.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
    botVersion: t.String({ pattern: '^DRAFT$', minLength: 5, maxLength: 5 }),
    localeId: t.String(),
  }),
  BuildBotLocaleHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteBotLocaleParams: t.Object({
    botId: t.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
    botVersion: t.String({ pattern: '^DRAFT$', minLength: 5, maxLength: 5 }),
    localeId: t.String(),
  }),
  DeleteBotLocaleHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateBotHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateBotBody: t.Object({
    botName: t.String({
      pattern: '^([0-9a-zA-Z][_-]?)+$',
      minLength: 1,
      maxLength: 100,
      description:
        'The name of the bot. The bot name must be unique in the account that creates the bot.',
    }),
    description: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 200,
        description:
          'A description of the bot. It appears in lists to help you identify a particular bot.',
      }),
    ),
    roleArn: t.String({
      pattern: '^arn:aws:iam::[0-9]{12}:role/.*$',
      minLength: 32,
      maxLength: 2048,
      description:
        'The Amazon Resource Name (ARN) of an IAM role that has permission to access the bot.',
    }),
    dataPrivacy: t.Object(
      { childDirected: t.Optional(t.Intersect([ChildDirectedSchema, t.Unknown()])) },
      {
        description:
          'By default, data stored by Amazon Lex is encrypted. The <code>DataPrivacy</code> structure provides settings that determine how Amazon Lex handles special cases of securing the data for your bot. ',
      },
    ),
    idleSessionTTLInSeconds: t.Integer({
      minimum: 60,
      maximum: 86400,
      description:
        "<p>The time, in seconds, that Amazon Lex should keep information about a user's conversation with the bot. </p> <p>A user interaction remains active for the amount of time specified. If no conversation occurs during this time, the session expires and Amazon Lex deletes any data provided before the timeout.</p> <p>You can specify between 60 (1 minute) and 86,400 (24 hours) seconds.</p>",
    }),
    botTags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 0,
        maxProperties: 200,
        description:
          "A list of tags to add to the bot. You can only add tags when you create a bot. You can't use the <code>UpdateBot</code> operation to update tags. To update tags, use the <code>TagResource</code> operation.",
      }),
    ),
    testBotAliasTags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 0,
        maxProperties: 200,
        description:
          "A list of tags to add to the test alias for a bot. You can only add tags when you create a bot. You can't use the <code>UpdateAlias</code> operation to update tags. To update tags on the test alias, use the <code>TagResource</code> operation.",
      }),
    ),
    botType: t.Optional(
      t.UnionEnum(['Bot', 'BotNetwork'], {
        description: 'The type of a bot to create.',
        default: undefined,
      }),
    ),
    botMembers: t.Optional(
      t.Array(BotMemberSchema, {
        minItems: 0,
        maxItems: 10,
        description: 'The list of bot members in a network to be created.',
      }),
    ),
  }),
  ListBotsQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  ListBotsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListBotsBody: t.Object({
    sortBy: t.Optional(
      t.Object(
        {
          attribute: t.Optional(t.Intersect([BotSortAttributeSchema, t.Unknown()])),
          order: t.Optional(t.Intersect([SortOrderSchema, t.Unknown()])),
        },
        { description: 'Specifies attributes for sorting a list of bots.' },
      ),
    ),
    filters: t.Optional(
      t.Array(BotFilterSchema, {
        minItems: 1,
        maxItems: 2,
        description:
          'Provides the specification of a filter used to limit the bots in the response to only those that match the filter specification. You can only specify one filter and one string to filter on.',
      }),
    ),
    maxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 1000,
        description:
          'The maximum number of bots to return in each page of results. If there are fewer results than the maximum page size, only the actual number of results are returned.',
      }),
    ),
    nextToken: t.Optional(
      t.String({
        description:
          '<p>If the response from the <code>ListBots</code> operation contains more results than specified in the <code>maxResults</code> parameter, a token is returned in the response. </p> <p>Use the returned token in the <code>nextToken</code> parameter of a <code>ListBots</code> request to return the next page of results. For a complete set of results, call the <code>ListBots</code> operation until the <code>nextToken</code> returned in the response is null.</p>',
      }),
    ),
  }),
  CreateBotAliasParams: t.Object({
    botId: t.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
  }),
  CreateBotAliasHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateBotAliasBody: t.Object({
    botAliasName: t.String({
      pattern: '^([0-9a-zA-Z][_-]?)+$',
      minLength: 1,
      maxLength: 100,
      description: 'The alias to create. The name must be unique for the bot.',
    }),
    description: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 200,
        description: 'A description of the alias. Use this description to help identify the alias.',
      }),
    ),
    botVersion: t.Optional(
      t.String({
        pattern: '^[0-9]+$',
        minLength: 1,
        maxLength: 5,
        description:
          'The version of the bot that this alias points to. You can use the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_UpdateBotAlias.html">UpdateBotAlias</a> operation to change the bot version associated with the alias.',
      }),
    ),
    botAliasLocaleSettings: t.Optional(
      t.Record(t.String(), BotAliasLocaleSettingsSchema, {
        minProperties: 1,
        description:
          'Maps configuration information to a specific locale. You can use this parameter to specify a specific Lambda function to run different functions in different locales.',
      }),
    ),
    conversationLogSettings: t.Optional(
      t.Object(
        {
          textLogSettings: t.Optional(t.Intersect([TextLogSettingsListSchema, t.Unknown()])),
          audioLogSettings: t.Optional(t.Intersect([AudioLogSettingsListSchema, t.Unknown()])),
        },
        {
          description:
            'Configures conversation logging that saves audio, text, and metadata for the conversations with your users.',
        },
      ),
    ),
    sentimentAnalysisSettings: t.Optional(
      t.Object(
        { detectSentiment: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
        {
          description:
            'Determines whether Amazon Lex will use Amazon Comprehend to detect the sentiment of user utterances.',
        },
      ),
    ),
    tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 0,
        maxProperties: 200,
        description:
          "A list of tags to add to the bot alias. You can only add tags when you create an alias, you can't use the <code>UpdateBotAlias</code> operation to update the tags on a bot alias. To update tags, use the <code>TagResource</code> operation.",
      }),
    ),
  }),
  ListBotAliasesParams: t.Object({
    botId: t.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
  }),
  ListBotAliasesQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  ListBotAliasesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListBotAliasesBody: t.Object({
    maxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 1000,
        description:
          'The maximum number of aliases to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
      }),
    ),
    nextToken: t.Optional(
      t.String({
        description:
          'If the response from the <code>ListBotAliases</code> operation contains more results than specified in the <code>maxResults</code> parameter, a token is returned in the response. Use that token in the <code>nextToken</code> parameter to return the next page of results.',
      }),
    ),
  }),
  CreateBotLocaleParams: t.Object({
    botId: t.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
    botVersion: t.String({ pattern: '^DRAFT$', minLength: 5, maxLength: 5 }),
  }),
  CreateBotLocaleHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateBotLocaleBody: t.Object({
    localeId: t.String({
      description:
        'The identifier of the language and locale that the bot will be used in. The string must match one of the supported locales. All of the intents, slot types, and slots used in the bot must have the same locale. For more information, see <a href="https://docs.aws.amazon.com/lexv2/latest/dg/how-languages.html">Supported languages</a>.',
    }),
    description: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 200,
        description:
          'A description of the bot locale. Use this to help identify the bot locale in lists.',
      }),
    ),
    nluIntentConfidenceThreshold: t.Number({
      format: 'double',
      minimum: 0,
      maximum: 1,
      description:
        '<p>Determines the threshold where Amazon Lex will insert the <code>AMAZON.FallbackIntent</code>, <code>AMAZON.KendraSearchIntent</code>, or both when returning alternative intents. <code>AMAZON.FallbackIntent</code> and <code>AMAZON.KendraSearchIntent</code> are only inserted if they are configured for the bot.</p> <p>For example, suppose a bot is configured with the confidence threshold of 0.80 and the <code>AMAZON.FallbackIntent</code>. Amazon Lex returns three alternative intents with the following confidence scores: IntentA (0.70), IntentB (0.60), IntentC (0.50). The response from the <code>RecognizeText</code> operation would be:</p> <ul> <li> <p>AMAZON.FallbackIntent</p> </li> <li> <p>IntentA</p> </li> <li> <p>IntentB</p> </li> <li> <p>IntentC</p> </li> </ul>',
    }),
    voiceSettings: t.Optional(
      t.Object(
        {
          voiceId: t.Optional(t.Intersect([VoiceIdSchema, t.Unknown()])),
          engine: t.Optional(t.Intersect([VoiceEngineSchema, t.Unknown()])),
        },
        {
          description:
            'Defines settings for using an Amazon Polly voice to communicate with a user.',
        },
      ),
    ),
  }),
  ListBotLocalesParams: t.Object({
    botId: t.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
    botVersion: t.String({ pattern: '^(DRAFT|[0-9]+)$', minLength: 1, maxLength: 5 }),
  }),
  ListBotLocalesQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  ListBotLocalesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListBotLocalesBody: t.Object({
    sortBy: t.Optional(
      t.Object(
        {
          attribute: t.Optional(t.Intersect([BotLocaleSortAttributeSchema, t.Unknown()])),
          order: t.Optional(t.Intersect([SortOrderSchema, t.Unknown()])),
        },
        { description: 'Specifies attributes for sorting a list of bot locales.' },
      ),
    ),
    filters: t.Optional(
      t.Array(BotLocaleFilterSchema, {
        minItems: 1,
        maxItems: 1,
        description:
          'Provides the specification for a filter used to limit the response to only those locales that match the filter specification. You can only specify one filter and one value to filter on.',
      }),
    ),
    maxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 1000,
        description:
          'The maximum number of aliases to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
      }),
    ),
    nextToken: t.Optional(
      t.String({
        description:
          'If the response from the <code>ListBotLocales</code> operation contains more results than specified in the <code>maxResults</code> parameter, a token is returned in the response. Use that token as the <code>nextToken</code> parameter to return the next page of results. ',
      }),
    ),
  }),
  CreateBotVersionParams: t.Object({
    botId: t.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
  }),
  CreateBotVersionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateBotVersionBody: t.Object({
    description: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 200,
        description:
          'A description of the version. Use the description to help identify the version in lists.',
      }),
    ),
    botVersionLocaleSpecification: t.Record(t.String(), BotVersionLocaleDetailsSchema, {
      minProperties: 1,
      description:
        'Specifies the locales that Amazon Lex adds to this version. You can choose the <code>Draft</code> version or any other previously published version for each locale. When you specify a source version, the locale data is copied from the source version to the new version.',
    }),
  }),
  ListBotVersionsParams: t.Object({
    botId: t.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
  }),
  ListBotVersionsQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  ListBotVersionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListBotVersionsBody: t.Object({
    sortBy: t.Optional(
      t.Object(
        {
          attribute: t.Optional(t.Intersect([BotVersionSortAttributeSchema, t.Unknown()])),
          order: t.Optional(t.Intersect([SortOrderSchema, t.Unknown()])),
        },
        { description: 'Specifies attributes for sorting a list of bot versions.' },
      ),
    ),
    maxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 1000,
        description:
          'The maximum number of versions to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
      }),
    ),
    nextToken: t.Optional(
      t.String({
        description:
          'If the response to the <code>ListBotVersion</code> operation contains more results than specified in the <code>maxResults</code> parameter, a token is returned in the response. Use that token in the <code>nextToken</code> parameter to return the next page of results.',
      }),
    ),
  }),
  CreateIntentParams: t.Object({
    botId: t.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
    botVersion: t.String({ pattern: '^DRAFT$', minLength: 5, maxLength: 5 }),
    localeId: t.String(),
  }),
  CreateIntentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateIntentBody: t.Object({
    intentName: t.String({
      pattern: '^([0-9a-zA-Z][_-]?)+$',
      minLength: 1,
      maxLength: 100,
      description:
        'The name of the intent. Intent names must be unique in the locale that contains the intent and cannot match the name of any built-in intent.',
    }),
    description: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 200,
        description:
          'A description of the intent. Use the description to help identify the intent in lists.',
      }),
    ),
    parentIntentSignature: t.Optional(
      t.String({
        description: 'A unique identifier for the built-in intent to base this intent on.',
      }),
    ),
    sampleUtterances: t.Optional(
      t.Array(SampleUtteranceSchema, {
        description:
          '<p>An array of strings that a user might say to signal the intent. For example, "I want a pizza", or "I want a {PizzaSize} pizza". </p> <p>In an utterance, slot names are enclosed in curly braces ("{", "}") to indicate where they should be displayed in the utterance shown to the user.. </p>',
      }),
    ),
    dialogCodeHook: t.Optional(
      t.Object(
        { enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
        {
          description:
            'Settings that determine the Lambda function that Amazon Lex uses for processing user responses.',
        },
      ),
    ),
    fulfillmentCodeHook: t.Optional(
      t.Object(
        {
          enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
          postFulfillmentStatusSpecification: t.Optional(
            t.Intersect([PostFulfillmentStatusSpecificationSchema, t.Unknown()]),
          ),
          fulfillmentUpdatesSpecification: t.Optional(
            t.Intersect([FulfillmentUpdatesSpecificationSchema, t.Unknown()]),
          ),
          active: t.Optional(t.Intersect([BoxedBooleanSchema, t.Unknown()])),
        },
        { description: 'Determines if a Lambda function should be invoked for a specific intent.' },
      ),
    ),
    intentConfirmationSetting: t.Optional(
      t.Object(
        {
          promptSpecification: t.Optional(t.Intersect([PromptSpecificationSchema, t.Unknown()])),
          declinationResponse: t.Optional(t.Intersect([ResponseSpecificationSchema, t.Unknown()])),
          active: t.Optional(t.Intersect([BoxedBooleanSchema, t.Unknown()])),
          confirmationResponse: t.Optional(ResponseSpecificationSchema),
          confirmationNextStep: t.Optional(t.Intersect([DialogStateSchema, t.Unknown()])),
          confirmationConditional: t.Optional(
            t.Intersect([ConditionalSpecificationSchema, t.Unknown()]),
          ),
          declinationNextStep: t.Optional(t.Intersect([DialogStateSchema, t.Unknown()])),
          declinationConditional: t.Optional(
            t.Intersect([ConditionalSpecificationSchema, t.Unknown()]),
          ),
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
      ),
    ),
    intentClosingSetting: t.Optional(
      t.Object(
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
      ),
    ),
    inputContexts: t.Optional(
      t.Array(InputContextSchema, {
        minItems: 0,
        maxItems: 5,
        description:
          '<p>A list of contexts that must be active for this intent to be considered by Amazon Lex.</p> <p>When an intent has an input context list, Amazon Lex only considers using the intent in an interaction with the user when the specified contexts are included in the active context list for the session. If the contexts are not active, then Amazon Lex will not use the intent.</p> <p>A context can be automatically activated using the <code>outputContexts</code> property or it can be set at runtime.</p> <p> For example, if there are two intents with different input contexts that respond to the same utterances, only the intent with the active context will respond.</p> <p>An intent may have up to 5 input contexts. If an intent has multiple input contexts, all of the contexts must be active to consider the intent.</p>',
      }),
    ),
    outputContexts: t.Optional(
      t.Array(OutputContextSchema, {
        minItems: 0,
        maxItems: 10,
        description:
          '<p>A lists of contexts that the intent activates when it is fulfilled.</p> <p>You can use an output context to indicate the intents that Amazon Lex should consider for the next turn of the conversation with a customer. </p> <p>When you use the <code>outputContextsList</code> property, all of the contexts specified in the list are activated when the intent is fulfilled. You can set up to 10 output contexts. You can also set the number of conversation turns that the context should be active, or the length of time that the context should be active.</p>',
      }),
    ),
    kendraConfiguration: t.Optional(
      t.Object(
        {
          kendraIndex: t.Optional(t.Intersect([KendraIndexArnSchema, t.Unknown()])),
          queryFilterStringEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
          queryFilterString: t.Optional(t.Intersect([QueryFilterStringSchema, t.Unknown()])),
        },
        {
          description:
            "Provides configuration information for the AMAZON.KendraSearchIntent intent. When you use this intent, Amazon Lex searches the specified Amazon Kendra index and returns documents from the index that match the user's utterance.",
        },
      ),
    ),
    initialResponseSetting: t.Optional(
      t.Object(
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
      ),
    ),
  }),
  ListIntentsParams: t.Object({
    botId: t.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
    botVersion: t.String({ pattern: '^(DRAFT|[0-9]+)$', minLength: 1, maxLength: 5 }),
    localeId: t.String(),
  }),
  ListIntentsQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  ListIntentsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListIntentsBody: t.Object({
    sortBy: t.Optional(
      t.Object(
        {
          attribute: t.Optional(t.Intersect([IntentSortAttributeSchema, t.Unknown()])),
          order: t.Optional(t.Intersect([SortOrderSchema, t.Unknown()])),
        },
        { description: 'Specifies attributes for sorting a list of intents.' },
      ),
    ),
    filters: t.Optional(
      t.Array(IntentFilterSchema, {
        minItems: 1,
        maxItems: 1,
        description:
          'Provides the specification of a filter used to limit the intents in the response to only those that match the filter specification. You can only specify one filter and only one string to filter on.',
      }),
    ),
    maxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 1000,
        description:
          'The maximum number of intents to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
      }),
    ),
    nextToken: t.Optional(
      t.String({
        description:
          '<p>If the response from the <code>ListIntents</code> operation contains more results than specified in the <code>maxResults</code> parameter, a token is returned in the response.</p> <p>Use the returned token in the <code>nextToken</code> parameter of a <code>ListIntents</code> request to return the next page of results. For a complete set of results, call the <code>ListIntents</code> operation until the <code>nextToken</code> returned in the response is null.</p>',
      }),
    ),
  }),
  CreateSlotParams: t.Object({
    botId: t.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
    botVersion: t.String({ pattern: '^DRAFT$', minLength: 5, maxLength: 5 }),
    localeId: t.String(),
    intentId: t.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
  }),
  CreateSlotHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateSlotBody: t.Object({
    slotName: t.String({
      pattern: '^([0-9a-zA-Z][_-]?)+$',
      minLength: 1,
      maxLength: 100,
      description:
        'The name of the slot. Slot names must be unique within the bot that contains the slot.',
    }),
    description: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 200,
        description: 'A description of the slot. Use this to help identify the slot in lists.',
      }),
    ),
    slotTypeId: t.Optional(
      t.String({
        pattern: '^((AMAZON\\.)[a-zA-Z_]+?|[0-9a-zA-Z]+)$',
        minLength: 1,
        maxLength: 25,
        description:
          'The unique identifier for the slot type associated with this slot. The slot type determines the values that can be entered into the slot.',
      }),
    ),
    valueElicitationSetting: t.Object(
      {
        defaultValueSpecification: t.Optional(
          t.Intersect([SlotDefaultValueSpecificationSchema, t.Unknown()]),
        ),
        slotConstraint: t.Optional(t.Intersect([SlotConstraintSchema, t.Unknown()])),
        promptSpecification: t.Optional(t.Intersect([PromptSpecificationSchema, t.Unknown()])),
        sampleUtterances: t.Optional(t.Intersect([SampleUtterancesListSchema, t.Unknown()])),
        waitAndContinueSpecification: t.Optional(WaitAndContinueSpecificationSchema),
        slotCaptureSetting: t.Optional(t.Intersect([SlotCaptureSettingSchema, t.Unknown()])),
      },
      {
        description:
          'Specifies the elicitation setting details for constituent sub slots of a composite slot.',
      },
    ),
    obfuscationSetting: t.Optional(
      t.Object(
        {
          obfuscationSettingType: t.Optional(
            t.Intersect([ObfuscationSettingTypeSchema, t.Unknown()]),
          ),
        },
        {
          description: 'Determines whether Amazon Lex obscures slot values in conversation logs. ',
        },
      ),
    ),
    multipleValuesSetting: t.Optional(
      t.Object(
        { allowMultipleValues: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
        { description: 'Indicates whether a slot can return multiple values.' },
      ),
    ),
    subSlotSetting: t.Optional(
      t.Object(
        {
          expression: t.Optional(t.Intersect([SubSlotExpressionSchema, t.Unknown()])),
          slotSpecifications: t.Optional(t.Intersect([SubSlotSpecificationMapSchema, t.Unknown()])),
        },
        {
          description:
            'Specifications for the constituent sub slots and the expression for the composite slot.',
        },
      ),
    ),
  }),
  ListSlotsParams: t.Object({
    botId: t.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
    botVersion: t.String({ pattern: '^(DRAFT|[0-9]+)$', minLength: 1, maxLength: 5 }),
    localeId: t.String(),
    intentId: t.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
  }),
  ListSlotsQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  ListSlotsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListSlotsBody: t.Object({
    sortBy: t.Optional(
      t.Object(
        {
          attribute: t.Optional(t.Intersect([SlotSortAttributeSchema, t.Unknown()])),
          order: t.Optional(t.Intersect([SortOrderSchema, t.Unknown()])),
        },
        { description: 'Specifies attributes for sorting a list of bots.' },
      ),
    ),
    filters: t.Optional(
      t.Array(SlotFilterSchema, {
        minItems: 1,
        maxItems: 1,
        description:
          'Provides the specification of a filter used to limit the slots in the response to only those that match the filter specification. You can only specify one filter and only one string to filter on.',
      }),
    ),
    maxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 1000,
        description:
          'The maximum number of slots to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
      }),
    ),
    nextToken: t.Optional(
      t.String({
        description:
          'If the response from the <code>ListSlots</code> operation contains more results than specified in the <code>maxResults</code> parameter, a token is returned in the response. Use that token in the <code>nextToken</code> parameter to return the next page of results.',
      }),
    ),
  }),
  CreateSlotTypeParams: t.Object({
    botId: t.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
    botVersion: t.String({ pattern: '^DRAFT$', minLength: 5, maxLength: 5 }),
    localeId: t.String(),
  }),
  CreateSlotTypeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateSlotTypeBody: t.Object({
    slotTypeName: t.String({
      pattern: '^([0-9a-zA-Z][_-]?)+$',
      minLength: 1,
      maxLength: 100,
      description: 'The name for the slot. A slot type name must be unique within the account.',
    }),
    description: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 200,
        description:
          'A description of the slot type. Use the description to help identify the slot type in lists.',
      }),
    ),
    slotTypeValues: t.Optional(
      t.Array(SlotTypeValueSchema, {
        minItems: 1,
        maxItems: 10000,
        description:
          'A list of <code>SlotTypeValue</code> objects that defines the values that the slot type can take. Each value can have a list of synonyms, additional values that help train the machine learning model about the values that it resolves for a slot.',
      }),
    ),
    valueSelectionSetting: t.Optional(
      t.Object(
        {
          resolutionStrategy: t.Optional(
            t.Intersect([SlotValueResolutionStrategySchema, t.Unknown()]),
          ),
          regexFilter: t.Optional(t.Intersect([SlotValueRegexFilterSchema, t.Unknown()])),
          advancedRecognitionSetting: t.Optional(
            t.Intersect([AdvancedRecognitionSettingSchema, t.Unknown()]),
          ),
        },
        { description: 'Contains settings used by Amazon Lex to select a slot value.' },
      ),
    ),
    parentSlotTypeSignature: t.Optional(
      t.String({
        description:
          '<p>The built-in slot type used as a parent of this slot type. When you define a parent slot type, the new slot type has the configuration of the parent slot type.</p> <p>Only <code>AMAZON.AlphaNumeric</code> is supported.</p>',
      }),
    ),
    externalSourceSetting: t.Optional(
      t.Object(
        {
          grammarSlotTypeSetting: t.Optional(
            t.Intersect([GrammarSlotTypeSettingSchema, t.Unknown()]),
          ),
        },
        {
          description:
            "Provides information about the external source of the slot type's definition.",
        },
      ),
    ),
    compositeSlotTypeSetting: t.Optional(
      t.Object(
        { subSlots: t.Optional(t.Intersect([SubSlotTypeListSchema, t.Unknown()])) },
        {
          description:
            'A composite slot is a combination of two or more slots that capture multiple pieces of information in a single user input.',
        },
      ),
    ),
  }),
  ListSlotTypesParams: t.Object({
    botId: t.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
    botVersion: t.String({ pattern: '^(DRAFT|[0-9]+)$', minLength: 1, maxLength: 5 }),
    localeId: t.String(),
  }),
  ListSlotTypesQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  ListSlotTypesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListSlotTypesBody: t.Object({
    sortBy: t.Optional(
      t.Object(
        {
          attribute: t.Optional(t.Intersect([SlotTypeSortAttributeSchema, t.Unknown()])),
          order: t.Optional(t.Intersect([SortOrderSchema, t.Unknown()])),
        },
        { description: 'Specifies attributes for sorting a list of slot types.' },
      ),
    ),
    filters: t.Optional(
      t.Array(SlotTypeFilterSchema, {
        minItems: 1,
        maxItems: 1,
        description:
          'Provides the specification of a filter used to limit the slot types in the response to only those that match the filter specification. You can only specify one filter and only one string to filter on.',
      }),
    ),
    maxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 1000,
        description:
          'The maximum number of slot types to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
      }),
    ),
    nextToken: t.Optional(
      t.String({
        description:
          'If the response from the <code>ListSlotTypes</code> operation contains more results than specified in the <code>maxResults</code> parameter, a token is returned in the response. Use that token in the <code>nextToken</code> parameter to return the next page of results.',
      }),
    ),
  }),
  DescribeBotParams: t.Object({
    botId: t.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
  }),
  DescribeBotHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateBotParams: t.Object({
    botId: t.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
  }),
  UpdateBotHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateBotBody: t.Object({
    botName: t.String({
      pattern: '^([0-9a-zA-Z][_-]?)+$',
      minLength: 1,
      maxLength: 100,
      description:
        'The new name of the bot. The name must be unique in the account that creates the bot.',
    }),
    description: t.Optional(
      t.String({ minLength: 0, maxLength: 200, description: 'A description of the bot.' }),
    ),
    roleArn: t.String({
      pattern: '^arn:aws:iam::[0-9]{12}:role/.*$',
      minLength: 32,
      maxLength: 2048,
      description:
        'The Amazon Resource Name (ARN) of an IAM role that has permissions to access the bot.',
    }),
    dataPrivacy: t.Object(
      { childDirected: t.Optional(t.Intersect([ChildDirectedSchema, t.Unknown()])) },
      {
        description:
          'By default, data stored by Amazon Lex is encrypted. The <code>DataPrivacy</code> structure provides settings that determine how Amazon Lex handles special cases of securing the data for your bot. ',
      },
    ),
    idleSessionTTLInSeconds: t.Integer({
      minimum: 60,
      maximum: 86400,
      description:
        "<p>The time, in seconds, that Amazon Lex should keep information about a user's conversation with the bot.</p> <p>A user interaction remains active for the amount of time specified. If no conversation occurs during this time, the session expires and Amazon Lex deletes any data provided before the timeout.</p> <p>You can specify between 60 (1 minute) and 86,400 (24 hours) seconds.</p>",
    }),
    botType: t.Optional(
      t.UnionEnum(['Bot', 'BotNetwork'], {
        description: 'The type of the bot to be updated.',
        default: undefined,
      }),
    ),
    botMembers: t.Optional(
      t.Array(BotMemberSchema, {
        minItems: 0,
        maxItems: 10,
        description: 'The list of bot members in the network associated with the update action.',
      }),
    ),
  }),
  DeleteBotParams: t.Object({
    botId: t.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
  }),
  DeleteBotQuery: t.Object({ skipResourceInUseCheck: t.Optional(t.Boolean()) }),
  DeleteBotHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeBotAliasParams: t.Object({
    botAliasId: t.String({
      pattern: '^(\\bTSTALIASID\\b|[0-9a-zA-Z]+)$',
      minLength: 10,
      maxLength: 10,
    }),
    botId: t.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
  }),
  DescribeBotAliasHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateBotAliasParams: t.Object({
    botAliasId: t.String({
      pattern: '^(\\bTSTALIASID\\b|[0-9a-zA-Z]+)$',
      minLength: 10,
      maxLength: 10,
    }),
    botId: t.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
  }),
  UpdateBotAliasHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateBotAliasBody: t.Object({
    botAliasName: t.String({
      pattern: '^([0-9a-zA-Z][_-]?)+$',
      minLength: 1,
      maxLength: 100,
      description: 'The new name to assign to the bot alias.',
    }),
    description: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 200,
        description: 'The new description to assign to the bot alias.',
      }),
    ),
    botVersion: t.Optional(
      t.String({
        pattern: '^(DRAFT|[0-9]+)$',
        minLength: 1,
        maxLength: 5,
        description: 'The new bot version to assign to the bot alias.',
      }),
    ),
    botAliasLocaleSettings: t.Optional(
      t.Record(t.String(), BotAliasLocaleSettingsSchema, {
        minProperties: 1,
        description: 'The new Lambda functions to use in each locale for the bot alias.',
      }),
    ),
    conversationLogSettings: t.Optional(
      t.Object(
        {
          textLogSettings: t.Optional(t.Intersect([TextLogSettingsListSchema, t.Unknown()])),
          audioLogSettings: t.Optional(t.Intersect([AudioLogSettingsListSchema, t.Unknown()])),
        },
        {
          description:
            'Configures conversation logging that saves audio, text, and metadata for the conversations with your users.',
        },
      ),
    ),
    sentimentAnalysisSettings: t.Optional(
      t.Object(
        { detectSentiment: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
        {
          description:
            'Determines whether Amazon Lex will use Amazon Comprehend to detect the sentiment of user utterances.',
        },
      ),
    ),
  }),
  DeleteBotAliasParams: t.Object({
    botAliasId: t.String({
      pattern: '^(\\bTSTALIASID\\b|[0-9a-zA-Z]+)$',
      minLength: 10,
      maxLength: 10,
    }),
    botId: t.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
  }),
  DeleteBotAliasQuery: t.Object({ skipResourceInUseCheck: t.Optional(t.Boolean()) }),
  DeleteBotAliasHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeBotVersionParams: t.Object({
    botId: t.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
    botVersion: t.String({ pattern: '^[0-9]+$', minLength: 1, maxLength: 5 }),
  }),
  DescribeBotVersionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteBotVersionParams: t.Object({
    botId: t.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
    botVersion: t.String({ pattern: '^[0-9]+$', minLength: 1, maxLength: 5 }),
  }),
  DeleteBotVersionQuery: t.Object({ skipResourceInUseCheck: t.Optional(t.Boolean()) }),
  DeleteBotVersionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteCustomVocabularyParams: t.Object({
    botId: t.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
    botVersion: t.String({ pattern: '^DRAFT$', minLength: 5, maxLength: 5 }),
    localeId: t.String(),
  }),
  DeleteCustomVocabularyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeIntentParams: t.Object({
    intentId: t.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
    botId: t.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
    botVersion: t.String({ pattern: '^(DRAFT|[0-9]+)$', minLength: 1, maxLength: 5 }),
    localeId: t.String(),
  }),
  DescribeIntentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateIntentParams: t.Object({
    intentId: t.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
    botId: t.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
    botVersion: t.String({ pattern: '^DRAFT$', minLength: 5, maxLength: 5 }),
    localeId: t.String(),
  }),
  UpdateIntentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateIntentBody: t.Object({
    intentName: t.String({
      pattern: '^([0-9a-zA-Z][_-]?)+$',
      minLength: 1,
      maxLength: 100,
      description: 'The new name for the intent.',
    }),
    description: t.Optional(
      t.String({ minLength: 0, maxLength: 200, description: 'The new description of the intent.' }),
    ),
    parentIntentSignature: t.Optional(
      t.String({
        description:
          'The signature of the new built-in intent to use as the parent of this intent.',
      }),
    ),
    sampleUtterances: t.Optional(
      t.Array(SampleUtteranceSchema, { description: 'New utterances used to invoke the intent.' }),
    ),
    dialogCodeHook: t.Optional(
      t.Object(
        { enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
        {
          description:
            'Settings that determine the Lambda function that Amazon Lex uses for processing user responses.',
        },
      ),
    ),
    fulfillmentCodeHook: t.Optional(
      t.Object(
        {
          enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
          postFulfillmentStatusSpecification: t.Optional(
            t.Intersect([PostFulfillmentStatusSpecificationSchema, t.Unknown()]),
          ),
          fulfillmentUpdatesSpecification: t.Optional(
            t.Intersect([FulfillmentUpdatesSpecificationSchema, t.Unknown()]),
          ),
          active: t.Optional(t.Intersect([BoxedBooleanSchema, t.Unknown()])),
        },
        { description: 'Determines if a Lambda function should be invoked for a specific intent.' },
      ),
    ),
    slotPriorities: t.Optional(
      t.Array(SlotPrioritySchema, {
        description: 'A new list of slots and their priorities that are contained by the intent.',
      }),
    ),
    intentConfirmationSetting: t.Optional(
      t.Object(
        {
          promptSpecification: t.Optional(t.Intersect([PromptSpecificationSchema, t.Unknown()])),
          declinationResponse: t.Optional(t.Intersect([ResponseSpecificationSchema, t.Unknown()])),
          active: t.Optional(t.Intersect([BoxedBooleanSchema, t.Unknown()])),
          confirmationResponse: t.Optional(ResponseSpecificationSchema),
          confirmationNextStep: t.Optional(t.Intersect([DialogStateSchema, t.Unknown()])),
          confirmationConditional: t.Optional(
            t.Intersect([ConditionalSpecificationSchema, t.Unknown()]),
          ),
          declinationNextStep: t.Optional(t.Intersect([DialogStateSchema, t.Unknown()])),
          declinationConditional: t.Optional(
            t.Intersect([ConditionalSpecificationSchema, t.Unknown()]),
          ),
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
      ),
    ),
    intentClosingSetting: t.Optional(
      t.Object(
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
      ),
    ),
    inputContexts: t.Optional(
      t.Array(InputContextSchema, {
        minItems: 0,
        maxItems: 5,
        description:
          'A new list of contexts that must be active in order for Amazon Lex to consider the intent.',
      }),
    ),
    outputContexts: t.Optional(
      t.Array(OutputContextSchema, {
        minItems: 0,
        maxItems: 10,
        description:
          'A new list of contexts that Amazon Lex activates when the intent is fulfilled.',
      }),
    ),
    kendraConfiguration: t.Optional(
      t.Object(
        {
          kendraIndex: t.Optional(t.Intersect([KendraIndexArnSchema, t.Unknown()])),
          queryFilterStringEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
          queryFilterString: t.Optional(t.Intersect([QueryFilterStringSchema, t.Unknown()])),
        },
        {
          description:
            "Provides configuration information for the AMAZON.KendraSearchIntent intent. When you use this intent, Amazon Lex searches the specified Amazon Kendra index and returns documents from the index that match the user's utterance.",
        },
      ),
    ),
    initialResponseSetting: t.Optional(
      t.Object(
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
      ),
    ),
  }),
  DeleteIntentParams: t.Object({
    intentId: t.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
    botId: t.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
    botVersion: t.String({ pattern: '^DRAFT$', minLength: 5, maxLength: 5 }),
    localeId: t.String(),
  }),
  DeleteIntentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeSlotParams: t.Object({
    slotId: t.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
    botId: t.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
    botVersion: t.String({ pattern: '^(DRAFT|[0-9]+)$', minLength: 1, maxLength: 5 }),
    localeId: t.String(),
    intentId: t.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
  }),
  DescribeSlotHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateSlotParams: t.Object({
    slotId: t.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
    botId: t.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
    botVersion: t.String({ pattern: '^DRAFT$', minLength: 5, maxLength: 5 }),
    localeId: t.String(),
    intentId: t.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
  }),
  UpdateSlotHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateSlotBody: t.Object({
    slotName: t.String({
      pattern: '^([0-9a-zA-Z][_-]?)+$',
      minLength: 1,
      maxLength: 100,
      description: 'The new name for the slot.',
    }),
    description: t.Optional(
      t.String({ minLength: 0, maxLength: 200, description: 'The new description for the slot.' }),
    ),
    slotTypeId: t.Optional(
      t.String({
        pattern: '^((AMAZON\\.)[a-zA-Z_]+?|[0-9a-zA-Z]+)$',
        minLength: 1,
        maxLength: 25,
        description: 'The unique identifier of the new slot type to associate with this slot. ',
      }),
    ),
    valueElicitationSetting: t.Object(
      {
        defaultValueSpecification: t.Optional(
          t.Intersect([SlotDefaultValueSpecificationSchema, t.Unknown()]),
        ),
        slotConstraint: t.Optional(t.Intersect([SlotConstraintSchema, t.Unknown()])),
        promptSpecification: t.Optional(t.Intersect([PromptSpecificationSchema, t.Unknown()])),
        sampleUtterances: t.Optional(t.Intersect([SampleUtterancesListSchema, t.Unknown()])),
        waitAndContinueSpecification: t.Optional(WaitAndContinueSpecificationSchema),
        slotCaptureSetting: t.Optional(t.Intersect([SlotCaptureSettingSchema, t.Unknown()])),
      },
      {
        description:
          'Specifies the elicitation setting details for constituent sub slots of a composite slot.',
      },
    ),
    obfuscationSetting: t.Optional(
      t.Object(
        {
          obfuscationSettingType: t.Optional(
            t.Intersect([ObfuscationSettingTypeSchema, t.Unknown()]),
          ),
        },
        {
          description: 'Determines whether Amazon Lex obscures slot values in conversation logs. ',
        },
      ),
    ),
    multipleValuesSetting: t.Optional(
      t.Object(
        { allowMultipleValues: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
        { description: 'Indicates whether a slot can return multiple values.' },
      ),
    ),
    subSlotSetting: t.Optional(
      t.Object(
        {
          expression: t.Optional(t.Intersect([SubSlotExpressionSchema, t.Unknown()])),
          slotSpecifications: t.Optional(t.Intersect([SubSlotSpecificationMapSchema, t.Unknown()])),
        },
        {
          description:
            'Specifications for the constituent sub slots and the expression for the composite slot.',
        },
      ),
    ),
  }),
  DeleteSlotParams: t.Object({
    slotId: t.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
    botId: t.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
    botVersion: t.String({ pattern: '^DRAFT$', minLength: 5, maxLength: 5 }),
    localeId: t.String(),
    intentId: t.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
  }),
  DeleteSlotHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeSlotTypeParams: t.Object({
    slotTypeId: t.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
    botId: t.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
    botVersion: t.String({ pattern: '^(DRAFT|[0-9]+)$', minLength: 1, maxLength: 5 }),
    localeId: t.String(),
  }),
  DescribeSlotTypeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateSlotTypeParams: t.Object({
    slotTypeId: t.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
    botId: t.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
    botVersion: t.String({ pattern: '^DRAFT$', minLength: 5, maxLength: 5 }),
    localeId: t.String(),
  }),
  UpdateSlotTypeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateSlotTypeBody: t.Object({
    slotTypeName: t.String({
      pattern: '^([0-9a-zA-Z][_-]?)+$',
      minLength: 1,
      maxLength: 100,
      description: 'The new name of the slot type.',
    }),
    description: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 200,
        description: 'The new description of the slot type.',
      }),
    ),
    slotTypeValues: t.Optional(
      t.Array(SlotTypeValueSchema, {
        minItems: 1,
        maxItems: 10000,
        description:
          'A new list of values and their optional synonyms that define the values that the slot type can take.',
      }),
    ),
    valueSelectionSetting: t.Optional(
      t.Object(
        {
          resolutionStrategy: t.Optional(
            t.Intersect([SlotValueResolutionStrategySchema, t.Unknown()]),
          ),
          regexFilter: t.Optional(t.Intersect([SlotValueRegexFilterSchema, t.Unknown()])),
          advancedRecognitionSetting: t.Optional(
            t.Intersect([AdvancedRecognitionSettingSchema, t.Unknown()]),
          ),
        },
        { description: 'Contains settings used by Amazon Lex to select a slot value.' },
      ),
    ),
    parentSlotTypeSignature: t.Optional(
      t.String({
        description:
          'The new built-in slot type that should be used as the parent of this slot type.',
      }),
    ),
    externalSourceSetting: t.Optional(
      t.Object(
        {
          grammarSlotTypeSetting: t.Optional(
            t.Intersect([GrammarSlotTypeSettingSchema, t.Unknown()]),
          ),
        },
        {
          description:
            "Provides information about the external source of the slot type's definition.",
        },
      ),
    ),
    compositeSlotTypeSetting: t.Optional(
      t.Object(
        { subSlots: t.Optional(t.Intersect([SubSlotTypeListSchema, t.Unknown()])) },
        {
          description:
            'A composite slot is a combination of two or more slots that capture multiple pieces of information in a single user input.',
        },
      ),
    ),
  }),
  DeleteSlotTypeParams: t.Object({
    slotTypeId: t.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
    botId: t.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
    botVersion: t.String({ pattern: '^DRAFT$', minLength: 5, maxLength: 5 }),
    localeId: t.String(),
  }),
  DeleteSlotTypeQuery: t.Object({ skipResourceInUseCheck: t.Optional(t.Boolean()) }),
  DeleteSlotTypeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteUtterancesParams: t.Object({
    botId: t.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
  }),
  DeleteUtterancesQuery: t.Object({
    localeId: t.Optional(t.String()),
    sessionId: t.Optional(t.String({ pattern: '[0-9a-zA-Z._:-]+', minLength: 2, maxLength: 100 })),
  }),
  DeleteUtterancesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeBotRecommendationParams: t.Object({
    botId: t.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
    botVersion: t.String({ pattern: '^DRAFT$', minLength: 5, maxLength: 5 }),
    localeId: t.String(),
    botRecommendationId: t.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
  }),
  DescribeBotRecommendationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateBotRecommendationParams: t.Object({
    botId: t.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
    botVersion: t.String({ pattern: '^DRAFT$', minLength: 5, maxLength: 5 }),
    localeId: t.String(),
    botRecommendationId: t.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
  }),
  UpdateBotRecommendationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateBotRecommendationBody: t.Object({
    encryptionSetting: t.Object(
      {
        kmsKeyArn: t.Optional(t.Intersect([KmsKeyArnSchema, t.Unknown()])),
        botLocaleExportPassword: t.Optional(t.Intersect([FilePasswordSchema, t.Unknown()])),
        associatedTranscriptsPassword: t.Optional(t.Intersect([FilePasswordSchema, t.Unknown()])),
      },
      {
        description:
          'The object representing the passwords that were used to encrypt the data related to the bot recommendation, as well as the KMS key ARN used to encrypt the associated metadata.',
      },
    ),
  }),
  DescribeCustomVocabularyMetadataParams: t.Object({
    botId: t.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
    botVersion: t.String({ pattern: '^(DRAFT|[0-9]+)$', minLength: 1, maxLength: 5 }),
    localeId: t.String(),
  }),
  DescribeCustomVocabularyMetadataHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListAggregatedUtterancesParams: t.Object({
    botId: t.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
  }),
  ListAggregatedUtterancesQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  ListAggregatedUtterancesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListAggregatedUtterancesBody: t.Object({
    botAliasId: t.Optional(
      t.String({
        pattern: '^(\\bTSTALIASID\\b|[0-9a-zA-Z]+)$',
        minLength: 10,
        maxLength: 10,
        description:
          "The identifier of the bot alias associated with this request. If you specify the bot alias, you can't specify the bot version.",
      }),
    ),
    botVersion: t.Optional(
      t.String({
        pattern: '^(DRAFT|[0-9]+)$',
        minLength: 1,
        maxLength: 5,
        description:
          "The identifier of the bot version associated with this request. If you specify the bot version, you can't specify the bot alias.",
      }),
    ),
    localeId: t.String({
      description:
        'The identifier of the language and locale where the utterances were collected. For more information, see <a href="https://docs.aws.amazon.com/lexv2/latest/dg/how-languages.html">Supported languages</a>.',
    }),
    aggregationDuration: t.Object(
      {
        relativeAggregationDuration: t.Optional(
          t.Intersect([RelativeAggregationDurationSchema, t.Unknown()]),
        ),
      },
      {
        description:
          'Provides parameters for setting the time window and duration for aggregating utterance data.',
      },
    ),
    sortBy: t.Optional(
      t.Object(
        {
          attribute: t.Optional(
            t.Intersect([AggregatedUtterancesSortAttributeSchema, t.Unknown()]),
          ),
          order: t.Optional(t.Intersect([SortOrderSchema, t.Unknown()])),
        },
        { description: 'Specifies attributes for sorting a list of utterances.' },
      ),
    ),
    filters: t.Optional(
      t.Array(AggregatedUtterancesFilterSchema, {
        minItems: 1,
        maxItems: 1,
        description:
          'Provides the specification of a filter used to limit the utterances in the response to only those that match the filter specification. You can only specify one filter and one string to filter on.',
      }),
    ),
    maxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 1000,
        description:
          "The maximum number of utterances to return in each page of results. If there are fewer results than the maximum page size, only the actual number of results are returned. If you don't specify the <code>maxResults</code> parameter, 1,000 results are returned.",
      }),
    ),
    nextToken: t.Optional(
      t.String({
        description:
          'If the response from the <code>ListAggregatedUtterances</code> operation contains more results that specified in the <code>maxResults</code> parameter, a token is returned in the response. Use that token in the <code>nextToken</code> parameter to return the next page of results.',
      }),
    ),
  }),
  StartBotRecommendationParams: t.Object({
    botId: t.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
    botVersion: t.String({ pattern: '^DRAFT$', minLength: 5, maxLength: 5 }),
    localeId: t.String(),
  }),
  StartBotRecommendationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  StartBotRecommendationBody: t.Object({
    transcriptSourceSetting: t.Object(
      {
        s3BucketTranscriptSource: t.Optional(
          t.Intersect([S3BucketTranscriptSourceSchema, t.Unknown()]),
        ),
      },
      { description: 'Indicates the setting of the location where the transcript is stored.' },
    ),
    encryptionSetting: t.Optional(
      t.Object(
        {
          kmsKeyArn: t.Optional(t.Intersect([KmsKeyArnSchema, t.Unknown()])),
          botLocaleExportPassword: t.Optional(t.Intersect([FilePasswordSchema, t.Unknown()])),
          associatedTranscriptsPassword: t.Optional(t.Intersect([FilePasswordSchema, t.Unknown()])),
        },
        {
          description:
            'The object representing the passwords that were used to encrypt the data related to the bot recommendation, as well as the KMS key ARN used to encrypt the associated metadata.',
        },
      ),
    ),
  }),
  ListBotRecommendationsParams: t.Object({
    botId: t.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
    botVersion: t.String({ pattern: '^DRAFT$', minLength: 5, maxLength: 5 }),
    localeId: t.String(),
  }),
  ListBotRecommendationsQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  ListBotRecommendationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListBotRecommendationsBody: t.Object({
    maxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 1000,
        description:
          'The maximum number of bot recommendations to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
      }),
    ),
    nextToken: t.Optional(
      t.String({
        description:
          'If the response from the ListBotRecommendation operation contains more results than specified in the maxResults parameter, a token is returned in the response. Use that token in the nextToken parameter to return the next page of results.',
      }),
    ),
  }),
  ListCustomVocabularyItemsParams: t.Object({
    botId: t.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
    botVersion: t.String({ pattern: '^(DRAFT|[0-9]+)$', minLength: 1, maxLength: 5 }),
    localeId: t.String(),
  }),
  ListCustomVocabularyItemsQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  ListCustomVocabularyItemsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListCustomVocabularyItemsBody: t.Object({
    maxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 1000,
        description: 'The maximum number of items returned by the list operation.',
      }),
    ),
    nextToken: t.Optional(
      t.String({ description: 'The nextToken identifier to the list custom vocabulary request.' }),
    ),
  }),
  ListRecommendedIntentsParams: t.Object({
    botId: t.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
    botVersion: t.String({ pattern: '^DRAFT$', minLength: 5, maxLength: 5 }),
    localeId: t.String(),
    botRecommendationId: t.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
  }),
  ListRecommendedIntentsQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  ListRecommendedIntentsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListRecommendedIntentsBody: t.Object({
    nextToken: t.Optional(
      t.String({
        description:
          'If the response from the ListRecommendedIntents operation contains more results than specified in the maxResults parameter, a token is returned in the response. Use that token in the nextToken parameter to return the next page of results.',
      }),
    ),
    maxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 1000,
        description:
          'The maximum number of bot recommendations to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
      }),
    ),
  }),
  SearchAssociatedTranscriptsParams: t.Object({
    botId: t.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
    botVersion: t.String({ pattern: '^(DRAFT|[0-9]+)$', minLength: 1, maxLength: 5 }),
    localeId: t.String(),
    botRecommendationId: t.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
  }),
  SearchAssociatedTranscriptsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  SearchAssociatedTranscriptsBody: t.Object({
    searchOrder: t.Optional(
      t.UnionEnum(['Ascending', 'Descending'], {
        description:
          'How SearchResults are ordered. Valid values are Ascending or Descending. The default is Descending.',
        default: undefined,
      }),
    ),
    filters: t.Array(AssociatedTranscriptFilterSchema, {
      minItems: 1,
      maxItems: 1,
      description: 'A list of filter objects.',
    }),
    maxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 1000,
        description:
          'The maximum number of bot recommendations to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
      }),
    ),
    nextIndex: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 10000000,
        description:
          'If the response from the SearchAssociatedTranscriptsRequest operation contains more results than specified in the maxResults parameter, an index is returned in the response. Use that index in the nextIndex parameter to return the next page of results.',
      }),
    ),
  }),
  StopBotRecommendationParams: t.Object({
    botId: t.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
    botVersion: t.String({ pattern: '^DRAFT$', minLength: 5, maxLength: 5 }),
    localeId: t.String(),
    botRecommendationId: t.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
  }),
  StopBotRecommendationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type BotsModel = { [k in keyof typeof BotsModel]: UnwrapSchema<(typeof BotsModel)[k]> }
