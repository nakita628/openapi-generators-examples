import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ActionSchema = z.enum([
  '*',
  'search',
  'documents.*',
  'documents.add',
  'documents.get',
  'documents.delete',
  'indexes.*',
  'indexes.create',
  'indexes.get',
  'indexes.update',
  'indexes.delete',
  'indexes.swap',
  'tasks.*',
  'tasks.cancel',
  'tasks.delete',
  'tasks.get',
  'settings.*',
  'settings.get',
  'settings.update',
  'stats.*',
  'stats.get',
  'metrics.*',
  'metrics.get',
  'dumps.*',
  'dumps.create',
  'snapshots.*',
  'snapshots.create',
  'version',
  'keys.create',
  'keys.get',
  'keys.update',
  'keys.delete',
  'experimental.get',
  'experimental.update',
  'network.get',
  'network.update',
  'chatCompletions',
  'chats.*',
  'chats.get',
  'chats.delete',
  'chatsSettings.*',
  'chatsSettings.get',
  'chatsSettings.update',
])

export type Action = z.infer<typeof ActionSchema>

export const U32Schema = z.int().min(0)

export type U32 = z.infer<typeof U32Schema>

export const ProgressStepViewSchema = z.object({
  currentStep: z.string(),
  finished: z.int().min(0),
  total: z.int().min(0),
})

export type ProgressStepView = z.infer<typeof ProgressStepViewSchema>

export const ProgressViewSchema = z.object({
  steps: z.array(ProgressStepViewSchema),
  percentage: z.float32(),
})

export type ProgressView = z.infer<typeof ProgressViewSchema>

export const AttributePatternsSchema = z.object({
  patterns: z.array(z.string()).meta({ examples: [['title', 'overview_*', 'release_date']] }),
})

export type AttributePatterns = z.infer<typeof AttributePatternsSchema>

export const FilterFeaturesSchema = z.strictObject({
  equality: z.boolean().exactOptional(),
  comparison: z.boolean().exactOptional(),
})

export type FilterFeatures = z.infer<typeof FilterFeaturesSchema>

export const FilterableAttributesFeaturesSchema = z.strictObject({
  facetSearch: z.boolean().exactOptional(),
  filter: FilterFeaturesSchema.exactOptional(),
})

export type FilterableAttributesFeatures = z.infer<typeof FilterableAttributesFeaturesSchema>

export const FilterableAttributesPatternsSchema = z.strictObject({
  attributePatterns: AttributePatternsSchema,
  features: FilterableAttributesFeaturesSchema.exactOptional(),
})

export type FilterableAttributesPatterns = z.infer<typeof FilterableAttributesPatternsSchema>

export const FilterableAttributesRuleSchema = z.xor([
  z.string(),
  FilterableAttributesPatternsSchema,
])

export type FilterableAttributesRule = z.infer<typeof FilterableAttributesRuleSchema>

export const MinWordSizeTyposSettingSchema = z.strictObject({
  oneTypo: z
    .int()
    .min(0)
    .nullable()
    .meta({ examples: [5] })
    .exactOptional(),
  twoTypos: z
    .int()
    .min(0)
    .nullable()
    .meta({ examples: [9] })
    .exactOptional(),
})

export type MinWordSizeTyposSetting = z.infer<typeof MinWordSizeTyposSettingSchema>

export const TypoSettingsSchema = z.strictObject({
  enabled: z
    .boolean()
    .nullable()
    .meta({ examples: [true] })
    .exactOptional(),
  minWordSizeForTypos: z.xor([z.null(), MinWordSizeTyposSettingSchema]).exactOptional(),
  disableOnWords: z
    .array(z.string())
    .refine((val) => new Set(val).size === val.length)
    .nullable()
    .meta({ examples: [['iPhone', 'phone']] })
    .exactOptional(),
  disableOnAttributes: z
    .array(z.string())
    .refine((val) => new Set(val).size === val.length)
    .nullable()
    .meta({ examples: [['uuid', 'url']] })
    .exactOptional(),
  disableOnNumbers: z
    .boolean()
    .nullable()
    .meta({ examples: [true] })
    .exactOptional(),
})

export type TypoSettings = z.infer<typeof TypoSettingsSchema>

export const FacetValuesSortSchema = z.enum(['alpha', 'count'])

export type FacetValuesSort = z.infer<typeof FacetValuesSortSchema>

export const FacetingSettingsSchema = z.strictObject({
  maxValuesPerFacet: z
    .int()
    .min(0)
    .nullable()
    .meta({ examples: [10] })
    .exactOptional(),
  sortFacetValuesBy: z
    .record(z.string(), FacetValuesSortSchema)
    .nullable()
    .meta({ examples: [{ genre: 'count' }] })
    .exactOptional(),
})

export type FacetingSettings = z.infer<typeof FacetingSettingsSchema>

export const PaginationSettingsSchema = z.strictObject({
  maxTotalHits: z
    .int()
    .min(0)
    .nullable()
    .meta({ examples: [250] })
    .exactOptional(),
})

export type PaginationSettings = z.infer<typeof PaginationSettingsSchema>

export const EmbedderSourceSchema = z.enum([
  'openAi',
  'huggingFace',
  'ollama',
  'userProvided',
  'rest',
  'composite',
])

export type EmbedderSource = z.infer<typeof EmbedderSourceSchema>

export const OverridePoolingSchema = z.enum(['useModel', 'forceCls', 'forceMean'])

export type OverridePooling = z.infer<typeof OverridePoolingSchema>

export const SubEmbeddingSettingsSchema = z.strictObject({
  source: z
    .xor([
      z.null(),
      EmbedderSourceSchema.meta({
        description:
          'The source used to provide the embeddings.\n\nWhich embedder parameters are available and mandatory is determined by the value of this setting.\n\n# 🔄 Reindexing\n\n- 🏗️ Changing the value of this parameter always regenerates embeddings.\n\n# Defaults\n\n- Defaults to `openAi`',
      }),
    ])
    .exactOptional(),
  model: z
    .string()
    .nullable()
    .meta({
      description:
        'The name of the model to use.\n\n# Mandatory\n\n- This parameter is mandatory for source `ollama`\n\n# Availability\n\n- This parameter is available for sources `openAi`, `huggingFace`, `ollama`\n\n# 🔄 Reindexing\n\n- 🏗️ Changing the value of this parameter always regenerates embeddings.\n\n# Defaults\n\n- For source `openAi`, defaults to `text-embedding-3-small`\n- For source `huggingFace`, defaults to `BAAI/bge-base-en-v1.5`',
    })
    .exactOptional(),
  revision: z
    .string()
    .nullable()
    .meta({
      description:
        'The revision (commit SHA1) of the model to use.\n\nIf unspecified, Meilisearch picks the latest revision of the model.\n\n# Availability\n\n- This parameter is available for source `huggingFace`\n\n# 🔄 Reindexing\n\n- 🏗️ Changing the value of this parameter always regenerates embeddings\n\n# Defaults\n\n- When `model` is set to default, defaults to `617ca489d9e86b49b8167676d8220688b99db36e`\n- Otherwise, defaults to `null`',
    })
    .exactOptional(),
  pooling: z
    .xor([
      z.null(),
      OverridePoolingSchema.meta({
        description:
          'The pooling method to use.\n\n# Availability\n\n- This parameter is available for source `huggingFace`\n\n# 🔄 Reindexing\n\n- 🏗️ Changing the value of this parameter always regenerates embeddings\n\n# Defaults\n\n- Defaults to `useModel`\n\n# Compatibility Note\n\n- Embedders created before this parameter was available default to `forceMean` to preserve the existing behavior.',
      }),
    ])
    .exactOptional(),
  apiKey: z
    .string()
    .nullable()
    .meta({
      description:
        'The API key to pass to the remote embedder while making requests.\n\n# Availability\n\n- This parameter is available for source `openAi`, `ollama`, `rest`\n\n# 🔄 Reindexing\n\n- 🌱 Changing the value of this parameter never regenerates embeddings\n\n# Defaults\n\n- For source `openAi`, the key is read from `OPENAI_API_KEY`, then `MEILI_OPENAI_API_KEY`.\n- For other sources, no bearer token is sent if this parameter is not set.\n\n# Note\n\n- This setting is partially hidden when returned by the settings',
    })
    .exactOptional(),
  dimensions: z
    .string()
    .nullable()
    .meta({
      description:
        'The expected dimensions of the embeddings produced by this embedder.\n\n# Mandatory\n\n- This parameter is mandatory for source `userProvided`\n\n# Availability\n\n- This parameter is available for source `openAi`, `ollama`, `rest`, `userProvided`\n\n# 🔄 Reindexing\n\n- 🏗️ When the source is `openAi`, changing the value of this parameter always regenerates embeddings\n- 🌱 For other sources, changing the value of this parameter never regenerates embeddings\n\n# Defaults\n\n- For source `openAi`, the dimensions is the maximum allowed by the model.\n- For sources `ollama` and `rest`, the dimensions are inferred by embedding a sample text.',
    })
    .exactOptional(),
  documentTemplate: z
    .boolean()
    .nullable()
    .meta({
      description:
        'A liquid template used to render documents to a text that can be embedded.\n\nMeillisearch interpolates the template for each document and sends the resulting text to the embedder.\nThe embedder then generates document vectors based on this text.\n\n# Availability\n\n- This parameter is available for source `openAi`, `huggingFace`, `ollama` and `rest\n\n# 🔄 Reindexing\n\n- 🏗️ When modified, embeddings are regenerated for documents whose rendering through the template produces a different text.',
    })
    .exactOptional(),
  documentTemplateMaxBytes: z
    .int()
    .min(0)
    .nullable()
    .meta({
      description:
        'Rendered texts are truncated to this size.\n\n# Availability\n\n- This parameter is available for source `openAi`, `huggingFace`, `ollama` and `rest`\n\n# 🔄 Reindexing\n\n- 🏗️ When increased, embeddings are regenerated for documents whose rendering through the template produces a different text.\n- 🌱 When decreased, embeddings are never regenerated\n\n# Default\n\n- Defaults to 400',
    })
    .exactOptional(),
  url: z
    .string()
    .nullable()
    .meta({
      description:
        'URL to reach the remote embedder.\n\n# Mandatory\n\n- This parameter is mandatory for source `rest`\n\n# Availability\n\n- This parameter is available for source `openAi`, `ollama` and `rest`\n\n# 🔄 Reindexing\n\n- 🌱 When modified for source `openAi`, embeddings are never regenerated\n- 🏗️ When modified for sources `ollama` and `rest`, embeddings are always regenerated',
    })
    .exactOptional(),
  request: z
    .any()
    .meta({
      description:
        'Template request to send to the remote embedder.\n\n# Mandatory\n\n- This parameter is mandatory for source `rest`\n\n# Availability\n\n- This parameter is available for source `rest`\n\n# 🔄 Reindexing\n\n- 🏗️ Changing the value of this parameter always regenerates embeddings',
    })
    .exactOptional(),
  response: z
    .any()
    .meta({
      description:
        'Template response indicating how to find the embeddings in the response from the remote embedder.\n\n# Mandatory\n\n- This parameter is mandatory for source `rest`\n\n# Availability\n\n- This parameter is available for source `rest`\n\n# 🔄 Reindexing\n\n- 🏗️ Changing the value of this parameter always regenerates embeddings',
    })
    .exactOptional(),
  headers: z
    .record(z.string(), z.string())
    .nullable()
    .meta({
      description:
        'Additional headers to send to the remote embedder.\n\n# Availability\n\n- This parameter is available for source `rest`\n\n# 🔄 Reindexing\n\n- 🌱 Changing the value of this parameter never regenerates embeddings',
    })
    .exactOptional(),
})

export type SubEmbeddingSettings = z.infer<typeof SubEmbeddingSettingsSchema>

export const DistributionShiftSchema = z
  .object({
    current_mean: z
      .float32()
      .meta({
        description:
          'Value where the results are "packed".\n\nSimilarity scores are translated so that they are packed around 0.5 instead',
      }),
    current_sigma: z
      .float32()
      .meta({
        description:
          'standard deviation of a similarity score.\n\nSet below 0.4 to make the results less packed around the mean, and above 0.4 to make them more packed.',
      }),
  })
  .meta({
    description:
      'Describes the mean and sigma of distribution of embedding similarity in the embedding space.\n\nThe intended use is to make the similarity score more comparable to the regular ranking score.\nThis allows to correct effects where results are too "packed" around a certain value.',
  })

export type DistributionShift = z.infer<typeof DistributionShiftSchema>

export const SettingEmbeddingSettingsSchema = z
  .object({
    inner: z
      .xor([
        z.null(),
        z.strictObject({
          source: z
            .xor([
              z.null(),
              EmbedderSourceSchema.meta({
                description:
                  'The source used to provide the embeddings.\n\nWhich embedder parameters are available and mandatory is determined by the value of this setting.\n\n# 🔄 Reindexing\n\n- 🏗️ Changing the value of this parameter always regenerates embeddings.\n\n# Defaults\n\n- Defaults to `openAi`',
              }),
            ])
            .exactOptional(),
          model: z
            .string()
            .nullable()
            .meta({
              description:
                'The name of the model to use.\n\n# Mandatory\n\n- This parameter is mandatory for source `ollama`\n\n# Availability\n\n- This parameter is available for sources `openAi`, `huggingFace`, `ollama`\n\n# 🔄 Reindexing\n\n- 🏗️ Changing the value of this parameter always regenerates embeddings.\n\n# Defaults\n\n- For source `openAi`, defaults to `text-embedding-3-small`\n- For source `huggingFace`, defaults to `BAAI/bge-base-en-v1.5`',
            })
            .exactOptional(),
          revision: z
            .string()
            .nullable()
            .meta({
              description:
                'The revision (commit SHA1) of the model to use.\n\nIf unspecified, Meilisearch picks the latest revision of the model.\n\n# Availability\n\n- This parameter is available for source `huggingFace`\n\n# 🔄 Reindexing\n\n- 🏗️ Changing the value of this parameter always regenerates embeddings\n\n# Defaults\n\n- When `model` is set to default, defaults to `617ca489d9e86b49b8167676d8220688b99db36e`\n- Otherwise, defaults to `null`',
            })
            .exactOptional(),
          pooling: z
            .xor([
              z.null(),
              OverridePoolingSchema.meta({
                description:
                  'The pooling method to use.\n\n# Availability\n\n- This parameter is available for source `huggingFace`\n\n# 🔄 Reindexing\n\n- 🏗️ Changing the value of this parameter always regenerates embeddings\n\n# Defaults\n\n- Defaults to `useModel`\n\n# Compatibility Note\n\n- Embedders created before this parameter was available default to `forceMean` to preserve the existing behavior.',
              }),
            ])
            .exactOptional(),
          apiKey: z
            .string()
            .nullable()
            .meta({
              description:
                'The API key to pass to the remote embedder while making requests.\n\n# Availability\n\n- This parameter is available for source `openAi`, `ollama`, `rest`\n\n# 🔄 Reindexing\n\n- 🌱 Changing the value of this parameter never regenerates embeddings\n\n# Defaults\n\n- For source `openAi`, the key is read from `OPENAI_API_KEY`, then `MEILI_OPENAI_API_KEY`.\n- For other sources, no bearer token is sent if this parameter is not set.\n\n# Note\n\n- This setting is partially hidden when returned by the settings',
            })
            .exactOptional(),
          dimensions: z
            .string()
            .nullable()
            .meta({
              description:
                'The expected dimensions of the embeddings produced by this embedder.\n\n# Mandatory\n\n- This parameter is mandatory for source `userProvided`\n\n# Availability\n\n- This parameter is available for source `openAi`, `ollama`, `rest`, `userProvided`\n\n# 🔄 Reindexing\n\n- 🏗️ When the source is `openAi`, changing the value of this parameter always regenerates embeddings\n- 🌱 For other sources, changing the value of this parameter never regenerates embeddings\n\n# Defaults\n\n- For source `openAi`, the dimensions is the maximum allowed by the model.\n- For sources `ollama` and `rest`, the dimensions are inferred by embedding a sample text.',
            })
            .exactOptional(),
          binaryQuantized: z
            .boolean()
            .nullable()
            .meta({
              description:
                'Whether to binary quantize the embeddings of this embedder.\n\nBinary quantized embeddings are smaller than regular embeddings, which improves\ndisk usage and retrieval speed, at the cost of relevancy.\n\n# Availability\n\n- This parameter is available for all embedders\n\n# 🔄 Reindexing\n\n- 🏗️ When set to `true`, embeddings are not regenerated, but they are binary quantized, which takes time.\n\n# Defaults\n\n- Defaults to `false`\n\n# Note\n\nAs binary quantization is a destructive operation, it is not possible to disable again this setting after\nfirst enabling it. If you are unsure of whether the performance-relevancy tradeoff is right for you,\nwe recommend to use this parameter on a test index first.',
            })
            .exactOptional(),
          documentTemplate: z
            .boolean()
            .nullable()
            .meta({
              description:
                'A liquid template used to render documents to a text that can be embedded.\n\nMeillisearch interpolates the template for each document and sends the resulting text to the embedder.\nThe embedder then generates document vectors based on this text.\n\n# Availability\n\n- This parameter is available for source `openAi`, `huggingFace`, `ollama` and `rest\n\n# 🔄 Reindexing\n\n- 🏗️ When modified, embeddings are regenerated for documents whose rendering through the template produces a different text.',
            })
            .exactOptional(),
          documentTemplateMaxBytes: z
            .int()
            .min(0)
            .nullable()
            .meta({
              description:
                'Rendered texts are truncated to this size.\n\n# Availability\n\n- This parameter is available for source `openAi`, `huggingFace`, `ollama` and `rest`\n\n# 🔄 Reindexing\n\n- 🏗️ When increased, embeddings are regenerated for documents whose rendering through the template produces a different text.\n- 🌱 When decreased, embeddings are never regenerated\n\n# Default\n\n- Defaults to 400',
            })
            .exactOptional(),
          url: z
            .string()
            .nullable()
            .meta({
              description:
                'URL to reach the remote embedder.\n\n# Mandatory\n\n- This parameter is mandatory for source `rest`\n\n# Availability\n\n- This parameter is available for source `openAi`, `ollama` and `rest`\n\n# 🔄 Reindexing\n\n- 🌱 When modified for source `openAi`, embeddings are never regenerated\n- 🏗️ When modified for sources `ollama` and `rest`, embeddings are always regenerated',
            })
            .exactOptional(),
          request: z
            .any()
            .meta({
              description:
                'Template request to send to the remote embedder.\n\n# Mandatory\n\n- This parameter is mandatory for source `rest`\n\n# Availability\n\n- This parameter is available for source `rest`\n\n# 🔄 Reindexing\n\n- 🏗️ Changing the value of this parameter always regenerates embeddings',
            })
            .exactOptional(),
          response: z
            .any()
            .meta({
              description:
                'Template response indicating how to find the embeddings in the response from the remote embedder.\n\n# Mandatory\n\n- This parameter is mandatory for source `rest`\n\n# Availability\n\n- This parameter is available for source `rest`\n\n# 🔄 Reindexing\n\n- 🏗️ Changing the value of this parameter always regenerates embeddings',
            })
            .exactOptional(),
          headers: z
            .record(z.string(), z.string())
            .nullable()
            .meta({
              description:
                'Additional headers to send to the remote embedder.\n\n# Availability\n\n- This parameter is available for source `rest`\n\n# 🔄 Reindexing\n\n- 🌱 Changing the value of this parameter never regenerates embeddings',
            })
            .exactOptional(),
          searchEmbedder: z.xor([z.null(), SubEmbeddingSettingsSchema]).exactOptional(),
          indexingEmbedder: z.xor([z.null(), SubEmbeddingSettingsSchema]).exactOptional(),
          distribution: z
            .xor([
              z.null(),
              DistributionShiftSchema.meta({
                description:
                  'Affine transformation applied to the semantic score to make it more comparable to the ranking score.\n\n# Availability\n\n- This parameter is available for all embedders\n\n# 🔄 Reindexing\n\n- 🌱 Changing the value of this parameter never regenerates embeddings',
              }),
            ])
            .exactOptional(),
        }),
      ])
      .exactOptional(),
  })
  .meta({
    description:
      '"Technical" type that is required due to utoipa.\n\nWe did not find a way to implement [`utoipa::ToSchema`] for the [`Setting`] enum,\nbut most types can use the `value_type` macro parameter to workaround that issue.\n\nHowever that type is used in the settings route, including through the macro that auto-generate\nall the settings route, so we can\'t remap the `value_type`.',
  })

export type SettingEmbeddingSettings = z.infer<typeof SettingEmbeddingSettingsSchema>

export const LocaleSchema = z.enum([
  'af',
  'ak',
  'am',
  'ar',
  'az',
  'be',
  'bn',
  'bg',
  'ca',
  'cs',
  'da',
  'de',
  'el',
  'en',
  'eo',
  'et',
  'fi',
  'fr',
  'gu',
  'he',
  'hi',
  'hr',
  'hu',
  'hy',
  'id',
  'it',
  'jv',
  'ja',
  'kn',
  'ka',
  'km',
  'ko',
  'la',
  'lv',
  'lt',
  'ml',
  'mr',
  'mk',
  'my',
  'ne',
  'nl',
  'nb',
  'or',
  'pa',
  'fa',
  'pl',
  'pt',
  'ro',
  'ru',
  'si',
  'sk',
  'sl',
  'sn',
  'es',
  'sr',
  'sv',
  'ta',
  'te',
  'tl',
  'th',
  'tk',
  'tr',
  'uk',
  'ur',
  'uz',
  'vi',
  'yi',
  'zh',
  'zu',
  'afr',
  'aka',
  'amh',
  'ara',
  'aze',
  'bel',
  'ben',
  'bul',
  'cat',
  'ces',
  'dan',
  'deu',
  'ell',
  'eng',
  'epo',
  'est',
  'fin',
  'fra',
  'guj',
  'heb',
  'hin',
  'hrv',
  'hun',
  'hye',
  'ind',
  'ita',
  'jav',
  'jpn',
  'kan',
  'kat',
  'khm',
  'kor',
  'lat',
  'lav',
  'lit',
  'mal',
  'mar',
  'mkd',
  'mya',
  'nep',
  'nld',
  'nob',
  'ori',
  'pan',
  'pes',
  'pol',
  'por',
  'ron',
  'rus',
  'sin',
  'slk',
  'slv',
  'sna',
  'spa',
  'srp',
  'swe',
  'tam',
  'tel',
  'tgl',
  'tha',
  'tuk',
  'tur',
  'ukr',
  'urd',
  'uzb',
  'vie',
  'yid',
  'zho',
  'zul',
  'cmn',
])

export type Locale = z.infer<typeof LocaleSchema>

export const LocalizedAttributesRuleViewSchema = z.object({
  attributePatterns: AttributePatternsSchema,
  locales: z.array(LocaleSchema),
})

export type LocalizedAttributesRuleView = z.infer<typeof LocalizedAttributesRuleViewSchema>

export const PrefixSearchSettingsSchema = z.enum(['indexingTime', 'disabled'])

export type PrefixSearchSettings = z.infer<typeof PrefixSearchSettingsSchema>

export const HybridQuerySchema = z.object({
  semanticRatio: z.float32().exactOptional(),
  embedder: z.string(),
})

export type HybridQuery = z.infer<typeof HybridQuerySchema>

export const MatchingStrategySchema = z
  .enum(['last', 'all', 'frequency'])
  .meta({
    description:
      'This is unfortunately a duplication of the struct in <meilisearch/src/search/mod.rs>.\nThe reason why it is duplicated is because milli cannot depend on meilisearch. It would be cyclic imports.',
  })

export type MatchingStrategy = z.infer<typeof MatchingStrategySchema>

export const RankingScoreThresholdSchema = z.number()

export type RankingScoreThreshold = z.infer<typeof RankingScoreThresholdSchema>

export const ChatSearchParamsSchema = z.strictObject({
  hybrid: z.xor([z.null(), HybridQuerySchema]).exactOptional(),
  limit: z.int().min(0).nullable().exactOptional(),
  sort: z.array(z.string()).nullable().exactOptional(),
  distinct: z.string().nullable().exactOptional(),
  matchingStrategy: z.xor([z.null(), MatchingStrategySchema]).exactOptional(),
  attributesToSearchOn: z.array(z.string()).nullable().exactOptional(),
  rankingScoreThreshold: z.xor([z.null(), RankingScoreThresholdSchema]).exactOptional(),
})

export type ChatSearchParams = z.infer<typeof ChatSearchParamsSchema>

export const ChatSettingsSchema = z.strictObject({
  description: z.string().nullable().exactOptional(),
  documentTemplate: z
    .string()
    .nullable()
    .meta({
      description:
        'A liquid template used to render documents to a text that can be embedded.\n\nMeillisearch interpolates the template for each document and sends the resulting text to the embedder.\nThe embedder then generates document vectors based on this text.',
    })
    .exactOptional(),
  documentTemplateMaxBytes: z
    .int()
    .min(0)
    .nullable()
    .meta({ description: 'Rendered texts are truncated to this size. Defaults to 400.' })
    .exactOptional(),
  searchParameters: z
    .xor([
      z.null(),
      ChatSearchParamsSchema.meta({ description: 'The search parameters to use for the LLM.' }),
    ])
    .exactOptional(),
})

export type ChatSettings = z.infer<typeof ChatSettingsSchema>

export const SettingsUncheckedSchema = z
  .strictObject({
    displayedAttributes: z
      .array(z.string())
      .nullable()
      .meta({
        description: 'Fields displayed in the returned documents.',
        examples: [['id', 'title', 'description', 'url']],
      })
      .exactOptional(),
    searchableAttributes: z
      .array(z.string())
      .nullable()
      .meta({
        description:
          'Fields in which to search for matching query words sorted by order of importance.',
        examples: [['title', 'description']],
      })
      .exactOptional(),
    filterableAttributes: z
      .array(FilterableAttributesRuleSchema)
      .nullable()
      .meta({
        description:
          'Attributes to use for faceting and filtering. See [Filtering and Faceted Search](https://www.meilisearch.com/docs/learn/filtering_and_sorting/search_with_facet_filters).',
        examples: [['release_date', 'genre']],
      })
      .exactOptional(),
    sortableAttributes: z
      .array(z.string())
      .nullable()
      .meta({
        description: 'Attributes to use when sorting search results.',
        examples: [['release_date']],
      })
      .exactOptional(),
    rankingRules: z
      .array(z.string())
      .nullable()
      .meta({
        description:
          'List of ranking rules sorted by order of importance. The order is customizable.\n[A list of ordered built-in ranking rules](https://www.meilisearch.com/docs/learn/relevancy/relevancy).',
        examples: [['words', 'typo', 'proximity', 'attribute', 'exactness']],
      })
      .exactOptional(),
    stopWords: z
      .array(z.string())
      .nullable()
      .meta({
        description: 'List of words ignored when present in search queries.',
        examples: [['the', 'a', 'them', 'their']],
      })
      .exactOptional(),
    nonSeparatorTokens: z
      .array(z.string())
      .nullable()
      .meta({
        description: 'List of characters not delimiting where one term begins and ends.',
        examples: [[' ', '\n']],
      })
      .exactOptional(),
    separatorTokens: z
      .array(z.string())
      .nullable()
      .meta({
        description: 'List of characters delimiting where one term begins and ends.',
        examples: [['S']],
      })
      .exactOptional(),
    dictionary: z
      .array(z.string())
      .nullable()
      .meta({
        description: 'List of strings Meilisearch should parse as a single term.',
        examples: [['iPhone pro']],
      })
      .exactOptional(),
    synonyms: z
      .record(z.string(), z.array(z.string()))
      .nullable()
      .meta({
        description:
          'List of associated words treated similarly. A word associated to an array of word as synonyms.',
        examples: [{ he: ['she', 'they', 'them'], phone: ['iPhone', 'android'] }],
      })
      .exactOptional(),
    distinctAttribute: z
      .string()
      .nullable()
      .meta({
        description:
          'Search returns documents with distinct (different) values of the given field.',
        examples: ['sku'],
      })
      .exactOptional(),
    proximityPrecision: z
      .string()
      .nullable()
      .meta({
        description: 'Precision level when calculating the proximity ranking rule.',
        examples: ['byAttribute'],
      })
      .exactOptional(),
    typoTolerance: z
      .xor([
        z.null(),
        TypoSettingsSchema.meta({ description: 'Customize typo tolerance feature.' }),
      ])
      .exactOptional(),
    faceting: z
      .xor([z.null(), FacetingSettingsSchema.meta({ description: 'Faceting settings.' })])
      .exactOptional(),
    pagination: z
      .xor([z.null(), PaginationSettingsSchema.meta({ description: 'Pagination settings.' })])
      .exactOptional(),
    embedders: z
      .record(z.string(), SettingEmbeddingSettingsSchema)
      .nullable()
      .meta({ description: 'Embedder required for performing semantic search queries.' })
      .exactOptional(),
    searchCutoffMs: z
      .int()
      .min(0)
      .nullable()
      .meta({ description: 'Maximum duration of a search query.', examples: [50] })
      .exactOptional(),
    localizedAttributes: z
      .array(LocalizedAttributesRuleViewSchema)
      .nullable()
      .meta({ examples: [50] })
      .exactOptional(),
    facetSearch: z
      .boolean()
      .nullable()
      .meta({ examples: [true] })
      .exactOptional(),
    prefixSearch: z.xor([z.null(), PrefixSearchSettingsSchema]).exactOptional(),
    chat: z
      .xor([z.null(), ChatSettingsSchema.meta({ description: 'Customize the chat prompting.' })])
      .exactOptional(),
  })
  .meta({
    description:
      'Holds all the settings for an index. `T` can either be `Checked` if they represents settings\nwhose validity is guaranteed, or `Unchecked` if they need to be validated. In the later case, a\ncall to `check` will return a `Settings<Checked>` from a `Settings<Unchecked>`.',
  })

export type SettingsUnchecked = z.infer<typeof SettingsUncheckedSchema>

export const IndexSwapSchema = z.object({ indexes: z.tuple([z.string(), z.string()]) })

export type IndexSwap = z.infer<typeof IndexSwapSchema>

export const DetailsViewSchema = z.intersection(
  z.xor([
    z.null(),
    SettingsUncheckedSchema.meta({
      description:
        '[Learn more about the settings in this guide](https://www.meilisearch.com/docs/reference/api/settings).',
    }),
  ]),
  z.object({
    receivedDocuments: z
      .int()
      .min(0)
      .nullable()
      .meta({ description: 'Number of documents received for documentAdditionOrUpdate task.' })
      .exactOptional(),
    indexedDocuments: z
      .int()
      .min(0)
      .nullable()
      .meta({
        description:
          'Number of documents finally indexed for documentAdditionOrUpdate task or a documentAdditionOrUpdate batch of tasks.',
      })
      .exactOptional(),
    editedDocuments: z
      .int()
      .min(0)
      .nullable()
      .meta({ description: 'Number of documents edited for editDocumentByFunction task.' })
      .exactOptional(),
    primaryKey: z
      .string()
      .nullable()
      .meta({
        description:
          'Value for the primaryKey field encountered if any for indexCreation or indexUpdate task.',
      })
      .exactOptional(),
    providedIds: z
      .int()
      .min(0)
      .nullable()
      .meta({ description: 'Number of provided document ids for the documentDeletion task.' })
      .exactOptional(),
    deletedDocuments: z
      .int()
      .min(0)
      .nullable()
      .meta({
        description:
          'Number of documents finally deleted for documentDeletion and indexDeletion tasks.',
      })
      .exactOptional(),
    matchedTasks: z
      .int()
      .min(0)
      .nullable()
      .meta({
        description:
          'Number of tasks that match the request for taskCancelation or taskDeletion tasks.',
      })
      .exactOptional(),
    canceledTasks: z
      .int()
      .min(0)
      .nullable()
      .meta({ description: 'Number of tasks canceled for taskCancelation.' })
      .exactOptional(),
    deletedTasks: z
      .int()
      .min(0)
      .nullable()
      .meta({ description: 'Number of tasks deleted for taskDeletion.' })
      .exactOptional(),
    originalFilter: z
      .string()
      .nullable()
      .meta({ description: 'Original filter query for taskCancelation or taskDeletion tasks.' })
      .exactOptional(),
    dumpUid: z
      .string()
      .nullable()
      .meta({ description: 'Identifier generated for the dump for dumpCreation task.' })
      .exactOptional(),
    context: z.object({}).nullable().exactOptional(),
    function: z.string().nullable().exactOptional(),
    swaps: z.array(IndexSwapSchema).nullable().exactOptional(),
    upgradeFrom: z.string().nullable().exactOptional(),
    upgradeTo: z.string().nullable().exactOptional(),
  }),
)

export type DetailsView = z.infer<typeof DetailsViewSchema>

export const BatchStatsSchema = z.object({
  totalNbTasks: U32Schema,
  status: z
    .record(z.string(), z.int().min(0))
    .refine((val) =>
      Object.keys(val).every((key) =>
        ['enqueued', 'processing', 'succeeded', 'failed', 'canceled'].includes(key),
      ),
    ),
  types: z
    .record(z.string(), z.int().min(0))
    .refine((val) =>
      Object.keys(val).every((key) =>
        [
          'documentAdditionOrUpdate',
          'documentEdition',
          'documentDeletion',
          'settingsUpdate',
          'indexCreation',
          'indexDeletion',
          'indexUpdate',
          'indexSwap',
          'taskCancelation',
          'taskDeletion',
          'dumpCreation',
          'snapshotCreation',
          'upgradeDatabase',
        ].includes(key),
      ),
    ),
  indexUids: z.record(z.string(), z.int().min(0)),
  progressTrace: z.record(z.string(), z.any()).exactOptional(),
  writeChannelCongestion: z.record(z.string(), z.any()).nullable().exactOptional(),
  internalDatabaseSizes: z.record(z.string(), z.any()).exactOptional(),
})

export type BatchStats = z.infer<typeof BatchStatsSchema>

export const BatchViewSchema = z.object({
  uid: U32Schema,
  progress: z.xor([z.null(), ProgressViewSchema]).exactOptional(),
  details: DetailsViewSchema,
  stats: BatchStatsSchema,
  duration: z.string().nullable().exactOptional(),
  startedAt: z.iso.datetime({ offset: true }).exactOptional(),
  finishedAt: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  batchStrategy: z.string().exactOptional(),
})

export type BatchView = z.infer<typeof BatchViewSchema>

export const AllBatchesSchema = z.object({
  results: z.array(BatchViewSchema),
  total: z.int().min(0),
  limit: z.int().min(0),
  from: z.int().min(0).nullable().exactOptional(),
  next: z.int().min(0).nullable().exactOptional(),
})

export type AllBatches = z.infer<typeof AllBatchesSchema>

export const StatusSchema = z
  .enum(['enqueued', 'processing', 'succeeded', 'failed', 'canceled'])
  .meta({ description: 'The status of a task.', examples: ['processing'] })

export type Status = z.infer<typeof StatusSchema>

export const KindSchema = z
  .enum([
    'documentAdditionOrUpdate',
    'documentEdition',
    'documentDeletion',
    'settingsUpdate',
    'indexCreation',
    'indexDeletion',
    'indexUpdate',
    'indexSwap',
    'taskCancelation',
    'taskDeletion',
    'dumpCreation',
    'snapshotCreation',
    'upgradeDatabase',
  ])
  .meta({
    description: 'The type of the task.',
    examples: [
      [
        'documentAdditionOrUpdate',
        'documentEdition',
        'documentDeletion',
        'settingsUpdate',
        'indexCreation',
        'indexDeletion',
        'indexUpdate',
        'indexSwap',
        'taskCancelation',
        'taskDeletion',
        'dumpCreation',
        'snapshotCreation',
        'upgradeDatabase',
      ],
    ],
  })

export type Kind = z.infer<typeof KindSchema>

export const CodeSchema = z.enum([
  'api_key_already_exists',
  'api_key_not_found',
  'bad_parameter',
  'bad_request',
  'database_size_limit_reached',
  'document_not_found',
  'dump_already_processing',
  'dump_not_found',
  'dump_process_failed',
  'duplicate_index_found',
  'immutable_api_key_actions',
  'immutable_api_key_created_at',
  'immutable_api_key_expires_at',
  'immutable_api_key_indexes',
  'immutable_api_key_key',
  'immutable_api_key_uid',
  'immutable_api_key_updated_at',
  'immutable_index_created_at',
  'immutable_index_uid',
  'immutable_index_updated_at',
  'index_already_exists',
  'index_creation_failed',
  'index_not_found',
  'index_primary_key_already_exists',
  'index_primary_key_multiple_candidates_found',
  'index_primary_key_no_candidate_found',
  'internal',
  'invalid_api_key',
  'invalid_api_key_actions',
  'invalid_api_key_description',
  'invalid_api_key_expires_at',
  'invalid_api_key_indexes',
  'invalid_api_key_limit',
  'invalid_api_key_name',
  'invalid_api_key_offset',
  'invalid_api_key_uid',
  'invalid_content_type',
  'invalid_document_csv_delimiter',
  'invalid_document_fields',
  'invalid_document_retrieve_vectors',
  'missing_document_filter',
  'missing_document_edition_function',
  'invalid_document_filter',
  'invalid_document_geo_field',
  'invalid_vector_dimensions',
  'invalid_vectors_type',
  'invalid_document_id',
  'invalid_document_ids',
  'invalid_document_limit',
  'invalid_document_offset',
  'invalid_search_embedder',
  'invalid_similar_embedder',
  'invalid_search_hybrid_query',
  'invalid_index_limit',
  'invalid_index_offset',
  'invalid_index_primary_key',
  'invalid_index_uid',
  'invalid_multi_search_facets',
  'invalid_multi_search_facets_by_index',
  'invalid_multi_search_facet_order',
  'invalid_multi_search_federated',
  'invalid_multi_search_federation_options',
  'invalid_multi_search_max_values_per_facet',
  'invalid_multi_search_merge_facets',
  'invalid_multi_search_query_facets',
  'invalid_multi_search_query_pagination',
  'invalid_multi_search_query_ranking_rules',
  'invalid_multi_search_query_position',
  'invalid_multi_search_remote',
  'invalid_multi_search_weight',
  'invalid_network_remotes',
  'invalid_network_self',
  'invalid_network_search_api_key',
  'invalid_network_url',
  'invalid_search_attributes_to_search_on',
  'invalid_search_attributes_to_crop',
  'invalid_search_attributes_to_highlight',
  'invalid_similar_attributes_to_retrieve',
  'invalid_similar_retrieve_vectors',
  'invalid_search_attributes_to_retrieve',
  'invalid_search_ranking_score_threshold',
  'invalid_similar_ranking_score_threshold',
  'invalid_search_retrieve_vectors',
  'invalid_search_crop_length',
  'invalid_search_crop_marker',
  'invalid_search_facets',
  'invalid_search_semantic_ratio',
  'invalid_search_locales',
  'invalid_facet_search_exhaustive_facet_count',
  'invalid_facet_search_facet_name',
  'invalid_similar_id',
  'invalid_search_filter',
  'invalid_similar_filter',
  'invalid_search_highlight_post_tag',
  'invalid_search_highlight_pre_tag',
  'invalid_search_hits_per_page',
  'invalid_similar_limit',
  'invalid_search_limit',
  'invalid_search_matching_strategy',
  'invalid_similar_offset',
  'invalid_search_offset',
  'invalid_search_page',
  'invalid_search_q',
  'invalid_facet_search_query',
  'invalid_facet_search_name',
  'facet_search_disabled',
  'invalid_search_vector',
  'invalid_search_show_matches_position',
  'invalid_search_show_ranking_score',
  'invalid_similar_show_ranking_score',
  'invalid_search_show_ranking_score_details',
  'invalid_similar_show_ranking_score_details',
  'invalid_search_sort',
  'invalid_search_distinct',
  'invalid_settings_displayed_attributes',
  'invalid_settings_distinct_attribute',
  'invalid_settings_proximity_precision',
  'invalid_settings_facet_search',
  'invalid_settings_prefix_search',
  'invalid_settings_faceting',
  'invalid_settings_filterable_attributes',
  'invalid_settings_pagination',
  'invalid_settings_search_cutoff_ms',
  'invalid_settings_embedders',
  'invalid_settings_ranking_rules',
  'invalid_settings_searchable_attributes',
  'invalid_settings_sortable_attributes',
  'invalid_settings_stop_words',
  'invalid_settings_non_separator_tokens',
  'invalid_settings_separator_tokens',
  'invalid_settings_dictionary',
  'invalid_settings_synonyms',
  'invalid_settings_typo_tolerance',
  'invalid_settings_localized_attributes',
  'invalid_state',
  'invalid_store_file',
  'invalid_swap_duplicate_index_found',
  'invalid_swap_indexes',
  'invalid_task_after_enqueued_at',
  'invalid_task_after_finished_at',
  'invalid_task_after_started_at',
  'invalid_task_before_enqueued_at',
  'invalid_task_before_finished_at',
  'invalid_task_before_started_at',
  'invalid_task_canceled_by',
  'invalid_task_from',
  'invalid_task_limit',
  'invalid_task_reverse',
  'invalid_task_statuses',
  'invalid_task_types',
  'invalid_task_uids',
  'invalid_batch_uids',
  'io_error',
  'feature_not_enabled',
  'malformed_payload',
  'max_fields_limit_exceeded',
  'missing_api_key_actions',
  'missing_api_key_expires_at',
  'missing_api_key_indexes',
  'missing_authorization_header',
  'missing_content_type',
  'missing_document_id',
  'missing_facet_search_facet_name',
  'missing_index_uid',
  'missing_master_key',
  'missing_network_url',
  'missing_payload',
  'missing_search_hybrid',
  'missing_swap_indexes',
  'missing_task_filters',
  'no_space_left_on_device',
  'payload_too_large',
  'remote_bad_response',
  'remote_bad_request',
  'remote_could_not_send_request',
  'remote_invalid_api_key',
  'remote_remote_error',
  'remote_timeout',
  'too_many_search_requests',
  'task_not_found',
  'task_file_not_found',
  'batch_not_found',
  'too_many_open_files',
  'too_many_vectors',
  'unretrievable_document',
  'unretrievable_error_code',
  'unsupported_media_type',
  'vector_embedding_error',
  'not_found_similar_id',
  'invalid_document_edition_context',
  'invalid_document_edition_function_filter',
  'edit_documents_by_function_error',
  'invalid_settings_index_chat',
  'unimplemented_external_function_calling',
  'unimplemented_non_streaming_chat_completions',
  'unimplemented_multi_choice_chat_completions',
  'chat_not_found',
  'invalid_chat_setting_document_template',
  'invalid_chat_completion_org_id',
  'invalid_chat_completion_project_id',
  'invalid_chat_completion_api_version',
  'invalid_chat_completion_deployment_id',
  'invalid_chat_completion_source',
  'invalid_chat_completion_base_api',
  'invalid_chat_completion_api_key',
  'invalid_chat_completion_prompts',
  'invalid_chat_completion_system_prompt',
  'invalid_chat_completion_search_description_prompt',
  'invalid_chat_completion_search_query_param_prompt',
  'invalid_chat_completion_search_index_uid_param_prompt',
  'invalid_chat_completion_pre_query_prompt',
])

export type Code = z.infer<typeof CodeSchema>

export const ErrorTypeSchema = z.enum(['internal', 'invalid_request', 'auth', 'system'])

export type ErrorType = z.infer<typeof ErrorTypeSchema>

export const ResponseErrorSchema = z.object({
  message: z.string().meta({ description: 'The error message.' }),
  code: CodeSchema.meta({ description: 'The error code.' }),
  type: ErrorTypeSchema.meta({ description: 'The error type.' }),
  link: z.string().meta({ description: 'A link to the documentation about this specific error.' }),
})

export type ResponseError = z.infer<typeof ResponseErrorSchema>

export const TaskViewSchema = z.object({
  uid: z
    .int()
    .min(0)
    .meta({ description: 'The unique sequential identifier of the task.', examples: [4312] }),
  batchUid: z
    .int()
    .min(0)
    .nullable()
    .meta({
      description: 'The unique identifier of the index where this task is operated.',
      examples: ['movies'],
    })
    .exactOptional(),
  indexUid: z.string().nullable().exactOptional(),
  status: StatusSchema,
  type: KindSchema.meta({ description: 'The type of the task.' }),
  canceledBy: z
    .int()
    .min(0)
    .nullable()
    .meta({
      description:
        'The uid of the task that performed the taskCancelation if the task has been canceled.',
      examples: [4326],
    })
    .exactOptional(),
  details: z.xor([z.null(), DetailsViewSchema]).exactOptional(),
  error: z.xor([z.null(), ResponseErrorSchema]).exactOptional(),
  duration: z
    .string()
    .nullable()
    .meta({
      description:
        'Total elasped time the engine was in processing state expressed as a `ISO-8601` duration format.',
      examples: [null],
    })
    .exactOptional(),
  enqueuedAt: z
    .string()
    .meta({
      description: 'An `RFC 3339` format for date/time/duration.',
      examples: ['2024-08-08_14:12:09.393Z'],
    }),
  startedAt: z
    .string()
    .meta({
      description: 'An `RFC 3339` format for date/time/duration.',
      examples: ['2024-08-08_14:12:09.393Z'],
    })
    .exactOptional(),
  finishedAt: z
    .string()
    .meta({
      description: 'An `RFC 3339` format for date/time/duration.',
      examples: ['2024-08-08_14:12:09.393Z'],
    })
    .exactOptional(),
})

export type TaskView = z.infer<typeof TaskViewSchema>

export const AllTasksSchema = z.object({
  results: z
    .array(TaskViewSchema)
    .meta({ description: 'The list of tasks that matched the filter.' }),
  total: z
    .int()
    .min(0)
    .meta({
      description:
        'Total number of browsable results using offset/limit parameters for the given resource.',
    }),
  limit: z
    .int()
    .min(0)
    .meta({
      description:
        'Limit given for the query. If limit is not provided as a query parameter, this parameter displays the default limit value.',
    }),
  from: z
    .int()
    .min(0)
    .nullable()
    .meta({ description: 'The first task uid returned.' })
    .exactOptional(),
  next: z
    .int()
    .min(0)
    .nullable()
    .meta({
      description:
        'Represents the value to send in from to fetch the next slice of the results. The first item for the next slice starts at this exact number. When the returned value is null, it means that all the data have been browsed in the given order.',
    })
    .exactOptional(),
})

export type AllTasks = z.infer<typeof AllTasksSchema>

export const BTreeMapSchema = z.record(
  z.string(),
  z.array(
    z.object({
      start: z.int().min(0),
      length: z.int().min(0),
      indices: z.array(z.int().min(0)).nullable().exactOptional(),
    }),
  ),
)

export type BTreeMap = z.infer<typeof BTreeMapSchema>

export const BrowseQuerySchema = z.object({
  offset: z
    .int()
    .min(0)
    .meta({ examples: [150] }),
  limit: z
    .int()
    .min(0)
    .default(20)
    .meta({ examples: [1] }),
  fields: z
    .array(z.string())
    .nullable()
    .meta({ examples: [['title, description']] })
    .exactOptional(),
  retrieveVectors: z.boolean().meta({ examples: [true] }),
  ids: z
    .array(z.string())
    .nullable()
    .meta({ examples: [['cody', 'finn', 'brandy', 'gambit']] })
    .exactOptional(),
  filter: z.any().exactOptional(),
})

export type BrowseQuery = z.infer<typeof BrowseQuerySchema>

export const FacetStatsSchema = z.object({ min: z.number(), max: z.number() })

export type FacetStats = z.infer<typeof FacetStatsSchema>

export const ComputedFacetsSchema = z.object({
  distribution: z.record(z.string(), z.record(z.string(), z.int().min(0))),
  stats: z.record(z.string(), FacetStatsSchema),
})

export type ComputedFacets = z.infer<typeof ComputedFacetsSchema>

export const CreateApiKeySchema = z.object({
  description: z
    .string()
    .nullable()
    .meta({ description: 'A description for the key. `null` if empty.', examples: [null] })
    .exactOptional(),
  name: z
    .string()
    .nullable()
    .meta({
      description: 'A human-readable name for the key. `null` if empty.',
      examples: ['Indexing Products API key'],
    })
    .exactOptional(),
  uid: z
    .uuid()
    .meta({
      description:
        "A uuid v4 to identify the API Key. If not specified, it's generated by Meilisearch.",
      examples: [null],
    }),
  actions: z
    .array(ActionSchema)
    .meta({
      description:
        'A list of actions permitted for the key. `["*"]` for all actions. The `*` character can be used as a wildcard when located at the last position. e.g. `documents.*` to authorize access on all documents endpoints.',
      examples: [['documents.add']],
    }),
  indexes: z
    .array(z.string())
    .meta({
      description:
        'A list of accessible indexes permitted for the key. `["*"]` for all indexes. The `*` character can be used as a wildcard when located at the last position. e.g. `products_*` to allow access to all indexes whose names start with `products_`.',
      examples: [['products']],
    }),
  expiresAt: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        'Represent the expiration date and time as RFC 3339 format. `null` equals to no expiration time.',
    })
    .exactOptional(),
})

export type CreateApiKey = z.infer<typeof CreateApiKeySchema>

export const DocumentDeletionByFilterSchema = z.object({ filter: z.any() })

export type DocumentDeletionByFilter = z.infer<typeof DocumentDeletionByFilterSchema>

export const DocumentEditionByFunctionSchema = z.object({
  filter: z.any().meta({ description: 'A string containing a RHAI function.' }).exactOptional(),
  context: z
    .any()
    .meta({ description: 'A string containing a filter expression.' })
    .exactOptional(),
  function: z
    .string()
    .meta({
      description:
        'An object with data Meilisearch should make available for the editing function.',
    }),
})

export type DocumentEditionByFunction = z.infer<typeof DocumentEditionByFunctionSchema>

export const FacetSearchQuerySchema = z.object({
  facet_query: z.string().nullable().exactOptional(),
  facet_name: z.string(),
  q: z.string().nullable().exactOptional(),
  vector: z.array(z.float32()).nullable().exactOptional(),
  hybrid: z.xor([z.null(), HybridQuerySchema]).exactOptional(),
  filter: z.any().exactOptional(),
  matching_strategy: MatchingStrategySchema,
  attributes_to_search_on: z.array(z.string()).nullable().exactOptional(),
  ranking_score_threshold: z.xor([z.null(), RankingScoreThresholdSchema]).exactOptional(),
  locales: z.array(LocaleSchema).nullable().exactOptional(),
  exhaustive_facet_count: z.boolean().nullable().exactOptional(),
})

export type FacetSearchQuery = z.infer<typeof FacetSearchQuerySchema>

export const FederatedFacetsSchema = z.record(z.string(), ComputedFacetsSchema)

export type FederatedFacets = z.infer<typeof FederatedFacetsSchema>

export const IndexUidSchema = z
  .string()
  .meta({
    description:
      'An index uid is composed of only ascii alphanumeric characters, - and _, between 1 and 400\nbytes long',
    examples: ['movies'],
  })

export type IndexUid = z.infer<typeof IndexUidSchema>

export const FederationOptionsSchema = z.object({
  weight: z.number(),
  remote: z.string().nullable().exactOptional(),
  queryPosition: z.int().min(0).nullable().exactOptional(),
})

export type FederationOptions = z.infer<typeof FederationOptionsSchema>

export const SearchQueryWithIndexSchema = z
  .object({
    indexUid: IndexUidSchema,
    q: z.string().nullable().exactOptional(),
    vector: z.array(z.float32()).nullable().exactOptional(),
    hybrid: z.xor([z.null(), HybridQuerySchema]).exactOptional(),
    offset: z.int().min(0).nullable().exactOptional(),
    limit: z.int().min(0).nullable().exactOptional(),
    page: z.int().min(0).nullable().exactOptional(),
    hitsPerPage: z.int().min(0).nullable().exactOptional(),
    attributesToRetrieve: z
      .array(z.string())
      .refine((val) => new Set(val).size === val.length)
      .nullable()
      .exactOptional(),
    retrieveVectors: z.boolean(),
    attributesToCrop: z.array(z.string()).nullable().exactOptional(),
    cropLength: z.int().min(0),
    attributesToHighlight: z
      .array(z.string())
      .refine((val) => new Set(val).size === val.length)
      .nullable()
      .exactOptional(),
    showRankingScore: z.boolean(),
    showRankingScoreDetails: z.boolean(),
    showMatchesPosition: z.boolean(),
    filter: z.any().exactOptional(),
    sort: z.array(z.string()).nullable().exactOptional(),
    distinct: z.string().nullable().exactOptional(),
    facets: z.array(z.string()).nullable().exactOptional(),
    highlightPreTag: z.string(),
    highlightPostTag: z.string(),
    cropMarker: z.string(),
    matchingStrategy: MatchingStrategySchema,
    attributesToSearchOn: z.array(z.string()).nullable().exactOptional(),
    rankingScoreThreshold: z.xor([z.null(), RankingScoreThresholdSchema]).exactOptional(),
    locales: z.array(LocaleSchema).nullable().exactOptional(),
    federationOptions: z.xor([z.null(), FederationOptionsSchema]).exactOptional(),
  })
  .meta({ description: 'A `SearchQuery` + an index UID and optional FederationOptions.' })

export type SearchQueryWithIndex = z.infer<typeof SearchQueryWithIndexSchema>

export const MergeFacetsSchema = z.object({
  maxValuesPerFacet: z.int().min(0).nullable().exactOptional(),
})

export type MergeFacets = z.infer<typeof MergeFacetsSchema>

export const FederationSchema = z.object({
  limit: z.int().min(0),
  offset: z.int().min(0),
  facetsByIndex: z.record(z.string(), z.array(z.string()).nullable()),
  mergeFacets: z.xor([z.null(), MergeFacetsSchema]).exactOptional(),
})

export type Federation = z.infer<typeof FederationSchema>

export const FederatedSearchSchema = z.object({
  queries: z.array(SearchQueryWithIndexSchema),
  federation: z.xor([z.null(), FederationSchema]).exactOptional(),
})

export type FederatedSearch = z.infer<typeof FederatedSearchSchema>

export const HitsInfoSchema = z.xor([
  z.object({
    hitsPerPage: z.int().min(0),
    page: z.int().min(0),
    totalPages: z.int().min(0),
    totalHits: z.int().min(0),
  }),
  z.object({ limit: z.int().min(0), offset: z.int().min(0), estimatedTotalHits: z.int().min(0) }),
])

export type HitsInfo = z.infer<typeof HitsInfoSchema>

export const SearchHitSchema = z
  .looseObject({
    _formatted: z.any().exactOptional(),
    _matchesPosition: z.xor([z.null(), BTreeMapSchema]).exactOptional(),
    _rankingScore: z.number().nullable().exactOptional(),
    _rankingScoreDetails: z.record(z.string(), z.any()).nullable().exactOptional(),
  })
  .refine((val) =>
    Object.entries(val).every(
      ([key, value]) =>
        ['_formatted', '_matchesPosition', '_rankingScore', '_rankingScoreDetails'].includes(key) ||
        z.any().safeParse(value).success,
    ),
  )

export type SearchHit = z.infer<typeof SearchHitSchema>

export const FederatedSearchResultSchema = z.intersection(
  HitsInfoSchema,
  z.object({
    hits: z.array(SearchHitSchema),
    processingTimeMs: z.int().min(0),
    semanticHitCount: z.int().min(0).nullable().exactOptional(),
    facetDistribution: z
      .record(z.string(), z.record(z.string(), z.int().min(0)))
      .nullable()
      .exactOptional(),
    facetStats: z.record(z.string(), FacetStatsSchema).nullable().exactOptional(),
    facetsByIndex: FederatedFacetsSchema.exactOptional(),
    remoteErrors: z.record(z.string(), ResponseErrorSchema).nullable().exactOptional(),
  }),
)

export type FederatedSearchResult = z.infer<typeof FederatedSearchResultSchema>

export const LogModeSchema = z.enum(['human', 'json', 'profile'])

export type LogMode = z.infer<typeof LogModeSchema>

export const GetLogsSchema = z.object({
  target: z
    .string()
    .default('info')
    .meta({
      description:
        'Lets you specify which parts of the code you want to inspect and is formatted like that: code_part=log_level,code_part=log_level\n- If the `code_part` is missing, then the `log_level` will be applied to everything.\n- If the `log_level` is missing, then the `code_part` will be selected in `info` log level.',
      examples: ['milli=trace,index_scheduler,actix_web=off'],
    }),
  mode: z
    .xor([LogModeSchema.meta({ description: 'Lets you customize the format of the logs.' })])
    .default('Human'),
  profileMemory: z
    .boolean()
    .default(false)
    .meta({
      description:
        'A boolean to indicate if you want to profile the memory as well. This is only useful while using the `profile` mode.\nBe cautious, though; it slows down the engine a lot.',
    }),
})

export type GetLogs = z.infer<typeof GetLogsSchema>

export const HealthStatusSchema = z.literal('available')

export type HealthStatus = z.infer<typeof HealthStatusSchema>

export const HealthResponseSchema = z.object({
  status: HealthStatusSchema.meta({ description: 'The status of the instance.' }),
})

export type HealthResponse = z.infer<typeof HealthResponseSchema>

export const IndexCreateRequestSchema = z.object({
  uid: IndexUidSchema.meta({ description: 'The name of the index' }),
  primaryKey: z
    .string()
    .nullable()
    .meta({ description: 'The primary key of the index', examples: ['id'] })
    .exactOptional(),
})

export type IndexCreateRequest = z.infer<typeof IndexCreateRequestSchema>

export const IndexStatsSchema = z
  .object({
    numberOfDocuments: z.int().min(0).meta({ description: 'Number of documents in the index' }),
    rawDocumentDbSize: z
      .int()
      .min(0)
      .meta({ description: 'Size of the documents database, in bytes.' }),
    avgDocumentSize: z
      .int()
      .min(0)
      .meta({ description: 'Average size of a document in the documents database.' }),
    isIndexing: z
      .boolean()
      .meta({ description: 'Whether or not the index is currently ingesting document' }),
    numberOfEmbeddings: z
      .int()
      .min(0)
      .nullable()
      .meta({ description: 'Number of embeddings in the index' })
      .exactOptional(),
    numberOfEmbeddedDocuments: z
      .int()
      .min(0)
      .nullable()
      .meta({ description: 'Number of embedded documents in the index' })
      .exactOptional(),
    fieldDistribution: z
      .record(z.string(), z.int().min(0))
      .meta({
        description:
          'Association of every field name with the number of times it occurs in the documents.',
      }),
  })
  .meta({ description: 'Stats of an `Index`, as known to the `stats` route.' })

export type IndexStats = z.infer<typeof IndexStatsSchema>

export const IndexViewSchema = z.object({
  uid: z.string().meta({ description: 'Unique identifier for the index' }),
  createdAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'An `RFC 3339` format for date/time/duration.' }),
  updatedAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'An `RFC 3339` format for date/time/duration.' }),
  primaryKey: z
    .string()
    .nullable()
    .meta({ description: 'Custom primaryKey for documents' })
    .exactOptional(),
})

export type IndexView = z.infer<typeof IndexViewSchema>

export const KeyViewSchema = z.object({
  name: z
    .string()
    .nullable()
    .meta({ description: 'The name of the API Key if any' })
    .exactOptional(),
  description: z
    .string()
    .nullable()
    .meta({ description: 'The description of the API Key if any' })
    .exactOptional(),
  key: z.string().meta({ description: 'The actual API Key you can send to Meilisearch' }),
  uid: z
    .uuid()
    .meta({
      description: 'The `Uuid` specified while creating the key or autogenerated by Meilisearch.',
    }),
  actions: z.array(ActionSchema).meta({ description: 'The actions accessible with this key.' }),
  indexes: z.array(z.string()).meta({ description: 'The indexes accessible with this key.' }),
  expiresAt: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        'The expiration date of the key. Once this timestamp is exceeded the key is not deleted but cannot be used anymore.',
    })
    .exactOptional(),
  createdAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The date of creation of this API Key.', readOnly: true }),
  updatedAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The date of the last update made on this key.', readOnly: true }),
})

export type KeyView = z.infer<typeof KeyViewSchema>

export const RemoteSchema = z.object({
  url: z
    .string()
    .nullable()
    .meta({
      examples: [
        {
          'ms-0': { url: 'http://localhost:7700', searchApiKey: null },
          'ms-1': { url: 'http://localhost:7701', searchApiKey: 'foo' },
          'ms-2': { url: 'http://localhost:7702', searchApiKey: 'bar' },
        },
      ],
    })
    .exactOptional(),
  searchApiKey: z
    .string()
    .nullable()
    .meta({ examples: ['XWnBI8QHUc-4IlqbKPLUDuhftNq19mQtjc6JvmivzJU'] })
    .exactOptional(),
})

export type Remote = z.infer<typeof RemoteSchema>

export const NetworkSchema = z.object({
  remotes: z
    .record(z.string(), RemoteSchema)
    .nullable()
    .meta({ examples: ['http://localhost:7700'] })
    .exactOptional(),
  self: z
    .string()
    .nullable()
    .meta({ examples: ['ms-00'] })
    .exactOptional(),
})

export type Network = z.infer<typeof NetworkSchema>

export const PaginationViewIndexViewSchema = z.object({
  results: z.array(
    z.object({
      uid: z.string().meta({ description: 'Unique identifier for the index' }),
      createdAt: z.iso
        .datetime({ offset: true })
        .meta({ description: 'An `RFC 3339` format for date/time/duration.' }),
      updatedAt: z.iso
        .datetime({ offset: true })
        .meta({ description: 'An `RFC 3339` format for date/time/duration.' }),
      primaryKey: z
        .string()
        .nullable()
        .meta({ description: 'Custom primaryKey for documents' })
        .exactOptional(),
    }),
  ),
  offset: z.int().min(0),
  limit: z.int().min(0),
  total: z.int().min(0),
})

export type PaginationViewIndexView = z.infer<typeof PaginationViewIndexViewSchema>

export const PaginationViewKeyViewSchema = z.object({
  results: z.array(
    z.object({
      name: z
        .string()
        .nullable()
        .meta({ description: 'The name of the API Key if any' })
        .exactOptional(),
      description: z
        .string()
        .nullable()
        .meta({ description: 'The description of the API Key if any' })
        .exactOptional(),
      key: z.string().meta({ description: 'The actual API Key you can send to Meilisearch' }),
      uid: z
        .uuid()
        .meta({
          description:
            'The `Uuid` specified while creating the key or autogenerated by Meilisearch.',
        }),
      actions: z.array(ActionSchema).meta({ description: 'The actions accessible with this key.' }),
      indexes: z.array(z.string()).meta({ description: 'The indexes accessible with this key.' }),
      expiresAt: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({
          description:
            'The expiration date of the key. Once this timestamp is exceeded the key is not deleted but cannot be used anymore.',
        })
        .exactOptional(),
      createdAt: z.iso
        .datetime({ offset: true })
        .meta({ description: 'The date of creation of this API Key.', readOnly: true }),
      updatedAt: z.iso
        .datetime({ offset: true })
        .meta({ description: 'The date of the last update made on this key.', readOnly: true }),
    }),
  ),
  offset: z.int().min(0),
  limit: z.int().min(0),
  total: z.int().min(0),
})

export type PaginationViewKeyView = z.infer<typeof PaginationViewKeyViewSchema>

export const PaginationViewValueSchema = z.object({
  results: z.array(z.any()),
  offset: z.int().min(0),
  limit: z.int().min(0),
  total: z.int().min(0),
})

export type PaginationViewValue = z.infer<typeof PaginationViewValueSchema>

export const PatchApiKeySchema = z.object({
  description: z
    .string()
    .nullable()
    .meta({ examples: ['This key is used to update documents in the products index'] })
    .exactOptional(),
  name: z
    .string()
    .nullable()
    .meta({ examples: ['Indexing Products API key'] })
    .exactOptional(),
})

export type PatchApiKey = z.infer<typeof PatchApiKeySchema>

export const ProximityPrecisionViewSchema = z.enum(['byWord', 'byAttribute'])

export type ProximityPrecisionView = z.infer<typeof ProximityPrecisionViewSchema>

export const RankingRuleViewSchema = z.xor([
  z
    .literal('Words')
    .meta({
      description:
        'Sorted by decreasing number of matched query terms.\nQuery words at the front of an attribute is considered better than if it was at the back.',
    }),
  z.literal('Typo').meta({ description: 'Sorted by increasing number of typos.' }),
  z
    .literal('Proximity')
    .meta({ description: 'Sorted by increasing distance between matched query terms.' }),
  z
    .literal('Attribute')
    .meta({
      description:
        'Documents with quey words contained in more important\nattributes are considered better.',
    }),
  z
    .literal('Sort')
    .meta({
      description:
        'Dynamically sort at query time the documents. None, one or multiple Asc/Desc sortable\nattributes can be used in place of this criterion at query time.',
    }),
  z
    .literal('Exactness')
    .meta({ description: 'Sorted by the similarity of the matched words with the query words.' }),
  z
    .object({
      Asc: z
        .string()
        .meta({ description: 'Sorted by the increasing value of the field specified.' }),
    })
    .meta({ description: 'Sorted by the increasing value of the field specified.' }),
  z
    .object({
      Desc: z
        .string()
        .meta({ description: 'Sorted by the decreasing value of the field specified.' }),
    })
    .meta({ description: 'Sorted by the decreasing value of the field specified.' }),
])

export type RankingRuleView = z.infer<typeof RankingRuleViewSchema>

export const RuntimeTogglableFeaturesSchema = z.object({
  metrics: z.boolean().nullable().exactOptional(),
  logsRoute: z.boolean().nullable().exactOptional(),
  editDocumentsByFunction: z.boolean().nullable().exactOptional(),
  containsFilter: z.boolean().nullable().exactOptional(),
  network: z.boolean().nullable().exactOptional(),
  getTaskDocumentsRoute: z.boolean().nullable().exactOptional(),
  compositeEmbedders: z.boolean().nullable().exactOptional(),
  chatCompletions: z.boolean().nullable().exactOptional(),
})

export type RuntimeTogglableFeatures = z.infer<typeof RuntimeTogglableFeaturesSchema>

export const SearchQuerySchema = z.object({
  q: z.string().nullable().exactOptional(),
  vector: z.array(z.float32()).nullable().exactOptional(),
  hybrid: z.xor([z.null(), HybridQuerySchema]).exactOptional(),
  offset: z.int().min(0).default(0),
  limit: z.int().min(0).default(20),
  page: z.int().min(0).nullable().exactOptional(),
  hits_per_page: z.int().min(0).nullable().exactOptional(),
  attributes_to_retrieve: z
    .array(z.string())
    .refine((val) => new Set(val).size === val.length)
    .nullable()
    .exactOptional(),
  retrieve_vectors: z.boolean(),
  attributes_to_crop: z.array(z.string()).nullable().exactOptional(),
  crop_length: z.int().min(0).default(10),
  attributes_to_highlight: z
    .array(z.string())
    .refine((val) => new Set(val).size === val.length)
    .nullable()
    .exactOptional(),
  show_matches_position: z.boolean(),
  show_ranking_score: z.boolean(),
  show_ranking_score_details: z.boolean(),
  filter: z.any().exactOptional(),
  sort: z.array(z.string()).nullable().exactOptional(),
  distinct: z.string().nullable().exactOptional(),
  facets: z.array(z.string()).nullable().exactOptional(),
  highlight_pre_tag: z.string().default('<em>'),
  highlight_post_tag: z.string().default('</em>'),
  crop_marker: z.string().default('…'),
  matching_strategy: MatchingStrategySchema,
  attributes_to_search_on: z.array(z.string()).nullable().exactOptional(),
  ranking_score_threshold: z.xor([z.null(), RankingScoreThresholdSchema]).exactOptional(),
  locales: z.array(LocaleSchema).nullable().exactOptional(),
})

export type SearchQuery = z.infer<typeof SearchQuerySchema>

export const SearchResultSchema = z.intersection(
  HitsInfoSchema,
  z.object({
    hits: z.array(SearchHitSchema),
    query: z.string(),
    processingTimeMs: z.int().min(0),
    facetDistribution: z.record(z.string(), z.any()).nullable().exactOptional(),
    facetStats: z.record(z.string(), FacetStatsSchema).nullable().exactOptional(),
    semanticHitCount: z.int().min(0).nullable().exactOptional(),
  }),
)

export type SearchResult = z.infer<typeof SearchResultSchema>

export const SearchResultWithIndexSchema = z.intersection(
  SearchResultSchema,
  z.object({ indexUid: z.string() }),
)

export type SearchResultWithIndex = z.infer<typeof SearchResultWithIndexSchema>

export const SearchResultsSchema = z.object({ results: z.array(SearchResultWithIndexSchema) })

export type SearchResults = z.infer<typeof SearchResultsSchema>

export const SettingsCheckedSchema = z
  .strictObject({
    displayedAttributes: z
      .array(z.string())
      .nullable()
      .meta({
        description: 'Fields displayed in the returned documents.',
        examples: [['id', 'title', 'description', 'url']],
      })
      .exactOptional(),
    searchableAttributes: z
      .array(z.string())
      .nullable()
      .meta({
        description:
          'Fields in which to search for matching query words sorted by order of importance.',
        examples: [['title', 'description']],
      })
      .exactOptional(),
    filterableAttributes: z
      .array(FilterableAttributesRuleSchema)
      .nullable()
      .meta({
        description:
          'Attributes to use for faceting and filtering. See [Filtering and Faceted Search](https://www.meilisearch.com/docs/learn/filtering_and_sorting/search_with_facet_filters).',
        examples: [['release_date', 'genre']],
      })
      .exactOptional(),
    sortableAttributes: z
      .array(z.string())
      .nullable()
      .meta({
        description: 'Attributes to use when sorting search results.',
        examples: [['release_date']],
      })
      .exactOptional(),
    rankingRules: z
      .array(z.string())
      .nullable()
      .meta({
        description:
          'List of ranking rules sorted by order of importance. The order is customizable.\n[A list of ordered built-in ranking rules](https://www.meilisearch.com/docs/learn/relevancy/relevancy).',
        examples: [['words', 'typo', 'proximity', 'attribute', 'exactness']],
      })
      .exactOptional(),
    stopWords: z
      .array(z.string())
      .nullable()
      .meta({
        description: 'List of words ignored when present in search queries.',
        examples: [['the', 'a', 'them', 'their']],
      })
      .exactOptional(),
    nonSeparatorTokens: z
      .array(z.string())
      .nullable()
      .meta({
        description: 'List of characters not delimiting where one term begins and ends.',
        examples: [[' ', '\n']],
      })
      .exactOptional(),
    separatorTokens: z
      .array(z.string())
      .nullable()
      .meta({
        description: 'List of characters delimiting where one term begins and ends.',
        examples: [['S']],
      })
      .exactOptional(),
    dictionary: z
      .array(z.string())
      .nullable()
      .meta({
        description: 'List of strings Meilisearch should parse as a single term.',
        examples: [['iPhone pro']],
      })
      .exactOptional(),
    synonyms: z
      .record(z.string(), z.array(z.string()))
      .nullable()
      .meta({
        description:
          'List of associated words treated similarly. A word associated to an array of word as synonyms.',
        examples: [{ he: ['she', 'they', 'them'], phone: ['iPhone', 'android'] }],
      })
      .exactOptional(),
    distinctAttribute: z
      .string()
      .nullable()
      .meta({
        description:
          'Search returns documents with distinct (different) values of the given field.',
        examples: ['sku'],
      })
      .exactOptional(),
    proximityPrecision: z
      .string()
      .nullable()
      .meta({
        description: 'Precision level when calculating the proximity ranking rule.',
        examples: ['byAttribute'],
      })
      .exactOptional(),
    typoTolerance: z
      .xor([
        z.null(),
        TypoSettingsSchema.meta({ description: 'Customize typo tolerance feature.' }),
      ])
      .exactOptional(),
    faceting: z
      .xor([z.null(), FacetingSettingsSchema.meta({ description: 'Faceting settings.' })])
      .exactOptional(),
    pagination: z
      .xor([z.null(), PaginationSettingsSchema.meta({ description: 'Pagination settings.' })])
      .exactOptional(),
    embedders: z
      .record(z.string(), SettingEmbeddingSettingsSchema)
      .nullable()
      .meta({ description: 'Embedder required for performing semantic search queries.' })
      .exactOptional(),
    searchCutoffMs: z
      .int()
      .min(0)
      .nullable()
      .meta({ description: 'Maximum duration of a search query.', examples: [50] })
      .exactOptional(),
    localizedAttributes: z
      .array(LocalizedAttributesRuleViewSchema)
      .nullable()
      .meta({ examples: [50] })
      .exactOptional(),
    facetSearch: z
      .boolean()
      .nullable()
      .meta({ examples: [true] })
      .exactOptional(),
    prefixSearch: z.xor([z.null(), PrefixSearchSettingsSchema]).exactOptional(),
    chat: z
      .xor([z.null(), ChatSettingsSchema.meta({ description: 'Customize the chat prompting.' })])
      .exactOptional(),
  })
  .meta({
    description:
      'Holds all the settings for an index. `T` can either be `Checked` if they represents settings\nwhose validity is guaranteed, or `Unchecked` if they need to be validated. In the later case, a\ncall to `check` will return a `Settings<Checked>` from a `Settings<Unchecked>`.',
  })

export type SettingsChecked = z.infer<typeof SettingsCheckedSchema>

export const SimilarQuerySchema = z.object({
  id: z.string(),
  offset: z.int().min(0),
  limit: z.int().min(0),
  filter: z.any().exactOptional(),
  embedder: z.string(),
  attributes_to_retrieve: z
    .array(z.string())
    .refine((val) => new Set(val).size === val.length)
    .nullable()
    .exactOptional(),
  retrieve_vectors: z.boolean(),
  show_ranking_score: z.boolean(),
  show_ranking_score_details: z.boolean(),
  ranking_score_threshold: z.number(),
})

export type SimilarQuery = z.infer<typeof SimilarQuerySchema>

export const SimilarResultSchema = z.intersection(
  HitsInfoSchema,
  z.object({ hits: z.array(SearchHitSchema), id: z.string(), processingTimeMs: z.int().min(0) }),
)

export type SimilarResult = z.infer<typeof SimilarResultSchema>

export const StatsSchema = z.object({
  databaseSize: z
    .int()
    .min(0)
    .meta({ description: 'The disk space used by the database, in bytes.' }),
  usedDatabaseSize: z.int().min(0).meta({ description: 'The size of the database, in bytes.' }),
  lastUpdate: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        'The date of the last update in the RFC 3339 formats. Can be `null` if no update has ever been processed.',
    })
    .exactOptional(),
  indexes: z
    .record(z.string(), IndexStatsSchema)
    .meta({ description: 'The stats of every individual index your API key lets you access.' }),
})

export type Stats = z.infer<typeof StatsSchema>

export const SummarizedTaskViewSchema = z.object({
  taskUid: z.int().min(0).meta({ description: 'The task unique identifier.' }),
  indexUid: z
    .string()
    .nullable()
    .meta({
      description:
        'The index affected by this task. May be `null` if the task is not linked to any index.',
    })
    .exactOptional(),
  status: StatusSchema.meta({ description: 'The status of the task.' }),
  type: KindSchema.meta({ description: 'The type of the task.' }),
  enqueuedAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The date on which the task was enqueued.' }),
})

export type SummarizedTaskView = z.infer<typeof SummarizedTaskViewSchema>

export const SwapIndexesPayloadSchema = z.object({
  indexes: z
    .array(IndexUidSchema)
    .meta({ description: 'Array of the two indexUids to be swapped' }),
})

export type SwapIndexesPayload = z.infer<typeof SwapIndexesPayloadSchema>

export const UncheckedSchema = z.any()

export type Unchecked = z.infer<typeof UncheckedSchema>

export const UpdateIndexRequestSchema = z.object({
  primaryKey: z
    .string()
    .nullable()
    .meta({ description: 'The new primary key of the index' })
    .exactOptional(),
})

export type UpdateIndexRequest = z.infer<typeof UpdateIndexRequestSchema>

export const UpdateStderrLogsSchema = z.object({
  target: z
    .string()
    .default('info')
    .meta({
      description:
        'Lets you specify which parts of the code you want to inspect and is formatted like that: code_part=log_level,code_part=log_level\n- If the `code_part` is missing, then the `log_level` will be applied to everything.\n- If the `log_level` is missing, then the `code_part` will be selected in `info` log level.',
      examples: ['milli=trace,index_scheduler,actix_web=off'],
    }),
})

export type UpdateStderrLogs = z.infer<typeof UpdateStderrLogsSchema>

export const VersionResponseSchema = z.object({
  commitSha: z
    .string()
    .meta({ description: 'The commit used to compile this build of Meilisearch.' }),
  commitDate: z.string().meta({ description: 'The date of this build.' }),
  pkgVersion: z.string().meta({ description: 'The version of Meilisearch.' }),
})

export type VersionResponse = z.infer<typeof VersionResponseSchema>

export const BearerSecurityScheme = {
  type: 'http',
  scheme: 'bearer',
  bearerFormat: 'Uuidv4, string or JWT',
  description:
    'An API key is a token that you provide when making API calls. Include the token in a header parameter called `Authorization`.\nExample: `Authorization: Bearer 8fece4405662dd830e4cb265e7e047aab2e79672a760a12712d2a263c9003509`',
}

export const getBatchesHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(20)
      .exactOptional(),
    from: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    reverse: z.stringbool().exactOptional(),
    batchUids: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    uids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          ),
        ),
      )
      .exactOptional(),
    canceledBy: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          ),
        ),
      )
      .exactOptional(),
    types: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    statuses: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(StatusSchema),
      )
      .exactOptional(),
    indexUids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    afterEnqueuedAt: z.string().exactOptional(),
    beforeEnqueuedAt: z.string().exactOptional(),
    afterStartedAt: z.string().exactOptional(),
    beforeStartedAt: z.string().exactOptional(),
    afterFinishedAt: z.string().exactOptional(),
    beforeFinishedAt: z.string().exactOptional(),
  }),
  response: AllBatchesSchema,
})

export const getBatchesBatchUidHandler = defineHandler({
  param: z.object({ batchUid: z.string() }),
  response: BatchViewSchema,
})

export const postDumpsHandler = defineHandler({ response: SummarizedTaskViewSchema })

export const getExperimentalFeaturesHandler = defineHandler({
  response: RuntimeTogglableFeaturesSchema,
})

export const patchExperimentalFeaturesHandler = defineHandler({
  response: RuntimeTogglableFeaturesSchema,
})

export const getHealthHandler = defineHandler({ response: HealthResponseSchema })

export const getIndexesHandler = defineHandler({
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(20)
      .exactOptional(),
  }),
  response: PaginationViewIndexViewSchema,
})

export const postIndexesHandler = defineHandler({
  json: IndexCreateRequestSchema,
  response: SummarizedTaskViewSchema,
})

export const getIndexesIndexUidHandler = defineHandler({
  param: z.object({ indexUid: z.string() }),
  response: IndexViewSchema,
})

export const deleteIndexesIndexUidHandler = defineHandler({
  param: z.object({ indexUid: z.string() }),
  response: SummarizedTaskViewSchema,
})

export const patchIndexesIndexUidHandler = defineHandler({
  param: z.object({ indexUid: z.string() }),
  json: UpdateIndexRequestSchema,
  response: SummarizedTaskViewSchema,
})

export const postIndexesIndexUidDeleteBatchHandler = defineHandler({
  param: z.object({ indexUid: z.string() }),
  json: z.array(z.any()),
  response: SummarizedTaskViewSchema,
})

export const getIndexesIndexUidDocumentsHandler = defineHandler({
  param: z.object({ indexUid: z.string() }),
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    retrieveVectors: z.stringbool().exactOptional(),
    ids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
  }),
  response: PaginationViewValueSchema,
})

export const putIndexesIndexUidDocumentsHandler = defineHandler({
  param: z.object({ indexUid: z.string() }),
  query: z.object({
    primaryKey: z.string().exactOptional(),
    csvDelimiter: z.string().default(','),
  }),
  json: z.any(),
  response: SummarizedTaskViewSchema,
})

export const postIndexesIndexUidDocumentsHandler = defineHandler({
  param: z.object({ indexUid: z.string() }),
  query: z.object({
    primaryKey: z.string().exactOptional(),
    csvDelimiter: z.string().default(','),
  }),
  json: z.any(),
  response: SummarizedTaskViewSchema,
})

export const deleteIndexesIndexUidDocumentsHandler = defineHandler({
  param: z.object({ indexUid: z.string() }),
  response: SummarizedTaskViewSchema,
})

export const postIndexesIndexUidDocumentsDeleteHandler = defineHandler({
  param: z.object({ indexUid: z.string() }),
  json: DocumentDeletionByFilterSchema,
  response: SummarizedTaskViewSchema,
})

export const postIndexesIndexUidDocumentsEditHandler = defineHandler({
  param: z.object({ indexUid: z.string() }),
  json: DocumentEditionByFunctionSchema,
  response: SummarizedTaskViewSchema,
})

export const postIndexesIndexUidDocumentsFetchHandler = defineHandler({
  param: z.object({ indexUid: z.string() }),
  json: BrowseQuerySchema,
  response: PaginationViewValueSchema,
})

export const getIndexesIndexUidDocumentsDocumentIdHandler = defineHandler({
  param: z.object({ indexUid: z.string(), documentId: z.string() }),
  query: z.object({
    fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    retrieveVectors: z.stringbool().exactOptional(),
  }),
  response: z.any(),
})

export const deleteIndexesIndexUidDocumentsDocumentIdHandler = defineHandler({
  param: z.object({ indexUid: z.string(), documentId: z.string() }),
  response: SummarizedTaskViewSchema,
})

export const postIndexesIndexUidFacetSearchHandler = defineHandler({
  param: z.object({ indexUid: z.string() }),
  json: FacetSearchQuerySchema,
  response: SearchResultSchema,
})

export const getIndexesIndexUidSearchHandler = defineHandler({
  param: z.object({ indexUid: z.string() }),
  query: z.object({
    q: z.string().exactOptional(),
    vector: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(
        z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        ),
      ),
    ),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(20),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    hitsPerPage: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    attributesToRetrieve: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
    retrieveVectors: z.stringbool(),
    attributesToCrop: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
    cropLength: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(10),
    attributesToHighlight: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
    filter: z.string().exactOptional(),
    sort: z.string().exactOptional(),
    distinct: z.string().exactOptional(),
    showMatchesPosition: z.stringbool(),
    showRankingScore: z.stringbool(),
    showRankingScoreDetails: z.stringbool(),
    facets: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
    highlightPreTag: z.string().default('<em>'),
    highlightPostTag: z.string().default('</em>'),
    cropMarker: z.string().default('…'),
    matchingStrategy: MatchingStrategySchema,
    attributesToSearchOn: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
    hybridEmbedder: z.string().exactOptional(),
    hybridSemanticRatio: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.float32(),
    ),
    rankingScoreThreshold: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.float32(),
    ),
    locales: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(LocaleSchema),
    ),
  }),
  response: SearchResultSchema,
})

export const postIndexesIndexUidSearchHandler = defineHandler({
  param: z.object({ indexUid: z.string() }),
  json: SearchQuerySchema,
  response: SearchResultSchema,
})

export const getIndexesIndexUidSettingsHandler = defineHandler({
  param: z.object({ indexUid: z.string() }),
  response: SettingsUncheckedSchema,
})

export const deleteIndexesIndexUidSettingsHandler = defineHandler({
  param: z.object({ indexUid: z.string() }),
  response: SummarizedTaskViewSchema,
})

export const patchIndexesIndexUidSettingsHandler = defineHandler({
  param: z.object({ indexUid: z.string() }),
  json: SettingsUncheckedSchema,
  response: SummarizedTaskViewSchema,
})

export const getIndexesIndexUidSettingsChatHandler = defineHandler({
  param: z.object({ indexUid: z.string() }),
  response: ChatSettingsSchema,
})

export const putIndexesIndexUidSettingsChatHandler = defineHandler({
  param: z.object({ indexUid: z.string() }),
  json: ChatSettingsSchema,
  response: SummarizedTaskViewSchema,
})

export const deleteIndexesIndexUidSettingsChatHandler = defineHandler({
  param: z.object({ indexUid: z.string() }),
  json: ChatSettingsSchema,
  response: SummarizedTaskViewSchema,
})

export const getIndexesIndexUidSettingsDictionaryHandler = defineHandler({
  param: z.object({ indexUid: z.string() }),
  response: z.array(z.string()).refine((val) => new Set(val).size === val.length),
})

export const putIndexesIndexUidSettingsDictionaryHandler = defineHandler({
  param: z.object({ indexUid: z.string() }),
  json: z.array(z.string()).refine((val) => new Set(val).size === val.length),
  response: SummarizedTaskViewSchema,
})

export const deleteIndexesIndexUidSettingsDictionaryHandler = defineHandler({
  param: z.object({ indexUid: z.string() }),
  json: z.array(z.string()).refine((val) => new Set(val).size === val.length),
  response: SummarizedTaskViewSchema,
})

export const getIndexesIndexUidSettingsDisplayedAttributesHandler = defineHandler({
  param: z.object({ indexUid: z.string() }),
  response: z.array(z.string()),
})

export const putIndexesIndexUidSettingsDisplayedAttributesHandler = defineHandler({
  param: z.object({ indexUid: z.string() }),
  json: z.array(z.string()),
  response: SummarizedTaskViewSchema,
})

export const deleteIndexesIndexUidSettingsDisplayedAttributesHandler = defineHandler({
  param: z.object({ indexUid: z.string() }),
  json: z.array(z.string()),
  response: SummarizedTaskViewSchema,
})

export const getIndexesIndexUidSettingsDistinctAttributeHandler = defineHandler({
  param: z.object({ indexUid: z.string() }),
  response: z.string(),
})

export const putIndexesIndexUidSettingsDistinctAttributeHandler = defineHandler({
  param: z.object({ indexUid: z.string() }),
  response: SummarizedTaskViewSchema,
})

export const deleteIndexesIndexUidSettingsDistinctAttributeHandler = defineHandler({
  param: z.object({ indexUid: z.string() }),
  response: SummarizedTaskViewSchema,
})

export const getIndexesIndexUidSettingsEmbeddersHandler = defineHandler({
  param: z.object({ indexUid: z.string() }),
  response: z.record(z.string(), SettingEmbeddingSettingsSchema),
})

export const deleteIndexesIndexUidSettingsEmbeddersHandler = defineHandler({
  param: z.object({ indexUid: z.string() }),
  json: z.record(z.string(), SettingEmbeddingSettingsSchema),
  response: SummarizedTaskViewSchema,
})

export const patchIndexesIndexUidSettingsEmbeddersHandler = defineHandler({
  param: z.object({ indexUid: z.string() }),
  json: z.record(z.string(), SettingEmbeddingSettingsSchema),
  response: SummarizedTaskViewSchema,
})

export const getIndexesIndexUidSettingsFacetSearchHandler = defineHandler({
  param: z.object({ indexUid: z.string() }),
  response: z.boolean(),
})

export const putIndexesIndexUidSettingsFacetSearchHandler = defineHandler({
  param: z.object({ indexUid: z.string() }),
  response: SummarizedTaskViewSchema,
})

export const deleteIndexesIndexUidSettingsFacetSearchHandler = defineHandler({
  param: z.object({ indexUid: z.string() }),
  response: SummarizedTaskViewSchema,
})

export const getIndexesIndexUidSettingsFacetingHandler = defineHandler({
  param: z.object({ indexUid: z.string() }),
  response: FacetingSettingsSchema,
})

export const deleteIndexesIndexUidSettingsFacetingHandler = defineHandler({
  param: z.object({ indexUid: z.string() }),
  json: FacetingSettingsSchema,
  response: SummarizedTaskViewSchema,
})

export const patchIndexesIndexUidSettingsFacetingHandler = defineHandler({
  param: z.object({ indexUid: z.string() }),
  json: FacetingSettingsSchema,
  response: SummarizedTaskViewSchema,
})

export const getIndexesIndexUidSettingsFilterableAttributesHandler = defineHandler({
  param: z.object({ indexUid: z.string() }),
  response: z.array(FilterableAttributesRuleSchema),
})

export const putIndexesIndexUidSettingsFilterableAttributesHandler = defineHandler({
  param: z.object({ indexUid: z.string() }),
  json: z.array(FilterableAttributesRuleSchema),
  response: SummarizedTaskViewSchema,
})

export const deleteIndexesIndexUidSettingsFilterableAttributesHandler = defineHandler({
  param: z.object({ indexUid: z.string() }),
  json: z.array(FilterableAttributesRuleSchema),
  response: SummarizedTaskViewSchema,
})

export const getIndexesIndexUidSettingsLocalizedAttributesHandler = defineHandler({
  param: z.object({ indexUid: z.string() }),
  response: z.array(LocalizedAttributesRuleViewSchema),
})

export const putIndexesIndexUidSettingsLocalizedAttributesHandler = defineHandler({
  param: z.object({ indexUid: z.string() }),
  json: z.array(LocalizedAttributesRuleViewSchema),
  response: SummarizedTaskViewSchema,
})

export const deleteIndexesIndexUidSettingsLocalizedAttributesHandler = defineHandler({
  param: z.object({ indexUid: z.string() }),
  json: z.array(LocalizedAttributesRuleViewSchema),
  response: SummarizedTaskViewSchema,
})

export const getIndexesIndexUidSettingsNonSeparatorTokensHandler = defineHandler({
  param: z.object({ indexUid: z.string() }),
  response: z.array(z.string()).refine((val) => new Set(val).size === val.length),
})

export const putIndexesIndexUidSettingsNonSeparatorTokensHandler = defineHandler({
  param: z.object({ indexUid: z.string() }),
  json: z.array(z.string()).refine((val) => new Set(val).size === val.length),
  response: SummarizedTaskViewSchema,
})

export const deleteIndexesIndexUidSettingsNonSeparatorTokensHandler = defineHandler({
  param: z.object({ indexUid: z.string() }),
  json: z.array(z.string()).refine((val) => new Set(val).size === val.length),
  response: SummarizedTaskViewSchema,
})

export const getIndexesIndexUidSettingsPaginationHandler = defineHandler({
  param: z.object({ indexUid: z.string() }),
  response: PaginationSettingsSchema,
})

export const deleteIndexesIndexUidSettingsPaginationHandler = defineHandler({
  param: z.object({ indexUid: z.string() }),
  json: PaginationSettingsSchema,
  response: SummarizedTaskViewSchema,
})

export const patchIndexesIndexUidSettingsPaginationHandler = defineHandler({
  param: z.object({ indexUid: z.string() }),
  json: PaginationSettingsSchema,
  response: SummarizedTaskViewSchema,
})

export const getIndexesIndexUidSettingsPrefixSearchHandler = defineHandler({
  param: z.object({ indexUid: z.string() }),
  response: PrefixSearchSettingsSchema,
})

export const putIndexesIndexUidSettingsPrefixSearchHandler = defineHandler({
  param: z.object({ indexUid: z.string() }),
  json: PrefixSearchSettingsSchema,
  response: SummarizedTaskViewSchema,
})

export const deleteIndexesIndexUidSettingsPrefixSearchHandler = defineHandler({
  param: z.object({ indexUid: z.string() }),
  json: PrefixSearchSettingsSchema,
  response: SummarizedTaskViewSchema,
})

export const getIndexesIndexUidSettingsProximityPrecisionHandler = defineHandler({
  param: z.object({ indexUid: z.string() }),
  response: ProximityPrecisionViewSchema,
})

export const putIndexesIndexUidSettingsProximityPrecisionHandler = defineHandler({
  param: z.object({ indexUid: z.string() }),
  json: ProximityPrecisionViewSchema,
  response: SummarizedTaskViewSchema,
})

export const deleteIndexesIndexUidSettingsProximityPrecisionHandler = defineHandler({
  param: z.object({ indexUid: z.string() }),
  json: ProximityPrecisionViewSchema,
  response: SummarizedTaskViewSchema,
})

export const getIndexesIndexUidSettingsRankingRulesHandler = defineHandler({
  param: z.object({ indexUid: z.string() }),
  response: z.array(RankingRuleViewSchema),
})

export const putIndexesIndexUidSettingsRankingRulesHandler = defineHandler({
  param: z.object({ indexUid: z.string() }),
  json: z.array(RankingRuleViewSchema),
  response: SummarizedTaskViewSchema,
})

export const deleteIndexesIndexUidSettingsRankingRulesHandler = defineHandler({
  param: z.object({ indexUid: z.string() }),
  json: z.array(RankingRuleViewSchema),
  response: SummarizedTaskViewSchema,
})

export const getIndexesIndexUidSettingsSearchCutoffMsHandler = defineHandler({
  param: z.object({ indexUid: z.string() }),
  response: z.int().min(0),
})

export const putIndexesIndexUidSettingsSearchCutoffMsHandler = defineHandler({
  param: z.object({ indexUid: z.string() }),
  response: SummarizedTaskViewSchema,
})

export const deleteIndexesIndexUidSettingsSearchCutoffMsHandler = defineHandler({
  param: z.object({ indexUid: z.string() }),
  response: SummarizedTaskViewSchema,
})

export const getIndexesIndexUidSettingsSearchableAttributesHandler = defineHandler({
  param: z.object({ indexUid: z.string() }),
  response: z.array(z.string()),
})

export const putIndexesIndexUidSettingsSearchableAttributesHandler = defineHandler({
  param: z.object({ indexUid: z.string() }),
  json: z.array(z.string()),
  response: SummarizedTaskViewSchema,
})

export const deleteIndexesIndexUidSettingsSearchableAttributesHandler = defineHandler({
  param: z.object({ indexUid: z.string() }),
  json: z.array(z.string()),
  response: SummarizedTaskViewSchema,
})

export const getIndexesIndexUidSettingsSeparatorTokensHandler = defineHandler({
  param: z.object({ indexUid: z.string() }),
  response: z.array(z.string()).refine((val) => new Set(val).size === val.length),
})

export const putIndexesIndexUidSettingsSeparatorTokensHandler = defineHandler({
  param: z.object({ indexUid: z.string() }),
  json: z.array(z.string()).refine((val) => new Set(val).size === val.length),
  response: SummarizedTaskViewSchema,
})

export const deleteIndexesIndexUidSettingsSeparatorTokensHandler = defineHandler({
  param: z.object({ indexUid: z.string() }),
  json: z.array(z.string()).refine((val) => new Set(val).size === val.length),
  response: SummarizedTaskViewSchema,
})

export const getIndexesIndexUidSettingsSortableAttributesHandler = defineHandler({
  param: z.object({ indexUid: z.string() }),
  response: z.array(z.string()).refine((val) => new Set(val).size === val.length),
})

export const putIndexesIndexUidSettingsSortableAttributesHandler = defineHandler({
  param: z.object({ indexUid: z.string() }),
  json: z.array(z.string()).refine((val) => new Set(val).size === val.length),
  response: SummarizedTaskViewSchema,
})

export const deleteIndexesIndexUidSettingsSortableAttributesHandler = defineHandler({
  param: z.object({ indexUid: z.string() }),
  json: z.array(z.string()).refine((val) => new Set(val).size === val.length),
  response: SummarizedTaskViewSchema,
})

export const getIndexesIndexUidSettingsStopWordsHandler = defineHandler({
  param: z.object({ indexUid: z.string() }),
  response: z.array(z.string()).refine((val) => new Set(val).size === val.length),
})

export const putIndexesIndexUidSettingsStopWordsHandler = defineHandler({
  param: z.object({ indexUid: z.string() }),
  json: z.array(z.string()).refine((val) => new Set(val).size === val.length),
  response: SummarizedTaskViewSchema,
})

export const deleteIndexesIndexUidSettingsStopWordsHandler = defineHandler({
  param: z.object({ indexUid: z.string() }),
  json: z.array(z.string()).refine((val) => new Set(val).size === val.length),
  response: SummarizedTaskViewSchema,
})

export const getIndexesIndexUidSettingsSynonymsHandler = defineHandler({
  param: z.object({ indexUid: z.string() }),
  response: z.record(z.string(), z.array(z.string())),
})

export const putIndexesIndexUidSettingsSynonymsHandler = defineHandler({
  param: z.object({ indexUid: z.string() }),
  json: z.record(z.string(), z.array(z.string())),
  response: SummarizedTaskViewSchema,
})

export const deleteIndexesIndexUidSettingsSynonymsHandler = defineHandler({
  param: z.object({ indexUid: z.string() }),
  json: z.record(z.string(), z.array(z.string())),
  response: SummarizedTaskViewSchema,
})

export const getIndexesIndexUidSettingsTypoToleranceHandler = defineHandler({
  param: z.object({ indexUid: z.string() }),
  response: TypoSettingsSchema,
})

export const deleteIndexesIndexUidSettingsTypoToleranceHandler = defineHandler({
  param: z.object({ indexUid: z.string() }),
  json: TypoSettingsSchema,
  response: SummarizedTaskViewSchema,
})

export const patchIndexesIndexUidSettingsTypoToleranceHandler = defineHandler({
  param: z.object({ indexUid: z.string() }),
  json: TypoSettingsSchema,
  response: SummarizedTaskViewSchema,
})

export const getIndexesIndexUidSimilarHandler = defineHandler({
  param: z.object({ indexUid: z.string() }),
  query: z.object({
    id: z.string(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(20),
    attributes_to_retrieve: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
    retrieve_vectors: z.stringbool(),
    filter: z.string().exactOptional(),
    show_ranking_score: z.stringbool(),
    show_ranking_score_details: z.stringbool(),
    ranking_score_threshold: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      )
      .exactOptional(),
    embedder: z.string(),
  }),
  response: SimilarResultSchema,
})

export const postIndexesIndexUidSimilarHandler = defineHandler({
  param: z.object({ indexUid: z.string() }),
  json: SimilarQuerySchema,
  response: SimilarResultSchema,
})

export const getIndexesIndexUidStatsHandler = defineHandler({
  param: z.object({ indexUid: z.string() }),
  response: IndexStatsSchema,
})

export const getKeysHandler = defineHandler({
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(20),
  }),
  response: PaginationViewKeyViewSchema,
})

export const postKeysHandler = defineHandler({ json: CreateApiKeySchema, response: KeyViewSchema })

export const getKeysUidOrKeyHandler = defineHandler({
  param: z.object({ uidOrKey: z.string() }),
  response: KeyViewSchema,
})

export const deleteKeysUidOrKeyHandler = defineHandler({
  param: z.object({ uidOrKey: z.string() }),
})

export const patchKeysUidOrKeyHandler = defineHandler({
  param: z.object({ uidOrKey: z.string() }),
  json: PatchApiKeySchema,
  response: KeyViewSchema,
})

export const postLogsStderrHandler = defineHandler({ json: UpdateStderrLogsSchema })

export const postLogsStreamHandler = defineHandler({ json: GetLogsSchema, response: z.string() })

export const deleteLogsStreamHandler = defineHandler({})

export const getMetricsHandler = defineHandler({})

export const postMultiSearchHandler = defineHandler({
  json: FederatedSearchSchema,
  response: FederatedSearchResultSchema,
})

export const getNetworkHandler = defineHandler({ response: NetworkSchema })

export const patchNetworkHandler = defineHandler({ json: NetworkSchema, response: NetworkSchema })

export const postSnapshotsHandler = defineHandler({ response: SummarizedTaskViewSchema })

export const getStatsHandler = defineHandler({ response: StatsSchema })

export const postSwapIndexesHandler = defineHandler({
  json: z.array(SwapIndexesPayloadSchema),
  response: SummarizedTaskViewSchema,
})

export const getTasksHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(20)
      .exactOptional(),
    from: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    reverse: z.stringbool().exactOptional(),
    batchUids: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    uids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          ),
        ),
      )
      .exactOptional(),
    canceledBy: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          ),
        ),
      )
      .exactOptional(),
    types: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    statuses: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(StatusSchema),
      )
      .exactOptional(),
    indexUids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    afterEnqueuedAt: z.string().exactOptional(),
    beforeEnqueuedAt: z.string().exactOptional(),
    afterStartedAt: z.string().exactOptional(),
    beforeStartedAt: z.string().exactOptional(),
    afterFinishedAt: z.string().exactOptional(),
    beforeFinishedAt: z.string().exactOptional(),
  }),
  response: AllTasksSchema,
})

export const deleteTasksHandler = defineHandler({
  query: z.object({
    uids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          ),
        ),
      )
      .exactOptional(),
    batchUids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          ),
        ),
      )
      .exactOptional(),
    canceledBy: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          ),
        ),
      )
      .exactOptional(),
    types: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(KindSchema),
      )
      .exactOptional(),
    statuses: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(StatusSchema),
      )
      .exactOptional(),
    indexUids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    afterEnqueuedAt: z.string().exactOptional(),
    beforeEnqueuedAt: z.string().exactOptional(),
    afterStartedAt: z.string().exactOptional(),
    beforeStartedAt: z.string().exactOptional(),
    afterFinishedAt: z.string().exactOptional(),
    beforeFinishedAt: z.string().exactOptional(),
  }),
  response: SummarizedTaskViewSchema,
})

export const postTasksCancelHandler = defineHandler({
  query: z.object({
    uids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          ),
        ),
      )
      .exactOptional(),
    batchUids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          ),
        ),
      )
      .exactOptional(),
    canceledBy: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          ),
        ),
      )
      .exactOptional(),
    types: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(KindSchema),
      )
      .exactOptional(),
    statuses: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(StatusSchema),
      )
      .exactOptional(),
    indexUids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    afterEnqueuedAt: z.string().exactOptional(),
    beforeEnqueuedAt: z.string().exactOptional(),
    afterStartedAt: z.string().exactOptional(),
    beforeStartedAt: z.string().exactOptional(),
    afterFinishedAt: z.string().exactOptional(),
    beforeFinishedAt: z.string().exactOptional(),
  }),
  response: SummarizedTaskViewSchema,
})

export const getTasksTaskUidHandler = defineHandler({
  param: z.object({ taskUid: z.string() }),
  response: TaskViewSchema,
})

export const getVersionHandler = defineHandler({ response: VersionResponseSchema })
