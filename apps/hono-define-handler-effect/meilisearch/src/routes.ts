import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const ActionSchema = Schema.Literals([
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

export type Action = Schema.Schema.Type<typeof ActionSchema>

export const U32Schema = Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))

export type U32 = Schema.Schema.Type<typeof U32Schema>

export const ProgressStepViewSchema = Schema.Struct({
  currentStep: Schema.String,
  finished: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  total: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
})

export type ProgressStepView = Schema.Schema.Type<typeof ProgressStepViewSchema>

export const ProgressViewSchema = Schema.Struct({
  steps: Schema.Array(ProgressStepViewSchema),
  percentage: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ),
})

export type ProgressView = Schema.Schema.Type<typeof ProgressViewSchema>

export const AttributePatternsSchema = Schema.Struct({
  patterns: Schema.Array(Schema.String).annotate({
    jsonSchemaExamples: [['title', 'overview_*', 'release_date']],
  }),
})

export type AttributePatterns = Schema.Schema.Type<typeof AttributePatternsSchema>

export const FilterFeaturesSchema = Schema.StructWithRest(
  Schema.Struct({
    equality: Schema.optionalKey(Schema.Boolean),
    comparison: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['equality', 'comparison'].includes(key)),
  ),
)

export type FilterFeatures = Schema.Schema.Type<typeof FilterFeaturesSchema>

export const FilterableAttributesFeaturesSchema = Schema.StructWithRest(
  Schema.Struct({
    facetSearch: Schema.optionalKey(Schema.Boolean),
    filter: Schema.optionalKey(FilterFeaturesSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['facetSearch', 'filter'].includes(key)),
  ),
)

export type FilterableAttributesFeatures = Schema.Schema.Type<
  typeof FilterableAttributesFeaturesSchema
>

export const FilterableAttributesPatternsSchema = Schema.StructWithRest(
  Schema.Struct({
    attributePatterns: AttributePatternsSchema,
    features: Schema.optionalKey(FilterableAttributesFeaturesSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['attributePatterns', 'features'].includes(key)),
  ),
)

export type FilterableAttributesPatterns = Schema.Schema.Type<
  typeof FilterableAttributesPatternsSchema
>

export const FilterableAttributesRuleSchema = Schema.Union([
  Schema.String,
  FilterableAttributesPatternsSchema,
])

export type FilterableAttributesRule = Schema.Schema.Type<typeof FilterableAttributesRuleSchema>

export const MinWordSizeTyposSettingSchema = Schema.StructWithRest(
  Schema.Struct({
    oneTypo: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate(
        { jsonSchemaExamples: [5] },
      ),
    ),
    twoTypos: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate(
        { jsonSchemaExamples: [9] },
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['oneTypo', 'twoTypos'].includes(key)),
  ),
)

export type MinWordSizeTyposSetting = Schema.Schema.Type<typeof MinWordSizeTyposSettingSchema>

export const TypoSettingsSchema = Schema.StructWithRest(
  Schema.Struct({
    enabled: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({ jsonSchemaExamples: [true] }),
    ),
    minWordSizeForTypos: Schema.optionalKey(
      Schema.Union([Schema.Null, MinWordSizeTyposSettingSchema]),
    ),
    disableOnWords: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String).check(Schema.isUnique())).annotate({
        jsonSchemaExamples: [['iPhone', 'phone']],
      }),
    ),
    disableOnAttributes: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String).check(Schema.isUnique())).annotate({
        jsonSchemaExamples: [['uuid', 'url']],
      }),
    ),
    disableOnNumbers: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({ jsonSchemaExamples: [true] }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'enabled',
        'minWordSizeForTypos',
        'disableOnWords',
        'disableOnAttributes',
        'disableOnNumbers',
      ].includes(key),
    ),
  ),
)

export type TypoSettings = Schema.Schema.Type<typeof TypoSettingsSchema>

export const FacetValuesSortSchema = Schema.Literals(['alpha', 'count'])

export type FacetValuesSort = Schema.Schema.Type<typeof FacetValuesSortSchema>

export const FacetingSettingsSchema = Schema.StructWithRest(
  Schema.Struct({
    maxValuesPerFacet: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate(
        { jsonSchemaExamples: [10] },
      ),
    ),
    sortFacetValuesBy: Schema.optionalKey(
      Schema.NullOr(Schema.Record(Schema.String, FacetValuesSortSchema)).annotate({
        jsonSchemaExamples: [{ genre: 'count' }],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['maxValuesPerFacet', 'sortFacetValuesBy'].includes(key)),
  ),
)

export type FacetingSettings = Schema.Schema.Type<typeof FacetingSettingsSchema>

export const PaginationSettingsSchema = Schema.StructWithRest(
  Schema.Struct({
    maxTotalHits: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate(
        { jsonSchemaExamples: [250] },
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['maxTotalHits'].includes(key))),
)

export type PaginationSettings = Schema.Schema.Type<typeof PaginationSettingsSchema>

export const EmbedderSourceSchema = Schema.Literals([
  'openAi',
  'huggingFace',
  'ollama',
  'userProvided',
  'rest',
  'composite',
])

export type EmbedderSource = Schema.Schema.Type<typeof EmbedderSourceSchema>

export const OverridePoolingSchema = Schema.Literals(['useModel', 'forceCls', 'forceMean'])

export type OverridePooling = Schema.Schema.Type<typeof OverridePoolingSchema>

export const SubEmbeddingSettingsSchema = Schema.StructWithRest(
  Schema.Struct({
    source: Schema.optionalKey(
      Schema.Union([
        Schema.Null,
        EmbedderSourceSchema.annotate({
          description:
            'The source used to provide the embeddings.\n\nWhich embedder parameters are available and mandatory is determined by the value of this setting.\n\n# 🔄 Reindexing\n\n- 🏗️ Changing the value of this parameter always regenerates embeddings.\n\n# Defaults\n\n- Defaults to `openAi`',
        }),
      ]),
    ),
    model: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The name of the model to use.\n\n# Mandatory\n\n- This parameter is mandatory for source `ollama`\n\n# Availability\n\n- This parameter is available for sources `openAi`, `huggingFace`, `ollama`\n\n# 🔄 Reindexing\n\n- 🏗️ Changing the value of this parameter always regenerates embeddings.\n\n# Defaults\n\n- For source `openAi`, defaults to `text-embedding-3-small`\n- For source `huggingFace`, defaults to `BAAI/bge-base-en-v1.5`',
      }),
    ),
    revision: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The revision (commit SHA1) of the model to use.\n\nIf unspecified, Meilisearch picks the latest revision of the model.\n\n# Availability\n\n- This parameter is available for source `huggingFace`\n\n# 🔄 Reindexing\n\n- 🏗️ Changing the value of this parameter always regenerates embeddings\n\n# Defaults\n\n- When `model` is set to default, defaults to `617ca489d9e86b49b8167676d8220688b99db36e`\n- Otherwise, defaults to `null`',
      }),
    ),
    pooling: Schema.optionalKey(
      Schema.Union([
        Schema.Null,
        OverridePoolingSchema.annotate({
          description:
            'The pooling method to use.\n\n# Availability\n\n- This parameter is available for source `huggingFace`\n\n# 🔄 Reindexing\n\n- 🏗️ Changing the value of this parameter always regenerates embeddings\n\n# Defaults\n\n- Defaults to `useModel`\n\n# Compatibility Note\n\n- Embedders created before this parameter was available default to `forceMean` to preserve the existing behavior.',
        }),
      ]),
    ),
    apiKey: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The API key to pass to the remote embedder while making requests.\n\n# Availability\n\n- This parameter is available for source `openAi`, `ollama`, `rest`\n\n# 🔄 Reindexing\n\n- 🌱 Changing the value of this parameter never regenerates embeddings\n\n# Defaults\n\n- For source `openAi`, the key is read from `OPENAI_API_KEY`, then `MEILI_OPENAI_API_KEY`.\n- For other sources, no bearer token is sent if this parameter is not set.\n\n# Note\n\n- This setting is partially hidden when returned by the settings',
      }),
    ),
    dimensions: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The expected dimensions of the embeddings produced by this embedder.\n\n# Mandatory\n\n- This parameter is mandatory for source `userProvided`\n\n# Availability\n\n- This parameter is available for source `openAi`, `ollama`, `rest`, `userProvided`\n\n# 🔄 Reindexing\n\n- 🏗️ When the source is `openAi`, changing the value of this parameter always regenerates embeddings\n- 🌱 For other sources, changing the value of this parameter never regenerates embeddings\n\n# Defaults\n\n- For source `openAi`, the dimensions is the maximum allowed by the model.\n- For sources `ollama` and `rest`, the dimensions are inferred by embedding a sample text.',
      }),
    ),
    documentTemplate: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description:
          'A liquid template used to render documents to a text that can be embedded.\n\nMeillisearch interpolates the template for each document and sends the resulting text to the embedder.\nThe embedder then generates document vectors based on this text.\n\n# Availability\n\n- This parameter is available for source `openAi`, `huggingFace`, `ollama` and `rest\n\n# 🔄 Reindexing\n\n- 🏗️ When modified, embeddings are regenerated for documents whose rendering through the template produces a different text.',
      }),
    ),
    documentTemplateMaxBytes: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate(
        {
          description:
            'Rendered texts are truncated to this size.\n\n# Availability\n\n- This parameter is available for source `openAi`, `huggingFace`, `ollama` and `rest`\n\n# 🔄 Reindexing\n\n- 🏗️ When increased, embeddings are regenerated for documents whose rendering through the template produces a different text.\n- 🌱 When decreased, embeddings are never regenerated\n\n# Default\n\n- Defaults to 400',
        },
      ),
    ),
    url: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'URL to reach the remote embedder.\n\n# Mandatory\n\n- This parameter is mandatory for source `rest`\n\n# Availability\n\n- This parameter is available for source `openAi`, `ollama` and `rest`\n\n# 🔄 Reindexing\n\n- 🌱 When modified for source `openAi`, embeddings are never regenerated\n- 🏗️ When modified for sources `ollama` and `rest`, embeddings are always regenerated',
      }),
    ),
    request: Schema.optionalKey(
      Schema.Unknown.annotate({
        description:
          'Template request to send to the remote embedder.\n\n# Mandatory\n\n- This parameter is mandatory for source `rest`\n\n# Availability\n\n- This parameter is available for source `rest`\n\n# 🔄 Reindexing\n\n- 🏗️ Changing the value of this parameter always regenerates embeddings',
      }),
    ),
    response: Schema.optionalKey(
      Schema.Unknown.annotate({
        description:
          'Template response indicating how to find the embeddings in the response from the remote embedder.\n\n# Mandatory\n\n- This parameter is mandatory for source `rest`\n\n# Availability\n\n- This parameter is available for source `rest`\n\n# 🔄 Reindexing\n\n- 🏗️ Changing the value of this parameter always regenerates embeddings',
      }),
    ),
    headers: Schema.optionalKey(
      Schema.NullOr(Schema.Record(Schema.String, Schema.String)).annotate({
        description:
          'Additional headers to send to the remote embedder.\n\n# Availability\n\n- This parameter is available for source `rest`\n\n# 🔄 Reindexing\n\n- 🌱 Changing the value of this parameter never regenerates embeddings',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'source',
        'model',
        'revision',
        'pooling',
        'apiKey',
        'dimensions',
        'documentTemplate',
        'documentTemplateMaxBytes',
        'url',
        'request',
        'response',
        'headers',
      ].includes(key),
    ),
  ),
)

export type SubEmbeddingSettings = Schema.Schema.Type<typeof SubEmbeddingSettingsSchema>

export const DistributionShiftSchema = Schema.Struct({
  current_mean: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({
    description:
      'Value where the results are "packed".\n\nSimilarity scores are translated so that they are packed around 0.5 instead',
  }),
  current_sigma: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({
    description:
      'standard deviation of a similarity score.\n\nSet below 0.4 to make the results less packed around the mean, and above 0.4 to make them more packed.',
  }),
}).annotate({
  description:
    'Describes the mean and sigma of distribution of embedding similarity in the embedding space.\n\nThe intended use is to make the similarity score more comparable to the regular ranking score.\nThis allows to correct effects where results are too "packed" around a certain value.',
})

export type DistributionShift = Schema.Schema.Type<typeof DistributionShiftSchema>

export const SettingEmbeddingSettingsSchema = Schema.Struct({
  inner: Schema.optionalKey(
    Schema.Union([
      Schema.Null,
      Schema.StructWithRest(
        Schema.Struct({
          source: Schema.optionalKey(
            Schema.Union([
              Schema.Null,
              EmbedderSourceSchema.annotate({
                description:
                  'The source used to provide the embeddings.\n\nWhich embedder parameters are available and mandatory is determined by the value of this setting.\n\n# 🔄 Reindexing\n\n- 🏗️ Changing the value of this parameter always regenerates embeddings.\n\n# Defaults\n\n- Defaults to `openAi`',
              }),
            ]),
          ),
          model: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The name of the model to use.\n\n# Mandatory\n\n- This parameter is mandatory for source `ollama`\n\n# Availability\n\n- This parameter is available for sources `openAi`, `huggingFace`, `ollama`\n\n# 🔄 Reindexing\n\n- 🏗️ Changing the value of this parameter always regenerates embeddings.\n\n# Defaults\n\n- For source `openAi`, defaults to `text-embedding-3-small`\n- For source `huggingFace`, defaults to `BAAI/bge-base-en-v1.5`',
            }),
          ),
          revision: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The revision (commit SHA1) of the model to use.\n\nIf unspecified, Meilisearch picks the latest revision of the model.\n\n# Availability\n\n- This parameter is available for source `huggingFace`\n\n# 🔄 Reindexing\n\n- 🏗️ Changing the value of this parameter always regenerates embeddings\n\n# Defaults\n\n- When `model` is set to default, defaults to `617ca489d9e86b49b8167676d8220688b99db36e`\n- Otherwise, defaults to `null`',
            }),
          ),
          pooling: Schema.optionalKey(
            Schema.Union([
              Schema.Null,
              OverridePoolingSchema.annotate({
                description:
                  'The pooling method to use.\n\n# Availability\n\n- This parameter is available for source `huggingFace`\n\n# 🔄 Reindexing\n\n- 🏗️ Changing the value of this parameter always regenerates embeddings\n\n# Defaults\n\n- Defaults to `useModel`\n\n# Compatibility Note\n\n- Embedders created before this parameter was available default to `forceMean` to preserve the existing behavior.',
              }),
            ]),
          ),
          apiKey: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The API key to pass to the remote embedder while making requests.\n\n# Availability\n\n- This parameter is available for source `openAi`, `ollama`, `rest`\n\n# 🔄 Reindexing\n\n- 🌱 Changing the value of this parameter never regenerates embeddings\n\n# Defaults\n\n- For source `openAi`, the key is read from `OPENAI_API_KEY`, then `MEILI_OPENAI_API_KEY`.\n- For other sources, no bearer token is sent if this parameter is not set.\n\n# Note\n\n- This setting is partially hidden when returned by the settings',
            }),
          ),
          dimensions: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The expected dimensions of the embeddings produced by this embedder.\n\n# Mandatory\n\n- This parameter is mandatory for source `userProvided`\n\n# Availability\n\n- This parameter is available for source `openAi`, `ollama`, `rest`, `userProvided`\n\n# 🔄 Reindexing\n\n- 🏗️ When the source is `openAi`, changing the value of this parameter always regenerates embeddings\n- 🌱 For other sources, changing the value of this parameter never regenerates embeddings\n\n# Defaults\n\n- For source `openAi`, the dimensions is the maximum allowed by the model.\n- For sources `ollama` and `rest`, the dimensions are inferred by embedding a sample text.',
            }),
          ),
          binaryQuantized: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Whether to binary quantize the embeddings of this embedder.\n\nBinary quantized embeddings are smaller than regular embeddings, which improves\ndisk usage and retrieval speed, at the cost of relevancy.\n\n# Availability\n\n- This parameter is available for all embedders\n\n# 🔄 Reindexing\n\n- 🏗️ When set to `true`, embeddings are not regenerated, but they are binary quantized, which takes time.\n\n# Defaults\n\n- Defaults to `false`\n\n# Note\n\nAs binary quantization is a destructive operation, it is not possible to disable again this setting after\nfirst enabling it. If you are unsure of whether the performance-relevancy tradeoff is right for you,\nwe recommend to use this parameter on a test index first.',
            }),
          ),
          documentTemplate: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'A liquid template used to render documents to a text that can be embedded.\n\nMeillisearch interpolates the template for each document and sends the resulting text to the embedder.\nThe embedder then generates document vectors based on this text.\n\n# Availability\n\n- This parameter is available for source `openAi`, `huggingFace`, `ollama` and `rest\n\n# 🔄 Reindexing\n\n- 🏗️ When modified, embeddings are regenerated for documents whose rendering through the template produces a different text.',
            }),
          ),
          documentTemplateMaxBytes: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            ).annotate({
              description:
                'Rendered texts are truncated to this size.\n\n# Availability\n\n- This parameter is available for source `openAi`, `huggingFace`, `ollama` and `rest`\n\n# 🔄 Reindexing\n\n- 🏗️ When increased, embeddings are regenerated for documents whose rendering through the template produces a different text.\n- 🌱 When decreased, embeddings are never regenerated\n\n# Default\n\n- Defaults to 400',
            }),
          ),
          url: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'URL to reach the remote embedder.\n\n# Mandatory\n\n- This parameter is mandatory for source `rest`\n\n# Availability\n\n- This parameter is available for source `openAi`, `ollama` and `rest`\n\n# 🔄 Reindexing\n\n- 🌱 When modified for source `openAi`, embeddings are never regenerated\n- 🏗️ When modified for sources `ollama` and `rest`, embeddings are always regenerated',
            }),
          ),
          request: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                'Template request to send to the remote embedder.\n\n# Mandatory\n\n- This parameter is mandatory for source `rest`\n\n# Availability\n\n- This parameter is available for source `rest`\n\n# 🔄 Reindexing\n\n- 🏗️ Changing the value of this parameter always regenerates embeddings',
            }),
          ),
          response: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                'Template response indicating how to find the embeddings in the response from the remote embedder.\n\n# Mandatory\n\n- This parameter is mandatory for source `rest`\n\n# Availability\n\n- This parameter is available for source `rest`\n\n# 🔄 Reindexing\n\n- 🏗️ Changing the value of this parameter always regenerates embeddings',
            }),
          ),
          headers: Schema.optionalKey(
            Schema.NullOr(Schema.Record(Schema.String, Schema.String)).annotate({
              description:
                'Additional headers to send to the remote embedder.\n\n# Availability\n\n- This parameter is available for source `rest`\n\n# 🔄 Reindexing\n\n- 🌱 Changing the value of this parameter never regenerates embeddings',
            }),
          ),
          searchEmbedder: Schema.optionalKey(
            Schema.Union([Schema.Null, SubEmbeddingSettingsSchema]),
          ),
          indexingEmbedder: Schema.optionalKey(
            Schema.Union([Schema.Null, SubEmbeddingSettingsSchema]),
          ),
          distribution: Schema.optionalKey(
            Schema.Union([
              Schema.Null,
              DistributionShiftSchema.annotate({
                description:
                  'Affine transformation applied to the semantic score to make it more comparable to the ranking score.\n\n# Availability\n\n- This parameter is available for all embedders\n\n# 🔄 Reindexing\n\n- 🌱 Changing the value of this parameter never regenerates embeddings',
              }),
            ]),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            [
              'source',
              'model',
              'revision',
              'pooling',
              'apiKey',
              'dimensions',
              'binaryQuantized',
              'documentTemplate',
              'documentTemplateMaxBytes',
              'url',
              'request',
              'response',
              'headers',
              'searchEmbedder',
              'indexingEmbedder',
              'distribution',
            ].includes(key),
          ),
        ),
      ),
    ]),
  ),
}).annotate({
  description:
    '"Technical" type that is required due to utoipa.\n\nWe did not find a way to implement [`utoipa::ToSchema`] for the [`Setting`] enum,\nbut most types can use the `value_type` macro parameter to workaround that issue.\n\nHowever that type is used in the settings route, including through the macro that auto-generate\nall the settings route, so we can\'t remap the `value_type`.',
})

export type SettingEmbeddingSettings = Schema.Schema.Type<typeof SettingEmbeddingSettingsSchema>

export const LocaleSchema = Schema.Literals([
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

export type Locale = Schema.Schema.Type<typeof LocaleSchema>

export const LocalizedAttributesRuleViewSchema = Schema.Struct({
  attributePatterns: AttributePatternsSchema,
  locales: Schema.Array(LocaleSchema),
})

export type LocalizedAttributesRuleView = Schema.Schema.Type<
  typeof LocalizedAttributesRuleViewSchema
>

export const PrefixSearchSettingsSchema = Schema.Literals(['indexingTime', 'disabled'])

export type PrefixSearchSettings = Schema.Schema.Type<typeof PrefixSearchSettingsSchema>

export const HybridQuerySchema = Schema.Struct({
  semanticRatio: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  embedder: Schema.String,
})

export type HybridQuery = Schema.Schema.Type<typeof HybridQuerySchema>

export const MatchingStrategySchema = Schema.Literals(['last', 'all', 'frequency']).annotate({
  description:
    'This is unfortunately a duplication of the struct in <meilisearch/src/search/mod.rs>.\nThe reason why it is duplicated is because milli cannot depend on meilisearch. It would be cyclic imports.',
})

export type MatchingStrategy = Schema.Schema.Type<typeof MatchingStrategySchema>

export const RankingScoreThresholdSchema = Schema.Number

export type RankingScoreThreshold = Schema.Schema.Type<typeof RankingScoreThresholdSchema>

export const ChatSearchParamsSchema = Schema.StructWithRest(
  Schema.Struct({
    hybrid: Schema.optionalKey(Schema.Union([Schema.Null, HybridQuerySchema])),
    limit: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
    ),
    sort: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    distinct: Schema.optionalKey(Schema.NullOr(Schema.String)),
    matchingStrategy: Schema.optionalKey(Schema.Union([Schema.Null, MatchingStrategySchema])),
    attributesToSearchOn: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    rankingScoreThreshold: Schema.optionalKey(
      Schema.Union([Schema.Null, RankingScoreThresholdSchema]),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'hybrid',
        'limit',
        'sort',
        'distinct',
        'matchingStrategy',
        'attributesToSearchOn',
        'rankingScoreThreshold',
      ].includes(key),
    ),
  ),
)

export type ChatSearchParams = Schema.Schema.Type<typeof ChatSearchParamsSchema>

export const ChatSettingsSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(Schema.NullOr(Schema.String)),
    documentTemplate: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'A liquid template used to render documents to a text that can be embedded.\n\nMeillisearch interpolates the template for each document and sends the resulting text to the embedder.\nThe embedder then generates document vectors based on this text.',
      }),
    ),
    documentTemplateMaxBytes: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate(
        { description: 'Rendered texts are truncated to this size. Defaults to 400.' },
      ),
    ),
    searchParameters: Schema.optionalKey(
      Schema.Union([
        Schema.Null,
        ChatSearchParamsSchema.annotate({
          description: 'The search parameters to use for the LLM.',
        }),
      ]),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['description', 'documentTemplate', 'documentTemplateMaxBytes', 'searchParameters'].includes(
        key,
      ),
    ),
  ),
)

export type ChatSettings = Schema.Schema.Type<typeof ChatSettingsSchema>

export const SettingsUncheckedSchema = Schema.StructWithRest(
  Schema.Struct({
    displayedAttributes: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String)).annotate({
        description: 'Fields displayed in the returned documents.',
        jsonSchemaExamples: [['id', 'title', 'description', 'url']],
      }),
    ),
    searchableAttributes: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String)).annotate({
        description:
          'Fields in which to search for matching query words sorted by order of importance.',
        jsonSchemaExamples: [['title', 'description']],
      }),
    ),
    filterableAttributes: Schema.optionalKey(
      Schema.NullOr(Schema.Array(FilterableAttributesRuleSchema)).annotate({
        description:
          'Attributes to use for faceting and filtering. See [Filtering and Faceted Search](https://www.meilisearch.com/docs/learn/filtering_and_sorting/search_with_facet_filters).',
        jsonSchemaExamples: [['release_date', 'genre']],
      }),
    ),
    sortableAttributes: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String)).annotate({
        description: 'Attributes to use when sorting search results.',
        jsonSchemaExamples: [['release_date']],
      }),
    ),
    rankingRules: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String)).annotate({
        description:
          'List of ranking rules sorted by order of importance. The order is customizable.\n[A list of ordered built-in ranking rules](https://www.meilisearch.com/docs/learn/relevancy/relevancy).',
        jsonSchemaExamples: [['words', 'typo', 'proximity', 'attribute', 'exactness']],
      }),
    ),
    stopWords: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String)).annotate({
        description: 'List of words ignored when present in search queries.',
        jsonSchemaExamples: [['the', 'a', 'them', 'their']],
      }),
    ),
    nonSeparatorTokens: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String)).annotate({
        description: 'List of characters not delimiting where one term begins and ends.',
        jsonSchemaExamples: [[' ', '\n']],
      }),
    ),
    separatorTokens: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String)).annotate({
        description: 'List of characters delimiting where one term begins and ends.',
        jsonSchemaExamples: [['S']],
      }),
    ),
    dictionary: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String)).annotate({
        description: 'List of strings Meilisearch should parse as a single term.',
        jsonSchemaExamples: [['iPhone pro']],
      }),
    ),
    synonyms: Schema.optionalKey(
      Schema.NullOr(Schema.Record(Schema.String, Schema.Array(Schema.String))).annotate({
        description:
          'List of associated words treated similarly. A word associated to an array of word as synonyms.',
        jsonSchemaExamples: [{ he: ['she', 'they', 'them'], phone: ['iPhone', 'android'] }],
      }),
    ),
    distinctAttribute: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'Search returns documents with distinct (different) values of the given field.',
        jsonSchemaExamples: ['sku'],
      }),
    ),
    proximityPrecision: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Precision level when calculating the proximity ranking rule.',
        jsonSchemaExamples: ['byAttribute'],
      }),
    ),
    typoTolerance: Schema.optionalKey(
      Schema.Union([
        Schema.Null,
        TypoSettingsSchema.annotate({ description: 'Customize typo tolerance feature.' }),
      ]),
    ),
    faceting: Schema.optionalKey(
      Schema.Union([
        Schema.Null,
        FacetingSettingsSchema.annotate({ description: 'Faceting settings.' }),
      ]),
    ),
    pagination: Schema.optionalKey(
      Schema.Union([
        Schema.Null,
        PaginationSettingsSchema.annotate({ description: 'Pagination settings.' }),
      ]),
    ),
    embedders: Schema.optionalKey(
      Schema.NullOr(Schema.Record(Schema.String, SettingEmbeddingSettingsSchema)).annotate({
        description: 'Embedder required for performing semantic search queries.',
      }),
    ),
    searchCutoffMs: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate(
        { description: 'Maximum duration of a search query.', jsonSchemaExamples: [50] },
      ),
    ),
    localizedAttributes: Schema.optionalKey(
      Schema.NullOr(Schema.Array(LocalizedAttributesRuleViewSchema)).annotate({
        jsonSchemaExamples: [50],
      }),
    ),
    facetSearch: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({ jsonSchemaExamples: [true] }),
    ),
    prefixSearch: Schema.optionalKey(Schema.Union([Schema.Null, PrefixSearchSettingsSchema])),
    chat: Schema.optionalKey(
      Schema.Union([
        Schema.Null,
        ChatSettingsSchema.annotate({ description: 'Customize the chat prompting.' }),
      ]),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'displayedAttributes',
          'searchableAttributes',
          'filterableAttributes',
          'sortableAttributes',
          'rankingRules',
          'stopWords',
          'nonSeparatorTokens',
          'separatorTokens',
          'dictionary',
          'synonyms',
          'distinctAttribute',
          'proximityPrecision',
          'typoTolerance',
          'faceting',
          'pagination',
          'embedders',
          'searchCutoffMs',
          'localizedAttributes',
          'facetSearch',
          'prefixSearch',
          'chat',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'Holds all the settings for an index. `T` can either be `Checked` if they represents settings\nwhose validity is guaranteed, or `Unchecked` if they need to be validated. In the later case, a\ncall to `check` will return a `Settings<Checked>` from a `Settings<Unchecked>`.',
  })

export type SettingsUnchecked = Schema.Schema.Type<typeof SettingsUncheckedSchema>

export const IndexSwapSchema = Schema.Struct({
  indexes: Schema.Tuple([Schema.String, Schema.String]),
})

export type IndexSwap = Schema.Schema.Type<typeof IndexSwapSchema>

export const DetailsViewSchema = Schema.Union([
  Schema.Null,
  SettingsUncheckedSchema.annotate({
    description:
      '[Learn more about the settings in this guide](https://www.meilisearch.com/docs/reference/api/settings).',
  }),
]).check(
  Schema.makeFilter((input) =>
    Schema.is(
      Schema.Struct({
        receivedDocuments: Schema.optionalKey(
          Schema.NullOr(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ).annotate({
            description: 'Number of documents received for documentAdditionOrUpdate task.',
          }),
        ),
        indexedDocuments: Schema.optionalKey(
          Schema.NullOr(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ).annotate({
            description:
              'Number of documents finally indexed for documentAdditionOrUpdate task or a documentAdditionOrUpdate batch of tasks.',
          }),
        ),
        editedDocuments: Schema.optionalKey(
          Schema.NullOr(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ).annotate({
            description: 'Number of documents edited for editDocumentByFunction task.',
          }),
        ),
        primaryKey: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              'Value for the primaryKey field encountered if any for indexCreation or indexUpdate task.',
          }),
        ),
        providedIds: Schema.optionalKey(
          Schema.NullOr(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ).annotate({
            description: 'Number of provided document ids for the documentDeletion task.',
          }),
        ),
        deletedDocuments: Schema.optionalKey(
          Schema.NullOr(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ).annotate({
            description:
              'Number of documents finally deleted for documentDeletion and indexDeletion tasks.',
          }),
        ),
        matchedTasks: Schema.optionalKey(
          Schema.NullOr(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ).annotate({
            description:
              'Number of tasks that match the request for taskCancelation or taskDeletion tasks.',
          }),
        ),
        canceledTasks: Schema.optionalKey(
          Schema.NullOr(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ).annotate({ description: 'Number of tasks canceled for taskCancelation.' }),
        ),
        deletedTasks: Schema.optionalKey(
          Schema.NullOr(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ).annotate({ description: 'Number of tasks deleted for taskDeletion.' }),
        ),
        originalFilter: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'Original filter query for taskCancelation or taskDeletion tasks.',
          }),
        ),
        dumpUid: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'Identifier generated for the dump for dumpCreation task.',
          }),
        ),
        context: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
        function: Schema.optionalKey(Schema.NullOr(Schema.String)),
        swaps: Schema.optionalKey(Schema.NullOr(Schema.Array(IndexSwapSchema))),
        upgradeFrom: Schema.optionalKey(Schema.NullOr(Schema.String)),
        upgradeTo: Schema.optionalKey(Schema.NullOr(Schema.String)),
      }),
    )(input),
  ),
)

export type DetailsView = Schema.Schema.Type<typeof DetailsViewSchema>

export const BatchStatsSchema = Schema.Struct({
  totalNbTasks: U32Schema,
  status: Schema.Record(
    Schema.String,
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['enqueued', 'processing', 'succeeded', 'failed', 'canceled'].includes(key),
      ),
    ),
  ),
  types: Schema.Record(
    Schema.String,
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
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
  ),
  indexUids: Schema.Record(
    Schema.String,
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  ),
  progressTrace: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
  writeChannelCongestion: Schema.optionalKey(
    Schema.NullOr(Schema.Record(Schema.String, Schema.Unknown)),
  ),
  internalDatabaseSizes: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
})

export type BatchStats = Schema.Schema.Type<typeof BatchStatsSchema>

export const BatchViewSchema = Schema.Struct({
  uid: U32Schema,
  progress: Schema.optionalKey(Schema.Union([Schema.Null, ProgressViewSchema])),
  details: DetailsViewSchema,
  stats: BatchStatsSchema,
  duration: Schema.optionalKey(Schema.NullOr(Schema.String)),
  startedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  finishedAt: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  batchStrategy: Schema.optionalKey(Schema.String),
})

export type BatchView = Schema.Schema.Type<typeof BatchViewSchema>

export const AllBatchesSchema = Schema.Struct({
  results: Schema.Array(BatchViewSchema),
  total: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  limit: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  from: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
  ),
  next: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
  ),
})

export type AllBatches = Schema.Schema.Type<typeof AllBatchesSchema>

export const StatusSchema = Schema.Literals([
  'enqueued',
  'processing',
  'succeeded',
  'failed',
  'canceled',
]).annotate({ description: 'The status of a task.', jsonSchemaExamples: ['processing'] })

export type Status = Schema.Schema.Type<typeof StatusSchema>

export const KindSchema = Schema.Literals([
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
]).annotate({
  description: 'The type of the task.',
  jsonSchemaExamples: [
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

export type Kind = Schema.Schema.Type<typeof KindSchema>

export const CodeSchema = Schema.Literals([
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

export type Code = Schema.Schema.Type<typeof CodeSchema>

export const ErrorTypeSchema = Schema.Literals(['internal', 'invalid_request', 'auth', 'system'])

export type ErrorType = Schema.Schema.Type<typeof ErrorTypeSchema>

export const ResponseErrorSchema = Schema.Struct({
  message: Schema.String.annotate({ description: 'The error message.' }),
  code: CodeSchema.annotate({ description: 'The error code.' }),
  type: ErrorTypeSchema.annotate({ description: 'The error type.' }),
  link: Schema.String.annotate({
    description: 'A link to the documentation about this specific error.',
  }),
})

export type ResponseError = Schema.Schema.Type<typeof ResponseErrorSchema>

export const TaskViewSchema = Schema.Struct({
  uid: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'The unique sequential identifier of the task.',
    jsonSchemaExamples: [4312],
  }),
  batchUid: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description: 'The unique identifier of the index where this task is operated.',
      jsonSchemaExamples: ['movies'],
    }),
  ),
  indexUid: Schema.optionalKey(Schema.NullOr(Schema.String)),
  status: StatusSchema,
  type: KindSchema.annotate({ description: 'The type of the task.' }),
  canceledBy: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description:
        'The uid of the task that performed the taskCancelation if the task has been canceled.',
      jsonSchemaExamples: [4326],
    }),
  ),
  details: Schema.optionalKey(Schema.Union([Schema.Null, DetailsViewSchema])),
  error: Schema.optionalKey(Schema.Union([Schema.Null, ResponseErrorSchema])),
  duration: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Total elasped time the engine was in processing state expressed as a `ISO-8601` duration format.',
      jsonSchemaExamples: [null],
    }),
  ),
  enqueuedAt: Schema.String.annotate({
    description: 'An `RFC 3339` format for date/time/duration.',
    jsonSchemaExamples: ['2024-08-08_14:12:09.393Z'],
  }),
  startedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An `RFC 3339` format for date/time/duration.',
      jsonSchemaExamples: ['2024-08-08_14:12:09.393Z'],
    }),
  ),
  finishedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An `RFC 3339` format for date/time/duration.',
      jsonSchemaExamples: ['2024-08-08_14:12:09.393Z'],
    }),
  ),
})

export type TaskView = Schema.Schema.Type<typeof TaskViewSchema>

export const AllTasksSchema = Schema.Struct({
  results: Schema.Array(TaskViewSchema).annotate({
    description: 'The list of tasks that matched the filter.',
  }),
  total: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    description:
      'Total number of browsable results using offset/limit parameters for the given resource.',
  }),
  limit: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    description:
      'Limit given for the query. If limit is not provided as a query parameter, this parameter displays the default limit value.',
  }),
  from: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description: 'The first task uid returned.',
    }),
  ),
  next: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description:
        'Represents the value to send in from to fetch the next slice of the results. The first item for the next slice starts at this exact number. When the returned value is null, it means that all the data have been browsed in the given order.',
    }),
  ),
})

export type AllTasks = Schema.Schema.Type<typeof AllTasksSchema>

export const BTreeMapSchema = Schema.Record(
  Schema.String,
  Schema.Array(
    Schema.Struct({
      start: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      length: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      indices: Schema.optionalKey(
        Schema.NullOr(
          Schema.Array(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
        ),
      ),
    }),
  ),
)

export type BTreeMap = Schema.Schema.Type<typeof BTreeMapSchema>

export const BrowseQuerySchema = Schema.Struct({
  offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    jsonSchemaExamples: [150],
  }),
  limit: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
    .pipe(Schema.withDecodingDefault(Effect.succeed(20)))
    .annotate({ jsonSchemaExamples: [1] }),
  fields: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String)).annotate({
      jsonSchemaExamples: [['title, description']],
    }),
  ),
  retrieveVectors: Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
  ids: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String)).annotate({
      jsonSchemaExamples: [['cody', 'finn', 'brandy', 'gambit']],
    }),
  ),
  filter: Schema.optionalKey(Schema.Unknown),
})

export type BrowseQuery = Schema.Schema.Type<typeof BrowseQuerySchema>

export const FacetStatsSchema = Schema.Struct({ min: Schema.Number, max: Schema.Number })

export type FacetStats = Schema.Schema.Type<typeof FacetStatsSchema>

export const ComputedFacetsSchema = Schema.Struct({
  distribution: Schema.Record(
    Schema.String,
    Schema.Record(
      Schema.String,
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
    ),
  ),
  stats: Schema.Record(Schema.String, FacetStatsSchema),
})

export type ComputedFacets = Schema.Schema.Type<typeof ComputedFacetsSchema>

export const CreateApiKeySchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'A description for the key. `null` if empty.',
      jsonSchemaExamples: [null],
    }),
  ),
  name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'A human-readable name for the key. `null` if empty.',
      jsonSchemaExamples: ['Indexing Products API key'],
    }),
  ),
  uid: Schema.String.check(Schema.isUUID()).annotate({
    description:
      "A uuid v4 to identify the API Key. If not specified, it's generated by Meilisearch.",
    jsonSchemaExamples: [null],
  }),
  actions: Schema.Array(ActionSchema).annotate({
    description:
      'A list of actions permitted for the key. `["*"]` for all actions. The `*` character can be used as a wildcard when located at the last position. e.g. `documents.*` to authorize access on all documents endpoints.',
    jsonSchemaExamples: [['documents.add']],
  }),
  indexes: Schema.Array(Schema.String).annotate({
    description:
      'A list of accessible indexes permitted for the key. `["*"]` for all indexes. The `*` character can be used as a wildcard when located at the last position. e.g. `products_*` to allow access to all indexes whose names start with `products_`.',
    jsonSchemaExamples: [['products']],
  }),
  expiresAt: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'Represent the expiration date and time as RFC 3339 format. `null` equals to no expiration time.',
    }),
  ),
})

export type CreateApiKey = Schema.Schema.Type<typeof CreateApiKeySchema>

export const DocumentDeletionByFilterSchema = Schema.Struct({ filter: Schema.Unknown })

export type DocumentDeletionByFilter = Schema.Schema.Type<typeof DocumentDeletionByFilterSchema>

export const DocumentEditionByFunctionSchema = Schema.Struct({
  filter: Schema.optionalKey(
    Schema.Unknown.annotate({ description: 'A string containing a RHAI function.' }),
  ),
  context: Schema.optionalKey(
    Schema.Unknown.annotate({ description: 'A string containing a filter expression.' }),
  ),
  function: Schema.String.annotate({
    description: 'An object with data Meilisearch should make available for the editing function.',
  }),
})

export type DocumentEditionByFunction = Schema.Schema.Type<typeof DocumentEditionByFunctionSchema>

export const FacetSearchQuerySchema = Schema.Struct({
  facet_query: Schema.optionalKey(Schema.NullOr(Schema.String)),
  facet_name: Schema.String,
  q: Schema.optionalKey(Schema.NullOr(Schema.String)),
  vector: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ),
      ),
    ),
  ),
  hybrid: Schema.optionalKey(Schema.Union([Schema.Null, HybridQuerySchema])),
  filter: Schema.optionalKey(Schema.Unknown),
  matching_strategy: MatchingStrategySchema,
  attributes_to_search_on: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
  ranking_score_threshold: Schema.optionalKey(
    Schema.Union([Schema.Null, RankingScoreThresholdSchema]),
  ),
  locales: Schema.optionalKey(Schema.NullOr(Schema.Array(LocaleSchema))),
  exhaustive_facet_count: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
})

export type FacetSearchQuery = Schema.Schema.Type<typeof FacetSearchQuerySchema>

export const FederatedFacetsSchema = Schema.Record(Schema.String, ComputedFacetsSchema)

export type FederatedFacets = Schema.Schema.Type<typeof FederatedFacetsSchema>

export const IndexUidSchema = Schema.String.annotate({
  description:
    'An index uid is composed of only ascii alphanumeric characters, - and _, between 1 and 400\nbytes long',
  jsonSchemaExamples: ['movies'],
})

export type IndexUid = Schema.Schema.Type<typeof IndexUidSchema>

export const FederationOptionsSchema = Schema.Struct({
  weight: Schema.Number,
  remote: Schema.optionalKey(Schema.NullOr(Schema.String)),
  queryPosition: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
  ),
})

export type FederationOptions = Schema.Schema.Type<typeof FederationOptionsSchema>

export const SearchQueryWithIndexSchema = Schema.Struct({
  indexUid: IndexUidSchema,
  q: Schema.optionalKey(Schema.NullOr(Schema.String)),
  vector: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ),
      ),
    ),
  ),
  hybrid: Schema.optionalKey(Schema.Union([Schema.Null, HybridQuerySchema])),
  offset: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
  ),
  limit: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
  ),
  page: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
  ),
  hitsPerPage: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
  ),
  attributesToRetrieve: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String).check(Schema.isUnique())),
  ),
  retrieveVectors: Schema.Boolean,
  attributesToCrop: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
  cropLength: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  attributesToHighlight: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String).check(Schema.isUnique())),
  ),
  showRankingScore: Schema.Boolean,
  showRankingScoreDetails: Schema.Boolean,
  showMatchesPosition: Schema.Boolean,
  filter: Schema.optionalKey(Schema.Unknown),
  sort: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
  distinct: Schema.optionalKey(Schema.NullOr(Schema.String)),
  facets: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
  highlightPreTag: Schema.String,
  highlightPostTag: Schema.String,
  cropMarker: Schema.String,
  matchingStrategy: MatchingStrategySchema,
  attributesToSearchOn: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
  rankingScoreThreshold: Schema.optionalKey(
    Schema.Union([Schema.Null, RankingScoreThresholdSchema]),
  ),
  locales: Schema.optionalKey(Schema.NullOr(Schema.Array(LocaleSchema))),
  federationOptions: Schema.optionalKey(Schema.Union([Schema.Null, FederationOptionsSchema])),
}).annotate({ description: 'A `SearchQuery` + an index UID and optional FederationOptions.' })

export type SearchQueryWithIndex = Schema.Schema.Type<typeof SearchQueryWithIndexSchema>

export const MergeFacetsSchema = Schema.Struct({
  maxValuesPerFacet: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
  ),
})

export type MergeFacets = Schema.Schema.Type<typeof MergeFacetsSchema>

export const FederationSchema = Schema.Struct({
  limit: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  facetsByIndex: Schema.Record(Schema.String, Schema.NullOr(Schema.Array(Schema.String))),
  mergeFacets: Schema.optionalKey(Schema.Union([Schema.Null, MergeFacetsSchema])),
})

export type Federation = Schema.Schema.Type<typeof FederationSchema>

export const FederatedSearchSchema = Schema.Struct({
  queries: Schema.Array(SearchQueryWithIndexSchema),
  federation: Schema.optionalKey(Schema.Union([Schema.Null, FederationSchema])),
})

export type FederatedSearch = Schema.Schema.Type<typeof FederatedSearchSchema>

export const HitsInfoSchema = Schema.Union([
  Schema.Struct({
    hitsPerPage: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
    page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
    totalPages: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
    totalHits: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  }),
  Schema.Struct({
    limit: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
    offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
    estimatedTotalHits: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  }),
])

export type HitsInfo = Schema.Schema.Type<typeof HitsInfoSchema>

export const SearchHitSchema = Schema.StructWithRest(
  Schema.Struct({
    _formatted: Schema.optionalKey(Schema.Unknown),
    _matchesPosition: Schema.optionalKey(Schema.Union([Schema.Null, BTreeMapSchema])),
    _rankingScore: Schema.optionalKey(Schema.NullOr(Schema.Number)),
    _rankingScoreDetails: Schema.optionalKey(
      Schema.NullOr(Schema.Record(Schema.String, Schema.Unknown)),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.entries(input).every(
      ([key, value]) =>
        ['_formatted', '_matchesPosition', '_rankingScore', '_rankingScoreDetails'].includes(key) ||
        Schema.is(Schema.toEncoded(Schema.Unknown))(value),
    ),
  ),
)

export type SearchHit = Schema.Schema.Type<typeof SearchHitSchema>

export const FederatedSearchResultSchema = (() => {
  const M0 = HitsInfoSchema
  const M1 = Schema.Struct({
    hits: Schema.Array(SearchHitSchema),
    processingTimeMs: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
    semanticHitCount: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
    ),
    facetDistribution: Schema.optionalKey(
      Schema.NullOr(
        Schema.Record(
          Schema.String,
          Schema.Record(
            Schema.String,
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
        ),
      ),
    ),
    facetStats: Schema.optionalKey(Schema.NullOr(Schema.Record(Schema.String, FacetStatsSchema))),
    facetsByIndex: Schema.optionalKey(FederatedFacetsSchema),
    remoteErrors: Schema.optionalKey(
      Schema.NullOr(Schema.Record(Schema.String, ResponseErrorSchema)),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type FederatedSearchResult = Schema.Schema.Type<typeof FederatedSearchResultSchema>

export const LogModeSchema = Schema.Literals(['human', 'json', 'profile'])

export type LogMode = Schema.Schema.Type<typeof LogModeSchema>

export const GetLogsSchema = Schema.Struct({
  target: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('info'))).annotate({
    description:
      'Lets you specify which parts of the code you want to inspect and is formatted like that: code_part=log_level,code_part=log_level\n- If the `code_part` is missing, then the `log_level` will be applied to everything.\n- If the `log_level` is missing, then the `code_part` will be selected in `info` log level.',
    jsonSchemaExamples: ['milli=trace,index_scheduler,actix_web=off'],
  }),
  mode: Schema.Union([
    LogModeSchema.annotate({ description: 'Lets you customize the format of the logs.' }),
  ]).pipe(Schema.withDecodingDefault(Effect.succeed('Human'))),
  profileMemory: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'A boolean to indicate if you want to profile the memory as well. This is only useful while using the `profile` mode.\nBe cautious, though; it slows down the engine a lot.',
  }),
})

export type GetLogs = Schema.Schema.Type<typeof GetLogsSchema>

export const HealthStatusSchema = Schema.Literal('available')

export type HealthStatus = Schema.Schema.Type<typeof HealthStatusSchema>

export const HealthResponseSchema = Schema.Struct({
  status: HealthStatusSchema.annotate({ description: 'The status of the instance.' }),
})

export type HealthResponse = Schema.Schema.Type<typeof HealthResponseSchema>

export const IndexCreateRequestSchema = Schema.Struct({
  uid: IndexUidSchema.annotate({ description: 'The name of the index' }),
  primaryKey: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The primary key of the index',
      jsonSchemaExamples: ['id'],
    }),
  ),
})

export type IndexCreateRequest = Schema.Schema.Type<typeof IndexCreateRequestSchema>

export const IndexStatsSchema = Schema.Struct({
  numberOfDocuments: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate(
    { description: 'Number of documents in the index' },
  ),
  rawDocumentDbSize: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate(
    { description: 'Size of the documents database, in bytes.' },
  ),
  avgDocumentSize: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'Average size of a document in the documents database.',
  }),
  isIndexing: Schema.Boolean.annotate({
    description: 'Whether or not the index is currently ingesting document',
  }),
  numberOfEmbeddings: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description: 'Number of embeddings in the index',
    }),
  ),
  numberOfEmbeddedDocuments: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description: 'Number of embedded documents in the index',
    }),
  ),
  fieldDistribution: Schema.Record(
    Schema.String,
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  ).annotate({
    description:
      'Association of every field name with the number of times it occurs in the documents.',
  }),
}).annotate({ description: 'Stats of an `Index`, as known to the `stats` route.' })

export type IndexStats = Schema.Schema.Type<typeof IndexStatsSchema>

export const IndexViewSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Unique identifier for the index' }),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'An `RFC 3339` format for date/time/duration.' }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'An `RFC 3339` format for date/time/duration.' }),
  primaryKey: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Custom primaryKey for documents' }),
  ),
})

export type IndexView = Schema.Schema.Type<typeof IndexViewSchema>

export const KeyViewSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The name of the API Key if any' }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The description of the API Key if any' }),
  ),
  key: Schema.String.annotate({ description: 'The actual API Key you can send to Meilisearch' }),
  uid: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The `Uuid` specified while creating the key or autogenerated by Meilisearch.',
  }),
  actions: Schema.Array(ActionSchema).annotate({
    description: 'The actions accessible with this key.',
  }),
  indexes: Schema.Array(Schema.String).annotate({
    description: 'The indexes accessible with this key.',
  }),
  expiresAt: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'The expiration date of the key. Once this timestamp is exceeded the key is not deleted but cannot be used anymore.',
    }),
  ),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date of creation of this API Key.', readOnly: true }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date of the last update made on this key.', readOnly: true }),
})

export type KeyView = Schema.Schema.Type<typeof KeyViewSchema>

export const RemoteSchema = Schema.Struct({
  url: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      jsonSchemaExamples: [
        {
          'ms-0': { url: 'http://localhost:7700', searchApiKey: null },
          'ms-1': { url: 'http://localhost:7701', searchApiKey: 'foo' },
          'ms-2': { url: 'http://localhost:7702', searchApiKey: 'bar' },
        },
      ],
    }),
  ),
  searchApiKey: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      jsonSchemaExamples: ['XWnBI8QHUc-4IlqbKPLUDuhftNq19mQtjc6JvmivzJU'],
    }),
  ),
})

export type Remote = Schema.Schema.Type<typeof RemoteSchema>

export const NetworkSchema = Schema.Struct({
  remotes: Schema.optionalKey(
    Schema.NullOr(Schema.Record(Schema.String, RemoteSchema)).annotate({
      jsonSchemaExamples: ['http://localhost:7700'],
    }),
  ),
  self: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['ms-00'] }),
  ),
})

export type Network = Schema.Schema.Type<typeof NetworkSchema>

export const PaginationViewIndexViewSchema = Schema.Struct({
  results: Schema.Array(
    Schema.Struct({
      uid: Schema.String.annotate({ description: 'Unique identifier for the index' }),
      createdAt: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'An `RFC 3339` format for date/time/duration.' }),
      updatedAt: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'An `RFC 3339` format for date/time/duration.' }),
      primaryKey: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'Custom primaryKey for documents' }),
      ),
    }),
  ),
  offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  limit: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  total: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
})

export type PaginationViewIndexView = Schema.Schema.Type<typeof PaginationViewIndexViewSchema>

export const PaginationViewKeyViewSchema = Schema.Struct({
  results: Schema.Array(
    Schema.Struct({
      name: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'The name of the API Key if any' }),
      ),
      description: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'The description of the API Key if any',
        }),
      ),
      key: Schema.String.annotate({
        description: 'The actual API Key you can send to Meilisearch',
      }),
      uid: Schema.String.check(Schema.isUUID()).annotate({
        description: 'The `Uuid` specified while creating the key or autogenerated by Meilisearch.',
      }),
      actions: Schema.Array(ActionSchema).annotate({
        description: 'The actions accessible with this key.',
      }),
      indexes: Schema.Array(Schema.String).annotate({
        description: 'The indexes accessible with this key.',
      }),
      expiresAt: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ).annotate({
          description:
            'The expiration date of the key. Once this timestamp is exceeded the key is not deleted but cannot be used anymore.',
        }),
      ),
      createdAt: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The date of creation of this API Key.', readOnly: true }),
      updatedAt: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The date of the last update made on this key.', readOnly: true }),
    }),
  ),
  offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  limit: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  total: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
})

export type PaginationViewKeyView = Schema.Schema.Type<typeof PaginationViewKeyViewSchema>

export const PaginationViewValueSchema = Schema.Struct({
  results: Schema.Array(Schema.Unknown),
  offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  limit: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  total: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
})

export type PaginationViewValue = Schema.Schema.Type<typeof PaginationViewValueSchema>

export const PatchApiKeySchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      jsonSchemaExamples: ['This key is used to update documents in the products index'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Indexing Products API key'] }),
  ),
})

export type PatchApiKey = Schema.Schema.Type<typeof PatchApiKeySchema>

export const ProximityPrecisionViewSchema = Schema.Literals(['byWord', 'byAttribute'])

export type ProximityPrecisionView = Schema.Schema.Type<typeof ProximityPrecisionViewSchema>

export const RankingRuleViewSchema = Schema.Union([
  Schema.Literal('Words').annotate({
    description:
      'Sorted by decreasing number of matched query terms.\nQuery words at the front of an attribute is considered better than if it was at the back.',
  }),
  Schema.Literal('Typo').annotate({ description: 'Sorted by increasing number of typos.' }),
  Schema.Literal('Proximity').annotate({
    description: 'Sorted by increasing distance between matched query terms.',
  }),
  Schema.Literal('Attribute').annotate({
    description:
      'Documents with quey words contained in more important\nattributes are considered better.',
  }),
  Schema.Literal('Sort').annotate({
    description:
      'Dynamically sort at query time the documents. None, one or multiple Asc/Desc sortable\nattributes can be used in place of this criterion at query time.',
  }),
  Schema.Literal('Exactness').annotate({
    description: 'Sorted by the similarity of the matched words with the query words.',
  }),
  Schema.Struct({
    Asc: Schema.String.annotate({
      description: 'Sorted by the increasing value of the field specified.',
    }),
  }).annotate({ description: 'Sorted by the increasing value of the field specified.' }),
  Schema.Struct({
    Desc: Schema.String.annotate({
      description: 'Sorted by the decreasing value of the field specified.',
    }),
  }).annotate({ description: 'Sorted by the decreasing value of the field specified.' }),
])

export type RankingRuleView = Schema.Schema.Type<typeof RankingRuleViewSchema>

export const RuntimeTogglableFeaturesSchema = Schema.Struct({
  metrics: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  logsRoute: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  editDocumentsByFunction: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  containsFilter: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  network: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  getTaskDocumentsRoute: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  compositeEmbedders: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  chatCompletions: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
})

export type RuntimeTogglableFeatures = Schema.Schema.Type<typeof RuntimeTogglableFeaturesSchema>

export const SearchQuerySchema = Schema.Struct({
  q: Schema.optionalKey(Schema.NullOr(Schema.String)),
  vector: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ),
      ),
    ),
  ),
  hybrid: Schema.optionalKey(Schema.Union([Schema.Null, HybridQuerySchema])),
  offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
    Schema.withDecodingDefault(Effect.succeed(0)),
  ),
  limit: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
    Schema.withDecodingDefault(Effect.succeed(20)),
  ),
  page: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
  ),
  hits_per_page: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
  ),
  attributes_to_retrieve: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String).check(Schema.isUnique())),
  ),
  retrieve_vectors: Schema.Boolean,
  attributes_to_crop: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
  crop_length: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
    Schema.withDecodingDefault(Effect.succeed(10)),
  ),
  attributes_to_highlight: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String).check(Schema.isUnique())),
  ),
  show_matches_position: Schema.Boolean,
  show_ranking_score: Schema.Boolean,
  show_ranking_score_details: Schema.Boolean,
  filter: Schema.optionalKey(Schema.Unknown),
  sort: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
  distinct: Schema.optionalKey(Schema.NullOr(Schema.String)),
  facets: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
  highlight_pre_tag: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('<em>'))),
  highlight_post_tag: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('</em>'))),
  crop_marker: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('…'))),
  matching_strategy: MatchingStrategySchema,
  attributes_to_search_on: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
  ranking_score_threshold: Schema.optionalKey(
    Schema.Union([Schema.Null, RankingScoreThresholdSchema]),
  ),
  locales: Schema.optionalKey(Schema.NullOr(Schema.Array(LocaleSchema))),
})

export type SearchQuery = Schema.Schema.Type<typeof SearchQuerySchema>

export const SearchResultSchema = (() => {
  const M0 = HitsInfoSchema
  const M1 = Schema.Struct({
    hits: Schema.Array(SearchHitSchema),
    query: Schema.String,
    processingTimeMs: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
    facetDistribution: Schema.optionalKey(
      Schema.NullOr(Schema.Record(Schema.String, Schema.Unknown)),
    ),
    facetStats: Schema.optionalKey(Schema.NullOr(Schema.Record(Schema.String, FacetStatsSchema))),
    semanticHitCount: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type SearchResult = Schema.Schema.Type<typeof SearchResultSchema>

export const SearchResultWithIndexSchema = (() => {
  const M0 = SearchResultSchema
  const M1 = Schema.Struct({ indexUid: Schema.String })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type SearchResultWithIndex = Schema.Schema.Type<typeof SearchResultWithIndexSchema>

export const SearchResultsSchema = Schema.Struct({
  results: Schema.Array(SearchResultWithIndexSchema),
})

export type SearchResults = Schema.Schema.Type<typeof SearchResultsSchema>

export const SettingsCheckedSchema = Schema.StructWithRest(
  Schema.Struct({
    displayedAttributes: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String)).annotate({
        description: 'Fields displayed in the returned documents.',
        jsonSchemaExamples: [['id', 'title', 'description', 'url']],
      }),
    ),
    searchableAttributes: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String)).annotate({
        description:
          'Fields in which to search for matching query words sorted by order of importance.',
        jsonSchemaExamples: [['title', 'description']],
      }),
    ),
    filterableAttributes: Schema.optionalKey(
      Schema.NullOr(Schema.Array(FilterableAttributesRuleSchema)).annotate({
        description:
          'Attributes to use for faceting and filtering. See [Filtering and Faceted Search](https://www.meilisearch.com/docs/learn/filtering_and_sorting/search_with_facet_filters).',
        jsonSchemaExamples: [['release_date', 'genre']],
      }),
    ),
    sortableAttributes: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String)).annotate({
        description: 'Attributes to use when sorting search results.',
        jsonSchemaExamples: [['release_date']],
      }),
    ),
    rankingRules: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String)).annotate({
        description:
          'List of ranking rules sorted by order of importance. The order is customizable.\n[A list of ordered built-in ranking rules](https://www.meilisearch.com/docs/learn/relevancy/relevancy).',
        jsonSchemaExamples: [['words', 'typo', 'proximity', 'attribute', 'exactness']],
      }),
    ),
    stopWords: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String)).annotate({
        description: 'List of words ignored when present in search queries.',
        jsonSchemaExamples: [['the', 'a', 'them', 'their']],
      }),
    ),
    nonSeparatorTokens: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String)).annotate({
        description: 'List of characters not delimiting where one term begins and ends.',
        jsonSchemaExamples: [[' ', '\n']],
      }),
    ),
    separatorTokens: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String)).annotate({
        description: 'List of characters delimiting where one term begins and ends.',
        jsonSchemaExamples: [['S']],
      }),
    ),
    dictionary: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String)).annotate({
        description: 'List of strings Meilisearch should parse as a single term.',
        jsonSchemaExamples: [['iPhone pro']],
      }),
    ),
    synonyms: Schema.optionalKey(
      Schema.NullOr(Schema.Record(Schema.String, Schema.Array(Schema.String))).annotate({
        description:
          'List of associated words treated similarly. A word associated to an array of word as synonyms.',
        jsonSchemaExamples: [{ he: ['she', 'they', 'them'], phone: ['iPhone', 'android'] }],
      }),
    ),
    distinctAttribute: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'Search returns documents with distinct (different) values of the given field.',
        jsonSchemaExamples: ['sku'],
      }),
    ),
    proximityPrecision: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Precision level when calculating the proximity ranking rule.',
        jsonSchemaExamples: ['byAttribute'],
      }),
    ),
    typoTolerance: Schema.optionalKey(
      Schema.Union([
        Schema.Null,
        TypoSettingsSchema.annotate({ description: 'Customize typo tolerance feature.' }),
      ]),
    ),
    faceting: Schema.optionalKey(
      Schema.Union([
        Schema.Null,
        FacetingSettingsSchema.annotate({ description: 'Faceting settings.' }),
      ]),
    ),
    pagination: Schema.optionalKey(
      Schema.Union([
        Schema.Null,
        PaginationSettingsSchema.annotate({ description: 'Pagination settings.' }),
      ]),
    ),
    embedders: Schema.optionalKey(
      Schema.NullOr(Schema.Record(Schema.String, SettingEmbeddingSettingsSchema)).annotate({
        description: 'Embedder required for performing semantic search queries.',
      }),
    ),
    searchCutoffMs: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate(
        { description: 'Maximum duration of a search query.', jsonSchemaExamples: [50] },
      ),
    ),
    localizedAttributes: Schema.optionalKey(
      Schema.NullOr(Schema.Array(LocalizedAttributesRuleViewSchema)).annotate({
        jsonSchemaExamples: [50],
      }),
    ),
    facetSearch: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({ jsonSchemaExamples: [true] }),
    ),
    prefixSearch: Schema.optionalKey(Schema.Union([Schema.Null, PrefixSearchSettingsSchema])),
    chat: Schema.optionalKey(
      Schema.Union([
        Schema.Null,
        ChatSettingsSchema.annotate({ description: 'Customize the chat prompting.' }),
      ]),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'displayedAttributes',
          'searchableAttributes',
          'filterableAttributes',
          'sortableAttributes',
          'rankingRules',
          'stopWords',
          'nonSeparatorTokens',
          'separatorTokens',
          'dictionary',
          'synonyms',
          'distinctAttribute',
          'proximityPrecision',
          'typoTolerance',
          'faceting',
          'pagination',
          'embedders',
          'searchCutoffMs',
          'localizedAttributes',
          'facetSearch',
          'prefixSearch',
          'chat',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'Holds all the settings for an index. `T` can either be `Checked` if they represents settings\nwhose validity is guaranteed, or `Unchecked` if they need to be validated. In the later case, a\ncall to `check` will return a `Settings<Checked>` from a `Settings<Unchecked>`.',
  })

export type SettingsChecked = Schema.Schema.Type<typeof SettingsCheckedSchema>

export const SimilarQuerySchema = Schema.Struct({
  id: Schema.String,
  offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  limit: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  filter: Schema.optionalKey(Schema.Unknown),
  embedder: Schema.String,
  attributes_to_retrieve: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String).check(Schema.isUnique())),
  ),
  retrieve_vectors: Schema.Boolean,
  show_ranking_score: Schema.Boolean,
  show_ranking_score_details: Schema.Boolean,
  ranking_score_threshold: Schema.Number,
})

export type SimilarQuery = Schema.Schema.Type<typeof SimilarQuerySchema>

export const SimilarResultSchema = (() => {
  const M0 = HitsInfoSchema
  const M1 = Schema.Struct({
    hits: Schema.Array(SearchHitSchema),
    id: Schema.String,
    processingTimeMs: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type SimilarResult = Schema.Schema.Type<typeof SimilarResultSchema>

export const StatsSchema = Schema.Struct({
  databaseSize: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'The disk space used by the database, in bytes.',
  }),
  usedDatabaseSize: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'The size of the database, in bytes.',
  }),
  lastUpdate: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'The date of the last update in the RFC 3339 formats. Can be `null` if no update has ever been processed.',
    }),
  ),
  indexes: Schema.Record(Schema.String, IndexStatsSchema).annotate({
    description: 'The stats of every individual index your API key lets you access.',
  }),
})

export type Stats = Schema.Schema.Type<typeof StatsSchema>

export const SummarizedTaskViewSchema = Schema.Struct({
  taskUid: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'The task unique identifier.',
  }),
  indexUid: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The index affected by this task. May be `null` if the task is not linked to any index.',
    }),
  ),
  status: StatusSchema.annotate({ description: 'The status of the task.' }),
  type: KindSchema.annotate({ description: 'The type of the task.' }),
  enqueuedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date on which the task was enqueued.' }),
})

export type SummarizedTaskView = Schema.Schema.Type<typeof SummarizedTaskViewSchema>

export const SwapIndexesPayloadSchema = Schema.Struct({
  indexes: Schema.Array(IndexUidSchema).annotate({
    description: 'Array of the two indexUids to be swapped',
  }),
})

export type SwapIndexesPayload = Schema.Schema.Type<typeof SwapIndexesPayloadSchema>

export const UncheckedSchema = Schema.Unknown

export type Unchecked = Schema.Schema.Type<typeof UncheckedSchema>

export const UpdateIndexRequestSchema = Schema.Struct({
  primaryKey: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The new primary key of the index' }),
  ),
})

export type UpdateIndexRequest = Schema.Schema.Type<typeof UpdateIndexRequestSchema>

export const UpdateStderrLogsSchema = Schema.Struct({
  target: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('info'))).annotate({
    description:
      'Lets you specify which parts of the code you want to inspect and is formatted like that: code_part=log_level,code_part=log_level\n- If the `code_part` is missing, then the `log_level` will be applied to everything.\n- If the `log_level` is missing, then the `code_part` will be selected in `info` log level.',
    jsonSchemaExamples: ['milli=trace,index_scheduler,actix_web=off'],
  }),
})

export type UpdateStderrLogs = Schema.Schema.Type<typeof UpdateStderrLogsSchema>

export const VersionResponseSchema = Schema.Struct({
  commitSha: Schema.String.annotate({
    description: 'The commit used to compile this build of Meilisearch.',
  }),
  commitDate: Schema.String.annotate({ description: 'The date of this build.' }),
  pkgVersion: Schema.String.annotate({ description: 'The version of Meilisearch.' }),
})

export type VersionResponse = Schema.Schema.Type<typeof VersionResponseSchema>

export const BearerSecurityScheme = {
  type: 'http',
  scheme: 'bearer',
  bearerFormat: 'Uuidv4, string or JWT',
  description:
    'An API key is a token that you provide when making API calls. Include the token in a header parameter called `Authorization`.\nExample: `Authorization: Bearer 8fece4405662dd830e4cb265e7e047aab2e79672a760a12712d2a263c9003509`',
}

export const getBatchesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
      from: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      reverse: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      batchUids: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      uids: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            ),
          ),
        ),
      ),
      canceledBy: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            ),
          ),
        ),
      ),
      types: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      statuses: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(StatusSchema)),
        ),
      ),
      indexUids: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      afterEnqueuedAt: Schema.optionalKey(Schema.String),
      beforeEnqueuedAt: Schema.optionalKey(Schema.String),
      afterStartedAt: Schema.optionalKey(Schema.String),
      beforeStartedAt: Schema.optionalKey(Schema.String),
      afterFinishedAt: Schema.optionalKey(Schema.String),
      beforeFinishedAt: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(AllBatchesSchema),
})

export const getBatchesBatchUidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ batchUid: Schema.String })),
  response: Schema.toStandardSchemaV1(BatchViewSchema),
})

export const postDumpsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(SummarizedTaskViewSchema),
})

export const getExperimentalFeaturesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(RuntimeTogglableFeaturesSchema),
})

export const patchExperimentalFeaturesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(RuntimeTogglableFeaturesSchema),
})

export const getHealthHandler = defineHandler({
  response: Schema.toStandardSchemaV1(HealthResponseSchema),
})

export const getIndexesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaginationViewIndexViewSchema),
})

export const postIndexesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(IndexCreateRequestSchema),
  response: Schema.toStandardSchemaV1(SummarizedTaskViewSchema),
})

export const getIndexesIndexUidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })),
  response: Schema.toStandardSchemaV1(IndexViewSchema),
})

export const deleteIndexesIndexUidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })),
  response: Schema.toStandardSchemaV1(SummarizedTaskViewSchema),
})

export const patchIndexesIndexUidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })),
  json: Schema.toStandardSchemaV1(UpdateIndexRequestSchema),
  response: Schema.toStandardSchemaV1(SummarizedTaskViewSchema),
})

export const postIndexesIndexUidDeleteBatchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })),
  json: Schema.toStandardSchemaV1(Schema.Array(Schema.Unknown)),
  response: Schema.toStandardSchemaV1(SummarizedTaskViewSchema),
})

export const getIndexesIndexUidDocumentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      retrieveVectors: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      ids: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      filter: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaginationViewValueSchema),
})

export const putIndexesIndexUidDocumentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      primaryKey: Schema.optionalKey(Schema.String),
      csvDelimiter: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(','))),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Unknown),
  response: Schema.toStandardSchemaV1(SummarizedTaskViewSchema),
})

export const postIndexesIndexUidDocumentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      primaryKey: Schema.optionalKey(Schema.String),
      csvDelimiter: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(','))),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Unknown),
  response: Schema.toStandardSchemaV1(SummarizedTaskViewSchema),
})

export const deleteIndexesIndexUidDocumentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })),
  response: Schema.toStandardSchemaV1(SummarizedTaskViewSchema),
})

export const postIndexesIndexUidDocumentsDeleteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })),
  json: Schema.toStandardSchemaV1(DocumentDeletionByFilterSchema),
  response: Schema.toStandardSchemaV1(SummarizedTaskViewSchema),
})

export const postIndexesIndexUidDocumentsEditHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })),
  json: Schema.toStandardSchemaV1(DocumentEditionByFunctionSchema),
  response: Schema.toStandardSchemaV1(SummarizedTaskViewSchema),
})

export const postIndexesIndexUidDocumentsFetchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })),
  json: Schema.toStandardSchemaV1(BrowseQuerySchema),
  response: Schema.toStandardSchemaV1(PaginationViewValueSchema),
})

export const getIndexesIndexUidDocumentsDocumentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ indexUid: Schema.String, documentId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      retrieveVectors: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const deleteIndexesIndexUidDocumentsDocumentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ indexUid: Schema.String, documentId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(SummarizedTaskViewSchema),
})

export const postIndexesIndexUidFacetSearchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })),
  json: Schema.toStandardSchemaV1(FacetSearchQuerySchema),
  response: Schema.toStandardSchemaV1(SearchResultSchema),
})

export const getIndexesIndexUidSearchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      q: Schema.optionalKey(Schema.String),
      vector: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ),
          ),
        ),
      ),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      hitsPerPage: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      attributesToRetrieve: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
      retrieveVectors: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      ).pipe(
        Schema.decodeTo(
          Schema.Boolean,
          SchemaTransformation.transform({
            decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
            encode: (output) => (output ? 'true' : 'false'),
          }),
        ),
      ),
      attributesToCrop: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
      cropLength: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      attributesToHighlight: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
      filter: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.String),
      distinct: Schema.optionalKey(Schema.String),
      showMatchesPosition: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      ).pipe(
        Schema.decodeTo(
          Schema.Boolean,
          SchemaTransformation.transform({
            decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
            encode: (output) => (output ? 'true' : 'false'),
          }),
        ),
      ),
      showRankingScore: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      ).pipe(
        Schema.decodeTo(
          Schema.Boolean,
          SchemaTransformation.transform({
            decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
            encode: (output) => (output ? 'true' : 'false'),
          }),
        ),
      ),
      showRankingScoreDetails: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      ).pipe(
        Schema.decodeTo(
          Schema.Boolean,
          SchemaTransformation.transform({
            decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
            encode: (output) => (output ? 'true' : 'false'),
          }),
        ),
      ),
      facets: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
      highlightPreTag: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('<em>'))),
      highlightPostTag: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('</em>'))),
      cropMarker: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('…'))),
      matchingStrategy: MatchingStrategySchema,
      attributesToSearchOn: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
      hybridEmbedder: Schema.optionalKey(Schema.String),
      hybridSemanticRatio: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ),
      rankingScoreThreshold: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ),
      locales: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(LocaleSchema)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SearchResultSchema),
})

export const postIndexesIndexUidSearchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })),
  json: Schema.toStandardSchemaV1(SearchQuerySchema),
  response: Schema.toStandardSchemaV1(SearchResultSchema),
})

export const getIndexesIndexUidSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })),
  response: Schema.toStandardSchemaV1(SettingsUncheckedSchema),
})

export const deleteIndexesIndexUidSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })),
  response: Schema.toStandardSchemaV1(SummarizedTaskViewSchema),
})

export const patchIndexesIndexUidSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })),
  json: Schema.toStandardSchemaV1(SettingsUncheckedSchema),
  response: Schema.toStandardSchemaV1(SummarizedTaskViewSchema),
})

export const getIndexesIndexUidSettingsChatHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })),
  response: Schema.toStandardSchemaV1(ChatSettingsSchema),
})

export const putIndexesIndexUidSettingsChatHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })),
  json: Schema.toStandardSchemaV1(ChatSettingsSchema),
  response: Schema.toStandardSchemaV1(SummarizedTaskViewSchema),
})

export const deleteIndexesIndexUidSettingsChatHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })),
  json: Schema.toStandardSchemaV1(ChatSettingsSchema),
  response: Schema.toStandardSchemaV1(SummarizedTaskViewSchema),
})

export const getIndexesIndexUidSettingsDictionaryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String).check(Schema.isUnique())),
})

export const putIndexesIndexUidSettingsDictionaryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })),
  json: Schema.toStandardSchemaV1(Schema.Array(Schema.String).check(Schema.isUnique())),
  response: Schema.toStandardSchemaV1(SummarizedTaskViewSchema),
})

export const deleteIndexesIndexUidSettingsDictionaryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })),
  json: Schema.toStandardSchemaV1(Schema.Array(Schema.String).check(Schema.isUnique())),
  response: Schema.toStandardSchemaV1(SummarizedTaskViewSchema),
})

export const getIndexesIndexUidSettingsDisplayedAttributesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const putIndexesIndexUidSettingsDisplayedAttributesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })),
  json: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
  response: Schema.toStandardSchemaV1(SummarizedTaskViewSchema),
})

export const deleteIndexesIndexUidSettingsDisplayedAttributesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })),
  json: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
  response: Schema.toStandardSchemaV1(SummarizedTaskViewSchema),
})

export const getIndexesIndexUidSettingsDistinctAttributeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const putIndexesIndexUidSettingsDistinctAttributeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })),
  response: Schema.toStandardSchemaV1(SummarizedTaskViewSchema),
})

export const deleteIndexesIndexUidSettingsDistinctAttributeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })),
  response: Schema.toStandardSchemaV1(SummarizedTaskViewSchema),
})

export const getIndexesIndexUidSettingsEmbeddersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Record(Schema.String, SettingEmbeddingSettingsSchema)),
})

export const deleteIndexesIndexUidSettingsEmbeddersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })),
  json: Schema.toStandardSchemaV1(Schema.Record(Schema.String, SettingEmbeddingSettingsSchema)),
  response: Schema.toStandardSchemaV1(SummarizedTaskViewSchema),
})

export const patchIndexesIndexUidSettingsEmbeddersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })),
  json: Schema.toStandardSchemaV1(Schema.Record(Schema.String, SettingEmbeddingSettingsSchema)),
  response: Schema.toStandardSchemaV1(SummarizedTaskViewSchema),
})

export const getIndexesIndexUidSettingsFacetSearchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Boolean),
})

export const putIndexesIndexUidSettingsFacetSearchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })),
  response: Schema.toStandardSchemaV1(SummarizedTaskViewSchema),
})

export const deleteIndexesIndexUidSettingsFacetSearchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })),
  response: Schema.toStandardSchemaV1(SummarizedTaskViewSchema),
})

export const getIndexesIndexUidSettingsFacetingHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })),
  response: Schema.toStandardSchemaV1(FacetingSettingsSchema),
})

export const deleteIndexesIndexUidSettingsFacetingHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })),
  json: Schema.toStandardSchemaV1(FacetingSettingsSchema),
  response: Schema.toStandardSchemaV1(SummarizedTaskViewSchema),
})

export const patchIndexesIndexUidSettingsFacetingHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })),
  json: Schema.toStandardSchemaV1(FacetingSettingsSchema),
  response: Schema.toStandardSchemaV1(SummarizedTaskViewSchema),
})

export const getIndexesIndexUidSettingsFilterableAttributesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(FilterableAttributesRuleSchema)),
})

export const putIndexesIndexUidSettingsFilterableAttributesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })),
  json: Schema.toStandardSchemaV1(Schema.Array(FilterableAttributesRuleSchema)),
  response: Schema.toStandardSchemaV1(SummarizedTaskViewSchema),
})

export const deleteIndexesIndexUidSettingsFilterableAttributesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })),
  json: Schema.toStandardSchemaV1(Schema.Array(FilterableAttributesRuleSchema)),
  response: Schema.toStandardSchemaV1(SummarizedTaskViewSchema),
})

export const getIndexesIndexUidSettingsLocalizedAttributesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(LocalizedAttributesRuleViewSchema)),
})

export const putIndexesIndexUidSettingsLocalizedAttributesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })),
  json: Schema.toStandardSchemaV1(Schema.Array(LocalizedAttributesRuleViewSchema)),
  response: Schema.toStandardSchemaV1(SummarizedTaskViewSchema),
})

export const deleteIndexesIndexUidSettingsLocalizedAttributesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })),
  json: Schema.toStandardSchemaV1(Schema.Array(LocalizedAttributesRuleViewSchema)),
  response: Schema.toStandardSchemaV1(SummarizedTaskViewSchema),
})

export const getIndexesIndexUidSettingsNonSeparatorTokensHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String).check(Schema.isUnique())),
})

export const putIndexesIndexUidSettingsNonSeparatorTokensHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })),
  json: Schema.toStandardSchemaV1(Schema.Array(Schema.String).check(Schema.isUnique())),
  response: Schema.toStandardSchemaV1(SummarizedTaskViewSchema),
})

export const deleteIndexesIndexUidSettingsNonSeparatorTokensHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })),
  json: Schema.toStandardSchemaV1(Schema.Array(Schema.String).check(Schema.isUnique())),
  response: Schema.toStandardSchemaV1(SummarizedTaskViewSchema),
})

export const getIndexesIndexUidSettingsPaginationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })),
  response: Schema.toStandardSchemaV1(PaginationSettingsSchema),
})

export const deleteIndexesIndexUidSettingsPaginationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })),
  json: Schema.toStandardSchemaV1(PaginationSettingsSchema),
  response: Schema.toStandardSchemaV1(SummarizedTaskViewSchema),
})

export const patchIndexesIndexUidSettingsPaginationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })),
  json: Schema.toStandardSchemaV1(PaginationSettingsSchema),
  response: Schema.toStandardSchemaV1(SummarizedTaskViewSchema),
})

export const getIndexesIndexUidSettingsPrefixSearchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })),
  response: Schema.toStandardSchemaV1(PrefixSearchSettingsSchema),
})

export const putIndexesIndexUidSettingsPrefixSearchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })),
  json: Schema.toStandardSchemaV1(PrefixSearchSettingsSchema),
  response: Schema.toStandardSchemaV1(SummarizedTaskViewSchema),
})

export const deleteIndexesIndexUidSettingsPrefixSearchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })),
  json: Schema.toStandardSchemaV1(PrefixSearchSettingsSchema),
  response: Schema.toStandardSchemaV1(SummarizedTaskViewSchema),
})

export const getIndexesIndexUidSettingsProximityPrecisionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })),
  response: Schema.toStandardSchemaV1(ProximityPrecisionViewSchema),
})

export const putIndexesIndexUidSettingsProximityPrecisionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })),
  json: Schema.toStandardSchemaV1(ProximityPrecisionViewSchema),
  response: Schema.toStandardSchemaV1(SummarizedTaskViewSchema),
})

export const deleteIndexesIndexUidSettingsProximityPrecisionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })),
  json: Schema.toStandardSchemaV1(ProximityPrecisionViewSchema),
  response: Schema.toStandardSchemaV1(SummarizedTaskViewSchema),
})

export const getIndexesIndexUidSettingsRankingRulesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(RankingRuleViewSchema)),
})

export const putIndexesIndexUidSettingsRankingRulesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })),
  json: Schema.toStandardSchemaV1(Schema.Array(RankingRuleViewSchema)),
  response: Schema.toStandardSchemaV1(SummarizedTaskViewSchema),
})

export const deleteIndexesIndexUidSettingsRankingRulesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })),
  json: Schema.toStandardSchemaV1(Schema.Array(RankingRuleViewSchema)),
  response: Schema.toStandardSchemaV1(SummarizedTaskViewSchema),
})

export const getIndexesIndexUidSettingsSearchCutoffMsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  ),
})

export const putIndexesIndexUidSettingsSearchCutoffMsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })),
  response: Schema.toStandardSchemaV1(SummarizedTaskViewSchema),
})

export const deleteIndexesIndexUidSettingsSearchCutoffMsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })),
  response: Schema.toStandardSchemaV1(SummarizedTaskViewSchema),
})

export const getIndexesIndexUidSettingsSearchableAttributesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const putIndexesIndexUidSettingsSearchableAttributesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })),
  json: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
  response: Schema.toStandardSchemaV1(SummarizedTaskViewSchema),
})

export const deleteIndexesIndexUidSettingsSearchableAttributesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })),
  json: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
  response: Schema.toStandardSchemaV1(SummarizedTaskViewSchema),
})

export const getIndexesIndexUidSettingsSeparatorTokensHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String).check(Schema.isUnique())),
})

export const putIndexesIndexUidSettingsSeparatorTokensHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })),
  json: Schema.toStandardSchemaV1(Schema.Array(Schema.String).check(Schema.isUnique())),
  response: Schema.toStandardSchemaV1(SummarizedTaskViewSchema),
})

export const deleteIndexesIndexUidSettingsSeparatorTokensHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })),
  json: Schema.toStandardSchemaV1(Schema.Array(Schema.String).check(Schema.isUnique())),
  response: Schema.toStandardSchemaV1(SummarizedTaskViewSchema),
})

export const getIndexesIndexUidSettingsSortableAttributesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String).check(Schema.isUnique())),
})

export const putIndexesIndexUidSettingsSortableAttributesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })),
  json: Schema.toStandardSchemaV1(Schema.Array(Schema.String).check(Schema.isUnique())),
  response: Schema.toStandardSchemaV1(SummarizedTaskViewSchema),
})

export const deleteIndexesIndexUidSettingsSortableAttributesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })),
  json: Schema.toStandardSchemaV1(Schema.Array(Schema.String).check(Schema.isUnique())),
  response: Schema.toStandardSchemaV1(SummarizedTaskViewSchema),
})

export const getIndexesIndexUidSettingsStopWordsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String).check(Schema.isUnique())),
})

export const putIndexesIndexUidSettingsStopWordsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })),
  json: Schema.toStandardSchemaV1(Schema.Array(Schema.String).check(Schema.isUnique())),
  response: Schema.toStandardSchemaV1(SummarizedTaskViewSchema),
})

export const deleteIndexesIndexUidSettingsStopWordsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })),
  json: Schema.toStandardSchemaV1(Schema.Array(Schema.String).check(Schema.isUnique())),
  response: Schema.toStandardSchemaV1(SummarizedTaskViewSchema),
})

export const getIndexesIndexUidSettingsSynonymsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Array(Schema.String))),
})

export const putIndexesIndexUidSettingsSynonymsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })),
  json: Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Array(Schema.String))),
  response: Schema.toStandardSchemaV1(SummarizedTaskViewSchema),
})

export const deleteIndexesIndexUidSettingsSynonymsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })),
  json: Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Array(Schema.String))),
  response: Schema.toStandardSchemaV1(SummarizedTaskViewSchema),
})

export const getIndexesIndexUidSettingsTypoToleranceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })),
  response: Schema.toStandardSchemaV1(TypoSettingsSchema),
})

export const deleteIndexesIndexUidSettingsTypoToleranceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })),
  json: Schema.toStandardSchemaV1(TypoSettingsSchema),
  response: Schema.toStandardSchemaV1(SummarizedTaskViewSchema),
})

export const patchIndexesIndexUidSettingsTypoToleranceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })),
  json: Schema.toStandardSchemaV1(TypoSettingsSchema),
  response: Schema.toStandardSchemaV1(SummarizedTaskViewSchema),
})

export const getIndexesIndexUidSimilarHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String,
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
      attributes_to_retrieve: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
      retrieve_vectors: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      ).pipe(
        Schema.decodeTo(
          Schema.Boolean,
          SchemaTransformation.transform({
            decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
            encode: (output) => (output ? 'true' : 'false'),
          }),
        ),
      ),
      filter: Schema.optionalKey(Schema.String),
      show_ranking_score: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      ).pipe(
        Schema.decodeTo(
          Schema.Boolean,
          SchemaTransformation.transform({
            decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
            encode: (output) => (output ? 'true' : 'false'),
          }),
        ),
      ),
      show_ranking_score_details: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      ).pipe(
        Schema.decodeTo(
          Schema.Boolean,
          SchemaTransformation.transform({
            decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
            encode: (output) => (output ? 'true' : 'false'),
          }),
        ),
      ),
      ranking_score_threshold: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
      ),
      embedder: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(SimilarResultSchema),
})

export const postIndexesIndexUidSimilarHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })),
  json: Schema.toStandardSchemaV1(SimilarQuerySchema),
  response: Schema.toStandardSchemaV1(SimilarResultSchema),
})

export const getIndexesIndexUidStatsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })),
  response: Schema.toStandardSchemaV1(IndexStatsSchema),
})

export const getKeysHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaginationViewKeyViewSchema),
})

export const postKeysHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateApiKeySchema),
  response: Schema.toStandardSchemaV1(KeyViewSchema),
})

export const getKeysUidOrKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ uidOrKey: Schema.String })),
  response: Schema.toStandardSchemaV1(KeyViewSchema),
})

export const deleteKeysUidOrKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ uidOrKey: Schema.String })),
})

export const patchKeysUidOrKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ uidOrKey: Schema.String })),
  json: Schema.toStandardSchemaV1(PatchApiKeySchema),
  response: Schema.toStandardSchemaV1(KeyViewSchema),
})

export const postLogsStderrHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UpdateStderrLogsSchema),
})

export const postLogsStreamHandler = defineHandler({
  json: Schema.toStandardSchemaV1(GetLogsSchema),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const deleteLogsStreamHandler = defineHandler({})

export const getMetricsHandler = defineHandler({})

export const postMultiSearchHandler = defineHandler({
  json: Schema.toStandardSchemaV1(FederatedSearchSchema),
  response: Schema.toStandardSchemaV1(FederatedSearchResultSchema),
})

export const getNetworkHandler = defineHandler({
  response: Schema.toStandardSchemaV1(NetworkSchema),
})

export const patchNetworkHandler = defineHandler({
  json: Schema.toStandardSchemaV1(NetworkSchema),
  response: Schema.toStandardSchemaV1(NetworkSchema),
})

export const postSnapshotsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(SummarizedTaskViewSchema),
})

export const getStatsHandler = defineHandler({ response: Schema.toStandardSchemaV1(StatsSchema) })

export const postSwapIndexesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Array(SwapIndexesPayloadSchema)),
  response: Schema.toStandardSchemaV1(SummarizedTaskViewSchema),
})

export const getTasksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
      from: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      reverse: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      batchUids: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      uids: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            ),
          ),
        ),
      ),
      canceledBy: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            ),
          ),
        ),
      ),
      types: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      statuses: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(StatusSchema)),
        ),
      ),
      indexUids: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      afterEnqueuedAt: Schema.optionalKey(Schema.String),
      beforeEnqueuedAt: Schema.optionalKey(Schema.String),
      afterStartedAt: Schema.optionalKey(Schema.String),
      beforeStartedAt: Schema.optionalKey(Schema.String),
      afterFinishedAt: Schema.optionalKey(Schema.String),
      beforeFinishedAt: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(AllTasksSchema),
})

export const deleteTasksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      uids: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            ),
          ),
        ),
      ),
      batchUids: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            ),
          ),
        ),
      ),
      canceledBy: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            ),
          ),
        ),
      ),
      types: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(KindSchema)),
        ),
      ),
      statuses: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(StatusSchema)),
        ),
      ),
      indexUids: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      afterEnqueuedAt: Schema.optionalKey(Schema.String),
      beforeEnqueuedAt: Schema.optionalKey(Schema.String),
      afterStartedAt: Schema.optionalKey(Schema.String),
      beforeStartedAt: Schema.optionalKey(Schema.String),
      afterFinishedAt: Schema.optionalKey(Schema.String),
      beforeFinishedAt: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(SummarizedTaskViewSchema),
})

export const postTasksCancelHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      uids: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            ),
          ),
        ),
      ),
      batchUids: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            ),
          ),
        ),
      ),
      canceledBy: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            ),
          ),
        ),
      ),
      types: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(KindSchema)),
        ),
      ),
      statuses: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(StatusSchema)),
        ),
      ),
      indexUids: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      afterEnqueuedAt: Schema.optionalKey(Schema.String),
      beforeEnqueuedAt: Schema.optionalKey(Schema.String),
      afterStartedAt: Schema.optionalKey(Schema.String),
      beforeStartedAt: Schema.optionalKey(Schema.String),
      afterFinishedAt: Schema.optionalKey(Schema.String),
      beforeFinishedAt: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(SummarizedTaskViewSchema),
})

export const getTasksTaskUidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ taskUid: Schema.String })),
  response: Schema.toStandardSchemaV1(TaskViewSchema),
})

export const getVersionHandler = defineHandler({
  response: Schema.toStandardSchemaV1(VersionResponseSchema),
})
