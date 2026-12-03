import { t } from 'elysia'

export const ActionSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const U32Schema = t.Integer({ format: 'u-int32', minimum: 0, maximum: 9007199254740991 })

export const ProgressStepViewSchema = t.Object({
  currentStep: t.String(),
  finished: t.Integer({ format: 'u-int32', minimum: 0, maximum: 9007199254740991 }),
  total: t.Integer({ format: 'u-int32', minimum: 0, maximum: 9007199254740991 }),
})

export const ProgressViewSchema = t.Object({
  steps: t.Array(ProgressStepViewSchema),
  percentage: t.Number({ format: 'float' }),
})

export const AttributePatternsSchema = t.Object({
  patterns: t.Array(t.String(), { example: ['title', 'overview_*', 'release_date'] }),
})

export const FilterFeaturesSchema = t.Object(
  { equality: t.Optional(t.Boolean()), comparison: t.Optional(t.Boolean()) },
  { additionalProperties: false },
)

export const FilterableAttributesFeaturesSchema = t.Object(
  { facetSearch: t.Optional(t.Boolean()), filter: t.Optional(FilterFeaturesSchema) },
  { additionalProperties: false },
)

export const FilterableAttributesPatternsSchema = t.Object(
  {
    attributePatterns: AttributePatternsSchema,
    features: t.Optional(FilterableAttributesFeaturesSchema),
  },
  { additionalProperties: false },
)

export const FilterableAttributesRuleSchema = t.Union([
  t.String(),
  FilterableAttributesPatternsSchema,
])

export const MinWordSizeTyposSettingSchema = t.Object(
  {
    oneTypo: t.Optional(
      t.Union([
        t.Integer({ format: 'u-int8', minimum: 0, maximum: 9007199254740991, example: 5 }),
        t.Null(),
      ]),
    ),
    twoTypos: t.Optional(
      t.Union([
        t.Integer({ format: 'u-int8', minimum: 0, maximum: 9007199254740991, example: 9 }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const TypoSettingsSchema = t.Object(
  {
    enabled: t.Optional(t.Union([t.Boolean({ example: true }), t.Null()])),
    minWordSizeForTypos: t.Optional(t.Union([t.Null(), MinWordSizeTyposSettingSchema])),
    disableOnWords: t.Optional(
      t.Union([t.Array(t.String(), { uniqueItems: true, example: ['iPhone', 'phone'] }), t.Null()]),
    ),
    disableOnAttributes: t.Optional(
      t.Union([t.Array(t.String(), { uniqueItems: true, example: ['uuid', 'url'] }), t.Null()]),
    ),
    disableOnNumbers: t.Optional(t.Union([t.Boolean({ example: true }), t.Null()])),
  },
  { additionalProperties: false },
)

export const FacetValuesSortSchema = t.UnionEnum(['alpha', 'count'], { default: undefined })

export const FacetingSettingsSchema = t.Object(
  {
    maxValuesPerFacet: t.Optional(
      t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991, example: 10 }), t.Null()]),
    ),
    sortFacetValuesBy: t.Optional(
      t.Union([
        t.Record(t.String(), FacetValuesSortSchema, { example: { genre: 'count' } }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const PaginationSettingsSchema = t.Object(
  {
    maxTotalHits: t.Optional(
      t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991, example: 250 }), t.Null()]),
    ),
  },
  { additionalProperties: false },
)

export const EmbedderSourceSchema = t.UnionEnum(
  ['openAi', 'huggingFace', 'ollama', 'userProvided', 'rest', 'composite'],
  { default: undefined },
)

export const OverridePoolingSchema = t.UnionEnum(['useModel', 'forceCls', 'forceMean'], {
  default: undefined,
})

export const SubEmbeddingSettingsSchema = t.Object(
  {
    source: t.Optional(t.Union([t.Null(), EmbedderSourceSchema])),
    model: t.Optional(
      t.Union([
        t.String({
          description:
            'The name of the model to use.\n\n# Mandatory\n\n- This parameter is mandatory for source `ollama`\n\n# Availability\n\n- This parameter is available for sources `openAi`, `huggingFace`, `ollama`\n\n# 🔄 Reindexing\n\n- 🏗️ Changing the value of this parameter always regenerates embeddings.\n\n# Defaults\n\n- For source `openAi`, defaults to `text-embedding-3-small`\n- For source `huggingFace`, defaults to `BAAI/bge-base-en-v1.5`',
        }),
        t.Null(),
      ]),
    ),
    revision: t.Optional(
      t.Union([
        t.String({
          description:
            'The revision (commit SHA1) of the model to use.\n\nIf unspecified, Meilisearch picks the latest revision of the model.\n\n# Availability\n\n- This parameter is available for source `huggingFace`\n\n# 🔄 Reindexing\n\n- 🏗️ Changing the value of this parameter always regenerates embeddings\n\n# Defaults\n\n- When `model` is set to default, defaults to `617ca489d9e86b49b8167676d8220688b99db36e`\n- Otherwise, defaults to `null`',
        }),
        t.Null(),
      ]),
    ),
    pooling: t.Optional(t.Union([t.Null(), OverridePoolingSchema])),
    apiKey: t.Optional(
      t.Union([
        t.String({
          description:
            'The API key to pass to the remote embedder while making requests.\n\n# Availability\n\n- This parameter is available for source `openAi`, `ollama`, `rest`\n\n# 🔄 Reindexing\n\n- 🌱 Changing the value of this parameter never regenerates embeddings\n\n# Defaults\n\n- For source `openAi`, the key is read from `OPENAI_API_KEY`, then `MEILI_OPENAI_API_KEY`.\n- For other sources, no bearer token is sent if this parameter is not set.\n\n# Note\n\n- This setting is partially hidden when returned by the settings',
        }),
        t.Null(),
      ]),
    ),
    dimensions: t.Optional(
      t.Union([
        t.String({
          description:
            'The expected dimensions of the embeddings produced by this embedder.\n\n# Mandatory\n\n- This parameter is mandatory for source `userProvided`\n\n# Availability\n\n- This parameter is available for source `openAi`, `ollama`, `rest`, `userProvided`\n\n# 🔄 Reindexing\n\n- 🏗️ When the source is `openAi`, changing the value of this parameter always regenerates embeddings\n- 🌱 For other sources, changing the value of this parameter never regenerates embeddings\n\n# Defaults\n\n- For source `openAi`, the dimensions is the maximum allowed by the model.\n- For sources `ollama` and `rest`, the dimensions are inferred by embedding a sample text.',
        }),
        t.Null(),
      ]),
    ),
    documentTemplate: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'A liquid template used to render documents to a text that can be embedded.\n\nMeillisearch interpolates the template for each document and sends the resulting text to the embedder.\nThe embedder then generates document vectors based on this text.\n\n# Availability\n\n- This parameter is available for source `openAi`, `huggingFace`, `ollama` and `rest\n\n# 🔄 Reindexing\n\n- 🏗️ When modified, embeddings are regenerated for documents whose rendering through the template produces a different text.',
        }),
        t.Null(),
      ]),
    ),
    documentTemplateMaxBytes: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description:
            'Rendered texts are truncated to this size.\n\n# Availability\n\n- This parameter is available for source `openAi`, `huggingFace`, `ollama` and `rest`\n\n# 🔄 Reindexing\n\n- 🏗️ When increased, embeddings are regenerated for documents whose rendering through the template produces a different text.\n- 🌱 When decreased, embeddings are never regenerated\n\n# Default\n\n- Defaults to 400',
        }),
        t.Null(),
      ]),
    ),
    url: t.Optional(
      t.Union([
        t.String({
          description:
            'URL to reach the remote embedder.\n\n# Mandatory\n\n- This parameter is mandatory for source `rest`\n\n# Availability\n\n- This parameter is available for source `openAi`, `ollama` and `rest`\n\n# 🔄 Reindexing\n\n- 🌱 When modified for source `openAi`, embeddings are never regenerated\n- 🏗️ When modified for sources `ollama` and `rest`, embeddings are always regenerated',
        }),
        t.Null(),
      ]),
    ),
    request: t.Optional(t.Unknown()),
    response: t.Optional(t.Unknown()),
    headers: t.Optional(
      t.Union([
        t.Record(t.String(), t.String(), {
          description:
            'Additional headers to send to the remote embedder.\n\n# Availability\n\n- This parameter is available for source `rest`\n\n# 🔄 Reindexing\n\n- 🌱 Changing the value of this parameter never regenerates embeddings',
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const DistributionShiftSchema = t.Object(
  {
    current_mean: t.Number({
      format: 'float',
      description:
        'Value where the results are "packed".\n\nSimilarity scores are translated so that they are packed around 0.5 instead',
    }),
    current_sigma: t.Number({
      format: 'float',
      description:
        'standard deviation of a similarity score.\n\nSet below 0.4 to make the results less packed around the mean, and above 0.4 to make them more packed.',
    }),
  },
  {
    description:
      'Describes the mean and sigma of distribution of embedding similarity in the embedding space.\n\nThe intended use is to make the similarity score more comparable to the regular ranking score.\nThis allows to correct effects where results are too "packed" around a certain value.',
  },
)

export const SettingEmbeddingSettingsSchema = t.Object(
  {
    inner: t.Optional(
      t.Union([
        t.Null(),
        t.Object(
          {
            source: t.Optional(t.Union([t.Null(), EmbedderSourceSchema])),
            model: t.Optional(
              t.Union([
                t.String({
                  description:
                    'The name of the model to use.\n\n# Mandatory\n\n- This parameter is mandatory for source `ollama`\n\n# Availability\n\n- This parameter is available for sources `openAi`, `huggingFace`, `ollama`\n\n# 🔄 Reindexing\n\n- 🏗️ Changing the value of this parameter always regenerates embeddings.\n\n# Defaults\n\n- For source `openAi`, defaults to `text-embedding-3-small`\n- For source `huggingFace`, defaults to `BAAI/bge-base-en-v1.5`',
                }),
                t.Null(),
              ]),
            ),
            revision: t.Optional(
              t.Union([
                t.String({
                  description:
                    'The revision (commit SHA1) of the model to use.\n\nIf unspecified, Meilisearch picks the latest revision of the model.\n\n# Availability\n\n- This parameter is available for source `huggingFace`\n\n# 🔄 Reindexing\n\n- 🏗️ Changing the value of this parameter always regenerates embeddings\n\n# Defaults\n\n- When `model` is set to default, defaults to `617ca489d9e86b49b8167676d8220688b99db36e`\n- Otherwise, defaults to `null`',
                }),
                t.Null(),
              ]),
            ),
            pooling: t.Optional(t.Union([t.Null(), OverridePoolingSchema])),
            apiKey: t.Optional(
              t.Union([
                t.String({
                  description:
                    'The API key to pass to the remote embedder while making requests.\n\n# Availability\n\n- This parameter is available for source `openAi`, `ollama`, `rest`\n\n# 🔄 Reindexing\n\n- 🌱 Changing the value of this parameter never regenerates embeddings\n\n# Defaults\n\n- For source `openAi`, the key is read from `OPENAI_API_KEY`, then `MEILI_OPENAI_API_KEY`.\n- For other sources, no bearer token is sent if this parameter is not set.\n\n# Note\n\n- This setting is partially hidden when returned by the settings',
                }),
                t.Null(),
              ]),
            ),
            dimensions: t.Optional(
              t.Union([
                t.String({
                  description:
                    'The expected dimensions of the embeddings produced by this embedder.\n\n# Mandatory\n\n- This parameter is mandatory for source `userProvided`\n\n# Availability\n\n- This parameter is available for source `openAi`, `ollama`, `rest`, `userProvided`\n\n# 🔄 Reindexing\n\n- 🏗️ When the source is `openAi`, changing the value of this parameter always regenerates embeddings\n- 🌱 For other sources, changing the value of this parameter never regenerates embeddings\n\n# Defaults\n\n- For source `openAi`, the dimensions is the maximum allowed by the model.\n- For sources `ollama` and `rest`, the dimensions are inferred by embedding a sample text.',
                }),
                t.Null(),
              ]),
            ),
            binaryQuantized: t.Optional(
              t.Union([
                t.Boolean({
                  description:
                    'Whether to binary quantize the embeddings of this embedder.\n\nBinary quantized embeddings are smaller than regular embeddings, which improves\ndisk usage and retrieval speed, at the cost of relevancy.\n\n# Availability\n\n- This parameter is available for all embedders\n\n# 🔄 Reindexing\n\n- 🏗️ When set to `true`, embeddings are not regenerated, but they are binary quantized, which takes time.\n\n# Defaults\n\n- Defaults to `false`\n\n# Note\n\nAs binary quantization is a destructive operation, it is not possible to disable again this setting after\nfirst enabling it. If you are unsure of whether the performance-relevancy tradeoff is right for you,\nwe recommend to use this parameter on a test index first.',
                }),
                t.Null(),
              ]),
            ),
            documentTemplate: t.Optional(
              t.Union([
                t.Boolean({
                  description:
                    'A liquid template used to render documents to a text that can be embedded.\n\nMeillisearch interpolates the template for each document and sends the resulting text to the embedder.\nThe embedder then generates document vectors based on this text.\n\n# Availability\n\n- This parameter is available for source `openAi`, `huggingFace`, `ollama` and `rest\n\n# 🔄 Reindexing\n\n- 🏗️ When modified, embeddings are regenerated for documents whose rendering through the template produces a different text.',
                }),
                t.Null(),
              ]),
            ),
            documentTemplateMaxBytes: t.Optional(
              t.Union([
                t.Integer({
                  minimum: 0,
                  maximum: 9007199254740991,
                  description:
                    'Rendered texts are truncated to this size.\n\n# Availability\n\n- This parameter is available for source `openAi`, `huggingFace`, `ollama` and `rest`\n\n# 🔄 Reindexing\n\n- 🏗️ When increased, embeddings are regenerated for documents whose rendering through the template produces a different text.\n- 🌱 When decreased, embeddings are never regenerated\n\n# Default\n\n- Defaults to 400',
                }),
                t.Null(),
              ]),
            ),
            url: t.Optional(
              t.Union([
                t.String({
                  description:
                    'URL to reach the remote embedder.\n\n# Mandatory\n\n- This parameter is mandatory for source `rest`\n\n# Availability\n\n- This parameter is available for source `openAi`, `ollama` and `rest`\n\n# 🔄 Reindexing\n\n- 🌱 When modified for source `openAi`, embeddings are never regenerated\n- 🏗️ When modified for sources `ollama` and `rest`, embeddings are always regenerated',
                }),
                t.Null(),
              ]),
            ),
            request: t.Optional(t.Unknown()),
            response: t.Optional(t.Unknown()),
            headers: t.Optional(
              t.Union([
                t.Record(t.String(), t.String(), {
                  description:
                    'Additional headers to send to the remote embedder.\n\n# Availability\n\n- This parameter is available for source `rest`\n\n# 🔄 Reindexing\n\n- 🌱 Changing the value of this parameter never regenerates embeddings',
                }),
                t.Null(),
              ]),
            ),
            searchEmbedder: t.Optional(t.Union([t.Null(), SubEmbeddingSettingsSchema])),
            indexingEmbedder: t.Optional(t.Union([t.Null(), SubEmbeddingSettingsSchema])),
            distribution: t.Optional(t.Union([t.Null(), DistributionShiftSchema])),
          },
          { additionalProperties: false },
        ),
      ]),
    ),
  },
  {
    description:
      '"Technical" type that is required due to utoipa.\n\nWe did not find a way to implement [`utoipa::ToSchema`] for the [`Setting`] enum,\nbut most types can use the `value_type` macro parameter to workaround that issue.\n\nHowever that type is used in the settings route, including through the macro that auto-generate\nall the settings route, so we can\'t remap the `value_type`.',
  },
)

export const LocaleSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const LocalizedAttributesRuleViewSchema = t.Object({
  attributePatterns: AttributePatternsSchema,
  locales: t.Array(LocaleSchema),
})

export const PrefixSearchSettingsSchema = t.UnionEnum(['indexingTime', 'disabled'], {
  default: undefined,
})

export const HybridQuerySchema = t.Object({
  semanticRatio: t.Optional(t.Number({ format: 'float' })),
  embedder: t.String(),
})

export const MatchingStrategySchema = t.UnionEnum(['last', 'all', 'frequency'], {
  description:
    'This is unfortunately a duplication of the struct in <meilisearch/src/search/mod.rs>.\nThe reason why it is duplicated is because milli cannot depend on meilisearch. It would be cyclic imports.',
  default: undefined,
})

export const RankingScoreThresholdSchema = t.Number({ format: 'double' })

export const ChatSearchParamsSchema = t.Object(
  {
    hybrid: t.Optional(t.Union([t.Null(), HybridQuerySchema])),
    limit: t.Optional(t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Null()])),
    sort: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    distinct: t.Optional(t.Union([t.String(), t.Null()])),
    matchingStrategy: t.Optional(t.Union([t.Null(), MatchingStrategySchema])),
    attributesToSearchOn: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    rankingScoreThreshold: t.Optional(t.Union([t.Null(), RankingScoreThresholdSchema])),
  },
  { additionalProperties: false },
)

export const ChatSettingsSchema = t.Object(
  {
    description: t.Optional(t.Union([t.String(), t.Null()])),
    documentTemplate: t.Optional(
      t.Union([
        t.String({
          description:
            'A liquid template used to render documents to a text that can be embedded.\n\nMeillisearch interpolates the template for each document and sends the resulting text to the embedder.\nThe embedder then generates document vectors based on this text.',
        }),
        t.Null(),
      ]),
    ),
    documentTemplateMaxBytes: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description: 'Rendered texts are truncated to this size. Defaults to 400.',
        }),
        t.Null(),
      ]),
    ),
    searchParameters: t.Optional(t.Union([t.Null(), ChatSearchParamsSchema])),
  },
  { additionalProperties: false },
)

export const SettingsUncheckedSchema = t.Object(
  {
    displayedAttributes: t.Optional(
      t.Union([
        t.Array(t.String(), {
          example: ['id', 'title', 'description', 'url'],
          description: 'Fields displayed in the returned documents.',
        }),
        t.Null(),
      ]),
    ),
    searchableAttributes: t.Optional(
      t.Union([
        t.Array(t.String(), {
          example: ['title', 'description'],
          description:
            'Fields in which to search for matching query words sorted by order of importance.',
        }),
        t.Null(),
      ]),
    ),
    filterableAttributes: t.Optional(
      t.Union([
        t.Array(FilterableAttributesRuleSchema, {
          example: ['release_date', 'genre'],
          description:
            'Attributes to use for faceting and filtering. See [Filtering and Faceted Search](https://www.meilisearch.com/docs/learn/filtering_and_sorting/search_with_facet_filters).',
        }),
        t.Null(),
      ]),
    ),
    sortableAttributes: t.Optional(
      t.Union([
        t.Array(t.String(), {
          example: ['release_date'],
          description: 'Attributes to use when sorting search results.',
        }),
        t.Null(),
      ]),
    ),
    rankingRules: t.Optional(
      t.Union([
        t.Array(t.String(), {
          example: ['words', 'typo', 'proximity', 'attribute', 'exactness'],
          description:
            'List of ranking rules sorted by order of importance. The order is customizable.\n[A list of ordered built-in ranking rules](https://www.meilisearch.com/docs/learn/relevancy/relevancy).',
        }),
        t.Null(),
      ]),
    ),
    stopWords: t.Optional(
      t.Union([
        t.Array(t.String(), {
          example: ['the', 'a', 'them', 'their'],
          description: 'List of words ignored when present in search queries.',
        }),
        t.Null(),
      ]),
    ),
    nonSeparatorTokens: t.Optional(
      t.Union([
        t.Array(t.String(), {
          example: [' ', '\n'],
          description: 'List of characters not delimiting where one term begins and ends.',
        }),
        t.Null(),
      ]),
    ),
    separatorTokens: t.Optional(
      t.Union([
        t.Array(t.String(), {
          example: ['S'],
          description: 'List of characters delimiting where one term begins and ends.',
        }),
        t.Null(),
      ]),
    ),
    dictionary: t.Optional(
      t.Union([
        t.Array(t.String(), {
          example: ['iPhone pro'],
          description: 'List of strings Meilisearch should parse as a single term.',
        }),
        t.Null(),
      ]),
    ),
    synonyms: t.Optional(
      t.Union([
        t.Record(t.String(), t.Array(t.String()), {
          example: { he: ['she', 'they', 'them'], phone: ['iPhone', 'android'] },
          description:
            'List of associated words treated similarly. A word associated to an array of word as synonyms.',
        }),
        t.Null(),
      ]),
    ),
    distinctAttribute: t.Optional(
      t.Union([
        t.String({
          example: 'sku',
          description:
            'Search returns documents with distinct (different) values of the given field.',
        }),
        t.Null(),
      ]),
    ),
    proximityPrecision: t.Optional(
      t.Union([
        t.String({
          example: 'byAttribute',
          description: 'Precision level when calculating the proximity ranking rule.',
        }),
        t.Null(),
      ]),
    ),
    typoTolerance: t.Optional(t.Union([t.Null(), TypoSettingsSchema])),
    faceting: t.Optional(t.Union([t.Null(), FacetingSettingsSchema])),
    pagination: t.Optional(t.Union([t.Null(), PaginationSettingsSchema])),
    embedders: t.Optional(
      t.Union([
        t.Record(t.String(), SettingEmbeddingSettingsSchema, {
          description: 'Embedder required for performing semantic search queries.',
        }),
        t.Null(),
      ]),
    ),
    searchCutoffMs: t.Optional(
      t.Union([
        t.Integer({
          format: 'u-int64',
          minimum: 0,
          maximum: 9007199254740991,
          example: 50,
          description: 'Maximum duration of a search query.',
        }),
        t.Null(),
      ]),
    ),
    localizedAttributes: t.Optional(
      t.Union([t.Array(LocalizedAttributesRuleViewSchema, { example: 50 }), t.Null()]),
    ),
    facetSearch: t.Optional(t.Union([t.Boolean({ example: true }), t.Null()])),
    prefixSearch: t.Optional(t.Union([t.Null(), PrefixSearchSettingsSchema])),
    chat: t.Optional(t.Union([t.Null(), ChatSettingsSchema])),
  },
  {
    additionalProperties: false,
    description:
      'Holds all the settings for an index. `T` can either be `Checked` if they represents settings\nwhose validity is guaranteed, or `Unchecked` if they need to be validated. In the later case, a\ncall to `check` will return a `Settings<Checked>` from a `Settings<Unchecked>`.',
  },
)

export const IndexSwapSchema = t.Object({ indexes: t.Tuple([t.String(), t.String()]) })

export const DetailsViewSchema = t.Intersect([
  t.Union([t.Null(), SettingsUncheckedSchema]),
  t.Object({
    receivedDocuments: t.Optional(
      t.Union([
        t.Integer({
          format: 'u-int64',
          minimum: 0,
          maximum: 9007199254740991,
          description: 'Number of documents received for documentAdditionOrUpdate task.',
        }),
        t.Null(),
      ]),
    ),
    indexedDocuments: t.Optional(
      t.Union([
        t.Integer({
          format: 'u-int64',
          minimum: 0,
          maximum: 9007199254740991,
          description:
            'Number of documents finally indexed for documentAdditionOrUpdate task or a documentAdditionOrUpdate batch of tasks.',
        }),
        t.Null(),
      ]),
    ),
    editedDocuments: t.Optional(
      t.Union([
        t.Integer({
          format: 'u-int64',
          minimum: 0,
          maximum: 9007199254740991,
          description: 'Number of documents edited for editDocumentByFunction task.',
        }),
        t.Null(),
      ]),
    ),
    primaryKey: t.Optional(
      t.Union([
        t.String({
          description:
            'Value for the primaryKey field encountered if any for indexCreation or indexUpdate task.',
        }),
        t.Null(),
      ]),
    ),
    providedIds: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description: 'Number of provided document ids for the documentDeletion task.',
        }),
        t.Null(),
      ]),
    ),
    deletedDocuments: t.Optional(
      t.Union([
        t.Integer({
          format: 'u-int64',
          minimum: 0,
          maximum: 9007199254740991,
          description:
            'Number of documents finally deleted for documentDeletion and indexDeletion tasks.',
        }),
        t.Null(),
      ]),
    ),
    matchedTasks: t.Optional(
      t.Union([
        t.Integer({
          format: 'u-int64',
          minimum: 0,
          maximum: 9007199254740991,
          description:
            'Number of tasks that match the request for taskCancelation or taskDeletion tasks.',
        }),
        t.Null(),
      ]),
    ),
    canceledTasks: t.Optional(
      t.Union([
        t.Integer({
          format: 'u-int64',
          minimum: 0,
          maximum: 9007199254740991,
          description: 'Number of tasks canceled for taskCancelation.',
        }),
        t.Null(),
      ]),
    ),
    deletedTasks: t.Optional(
      t.Union([
        t.Integer({
          format: 'u-int64',
          minimum: 0,
          maximum: 9007199254740991,
          description: 'Number of tasks deleted for taskDeletion.',
        }),
        t.Null(),
      ]),
    ),
    originalFilter: t.Optional(
      t.Union([
        t.String({
          description: 'Original filter query for taskCancelation or taskDeletion tasks.',
        }),
        t.Null(),
      ]),
    ),
    dumpUid: t.Optional(
      t.Union([
        t.String({ description: 'Identifier generated for the dump for dumpCreation task.' }),
        t.Null(),
      ]),
    ),
    context: t.Optional(t.Union([t.Object({}), t.Null()])),
    function: t.Optional(t.Union([t.String(), t.Null()])),
    swaps: t.Optional(t.Union([t.Array(IndexSwapSchema), t.Null()])),
    upgradeFrom: t.Optional(t.Union([t.String(), t.Null()])),
    upgradeTo: t.Optional(t.Union([t.String(), t.Null()])),
  }),
])

export const BatchStatsSchema = t.Object({
  totalNbTasks: U32Schema,
  status: t.Record(
    t.String(),
    t.Integer({ format: 'u-int32', minimum: 0, maximum: 9007199254740991 }),
  ),
  types: t.Record(
    t.String(),
    t.Integer({ format: 'u-int32', minimum: 0, maximum: 9007199254740991 }),
  ),
  indexUids: t.Record(
    t.String(),
    t.Integer({ format: 'u-int32', minimum: 0, maximum: 9007199254740991 }),
  ),
  progressTrace: t.Optional(t.Record(t.String(), t.Unknown())),
  writeChannelCongestion: t.Optional(t.Union([t.Record(t.String(), t.Unknown()), t.Null()])),
  internalDatabaseSizes: t.Optional(t.Record(t.String(), t.Unknown())),
})

export const BatchViewSchema = t.Object({
  uid: U32Schema,
  progress: t.Optional(t.Union([t.Null(), ProgressViewSchema])),
  details: DetailsViewSchema,
  stats: BatchStatsSchema,
  duration: t.Optional(t.Union([t.String(), t.Null()])),
  startedAt: t.Optional(t.Date()),
  finishedAt: t.Optional(t.Union([t.Date(), t.Null()])),
  batchStrategy: t.Optional(t.String()),
})

export const AllBatchesSchema = t.Object({
  results: t.Array(BatchViewSchema),
  total: t.Integer({ format: 'u-int64', minimum: 0, maximum: 9007199254740991 }),
  limit: t.Integer({ format: 'u-int32', minimum: 0, maximum: 9007199254740991 }),
  from: t.Optional(
    t.Union([t.Integer({ format: 'u-int32', minimum: 0, maximum: 9007199254740991 }), t.Null()]),
  ),
  next: t.Optional(
    t.Union([t.Integer({ format: 'u-int32', minimum: 0, maximum: 9007199254740991 }), t.Null()]),
  ),
})

export const StatusSchema = t.UnionEnum(
  ['enqueued', 'processing', 'succeeded', 'failed', 'canceled'],
  { example: 'processing', description: 'The status of a task.', default: undefined },
)

export const KindSchema = t.UnionEnum(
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
  {
    example: [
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
    description: 'The type of the task.',
    default: undefined,
  },
)

export const CodeSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const ErrorTypeSchema = t.UnionEnum(['internal', 'invalid_request', 'auth', 'system'], {
  default: undefined,
})

export const ResponseErrorSchema = t.Object({
  message: t.String({ description: 'The error message.' }),
  code: CodeSchema,
  type: ErrorTypeSchema,
  link: t.String({ description: 'A link to the documentation about this specific error.' }),
})

export const TaskViewSchema = t.Object({
  uid: t.Integer({
    format: 'u-int32',
    minimum: 0,
    maximum: 9007199254740991,
    example: 4312,
    description: 'The unique sequential identifier of the task.',
  }),
  batchUid: t.Optional(
    t.Union([
      t.Integer({
        format: 'u-int32',
        minimum: 0,
        maximum: 9007199254740991,
        example: 'movies',
        description: 'The unique identifier of the index where this task is operated.',
      }),
      t.Null(),
    ]),
  ),
  indexUid: t.Optional(t.Union([t.String(), t.Null()])),
  status: StatusSchema,
  type: KindSchema,
  canceledBy: t.Optional(
    t.Union([
      t.Integer({
        format: 'u-int32',
        minimum: 0,
        maximum: 9007199254740991,
        example: 4326,
        description:
          'The uid of the task that performed the taskCancelation if the task has been canceled.',
      }),
      t.Null(),
    ]),
  ),
  details: t.Optional(t.Union([t.Null(), DetailsViewSchema])),
  error: t.Optional(t.Union([t.Null(), ResponseErrorSchema])),
  duration: t.Optional(
    t.Union([
      t.String({
        example: null,
        description:
          'Total elasped time the engine was in processing state expressed as a `ISO-8601` duration format.',
      }),
      t.Null(),
    ]),
  ),
  enqueuedAt: t.String({
    example: '2024-08-08_14:12:09.393Z',
    description: 'An `RFC 3339` format for date/time/duration.',
  }),
  startedAt: t.Optional(
    t.String({
      example: '2024-08-08_14:12:09.393Z',
      description: 'An `RFC 3339` format for date/time/duration.',
    }),
  ),
  finishedAt: t.Optional(
    t.String({
      example: '2024-08-08_14:12:09.393Z',
      description: 'An `RFC 3339` format for date/time/duration.',
    }),
  ),
})

export const AllTasksSchema = t.Object({
  results: t.Array(TaskViewSchema, { description: 'The list of tasks that matched the filter.' }),
  total: t.Integer({
    format: 'u-int64',
    minimum: 0,
    maximum: 9007199254740991,
    description:
      'Total number of browsable results using offset/limit parameters for the given resource.',
  }),
  limit: t.Integer({
    format: 'u-int32',
    minimum: 0,
    maximum: 9007199254740991,
    description:
      'Limit given for the query. If limit is not provided as a query parameter, this parameter displays the default limit value.',
  }),
  from: t.Optional(
    t.Union([
      t.Integer({
        format: 'u-int32',
        minimum: 0,
        maximum: 9007199254740991,
        description: 'The first task uid returned.',
      }),
      t.Null(),
    ]),
  ),
  next: t.Optional(
    t.Union([
      t.Integer({
        format: 'u-int32',
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Represents the value to send in from to fetch the next slice of the results. The first item for the next slice starts at this exact number. When the returned value is null, it means that all the data have been browsed in the given order.',
      }),
      t.Null(),
    ]),
  ),
})

export const BTreeMapSchema = t.Record(
  t.String(),
  t.Array(
    t.Object({
      start: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
      length: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
      indices: t.Optional(
        t.Union([t.Array(t.Integer({ minimum: 0, maximum: 9007199254740991 })), t.Null()]),
      ),
    }),
  ),
)

export const BrowseQuerySchema = t.Object({
  offset: t.Integer({ minimum: 0, maximum: 9007199254740991, example: 150 }),
  limit: t.Integer({ minimum: 0, maximum: 9007199254740991, example: 1, default: 20 }),
  fields: t.Optional(t.Union([t.Array(t.String(), { example: ['title, description'] }), t.Null()])),
  retrieveVectors: t.Boolean({ example: true }),
  ids: t.Optional(
    t.Union([t.Array(t.String(), { example: ['cody', 'finn', 'brandy', 'gambit'] }), t.Null()]),
  ),
  filter: t.Optional(t.Unknown()),
})

export const FacetStatsSchema = t.Object({
  min: t.Number({ format: 'double' }),
  max: t.Number({ format: 'double' }),
})

export const ComputedFacetsSchema = t.Object({
  distribution: t.Record(
    t.String(),
    t.Record(t.String(), t.Integer({ format: 'u-int64', minimum: 0, maximum: 9007199254740991 })),
  ),
  stats: t.Record(t.String(), FacetStatsSchema),
})

export const CreateApiKeySchema = t.Object({
  description: t.Optional(
    t.Union([
      t.String({ example: null, description: 'A description for the key. `null` if empty.' }),
      t.Null(),
    ]),
  ),
  name: t.Optional(
    t.Union([
      t.String({
        example: 'Indexing Products API key',
        description: 'A human-readable name for the key. `null` if empty.',
      }),
      t.Null(),
    ]),
  ),
  uid: t.String({
    format: 'uuid',
    example: null,
    description:
      "A uuid v4 to identify the API Key. If not specified, it's generated by Meilisearch.",
  }),
  actions: t.Array(ActionSchema, {
    example: ['documents.add'],
    description:
      'A list of actions permitted for the key. `["*"]` for all actions. The `*` character can be used as a wildcard when located at the last position. e.g. `documents.*` to authorize access on all documents endpoints.',
  }),
  indexes: t.Array(t.String(), {
    example: ['products'],
    description:
      'A list of accessible indexes permitted for the key. `["*"]` for all indexes. The `*` character can be used as a wildcard when located at the last position. e.g. `products_*` to allow access to all indexes whose names start with `products_`.',
  }),
  expiresAt: t.Optional(
    t.Union([
      t.Date({
        description:
          'Represent the expiration date and time as RFC 3339 format. `null` equals to no expiration time.',
      }),
      t.Null(),
    ]),
  ),
})

export const DocumentDeletionByFilterSchema = t.Object({ filter: t.Unknown() })

export const DocumentEditionByFunctionSchema = t.Object({
  filter: t.Optional(t.Unknown()),
  context: t.Optional(t.Unknown()),
  function: t.String({
    description: 'An object with data Meilisearch should make available for the editing function.',
  }),
})

export const FacetSearchQuerySchema = t.Object({
  facet_query: t.Optional(t.Union([t.String(), t.Null()])),
  facet_name: t.String(),
  q: t.Optional(t.Union([t.String(), t.Null()])),
  vector: t.Optional(t.Union([t.Array(t.Number({ format: 'float' })), t.Null()])),
  hybrid: t.Optional(t.Union([t.Null(), HybridQuerySchema])),
  filter: t.Optional(t.Unknown()),
  matching_strategy: MatchingStrategySchema,
  attributes_to_search_on: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
  ranking_score_threshold: t.Optional(t.Union([t.Null(), RankingScoreThresholdSchema])),
  locales: t.Optional(t.Union([t.Array(LocaleSchema), t.Null()])),
  exhaustive_facet_count: t.Optional(t.Union([t.Boolean(), t.Null()])),
})

export const FederatedFacetsSchema = t.Record(t.String(), ComputedFacetsSchema)

export const IndexUidSchema = t.String({
  example: 'movies',
  description:
    'An index uid is composed of only ascii alphanumeric characters, - and _, between 1 and 400\nbytes long',
})

export const FederationOptionsSchema = t.Object({
  weight: t.Number({ format: 'double' }),
  remote: t.Optional(t.Union([t.String(), t.Null()])),
  queryPosition: t.Optional(
    t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Null()]),
  ),
})

export const SearchQueryWithIndexSchema = t.Object(
  {
    indexUid: IndexUidSchema,
    q: t.Optional(t.Union([t.String(), t.Null()])),
    vector: t.Optional(t.Union([t.Array(t.Number({ format: 'float' })), t.Null()])),
    hybrid: t.Optional(t.Union([t.Null(), HybridQuerySchema])),
    offset: t.Optional(t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Null()])),
    limit: t.Optional(t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Null()])),
    page: t.Optional(t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Null()])),
    hitsPerPage: t.Optional(
      t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Null()]),
    ),
    attributesToRetrieve: t.Optional(
      t.Union([t.Array(t.String(), { uniqueItems: true }), t.Null()]),
    ),
    retrieveVectors: t.Boolean(),
    attributesToCrop: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    cropLength: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
    attributesToHighlight: t.Optional(
      t.Union([t.Array(t.String(), { uniqueItems: true }), t.Null()]),
    ),
    showRankingScore: t.Boolean(),
    showRankingScoreDetails: t.Boolean(),
    showMatchesPosition: t.Boolean(),
    filter: t.Optional(t.Unknown()),
    sort: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    distinct: t.Optional(t.Union([t.String(), t.Null()])),
    facets: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    highlightPreTag: t.String(),
    highlightPostTag: t.String(),
    cropMarker: t.String(),
    matchingStrategy: MatchingStrategySchema,
    attributesToSearchOn: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    rankingScoreThreshold: t.Optional(t.Union([t.Null(), RankingScoreThresholdSchema])),
    locales: t.Optional(t.Union([t.Array(LocaleSchema), t.Null()])),
    federationOptions: t.Optional(t.Union([t.Null(), FederationOptionsSchema])),
  },
  { description: 'A `SearchQuery` + an index UID and optional FederationOptions.' },
)

export const MergeFacetsSchema = t.Object({
  maxValuesPerFacet: t.Optional(
    t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Null()]),
  ),
})

export const FederationSchema = t.Object({
  limit: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
  offset: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
  facetsByIndex: t.Record(t.String(), t.Union([t.Array(t.String()), t.Null()])),
  mergeFacets: t.Optional(t.Union([t.Null(), MergeFacetsSchema])),
})

export const FederatedSearchSchema = t.Object({
  queries: t.Array(SearchQueryWithIndexSchema),
  federation: t.Optional(t.Union([t.Null(), FederationSchema])),
})

export const HitsInfoSchema = t.Union([
  t.Object({
    hitsPerPage: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
    page: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
    totalPages: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
    totalHits: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
  }),
  t.Object({
    limit: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
    offset: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
    estimatedTotalHits: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
  }),
])

export const SearchHitSchema = t.Object(
  {
    _formatted: t.Optional(t.Object({})),
    _matchesPosition: t.Optional(t.Union([t.Null(), BTreeMapSchema])),
    _rankingScore: t.Optional(t.Union([t.Number({ format: 'double' }), t.Null()])),
    _rankingScoreDetails: t.Optional(t.Union([t.Record(t.String(), t.Unknown()), t.Null()])),
  },
  { additionalProperties: t.Unknown() },
)

export const FederatedSearchResultSchema = t.Intersect([
  HitsInfoSchema,
  t.Object({
    hits: t.Array(SearchHitSchema),
    processingTimeMs: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
    semanticHitCount: t.Optional(
      t.Union([t.Integer({ format: 'u-int32', minimum: 0, maximum: 9007199254740991 }), t.Null()]),
    ),
    facetDistribution: t.Optional(
      t.Union([
        t.Record(
          t.String(),
          t.Record(
            t.String(),
            t.Integer({ format: 'u-int64', minimum: 0, maximum: 9007199254740991 }),
          ),
        ),
        t.Null(),
      ]),
    ),
    facetStats: t.Optional(t.Union([t.Record(t.String(), FacetStatsSchema), t.Null()])),
    facetsByIndex: t.Optional(FederatedFacetsSchema),
    remoteErrors: t.Optional(t.Union([t.Record(t.String(), ResponseErrorSchema), t.Null()])),
  }),
])

export const LogModeSchema = t.UnionEnum(['human', 'json', 'profile'], { default: undefined })

export const GetLogsSchema = t.Object({
  target: t.String({
    example: 'milli=trace,index_scheduler,actix_web=off',
    description:
      'Lets you specify which parts of the code you want to inspect and is formatted like that: code_part=log_level,code_part=log_level\n- If the `code_part` is missing, then the `log_level` will be applied to everything.\n- If the `log_level` is missing, then the `code_part` will be selected in `info` log level.',
    default: 'info',
  }),
  mode: LogModeSchema,
  profileMemory: t.Boolean({
    description:
      'A boolean to indicate if you want to profile the memory as well. This is only useful while using the `profile` mode.\nBe cautious, though; it slows down the engine a lot.',
    default: false,
  }),
})

export const HealthStatusSchema = t.Literal('available')

export const HealthResponseSchema = t.Object({ status: HealthStatusSchema })

export const IndexCreateRequestSchema = t.Object({
  uid: IndexUidSchema,
  primaryKey: t.Optional(
    t.Union([t.String({ example: 'id', description: 'The primary key of the index' }), t.Null()]),
  ),
})

export const IndexStatsSchema = t.Object(
  {
    numberOfDocuments: t.Integer({
      format: 'u-int64',
      minimum: 0,
      maximum: 9007199254740991,
      description: 'Number of documents in the index',
    }),
    rawDocumentDbSize: t.Integer({
      format: 'u-int64',
      minimum: 0,
      maximum: 9007199254740991,
      description: 'Size of the documents database, in bytes.',
    }),
    avgDocumentSize: t.Integer({
      format: 'u-int64',
      minimum: 0,
      maximum: 9007199254740991,
      description: 'Average size of a document in the documents database.',
    }),
    isIndexing: t.Boolean({
      description: 'Whether or not the index is currently ingesting document',
    }),
    numberOfEmbeddings: t.Optional(
      t.Union([
        t.Integer({
          format: 'u-int64',
          minimum: 0,
          maximum: 9007199254740991,
          description: 'Number of embeddings in the index',
        }),
        t.Null(),
      ]),
    ),
    numberOfEmbeddedDocuments: t.Optional(
      t.Union([
        t.Integer({
          format: 'u-int64',
          minimum: 0,
          maximum: 9007199254740991,
          description: 'Number of embedded documents in the index',
        }),
        t.Null(),
      ]),
    ),
    fieldDistribution: t.Record(
      t.String(),
      t.Integer({ format: 'u-int64', minimum: 0, maximum: 9007199254740991 }),
      {
        description:
          'Association of every field name with the number of times it occurs in the documents.',
      },
    ),
  },
  { description: 'Stats of an `Index`, as known to the `stats` route.' },
)

export const IndexViewSchema = t.Object({
  uid: t.String({ description: 'Unique identifier for the index' }),
  createdAt: t.Date({ description: 'An `RFC 3339` format for date/time/duration.' }),
  updatedAt: t.Date({ description: 'An `RFC 3339` format for date/time/duration.' }),
  primaryKey: t.Optional(
    t.Union([t.String({ description: 'Custom primaryKey for documents' }), t.Null()]),
  ),
})

export const KeyViewSchema = t.Object({
  name: t.Optional(
    t.Union([t.String({ description: 'The name of the API Key if any' }), t.Null()]),
  ),
  description: t.Optional(
    t.Union([t.String({ description: 'The description of the API Key if any' }), t.Null()]),
  ),
  key: t.String({ description: 'The actual API Key you can send to Meilisearch' }),
  uid: t.String({
    format: 'uuid',
    description: 'The `Uuid` specified while creating the key or autogenerated by Meilisearch.',
  }),
  actions: t.Array(ActionSchema, { description: 'The actions accessible with this key.' }),
  indexes: t.Array(t.String(), { description: 'The indexes accessible with this key.' }),
  expiresAt: t.Optional(
    t.Union([
      t.Date({
        description:
          'The expiration date of the key. Once this timestamp is exceeded the key is not deleted but cannot be used anymore.',
      }),
      t.Null(),
    ]),
  ),
  createdAt: t.Readonly(
    t.Date({ description: 'The date of creation of this API Key.', readOnly: true }),
  ),
  updatedAt: t.Readonly(
    t.Date({ description: 'The date of the last update made on this key.', readOnly: true }),
  ),
})

export const RemoteSchema = t.Object({
  url: t.Optional(
    t.Union([
      t.String({
        example: {
          'ms-0': { url: 'http://localhost:7700', searchApiKey: null },
          'ms-1': { url: 'http://localhost:7701', searchApiKey: 'foo' },
          'ms-2': { url: 'http://localhost:7702', searchApiKey: 'bar' },
        },
      }),
      t.Null(),
    ]),
  ),
  searchApiKey: t.Optional(
    t.Union([t.String({ example: 'XWnBI8QHUc-4IlqbKPLUDuhftNq19mQtjc6JvmivzJU' }), t.Null()]),
  ),
})

export const NetworkSchema = t.Object({
  remotes: t.Optional(
    t.Union([t.Record(t.String(), RemoteSchema, { example: 'http://localhost:7700' }), t.Null()]),
  ),
  self: t.Optional(t.Union([t.String({ example: 'ms-00' }), t.Null()])),
})

export const PaginationViewIndexViewSchema = t.Object({
  results: t.Array(
    t.Object({
      uid: t.String({ description: 'Unique identifier for the index' }),
      createdAt: t.Date({ description: 'An `RFC 3339` format for date/time/duration.' }),
      updatedAt: t.Date({ description: 'An `RFC 3339` format for date/time/duration.' }),
      primaryKey: t.Optional(
        t.Union([t.String({ description: 'Custom primaryKey for documents' }), t.Null()]),
      ),
    }),
  ),
  offset: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
  limit: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
  total: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
})

export const PaginationViewKeyViewSchema = t.Object({
  results: t.Array(
    t.Object({
      name: t.Optional(
        t.Union([t.String({ description: 'The name of the API Key if any' }), t.Null()]),
      ),
      description: t.Optional(
        t.Union([t.String({ description: 'The description of the API Key if any' }), t.Null()]),
      ),
      key: t.String({ description: 'The actual API Key you can send to Meilisearch' }),
      uid: t.String({
        format: 'uuid',
        description: 'The `Uuid` specified while creating the key or autogenerated by Meilisearch.',
      }),
      actions: t.Array(ActionSchema, { description: 'The actions accessible with this key.' }),
      indexes: t.Array(t.String(), { description: 'The indexes accessible with this key.' }),
      expiresAt: t.Optional(
        t.Union([
          t.Date({
            description:
              'The expiration date of the key. Once this timestamp is exceeded the key is not deleted but cannot be used anymore.',
          }),
          t.Null(),
        ]),
      ),
      createdAt: t.Readonly(
        t.Date({ description: 'The date of creation of this API Key.', readOnly: true }),
      ),
      updatedAt: t.Readonly(
        t.Date({ description: 'The date of the last update made on this key.', readOnly: true }),
      ),
    }),
  ),
  offset: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
  limit: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
  total: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
})

export const PaginationViewValueSchema = t.Object({
  results: t.Array(t.Unknown()),
  offset: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
  limit: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
  total: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
})

export const PatchApiKeySchema = t.Object({
  description: t.Optional(
    t.Union([
      t.String({ example: 'This key is used to update documents in the products index' }),
      t.Null(),
    ]),
  ),
  name: t.Optional(t.Union([t.String({ example: 'Indexing Products API key' }), t.Null()])),
})

export const ProximityPrecisionViewSchema = t.UnionEnum(['byWord', 'byAttribute'], {
  default: undefined,
})

export const RankingRuleViewSchema = t.Union([
  t.Literal('Words', {
    description:
      'Sorted by decreasing number of matched query terms.\nQuery words at the front of an attribute is considered better than if it was at the back.',
  }),
  t.Literal('Typo', { description: 'Sorted by increasing number of typos.' }),
  t.Literal('Proximity', {
    description: 'Sorted by increasing distance between matched query terms.',
  }),
  t.Literal('Attribute', {
    description:
      'Documents with quey words contained in more important\nattributes are considered better.',
  }),
  t.Literal('Sort', {
    description:
      'Dynamically sort at query time the documents. None, one or multiple Asc/Desc sortable\nattributes can be used in place of this criterion at query time.',
  }),
  t.Literal('Exactness', {
    description: 'Sorted by the similarity of the matched words with the query words.',
  }),
  t.Object(
    { Asc: t.String({ description: 'Sorted by the increasing value of the field specified.' }) },
    { description: 'Sorted by the increasing value of the field specified.' },
  ),
  t.Object(
    { Desc: t.String({ description: 'Sorted by the decreasing value of the field specified.' }) },
    { description: 'Sorted by the decreasing value of the field specified.' },
  ),
])

export const RuntimeTogglableFeaturesSchema = t.Object({
  metrics: t.Optional(t.Union([t.Boolean(), t.Null()])),
  logsRoute: t.Optional(t.Union([t.Boolean(), t.Null()])),
  editDocumentsByFunction: t.Optional(t.Union([t.Boolean(), t.Null()])),
  containsFilter: t.Optional(t.Union([t.Boolean(), t.Null()])),
  network: t.Optional(t.Union([t.Boolean(), t.Null()])),
  getTaskDocumentsRoute: t.Optional(t.Union([t.Boolean(), t.Null()])),
  compositeEmbedders: t.Optional(t.Union([t.Boolean(), t.Null()])),
  chatCompletions: t.Optional(t.Union([t.Boolean(), t.Null()])),
})

export const SearchQuerySchema = t.Object({
  q: t.Optional(t.Union([t.String(), t.Null()])),
  vector: t.Optional(t.Union([t.Array(t.Number({ format: 'float' })), t.Null()])),
  hybrid: t.Optional(t.Union([t.Null(), HybridQuerySchema])),
  offset: t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 }),
  limit: t.Integer({ minimum: 0, maximum: 9007199254740991, default: 20 }),
  page: t.Optional(t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Null()])),
  hits_per_page: t.Optional(
    t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Null()]),
  ),
  attributes_to_retrieve: t.Optional(
    t.Union([t.Array(t.String(), { uniqueItems: true }), t.Null()]),
  ),
  retrieve_vectors: t.Boolean(),
  attributes_to_crop: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
  crop_length: t.Integer({ minimum: 0, maximum: 9007199254740991, default: 10 }),
  attributes_to_highlight: t.Optional(
    t.Union([t.Array(t.String(), { uniqueItems: true }), t.Null()]),
  ),
  show_matches_position: t.Boolean(),
  show_ranking_score: t.Boolean(),
  show_ranking_score_details: t.Boolean(),
  filter: t.Optional(t.Unknown()),
  sort: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
  distinct: t.Optional(t.Union([t.String(), t.Null()])),
  facets: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
  highlight_pre_tag: t.String({ default: '<em>' }),
  highlight_post_tag: t.String({ default: '</em>' }),
  crop_marker: t.String({ default: '…' }),
  matching_strategy: MatchingStrategySchema,
  attributes_to_search_on: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
  ranking_score_threshold: t.Optional(t.Union([t.Null(), RankingScoreThresholdSchema])),
  locales: t.Optional(t.Union([t.Array(LocaleSchema), t.Null()])),
})

export const SearchResultSchema = t.Intersect([
  HitsInfoSchema,
  t.Object({
    hits: t.Array(SearchHitSchema),
    query: t.String(),
    processingTimeMs: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
    facetDistribution: t.Optional(t.Union([t.Record(t.String(), t.Unknown()), t.Null()])),
    facetStats: t.Optional(t.Union([t.Record(t.String(), FacetStatsSchema), t.Null()])),
    semanticHitCount: t.Optional(
      t.Union([t.Integer({ format: 'u-int32', minimum: 0, maximum: 9007199254740991 }), t.Null()]),
    ),
  }),
])

export const SearchResultWithIndexSchema = t.Intersect([
  SearchResultSchema,
  t.Object({ indexUid: t.String() }),
])

export const SearchResultsSchema = t.Object({ results: t.Array(SearchResultWithIndexSchema) })

export const SettingsCheckedSchema = t.Object(
  {
    displayedAttributes: t.Optional(
      t.Union([
        t.Array(t.String(), {
          example: ['id', 'title', 'description', 'url'],
          description: 'Fields displayed in the returned documents.',
        }),
        t.Null(),
      ]),
    ),
    searchableAttributes: t.Optional(
      t.Union([
        t.Array(t.String(), {
          example: ['title', 'description'],
          description:
            'Fields in which to search for matching query words sorted by order of importance.',
        }),
        t.Null(),
      ]),
    ),
    filterableAttributes: t.Optional(
      t.Union([
        t.Array(FilterableAttributesRuleSchema, {
          example: ['release_date', 'genre'],
          description:
            'Attributes to use for faceting and filtering. See [Filtering and Faceted Search](https://www.meilisearch.com/docs/learn/filtering_and_sorting/search_with_facet_filters).',
        }),
        t.Null(),
      ]),
    ),
    sortableAttributes: t.Optional(
      t.Union([
        t.Array(t.String(), {
          example: ['release_date'],
          description: 'Attributes to use when sorting search results.',
        }),
        t.Null(),
      ]),
    ),
    rankingRules: t.Optional(
      t.Union([
        t.Array(t.String(), {
          example: ['words', 'typo', 'proximity', 'attribute', 'exactness'],
          description:
            'List of ranking rules sorted by order of importance. The order is customizable.\n[A list of ordered built-in ranking rules](https://www.meilisearch.com/docs/learn/relevancy/relevancy).',
        }),
        t.Null(),
      ]),
    ),
    stopWords: t.Optional(
      t.Union([
        t.Array(t.String(), {
          example: ['the', 'a', 'them', 'their'],
          description: 'List of words ignored when present in search queries.',
        }),
        t.Null(),
      ]),
    ),
    nonSeparatorTokens: t.Optional(
      t.Union([
        t.Array(t.String(), {
          example: [' ', '\n'],
          description: 'List of characters not delimiting where one term begins and ends.',
        }),
        t.Null(),
      ]),
    ),
    separatorTokens: t.Optional(
      t.Union([
        t.Array(t.String(), {
          example: ['S'],
          description: 'List of characters delimiting where one term begins and ends.',
        }),
        t.Null(),
      ]),
    ),
    dictionary: t.Optional(
      t.Union([
        t.Array(t.String(), {
          example: ['iPhone pro'],
          description: 'List of strings Meilisearch should parse as a single term.',
        }),
        t.Null(),
      ]),
    ),
    synonyms: t.Optional(
      t.Union([
        t.Record(t.String(), t.Array(t.String()), {
          example: { he: ['she', 'they', 'them'], phone: ['iPhone', 'android'] },
          description:
            'List of associated words treated similarly. A word associated to an array of word as synonyms.',
        }),
        t.Null(),
      ]),
    ),
    distinctAttribute: t.Optional(
      t.Union([
        t.String({
          example: 'sku',
          description:
            'Search returns documents with distinct (different) values of the given field.',
        }),
        t.Null(),
      ]),
    ),
    proximityPrecision: t.Optional(
      t.Union([
        t.String({
          example: 'byAttribute',
          description: 'Precision level when calculating the proximity ranking rule.',
        }),
        t.Null(),
      ]),
    ),
    typoTolerance: t.Optional(t.Union([t.Null(), TypoSettingsSchema])),
    faceting: t.Optional(t.Union([t.Null(), FacetingSettingsSchema])),
    pagination: t.Optional(t.Union([t.Null(), PaginationSettingsSchema])),
    embedders: t.Optional(
      t.Union([
        t.Record(t.String(), SettingEmbeddingSettingsSchema, {
          description: 'Embedder required for performing semantic search queries.',
        }),
        t.Null(),
      ]),
    ),
    searchCutoffMs: t.Optional(
      t.Union([
        t.Integer({
          format: 'u-int64',
          minimum: 0,
          maximum: 9007199254740991,
          example: 50,
          description: 'Maximum duration of a search query.',
        }),
        t.Null(),
      ]),
    ),
    localizedAttributes: t.Optional(
      t.Union([t.Array(LocalizedAttributesRuleViewSchema, { example: 50 }), t.Null()]),
    ),
    facetSearch: t.Optional(t.Union([t.Boolean({ example: true }), t.Null()])),
    prefixSearch: t.Optional(t.Union([t.Null(), PrefixSearchSettingsSchema])),
    chat: t.Optional(t.Union([t.Null(), ChatSettingsSchema])),
  },
  {
    additionalProperties: false,
    description:
      'Holds all the settings for an index. `T` can either be `Checked` if they represents settings\nwhose validity is guaranteed, or `Unchecked` if they need to be validated. In the later case, a\ncall to `check` will return a `Settings<Checked>` from a `Settings<Unchecked>`.',
  },
)

export const SimilarQuerySchema = t.Object({
  id: t.String(),
  offset: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
  limit: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
  filter: t.Optional(t.Unknown()),
  embedder: t.String(),
  attributes_to_retrieve: t.Optional(
    t.Union([t.Array(t.String(), { uniqueItems: true }), t.Null()]),
  ),
  retrieve_vectors: t.Boolean(),
  show_ranking_score: t.Boolean(),
  show_ranking_score_details: t.Boolean(),
  ranking_score_threshold: t.Number({ format: 'double' }),
})

export const SimilarResultSchema = t.Intersect([
  HitsInfoSchema,
  t.Object({
    hits: t.Array(SearchHitSchema),
    id: t.String(),
    processingTimeMs: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
  }),
])

export const StatsSchema = t.Object({
  databaseSize: t.Integer({
    format: 'u-int64',
    minimum: 0,
    maximum: 9007199254740991,
    description: 'The disk space used by the database, in bytes.',
  }),
  usedDatabaseSize: t.Integer({
    format: 'u-int64',
    minimum: 0,
    maximum: 9007199254740991,
    description: 'The size of the database, in bytes.',
  }),
  lastUpdate: t.Optional(
    t.Union([
      t.Date({
        description:
          'The date of the last update in the RFC 3339 formats. Can be `null` if no update has ever been processed.',
      }),
      t.Null(),
    ]),
  ),
  indexes: t.Record(t.String(), IndexStatsSchema, {
    description: 'The stats of every individual index your API key lets you access.',
  }),
})

export const SummarizedTaskViewSchema = t.Object({
  taskUid: t.Integer({
    format: 'u-int32',
    minimum: 0,
    maximum: 9007199254740991,
    description: 'The task unique identifier.',
  }),
  indexUid: t.Optional(
    t.Union([
      t.String({
        description:
          'The index affected by this task. May be `null` if the task is not linked to any index.',
      }),
      t.Null(),
    ]),
  ),
  status: StatusSchema,
  type: KindSchema,
  enqueuedAt: t.Date({ description: 'The date on which the task was enqueued.' }),
})

export const SwapIndexesPayloadSchema = t.Object({
  indexes: t.Array(IndexUidSchema, { description: 'Array of the two indexUids to be swapped' }),
})

export const UncheckedSchema = t.Unknown()

export const UpdateIndexRequestSchema = t.Object({
  primaryKey: t.Optional(
    t.Union([t.String({ description: 'The new primary key of the index' }), t.Null()]),
  ),
})

export const UpdateStderrLogsSchema = t.Object({
  target: t.String({
    example: 'milli=trace,index_scheduler,actix_web=off',
    description:
      'Lets you specify which parts of the code you want to inspect and is formatted like that: code_part=log_level,code_part=log_level\n- If the `code_part` is missing, then the `log_level` will be applied to everything.\n- If the `log_level` is missing, then the `code_part` will be selected in `info` log level.',
    default: 'info',
  }),
})

export const VersionResponseSchema = t.Object({
  commitSha: t.String({ description: 'The commit used to compile this build of Meilisearch.' }),
  commitDate: t.String({ description: 'The date of this build.' }),
  pkgVersion: t.String({ description: 'The version of Meilisearch.' }),
})
