import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  NewCustomVocabularyItemSchema,
  CustomVocabularyEntryIdSchema,
  CustomVocabularyItemSchema,
  ChildDirectedSchema,
  TagValueSchema,
  BotMemberSchema,
  BotAliasLocaleSettingsSchema,
  TextLogSettingsListSchema,
  AudioLogSettingsListSchema,
  BooleanSchema,
  VoiceIdSchema,
  VoiceEngineSchema,
  BotVersionLocaleDetailsSchema,
  SampleUtteranceSchema,
  PostFulfillmentStatusSpecificationSchema,
  FulfillmentUpdatesSpecificationSchema,
  BoxedBooleanSchema,
  PromptSpecificationSchema,
  ResponseSpecificationSchema,
  DialogStateSchema,
  ConditionalSpecificationSchema,
  DialogCodeHookInvocationSettingSchema,
  ElicitationCodeHookInvocationSettingSchema,
  InputContextSchema,
  OutputContextSchema,
  KendraIndexArnSchema,
  QueryFilterStringSchema,
  SlotDefaultValueSpecificationSchema,
  SlotConstraintSchema,
  SampleUtterancesListSchema,
  WaitAndContinueSpecificationSchema,
  SlotCaptureSettingSchema,
  ObfuscationSettingTypeSchema,
  SubSlotExpressionSchema,
  SubSlotSpecificationMapSchema,
  SlotTypeValueSchema,
  SlotValueResolutionStrategySchema,
  SlotValueRegexFilterSchema,
  AdvancedRecognitionSettingSchema,
  GrammarSlotTypeSettingSchema,
  SubSlotTypeListSchema,
  RelativeAggregationDurationSchema,
  AggregatedUtterancesSortAttributeSchema,
  SortOrderSchema,
  AggregatedUtterancesFilterSchema,
  BotLocaleSortAttributeSchema,
  BotLocaleFilterSchema,
  BotVersionSortAttributeSchema,
  BotSortAttributeSchema,
  BotFilterSchema,
  IntentSortAttributeSchema,
  IntentFilterSchema,
  SlotTypeSortAttributeSchema,
  SlotTypeFilterSchema,
  SlotSortAttributeSchema,
  SlotFilterSchema,
  AssociatedTranscriptFilterSchema,
  S3BucketTranscriptSourceSchema,
  KmsKeyArnSchema,
  FilePasswordSchema,
  SlotPrioritySchema,
} from '../components'

export const botsHandler = new Hono()
  .put(
    '/bots/:botId/botversions/:botVersion/botlocales/:localeId/customvocabulary/DEFAULT/batchcreate',
    tbValidator(
      'param',
      Type.Object({
        botId: Type.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
        botVersion: Type.String({ pattern: '^(DRAFT|[0-9]+)$', minLength: 1, maxLength: 5 }),
        localeId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        customVocabularyItemList: Type.Array(NewCustomVocabularyItemSchema, {
          minItems: 1,
          maxItems: 10,
          description:
            'A list of new custom vocabulary items. Each entry must contain a phrase and can optionally contain a displayAs and/or a weight.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bots/:botId/botversions/:botVersion/botlocales/:localeId/customvocabulary/DEFAULT/batchdelete',
    tbValidator(
      'param',
      Type.Object({
        botId: Type.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
        botVersion: Type.String({ pattern: '^(DRAFT|[0-9]+)$', minLength: 1, maxLength: 5 }),
        localeId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        customVocabularyItemList: Type.Array(CustomVocabularyEntryIdSchema, {
          minItems: 1,
          maxItems: 10,
          description:
            'A list of custom vocabulary items requested to be deleted. Each entry must contain the unique custom vocabulary entry identifier.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/bots/:botId/botversions/:botVersion/botlocales/:localeId/customvocabulary/DEFAULT/batchupdate',
    tbValidator(
      'param',
      Type.Object({
        botId: Type.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
        botVersion: Type.String({ pattern: '^(DRAFT|[0-9]+)$', minLength: 1, maxLength: 5 }),
        localeId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        customVocabularyItemList: Type.Array(CustomVocabularyItemSchema, {
          minItems: 1,
          maxItems: 10,
          description:
            'A list of custom vocabulary items with updated fields. Each entry must contain a phrase and can optionally contain a displayAs and/or a weight.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bots/:botId/botversions/:botVersion/botlocales/:localeId/',
    tbValidator(
      'param',
      Type.Object({
        botId: Type.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
        botVersion: Type.String({ pattern: '^(DRAFT|[0-9]+)$', minLength: 1, maxLength: 5 }),
        localeId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/bots/:botId/botversions/:botVersion/botlocales/:localeId/',
    tbValidator(
      'param',
      Type.Object({
        botId: Type.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
        botVersion: Type.String({ pattern: '^DRAFT$', minLength: 5, maxLength: 5 }),
        localeId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        description: Type.Optional(
          Type.String({
            minLength: 0,
            maxLength: 200,
            description: 'The new description of the locale.',
          }),
        ),
        nluIntentConfidenceThreshold: Type.Number({
          minimum: 0,
          maximum: 1,
          description:
            'The new confidence threshold where Amazon Lex inserts the <code>AMAZON.FallbackIntent</code> and <code>AMAZON.KendraSearchIntent</code> intents in the list of possible intents for an utterance.',
        }),
        voiceSettings: Type.Optional(
          Type.Object(
            {
              voiceId: Type.Optional(
                Type.Intersect([
                  VoiceIdSchema,
                  Type.Any({ description: 'The identifier of the Amazon Polly voice to use.' }),
                ]),
              ),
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
              description:
                'Defines settings for using an Amazon Polly voice to communicate with a user.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bots/:botId/botversions/:botVersion/botlocales/:localeId/',
    tbValidator(
      'param',
      Type.Object({
        botId: Type.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
        botVersion: Type.String({ pattern: '^DRAFT$', minLength: 5, maxLength: 5 }),
        localeId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/bots/:botId/botversions/:botVersion/botlocales/:localeId/',
    tbValidator(
      'param',
      Type.Object({
        botId: Type.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
        botVersion: Type.String({ pattern: '^DRAFT$', minLength: 5, maxLength: 5 }),
        localeId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/bots/',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        botName: Type.String({
          pattern: '^([0-9a-zA-Z][_-]?)+$',
          minLength: 1,
          maxLength: 100,
          description:
            'The name of the bot. The bot name must be unique in the account that creates the bot.',
        }),
        description: Type.Optional(
          Type.String({
            minLength: 0,
            maxLength: 200,
            description:
              'A description of the bot. It appears in lists to help you identify a particular bot.',
          }),
        ),
        roleArn: Type.String({
          pattern: '^arn:aws:iam::[0-9]{12}:role/.*$',
          minLength: 32,
          maxLength: 2048,
          description:
            'The Amazon Resource Name (ARN) of an IAM role that has permission to access the bot.',
        }),
        dataPrivacy: Type.Object(
          {
            childDirected: Type.Optional(
              Type.Intersect([
                ChildDirectedSchema,
                Type.Any({
                  description:
                    'For each Amazon Lex bot created with the Amazon Lex Model Building Service, you must specify whether your use of Amazon Lex is related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to the Children\'s Online Privacy Protection Act (COPPA) by specifying <code>true</code> or <code>false</code> in the <code>childDirected</code> field. By specifying <code>true</code> in the <code>childDirected</code> field, you confirm that your use of Amazon Lex <b>is</b> related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA. By specifying <code>false</code> in the <code>childDirected</code> field, you confirm that your use of Amazon Lex <b>is not</b> related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA. You may not specify a default value for the <code>childDirected</code> field that does not accurately reflect whether your use of Amazon Lex is related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA. If your use of Amazon Lex relates to a website, program, or other application that is directed in whole or in part, to children under age 13, you must obtain any required verifiable parental consent under COPPA. For information regarding the use of Amazon Lex in connection with websites, programs, or other applications that are directed or targeted, in whole or in part, to children under age 13, see the <a href="https://aws.amazon.com/lex/faqs#data-security">Amazon Lex FAQ</a>.',
                }),
              ]),
            ),
          },
          {
            description:
              'By default, data stored by Amazon Lex is encrypted. The <code>DataPrivacy</code> structure provides settings that determine how Amazon Lex handles special cases of securing the data for your bot. ',
          },
        ),
        idleSessionTTLInSeconds: Type.Integer({
          minimum: 60,
          maximum: 86400,
          description:
            "<p>The time, in seconds, that Amazon Lex should keep information about a user's conversation with the bot. </p> <p>A user interaction remains active for the amount of time specified. If no conversation occurs during this time, the session expires and Amazon Lex deletes any data provided before the timeout.</p> <p>You can specify between 60 (1 minute) and 86,400 (24 hours) seconds.</p>",
        }),
        botTags: Type.Optional(
          Type.Record(Type.String(), TagValueSchema, {
            minProperties: 0,
            maxProperties: 200,
            description:
              "A list of tags to add to the bot. You can only add tags when you create a bot. You can't use the <code>UpdateBot</code> operation to update tags. To update tags, use the <code>TagResource</code> operation.",
          }),
        ),
        testBotAliasTags: Type.Optional(
          Type.Record(Type.String(), TagValueSchema, {
            minProperties: 0,
            maxProperties: 200,
            description:
              "A list of tags to add to the test alias for a bot. You can only add tags when you create a bot. You can't use the <code>UpdateAlias</code> operation to update tags. To update tags on the test alias, use the <code>TagResource</code> operation.",
          }),
        ),
        botType: Type.Optional(
          Type.Union([Type.Literal('Bot'), Type.Literal('BotNetwork')], {
            description: 'The type of a bot to create.',
          }),
        ),
        botMembers: Type.Optional(
          Type.Array(BotMemberSchema, {
            minItems: 0,
            maxItems: 10,
            description: 'The list of bot members in a network to be created.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bots/',
    tbValidator(
      'query',
      Type.Object({
        maxResults: Type.Optional(Type.String()),
        nextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        sortBy: Type.Optional(
          Type.Object(
            {
              attribute: Type.Optional(
                Type.Intersect([
                  BotSortAttributeSchema,
                  Type.Any({ description: 'The attribute to use to sort the list of bots.' }),
                ]),
              ),
              order: Type.Optional(
                Type.Intersect([
                  SortOrderSchema,
                  Type.Any({
                    description:
                      'The order to sort the list. You can choose ascending or descending.',
                  }),
                ]),
              ),
            },
            { description: 'Specifies attributes for sorting a list of bots.' },
          ),
        ),
        filters: Type.Optional(
          Type.Array(BotFilterSchema, {
            minItems: 1,
            maxItems: 2,
            description:
              'Provides the specification of a filter used to limit the bots in the response to only those that match the filter specification. You can only specify one filter and one string to filter on.',
          }),
        ),
        maxResults: Type.Optional(
          Type.Integer({
            minimum: 1,
            maximum: 1000,
            description:
              'The maximum number of bots to return in each page of results. If there are fewer results than the maximum page size, only the actual number of results are returned.',
          }),
        ),
        nextToken: Type.Optional(
          Type.String({
            description:
              '<p>If the response from the <code>ListBots</code> operation contains more results than specified in the <code>maxResults</code> parameter, a token is returned in the response. </p> <p>Use the returned token in the <code>nextToken</code> parameter of a <code>ListBots</code> request to return the next page of results. For a complete set of results, call the <code>ListBots</code> operation until the <code>nextToken</code> returned in the response is null.</p>',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/bots/:botId/botaliases/',
    tbValidator(
      'param',
      Type.Object({
        botId: Type.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        botAliasName: Type.String({
          pattern: '^([0-9a-zA-Z][_-]?)+$',
          minLength: 1,
          maxLength: 100,
          description: 'The alias to create. The name must be unique for the bot.',
        }),
        description: Type.Optional(
          Type.String({
            minLength: 0,
            maxLength: 200,
            description:
              'A description of the alias. Use this description to help identify the alias.',
          }),
        ),
        botVersion: Type.Optional(
          Type.String({
            pattern: '^[0-9]+$',
            minLength: 1,
            maxLength: 5,
            description:
              'The version of the bot that this alias points to. You can use the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_UpdateBotAlias.html">UpdateBotAlias</a> operation to change the bot version associated with the alias.',
          }),
        ),
        botAliasLocaleSettings: Type.Optional(
          Type.Record(Type.String(), BotAliasLocaleSettingsSchema, {
            minProperties: 1,
            description:
              'Maps configuration information to a specific locale. You can use this parameter to specify a specific Lambda function to run different functions in different locales.',
          }),
        ),
        conversationLogSettings: Type.Optional(
          Type.Object(
            {
              textLogSettings: Type.Optional(
                Type.Intersect([
                  TextLogSettingsListSchema,
                  Type.Any({
                    description:
                      'The Amazon CloudWatch Logs settings for logging text and metadata.',
                  }),
                ]),
              ),
              audioLogSettings: Type.Optional(
                Type.Intersect([
                  AudioLogSettingsListSchema,
                  Type.Any({
                    description: 'The Amazon S3 settings for logging audio to an S3 bucket.',
                  }),
                ]),
              ),
            },
            {
              description:
                'Configures conversation logging that saves audio, text, and metadata for the conversations with your users.',
            },
          ),
        ),
        sentimentAnalysisSettings: Type.Optional(
          Type.Object(
            {
              detectSentiment: Type.Optional(
                Type.Intersect([
                  BooleanSchema,
                  Type.Any({
                    description:
                      'Sets whether Amazon Lex uses Amazon Comprehend to detect the sentiment of user utterances.',
                  }),
                ]),
              ),
            },
            {
              description:
                'Determines whether Amazon Lex will use Amazon Comprehend to detect the sentiment of user utterances.',
            },
          ),
        ),
        tags: Type.Optional(
          Type.Record(Type.String(), TagValueSchema, {
            minProperties: 0,
            maxProperties: 200,
            description:
              "A list of tags to add to the bot alias. You can only add tags when you create an alias, you can't use the <code>UpdateBotAlias</code> operation to update the tags on a bot alias. To update tags, use the <code>TagResource</code> operation.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bots/:botId/botaliases/',
    tbValidator(
      'param',
      Type.Object({
        botId: Type.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        maxResults: Type.Optional(Type.String()),
        nextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        maxResults: Type.Optional(
          Type.Integer({
            minimum: 1,
            maximum: 1000,
            description:
              'The maximum number of aliases to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
          }),
        ),
        nextToken: Type.Optional(
          Type.String({
            description:
              'If the response from the <code>ListBotAliases</code> operation contains more results than specified in the <code>maxResults</code> parameter, a token is returned in the response. Use that token in the <code>nextToken</code> parameter to return the next page of results.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/bots/:botId/botversions/:botVersion/botlocales/',
    tbValidator(
      'param',
      Type.Object({
        botId: Type.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
        botVersion: Type.String({ pattern: '^DRAFT$', minLength: 5, maxLength: 5 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        localeId: Type.String({
          description:
            'The identifier of the language and locale that the bot will be used in. The string must match one of the supported locales. All of the intents, slot types, and slots used in the bot must have the same locale. For more information, see <a href="https://docs.aws.amazon.com/lexv2/latest/dg/how-languages.html">Supported languages</a>.',
        }),
        description: Type.Optional(
          Type.String({
            minLength: 0,
            maxLength: 200,
            description:
              'A description of the bot locale. Use this to help identify the bot locale in lists.',
          }),
        ),
        nluIntentConfidenceThreshold: Type.Number({
          minimum: 0,
          maximum: 1,
          description:
            '<p>Determines the threshold where Amazon Lex will insert the <code>AMAZON.FallbackIntent</code>, <code>AMAZON.KendraSearchIntent</code>, or both when returning alternative intents. <code>AMAZON.FallbackIntent</code> and <code>AMAZON.KendraSearchIntent</code> are only inserted if they are configured for the bot.</p> <p>For example, suppose a bot is configured with the confidence threshold of 0.80 and the <code>AMAZON.FallbackIntent</code>. Amazon Lex returns three alternative intents with the following confidence scores: IntentA (0.70), IntentB (0.60), IntentC (0.50). The response from the <code>RecognizeText</code> operation would be:</p> <ul> <li> <p>AMAZON.FallbackIntent</p> </li> <li> <p>IntentA</p> </li> <li> <p>IntentB</p> </li> <li> <p>IntentC</p> </li> </ul>',
        }),
        voiceSettings: Type.Optional(
          Type.Object(
            {
              voiceId: Type.Optional(
                Type.Intersect([
                  VoiceIdSchema,
                  Type.Any({ description: 'The identifier of the Amazon Polly voice to use.' }),
                ]),
              ),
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
              description:
                'Defines settings for using an Amazon Polly voice to communicate with a user.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bots/:botId/botversions/:botVersion/botlocales/',
    tbValidator(
      'param',
      Type.Object({
        botId: Type.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
        botVersion: Type.String({ pattern: '^(DRAFT|[0-9]+)$', minLength: 1, maxLength: 5 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        maxResults: Type.Optional(Type.String()),
        nextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        sortBy: Type.Optional(
          Type.Object(
            {
              attribute: Type.Optional(
                Type.Intersect([
                  BotLocaleSortAttributeSchema,
                  Type.Any({ description: 'The bot locale attribute to sort by.' }),
                ]),
              ),
              order: Type.Optional(
                Type.Intersect([
                  SortOrderSchema,
                  Type.Any({
                    description:
                      'Specifies whether to sort the bot locales in ascending or descending order.',
                  }),
                ]),
              ),
            },
            { description: 'Specifies attributes for sorting a list of bot locales.' },
          ),
        ),
        filters: Type.Optional(
          Type.Array(BotLocaleFilterSchema, {
            minItems: 1,
            maxItems: 1,
            description:
              'Provides the specification for a filter used to limit the response to only those locales that match the filter specification. You can only specify one filter and one value to filter on.',
          }),
        ),
        maxResults: Type.Optional(
          Type.Integer({
            minimum: 1,
            maximum: 1000,
            description:
              'The maximum number of aliases to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
          }),
        ),
        nextToken: Type.Optional(
          Type.String({
            description:
              'If the response from the <code>ListBotLocales</code> operation contains more results than specified in the <code>maxResults</code> parameter, a token is returned in the response. Use that token as the <code>nextToken</code> parameter to return the next page of results. ',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/bots/:botId/botversions/',
    tbValidator(
      'param',
      Type.Object({
        botId: Type.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        description: Type.Optional(
          Type.String({
            minLength: 0,
            maxLength: 200,
            description:
              'A description of the version. Use the description to help identify the version in lists.',
          }),
        ),
        botVersionLocaleSpecification: Type.Record(Type.String(), BotVersionLocaleDetailsSchema, {
          minProperties: 1,
          description:
            'Specifies the locales that Amazon Lex adds to this version. You can choose the <code>Draft</code> version or any other previously published version for each locale. When you specify a source version, the locale data is copied from the source version to the new version.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bots/:botId/botversions/',
    tbValidator(
      'param',
      Type.Object({
        botId: Type.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        maxResults: Type.Optional(Type.String()),
        nextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        sortBy: Type.Optional(
          Type.Object(
            {
              attribute: Type.Optional(
                Type.Intersect([
                  BotVersionSortAttributeSchema,
                  Type.Any({ description: 'The attribute to use to sort the list of versions.' }),
                ]),
              ),
              order: Type.Optional(
                Type.Intersect([
                  SortOrderSchema,
                  Type.Any({
                    description:
                      'The order to sort the list. You can specify ascending or descending order.',
                  }),
                ]),
              ),
            },
            { description: 'Specifies attributes for sorting a list of bot versions.' },
          ),
        ),
        maxResults: Type.Optional(
          Type.Integer({
            minimum: 1,
            maximum: 1000,
            description:
              'The maximum number of versions to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
          }),
        ),
        nextToken: Type.Optional(
          Type.String({
            description:
              'If the response to the <code>ListBotVersion</code> operation contains more results than specified in the <code>maxResults</code> parameter, a token is returned in the response. Use that token in the <code>nextToken</code> parameter to return the next page of results.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/bots/:botId/botversions/:botVersion/botlocales/:localeId/intents/',
    tbValidator(
      'param',
      Type.Object({
        botId: Type.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
        botVersion: Type.String({ pattern: '^DRAFT$', minLength: 5, maxLength: 5 }),
        localeId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        intentName: Type.String({
          pattern: '^([0-9a-zA-Z][_-]?)+$',
          minLength: 1,
          maxLength: 100,
          description:
            'The name of the intent. Intent names must be unique in the locale that contains the intent and cannot match the name of any built-in intent.',
        }),
        description: Type.Optional(
          Type.String({
            minLength: 0,
            maxLength: 200,
            description:
              'A description of the intent. Use the description to help identify the intent in lists.',
          }),
        ),
        parentIntentSignature: Type.Optional(
          Type.String({
            description: 'A unique identifier for the built-in intent to base this intent on.',
          }),
        ),
        sampleUtterances: Type.Optional(
          Type.Array(SampleUtteranceSchema, {
            description:
              '<p>An array of strings that a user might say to signal the intent. For example, "I want a pizza", or "I want a {PizzaSize} pizza". </p> <p>In an utterance, slot names are enclosed in curly braces ("{", "}") to indicate where they should be displayed in the utterance shown to the user.. </p>',
          }),
        ),
        dialogCodeHook: Type.Optional(
          Type.Object(
            {
              enabled: Type.Optional(
                Type.Intersect([
                  BooleanSchema,
                  Type.Any({
                    description: 'Enables the dialog code hook so that it processes user requests.',
                  }),
                ]),
              ),
            },
            {
              description:
                'Settings that determine the Lambda function that Amazon Lex uses for processing user responses.',
            },
          ),
        ),
        fulfillmentCodeHook: Type.Optional(
          Type.Object(
            {
              enabled: Type.Optional(
                Type.Intersect([
                  BooleanSchema,
                  Type.Any({
                    description:
                      'Indicates whether a Lambda function should be invoked to fulfill a specific intent.',
                  }),
                ]),
              ),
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
              description:
                'Determines if a Lambda function should be invoked for a specific intent.',
            },
          ),
        ),
        intentConfirmationSetting: Type.Optional(
          Type.Object(
            {
              promptSpecification: Type.Optional(
                Type.Intersect([
                  PromptSpecificationSchema,
                  Type.Any({
                    description:
                      '<p>Prompts the user to confirm the intent. This question should have a yes or no answer.</p> <p>Amazon Lex uses this prompt to ensure that the user acknowledges that the intent is ready for fulfillment. For example, with the <code>OrderPizza</code> intent, you might want to confirm that the order is correct before placing it. For other intents, such as intents that simply respond to user questions, you might not need to ask the user for confirmation before providing the information. </p>',
                  }),
                ]),
              ),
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
                    description:
                      'A list of conditional branches to evaluate after the intent is closed.',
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
                    description:
                      'A list of conditional branches to evaluate after the intent is declined.',
                  }),
                ]),
              ),
              failureResponse: Type.Optional(ResponseSpecificationSchema),
              failureNextStep: Type.Optional(
                Type.Intersect([
                  DialogStateSchema,
                  Type.Any({
                    description:
                      'The next step to take in the conversation if the confirmation step fails.',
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
              description:
                'Provides a prompt for making sure that the user is ready for the intent to be fulfilled.',
            },
          ),
        ),
        intentClosingSetting: Type.Optional(
          Type.Object(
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
              description:
                'Provides a statement the Amazon Lex conveys to the user when the intent is successfully fulfilled.',
            },
          ),
        ),
        inputContexts: Type.Optional(
          Type.Array(InputContextSchema, {
            minItems: 0,
            maxItems: 5,
            description:
              '<p>A list of contexts that must be active for this intent to be considered by Amazon Lex.</p> <p>When an intent has an input context list, Amazon Lex only considers using the intent in an interaction with the user when the specified contexts are included in the active context list for the session. If the contexts are not active, then Amazon Lex will not use the intent.</p> <p>A context can be automatically activated using the <code>outputContexts</code> property or it can be set at runtime.</p> <p> For example, if there are two intents with different input contexts that respond to the same utterances, only the intent with the active context will respond.</p> <p>An intent may have up to 5 input contexts. If an intent has multiple input contexts, all of the contexts must be active to consider the intent.</p>',
          }),
        ),
        outputContexts: Type.Optional(
          Type.Array(OutputContextSchema, {
            minItems: 0,
            maxItems: 10,
            description:
              '<p>A lists of contexts that the intent activates when it is fulfilled.</p> <p>You can use an output context to indicate the intents that Amazon Lex should consider for the next turn of the conversation with a customer. </p> <p>When you use the <code>outputContextsList</code> property, all of the contexts specified in the list are activated when the intent is fulfilled. You can set up to 10 output contexts. You can also set the number of conversation turns that the context should be active, or the length of time that the context should be active.</p>',
          }),
        ),
        kendraConfiguration: Type.Optional(
          Type.Object(
            {
              kendraIndex: Type.Optional(
                Type.Intersect([
                  KendraIndexArnSchema,
                  Type.Any({
                    description:
                      'The Amazon Resource Name (ARN) of the Amazon Kendra index that you want the AMAZON.KendraSearchIntent intent to search. The index must be in the same account and Region as the Amazon Lex bot.',
                  }),
                ]),
              ),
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
              description:
                "Provides configuration information for the AMAZON.KendraSearchIntent intent. When you use this intent, Amazon Lex searches the specified Amazon Kendra index and returns documents from the index that match the user's utterance.",
            },
          ),
        ),
        initialResponseSetting: Type.Optional(
          Type.Object(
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
              description:
                'Configuration setting for a response sent to the user before Amazon Lex starts eliciting slots.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bots/:botId/botversions/:botVersion/botlocales/:localeId/intents/',
    tbValidator(
      'param',
      Type.Object({
        botId: Type.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
        botVersion: Type.String({ pattern: '^(DRAFT|[0-9]+)$', minLength: 1, maxLength: 5 }),
        localeId: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        maxResults: Type.Optional(Type.String()),
        nextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        sortBy: Type.Optional(
          Type.Object(
            {
              attribute: Type.Optional(
                Type.Intersect([
                  IntentSortAttributeSchema,
                  Type.Any({ description: 'The attribute to use to sort the list of intents.' }),
                ]),
              ),
              order: Type.Optional(
                Type.Intersect([
                  SortOrderSchema,
                  Type.Any({
                    description:
                      'The order to sort the list. You can choose ascending or descending.',
                  }),
                ]),
              ),
            },
            { description: 'Specifies attributes for sorting a list of intents.' },
          ),
        ),
        filters: Type.Optional(
          Type.Array(IntentFilterSchema, {
            minItems: 1,
            maxItems: 1,
            description:
              'Provides the specification of a filter used to limit the intents in the response to only those that match the filter specification. You can only specify one filter and only one string to filter on.',
          }),
        ),
        maxResults: Type.Optional(
          Type.Integer({
            minimum: 1,
            maximum: 1000,
            description:
              'The maximum number of intents to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
          }),
        ),
        nextToken: Type.Optional(
          Type.String({
            description:
              '<p>If the response from the <code>ListIntents</code> operation contains more results than specified in the <code>maxResults</code> parameter, a token is returned in the response.</p> <p>Use the returned token in the <code>nextToken</code> parameter of a <code>ListIntents</code> request to return the next page of results. For a complete set of results, call the <code>ListIntents</code> operation until the <code>nextToken</code> returned in the response is null.</p>',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/bots/:botId/botversions/:botVersion/botlocales/:localeId/intents/:intentId/slots/',
    tbValidator(
      'param',
      Type.Object({
        botId: Type.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
        botVersion: Type.String({ pattern: '^DRAFT$', minLength: 5, maxLength: 5 }),
        localeId: Type.String(),
        intentId: Type.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        slotName: Type.String({
          pattern: '^([0-9a-zA-Z][_-]?)+$',
          minLength: 1,
          maxLength: 100,
          description:
            'The name of the slot. Slot names must be unique within the bot that contains the slot.',
        }),
        description: Type.Optional(
          Type.String({
            minLength: 0,
            maxLength: 200,
            description: 'A description of the slot. Use this to help identify the slot in lists.',
          }),
        ),
        slotTypeId: Type.Optional(
          Type.String({
            pattern: '^((AMAZON\\.)[a-zA-Z_]+?|[0-9a-zA-Z]+)$',
            minLength: 1,
            maxLength: 25,
            description:
              'The unique identifier for the slot type associated with this slot. The slot type determines the values that can be entered into the slot.',
          }),
        ),
        valueElicitationSetting: Type.Object(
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
            slotConstraint: Type.Optional(
              Type.Intersect([
                SlotConstraintSchema,
                Type.Any({ description: 'Specifies whether the slot is required or optional.' }),
              ]),
            ),
            promptSpecification: Type.Optional(
              Type.Intersect([
                PromptSpecificationSchema,
                Type.Any({
                  description:
                    'The prompt that Amazon Lex uses to elicit the slot value from the user.',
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
            description:
              'Specifies the elicitation setting details for constituent sub slots of a composite slot.',
          },
        ),
        obfuscationSetting: Type.Optional(
          Type.Object(
            {
              obfuscationSettingType: Type.Optional(
                Type.Intersect([
                  ObfuscationSettingTypeSchema,
                  Type.Any({
                    description:
                      'Value that determines whether Amazon Lex obscures slot values in conversation logs. The default is to obscure the values.',
                  }),
                ]),
              ),
            },
            {
              description:
                'Determines whether Amazon Lex obscures slot values in conversation logs. ',
            },
          ),
        ),
        multipleValuesSetting: Type.Optional(
          Type.Object(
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
            { description: 'Indicates whether a slot can return multiple values.' },
          ),
        ),
        subSlotSetting: Type.Optional(
          Type.Object(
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
                    description:
                      'Specifications for the constituent sub slots of a composite slot.',
                  }),
                ]),
              ),
            },
            {
              description:
                'Specifications for the constituent sub slots and the expression for the composite slot.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bots/:botId/botversions/:botVersion/botlocales/:localeId/intents/:intentId/slots/',
    tbValidator(
      'param',
      Type.Object({
        botId: Type.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
        botVersion: Type.String({ pattern: '^(DRAFT|[0-9]+)$', minLength: 1, maxLength: 5 }),
        localeId: Type.String(),
        intentId: Type.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        maxResults: Type.Optional(Type.String()),
        nextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        sortBy: Type.Optional(
          Type.Object(
            {
              attribute: Type.Optional(
                Type.Intersect([
                  SlotSortAttributeSchema,
                  Type.Any({ description: 'The attribute to use to sort the list.' }),
                ]),
              ),
              order: Type.Optional(
                Type.Intersect([
                  SortOrderSchema,
                  Type.Any({
                    description:
                      'The order to sort the list. You can choose ascending or descending.',
                  }),
                ]),
              ),
            },
            { description: 'Specifies attributes for sorting a list of bots.' },
          ),
        ),
        filters: Type.Optional(
          Type.Array(SlotFilterSchema, {
            minItems: 1,
            maxItems: 1,
            description:
              'Provides the specification of a filter used to limit the slots in the response to only those that match the filter specification. You can only specify one filter and only one string to filter on.',
          }),
        ),
        maxResults: Type.Optional(
          Type.Integer({
            minimum: 1,
            maximum: 1000,
            description:
              'The maximum number of slots to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
          }),
        ),
        nextToken: Type.Optional(
          Type.String({
            description:
              'If the response from the <code>ListSlots</code> operation contains more results than specified in the <code>maxResults</code> parameter, a token is returned in the response. Use that token in the <code>nextToken</code> parameter to return the next page of results.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/bots/:botId/botversions/:botVersion/botlocales/:localeId/slottypes/',
    tbValidator(
      'param',
      Type.Object({
        botId: Type.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
        botVersion: Type.String({ pattern: '^DRAFT$', minLength: 5, maxLength: 5 }),
        localeId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        slotTypeName: Type.String({
          pattern: '^([0-9a-zA-Z][_-]?)+$',
          minLength: 1,
          maxLength: 100,
          description: 'The name for the slot. A slot type name must be unique within the account.',
        }),
        description: Type.Optional(
          Type.String({
            minLength: 0,
            maxLength: 200,
            description:
              'A description of the slot type. Use the description to help identify the slot type in lists.',
          }),
        ),
        slotTypeValues: Type.Optional(
          Type.Array(SlotTypeValueSchema, {
            minItems: 1,
            maxItems: 10000,
            description:
              'A list of <code>SlotTypeValue</code> objects that defines the values that the slot type can take. Each value can have a list of synonyms, additional values that help train the machine learning model about the values that it resolves for a slot.',
          }),
        ),
        valueSelectionSetting: Type.Optional(
          Type.Object(
            {
              resolutionStrategy: Type.Optional(
                Type.Intersect([
                  SlotValueResolutionStrategySchema,
                  Type.Any({
                    description:
                      "<p>Determines the slot resolution strategy that Amazon Lex uses to return slot type values. The field can be set to one of the following values:</p> <ul> <li> <p>OriginalValue - Returns the value entered by the user, if the user value is similar to the slot value.</p> </li> <li> <p>TopResolution - If there is a resolution list for the slot, return the first value in the resolution list as the slot type value. If there is no resolution list, null is returned.</p> </li> </ul> <p>If you don't specify the valueSelectionStrategy, the default is OriginalValue. </p>",
                  }),
                ]),
              ),
              regexFilter: Type.Optional(
                Type.Intersect([
                  SlotValueRegexFilterSchema,
                  Type.Any({
                    description: 'A regular expression used to validate the value of a slot.',
                  }),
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
            { description: 'Contains settings used by Amazon Lex to select a slot value.' },
          ),
        ),
        parentSlotTypeSignature: Type.Optional(
          Type.String({
            description:
              '<p>The built-in slot type used as a parent of this slot type. When you define a parent slot type, the new slot type has the configuration of the parent slot type.</p> <p>Only <code>AMAZON.AlphaNumeric</code> is supported.</p>',
          }),
        ),
        externalSourceSetting: Type.Optional(
          Type.Object(
            {
              grammarSlotTypeSetting: Type.Optional(
                Type.Intersect([
                  GrammarSlotTypeSettingSchema,
                  Type.Any({
                    description:
                      'Settings required for a slot type based on a grammar that you provide.',
                  }),
                ]),
              ),
            },
            {
              description:
                "Provides information about the external source of the slot type's definition.",
            },
          ),
        ),
        compositeSlotTypeSetting: Type.Optional(
          Type.Object(
            {
              subSlots: Type.Optional(
                Type.Intersect([
                  SubSlotTypeListSchema,
                  Type.Any({ description: 'Subslots in the composite slot.' }),
                ]),
              ),
            },
            {
              description:
                'A composite slot is a combination of two or more slots that capture multiple pieces of information in a single user input.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bots/:botId/botversions/:botVersion/botlocales/:localeId/slottypes/',
    tbValidator(
      'param',
      Type.Object({
        botId: Type.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
        botVersion: Type.String({ pattern: '^(DRAFT|[0-9]+)$', minLength: 1, maxLength: 5 }),
        localeId: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        maxResults: Type.Optional(Type.String()),
        nextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        sortBy: Type.Optional(
          Type.Object(
            {
              attribute: Type.Optional(
                Type.Intersect([
                  SlotTypeSortAttributeSchema,
                  Type.Any({ description: 'The attribute to use to sort the list of slot types.' }),
                ]),
              ),
              order: Type.Optional(
                Type.Intersect([
                  SortOrderSchema,
                  Type.Any({
                    description: 'The order to sort the list. You can say ascending or descending.',
                  }),
                ]),
              ),
            },
            { description: 'Specifies attributes for sorting a list of slot types.' },
          ),
        ),
        filters: Type.Optional(
          Type.Array(SlotTypeFilterSchema, {
            minItems: 1,
            maxItems: 1,
            description:
              'Provides the specification of a filter used to limit the slot types in the response to only those that match the filter specification. You can only specify one filter and only one string to filter on.',
          }),
        ),
        maxResults: Type.Optional(
          Type.Integer({
            minimum: 1,
            maximum: 1000,
            description:
              'The maximum number of slot types to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
          }),
        ),
        nextToken: Type.Optional(
          Type.String({
            description:
              'If the response from the <code>ListSlotTypes</code> operation contains more results than specified in the <code>maxResults</code> parameter, a token is returned in the response. Use that token in the <code>nextToken</code> parameter to return the next page of results.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bots/:botId/',
    tbValidator(
      'param',
      Type.Object({
        botId: Type.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/bots/:botId/',
    tbValidator(
      'param',
      Type.Object({
        botId: Type.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        botName: Type.String({
          pattern: '^([0-9a-zA-Z][_-]?)+$',
          minLength: 1,
          maxLength: 100,
          description:
            'The new name of the bot. The name must be unique in the account that creates the bot.',
        }),
        description: Type.Optional(
          Type.String({ minLength: 0, maxLength: 200, description: 'A description of the bot.' }),
        ),
        roleArn: Type.String({
          pattern: '^arn:aws:iam::[0-9]{12}:role/.*$',
          minLength: 32,
          maxLength: 2048,
          description:
            'The Amazon Resource Name (ARN) of an IAM role that has permissions to access the bot.',
        }),
        dataPrivacy: Type.Object(
          {
            childDirected: Type.Optional(
              Type.Intersect([
                ChildDirectedSchema,
                Type.Any({
                  description:
                    'For each Amazon Lex bot created with the Amazon Lex Model Building Service, you must specify whether your use of Amazon Lex is related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to the Children\'s Online Privacy Protection Act (COPPA) by specifying <code>true</code> or <code>false</code> in the <code>childDirected</code> field. By specifying <code>true</code> in the <code>childDirected</code> field, you confirm that your use of Amazon Lex <b>is</b> related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA. By specifying <code>false</code> in the <code>childDirected</code> field, you confirm that your use of Amazon Lex <b>is not</b> related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA. You may not specify a default value for the <code>childDirected</code> field that does not accurately reflect whether your use of Amazon Lex is related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA. If your use of Amazon Lex relates to a website, program, or other application that is directed in whole or in part, to children under age 13, you must obtain any required verifiable parental consent under COPPA. For information regarding the use of Amazon Lex in connection with websites, programs, or other applications that are directed or targeted, in whole or in part, to children under age 13, see the <a href="https://aws.amazon.com/lex/faqs#data-security">Amazon Lex FAQ</a>.',
                }),
              ]),
            ),
          },
          {
            description:
              'By default, data stored by Amazon Lex is encrypted. The <code>DataPrivacy</code> structure provides settings that determine how Amazon Lex handles special cases of securing the data for your bot. ',
          },
        ),
        idleSessionTTLInSeconds: Type.Integer({
          minimum: 60,
          maximum: 86400,
          description:
            "<p>The time, in seconds, that Amazon Lex should keep information about a user's conversation with the bot.</p> <p>A user interaction remains active for the amount of time specified. If no conversation occurs during this time, the session expires and Amazon Lex deletes any data provided before the timeout.</p> <p>You can specify between 60 (1 minute) and 86,400 (24 hours) seconds.</p>",
        }),
        botType: Type.Optional(
          Type.Union([Type.Literal('Bot'), Type.Literal('BotNetwork')], {
            description: 'The type of the bot to be updated.',
          }),
        ),
        botMembers: Type.Optional(
          Type.Array(BotMemberSchema, {
            minItems: 0,
            maxItems: 10,
            description:
              'The list of bot members in the network associated with the update action.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/bots/:botId/',
    tbValidator(
      'param',
      Type.Object({
        botId: Type.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        skipResourceInUseCheck: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bots/:botId/botaliases/:botAliasId/',
    tbValidator(
      'param',
      Type.Object({
        botAliasId: Type.String({
          pattern: '^(\\bTSTALIASID\\b|[0-9a-zA-Z]+)$',
          minLength: 10,
          maxLength: 10,
        }),
        botId: Type.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/bots/:botId/botaliases/:botAliasId/',
    tbValidator(
      'param',
      Type.Object({
        botAliasId: Type.String({
          pattern: '^(\\bTSTALIASID\\b|[0-9a-zA-Z]+)$',
          minLength: 10,
          maxLength: 10,
        }),
        botId: Type.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        botAliasName: Type.String({
          pattern: '^([0-9a-zA-Z][_-]?)+$',
          minLength: 1,
          maxLength: 100,
          description: 'The new name to assign to the bot alias.',
        }),
        description: Type.Optional(
          Type.String({
            minLength: 0,
            maxLength: 200,
            description: 'The new description to assign to the bot alias.',
          }),
        ),
        botVersion: Type.Optional(
          Type.String({
            pattern: '^(DRAFT|[0-9]+)$',
            minLength: 1,
            maxLength: 5,
            description: 'The new bot version to assign to the bot alias.',
          }),
        ),
        botAliasLocaleSettings: Type.Optional(
          Type.Record(Type.String(), BotAliasLocaleSettingsSchema, {
            minProperties: 1,
            description: 'The new Lambda functions to use in each locale for the bot alias.',
          }),
        ),
        conversationLogSettings: Type.Optional(
          Type.Object(
            {
              textLogSettings: Type.Optional(
                Type.Intersect([
                  TextLogSettingsListSchema,
                  Type.Any({
                    description:
                      'The Amazon CloudWatch Logs settings for logging text and metadata.',
                  }),
                ]),
              ),
              audioLogSettings: Type.Optional(
                Type.Intersect([
                  AudioLogSettingsListSchema,
                  Type.Any({
                    description: 'The Amazon S3 settings for logging audio to an S3 bucket.',
                  }),
                ]),
              ),
            },
            {
              description:
                'Configures conversation logging that saves audio, text, and metadata for the conversations with your users.',
            },
          ),
        ),
        sentimentAnalysisSettings: Type.Optional(
          Type.Object(
            {
              detectSentiment: Type.Optional(
                Type.Intersect([
                  BooleanSchema,
                  Type.Any({
                    description:
                      'Sets whether Amazon Lex uses Amazon Comprehend to detect the sentiment of user utterances.',
                  }),
                ]),
              ),
            },
            {
              description:
                'Determines whether Amazon Lex will use Amazon Comprehend to detect the sentiment of user utterances.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/bots/:botId/botaliases/:botAliasId/',
    tbValidator(
      'param',
      Type.Object({
        botAliasId: Type.String({
          pattern: '^(\\bTSTALIASID\\b|[0-9a-zA-Z]+)$',
          minLength: 10,
          maxLength: 10,
        }),
        botId: Type.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        skipResourceInUseCheck: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bots/:botId/botversions/:botVersion/',
    tbValidator(
      'param',
      Type.Object({
        botId: Type.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
        botVersion: Type.String({ pattern: '^[0-9]+$', minLength: 1, maxLength: 5 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/bots/:botId/botversions/:botVersion/',
    tbValidator(
      'param',
      Type.Object({
        botId: Type.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
        botVersion: Type.String({ pattern: '^[0-9]+$', minLength: 1, maxLength: 5 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        skipResourceInUseCheck: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/bots/:botId/botversions/:botVersion/botlocales/:localeId/customvocabulary',
    tbValidator(
      'param',
      Type.Object({
        botId: Type.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
        botVersion: Type.String({ pattern: '^DRAFT$', minLength: 5, maxLength: 5 }),
        localeId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bots/:botId/botversions/:botVersion/botlocales/:localeId/intents/:intentId/',
    tbValidator(
      'param',
      Type.Object({
        intentId: Type.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
        botId: Type.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
        botVersion: Type.String({ pattern: '^(DRAFT|[0-9]+)$', minLength: 1, maxLength: 5 }),
        localeId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/bots/:botId/botversions/:botVersion/botlocales/:localeId/intents/:intentId/',
    tbValidator(
      'param',
      Type.Object({
        intentId: Type.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
        botId: Type.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
        botVersion: Type.String({ pattern: '^DRAFT$', minLength: 5, maxLength: 5 }),
        localeId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        intentName: Type.String({
          pattern: '^([0-9a-zA-Z][_-]?)+$',
          minLength: 1,
          maxLength: 100,
          description: 'The new name for the intent.',
        }),
        description: Type.Optional(
          Type.String({
            minLength: 0,
            maxLength: 200,
            description: 'The new description of the intent.',
          }),
        ),
        parentIntentSignature: Type.Optional(
          Type.String({
            description:
              'The signature of the new built-in intent to use as the parent of this intent.',
          }),
        ),
        sampleUtterances: Type.Optional(
          Type.Array(SampleUtteranceSchema, {
            description: 'New utterances used to invoke the intent.',
          }),
        ),
        dialogCodeHook: Type.Optional(
          Type.Object(
            {
              enabled: Type.Optional(
                Type.Intersect([
                  BooleanSchema,
                  Type.Any({
                    description: 'Enables the dialog code hook so that it processes user requests.',
                  }),
                ]),
              ),
            },
            {
              description:
                'Settings that determine the Lambda function that Amazon Lex uses for processing user responses.',
            },
          ),
        ),
        fulfillmentCodeHook: Type.Optional(
          Type.Object(
            {
              enabled: Type.Optional(
                Type.Intersect([
                  BooleanSchema,
                  Type.Any({
                    description:
                      'Indicates whether a Lambda function should be invoked to fulfill a specific intent.',
                  }),
                ]),
              ),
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
              description:
                'Determines if a Lambda function should be invoked for a specific intent.',
            },
          ),
        ),
        slotPriorities: Type.Optional(
          Type.Array(SlotPrioritySchema, {
            description:
              'A new list of slots and their priorities that are contained by the intent.',
          }),
        ),
        intentConfirmationSetting: Type.Optional(
          Type.Object(
            {
              promptSpecification: Type.Optional(
                Type.Intersect([
                  PromptSpecificationSchema,
                  Type.Any({
                    description:
                      '<p>Prompts the user to confirm the intent. This question should have a yes or no answer.</p> <p>Amazon Lex uses this prompt to ensure that the user acknowledges that the intent is ready for fulfillment. For example, with the <code>OrderPizza</code> intent, you might want to confirm that the order is correct before placing it. For other intents, such as intents that simply respond to user questions, you might not need to ask the user for confirmation before providing the information. </p>',
                  }),
                ]),
              ),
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
                    description:
                      'A list of conditional branches to evaluate after the intent is closed.',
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
                    description:
                      'A list of conditional branches to evaluate after the intent is declined.',
                  }),
                ]),
              ),
              failureResponse: Type.Optional(ResponseSpecificationSchema),
              failureNextStep: Type.Optional(
                Type.Intersect([
                  DialogStateSchema,
                  Type.Any({
                    description:
                      'The next step to take in the conversation if the confirmation step fails.',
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
              description:
                'Provides a prompt for making sure that the user is ready for the intent to be fulfilled.',
            },
          ),
        ),
        intentClosingSetting: Type.Optional(
          Type.Object(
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
              description:
                'Provides a statement the Amazon Lex conveys to the user when the intent is successfully fulfilled.',
            },
          ),
        ),
        inputContexts: Type.Optional(
          Type.Array(InputContextSchema, {
            minItems: 0,
            maxItems: 5,
            description:
              'A new list of contexts that must be active in order for Amazon Lex to consider the intent.',
          }),
        ),
        outputContexts: Type.Optional(
          Type.Array(OutputContextSchema, {
            minItems: 0,
            maxItems: 10,
            description:
              'A new list of contexts that Amazon Lex activates when the intent is fulfilled.',
          }),
        ),
        kendraConfiguration: Type.Optional(
          Type.Object(
            {
              kendraIndex: Type.Optional(
                Type.Intersect([
                  KendraIndexArnSchema,
                  Type.Any({
                    description:
                      'The Amazon Resource Name (ARN) of the Amazon Kendra index that you want the AMAZON.KendraSearchIntent intent to search. The index must be in the same account and Region as the Amazon Lex bot.',
                  }),
                ]),
              ),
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
              description:
                "Provides configuration information for the AMAZON.KendraSearchIntent intent. When you use this intent, Amazon Lex searches the specified Amazon Kendra index and returns documents from the index that match the user's utterance.",
            },
          ),
        ),
        initialResponseSetting: Type.Optional(
          Type.Object(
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
              description:
                'Configuration setting for a response sent to the user before Amazon Lex starts eliciting slots.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/bots/:botId/botversions/:botVersion/botlocales/:localeId/intents/:intentId/',
    tbValidator(
      'param',
      Type.Object({
        intentId: Type.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
        botId: Type.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
        botVersion: Type.String({ pattern: '^DRAFT$', minLength: 5, maxLength: 5 }),
        localeId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bots/:botId/botversions/:botVersion/botlocales/:localeId/intents/:intentId/slots/:slotId/',
    tbValidator(
      'param',
      Type.Object({
        slotId: Type.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
        botId: Type.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
        botVersion: Type.String({ pattern: '^(DRAFT|[0-9]+)$', minLength: 1, maxLength: 5 }),
        localeId: Type.String(),
        intentId: Type.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/bots/:botId/botversions/:botVersion/botlocales/:localeId/intents/:intentId/slots/:slotId/',
    tbValidator(
      'param',
      Type.Object({
        slotId: Type.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
        botId: Type.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
        botVersion: Type.String({ pattern: '^DRAFT$', minLength: 5, maxLength: 5 }),
        localeId: Type.String(),
        intentId: Type.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        slotName: Type.String({
          pattern: '^([0-9a-zA-Z][_-]?)+$',
          minLength: 1,
          maxLength: 100,
          description: 'The new name for the slot.',
        }),
        description: Type.Optional(
          Type.String({
            minLength: 0,
            maxLength: 200,
            description: 'The new description for the slot.',
          }),
        ),
        slotTypeId: Type.Optional(
          Type.String({
            pattern: '^((AMAZON\\.)[a-zA-Z_]+?|[0-9a-zA-Z]+)$',
            minLength: 1,
            maxLength: 25,
            description: 'The unique identifier of the new slot type to associate with this slot. ',
          }),
        ),
        valueElicitationSetting: Type.Object(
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
            slotConstraint: Type.Optional(
              Type.Intersect([
                SlotConstraintSchema,
                Type.Any({ description: 'Specifies whether the slot is required or optional.' }),
              ]),
            ),
            promptSpecification: Type.Optional(
              Type.Intersect([
                PromptSpecificationSchema,
                Type.Any({
                  description:
                    'The prompt that Amazon Lex uses to elicit the slot value from the user.',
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
            description:
              'Specifies the elicitation setting details for constituent sub slots of a composite slot.',
          },
        ),
        obfuscationSetting: Type.Optional(
          Type.Object(
            {
              obfuscationSettingType: Type.Optional(
                Type.Intersect([
                  ObfuscationSettingTypeSchema,
                  Type.Any({
                    description:
                      'Value that determines whether Amazon Lex obscures slot values in conversation logs. The default is to obscure the values.',
                  }),
                ]),
              ),
            },
            {
              description:
                'Determines whether Amazon Lex obscures slot values in conversation logs. ',
            },
          ),
        ),
        multipleValuesSetting: Type.Optional(
          Type.Object(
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
            { description: 'Indicates whether a slot can return multiple values.' },
          ),
        ),
        subSlotSetting: Type.Optional(
          Type.Object(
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
                    description:
                      'Specifications for the constituent sub slots of a composite slot.',
                  }),
                ]),
              ),
            },
            {
              description:
                'Specifications for the constituent sub slots and the expression for the composite slot.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/bots/:botId/botversions/:botVersion/botlocales/:localeId/intents/:intentId/slots/:slotId/',
    tbValidator(
      'param',
      Type.Object({
        slotId: Type.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
        botId: Type.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
        botVersion: Type.String({ pattern: '^DRAFT$', minLength: 5, maxLength: 5 }),
        localeId: Type.String(),
        intentId: Type.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bots/:botId/botversions/:botVersion/botlocales/:localeId/slottypes/:slotTypeId/',
    tbValidator(
      'param',
      Type.Object({
        slotTypeId: Type.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
        botId: Type.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
        botVersion: Type.String({ pattern: '^(DRAFT|[0-9]+)$', minLength: 1, maxLength: 5 }),
        localeId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/bots/:botId/botversions/:botVersion/botlocales/:localeId/slottypes/:slotTypeId/',
    tbValidator(
      'param',
      Type.Object({
        slotTypeId: Type.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
        botId: Type.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
        botVersion: Type.String({ pattern: '^DRAFT$', minLength: 5, maxLength: 5 }),
        localeId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        slotTypeName: Type.String({
          pattern: '^([0-9a-zA-Z][_-]?)+$',
          minLength: 1,
          maxLength: 100,
          description: 'The new name of the slot type.',
        }),
        description: Type.Optional(
          Type.String({
            minLength: 0,
            maxLength: 200,
            description: 'The new description of the slot type.',
          }),
        ),
        slotTypeValues: Type.Optional(
          Type.Array(SlotTypeValueSchema, {
            minItems: 1,
            maxItems: 10000,
            description:
              'A new list of values and their optional synonyms that define the values that the slot type can take.',
          }),
        ),
        valueSelectionSetting: Type.Optional(
          Type.Object(
            {
              resolutionStrategy: Type.Optional(
                Type.Intersect([
                  SlotValueResolutionStrategySchema,
                  Type.Any({
                    description:
                      "<p>Determines the slot resolution strategy that Amazon Lex uses to return slot type values. The field can be set to one of the following values:</p> <ul> <li> <p>OriginalValue - Returns the value entered by the user, if the user value is similar to the slot value.</p> </li> <li> <p>TopResolution - If there is a resolution list for the slot, return the first value in the resolution list as the slot type value. If there is no resolution list, null is returned.</p> </li> </ul> <p>If you don't specify the valueSelectionStrategy, the default is OriginalValue. </p>",
                  }),
                ]),
              ),
              regexFilter: Type.Optional(
                Type.Intersect([
                  SlotValueRegexFilterSchema,
                  Type.Any({
                    description: 'A regular expression used to validate the value of a slot.',
                  }),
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
            { description: 'Contains settings used by Amazon Lex to select a slot value.' },
          ),
        ),
        parentSlotTypeSignature: Type.Optional(
          Type.String({
            description:
              'The new built-in slot type that should be used as the parent of this slot type.',
          }),
        ),
        externalSourceSetting: Type.Optional(
          Type.Object(
            {
              grammarSlotTypeSetting: Type.Optional(
                Type.Intersect([
                  GrammarSlotTypeSettingSchema,
                  Type.Any({
                    description:
                      'Settings required for a slot type based on a grammar that you provide.',
                  }),
                ]),
              ),
            },
            {
              description:
                "Provides information about the external source of the slot type's definition.",
            },
          ),
        ),
        compositeSlotTypeSetting: Type.Optional(
          Type.Object(
            {
              subSlots: Type.Optional(
                Type.Intersect([
                  SubSlotTypeListSchema,
                  Type.Any({ description: 'Subslots in the composite slot.' }),
                ]),
              ),
            },
            {
              description:
                'A composite slot is a combination of two or more slots that capture multiple pieces of information in a single user input.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/bots/:botId/botversions/:botVersion/botlocales/:localeId/slottypes/:slotTypeId/',
    tbValidator(
      'param',
      Type.Object({
        slotTypeId: Type.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
        botId: Type.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
        botVersion: Type.String({ pattern: '^DRAFT$', minLength: 5, maxLength: 5 }),
        localeId: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        skipResourceInUseCheck: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/bots/:botId/utterances/',
    tbValidator(
      'param',
      Type.Object({
        botId: Type.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        localeId: Type.Optional(Type.String()),
        sessionId: Type.Optional(
          Type.String({ pattern: '[0-9a-zA-Z._:-]+', minLength: 2, maxLength: 100 }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bots/:botId/botversions/:botVersion/botlocales/:localeId/botrecommendations/:botRecommendationId/',
    tbValidator(
      'param',
      Type.Object({
        botId: Type.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
        botVersion: Type.String({ pattern: '^DRAFT$', minLength: 5, maxLength: 5 }),
        localeId: Type.String(),
        botRecommendationId: Type.String({
          pattern: '^[0-9a-zA-Z]+$',
          minLength: 10,
          maxLength: 10,
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/bots/:botId/botversions/:botVersion/botlocales/:localeId/botrecommendations/:botRecommendationId/',
    tbValidator(
      'param',
      Type.Object({
        botId: Type.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
        botVersion: Type.String({ pattern: '^DRAFT$', minLength: 5, maxLength: 5 }),
        localeId: Type.String(),
        botRecommendationId: Type.String({
          pattern: '^[0-9a-zA-Z]+$',
          minLength: 10,
          maxLength: 10,
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        encryptionSetting: Type.Object(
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
                  description:
                    'The password used to encrypt the recommended bot recommendation file.',
                }),
              ]),
            ),
            associatedTranscriptsPassword: Type.Optional(
              Type.Intersect([
                FilePasswordSchema,
                Type.Any({
                  description: 'The password used to encrypt the associated transcript file.',
                }),
              ]),
            ),
          },
          {
            description:
              'The object representing the passwords that were used to encrypt the data related to the bot recommendation, as well as the KMS key ARN used to encrypt the associated metadata.',
          },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bots/:botId/botversions/:botVersion/botlocales/:localeId/customvocabulary/DEFAULT/metadata',
    tbValidator(
      'param',
      Type.Object({
        botId: Type.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
        botVersion: Type.String({ pattern: '^(DRAFT|[0-9]+)$', minLength: 1, maxLength: 5 }),
        localeId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bots/:botId/aggregatedutterances/',
    tbValidator(
      'param',
      Type.Object({
        botId: Type.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        maxResults: Type.Optional(Type.String()),
        nextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        botAliasId: Type.Optional(
          Type.String({
            pattern: '^(\\bTSTALIASID\\b|[0-9a-zA-Z]+)$',
            minLength: 10,
            maxLength: 10,
            description:
              "The identifier of the bot alias associated with this request. If you specify the bot alias, you can't specify the bot version.",
          }),
        ),
        botVersion: Type.Optional(
          Type.String({
            pattern: '^(DRAFT|[0-9]+)$',
            minLength: 1,
            maxLength: 5,
            description:
              "The identifier of the bot version associated with this request. If you specify the bot version, you can't specify the bot alias.",
          }),
        ),
        localeId: Type.String({
          description:
            'The identifier of the language and locale where the utterances were collected. For more information, see <a href="https://docs.aws.amazon.com/lexv2/latest/dg/how-languages.html">Supported languages</a>.',
        }),
        aggregationDuration: Type.Object(
          {
            relativeAggregationDuration: Type.Optional(
              Type.Intersect([
                RelativeAggregationDurationSchema,
                Type.Any({ description: 'The desired time window for aggregating utterances. ' }),
              ]),
            ),
          },
          {
            description:
              'Provides parameters for setting the time window and duration for aggregating utterance data.',
          },
        ),
        sortBy: Type.Optional(
          Type.Object(
            {
              attribute: Type.Optional(
                Type.Intersect([
                  AggregatedUtterancesSortAttributeSchema,
                  Type.Any({ description: 'The utterance attribute to sort by.' }),
                ]),
              ),
              order: Type.Optional(
                Type.Intersect([
                  SortOrderSchema,
                  Type.Any({
                    description:
                      'Specifies whether to sort the aggregated utterances in ascending or descending order.',
                  }),
                ]),
              ),
            },
            { description: 'Specifies attributes for sorting a list of utterances.' },
          ),
        ),
        filters: Type.Optional(
          Type.Array(AggregatedUtterancesFilterSchema, {
            minItems: 1,
            maxItems: 1,
            description:
              'Provides the specification of a filter used to limit the utterances in the response to only those that match the filter specification. You can only specify one filter and one string to filter on.',
          }),
        ),
        maxResults: Type.Optional(
          Type.Integer({
            minimum: 1,
            maximum: 1000,
            description:
              "The maximum number of utterances to return in each page of results. If there are fewer results than the maximum page size, only the actual number of results are returned. If you don't specify the <code>maxResults</code> parameter, 1,000 results are returned.",
          }),
        ),
        nextToken: Type.Optional(
          Type.String({
            description:
              'If the response from the <code>ListAggregatedUtterances</code> operation contains more results that specified in the <code>maxResults</code> parameter, a token is returned in the response. Use that token in the <code>nextToken</code> parameter to return the next page of results.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/bots/:botId/botversions/:botVersion/botlocales/:localeId/botrecommendations/',
    tbValidator(
      'param',
      Type.Object({
        botId: Type.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
        botVersion: Type.String({ pattern: '^DRAFT$', minLength: 5, maxLength: 5 }),
        localeId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        transcriptSourceSetting: Type.Object(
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
          { description: 'Indicates the setting of the location where the transcript is stored.' },
        ),
        encryptionSetting: Type.Optional(
          Type.Object(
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
                    description:
                      'The password used to encrypt the recommended bot recommendation file.',
                  }),
                ]),
              ),
              associatedTranscriptsPassword: Type.Optional(
                Type.Intersect([
                  FilePasswordSchema,
                  Type.Any({
                    description: 'The password used to encrypt the associated transcript file.',
                  }),
                ]),
              ),
            },
            {
              description:
                'The object representing the passwords that were used to encrypt the data related to the bot recommendation, as well as the KMS key ARN used to encrypt the associated metadata.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bots/:botId/botversions/:botVersion/botlocales/:localeId/botrecommendations/',
    tbValidator(
      'param',
      Type.Object({
        botId: Type.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
        botVersion: Type.String({ pattern: '^DRAFT$', minLength: 5, maxLength: 5 }),
        localeId: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        maxResults: Type.Optional(Type.String()),
        nextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        maxResults: Type.Optional(
          Type.Integer({
            minimum: 1,
            maximum: 1000,
            description:
              'The maximum number of bot recommendations to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
          }),
        ),
        nextToken: Type.Optional(
          Type.String({
            description:
              'If the response from the ListBotRecommendation operation contains more results than specified in the maxResults parameter, a token is returned in the response. Use that token in the nextToken parameter to return the next page of results.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bots/:botId/botversions/:botVersion/botlocales/:localeId/customvocabulary/DEFAULT/list',
    tbValidator(
      'param',
      Type.Object({
        botId: Type.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
        botVersion: Type.String({ pattern: '^(DRAFT|[0-9]+)$', minLength: 1, maxLength: 5 }),
        localeId: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        maxResults: Type.Optional(Type.String()),
        nextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        maxResults: Type.Optional(
          Type.Integer({
            minimum: 1,
            maximum: 1000,
            description: 'The maximum number of items returned by the list operation.',
          }),
        ),
        nextToken: Type.Optional(
          Type.String({
            description: 'The nextToken identifier to the list custom vocabulary request.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bots/:botId/botversions/:botVersion/botlocales/:localeId/botrecommendations/:botRecommendationId/intents',
    tbValidator(
      'param',
      Type.Object({
        botId: Type.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
        botVersion: Type.String({ pattern: '^DRAFT$', minLength: 5, maxLength: 5 }),
        localeId: Type.String(),
        botRecommendationId: Type.String({
          pattern: '^[0-9a-zA-Z]+$',
          minLength: 10,
          maxLength: 10,
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        maxResults: Type.Optional(Type.String()),
        nextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        nextToken: Type.Optional(
          Type.String({
            description:
              'If the response from the ListRecommendedIntents operation contains more results than specified in the maxResults parameter, a token is returned in the response. Use that token in the nextToken parameter to return the next page of results.',
          }),
        ),
        maxResults: Type.Optional(
          Type.Integer({
            minimum: 1,
            maximum: 1000,
            description:
              'The maximum number of bot recommendations to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bots/:botId/botversions/:botVersion/botlocales/:localeId/botrecommendations/:botRecommendationId/associatedtranscripts',
    tbValidator(
      'param',
      Type.Object({
        botId: Type.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
        botVersion: Type.String({ pattern: '^(DRAFT|[0-9]+)$', minLength: 1, maxLength: 5 }),
        localeId: Type.String(),
        botRecommendationId: Type.String({
          pattern: '^[0-9a-zA-Z]+$',
          minLength: 10,
          maxLength: 10,
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        searchOrder: Type.Optional(
          Type.Union([Type.Literal('Ascending'), Type.Literal('Descending')], {
            description:
              'How SearchResults are ordered. Valid values are Ascending or Descending. The default is Descending.',
          }),
        ),
        filters: Type.Array(AssociatedTranscriptFilterSchema, {
          minItems: 1,
          maxItems: 1,
          description: 'A list of filter objects.',
        }),
        maxResults: Type.Optional(
          Type.Integer({
            minimum: 1,
            maximum: 1000,
            description:
              'The maximum number of bot recommendations to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
          }),
        ),
        nextIndex: Type.Optional(
          Type.Integer({
            minimum: 0,
            maximum: 10000000,
            description:
              'If the response from the SearchAssociatedTranscriptsRequest operation contains more results than specified in the maxResults parameter, an index is returned in the response. Use that index in the nextIndex parameter to return the next page of results.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/bots/:botId/botversions/:botVersion/botlocales/:localeId/botrecommendations/:botRecommendationId/stopbotrecommendation',
    tbValidator(
      'param',
      Type.Object({
        botId: Type.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
        botVersion: Type.String({ pattern: '^DRAFT$', minLength: 5, maxLength: 5 }),
        localeId: Type.String(),
        botRecommendationId: Type.String({
          pattern: '^[0-9a-zA-Z]+$',
          minLength: 10,
          maxLength: 10,
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
