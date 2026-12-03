import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ActionSchema = type.enumerated(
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
)

export type Action = typeof ActionSchema.infer

export const U32Schema = type('number.integer >= 0')

export type U32 = typeof U32Schema.infer

export const ProgressStepViewSchema = type({
  currentStep: 'string',
  finished: 'number.integer >= 0',
  total: 'number.integer >= 0',
})

export type ProgressStepView = typeof ProgressStepViewSchema.infer

export const ProgressViewSchema = type({
  steps: type(ProgressStepViewSchema).array(),
  percentage: type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
})

export type ProgressView = typeof ProgressViewSchema.infer

export const AttributePatternsSchema = type({ patterns: 'string[]' })

export type AttributePatterns = typeof AttributePatternsSchema.infer

export const FilterFeaturesSchema = type({
  'equality?': 'boolean',
  'comparison?': 'boolean',
  '+': 'reject',
})

export type FilterFeatures = typeof FilterFeaturesSchema.infer

export const FilterableAttributesFeaturesSchema = type({
  'facetSearch?': 'boolean',
  'filter?': FilterFeaturesSchema,
  '+': 'reject',
})

export type FilterableAttributesFeatures = typeof FilterableAttributesFeaturesSchema.infer

export const FilterableAttributesPatternsSchema = type({
  attributePatterns: AttributePatternsSchema,
  'features?': FilterableAttributesFeaturesSchema,
  '+': 'reject',
})

export type FilterableAttributesPatterns = typeof FilterableAttributesPatternsSchema.infer

export const FilterableAttributesRuleSchema = type('string').or(FilterableAttributesPatternsSchema)

export type FilterableAttributesRule = typeof FilterableAttributesRuleSchema.infer

export const MinWordSizeTyposSettingSchema = type({
  'oneTypo?': 'number.integer >= 0 | null',
  'twoTypos?': 'number.integer >= 0 | null',
  '+': 'reject',
})

export type MinWordSizeTyposSetting = typeof MinWordSizeTyposSettingSchema.infer

export const TypoSettingsSchema = type({
  'enabled?': 'boolean | null',
  'minWordSizeForTypos?': type('null').or(MinWordSizeTyposSettingSchema),
  'disableOnWords?': type(
    type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  ).or('null'),
  'disableOnAttributes?': type(
    type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  ).or('null'),
  'disableOnNumbers?': 'boolean | null',
  '+': 'reject',
})

export type TypoSettings = typeof TypoSettingsSchema.infer

export const FacetValuesSortSchema = type("'alpha' | 'count'")

export type FacetValuesSort = typeof FacetValuesSortSchema.infer

export const FacetingSettingsSchema = type({
  'maxValuesPerFacet?': 'number.integer >= 0 | null',
  'sortFacetValuesBy?': type(type({ '[string]': FacetValuesSortSchema })).or('null'),
  '+': 'reject',
})

export type FacetingSettings = typeof FacetingSettingsSchema.infer

export const PaginationSettingsSchema = type({
  'maxTotalHits?': 'number.integer >= 0 | null',
  '+': 'reject',
})

export type PaginationSettings = typeof PaginationSettingsSchema.infer

export const EmbedderSourceSchema = type(
  "'openAi' | 'huggingFace' | 'ollama' | 'userProvided' | 'rest' | 'composite'",
)

export type EmbedderSource = typeof EmbedderSourceSchema.infer

export const OverridePoolingSchema = type("'useModel' | 'forceCls' | 'forceMean'")

export type OverridePooling = typeof OverridePoolingSchema.infer

export const SubEmbeddingSettingsSchema = type({
  'source?': type('null').or(
    EmbedderSourceSchema.describe(
      'The source used to provide the embeddings.\n\nWhich embedder parameters are available and mandatory is determined by the value of this setting.\n\n# 🔄 Reindexing\n\n- 🏗️ Changing the value of this parameter always regenerates embeddings.\n\n# Defaults\n\n- Defaults to `openAi`',
    ),
  ),
  'model?': type('string | null').describe(
    'The name of the model to use.\n\n# Mandatory\n\n- This parameter is mandatory for source `ollama`\n\n# Availability\n\n- This parameter is available for sources `openAi`, `huggingFace`, `ollama`\n\n# 🔄 Reindexing\n\n- 🏗️ Changing the value of this parameter always regenerates embeddings.\n\n# Defaults\n\n- For source `openAi`, defaults to `text-embedding-3-small`\n- For source `huggingFace`, defaults to `BAAI/bge-base-en-v1.5`',
  ),
  'revision?': type('string | null').describe(
    'The revision (commit SHA1) of the model to use.\n\nIf unspecified, Meilisearch picks the latest revision of the model.\n\n# Availability\n\n- This parameter is available for source `huggingFace`\n\n# 🔄 Reindexing\n\n- 🏗️ Changing the value of this parameter always regenerates embeddings\n\n# Defaults\n\n- When `model` is set to default, defaults to `617ca489d9e86b49b8167676d8220688b99db36e`\n- Otherwise, defaults to `null`',
  ),
  'pooling?': type('null').or(
    OverridePoolingSchema.describe(
      'The pooling method to use.\n\n# Availability\n\n- This parameter is available for source `huggingFace`\n\n# 🔄 Reindexing\n\n- 🏗️ Changing the value of this parameter always regenerates embeddings\n\n# Defaults\n\n- Defaults to `useModel`\n\n# Compatibility Note\n\n- Embedders created before this parameter was available default to `forceMean` to preserve the existing behavior.',
    ),
  ),
  'apiKey?': type('string | null').describe(
    'The API key to pass to the remote embedder while making requests.\n\n# Availability\n\n- This parameter is available for source `openAi`, `ollama`, `rest`\n\n# 🔄 Reindexing\n\n- 🌱 Changing the value of this parameter never regenerates embeddings\n\n# Defaults\n\n- For source `openAi`, the key is read from `OPENAI_API_KEY`, then `MEILI_OPENAI_API_KEY`.\n- For other sources, no bearer token is sent if this parameter is not set.\n\n# Note\n\n- This setting is partially hidden when returned by the settings',
  ),
  'dimensions?': type('string | null').describe(
    'The expected dimensions of the embeddings produced by this embedder.\n\n# Mandatory\n\n- This parameter is mandatory for source `userProvided`\n\n# Availability\n\n- This parameter is available for source `openAi`, `ollama`, `rest`, `userProvided`\n\n# 🔄 Reindexing\n\n- 🏗️ When the source is `openAi`, changing the value of this parameter always regenerates embeddings\n- 🌱 For other sources, changing the value of this parameter never regenerates embeddings\n\n# Defaults\n\n- For source `openAi`, the dimensions is the maximum allowed by the model.\n- For sources `ollama` and `rest`, the dimensions are inferred by embedding a sample text.',
  ),
  'documentTemplate?': type('boolean | null').describe(
    'A liquid template used to render documents to a text that can be embedded.\n\nMeillisearch interpolates the template for each document and sends the resulting text to the embedder.\nThe embedder then generates document vectors based on this text.\n\n# Availability\n\n- This parameter is available for source `openAi`, `huggingFace`, `ollama` and `rest\n\n# 🔄 Reindexing\n\n- 🏗️ When modified, embeddings are regenerated for documents whose rendering through the template produces a different text.',
  ),
  'documentTemplateMaxBytes?': type('number.integer >= 0 | null').describe(
    'Rendered texts are truncated to this size.\n\n# Availability\n\n- This parameter is available for source `openAi`, `huggingFace`, `ollama` and `rest`\n\n# 🔄 Reindexing\n\n- 🏗️ When increased, embeddings are regenerated for documents whose rendering through the template produces a different text.\n- 🌱 When decreased, embeddings are never regenerated\n\n# Default\n\n- Defaults to 400',
  ),
  'url?': type('string | null').describe(
    'URL to reach the remote embedder.\n\n# Mandatory\n\n- This parameter is mandatory for source `rest`\n\n# Availability\n\n- This parameter is available for source `openAi`, `ollama` and `rest`\n\n# 🔄 Reindexing\n\n- 🌱 When modified for source `openAi`, embeddings are never regenerated\n- 🏗️ When modified for sources `ollama` and `rest`, embeddings are always regenerated',
  ),
  'request?': type('unknown').describe(
    'Template request to send to the remote embedder.\n\n# Mandatory\n\n- This parameter is mandatory for source `rest`\n\n# Availability\n\n- This parameter is available for source `rest`\n\n# 🔄 Reindexing\n\n- 🏗️ Changing the value of this parameter always regenerates embeddings',
  ),
  'response?': type('unknown').describe(
    'Template response indicating how to find the embeddings in the response from the remote embedder.\n\n# Mandatory\n\n- This parameter is mandatory for source `rest`\n\n# Availability\n\n- This parameter is available for source `rest`\n\n# 🔄 Reindexing\n\n- 🏗️ Changing the value of this parameter always regenerates embeddings',
  ),
  'headers?': type(type({ '[string]': 'string' }))
    .or('null')
    .describe(
      'Additional headers to send to the remote embedder.\n\n# Availability\n\n- This parameter is available for source `rest`\n\n# 🔄 Reindexing\n\n- 🌱 Changing the value of this parameter never regenerates embeddings',
    ),
  '+': 'reject',
})

export type SubEmbeddingSettings = typeof SubEmbeddingSettingsSchema.infer

export const DistributionShiftSchema = type({
  current_mean: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'Value where the results are "packed".\n\nSimilarity scores are translated so that they are packed around 0.5 instead',
    ),
  current_sigma: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'standard deviation of a similarity score.\n\nSet below 0.4 to make the results less packed around the mean, and above 0.4 to make them more packed.',
    ),
}).describe(
  'Describes the mean and sigma of distribution of embedding similarity in the embedding space.\n\nThe intended use is to make the similarity score more comparable to the regular ranking score.\nThis allows to correct effects where results are too "packed" around a certain value.',
)

export type DistributionShift = typeof DistributionShiftSchema.infer

export const SettingEmbeddingSettingsSchema = type({
  'inner?': type('null').or(
    type({
      'source?': type('null').or(
        EmbedderSourceSchema.describe(
          'The source used to provide the embeddings.\n\nWhich embedder parameters are available and mandatory is determined by the value of this setting.\n\n# 🔄 Reindexing\n\n- 🏗️ Changing the value of this parameter always regenerates embeddings.\n\n# Defaults\n\n- Defaults to `openAi`',
        ),
      ),
      'model?': type('string | null').describe(
        'The name of the model to use.\n\n# Mandatory\n\n- This parameter is mandatory for source `ollama`\n\n# Availability\n\n- This parameter is available for sources `openAi`, `huggingFace`, `ollama`\n\n# 🔄 Reindexing\n\n- 🏗️ Changing the value of this parameter always regenerates embeddings.\n\n# Defaults\n\n- For source `openAi`, defaults to `text-embedding-3-small`\n- For source `huggingFace`, defaults to `BAAI/bge-base-en-v1.5`',
      ),
      'revision?': type('string | null').describe(
        'The revision (commit SHA1) of the model to use.\n\nIf unspecified, Meilisearch picks the latest revision of the model.\n\n# Availability\n\n- This parameter is available for source `huggingFace`\n\n# 🔄 Reindexing\n\n- 🏗️ Changing the value of this parameter always regenerates embeddings\n\n# Defaults\n\n- When `model` is set to default, defaults to `617ca489d9e86b49b8167676d8220688b99db36e`\n- Otherwise, defaults to `null`',
      ),
      'pooling?': type('null').or(
        OverridePoolingSchema.describe(
          'The pooling method to use.\n\n# Availability\n\n- This parameter is available for source `huggingFace`\n\n# 🔄 Reindexing\n\n- 🏗️ Changing the value of this parameter always regenerates embeddings\n\n# Defaults\n\n- Defaults to `useModel`\n\n# Compatibility Note\n\n- Embedders created before this parameter was available default to `forceMean` to preserve the existing behavior.',
        ),
      ),
      'apiKey?': type('string | null').describe(
        'The API key to pass to the remote embedder while making requests.\n\n# Availability\n\n- This parameter is available for source `openAi`, `ollama`, `rest`\n\n# 🔄 Reindexing\n\n- 🌱 Changing the value of this parameter never regenerates embeddings\n\n# Defaults\n\n- For source `openAi`, the key is read from `OPENAI_API_KEY`, then `MEILI_OPENAI_API_KEY`.\n- For other sources, no bearer token is sent if this parameter is not set.\n\n# Note\n\n- This setting is partially hidden when returned by the settings',
      ),
      'dimensions?': type('string | null').describe(
        'The expected dimensions of the embeddings produced by this embedder.\n\n# Mandatory\n\n- This parameter is mandatory for source `userProvided`\n\n# Availability\n\n- This parameter is available for source `openAi`, `ollama`, `rest`, `userProvided`\n\n# 🔄 Reindexing\n\n- 🏗️ When the source is `openAi`, changing the value of this parameter always regenerates embeddings\n- 🌱 For other sources, changing the value of this parameter never regenerates embeddings\n\n# Defaults\n\n- For source `openAi`, the dimensions is the maximum allowed by the model.\n- For sources `ollama` and `rest`, the dimensions are inferred by embedding a sample text.',
      ),
      'binaryQuantized?': type('boolean | null').describe(
        'Whether to binary quantize the embeddings of this embedder.\n\nBinary quantized embeddings are smaller than regular embeddings, which improves\ndisk usage and retrieval speed, at the cost of relevancy.\n\n# Availability\n\n- This parameter is available for all embedders\n\n# 🔄 Reindexing\n\n- 🏗️ When set to `true`, embeddings are not regenerated, but they are binary quantized, which takes time.\n\n# Defaults\n\n- Defaults to `false`\n\n# Note\n\nAs binary quantization is a destructive operation, it is not possible to disable again this setting after\nfirst enabling it. If you are unsure of whether the performance-relevancy tradeoff is right for you,\nwe recommend to use this parameter on a test index first.',
      ),
      'documentTemplate?': type('boolean | null').describe(
        'A liquid template used to render documents to a text that can be embedded.\n\nMeillisearch interpolates the template for each document and sends the resulting text to the embedder.\nThe embedder then generates document vectors based on this text.\n\n# Availability\n\n- This parameter is available for source `openAi`, `huggingFace`, `ollama` and `rest\n\n# 🔄 Reindexing\n\n- 🏗️ When modified, embeddings are regenerated for documents whose rendering through the template produces a different text.',
      ),
      'documentTemplateMaxBytes?': type('number.integer >= 0 | null').describe(
        'Rendered texts are truncated to this size.\n\n# Availability\n\n- This parameter is available for source `openAi`, `huggingFace`, `ollama` and `rest`\n\n# 🔄 Reindexing\n\n- 🏗️ When increased, embeddings are regenerated for documents whose rendering through the template produces a different text.\n- 🌱 When decreased, embeddings are never regenerated\n\n# Default\n\n- Defaults to 400',
      ),
      'url?': type('string | null').describe(
        'URL to reach the remote embedder.\n\n# Mandatory\n\n- This parameter is mandatory for source `rest`\n\n# Availability\n\n- This parameter is available for source `openAi`, `ollama` and `rest`\n\n# 🔄 Reindexing\n\n- 🌱 When modified for source `openAi`, embeddings are never regenerated\n- 🏗️ When modified for sources `ollama` and `rest`, embeddings are always regenerated',
      ),
      'request?': type('unknown').describe(
        'Template request to send to the remote embedder.\n\n# Mandatory\n\n- This parameter is mandatory for source `rest`\n\n# Availability\n\n- This parameter is available for source `rest`\n\n# 🔄 Reindexing\n\n- 🏗️ Changing the value of this parameter always regenerates embeddings',
      ),
      'response?': type('unknown').describe(
        'Template response indicating how to find the embeddings in the response from the remote embedder.\n\n# Mandatory\n\n- This parameter is mandatory for source `rest`\n\n# Availability\n\n- This parameter is available for source `rest`\n\n# 🔄 Reindexing\n\n- 🏗️ Changing the value of this parameter always regenerates embeddings',
      ),
      'headers?': type(type({ '[string]': 'string' }))
        .or('null')
        .describe(
          'Additional headers to send to the remote embedder.\n\n# Availability\n\n- This parameter is available for source `rest`\n\n# 🔄 Reindexing\n\n- 🌱 Changing the value of this parameter never regenerates embeddings',
        ),
      'searchEmbedder?': type('null').or(SubEmbeddingSettingsSchema),
      'indexingEmbedder?': type('null').or(SubEmbeddingSettingsSchema),
      'distribution?': type('null').or(
        DistributionShiftSchema.describe(
          'Affine transformation applied to the semantic score to make it more comparable to the ranking score.\n\n# Availability\n\n- This parameter is available for all embedders\n\n# 🔄 Reindexing\n\n- 🌱 Changing the value of this parameter never regenerates embeddings',
        ),
      ),
      '+': 'reject',
    }),
  ),
}).describe(
  '"Technical" type that is required due to utoipa.\n\nWe did not find a way to implement [`utoipa::ToSchema`] for the [`Setting`] enum,\nbut most types can use the `value_type` macro parameter to workaround that issue.\n\nHowever that type is used in the settings route, including through the macro that auto-generate\nall the settings route, so we can\'t remap the `value_type`.',
)

export type SettingEmbeddingSettings = typeof SettingEmbeddingSettingsSchema.infer

export const LocaleSchema = type.enumerated(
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
)

export type Locale = typeof LocaleSchema.infer

export const LocalizedAttributesRuleViewSchema = type({
  attributePatterns: AttributePatternsSchema,
  locales: type(LocaleSchema).array(),
})

export type LocalizedAttributesRuleView = typeof LocalizedAttributesRuleViewSchema.infer

export const PrefixSearchSettingsSchema = type("'indexingTime' | 'disabled'")

export type PrefixSearchSettings = typeof PrefixSearchSettingsSchema.infer

export const HybridQuerySchema = type({
  'semanticRatio?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  embedder: 'string',
})

export type HybridQuery = typeof HybridQuerySchema.infer

export const MatchingStrategySchema = type("'last' | 'all' | 'frequency'").describe(
  'This is unfortunately a duplication of the struct in <meilisearch/src/search/mod.rs>.\nThe reason why it is duplicated is because milli cannot depend on meilisearch. It would be cyclic imports.',
)

export type MatchingStrategy = typeof MatchingStrategySchema.infer

export const RankingScoreThresholdSchema = type('number')

export type RankingScoreThreshold = typeof RankingScoreThresholdSchema.infer

export const ChatSearchParamsSchema = type({
  'hybrid?': type('null').or(HybridQuerySchema),
  'limit?': 'number.integer >= 0 | null',
  'sort?': 'string[] | null',
  'distinct?': 'string | null',
  'matchingStrategy?': type('null').or(MatchingStrategySchema),
  'attributesToSearchOn?': 'string[] | null',
  'rankingScoreThreshold?': type('null').or(RankingScoreThresholdSchema),
  '+': 'reject',
})

export type ChatSearchParams = typeof ChatSearchParamsSchema.infer

export const ChatSettingsSchema = type({
  'description?': 'string | null',
  'documentTemplate?': type('string | null').describe(
    'A liquid template used to render documents to a text that can be embedded.\n\nMeillisearch interpolates the template for each document and sends the resulting text to the embedder.\nThe embedder then generates document vectors based on this text.',
  ),
  'documentTemplateMaxBytes?': type('number.integer >= 0 | null').describe(
    'Rendered texts are truncated to this size. Defaults to 400.',
  ),
  'searchParameters?': type('null').or(
    ChatSearchParamsSchema.describe('The search parameters to use for the LLM.'),
  ),
  '+': 'reject',
})

export type ChatSettings = typeof ChatSettingsSchema.infer

export const SettingsUncheckedSchema = type({
  'displayedAttributes?': type('string[] | null').describe(
    'Fields displayed in the returned documents.',
  ),
  'searchableAttributes?': type('string[] | null').describe(
    'Fields in which to search for matching query words sorted by order of importance.',
  ),
  'filterableAttributes?': type(type(FilterableAttributesRuleSchema).array())
    .or('null')
    .describe(
      'Attributes to use for faceting and filtering. See [Filtering and Faceted Search](https://www.meilisearch.com/docs/learn/filtering_and_sorting/search_with_facet_filters).',
    ),
  'sortableAttributes?': type('string[] | null').describe(
    'Attributes to use when sorting search results.',
  ),
  'rankingRules?': type('string[] | null').describe(
    'List of ranking rules sorted by order of importance. The order is customizable.\n[A list of ordered built-in ranking rules](https://www.meilisearch.com/docs/learn/relevancy/relevancy).',
  ),
  'stopWords?': type('string[] | null').describe(
    'List of words ignored when present in search queries.',
  ),
  'nonSeparatorTokens?': type('string[] | null').describe(
    'List of characters not delimiting where one term begins and ends.',
  ),
  'separatorTokens?': type('string[] | null').describe(
    'List of characters delimiting where one term begins and ends.',
  ),
  'dictionary?': type('string[] | null').describe(
    'List of strings Meilisearch should parse as a single term.',
  ),
  'synonyms?': type(type({ '[string]': 'string[]' }))
    .or('null')
    .describe(
      'List of associated words treated similarly. A word associated to an array of word as synonyms.',
    ),
  'distinctAttribute?': type('string | null').describe(
    'Search returns documents with distinct (different) values of the given field.',
  ),
  'proximityPrecision?': type('string | null').describe(
    'Precision level when calculating the proximity ranking rule.',
  ),
  'typoTolerance?': type('null').or(
    TypoSettingsSchema.describe('Customize typo tolerance feature.'),
  ),
  'faceting?': type('null').or(FacetingSettingsSchema.describe('Faceting settings.')),
  'pagination?': type('null').or(PaginationSettingsSchema.describe('Pagination settings.')),
  'embedders?': type(type({ '[string]': SettingEmbeddingSettingsSchema }))
    .or('null')
    .describe('Embedder required for performing semantic search queries.'),
  'searchCutoffMs?': type('number.integer >= 0 | null').describe(
    'Maximum duration of a search query.',
  ),
  'localizedAttributes?': type(type(LocalizedAttributesRuleViewSchema).array()).or('null'),
  'facetSearch?': 'boolean | null',
  'prefixSearch?': type('null').or(PrefixSearchSettingsSchema),
  'chat?': type('null').or(ChatSettingsSchema.describe('Customize the chat prompting.')),
  '+': 'reject',
}).describe(
  'Holds all the settings for an index. `T` can either be `Checked` if they represents settings\nwhose validity is guaranteed, or `Unchecked` if they need to be validated. In the later case, a\ncall to `check` will return a `Settings<Checked>` from a `Settings<Unchecked>`.',
)

export type SettingsUnchecked = typeof SettingsUncheckedSchema.infer

export const IndexSwapSchema = type({ indexes: type(['string', 'string']) })

export type IndexSwap = typeof IndexSwapSchema.infer

export const DetailsViewSchema = type(
  type('null').or(
    SettingsUncheckedSchema.describe(
      '[Learn more about the settings in this guide](https://www.meilisearch.com/docs/reference/api/settings).',
    ),
  ),
).and(
  type({
    'receivedDocuments?': type('number.integer >= 0 | null').describe(
      'Number of documents received for documentAdditionOrUpdate task.',
    ),
    'indexedDocuments?': type('number.integer >= 0 | null').describe(
      'Number of documents finally indexed for documentAdditionOrUpdate task or a documentAdditionOrUpdate batch of tasks.',
    ),
    'editedDocuments?': type('number.integer >= 0 | null').describe(
      'Number of documents edited for editDocumentByFunction task.',
    ),
    'primaryKey?': type('string | null').describe(
      'Value for the primaryKey field encountered if any for indexCreation or indexUpdate task.',
    ),
    'providedIds?': type('number.integer >= 0 | null').describe(
      'Number of provided document ids for the documentDeletion task.',
    ),
    'deletedDocuments?': type('number.integer >= 0 | null').describe(
      'Number of documents finally deleted for documentDeletion and indexDeletion tasks.',
    ),
    'matchedTasks?': type('number.integer >= 0 | null').describe(
      'Number of tasks that match the request for taskCancelation or taskDeletion tasks.',
    ),
    'canceledTasks?': type('number.integer >= 0 | null').describe(
      'Number of tasks canceled for taskCancelation.',
    ),
    'deletedTasks?': type('number.integer >= 0 | null').describe(
      'Number of tasks deleted for taskDeletion.',
    ),
    'originalFilter?': type('string | null').describe(
      'Original filter query for taskCancelation or taskDeletion tasks.',
    ),
    'dumpUid?': type('string | null').describe(
      'Identifier generated for the dump for dumpCreation task.',
    ),
    'context?': type(type({})).or('null'),
    'function?': 'string | null',
    'swaps?': type(type(IndexSwapSchema).array()).or('null'),
    'upgradeFrom?': 'string | null',
    'upgradeTo?': 'string | null',
  }),
)

export type DetailsView = typeof DetailsViewSchema.infer

export const BatchStatsSchema = type({
  totalNbTasks: U32Schema,
  status: type({ '[string]': 'number.integer >= 0' }).narrow((data) =>
    Object.keys(data).every((key) =>
      ['enqueued', 'processing', 'succeeded', 'failed', 'canceled'].includes(key),
    ),
  ),
  types: type({ '[string]': 'number.integer >= 0' }).narrow((data) =>
    Object.keys(data).every((key) =>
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
  indexUids: type({ '[string]': 'number.integer >= 0' }),
  'progressTrace?': type({ '[string]': 'unknown' }),
  'writeChannelCongestion?': type(type({ '[string]': 'unknown' })).or('null'),
  'internalDatabaseSizes?': type({ '[string]': 'unknown' }),
})

export type BatchStats = typeof BatchStatsSchema.infer

export const BatchViewSchema = type({
  uid: U32Schema,
  'progress?': type('null').or(ProgressViewSchema),
  details: DetailsViewSchema,
  stats: BatchStatsSchema,
  'duration?': 'string | null',
  'startedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'finishedAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'batchStrategy?': 'string',
})

export type BatchView = typeof BatchViewSchema.infer

export const AllBatchesSchema = type({
  results: type(BatchViewSchema).array(),
  total: 'number.integer >= 0',
  limit: 'number.integer >= 0',
  'from?': 'number.integer >= 0 | null',
  'next?': 'number.integer >= 0 | null',
})

export type AllBatches = typeof AllBatchesSchema.infer

export const StatusSchema = type(
  "'enqueued' | 'processing' | 'succeeded' | 'failed' | 'canceled'",
).describe('The status of a task.')

export type Status = typeof StatusSchema.infer

export const KindSchema = type(
  "'documentAdditionOrUpdate' | 'documentEdition' | 'documentDeletion' | 'settingsUpdate' | 'indexCreation' | 'indexDeletion' | 'indexUpdate' | 'indexSwap' | 'taskCancelation' | 'taskDeletion' | 'dumpCreation' | 'snapshotCreation' | 'upgradeDatabase'",
).describe('The type of the task.')

export type Kind = typeof KindSchema.infer

export const CodeSchema = type.enumerated(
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
)

export type Code = typeof CodeSchema.infer

export const ErrorTypeSchema = type("'internal' | 'invalid_request' | 'auth' | 'system'")

export type ErrorType = typeof ErrorTypeSchema.infer

export const ResponseErrorSchema = type({
  message: type('string').describe('The error message.'),
  code: CodeSchema.describe('The error code.'),
  type: ErrorTypeSchema.describe('The error type.'),
  link: type('string').describe('A link to the documentation about this specific error.'),
})

export type ResponseError = typeof ResponseErrorSchema.infer

export const TaskViewSchema = type({
  uid: type('number.integer >= 0').describe('The unique sequential identifier of the task.'),
  'batchUid?': type('number.integer >= 0 | null').describe(
    'The unique identifier of the index where this task is operated.',
  ),
  'indexUid?': 'string | null',
  status: StatusSchema,
  type: KindSchema.describe('The type of the task.'),
  'canceledBy?': type('number.integer >= 0 | null').describe(
    'The uid of the task that performed the taskCancelation if the task has been canceled.',
  ),
  'details?': type('null').or(DetailsViewSchema),
  'error?': type('null').or(ResponseErrorSchema),
  'duration?': type('string | null').describe(
    'Total elasped time the engine was in processing state expressed as a `ISO-8601` duration format.',
  ),
  enqueuedAt: type('string').describe('An `RFC 3339` format for date/time/duration.'),
  'startedAt?': type('string').describe('An `RFC 3339` format for date/time/duration.'),
  'finishedAt?': type('string').describe('An `RFC 3339` format for date/time/duration.'),
})

export type TaskView = typeof TaskViewSchema.infer

export const AllTasksSchema = type({
  results: type(TaskViewSchema).array().describe('The list of tasks that matched the filter.'),
  total: type('number.integer >= 0').describe(
    'Total number of browsable results using offset/limit parameters for the given resource.',
  ),
  limit: type('number.integer >= 0').describe(
    'Limit given for the query. If limit is not provided as a query parameter, this parameter displays the default limit value.',
  ),
  'from?': type('number.integer >= 0 | null').describe('The first task uid returned.'),
  'next?': type('number.integer >= 0 | null').describe(
    'Represents the value to send in from to fetch the next slice of the results. The first item for the next slice starts at this exact number. When the returned value is null, it means that all the data have been browsed in the given order.',
  ),
})

export type AllTasks = typeof AllTasksSchema.infer

export const BTreeMapSchema = type({
  '[string]': type(
    type({
      start: 'number.integer >= 0',
      length: 'number.integer >= 0',
      'indices?': 'number.integer >= 0[] | null',
    }),
  ).array(),
})

export type BTreeMap = typeof BTreeMapSchema.infer

export const BrowseQuerySchema = type({
  offset: 'number.integer >= 0',
  limit: 'number.integer >= 0',
  'fields?': 'string[] | null',
  retrieveVectors: 'boolean',
  'ids?': 'string[] | null',
  'filter?': 'unknown',
})

export type BrowseQuery = typeof BrowseQuerySchema.infer

export const FacetStatsSchema = type({ min: 'number', max: 'number' })

export type FacetStats = typeof FacetStatsSchema.infer

export const ComputedFacetsSchema = type({
  distribution: type({ '[string]': type({ '[string]': 'number.integer >= 0' }) }),
  stats: type({ '[string]': FacetStatsSchema }),
})

export type ComputedFacets = typeof ComputedFacetsSchema.infer

export const CreateApiKeySchema = type({
  'description?': type('string | null').describe('A description for the key. `null` if empty.'),
  'name?': type('string | null').describe('A human-readable name for the key. `null` if empty.'),
  uid: type('string.uuid').describe(
    "A uuid v4 to identify the API Key. If not specified, it's generated by Meilisearch.",
  ),
  actions: type(ActionSchema)
    .array()
    .describe(
      'A list of actions permitted for the key. `["*"]` for all actions. The `*` character can be used as a wildcard when located at the last position. e.g. `documents.*` to authorize access on all documents endpoints.',
    ),
  indexes: type('string[]').describe(
    'A list of accessible indexes permitted for the key. `["*"]` for all indexes. The `*` character can be used as a wildcard when located at the last position. e.g. `products_*` to allow access to all indexes whose names start with `products_`.',
  ),
  'expiresAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'Represent the expiration date and time as RFC 3339 format. `null` equals to no expiration time.',
    ),
})

export type CreateApiKey = typeof CreateApiKeySchema.infer

export const DocumentDeletionByFilterSchema = type({ filter: 'unknown' })

export type DocumentDeletionByFilter = typeof DocumentDeletionByFilterSchema.infer

export const DocumentEditionByFunctionSchema = type({
  'filter?': type('unknown').describe('A string containing a RHAI function.'),
  'context?': type('unknown').describe('A string containing a filter expression.'),
  function: type('string').describe(
    'An object with data Meilisearch should make available for the editing function.',
  ),
})

export type DocumentEditionByFunction = typeof DocumentEditionByFunctionSchema.infer

export const FacetSearchQuerySchema = type({
  'facet_query?': 'string | null',
  facet_name: 'string',
  'q?': 'string | null',
  'vector?': type(
    type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)).array(),
  ).or('null'),
  'hybrid?': type('null').or(HybridQuerySchema),
  'filter?': 'unknown',
  matching_strategy: MatchingStrategySchema,
  'attributes_to_search_on?': 'string[] | null',
  'ranking_score_threshold?': type('null').or(RankingScoreThresholdSchema),
  'locales?': type(type(LocaleSchema).array()).or('null'),
  'exhaustive_facet_count?': 'boolean | null',
})

export type FacetSearchQuery = typeof FacetSearchQuerySchema.infer

export const FederatedFacetsSchema = type({ '[string]': ComputedFacetsSchema })

export type FederatedFacets = typeof FederatedFacetsSchema.infer

export const IndexUidSchema = type('string').describe(
  'An index uid is composed of only ascii alphanumeric characters, - and _, between 1 and 400\nbytes long',
)

export type IndexUid = typeof IndexUidSchema.infer

export const FederationOptionsSchema = type({
  weight: 'number',
  'remote?': 'string | null',
  'queryPosition?': 'number.integer >= 0 | null',
})

export type FederationOptions = typeof FederationOptionsSchema.infer

export const SearchQueryWithIndexSchema = type({
  indexUid: IndexUidSchema,
  'q?': 'string | null',
  'vector?': type(
    type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)).array(),
  ).or('null'),
  'hybrid?': type('null').or(HybridQuerySchema),
  'offset?': 'number.integer >= 0 | null',
  'limit?': 'number.integer >= 0 | null',
  'page?': 'number.integer >= 0 | null',
  'hitsPerPage?': 'number.integer >= 0 | null',
  'attributesToRetrieve?': type(
    type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  ).or('null'),
  retrieveVectors: 'boolean',
  'attributesToCrop?': 'string[] | null',
  cropLength: 'number.integer >= 0',
  'attributesToHighlight?': type(
    type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  ).or('null'),
  showRankingScore: 'boolean',
  showRankingScoreDetails: 'boolean',
  showMatchesPosition: 'boolean',
  'filter?': 'unknown',
  'sort?': 'string[] | null',
  'distinct?': 'string | null',
  'facets?': 'string[] | null',
  highlightPreTag: 'string',
  highlightPostTag: 'string',
  cropMarker: 'string',
  matchingStrategy: MatchingStrategySchema,
  'attributesToSearchOn?': 'string[] | null',
  'rankingScoreThreshold?': type('null').or(RankingScoreThresholdSchema),
  'locales?': type(type(LocaleSchema).array()).or('null'),
  'federationOptions?': type('null').or(FederationOptionsSchema),
}).describe('A `SearchQuery` + an index UID and optional FederationOptions.')

export type SearchQueryWithIndex = typeof SearchQueryWithIndexSchema.infer

export const MergeFacetsSchema = type({ 'maxValuesPerFacet?': 'number.integer >= 0 | null' })

export type MergeFacets = typeof MergeFacetsSchema.infer

export const FederationSchema = type({
  limit: 'number.integer >= 0',
  offset: 'number.integer >= 0',
  facetsByIndex: type({ '[string]': 'string[] | null' }),
  'mergeFacets?': type('null').or(MergeFacetsSchema),
})

export type Federation = typeof FederationSchema.infer

export const FederatedSearchSchema = type({
  queries: type(SearchQueryWithIndexSchema).array(),
  'federation?': type('null').or(FederationSchema),
})

export type FederatedSearch = typeof FederatedSearchSchema.infer

export const HitsInfoSchema = type(
  type({
    hitsPerPage: 'number.integer >= 0',
    page: 'number.integer >= 0',
    totalPages: 'number.integer >= 0',
    totalHits: 'number.integer >= 0',
  }),
).or(
  type({
    limit: 'number.integer >= 0',
    offset: 'number.integer >= 0',
    estimatedTotalHits: 'number.integer >= 0',
  }),
)

export type HitsInfo = typeof HitsInfoSchema.infer

export const SearchHitSchema = type({
  '_formatted?': 'unknown',
  '_matchesPosition?': type('null').or(BTreeMapSchema),
  '_rankingScore?': 'number | null',
  '_rankingScoreDetails?': type(type({ '[string]': 'unknown' })).or('null'),
}).narrow((data) =>
  Object.entries(data).every(
    ([key, value]) =>
      ['_formatted', '_matchesPosition', '_rankingScore', '_rankingScoreDetails'].includes(key) ||
      type('unknown').allows(value),
  ),
)

export type SearchHit = typeof SearchHitSchema.infer

export const FederatedSearchResultSchema = type(HitsInfoSchema).and(
  type({
    hits: type(SearchHitSchema).array(),
    processingTimeMs: 'number.integer >= 0',
    'semanticHitCount?': 'number.integer >= 0 | null',
    'facetDistribution?': type(
      type({ '[string]': type({ '[string]': 'number.integer >= 0' }) }),
    ).or('null'),
    'facetStats?': type(type({ '[string]': FacetStatsSchema })).or('null'),
    'facetsByIndex?': FederatedFacetsSchema,
    'remoteErrors?': type(type({ '[string]': ResponseErrorSchema })).or('null'),
  }),
)

export type FederatedSearchResult = typeof FederatedSearchResultSchema.infer

export const LogModeSchema = type("'human' | 'json' | 'profile'")

export type LogMode = typeof LogModeSchema.infer

export const GetLogsSchema = type({
  target: type('string').describe(
    'Lets you specify which parts of the code you want to inspect and is formatted like that: code_part=log_level,code_part=log_level\n- If the `code_part` is missing, then the `log_level` will be applied to everything.\n- If the `log_level` is missing, then the `code_part` will be selected in `info` log level.',
  ),
  mode: LogModeSchema.describe('Lets you customize the format of the logs.'),
  profileMemory: type('boolean').describe(
    'A boolean to indicate if you want to profile the memory as well. This is only useful while using the `profile` mode.\nBe cautious, though; it slows down the engine a lot.',
  ),
})

export type GetLogs = typeof GetLogsSchema.infer

export const HealthStatusSchema = type("'available'")

export type HealthStatus = typeof HealthStatusSchema.infer

export const HealthResponseSchema = type({
  status: HealthStatusSchema.describe('The status of the instance.'),
})

export type HealthResponse = typeof HealthResponseSchema.infer

export const IndexCreateRequestSchema = type({
  uid: IndexUidSchema.describe('The name of the index'),
  'primaryKey?': type('string | null').describe('The primary key of the index'),
})

export type IndexCreateRequest = typeof IndexCreateRequestSchema.infer

export const IndexStatsSchema = type({
  numberOfDocuments: type('number.integer >= 0').describe('Number of documents in the index'),
  rawDocumentDbSize: type('number.integer >= 0').describe(
    'Size of the documents database, in bytes.',
  ),
  avgDocumentSize: type('number.integer >= 0').describe(
    'Average size of a document in the documents database.',
  ),
  isIndexing: type('boolean').describe('Whether or not the index is currently ingesting document'),
  'numberOfEmbeddings?': type('number.integer >= 0 | null').describe(
    'Number of embeddings in the index',
  ),
  'numberOfEmbeddedDocuments?': type('number.integer >= 0 | null').describe(
    'Number of embedded documents in the index',
  ),
  fieldDistribution: type({ '[string]': 'number.integer >= 0' }).describe(
    'Association of every field name with the number of times it occurs in the documents.',
  ),
}).describe('Stats of an `Index`, as known to the `stats` route.')

export type IndexStats = typeof IndexStatsSchema.infer

export const IndexViewSchema = type({
  uid: type('string').describe('Unique identifier for the index'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('An `RFC 3339` format for date/time/duration.'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('An `RFC 3339` format for date/time/duration.'),
  'primaryKey?': type('string | null').describe('Custom primaryKey for documents'),
})

export type IndexView = typeof IndexViewSchema.infer

export const KeyViewSchema = type({
  'name?': type('string | null').describe('The name of the API Key if any'),
  'description?': type('string | null').describe('The description of the API Key if any'),
  key: type('string').describe('The actual API Key you can send to Meilisearch'),
  uid: type('string.uuid').describe(
    'The `Uuid` specified while creating the key or autogenerated by Meilisearch.',
  ),
  actions: type(ActionSchema).array().describe('The actions accessible with this key.'),
  indexes: type('string[]').describe('The indexes accessible with this key.'),
  'expiresAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The expiration date of the key. Once this timestamp is exceeded the key is not deleted but cannot be used anymore.',
    ),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date of creation of this API Key.'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date of the last update made on this key.'),
})

export type KeyView = typeof KeyViewSchema.infer

export const RemoteSchema = type({ 'url?': 'string | null', 'searchApiKey?': 'string | null' })

export type Remote = typeof RemoteSchema.infer

export const NetworkSchema = type({
  'remotes?': type(type({ '[string]': RemoteSchema })).or('null'),
  'self?': 'string | null',
})

export type Network = typeof NetworkSchema.infer

export const PaginationViewIndexViewSchema = type({
  results: type(
    type({
      uid: type('string').describe('Unique identifier for the index'),
      createdAt: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('An `RFC 3339` format for date/time/duration.'),
      updatedAt: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('An `RFC 3339` format for date/time/duration.'),
      'primaryKey?': type('string | null').describe('Custom primaryKey for documents'),
    }),
  ).array(),
  offset: 'number.integer >= 0',
  limit: 'number.integer >= 0',
  total: 'number.integer >= 0',
})

export type PaginationViewIndexView = typeof PaginationViewIndexViewSchema.infer

export const PaginationViewKeyViewSchema = type({
  results: type(
    type({
      'name?': type('string | null').describe('The name of the API Key if any'),
      'description?': type('string | null').describe('The description of the API Key if any'),
      key: type('string').describe('The actual API Key you can send to Meilisearch'),
      uid: type('string.uuid').describe(
        'The `Uuid` specified while creating the key or autogenerated by Meilisearch.',
      ),
      actions: type(ActionSchema).array().describe('The actions accessible with this key.'),
      indexes: type('string[]').describe('The indexes accessible with this key.'),
      'expiresAt?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe(
          'The expiration date of the key. Once this timestamp is exceeded the key is not deleted but cannot be used anymore.',
        ),
      createdAt: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The date of creation of this API Key.'),
      updatedAt: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The date of the last update made on this key.'),
    }),
  ).array(),
  offset: 'number.integer >= 0',
  limit: 'number.integer >= 0',
  total: 'number.integer >= 0',
})

export type PaginationViewKeyView = typeof PaginationViewKeyViewSchema.infer

export const PaginationViewValueSchema = type({
  results: 'unknown[]',
  offset: 'number.integer >= 0',
  limit: 'number.integer >= 0',
  total: 'number.integer >= 0',
})

export type PaginationViewValue = typeof PaginationViewValueSchema.infer

export const PatchApiKeySchema = type({ 'description?': 'string | null', 'name?': 'string | null' })

export type PatchApiKey = typeof PatchApiKeySchema.infer

export const ProximityPrecisionViewSchema = type("'byWord' | 'byAttribute'")

export type ProximityPrecisionView = typeof ProximityPrecisionViewSchema.infer

export const RankingRuleViewSchema = type(
  type(
    type(
      type(
        type(
          type(
            type(
              type("'Words'").describe(
                'Sorted by decreasing number of matched query terms.\nQuery words at the front of an attribute is considered better than if it was at the back.',
              ),
            ).or(type("'Typo'").describe('Sorted by increasing number of typos.')),
          ).or(
            type("'Proximity'").describe(
              'Sorted by increasing distance between matched query terms.',
            ),
          ),
        ).or(
          type("'Attribute'").describe(
            'Documents with quey words contained in more important\nattributes are considered better.',
          ),
        ),
      ).or(
        type("'Sort'").describe(
          'Dynamically sort at query time the documents. None, one or multiple Asc/Desc sortable\nattributes can be used in place of this criterion at query time.',
        ),
      ),
    ).or(
      type("'Exactness'").describe(
        'Sorted by the similarity of the matched words with the query words.',
      ),
    ),
  ).or(
    type({
      Asc: type('string').describe('Sorted by the increasing value of the field specified.'),
    }).describe('Sorted by the increasing value of the field specified.'),
  ),
).or(
  type({
    Desc: type('string').describe('Sorted by the decreasing value of the field specified.'),
  }).describe('Sorted by the decreasing value of the field specified.'),
)

export type RankingRuleView = typeof RankingRuleViewSchema.infer

export const RuntimeTogglableFeaturesSchema = type({
  'metrics?': 'boolean | null',
  'logsRoute?': 'boolean | null',
  'editDocumentsByFunction?': 'boolean | null',
  'containsFilter?': 'boolean | null',
  'network?': 'boolean | null',
  'getTaskDocumentsRoute?': 'boolean | null',
  'compositeEmbedders?': 'boolean | null',
  'chatCompletions?': 'boolean | null',
})

export type RuntimeTogglableFeatures = typeof RuntimeTogglableFeaturesSchema.infer

export const SearchQuerySchema = type({
  'q?': 'string | null',
  'vector?': type(
    type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)).array(),
  ).or('null'),
  'hybrid?': type('null').or(HybridQuerySchema),
  offset: 'number.integer >= 0',
  limit: 'number.integer >= 0',
  'page?': 'number.integer >= 0 | null',
  'hits_per_page?': 'number.integer >= 0 | null',
  'attributes_to_retrieve?': type(
    type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  ).or('null'),
  retrieve_vectors: 'boolean',
  'attributes_to_crop?': 'string[] | null',
  crop_length: 'number.integer >= 0',
  'attributes_to_highlight?': type(
    type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  ).or('null'),
  show_matches_position: 'boolean',
  show_ranking_score: 'boolean',
  show_ranking_score_details: 'boolean',
  'filter?': 'unknown',
  'sort?': 'string[] | null',
  'distinct?': 'string | null',
  'facets?': 'string[] | null',
  highlight_pre_tag: 'string',
  highlight_post_tag: 'string',
  crop_marker: 'string',
  matching_strategy: MatchingStrategySchema,
  'attributes_to_search_on?': 'string[] | null',
  'ranking_score_threshold?': type('null').or(RankingScoreThresholdSchema),
  'locales?': type(type(LocaleSchema).array()).or('null'),
})

export type SearchQuery = typeof SearchQuerySchema.infer

export const SearchResultSchema = type(HitsInfoSchema).and(
  type({
    hits: type(SearchHitSchema).array(),
    query: 'string',
    processingTimeMs: 'number.integer >= 0',
    'facetDistribution?': type(type({ '[string]': 'unknown' })).or('null'),
    'facetStats?': type(type({ '[string]': FacetStatsSchema })).or('null'),
    'semanticHitCount?': 'number.integer >= 0 | null',
  }),
)

export type SearchResult = typeof SearchResultSchema.infer

export const SearchResultWithIndexSchema = type(SearchResultSchema).and(
  type({ indexUid: 'string' }),
)

export type SearchResultWithIndex = typeof SearchResultWithIndexSchema.infer

export const SearchResultsSchema = type({ results: type(SearchResultWithIndexSchema).array() })

export type SearchResults = typeof SearchResultsSchema.infer

export const SettingsCheckedSchema = type({
  'displayedAttributes?': type('string[] | null').describe(
    'Fields displayed in the returned documents.',
  ),
  'searchableAttributes?': type('string[] | null').describe(
    'Fields in which to search for matching query words sorted by order of importance.',
  ),
  'filterableAttributes?': type(type(FilterableAttributesRuleSchema).array())
    .or('null')
    .describe(
      'Attributes to use for faceting and filtering. See [Filtering and Faceted Search](https://www.meilisearch.com/docs/learn/filtering_and_sorting/search_with_facet_filters).',
    ),
  'sortableAttributes?': type('string[] | null').describe(
    'Attributes to use when sorting search results.',
  ),
  'rankingRules?': type('string[] | null').describe(
    'List of ranking rules sorted by order of importance. The order is customizable.\n[A list of ordered built-in ranking rules](https://www.meilisearch.com/docs/learn/relevancy/relevancy).',
  ),
  'stopWords?': type('string[] | null').describe(
    'List of words ignored when present in search queries.',
  ),
  'nonSeparatorTokens?': type('string[] | null').describe(
    'List of characters not delimiting where one term begins and ends.',
  ),
  'separatorTokens?': type('string[] | null').describe(
    'List of characters delimiting where one term begins and ends.',
  ),
  'dictionary?': type('string[] | null').describe(
    'List of strings Meilisearch should parse as a single term.',
  ),
  'synonyms?': type(type({ '[string]': 'string[]' }))
    .or('null')
    .describe(
      'List of associated words treated similarly. A word associated to an array of word as synonyms.',
    ),
  'distinctAttribute?': type('string | null').describe(
    'Search returns documents with distinct (different) values of the given field.',
  ),
  'proximityPrecision?': type('string | null').describe(
    'Precision level when calculating the proximity ranking rule.',
  ),
  'typoTolerance?': type('null').or(
    TypoSettingsSchema.describe('Customize typo tolerance feature.'),
  ),
  'faceting?': type('null').or(FacetingSettingsSchema.describe('Faceting settings.')),
  'pagination?': type('null').or(PaginationSettingsSchema.describe('Pagination settings.')),
  'embedders?': type(type({ '[string]': SettingEmbeddingSettingsSchema }))
    .or('null')
    .describe('Embedder required for performing semantic search queries.'),
  'searchCutoffMs?': type('number.integer >= 0 | null').describe(
    'Maximum duration of a search query.',
  ),
  'localizedAttributes?': type(type(LocalizedAttributesRuleViewSchema).array()).or('null'),
  'facetSearch?': 'boolean | null',
  'prefixSearch?': type('null').or(PrefixSearchSettingsSchema),
  'chat?': type('null').or(ChatSettingsSchema.describe('Customize the chat prompting.')),
  '+': 'reject',
}).describe(
  'Holds all the settings for an index. `T` can either be `Checked` if they represents settings\nwhose validity is guaranteed, or `Unchecked` if they need to be validated. In the later case, a\ncall to `check` will return a `Settings<Checked>` from a `Settings<Unchecked>`.',
)

export type SettingsChecked = typeof SettingsCheckedSchema.infer

export const SimilarQuerySchema = type({
  id: 'string',
  offset: 'number.integer >= 0',
  limit: 'number.integer >= 0',
  'filter?': 'unknown',
  embedder: 'string',
  'attributes_to_retrieve?': type(
    type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  ).or('null'),
  retrieve_vectors: 'boolean',
  show_ranking_score: 'boolean',
  show_ranking_score_details: 'boolean',
  ranking_score_threshold: 'number',
})

export type SimilarQuery = typeof SimilarQuerySchema.infer

export const SimilarResultSchema = type(HitsInfoSchema).and(
  type({
    hits: type(SearchHitSchema).array(),
    id: 'string',
    processingTimeMs: 'number.integer >= 0',
  }),
)

export type SimilarResult = typeof SimilarResultSchema.infer

export const StatsSchema = type({
  databaseSize: type('number.integer >= 0').describe(
    'The disk space used by the database, in bytes.',
  ),
  usedDatabaseSize: type('number.integer >= 0').describe('The size of the database, in bytes.'),
  'lastUpdate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The date of the last update in the RFC 3339 formats. Can be `null` if no update has ever been processed.',
    ),
  indexes: type({ '[string]': IndexStatsSchema }).describe(
    'The stats of every individual index your API key lets you access.',
  ),
})

export type Stats = typeof StatsSchema.infer

export const SummarizedTaskViewSchema = type({
  taskUid: type('number.integer >= 0').describe('The task unique identifier.'),
  'indexUid?': type('string | null').describe(
    'The index affected by this task. May be `null` if the task is not linked to any index.',
  ),
  status: StatusSchema.describe('The status of the task.'),
  type: KindSchema.describe('The type of the task.'),
  enqueuedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date on which the task was enqueued.'),
})

export type SummarizedTaskView = typeof SummarizedTaskViewSchema.infer

export const SwapIndexesPayloadSchema = type({
  indexes: type(IndexUidSchema).array().describe('Array of the two indexUids to be swapped'),
})

export type SwapIndexesPayload = typeof SwapIndexesPayloadSchema.infer

export const UncheckedSchema = type('unknown')

export type Unchecked = typeof UncheckedSchema.infer

export const UpdateIndexRequestSchema = type({
  'primaryKey?': type('string | null').describe('The new primary key of the index'),
})

export type UpdateIndexRequest = typeof UpdateIndexRequestSchema.infer

export const UpdateStderrLogsSchema = type({
  target: type('string').describe(
    'Lets you specify which parts of the code you want to inspect and is formatted like that: code_part=log_level,code_part=log_level\n- If the `code_part` is missing, then the `log_level` will be applied to everything.\n- If the `log_level` is missing, then the `code_part` will be selected in `info` log level.',
  ),
})

export type UpdateStderrLogs = typeof UpdateStderrLogsSchema.infer

export const VersionResponseSchema = type({
  commitSha: type('string').describe('The commit used to compile this build of Meilisearch.'),
  commitDate: type('string').describe('The date of this build.'),
  pkgVersion: type('string').describe('The version of Meilisearch.'),
})

export type VersionResponse = typeof VersionResponseSchema.infer

export const BearerSecurityScheme = {
  type: 'http',
  scheme: 'bearer',
  bearerFormat: 'Uuidv4, string or JWT',
  description:
    'An API key is a token that you provide when making API calls. Include the token in a header parameter called `Authorization`.\nExample: `Authorization: Bearer 8fece4405662dd830e4cb265e7e047aab2e79672a760a12712d2a263c9003509`',
}

export const getBatchesHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'from?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'reverse?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'batchUids?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'uids?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 0'),
        ).array(),
      ),
      'canceledBy?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 0'),
        ).array(),
      ),
      'types?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'statuses?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(StatusSchema).array(),
      ),
      'indexUids?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'afterEnqueuedAt?': 'string',
      'beforeEnqueuedAt?': 'string',
      'afterStartedAt?': 'string',
      'beforeStartedAt?': 'string',
      'afterFinishedAt?': 'string',
      'beforeFinishedAt?': 'string',
    })['~standard'],
  },
  response: { '~standard': AllBatchesSchema['~standard'] },
})

export const getBatchesBatchUidHandler = defineHandler({
  param: { '~standard': type({ batchUid: 'string' })['~standard'] },
  response: { '~standard': BatchViewSchema['~standard'] },
})

export const postDumpsHandler = defineHandler({
  response: { '~standard': SummarizedTaskViewSchema['~standard'] },
})

export const getExperimentalFeaturesHandler = defineHandler({
  response: { '~standard': RuntimeTogglableFeaturesSchema['~standard'] },
})

export const patchExperimentalFeaturesHandler = defineHandler({
  response: { '~standard': RuntimeTogglableFeaturesSchema['~standard'] },
})

export const getHealthHandler = defineHandler({
  response: { '~standard': HealthResponseSchema['~standard'] },
})

export const getIndexesHandler = defineHandler({
  query: {
    '~standard': type({
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
    })['~standard'],
  },
  response: { '~standard': PaginationViewIndexViewSchema['~standard'] },
})

export const postIndexesHandler = defineHandler({
  json: { '~standard': IndexCreateRequestSchema['~standard'] },
  response: { '~standard': SummarizedTaskViewSchema['~standard'] },
})

export const getIndexesIndexUidHandler = defineHandler({
  param: { '~standard': type({ indexUid: 'string' })['~standard'] },
  response: { '~standard': IndexViewSchema['~standard'] },
})

export const deleteIndexesIndexUidHandler = defineHandler({
  param: { '~standard': type({ indexUid: 'string' })['~standard'] },
  response: { '~standard': SummarizedTaskViewSchema['~standard'] },
})

export const patchIndexesIndexUidHandler = defineHandler({
  param: { '~standard': type({ indexUid: 'string' })['~standard'] },
  json: { '~standard': UpdateIndexRequestSchema['~standard'] },
  response: { '~standard': SummarizedTaskViewSchema['~standard'] },
})

export const postIndexesIndexUidDeleteBatchHandler = defineHandler({
  param: { '~standard': type({ indexUid: 'string' })['~standard'] },
  json: { '~standard': type('unknown[]')['~standard'] },
  response: { '~standard': SummarizedTaskViewSchema['~standard'] },
})

export const getIndexesIndexUidDocumentsHandler = defineHandler({
  param: { '~standard': type({ indexUid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'retrieveVectors?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'ids?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'filter?': 'string',
    })['~standard'],
  },
  response: { '~standard': PaginationViewValueSchema['~standard'] },
})

export const putIndexesIndexUidDocumentsHandler = defineHandler({
  param: { '~standard': type({ indexUid: 'string' })['~standard'] },
  query: { '~standard': type({ 'primaryKey?': 'string', csvDelimiter: 'string' })['~standard'] },
  json: { '~standard': type('unknown')['~standard'] },
  response: { '~standard': SummarizedTaskViewSchema['~standard'] },
})

export const postIndexesIndexUidDocumentsHandler = defineHandler({
  param: { '~standard': type({ indexUid: 'string' })['~standard'] },
  query: { '~standard': type({ 'primaryKey?': 'string', csvDelimiter: 'string' })['~standard'] },
  json: { '~standard': type('unknown')['~standard'] },
  response: { '~standard': SummarizedTaskViewSchema['~standard'] },
})

export const deleteIndexesIndexUidDocumentsHandler = defineHandler({
  param: { '~standard': type({ indexUid: 'string' })['~standard'] },
  response: { '~standard': SummarizedTaskViewSchema['~standard'] },
})

export const postIndexesIndexUidDocumentsDeleteHandler = defineHandler({
  param: { '~standard': type({ indexUid: 'string' })['~standard'] },
  json: { '~standard': DocumentDeletionByFilterSchema['~standard'] },
  response: { '~standard': SummarizedTaskViewSchema['~standard'] },
})

export const postIndexesIndexUidDocumentsEditHandler = defineHandler({
  param: { '~standard': type({ indexUid: 'string' })['~standard'] },
  json: { '~standard': DocumentEditionByFunctionSchema['~standard'] },
  response: { '~standard': SummarizedTaskViewSchema['~standard'] },
})

export const postIndexesIndexUidDocumentsFetchHandler = defineHandler({
  param: { '~standard': type({ indexUid: 'string' })['~standard'] },
  json: { '~standard': BrowseQuerySchema['~standard'] },
  response: { '~standard': PaginationViewValueSchema['~standard'] },
})

export const getIndexesIndexUidDocumentsDocumentIdHandler = defineHandler({
  param: { '~standard': type({ indexUid: 'string', documentId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'retrieveVectors?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type('unknown')['~standard'] },
})

export const deleteIndexesIndexUidDocumentsDocumentIdHandler = defineHandler({
  param: { '~standard': type({ indexUid: 'string', documentId: 'string' })['~standard'] },
  response: { '~standard': SummarizedTaskViewSchema['~standard'] },
})

export const postIndexesIndexUidFacetSearchHandler = defineHandler({
  param: { '~standard': type({ indexUid: 'string' })['~standard'] },
  json: { '~standard': FacetSearchQuerySchema['~standard'] },
  response: { '~standard': SearchResultSchema['~standard'] },
})

export const getIndexesIndexUidSearchHandler = defineHandler({
  param: { '~standard': type({ indexUid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'q?': 'string',
      vector: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                ? Number(data)
                : Number.NaN
              return Number.isFinite(value) ? value : ctx.error('a number')
            })
            .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        ).array(),
      ),
      offset: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      limit: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'hitsPerPage?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      attributesToRetrieve: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      retrieveVectors: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      attributesToCrop: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      cropLength: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      attributesToHighlight: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'filter?': 'string',
      'sort?': 'string',
      'distinct?': 'string',
      showMatchesPosition: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      showRankingScore: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      showRankingScoreDetails: type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      facets: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      highlightPreTag: 'string',
      highlightPostTag: 'string',
      cropMarker: 'string',
      matchingStrategy: MatchingStrategySchema,
      attributesToSearchOn: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'hybridEmbedder?': 'string',
      hybridSemanticRatio: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      rankingScoreThreshold: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      locales: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(LocaleSchema).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': SearchResultSchema['~standard'] },
})

export const postIndexesIndexUidSearchHandler = defineHandler({
  param: { '~standard': type({ indexUid: 'string' })['~standard'] },
  json: { '~standard': SearchQuerySchema['~standard'] },
  response: { '~standard': SearchResultSchema['~standard'] },
})

export const getIndexesIndexUidSettingsHandler = defineHandler({
  param: { '~standard': type({ indexUid: 'string' })['~standard'] },
  response: { '~standard': SettingsUncheckedSchema['~standard'] },
})

export const deleteIndexesIndexUidSettingsHandler = defineHandler({
  param: { '~standard': type({ indexUid: 'string' })['~standard'] },
  response: { '~standard': SummarizedTaskViewSchema['~standard'] },
})

export const patchIndexesIndexUidSettingsHandler = defineHandler({
  param: { '~standard': type({ indexUid: 'string' })['~standard'] },
  json: { '~standard': SettingsUncheckedSchema['~standard'] },
  response: { '~standard': SummarizedTaskViewSchema['~standard'] },
})

export const getIndexesIndexUidSettingsChatHandler = defineHandler({
  param: { '~standard': type({ indexUid: 'string' })['~standard'] },
  response: { '~standard': ChatSettingsSchema['~standard'] },
})

export const putIndexesIndexUidSettingsChatHandler = defineHandler({
  param: { '~standard': type({ indexUid: 'string' })['~standard'] },
  json: { '~standard': ChatSettingsSchema['~standard'] },
  response: { '~standard': SummarizedTaskViewSchema['~standard'] },
})

export const deleteIndexesIndexUidSettingsChatHandler = defineHandler({
  param: { '~standard': type({ indexUid: 'string' })['~standard'] },
  json: { '~standard': ChatSettingsSchema['~standard'] },
  response: { '~standard': SummarizedTaskViewSchema['~standard'] },
})

export const getIndexesIndexUidSettingsDictionaryHandler = defineHandler({
  param: { '~standard': type({ indexUid: 'string' })['~standard'] },
  response: {
    '~standard': type('string[]').narrow(
      (data: unknown[], ctx) => new Set(data).size === data.length,
    )['~standard'],
  },
})

export const putIndexesIndexUidSettingsDictionaryHandler = defineHandler({
  param: { '~standard': type({ indexUid: 'string' })['~standard'] },
  json: {
    '~standard': type('string[]').narrow(
      (data: unknown[], ctx) => new Set(data).size === data.length,
    )['~standard'],
  },
  response: { '~standard': SummarizedTaskViewSchema['~standard'] },
})

export const deleteIndexesIndexUidSettingsDictionaryHandler = defineHandler({
  param: { '~standard': type({ indexUid: 'string' })['~standard'] },
  json: {
    '~standard': type('string[]').narrow(
      (data: unknown[], ctx) => new Set(data).size === data.length,
    )['~standard'],
  },
  response: { '~standard': SummarizedTaskViewSchema['~standard'] },
})

export const getIndexesIndexUidSettingsDisplayedAttributesHandler = defineHandler({
  param: { '~standard': type({ indexUid: 'string' })['~standard'] },
  response: { '~standard': type('string[]')['~standard'] },
})

export const putIndexesIndexUidSettingsDisplayedAttributesHandler = defineHandler({
  param: { '~standard': type({ indexUid: 'string' })['~standard'] },
  json: { '~standard': type('string[]')['~standard'] },
  response: { '~standard': SummarizedTaskViewSchema['~standard'] },
})

export const deleteIndexesIndexUidSettingsDisplayedAttributesHandler = defineHandler({
  param: { '~standard': type({ indexUid: 'string' })['~standard'] },
  json: { '~standard': type('string[]')['~standard'] },
  response: { '~standard': SummarizedTaskViewSchema['~standard'] },
})

export const getIndexesIndexUidSettingsDistinctAttributeHandler = defineHandler({
  param: { '~standard': type({ indexUid: 'string' })['~standard'] },
  response: { '~standard': type('string')['~standard'] },
})

export const putIndexesIndexUidSettingsDistinctAttributeHandler = defineHandler({
  param: { '~standard': type({ indexUid: 'string' })['~standard'] },
  response: { '~standard': SummarizedTaskViewSchema['~standard'] },
})

export const deleteIndexesIndexUidSettingsDistinctAttributeHandler = defineHandler({
  param: { '~standard': type({ indexUid: 'string' })['~standard'] },
  response: { '~standard': SummarizedTaskViewSchema['~standard'] },
})

export const getIndexesIndexUidSettingsEmbeddersHandler = defineHandler({
  param: { '~standard': type({ indexUid: 'string' })['~standard'] },
  response: { '~standard': type({ '[string]': SettingEmbeddingSettingsSchema })['~standard'] },
})

export const deleteIndexesIndexUidSettingsEmbeddersHandler = defineHandler({
  param: { '~standard': type({ indexUid: 'string' })['~standard'] },
  json: { '~standard': type({ '[string]': SettingEmbeddingSettingsSchema })['~standard'] },
  response: { '~standard': SummarizedTaskViewSchema['~standard'] },
})

export const patchIndexesIndexUidSettingsEmbeddersHandler = defineHandler({
  param: { '~standard': type({ indexUid: 'string' })['~standard'] },
  json: { '~standard': type({ '[string]': SettingEmbeddingSettingsSchema })['~standard'] },
  response: { '~standard': SummarizedTaskViewSchema['~standard'] },
})

export const getIndexesIndexUidSettingsFacetSearchHandler = defineHandler({
  param: { '~standard': type({ indexUid: 'string' })['~standard'] },
  response: { '~standard': type('boolean')['~standard'] },
})

export const putIndexesIndexUidSettingsFacetSearchHandler = defineHandler({
  param: { '~standard': type({ indexUid: 'string' })['~standard'] },
  response: { '~standard': SummarizedTaskViewSchema['~standard'] },
})

export const deleteIndexesIndexUidSettingsFacetSearchHandler = defineHandler({
  param: { '~standard': type({ indexUid: 'string' })['~standard'] },
  response: { '~standard': SummarizedTaskViewSchema['~standard'] },
})

export const getIndexesIndexUidSettingsFacetingHandler = defineHandler({
  param: { '~standard': type({ indexUid: 'string' })['~standard'] },
  response: { '~standard': FacetingSettingsSchema['~standard'] },
})

export const deleteIndexesIndexUidSettingsFacetingHandler = defineHandler({
  param: { '~standard': type({ indexUid: 'string' })['~standard'] },
  json: { '~standard': FacetingSettingsSchema['~standard'] },
  response: { '~standard': SummarizedTaskViewSchema['~standard'] },
})

export const patchIndexesIndexUidSettingsFacetingHandler = defineHandler({
  param: { '~standard': type({ indexUid: 'string' })['~standard'] },
  json: { '~standard': FacetingSettingsSchema['~standard'] },
  response: { '~standard': SummarizedTaskViewSchema['~standard'] },
})

export const getIndexesIndexUidSettingsFilterableAttributesHandler = defineHandler({
  param: { '~standard': type({ indexUid: 'string' })['~standard'] },
  response: { '~standard': type(FilterableAttributesRuleSchema).array()['~standard'] },
})

export const putIndexesIndexUidSettingsFilterableAttributesHandler = defineHandler({
  param: { '~standard': type({ indexUid: 'string' })['~standard'] },
  json: { '~standard': type(FilterableAttributesRuleSchema).array()['~standard'] },
  response: { '~standard': SummarizedTaskViewSchema['~standard'] },
})

export const deleteIndexesIndexUidSettingsFilterableAttributesHandler = defineHandler({
  param: { '~standard': type({ indexUid: 'string' })['~standard'] },
  json: { '~standard': type(FilterableAttributesRuleSchema).array()['~standard'] },
  response: { '~standard': SummarizedTaskViewSchema['~standard'] },
})

export const getIndexesIndexUidSettingsLocalizedAttributesHandler = defineHandler({
  param: { '~standard': type({ indexUid: 'string' })['~standard'] },
  response: { '~standard': type(LocalizedAttributesRuleViewSchema).array()['~standard'] },
})

export const putIndexesIndexUidSettingsLocalizedAttributesHandler = defineHandler({
  param: { '~standard': type({ indexUid: 'string' })['~standard'] },
  json: { '~standard': type(LocalizedAttributesRuleViewSchema).array()['~standard'] },
  response: { '~standard': SummarizedTaskViewSchema['~standard'] },
})

export const deleteIndexesIndexUidSettingsLocalizedAttributesHandler = defineHandler({
  param: { '~standard': type({ indexUid: 'string' })['~standard'] },
  json: { '~standard': type(LocalizedAttributesRuleViewSchema).array()['~standard'] },
  response: { '~standard': SummarizedTaskViewSchema['~standard'] },
})

export const getIndexesIndexUidSettingsNonSeparatorTokensHandler = defineHandler({
  param: { '~standard': type({ indexUid: 'string' })['~standard'] },
  response: {
    '~standard': type('string[]').narrow(
      (data: unknown[], ctx) => new Set(data).size === data.length,
    )['~standard'],
  },
})

export const putIndexesIndexUidSettingsNonSeparatorTokensHandler = defineHandler({
  param: { '~standard': type({ indexUid: 'string' })['~standard'] },
  json: {
    '~standard': type('string[]').narrow(
      (data: unknown[], ctx) => new Set(data).size === data.length,
    )['~standard'],
  },
  response: { '~standard': SummarizedTaskViewSchema['~standard'] },
})

export const deleteIndexesIndexUidSettingsNonSeparatorTokensHandler = defineHandler({
  param: { '~standard': type({ indexUid: 'string' })['~standard'] },
  json: {
    '~standard': type('string[]').narrow(
      (data: unknown[], ctx) => new Set(data).size === data.length,
    )['~standard'],
  },
  response: { '~standard': SummarizedTaskViewSchema['~standard'] },
})

export const getIndexesIndexUidSettingsPaginationHandler = defineHandler({
  param: { '~standard': type({ indexUid: 'string' })['~standard'] },
  response: { '~standard': PaginationSettingsSchema['~standard'] },
})

export const deleteIndexesIndexUidSettingsPaginationHandler = defineHandler({
  param: { '~standard': type({ indexUid: 'string' })['~standard'] },
  json: { '~standard': PaginationSettingsSchema['~standard'] },
  response: { '~standard': SummarizedTaskViewSchema['~standard'] },
})

export const patchIndexesIndexUidSettingsPaginationHandler = defineHandler({
  param: { '~standard': type({ indexUid: 'string' })['~standard'] },
  json: { '~standard': PaginationSettingsSchema['~standard'] },
  response: { '~standard': SummarizedTaskViewSchema['~standard'] },
})

export const getIndexesIndexUidSettingsPrefixSearchHandler = defineHandler({
  param: { '~standard': type({ indexUid: 'string' })['~standard'] },
  response: { '~standard': PrefixSearchSettingsSchema['~standard'] },
})

export const putIndexesIndexUidSettingsPrefixSearchHandler = defineHandler({
  param: { '~standard': type({ indexUid: 'string' })['~standard'] },
  json: { '~standard': PrefixSearchSettingsSchema['~standard'] },
  response: { '~standard': SummarizedTaskViewSchema['~standard'] },
})

export const deleteIndexesIndexUidSettingsPrefixSearchHandler = defineHandler({
  param: { '~standard': type({ indexUid: 'string' })['~standard'] },
  json: { '~standard': PrefixSearchSettingsSchema['~standard'] },
  response: { '~standard': SummarizedTaskViewSchema['~standard'] },
})

export const getIndexesIndexUidSettingsProximityPrecisionHandler = defineHandler({
  param: { '~standard': type({ indexUid: 'string' })['~standard'] },
  response: { '~standard': ProximityPrecisionViewSchema['~standard'] },
})

export const putIndexesIndexUidSettingsProximityPrecisionHandler = defineHandler({
  param: { '~standard': type({ indexUid: 'string' })['~standard'] },
  json: { '~standard': ProximityPrecisionViewSchema['~standard'] },
  response: { '~standard': SummarizedTaskViewSchema['~standard'] },
})

export const deleteIndexesIndexUidSettingsProximityPrecisionHandler = defineHandler({
  param: { '~standard': type({ indexUid: 'string' })['~standard'] },
  json: { '~standard': ProximityPrecisionViewSchema['~standard'] },
  response: { '~standard': SummarizedTaskViewSchema['~standard'] },
})

export const getIndexesIndexUidSettingsRankingRulesHandler = defineHandler({
  param: { '~standard': type({ indexUid: 'string' })['~standard'] },
  response: { '~standard': type(RankingRuleViewSchema).array()['~standard'] },
})

export const putIndexesIndexUidSettingsRankingRulesHandler = defineHandler({
  param: { '~standard': type({ indexUid: 'string' })['~standard'] },
  json: { '~standard': type(RankingRuleViewSchema).array()['~standard'] },
  response: { '~standard': SummarizedTaskViewSchema['~standard'] },
})

export const deleteIndexesIndexUidSettingsRankingRulesHandler = defineHandler({
  param: { '~standard': type({ indexUid: 'string' })['~standard'] },
  json: { '~standard': type(RankingRuleViewSchema).array()['~standard'] },
  response: { '~standard': SummarizedTaskViewSchema['~standard'] },
})

export const getIndexesIndexUidSettingsSearchCutoffMsHandler = defineHandler({
  param: { '~standard': type({ indexUid: 'string' })['~standard'] },
  response: { '~standard': type('number.integer >= 0')['~standard'] },
})

export const putIndexesIndexUidSettingsSearchCutoffMsHandler = defineHandler({
  param: { '~standard': type({ indexUid: 'string' })['~standard'] },
  response: { '~standard': SummarizedTaskViewSchema['~standard'] },
})

export const deleteIndexesIndexUidSettingsSearchCutoffMsHandler = defineHandler({
  param: { '~standard': type({ indexUid: 'string' })['~standard'] },
  response: { '~standard': SummarizedTaskViewSchema['~standard'] },
})

export const getIndexesIndexUidSettingsSearchableAttributesHandler = defineHandler({
  param: { '~standard': type({ indexUid: 'string' })['~standard'] },
  response: { '~standard': type('string[]')['~standard'] },
})

export const putIndexesIndexUidSettingsSearchableAttributesHandler = defineHandler({
  param: { '~standard': type({ indexUid: 'string' })['~standard'] },
  json: { '~standard': type('string[]')['~standard'] },
  response: { '~standard': SummarizedTaskViewSchema['~standard'] },
})

export const deleteIndexesIndexUidSettingsSearchableAttributesHandler = defineHandler({
  param: { '~standard': type({ indexUid: 'string' })['~standard'] },
  json: { '~standard': type('string[]')['~standard'] },
  response: { '~standard': SummarizedTaskViewSchema['~standard'] },
})

export const getIndexesIndexUidSettingsSeparatorTokensHandler = defineHandler({
  param: { '~standard': type({ indexUid: 'string' })['~standard'] },
  response: {
    '~standard': type('string[]').narrow(
      (data: unknown[], ctx) => new Set(data).size === data.length,
    )['~standard'],
  },
})

export const putIndexesIndexUidSettingsSeparatorTokensHandler = defineHandler({
  param: { '~standard': type({ indexUid: 'string' })['~standard'] },
  json: {
    '~standard': type('string[]').narrow(
      (data: unknown[], ctx) => new Set(data).size === data.length,
    )['~standard'],
  },
  response: { '~standard': SummarizedTaskViewSchema['~standard'] },
})

export const deleteIndexesIndexUidSettingsSeparatorTokensHandler = defineHandler({
  param: { '~standard': type({ indexUid: 'string' })['~standard'] },
  json: {
    '~standard': type('string[]').narrow(
      (data: unknown[], ctx) => new Set(data).size === data.length,
    )['~standard'],
  },
  response: { '~standard': SummarizedTaskViewSchema['~standard'] },
})

export const getIndexesIndexUidSettingsSortableAttributesHandler = defineHandler({
  param: { '~standard': type({ indexUid: 'string' })['~standard'] },
  response: {
    '~standard': type('string[]').narrow(
      (data: unknown[], ctx) => new Set(data).size === data.length,
    )['~standard'],
  },
})

export const putIndexesIndexUidSettingsSortableAttributesHandler = defineHandler({
  param: { '~standard': type({ indexUid: 'string' })['~standard'] },
  json: {
    '~standard': type('string[]').narrow(
      (data: unknown[], ctx) => new Set(data).size === data.length,
    )['~standard'],
  },
  response: { '~standard': SummarizedTaskViewSchema['~standard'] },
})

export const deleteIndexesIndexUidSettingsSortableAttributesHandler = defineHandler({
  param: { '~standard': type({ indexUid: 'string' })['~standard'] },
  json: {
    '~standard': type('string[]').narrow(
      (data: unknown[], ctx) => new Set(data).size === data.length,
    )['~standard'],
  },
  response: { '~standard': SummarizedTaskViewSchema['~standard'] },
})

export const getIndexesIndexUidSettingsStopWordsHandler = defineHandler({
  param: { '~standard': type({ indexUid: 'string' })['~standard'] },
  response: {
    '~standard': type('string[]').narrow(
      (data: unknown[], ctx) => new Set(data).size === data.length,
    )['~standard'],
  },
})

export const putIndexesIndexUidSettingsStopWordsHandler = defineHandler({
  param: { '~standard': type({ indexUid: 'string' })['~standard'] },
  json: {
    '~standard': type('string[]').narrow(
      (data: unknown[], ctx) => new Set(data).size === data.length,
    )['~standard'],
  },
  response: { '~standard': SummarizedTaskViewSchema['~standard'] },
})

export const deleteIndexesIndexUidSettingsStopWordsHandler = defineHandler({
  param: { '~standard': type({ indexUid: 'string' })['~standard'] },
  json: {
    '~standard': type('string[]').narrow(
      (data: unknown[], ctx) => new Set(data).size === data.length,
    )['~standard'],
  },
  response: { '~standard': SummarizedTaskViewSchema['~standard'] },
})

export const getIndexesIndexUidSettingsSynonymsHandler = defineHandler({
  param: { '~standard': type({ indexUid: 'string' })['~standard'] },
  response: { '~standard': type({ '[string]': 'string[]' })['~standard'] },
})

export const putIndexesIndexUidSettingsSynonymsHandler = defineHandler({
  param: { '~standard': type({ indexUid: 'string' })['~standard'] },
  json: { '~standard': type({ '[string]': 'string[]' })['~standard'] },
  response: { '~standard': SummarizedTaskViewSchema['~standard'] },
})

export const deleteIndexesIndexUidSettingsSynonymsHandler = defineHandler({
  param: { '~standard': type({ indexUid: 'string' })['~standard'] },
  json: { '~standard': type({ '[string]': 'string[]' })['~standard'] },
  response: { '~standard': SummarizedTaskViewSchema['~standard'] },
})

export const getIndexesIndexUidSettingsTypoToleranceHandler = defineHandler({
  param: { '~standard': type({ indexUid: 'string' })['~standard'] },
  response: { '~standard': TypoSettingsSchema['~standard'] },
})

export const deleteIndexesIndexUidSettingsTypoToleranceHandler = defineHandler({
  param: { '~standard': type({ indexUid: 'string' })['~standard'] },
  json: { '~standard': TypoSettingsSchema['~standard'] },
  response: { '~standard': SummarizedTaskViewSchema['~standard'] },
})

export const patchIndexesIndexUidSettingsTypoToleranceHandler = defineHandler({
  param: { '~standard': type({ indexUid: 'string' })['~standard'] },
  json: { '~standard': TypoSettingsSchema['~standard'] },
  response: { '~standard': SummarizedTaskViewSchema['~standard'] },
})

export const getIndexesIndexUidSimilarHandler = defineHandler({
  param: { '~standard': type({ indexUid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      id: 'string',
      offset: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      limit: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      attributes_to_retrieve: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      retrieve_vectors: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'filter?': 'string',
      show_ranking_score: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      show_ranking_score_details: type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'ranking_score_threshold?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      embedder: 'string',
    })['~standard'],
  },
  response: { '~standard': SimilarResultSchema['~standard'] },
})

export const postIndexesIndexUidSimilarHandler = defineHandler({
  param: { '~standard': type({ indexUid: 'string' })['~standard'] },
  json: { '~standard': SimilarQuerySchema['~standard'] },
  response: { '~standard': SimilarResultSchema['~standard'] },
})

export const getIndexesIndexUidStatsHandler = defineHandler({
  param: { '~standard': type({ indexUid: 'string' })['~standard'] },
  response: { '~standard': IndexStatsSchema['~standard'] },
})

export const getKeysHandler = defineHandler({
  query: {
    '~standard': type({
      offset: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      limit: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
    })['~standard'],
  },
  response: { '~standard': PaginationViewKeyViewSchema['~standard'] },
})

export const postKeysHandler = defineHandler({
  json: { '~standard': CreateApiKeySchema['~standard'] },
  response: { '~standard': KeyViewSchema['~standard'] },
})

export const getKeysUidOrKeyHandler = defineHandler({
  param: { '~standard': type({ uidOrKey: 'string' })['~standard'] },
  response: { '~standard': KeyViewSchema['~standard'] },
})

export const deleteKeysUidOrKeyHandler = defineHandler({
  param: { '~standard': type({ uidOrKey: 'string' })['~standard'] },
})

export const patchKeysUidOrKeyHandler = defineHandler({
  param: { '~standard': type({ uidOrKey: 'string' })['~standard'] },
  json: { '~standard': PatchApiKeySchema['~standard'] },
  response: { '~standard': KeyViewSchema['~standard'] },
})

export const postLogsStderrHandler = defineHandler({
  json: { '~standard': UpdateStderrLogsSchema['~standard'] },
})

export const postLogsStreamHandler = defineHandler({
  json: { '~standard': GetLogsSchema['~standard'] },
  response: { '~standard': type('string')['~standard'] },
})

export const deleteLogsStreamHandler = defineHandler({})

export const getMetricsHandler = defineHandler({})

export const postMultiSearchHandler = defineHandler({
  json: { '~standard': FederatedSearchSchema['~standard'] },
  response: { '~standard': FederatedSearchResultSchema['~standard'] },
})

export const getNetworkHandler = defineHandler({
  response: { '~standard': NetworkSchema['~standard'] },
})

export const patchNetworkHandler = defineHandler({
  json: { '~standard': NetworkSchema['~standard'] },
  response: { '~standard': NetworkSchema['~standard'] },
})

export const postSnapshotsHandler = defineHandler({
  response: { '~standard': SummarizedTaskViewSchema['~standard'] },
})

export const getStatsHandler = defineHandler({
  response: { '~standard': StatsSchema['~standard'] },
})

export const postSwapIndexesHandler = defineHandler({
  json: { '~standard': type(SwapIndexesPayloadSchema).array()['~standard'] },
  response: { '~standard': SummarizedTaskViewSchema['~standard'] },
})

export const getTasksHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'from?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'reverse?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'batchUids?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'uids?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 0'),
        ).array(),
      ),
      'canceledBy?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 0'),
        ).array(),
      ),
      'types?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'statuses?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(StatusSchema).array(),
      ),
      'indexUids?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'afterEnqueuedAt?': 'string',
      'beforeEnqueuedAt?': 'string',
      'afterStartedAt?': 'string',
      'beforeStartedAt?': 'string',
      'afterFinishedAt?': 'string',
      'beforeFinishedAt?': 'string',
    })['~standard'],
  },
  response: { '~standard': AllTasksSchema['~standard'] },
})

export const deleteTasksHandler = defineHandler({
  query: {
    '~standard': type({
      'uids?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 0'),
        ).array(),
      ),
      'batchUids?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 0'),
        ).array(),
      ),
      'canceledBy?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 0'),
        ).array(),
      ),
      'types?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(KindSchema).array(),
      ),
      'statuses?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(StatusSchema).array(),
      ),
      'indexUids?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'afterEnqueuedAt?': 'string',
      'beforeEnqueuedAt?': 'string',
      'afterStartedAt?': 'string',
      'beforeStartedAt?': 'string',
      'afterFinishedAt?': 'string',
      'beforeFinishedAt?': 'string',
    })['~standard'],
  },
  response: { '~standard': SummarizedTaskViewSchema['~standard'] },
})

export const postTasksCancelHandler = defineHandler({
  query: {
    '~standard': type({
      'uids?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 0'),
        ).array(),
      ),
      'batchUids?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 0'),
        ).array(),
      ),
      'canceledBy?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 0'),
        ).array(),
      ),
      'types?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(KindSchema).array(),
      ),
      'statuses?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(StatusSchema).array(),
      ),
      'indexUids?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'afterEnqueuedAt?': 'string',
      'beforeEnqueuedAt?': 'string',
      'afterStartedAt?': 'string',
      'beforeStartedAt?': 'string',
      'afterFinishedAt?': 'string',
      'beforeFinishedAt?': 'string',
    })['~standard'],
  },
  response: { '~standard': SummarizedTaskViewSchema['~standard'] },
})

export const getTasksTaskUidHandler = defineHandler({
  param: { '~standard': type({ taskUid: 'string' })['~standard'] },
  response: { '~standard': TaskViewSchema['~standard'] },
})

export const getVersionHandler = defineHandler({
  response: { '~standard': VersionResponseSchema['~standard'] },
})
