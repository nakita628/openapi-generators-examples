import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    sValidator(
      'param',
      z.object({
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
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        customVocabularyItemList: z
          .array(NewCustomVocabularyItemSchema)
          .min(1)
          .max(10)
          .meta({
            description:
              'A list of new custom vocabulary items. Each entry must contain a phrase and can optionally contain a displayAs and/or a weight.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bots/:botId/botversions/:botVersion/botlocales/:localeId/customvocabulary/DEFAULT/batchdelete',
    sValidator(
      'param',
      z.object({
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
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        customVocabularyItemList: z
          .array(CustomVocabularyEntryIdSchema)
          .min(1)
          .max(10)
          .meta({
            description:
              'A list of custom vocabulary items requested to be deleted. Each entry must contain the unique custom vocabulary entry identifier.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/bots/:botId/botversions/:botVersion/botlocales/:localeId/customvocabulary/DEFAULT/batchupdate',
    sValidator(
      'param',
      z.object({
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
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        customVocabularyItemList: z
          .array(CustomVocabularyItemSchema)
          .min(1)
          .max(10)
          .meta({
            description:
              'A list of custom vocabulary items with updated fields. Each entry must contain a phrase and can optionally contain a displayAs and/or a weight.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bots/:botId/botversions/:botVersion/botlocales/:localeId/',
    sValidator(
      'param',
      z.object({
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
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/bots/:botId/botversions/:botVersion/botlocales/:localeId/',
    sValidator(
      'param',
      z.object({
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
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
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
            description:
              'Defines settings for using an Amazon Polly voice to communicate with a user.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bots/:botId/botversions/:botVersion/botlocales/:localeId/',
    sValidator(
      'param',
      z.object({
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
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/bots/:botId/botversions/:botVersion/botlocales/:localeId/',
    sValidator(
      'param',
      z.object({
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
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/bots/',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bots/',
    sValidator(
      'query',
      z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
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
                    description:
                      'The order to sort the list. You can choose ascending or descending.',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/bots/:botId/botaliases/',
    sValidator(
      'param',
      z.object({
        botId: z
          .string()
          .regex(/^[0-9a-zA-Z]+$/)
          .length(10),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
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
            description:
              'A description of the alias. Use this description to help identify the alias.',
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
                    description:
                      'The Amazon CloudWatch Logs settings for logging text and metadata.',
                  }),
              )
              .exactOptional(),
            audioLogSettings: z
              .intersection(
                AudioLogSettingsListSchema,
                z
                  .any()
                  .meta({
                    description: 'The Amazon S3 settings for logging audio to an S3 bucket.',
                  }),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bots/:botId/botaliases/',
    sValidator(
      'param',
      z.object({
        botId: z
          .string()
          .regex(/^[0-9a-zA-Z]+$/)
          .length(10),
      }),
    ),
    sValidator(
      'query',
      z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/bots/:botId/botversions/:botVersion/botlocales/',
    sValidator(
      'param',
      z.object({
        botId: z
          .string()
          .regex(/^[0-9a-zA-Z]+$/)
          .length(10),
        botVersion: z
          .string()
          .regex(/^DRAFT$/)
          .length(5),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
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
            description:
              'Defines settings for using an Amazon Polly voice to communicate with a user.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bots/:botId/botversions/:botVersion/botlocales/',
    sValidator(
      'param',
      z.object({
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
    ),
    sValidator(
      'query',
      z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/bots/:botId/botversions/',
    sValidator(
      'param',
      z.object({
        botId: z
          .string()
          .regex(/^[0-9a-zA-Z]+$/)
          .length(10),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bots/:botId/botversions/',
    sValidator(
      'param',
      z.object({
        botId: z
          .string()
          .regex(/^[0-9a-zA-Z]+$/)
          .length(10),
      }),
    ),
    sValidator(
      'query',
      z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/bots/:botId/botversions/:botVersion/botlocales/:localeId/intents/',
    sValidator(
      'param',
      z.object({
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
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bots/:botId/botversions/:botVersion/botlocales/:localeId/intents/',
    sValidator(
      'param',
      z.object({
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
    ),
    sValidator(
      'query',
      z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/bots/:botId/botversions/:botVersion/botlocales/:localeId/intents/:intentId/slots/',
    sValidator(
      'param',
      z.object({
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
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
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
                z
                  .any()
                  .meta({ description: 'Specifies whether the slot is required or optional.' }),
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
            description:
              'Determines whether Amazon Lex obscures slot values in conversation logs. ',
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
                    description:
                      'Specifications for the constituent sub slots of a composite slot.',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bots/:botId/botversions/:botVersion/botlocales/:localeId/intents/:intentId/slots/',
    sValidator(
      'param',
      z.object({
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
    ),
    sValidator(
      'query',
      z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/bots/:botId/botversions/:botVersion/botlocales/:localeId/slottypes/',
    sValidator(
      'param',
      z.object({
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
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        slotTypeName: z
          .string()
          .regex(/^([0-9a-zA-Z][_-]?)+$/)
          .min(1)
          .max(100)
          .meta({
            description:
              'The name for the slot. A slot type name must be unique within the account.',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bots/:botId/botversions/:botVersion/botlocales/:localeId/slottypes/',
    sValidator(
      'param',
      z.object({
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
    ),
    sValidator(
      'query',
      z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        sortBy: z
          .object({
            attribute: z
              .intersection(
                SlotTypeSortAttributeSchema,
                z
                  .any()
                  .meta({ description: 'The attribute to use to sort the list of slot types.' }),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bots/:botId/',
    sValidator(
      'param',
      z.object({
        botId: z
          .string()
          .regex(/^[0-9a-zA-Z]+$/)
          .length(10),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/bots/:botId/',
    sValidator(
      'param',
      z.object({
        botId: z
          .string()
          .regex(/^[0-9a-zA-Z]+$/)
          .length(10),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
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
            description:
              'The list of bot members in the network associated with the update action.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/bots/:botId/',
    sValidator(
      'param',
      z.object({
        botId: z
          .string()
          .regex(/^[0-9a-zA-Z]+$/)
          .length(10),
      }),
    ),
    sValidator('query', z.object({ skipResourceInUseCheck: z.stringbool().exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bots/:botId/botaliases/:botAliasId/',
    sValidator(
      'param',
      z.object({
        botAliasId: z
          .string()
          .regex(/^(\bTSTALIASID\b|[0-9a-zA-Z]+)$/)
          .length(10),
        botId: z
          .string()
          .regex(/^[0-9a-zA-Z]+$/)
          .length(10),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/bots/:botId/botaliases/:botAliasId/',
    sValidator(
      'param',
      z.object({
        botAliasId: z
          .string()
          .regex(/^(\bTSTALIASID\b|[0-9a-zA-Z]+)$/)
          .length(10),
        botId: z
          .string()
          .regex(/^[0-9a-zA-Z]+$/)
          .length(10),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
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
          .meta({
            description: 'The new Lambda functions to use in each locale for the bot alias.',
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
                    description:
                      'The Amazon CloudWatch Logs settings for logging text and metadata.',
                  }),
              )
              .exactOptional(),
            audioLogSettings: z
              .intersection(
                AudioLogSettingsListSchema,
                z
                  .any()
                  .meta({
                    description: 'The Amazon S3 settings for logging audio to an S3 bucket.',
                  }),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/bots/:botId/botaliases/:botAliasId/',
    sValidator(
      'param',
      z.object({
        botAliasId: z
          .string()
          .regex(/^(\bTSTALIASID\b|[0-9a-zA-Z]+)$/)
          .length(10),
        botId: z
          .string()
          .regex(/^[0-9a-zA-Z]+$/)
          .length(10),
      }),
    ),
    sValidator('query', z.object({ skipResourceInUseCheck: z.stringbool().exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bots/:botId/botversions/:botVersion/',
    sValidator(
      'param',
      z.object({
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
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/bots/:botId/botversions/:botVersion/',
    sValidator(
      'param',
      z.object({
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
    ),
    sValidator('query', z.object({ skipResourceInUseCheck: z.stringbool().exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/bots/:botId/botversions/:botVersion/botlocales/:localeId/customvocabulary',
    sValidator(
      'param',
      z.object({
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
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bots/:botId/botversions/:botVersion/botlocales/:localeId/intents/:intentId/',
    sValidator(
      'param',
      z.object({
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
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/bots/:botId/botversions/:botVersion/botlocales/:localeId/intents/:intentId/',
    sValidator(
      'param',
      z.object({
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
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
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
            description:
              'A new list of slots and their priorities that are contained by the intent.',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/bots/:botId/botversions/:botVersion/botlocales/:localeId/intents/:intentId/',
    sValidator(
      'param',
      z.object({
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
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bots/:botId/botversions/:botVersion/botlocales/:localeId/intents/:intentId/slots/:slotId/',
    sValidator(
      'param',
      z.object({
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
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/bots/:botId/botversions/:botVersion/botlocales/:localeId/intents/:intentId/slots/:slotId/',
    sValidator(
      'param',
      z.object({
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
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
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
                z
                  .any()
                  .meta({ description: 'Specifies whether the slot is required or optional.' }),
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
            description:
              'Determines whether Amazon Lex obscures slot values in conversation logs. ',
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
                    description:
                      'Specifications for the constituent sub slots of a composite slot.',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/bots/:botId/botversions/:botVersion/botlocales/:localeId/intents/:intentId/slots/:slotId/',
    sValidator(
      'param',
      z.object({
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
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bots/:botId/botversions/:botVersion/botlocales/:localeId/slottypes/:slotTypeId/',
    sValidator(
      'param',
      z.object({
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
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/bots/:botId/botversions/:botVersion/botlocales/:localeId/slottypes/:slotTypeId/',
    sValidator(
      'param',
      z.object({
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
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/bots/:botId/botversions/:botVersion/botlocales/:localeId/slottypes/:slotTypeId/',
    sValidator(
      'param',
      z.object({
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
    ),
    sValidator('query', z.object({ skipResourceInUseCheck: z.stringbool().exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/bots/:botId/utterances/',
    sValidator(
      'param',
      z.object({
        botId: z
          .string()
          .regex(/^[0-9a-zA-Z]+$/)
          .length(10),
      }),
    ),
    sValidator(
      'query',
      z.object({
        localeId: z.string().exactOptional(),
        sessionId: z
          .string()
          .regex(/[0-9a-zA-Z._:-]+/)
          .min(2)
          .max(100)
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bots/:botId/botversions/:botVersion/botlocales/:localeId/botrecommendations/:botRecommendationId/',
    sValidator(
      'param',
      z.object({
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
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/bots/:botId/botversions/:botVersion/botlocales/:localeId/botrecommendations/:botRecommendationId/',
    sValidator(
      'param',
      z.object({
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
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bots/:botId/botversions/:botVersion/botlocales/:localeId/customvocabulary/DEFAULT/metadata',
    sValidator(
      'param',
      z.object({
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
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bots/:botId/aggregatedutterances/',
    sValidator(
      'param',
      z.object({
        botId: z
          .string()
          .regex(/^[0-9a-zA-Z]+$/)
          .length(10),
      }),
    ),
    sValidator(
      'query',
      z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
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
                z
                  .any()
                  .meta({ description: 'The desired time window for aggregating utterances. ' }),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/bots/:botId/botversions/:botVersion/botlocales/:localeId/botrecommendations/',
    sValidator(
      'param',
      z.object({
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
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bots/:botId/botversions/:botVersion/botlocales/:localeId/botrecommendations/',
    sValidator(
      'param',
      z.object({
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
    ),
    sValidator(
      'query',
      z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bots/:botId/botversions/:botVersion/botlocales/:localeId/customvocabulary/DEFAULT/list',
    sValidator(
      'param',
      z.object({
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
    ),
    sValidator(
      'query',
      z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bots/:botId/botversions/:botVersion/botlocales/:localeId/botrecommendations/:botRecommendationId/intents',
    sValidator(
      'param',
      z.object({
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
    ),
    sValidator(
      'query',
      z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bots/:botId/botversions/:botVersion/botlocales/:localeId/botrecommendations/:botRecommendationId/associatedtranscripts',
    sValidator(
      'param',
      z.object({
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
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/bots/:botId/botversions/:botVersion/botlocales/:localeId/botrecommendations/:botRecommendationId/stopbotrecommendation',
    sValidator(
      'param',
      z.object({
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
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
