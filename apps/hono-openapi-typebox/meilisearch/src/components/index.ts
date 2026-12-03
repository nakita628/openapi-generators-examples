import { Type, type Static } from 'typebox'

export const ActionSchema = Type.Union(
  [
    Type.Literal('*'),
    Type.Literal('search'),
    Type.Literal('documents.*'),
    Type.Literal('documents.add'),
    Type.Literal('documents.get'),
    Type.Literal('documents.delete'),
    Type.Literal('indexes.*'),
    Type.Literal('indexes.create'),
    Type.Literal('indexes.get'),
    Type.Literal('indexes.update'),
    Type.Literal('indexes.delete'),
    Type.Literal('indexes.swap'),
    Type.Literal('tasks.*'),
    Type.Literal('tasks.cancel'),
    Type.Literal('tasks.delete'),
    Type.Literal('tasks.get'),
    Type.Literal('settings.*'),
    Type.Literal('settings.get'),
    Type.Literal('settings.update'),
    Type.Literal('stats.*'),
    Type.Literal('stats.get'),
    Type.Literal('metrics.*'),
    Type.Literal('metrics.get'),
    Type.Literal('dumps.*'),
    Type.Literal('dumps.create'),
    Type.Literal('snapshots.*'),
    Type.Literal('snapshots.create'),
    Type.Literal('version'),
    Type.Literal('keys.create'),
    Type.Literal('keys.get'),
    Type.Literal('keys.update'),
    Type.Literal('keys.delete'),
    Type.Literal('experimental.get'),
    Type.Literal('experimental.update'),
    Type.Literal('network.get'),
    Type.Literal('network.update'),
    Type.Literal('chatCompletions'),
    Type.Literal('chats.*'),
    Type.Literal('chats.get'),
    Type.Literal('chats.delete'),
    Type.Literal('chatsSettings.*'),
    Type.Literal('chatsSettings.get'),
    Type.Literal('chatsSettings.update'),
  ],
  { ref: 'Action' },
)

export type Action = Static<typeof ActionSchema>

export const U32Schema = Type.Integer({ ref: 'u32', minimum: 0 })

export type U32 = Static<typeof U32Schema>

export const ProgressStepViewSchema = Type.Object(
  {
    currentStep: Type.String(),
    finished: Type.Integer({ minimum: 0 }),
    total: Type.Integer({ minimum: 0 }),
  },
  { ref: 'ProgressStepView' },
)

export type ProgressStepView = Static<typeof ProgressStepViewSchema>

export const ProgressViewSchema = Type.Object(
  { steps: Type.Array(ProgressStepViewSchema), percentage: Type.Number() },
  { ref: 'ProgressView' },
)

export type ProgressView = Static<typeof ProgressViewSchema>

export const AttributePatternsSchema = Type.Object(
  { patterns: Type.Array(Type.String(), { examples: [['title', 'overview_*', 'release_date']] }) },
  { ref: 'AttributePatterns' },
)

export type AttributePatterns = Static<typeof AttributePatternsSchema>

export const FilterFeaturesSchema = Type.Object(
  { equality: Type.Optional(Type.Boolean()), comparison: Type.Optional(Type.Boolean()) },
  { ref: 'FilterFeatures', additionalProperties: false },
)

export type FilterFeatures = Static<typeof FilterFeaturesSchema>

export const FilterableAttributesFeaturesSchema = Type.Object(
  { facetSearch: Type.Optional(Type.Boolean()), filter: Type.Optional(FilterFeaturesSchema) },
  { ref: 'FilterableAttributesFeatures', additionalProperties: false },
)

export type FilterableAttributesFeatures = Static<typeof FilterableAttributesFeaturesSchema>

export const FilterableAttributesPatternsSchema = Type.Object(
  {
    attributePatterns: AttributePatternsSchema,
    features: Type.Optional(FilterableAttributesFeaturesSchema),
  },
  { ref: 'FilterableAttributesPatterns', additionalProperties: false },
)

export type FilterableAttributesPatterns = Static<typeof FilterableAttributesPatternsSchema>

export const FilterableAttributesRuleSchema = Type.Union(
  [Type.String(), FilterableAttributesPatternsSchema],
  { ref: 'FilterableAttributesRule' },
)

export type FilterableAttributesRule = Static<typeof FilterableAttributesRuleSchema>

export const MinWordSizeTyposSettingSchema = Type.Object(
  {
    oneTypo: Type.Optional(Type.Union([Type.Integer({ minimum: 0, examples: [5] }), Type.Null()])),
    twoTypos: Type.Optional(Type.Union([Type.Integer({ minimum: 0, examples: [9] }), Type.Null()])),
  },
  { ref: 'MinWordSizeTyposSetting', additionalProperties: false },
)

export type MinWordSizeTyposSetting = Static<typeof MinWordSizeTyposSettingSchema>

export const TypoSettingsSchema = Type.Object(
  {
    enabled: Type.Optional(Type.Union([Type.Boolean({ examples: [true] }), Type.Null()])),
    minWordSizeForTypos: Type.Optional(Type.Union([Type.Null(), MinWordSizeTyposSettingSchema])),
    disableOnWords: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), { uniqueItems: true, examples: [['iPhone', 'phone']] }),
        Type.Null(),
      ]),
    ),
    disableOnAttributes: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), { uniqueItems: true, examples: [['uuid', 'url']] }),
        Type.Null(),
      ]),
    ),
    disableOnNumbers: Type.Optional(Type.Union([Type.Boolean({ examples: [true] }), Type.Null()])),
  },
  { ref: 'TypoSettings', additionalProperties: false },
)

export type TypoSettings = Static<typeof TypoSettingsSchema>

export const FacetValuesSortSchema = Type.Union([Type.Literal('alpha'), Type.Literal('count')], {
  ref: 'FacetValuesSort',
})

export type FacetValuesSort = Static<typeof FacetValuesSortSchema>

export const FacetingSettingsSchema = Type.Object(
  {
    maxValuesPerFacet: Type.Optional(
      Type.Union([Type.Integer({ minimum: 0, examples: [10] }), Type.Null()]),
    ),
    sortFacetValuesBy: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), FacetValuesSortSchema, {
          propertyNames: Type.String(),
          examples: [{ genre: 'count' }],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'FacetingSettings', additionalProperties: false },
)

export type FacetingSettings = Static<typeof FacetingSettingsSchema>

export const PaginationSettingsSchema = Type.Object(
  {
    maxTotalHits: Type.Optional(
      Type.Union([Type.Integer({ minimum: 0, examples: [250] }), Type.Null()]),
    ),
  },
  { ref: 'PaginationSettings', additionalProperties: false },
)

export type PaginationSettings = Static<typeof PaginationSettingsSchema>

export const EmbedderSourceSchema = Type.Union(
  [
    Type.Literal('openAi'),
    Type.Literal('huggingFace'),
    Type.Literal('ollama'),
    Type.Literal('userProvided'),
    Type.Literal('rest'),
    Type.Literal('composite'),
  ],
  { ref: 'EmbedderSource' },
)

export type EmbedderSource = Static<typeof EmbedderSourceSchema>

export const OverridePoolingSchema = Type.Union(
  [Type.Literal('useModel'), Type.Literal('forceCls'), Type.Literal('forceMean')],
  { ref: 'OverridePooling' },
)

export type OverridePooling = Static<typeof OverridePoolingSchema>

export const SubEmbeddingSettingsSchema = Type.Object(
  {
    source: Type.Optional(Type.Union([Type.Null(), EmbedderSourceSchema])),
    model: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The name of the model to use.\n\n# Mandatory\n\n- This parameter is mandatory for source `ollama`\n\n# Availability\n\n- This parameter is available for sources `openAi`, `huggingFace`, `ollama`\n\n# 🔄 Reindexing\n\n- 🏗️ Changing the value of this parameter always regenerates embeddings.\n\n# Defaults\n\n- For source `openAi`, defaults to `text-embedding-3-small`\n- For source `huggingFace`, defaults to `BAAI/bge-base-en-v1.5`',
        }),
        Type.Null(),
      ]),
    ),
    revision: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The revision (commit SHA1) of the model to use.\n\nIf unspecified, Meilisearch picks the latest revision of the model.\n\n# Availability\n\n- This parameter is available for source `huggingFace`\n\n# 🔄 Reindexing\n\n- 🏗️ Changing the value of this parameter always regenerates embeddings\n\n# Defaults\n\n- When `model` is set to default, defaults to `617ca489d9e86b49b8167676d8220688b99db36e`\n- Otherwise, defaults to `null`',
        }),
        Type.Null(),
      ]),
    ),
    pooling: Type.Optional(Type.Union([Type.Null(), OverridePoolingSchema])),
    apiKey: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The API key to pass to the remote embedder while making requests.\n\n# Availability\n\n- This parameter is available for source `openAi`, `ollama`, `rest`\n\n# 🔄 Reindexing\n\n- 🌱 Changing the value of this parameter never regenerates embeddings\n\n# Defaults\n\n- For source `openAi`, the key is read from `OPENAI_API_KEY`, then `MEILI_OPENAI_API_KEY`.\n- For other sources, no bearer token is sent if this parameter is not set.\n\n# Note\n\n- This setting is partially hidden when returned by the settings',
        }),
        Type.Null(),
      ]),
    ),
    dimensions: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The expected dimensions of the embeddings produced by this embedder.\n\n# Mandatory\n\n- This parameter is mandatory for source `userProvided`\n\n# Availability\n\n- This parameter is available for source `openAi`, `ollama`, `rest`, `userProvided`\n\n# 🔄 Reindexing\n\n- 🏗️ When the source is `openAi`, changing the value of this parameter always regenerates embeddings\n- 🌱 For other sources, changing the value of this parameter never regenerates embeddings\n\n# Defaults\n\n- For source `openAi`, the dimensions is the maximum allowed by the model.\n- For sources `ollama` and `rest`, the dimensions are inferred by embedding a sample text.',
        }),
        Type.Null(),
      ]),
    ),
    documentTemplate: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'A liquid template used to render documents to a text that can be embedded.\n\nMeillisearch interpolates the template for each document and sends the resulting text to the embedder.\nThe embedder then generates document vectors based on this text.\n\n# Availability\n\n- This parameter is available for source `openAi`, `huggingFace`, `ollama` and `rest\n\n# 🔄 Reindexing\n\n- 🏗️ When modified, embeddings are regenerated for documents whose rendering through the template produces a different text.',
        }),
        Type.Null(),
      ]),
    ),
    documentTemplateMaxBytes: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'Rendered texts are truncated to this size.\n\n# Availability\n\n- This parameter is available for source `openAi`, `huggingFace`, `ollama` and `rest`\n\n# 🔄 Reindexing\n\n- 🏗️ When increased, embeddings are regenerated for documents whose rendering through the template produces a different text.\n- 🌱 When decreased, embeddings are never regenerated\n\n# Default\n\n- Defaults to 400',
        }),
        Type.Null(),
      ]),
    ),
    url: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'URL to reach the remote embedder.\n\n# Mandatory\n\n- This parameter is mandatory for source `rest`\n\n# Availability\n\n- This parameter is available for source `openAi`, `ollama` and `rest`\n\n# 🔄 Reindexing\n\n- 🌱 When modified for source `openAi`, embeddings are never regenerated\n- 🏗️ When modified for sources `ollama` and `rest`, embeddings are always regenerated',
        }),
        Type.Null(),
      ]),
    ),
    request: Type.Optional(
      Type.Any({
        description:
          'Template request to send to the remote embedder.\n\n# Mandatory\n\n- This parameter is mandatory for source `rest`\n\n# Availability\n\n- This parameter is available for source `rest`\n\n# 🔄 Reindexing\n\n- 🏗️ Changing the value of this parameter always regenerates embeddings',
      }),
    ),
    response: Type.Optional(
      Type.Any({
        description:
          'Template response indicating how to find the embeddings in the response from the remote embedder.\n\n# Mandatory\n\n- This parameter is mandatory for source `rest`\n\n# Availability\n\n- This parameter is available for source `rest`\n\n# 🔄 Reindexing\n\n- 🏗️ Changing the value of this parameter always regenerates embeddings',
      }),
    ),
    headers: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.String(), {
          propertyNames: Type.String(),
          description:
            'Additional headers to send to the remote embedder.\n\n# Availability\n\n- This parameter is available for source `rest`\n\n# 🔄 Reindexing\n\n- 🌱 Changing the value of this parameter never regenerates embeddings',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'SubEmbeddingSettings', additionalProperties: false },
)

export type SubEmbeddingSettings = Static<typeof SubEmbeddingSettingsSchema>

export const DistributionShiftSchema = Type.Object(
  {
    current_mean: Type.Number({
      description:
        'Value where the results are "packed".\n\nSimilarity scores are translated so that they are packed around 0.5 instead',
    }),
    current_sigma: Type.Number({
      description:
        'standard deviation of a similarity score.\n\nSet below 0.4 to make the results less packed around the mean, and above 0.4 to make them more packed.',
    }),
  },
  {
    ref: 'DistributionShift',
    description:
      'Describes the mean and sigma of distribution of embedding similarity in the embedding space.\n\nThe intended use is to make the similarity score more comparable to the regular ranking score.\nThis allows to correct effects where results are too "packed" around a certain value.',
  },
)

export type DistributionShift = Static<typeof DistributionShiftSchema>

export const SettingEmbeddingSettingsSchema = Type.Object(
  {
    inner: Type.Optional(
      Type.Union([
        Type.Null(),
        Type.Object(
          {
            source: Type.Optional(Type.Union([Type.Null(), EmbedderSourceSchema])),
            model: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'The name of the model to use.\n\n# Mandatory\n\n- This parameter is mandatory for source `ollama`\n\n# Availability\n\n- This parameter is available for sources `openAi`, `huggingFace`, `ollama`\n\n# 🔄 Reindexing\n\n- 🏗️ Changing the value of this parameter always regenerates embeddings.\n\n# Defaults\n\n- For source `openAi`, defaults to `text-embedding-3-small`\n- For source `huggingFace`, defaults to `BAAI/bge-base-en-v1.5`',
                }),
                Type.Null(),
              ]),
            ),
            revision: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'The revision (commit SHA1) of the model to use.\n\nIf unspecified, Meilisearch picks the latest revision of the model.\n\n# Availability\n\n- This parameter is available for source `huggingFace`\n\n# 🔄 Reindexing\n\n- 🏗️ Changing the value of this parameter always regenerates embeddings\n\n# Defaults\n\n- When `model` is set to default, defaults to `617ca489d9e86b49b8167676d8220688b99db36e`\n- Otherwise, defaults to `null`',
                }),
                Type.Null(),
              ]),
            ),
            pooling: Type.Optional(Type.Union([Type.Null(), OverridePoolingSchema])),
            apiKey: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'The API key to pass to the remote embedder while making requests.\n\n# Availability\n\n- This parameter is available for source `openAi`, `ollama`, `rest`\n\n# 🔄 Reindexing\n\n- 🌱 Changing the value of this parameter never regenerates embeddings\n\n# Defaults\n\n- For source `openAi`, the key is read from `OPENAI_API_KEY`, then `MEILI_OPENAI_API_KEY`.\n- For other sources, no bearer token is sent if this parameter is not set.\n\n# Note\n\n- This setting is partially hidden when returned by the settings',
                }),
                Type.Null(),
              ]),
            ),
            dimensions: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'The expected dimensions of the embeddings produced by this embedder.\n\n# Mandatory\n\n- This parameter is mandatory for source `userProvided`\n\n# Availability\n\n- This parameter is available for source `openAi`, `ollama`, `rest`, `userProvided`\n\n# 🔄 Reindexing\n\n- 🏗️ When the source is `openAi`, changing the value of this parameter always regenerates embeddings\n- 🌱 For other sources, changing the value of this parameter never regenerates embeddings\n\n# Defaults\n\n- For source `openAi`, the dimensions is the maximum allowed by the model.\n- For sources `ollama` and `rest`, the dimensions are inferred by embedding a sample text.',
                }),
                Type.Null(),
              ]),
            ),
            binaryQuantized: Type.Optional(
              Type.Union([
                Type.Boolean({
                  description:
                    'Whether to binary quantize the embeddings of this embedder.\n\nBinary quantized embeddings are smaller than regular embeddings, which improves\ndisk usage and retrieval speed, at the cost of relevancy.\n\n# Availability\n\n- This parameter is available for all embedders\n\n# 🔄 Reindexing\n\n- 🏗️ When set to `true`, embeddings are not regenerated, but they are binary quantized, which takes time.\n\n# Defaults\n\n- Defaults to `false`\n\n# Note\n\nAs binary quantization is a destructive operation, it is not possible to disable again this setting after\nfirst enabling it. If you are unsure of whether the performance-relevancy tradeoff is right for you,\nwe recommend to use this parameter on a test index first.',
                }),
                Type.Null(),
              ]),
            ),
            documentTemplate: Type.Optional(
              Type.Union([
                Type.Boolean({
                  description:
                    'A liquid template used to render documents to a text that can be embedded.\n\nMeillisearch interpolates the template for each document and sends the resulting text to the embedder.\nThe embedder then generates document vectors based on this text.\n\n# Availability\n\n- This parameter is available for source `openAi`, `huggingFace`, `ollama` and `rest\n\n# 🔄 Reindexing\n\n- 🏗️ When modified, embeddings are regenerated for documents whose rendering through the template produces a different text.',
                }),
                Type.Null(),
              ]),
            ),
            documentTemplateMaxBytes: Type.Optional(
              Type.Union([
                Type.Integer({
                  minimum: 0,
                  description:
                    'Rendered texts are truncated to this size.\n\n# Availability\n\n- This parameter is available for source `openAi`, `huggingFace`, `ollama` and `rest`\n\n# 🔄 Reindexing\n\n- 🏗️ When increased, embeddings are regenerated for documents whose rendering through the template produces a different text.\n- 🌱 When decreased, embeddings are never regenerated\n\n# Default\n\n- Defaults to 400',
                }),
                Type.Null(),
              ]),
            ),
            url: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'URL to reach the remote embedder.\n\n# Mandatory\n\n- This parameter is mandatory for source `rest`\n\n# Availability\n\n- This parameter is available for source `openAi`, `ollama` and `rest`\n\n# 🔄 Reindexing\n\n- 🌱 When modified for source `openAi`, embeddings are never regenerated\n- 🏗️ When modified for sources `ollama` and `rest`, embeddings are always regenerated',
                }),
                Type.Null(),
              ]),
            ),
            request: Type.Optional(
              Type.Any({
                description:
                  'Template request to send to the remote embedder.\n\n# Mandatory\n\n- This parameter is mandatory for source `rest`\n\n# Availability\n\n- This parameter is available for source `rest`\n\n# 🔄 Reindexing\n\n- 🏗️ Changing the value of this parameter always regenerates embeddings',
              }),
            ),
            response: Type.Optional(
              Type.Any({
                description:
                  'Template response indicating how to find the embeddings in the response from the remote embedder.\n\n# Mandatory\n\n- This parameter is mandatory for source `rest`\n\n# Availability\n\n- This parameter is available for source `rest`\n\n# 🔄 Reindexing\n\n- 🏗️ Changing the value of this parameter always regenerates embeddings',
              }),
            ),
            headers: Type.Optional(
              Type.Union([
                Type.Record(Type.String(), Type.String(), {
                  propertyNames: Type.String(),
                  description:
                    'Additional headers to send to the remote embedder.\n\n# Availability\n\n- This parameter is available for source `rest`\n\n# 🔄 Reindexing\n\n- 🌱 Changing the value of this parameter never regenerates embeddings',
                }),
                Type.Null(),
              ]),
            ),
            searchEmbedder: Type.Optional(Type.Union([Type.Null(), SubEmbeddingSettingsSchema])),
            indexingEmbedder: Type.Optional(Type.Union([Type.Null(), SubEmbeddingSettingsSchema])),
            distribution: Type.Optional(Type.Union([Type.Null(), DistributionShiftSchema])),
          },
          { additionalProperties: false },
        ),
      ]),
    ),
  },
  {
    ref: 'SettingEmbeddingSettings',
    description:
      '"Technical" type that is required due to utoipa.\n\nWe did not find a way to implement [`utoipa::ToSchema`] for the [`Setting`] enum,\nbut most types can use the `value_type` macro parameter to workaround that issue.\n\nHowever that type is used in the settings route, including through the macro that auto-generate\nall the settings route, so we can\'t remap the `value_type`.',
  },
)

export type SettingEmbeddingSettings = Static<typeof SettingEmbeddingSettingsSchema>

export const LocaleSchema = Type.Union(
  [
    Type.Literal('af'),
    Type.Literal('ak'),
    Type.Literal('am'),
    Type.Literal('ar'),
    Type.Literal('az'),
    Type.Literal('be'),
    Type.Literal('bn'),
    Type.Literal('bg'),
    Type.Literal('ca'),
    Type.Literal('cs'),
    Type.Literal('da'),
    Type.Literal('de'),
    Type.Literal('el'),
    Type.Literal('en'),
    Type.Literal('eo'),
    Type.Literal('et'),
    Type.Literal('fi'),
    Type.Literal('fr'),
    Type.Literal('gu'),
    Type.Literal('he'),
    Type.Literal('hi'),
    Type.Literal('hr'),
    Type.Literal('hu'),
    Type.Literal('hy'),
    Type.Literal('id'),
    Type.Literal('it'),
    Type.Literal('jv'),
    Type.Literal('ja'),
    Type.Literal('kn'),
    Type.Literal('ka'),
    Type.Literal('km'),
    Type.Literal('ko'),
    Type.Literal('la'),
    Type.Literal('lv'),
    Type.Literal('lt'),
    Type.Literal('ml'),
    Type.Literal('mr'),
    Type.Literal('mk'),
    Type.Literal('my'),
    Type.Literal('ne'),
    Type.Literal('nl'),
    Type.Literal('nb'),
    Type.Literal('or'),
    Type.Literal('pa'),
    Type.Literal('fa'),
    Type.Literal('pl'),
    Type.Literal('pt'),
    Type.Literal('ro'),
    Type.Literal('ru'),
    Type.Literal('si'),
    Type.Literal('sk'),
    Type.Literal('sl'),
    Type.Literal('sn'),
    Type.Literal('es'),
    Type.Literal('sr'),
    Type.Literal('sv'),
    Type.Literal('ta'),
    Type.Literal('te'),
    Type.Literal('tl'),
    Type.Literal('th'),
    Type.Literal('tk'),
    Type.Literal('tr'),
    Type.Literal('uk'),
    Type.Literal('ur'),
    Type.Literal('uz'),
    Type.Literal('vi'),
    Type.Literal('yi'),
    Type.Literal('zh'),
    Type.Literal('zu'),
    Type.Literal('afr'),
    Type.Literal('aka'),
    Type.Literal('amh'),
    Type.Literal('ara'),
    Type.Literal('aze'),
    Type.Literal('bel'),
    Type.Literal('ben'),
    Type.Literal('bul'),
    Type.Literal('cat'),
    Type.Literal('ces'),
    Type.Literal('dan'),
    Type.Literal('deu'),
    Type.Literal('ell'),
    Type.Literal('eng'),
    Type.Literal('epo'),
    Type.Literal('est'),
    Type.Literal('fin'),
    Type.Literal('fra'),
    Type.Literal('guj'),
    Type.Literal('heb'),
    Type.Literal('hin'),
    Type.Literal('hrv'),
    Type.Literal('hun'),
    Type.Literal('hye'),
    Type.Literal('ind'),
    Type.Literal('ita'),
    Type.Literal('jav'),
    Type.Literal('jpn'),
    Type.Literal('kan'),
    Type.Literal('kat'),
    Type.Literal('khm'),
    Type.Literal('kor'),
    Type.Literal('lat'),
    Type.Literal('lav'),
    Type.Literal('lit'),
    Type.Literal('mal'),
    Type.Literal('mar'),
    Type.Literal('mkd'),
    Type.Literal('mya'),
    Type.Literal('nep'),
    Type.Literal('nld'),
    Type.Literal('nob'),
    Type.Literal('ori'),
    Type.Literal('pan'),
    Type.Literal('pes'),
    Type.Literal('pol'),
    Type.Literal('por'),
    Type.Literal('ron'),
    Type.Literal('rus'),
    Type.Literal('sin'),
    Type.Literal('slk'),
    Type.Literal('slv'),
    Type.Literal('sna'),
    Type.Literal('spa'),
    Type.Literal('srp'),
    Type.Literal('swe'),
    Type.Literal('tam'),
    Type.Literal('tel'),
    Type.Literal('tgl'),
    Type.Literal('tha'),
    Type.Literal('tuk'),
    Type.Literal('tur'),
    Type.Literal('ukr'),
    Type.Literal('urd'),
    Type.Literal('uzb'),
    Type.Literal('vie'),
    Type.Literal('yid'),
    Type.Literal('zho'),
    Type.Literal('zul'),
    Type.Literal('cmn'),
  ],
  { ref: 'Locale' },
)

export type Locale = Static<typeof LocaleSchema>

export const LocalizedAttributesRuleViewSchema = Type.Object(
  { attributePatterns: AttributePatternsSchema, locales: Type.Array(LocaleSchema) },
  { ref: 'LocalizedAttributesRuleView' },
)

export type LocalizedAttributesRuleView = Static<typeof LocalizedAttributesRuleViewSchema>

export const PrefixSearchSettingsSchema = Type.Union(
  [Type.Literal('indexingTime'), Type.Literal('disabled')],
  { ref: 'PrefixSearchSettings' },
)

export type PrefixSearchSettings = Static<typeof PrefixSearchSettingsSchema>

export const HybridQuerySchema = Type.Object(
  { semanticRatio: Type.Optional(Type.Number()), embedder: Type.String() },
  { ref: 'HybridQuery' },
)

export type HybridQuery = Static<typeof HybridQuerySchema>

export const MatchingStrategySchema = Type.Union(
  [Type.Literal('last'), Type.Literal('all'), Type.Literal('frequency')],
  {
    ref: 'MatchingStrategy',
    description:
      'This is unfortunately a duplication of the struct in <meilisearch/src/search/mod.rs>.\nThe reason why it is duplicated is because milli cannot depend on meilisearch. It would be cyclic imports.',
  },
)

export type MatchingStrategy = Static<typeof MatchingStrategySchema>

export const RankingScoreThresholdSchema = Type.Number({ ref: 'RankingScoreThreshold' })

export type RankingScoreThreshold = Static<typeof RankingScoreThresholdSchema>

export const ChatSearchParamsSchema = Type.Object(
  {
    hybrid: Type.Optional(Type.Union([Type.Null(), HybridQuerySchema])),
    limit: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
    sort: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    distinct: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    matchingStrategy: Type.Optional(Type.Union([Type.Null(), MatchingStrategySchema])),
    attributesToSearchOn: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    rankingScoreThreshold: Type.Optional(Type.Union([Type.Null(), RankingScoreThresholdSchema])),
  },
  { ref: 'ChatSearchParams', additionalProperties: false },
)

export type ChatSearchParams = Static<typeof ChatSearchParamsSchema>

export const ChatSettingsSchema = Type.Object(
  {
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    documentTemplate: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'A liquid template used to render documents to a text that can be embedded.\n\nMeillisearch interpolates the template for each document and sends the resulting text to the embedder.\nThe embedder then generates document vectors based on this text.',
        }),
        Type.Null(),
      ]),
    ),
    documentTemplateMaxBytes: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description: 'Rendered texts are truncated to this size. Defaults to 400.',
        }),
        Type.Null(),
      ]),
    ),
    searchParameters: Type.Optional(Type.Union([Type.Null(), ChatSearchParamsSchema])),
  },
  { ref: 'ChatSettings', additionalProperties: false },
)

export type ChatSettings = Static<typeof ChatSettingsSchema>

export const SettingsUncheckedSchema = Type.Object(
  {
    displayedAttributes: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description: 'Fields displayed in the returned documents.',
          examples: [['id', 'title', 'description', 'url']],
        }),
        Type.Null(),
      ]),
    ),
    searchableAttributes: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description:
            'Fields in which to search for matching query words sorted by order of importance.',
          examples: [['title', 'description']],
        }),
        Type.Null(),
      ]),
    ),
    filterableAttributes: Type.Optional(
      Type.Union([
        Type.Array(FilterableAttributesRuleSchema, {
          description:
            'Attributes to use for faceting and filtering. See [Filtering and Faceted Search](https://www.meilisearch.com/docs/learn/filtering_and_sorting/search_with_facet_filters).',
          examples: [['release_date', 'genre']],
        }),
        Type.Null(),
      ]),
    ),
    sortableAttributes: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description: 'Attributes to use when sorting search results.',
          examples: [['release_date']],
        }),
        Type.Null(),
      ]),
    ),
    rankingRules: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description:
            'List of ranking rules sorted by order of importance. The order is customizable.\n[A list of ordered built-in ranking rules](https://www.meilisearch.com/docs/learn/relevancy/relevancy).',
          examples: [['words', 'typo', 'proximity', 'attribute', 'exactness']],
        }),
        Type.Null(),
      ]),
    ),
    stopWords: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description: 'List of words ignored when present in search queries.',
          examples: [['the', 'a', 'them', 'their']],
        }),
        Type.Null(),
      ]),
    ),
    nonSeparatorTokens: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description: 'List of characters not delimiting where one term begins and ends.',
          examples: [[' ', '\n']],
        }),
        Type.Null(),
      ]),
    ),
    separatorTokens: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description: 'List of characters delimiting where one term begins and ends.',
          examples: [['S']],
        }),
        Type.Null(),
      ]),
    ),
    dictionary: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description: 'List of strings Meilisearch should parse as a single term.',
          examples: [['iPhone pro']],
        }),
        Type.Null(),
      ]),
    ),
    synonyms: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.Array(Type.String()), {
          propertyNames: Type.String(),
          description:
            'List of associated words treated similarly. A word associated to an array of word as synonyms.',
          examples: [{ he: ['she', 'they', 'them'], phone: ['iPhone', 'android'] }],
        }),
        Type.Null(),
      ]),
    ),
    distinctAttribute: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Search returns documents with distinct (different) values of the given field.',
          examples: ['sku'],
        }),
        Type.Null(),
      ]),
    ),
    proximityPrecision: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Precision level when calculating the proximity ranking rule.',
          examples: ['byAttribute'],
        }),
        Type.Null(),
      ]),
    ),
    typoTolerance: Type.Optional(Type.Union([Type.Null(), TypoSettingsSchema])),
    faceting: Type.Optional(Type.Union([Type.Null(), FacetingSettingsSchema])),
    pagination: Type.Optional(Type.Union([Type.Null(), PaginationSettingsSchema])),
    embedders: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), SettingEmbeddingSettingsSchema, {
          propertyNames: Type.String(),
          description: 'Embedder required for performing semantic search queries.',
        }),
        Type.Null(),
      ]),
    ),
    searchCutoffMs: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description: 'Maximum duration of a search query.',
          examples: [50],
        }),
        Type.Null(),
      ]),
    ),
    localizedAttributes: Type.Optional(
      Type.Union([Type.Array(LocalizedAttributesRuleViewSchema, { examples: [50] }), Type.Null()]),
    ),
    facetSearch: Type.Optional(Type.Union([Type.Boolean({ examples: [true] }), Type.Null()])),
    prefixSearch: Type.Optional(Type.Union([Type.Null(), PrefixSearchSettingsSchema])),
    chat: Type.Optional(Type.Union([Type.Null(), ChatSettingsSchema])),
  },
  {
    ref: 'Settings_Unchecked',
    additionalProperties: false,
    description:
      'Holds all the settings for an index. `T` can either be `Checked` if they represents settings\nwhose validity is guaranteed, or `Unchecked` if they need to be validated. In the later case, a\ncall to `check` will return a `Settings<Checked>` from a `Settings<Unchecked>`.',
  },
)

export type SettingsUnchecked = Static<typeof SettingsUncheckedSchema>

export const IndexSwapSchema = Type.Object(
  { indexes: Type.Tuple([Type.String(), Type.String()]) },
  { ref: 'IndexSwap' },
)

export type IndexSwap = Static<typeof IndexSwapSchema>

export const DetailsViewSchema = Type.Intersect(
  [
    Type.Union([Type.Null(), SettingsUncheckedSchema]),
    Type.Object({
      receivedDocuments: Type.Optional(
        Type.Union([
          Type.Integer({
            minimum: 0,
            description: 'Number of documents received for documentAdditionOrUpdate task.',
          }),
          Type.Null(),
        ]),
      ),
      indexedDocuments: Type.Optional(
        Type.Union([
          Type.Integer({
            minimum: 0,
            description:
              'Number of documents finally indexed for documentAdditionOrUpdate task or a documentAdditionOrUpdate batch of tasks.',
          }),
          Type.Null(),
        ]),
      ),
      editedDocuments: Type.Optional(
        Type.Union([
          Type.Integer({
            minimum: 0,
            description: 'Number of documents edited for editDocumentByFunction task.',
          }),
          Type.Null(),
        ]),
      ),
      primaryKey: Type.Optional(
        Type.Union([
          Type.String({
            description:
              'Value for the primaryKey field encountered if any for indexCreation or indexUpdate task.',
          }),
          Type.Null(),
        ]),
      ),
      providedIds: Type.Optional(
        Type.Union([
          Type.Integer({
            minimum: 0,
            description: 'Number of provided document ids for the documentDeletion task.',
          }),
          Type.Null(),
        ]),
      ),
      deletedDocuments: Type.Optional(
        Type.Union([
          Type.Integer({
            minimum: 0,
            description:
              'Number of documents finally deleted for documentDeletion and indexDeletion tasks.',
          }),
          Type.Null(),
        ]),
      ),
      matchedTasks: Type.Optional(
        Type.Union([
          Type.Integer({
            minimum: 0,
            description:
              'Number of tasks that match the request for taskCancelation or taskDeletion tasks.',
          }),
          Type.Null(),
        ]),
      ),
      canceledTasks: Type.Optional(
        Type.Union([
          Type.Integer({
            minimum: 0,
            description: 'Number of tasks canceled for taskCancelation.',
          }),
          Type.Null(),
        ]),
      ),
      deletedTasks: Type.Optional(
        Type.Union([
          Type.Integer({ minimum: 0, description: 'Number of tasks deleted for taskDeletion.' }),
          Type.Null(),
        ]),
      ),
      originalFilter: Type.Optional(
        Type.Union([
          Type.String({
            description: 'Original filter query for taskCancelation or taskDeletion tasks.',
          }),
          Type.Null(),
        ]),
      ),
      dumpUid: Type.Optional(
        Type.Union([
          Type.String({ description: 'Identifier generated for the dump for dumpCreation task.' }),
          Type.Null(),
        ]),
      ),
      context: Type.Optional(Type.Union([Type.Object({}), Type.Null()])),
      function: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      swaps: Type.Optional(Type.Union([Type.Array(IndexSwapSchema), Type.Null()])),
      upgradeFrom: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      upgradeTo: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    }),
  ],
  { ref: 'DetailsView' },
)

export type DetailsView = Static<typeof DetailsViewSchema>

export const BatchStatsSchema = Type.Object(
  {
    totalNbTasks: U32Schema,
    status: Type.Record(Type.String(), Type.Integer({ minimum: 0 }), {
      propertyNames: Type.Union(
        [
          Type.Literal('enqueued'),
          Type.Literal('processing'),
          Type.Literal('succeeded'),
          Type.Literal('failed'),
          Type.Literal('canceled'),
        ],
        { description: 'The status of a task.', examples: ['processing'] },
      ),
    }),
    types: Type.Record(Type.String(), Type.Integer({ minimum: 0 }), {
      propertyNames: Type.Union(
        [
          Type.Literal('documentAdditionOrUpdate'),
          Type.Literal('documentEdition'),
          Type.Literal('documentDeletion'),
          Type.Literal('settingsUpdate'),
          Type.Literal('indexCreation'),
          Type.Literal('indexDeletion'),
          Type.Literal('indexUpdate'),
          Type.Literal('indexSwap'),
          Type.Literal('taskCancelation'),
          Type.Literal('taskDeletion'),
          Type.Literal('dumpCreation'),
          Type.Literal('snapshotCreation'),
          Type.Literal('upgradeDatabase'),
        ],
        {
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
        },
      ),
    }),
    indexUids: Type.Record(Type.String(), Type.Integer({ minimum: 0 }), {
      propertyNames: Type.String(),
    }),
    progressTrace: Type.Optional(
      Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
    ),
    writeChannelCongestion: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
        Type.Null(),
      ]),
    ),
    internalDatabaseSizes: Type.Optional(
      Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
    ),
  },
  { ref: 'BatchStats' },
)

export type BatchStats = Static<typeof BatchStatsSchema>

export const BatchViewSchema = Type.Object(
  {
    uid: U32Schema,
    progress: Type.Optional(Type.Union([Type.Null(), ProgressViewSchema])),
    details: DetailsViewSchema,
    stats: BatchStatsSchema,
    duration: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    startedAt: Type.Optional(Type.String({ format: 'date-time' })),
    finishedAt: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    batchStrategy: Type.Optional(Type.String()),
  },
  { ref: 'BatchView' },
)

export type BatchView = Static<typeof BatchViewSchema>

export const AllBatchesSchema = Type.Object(
  {
    results: Type.Array(BatchViewSchema),
    total: Type.Integer({ minimum: 0 }),
    limit: Type.Integer({ minimum: 0 }),
    from: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
    next: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
  },
  { ref: 'AllBatches' },
)

export type AllBatches = Static<typeof AllBatchesSchema>

export const StatusSchema = Type.Union(
  [
    Type.Literal('enqueued'),
    Type.Literal('processing'),
    Type.Literal('succeeded'),
    Type.Literal('failed'),
    Type.Literal('canceled'),
  ],
  { ref: 'Status', description: 'The status of a task.', examples: ['processing'] },
)

export type Status = Static<typeof StatusSchema>

export const KindSchema = Type.Union(
  [
    Type.Literal('documentAdditionOrUpdate'),
    Type.Literal('documentEdition'),
    Type.Literal('documentDeletion'),
    Type.Literal('settingsUpdate'),
    Type.Literal('indexCreation'),
    Type.Literal('indexDeletion'),
    Type.Literal('indexUpdate'),
    Type.Literal('indexSwap'),
    Type.Literal('taskCancelation'),
    Type.Literal('taskDeletion'),
    Type.Literal('dumpCreation'),
    Type.Literal('snapshotCreation'),
    Type.Literal('upgradeDatabase'),
  ],
  {
    ref: 'Kind',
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
  },
)

export type Kind = Static<typeof KindSchema>

export const CodeSchema = Type.Union(
  [
    Type.Literal('api_key_already_exists'),
    Type.Literal('api_key_not_found'),
    Type.Literal('bad_parameter'),
    Type.Literal('bad_request'),
    Type.Literal('database_size_limit_reached'),
    Type.Literal('document_not_found'),
    Type.Literal('dump_already_processing'),
    Type.Literal('dump_not_found'),
    Type.Literal('dump_process_failed'),
    Type.Literal('duplicate_index_found'),
    Type.Literal('immutable_api_key_actions'),
    Type.Literal('immutable_api_key_created_at'),
    Type.Literal('immutable_api_key_expires_at'),
    Type.Literal('immutable_api_key_indexes'),
    Type.Literal('immutable_api_key_key'),
    Type.Literal('immutable_api_key_uid'),
    Type.Literal('immutable_api_key_updated_at'),
    Type.Literal('immutable_index_created_at'),
    Type.Literal('immutable_index_uid'),
    Type.Literal('immutable_index_updated_at'),
    Type.Literal('index_already_exists'),
    Type.Literal('index_creation_failed'),
    Type.Literal('index_not_found'),
    Type.Literal('index_primary_key_already_exists'),
    Type.Literal('index_primary_key_multiple_candidates_found'),
    Type.Literal('index_primary_key_no_candidate_found'),
    Type.Literal('internal'),
    Type.Literal('invalid_api_key'),
    Type.Literal('invalid_api_key_actions'),
    Type.Literal('invalid_api_key_description'),
    Type.Literal('invalid_api_key_expires_at'),
    Type.Literal('invalid_api_key_indexes'),
    Type.Literal('invalid_api_key_limit'),
    Type.Literal('invalid_api_key_name'),
    Type.Literal('invalid_api_key_offset'),
    Type.Literal('invalid_api_key_uid'),
    Type.Literal('invalid_content_type'),
    Type.Literal('invalid_document_csv_delimiter'),
    Type.Literal('invalid_document_fields'),
    Type.Literal('invalid_document_retrieve_vectors'),
    Type.Literal('missing_document_filter'),
    Type.Literal('missing_document_edition_function'),
    Type.Literal('invalid_document_filter'),
    Type.Literal('invalid_document_geo_field'),
    Type.Literal('invalid_vector_dimensions'),
    Type.Literal('invalid_vectors_type'),
    Type.Literal('invalid_document_id'),
    Type.Literal('invalid_document_ids'),
    Type.Literal('invalid_document_limit'),
    Type.Literal('invalid_document_offset'),
    Type.Literal('invalid_search_embedder'),
    Type.Literal('invalid_similar_embedder'),
    Type.Literal('invalid_search_hybrid_query'),
    Type.Literal('invalid_index_limit'),
    Type.Literal('invalid_index_offset'),
    Type.Literal('invalid_index_primary_key'),
    Type.Literal('invalid_index_uid'),
    Type.Literal('invalid_multi_search_facets'),
    Type.Literal('invalid_multi_search_facets_by_index'),
    Type.Literal('invalid_multi_search_facet_order'),
    Type.Literal('invalid_multi_search_federated'),
    Type.Literal('invalid_multi_search_federation_options'),
    Type.Literal('invalid_multi_search_max_values_per_facet'),
    Type.Literal('invalid_multi_search_merge_facets'),
    Type.Literal('invalid_multi_search_query_facets'),
    Type.Literal('invalid_multi_search_query_pagination'),
    Type.Literal('invalid_multi_search_query_ranking_rules'),
    Type.Literal('invalid_multi_search_query_position'),
    Type.Literal('invalid_multi_search_remote'),
    Type.Literal('invalid_multi_search_weight'),
    Type.Literal('invalid_network_remotes'),
    Type.Literal('invalid_network_self'),
    Type.Literal('invalid_network_search_api_key'),
    Type.Literal('invalid_network_url'),
    Type.Literal('invalid_search_attributes_to_search_on'),
    Type.Literal('invalid_search_attributes_to_crop'),
    Type.Literal('invalid_search_attributes_to_highlight'),
    Type.Literal('invalid_similar_attributes_to_retrieve'),
    Type.Literal('invalid_similar_retrieve_vectors'),
    Type.Literal('invalid_search_attributes_to_retrieve'),
    Type.Literal('invalid_search_ranking_score_threshold'),
    Type.Literal('invalid_similar_ranking_score_threshold'),
    Type.Literal('invalid_search_retrieve_vectors'),
    Type.Literal('invalid_search_crop_length'),
    Type.Literal('invalid_search_crop_marker'),
    Type.Literal('invalid_search_facets'),
    Type.Literal('invalid_search_semantic_ratio'),
    Type.Literal('invalid_search_locales'),
    Type.Literal('invalid_facet_search_exhaustive_facet_count'),
    Type.Literal('invalid_facet_search_facet_name'),
    Type.Literal('invalid_similar_id'),
    Type.Literal('invalid_search_filter'),
    Type.Literal('invalid_similar_filter'),
    Type.Literal('invalid_search_highlight_post_tag'),
    Type.Literal('invalid_search_highlight_pre_tag'),
    Type.Literal('invalid_search_hits_per_page'),
    Type.Literal('invalid_similar_limit'),
    Type.Literal('invalid_search_limit'),
    Type.Literal('invalid_search_matching_strategy'),
    Type.Literal('invalid_similar_offset'),
    Type.Literal('invalid_search_offset'),
    Type.Literal('invalid_search_page'),
    Type.Literal('invalid_search_q'),
    Type.Literal('invalid_facet_search_query'),
    Type.Literal('invalid_facet_search_name'),
    Type.Literal('facet_search_disabled'),
    Type.Literal('invalid_search_vector'),
    Type.Literal('invalid_search_show_matches_position'),
    Type.Literal('invalid_search_show_ranking_score'),
    Type.Literal('invalid_similar_show_ranking_score'),
    Type.Literal('invalid_search_show_ranking_score_details'),
    Type.Literal('invalid_similar_show_ranking_score_details'),
    Type.Literal('invalid_search_sort'),
    Type.Literal('invalid_search_distinct'),
    Type.Literal('invalid_settings_displayed_attributes'),
    Type.Literal('invalid_settings_distinct_attribute'),
    Type.Literal('invalid_settings_proximity_precision'),
    Type.Literal('invalid_settings_facet_search'),
    Type.Literal('invalid_settings_prefix_search'),
    Type.Literal('invalid_settings_faceting'),
    Type.Literal('invalid_settings_filterable_attributes'),
    Type.Literal('invalid_settings_pagination'),
    Type.Literal('invalid_settings_search_cutoff_ms'),
    Type.Literal('invalid_settings_embedders'),
    Type.Literal('invalid_settings_ranking_rules'),
    Type.Literal('invalid_settings_searchable_attributes'),
    Type.Literal('invalid_settings_sortable_attributes'),
    Type.Literal('invalid_settings_stop_words'),
    Type.Literal('invalid_settings_non_separator_tokens'),
    Type.Literal('invalid_settings_separator_tokens'),
    Type.Literal('invalid_settings_dictionary'),
    Type.Literal('invalid_settings_synonyms'),
    Type.Literal('invalid_settings_typo_tolerance'),
    Type.Literal('invalid_settings_localized_attributes'),
    Type.Literal('invalid_state'),
    Type.Literal('invalid_store_file'),
    Type.Literal('invalid_swap_duplicate_index_found'),
    Type.Literal('invalid_swap_indexes'),
    Type.Literal('invalid_task_after_enqueued_at'),
    Type.Literal('invalid_task_after_finished_at'),
    Type.Literal('invalid_task_after_started_at'),
    Type.Literal('invalid_task_before_enqueued_at'),
    Type.Literal('invalid_task_before_finished_at'),
    Type.Literal('invalid_task_before_started_at'),
    Type.Literal('invalid_task_canceled_by'),
    Type.Literal('invalid_task_from'),
    Type.Literal('invalid_task_limit'),
    Type.Literal('invalid_task_reverse'),
    Type.Literal('invalid_task_statuses'),
    Type.Literal('invalid_task_types'),
    Type.Literal('invalid_task_uids'),
    Type.Literal('invalid_batch_uids'),
    Type.Literal('io_error'),
    Type.Literal('feature_not_enabled'),
    Type.Literal('malformed_payload'),
    Type.Literal('max_fields_limit_exceeded'),
    Type.Literal('missing_api_key_actions'),
    Type.Literal('missing_api_key_expires_at'),
    Type.Literal('missing_api_key_indexes'),
    Type.Literal('missing_authorization_header'),
    Type.Literal('missing_content_type'),
    Type.Literal('missing_document_id'),
    Type.Literal('missing_facet_search_facet_name'),
    Type.Literal('missing_index_uid'),
    Type.Literal('missing_master_key'),
    Type.Literal('missing_network_url'),
    Type.Literal('missing_payload'),
    Type.Literal('missing_search_hybrid'),
    Type.Literal('missing_swap_indexes'),
    Type.Literal('missing_task_filters'),
    Type.Literal('no_space_left_on_device'),
    Type.Literal('payload_too_large'),
    Type.Literal('remote_bad_response'),
    Type.Literal('remote_bad_request'),
    Type.Literal('remote_could_not_send_request'),
    Type.Literal('remote_invalid_api_key'),
    Type.Literal('remote_remote_error'),
    Type.Literal('remote_timeout'),
    Type.Literal('too_many_search_requests'),
    Type.Literal('task_not_found'),
    Type.Literal('task_file_not_found'),
    Type.Literal('batch_not_found'),
    Type.Literal('too_many_open_files'),
    Type.Literal('too_many_vectors'),
    Type.Literal('unretrievable_document'),
    Type.Literal('unretrievable_error_code'),
    Type.Literal('unsupported_media_type'),
    Type.Literal('vector_embedding_error'),
    Type.Literal('not_found_similar_id'),
    Type.Literal('invalid_document_edition_context'),
    Type.Literal('invalid_document_edition_function_filter'),
    Type.Literal('edit_documents_by_function_error'),
    Type.Literal('invalid_settings_index_chat'),
    Type.Literal('unimplemented_external_function_calling'),
    Type.Literal('unimplemented_non_streaming_chat_completions'),
    Type.Literal('unimplemented_multi_choice_chat_completions'),
    Type.Literal('chat_not_found'),
    Type.Literal('invalid_chat_setting_document_template'),
    Type.Literal('invalid_chat_completion_org_id'),
    Type.Literal('invalid_chat_completion_project_id'),
    Type.Literal('invalid_chat_completion_api_version'),
    Type.Literal('invalid_chat_completion_deployment_id'),
    Type.Literal('invalid_chat_completion_source'),
    Type.Literal('invalid_chat_completion_base_api'),
    Type.Literal('invalid_chat_completion_api_key'),
    Type.Literal('invalid_chat_completion_prompts'),
    Type.Literal('invalid_chat_completion_system_prompt'),
    Type.Literal('invalid_chat_completion_search_description_prompt'),
    Type.Literal('invalid_chat_completion_search_query_param_prompt'),
    Type.Literal('invalid_chat_completion_search_index_uid_param_prompt'),
    Type.Literal('invalid_chat_completion_pre_query_prompt'),
  ],
  { ref: 'Code' },
)

export type Code = Static<typeof CodeSchema>

export const ErrorTypeSchema = Type.Union(
  [
    Type.Literal('internal'),
    Type.Literal('invalid_request'),
    Type.Literal('auth'),
    Type.Literal('system'),
  ],
  { ref: 'ErrorType' },
)

export type ErrorType = Static<typeof ErrorTypeSchema>

export const ResponseErrorSchema = Type.Object(
  {
    message: Type.String({ description: 'The error message.' }),
    code: CodeSchema,
    type: ErrorTypeSchema,
    link: Type.String({ description: 'A link to the documentation about this specific error.' }),
  },
  { ref: 'ResponseError' },
)

export type ResponseError = Static<typeof ResponseErrorSchema>

export const TaskViewSchema = Type.Object(
  {
    uid: Type.Integer({
      minimum: 0,
      description: 'The unique sequential identifier of the task.',
      examples: [4312],
    }),
    batchUid: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description: 'The unique identifier of the index where this task is operated.',
          examples: ['movies'],
        }),
        Type.Null(),
      ]),
    ),
    indexUid: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    status: StatusSchema,
    type: KindSchema,
    canceledBy: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'The uid of the task that performed the taskCancelation if the task has been canceled.',
          examples: [4326],
        }),
        Type.Null(),
      ]),
    ),
    details: Type.Optional(Type.Union([Type.Null(), DetailsViewSchema])),
    error: Type.Optional(Type.Union([Type.Null(), ResponseErrorSchema])),
    duration: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Total elasped time the engine was in processing state expressed as a `ISO-8601` duration format.',
          examples: [null],
        }),
        Type.Null(),
      ]),
    ),
    enqueuedAt: Type.String({
      description: 'An `RFC 3339` format for date/time/duration.',
      examples: ['2024-08-08_14:12:09.393Z'],
    }),
    startedAt: Type.Optional(
      Type.String({
        description: 'An `RFC 3339` format for date/time/duration.',
        examples: ['2024-08-08_14:12:09.393Z'],
      }),
    ),
    finishedAt: Type.Optional(
      Type.String({
        description: 'An `RFC 3339` format for date/time/duration.',
        examples: ['2024-08-08_14:12:09.393Z'],
      }),
    ),
  },
  { ref: 'TaskView' },
)

export type TaskView = Static<typeof TaskViewSchema>

export const AllTasksSchema = Type.Object(
  {
    results: Type.Array(TaskViewSchema, {
      description: 'The list of tasks that matched the filter.',
    }),
    total: Type.Integer({
      minimum: 0,
      description:
        'Total number of browsable results using offset/limit parameters for the given resource.',
    }),
    limit: Type.Integer({
      minimum: 0,
      description:
        'Limit given for the query. If limit is not provided as a query parameter, this parameter displays the default limit value.',
    }),
    from: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 0, description: 'The first task uid returned.' }),
        Type.Null(),
      ]),
    ),
    next: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'Represents the value to send in from to fetch the next slice of the results. The first item for the next slice starts at this exact number. When the returned value is null, it means that all the data have been browsed in the given order.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'AllTasks' },
)

export type AllTasks = Static<typeof AllTasksSchema>

export const BTreeMapSchema = Type.Record(
  Type.String(),
  Type.Array(
    Type.Object({
      start: Type.Integer({ minimum: 0 }),
      length: Type.Integer({ minimum: 0 }),
      indices: Type.Optional(Type.Union([Type.Array(Type.Integer({ minimum: 0 })), Type.Null()])),
    }),
  ),
  { ref: 'BTreeMap', propertyNames: Type.String() },
)

export type BTreeMap = Static<typeof BTreeMapSchema>

export const BrowseQuerySchema = Type.Object(
  {
    offset: Type.Integer({ minimum: 0, examples: [150] }),
    limit: Type.Optional(Type.Integer({ minimum: 0, examples: [1], default: 20 })),
    fields: Type.Optional(
      Type.Union([Type.Array(Type.String(), { examples: [['title, description']] }), Type.Null()]),
    ),
    retrieveVectors: Type.Boolean({ examples: [true] }),
    ids: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), { examples: [['cody', 'finn', 'brandy', 'gambit']] }),
        Type.Null(),
      ]),
    ),
    filter: Type.Optional(Type.Any()),
  },
  { ref: 'BrowseQuery' },
)

export type BrowseQuery = Static<typeof BrowseQuerySchema>

export const FacetStatsSchema = Type.Object(
  { min: Type.Number(), max: Type.Number() },
  { ref: 'FacetStats' },
)

export type FacetStats = Static<typeof FacetStatsSchema>

export const ComputedFacetsSchema = Type.Object(
  {
    distribution: Type.Record(
      Type.String(),
      Type.Record(Type.String(), Type.Integer({ minimum: 0 }), { propertyNames: Type.String() }),
      { propertyNames: Type.String() },
    ),
    stats: Type.Record(Type.String(), FacetStatsSchema, { propertyNames: Type.String() }),
  },
  { ref: 'ComputedFacets' },
)

export type ComputedFacets = Static<typeof ComputedFacetsSchema>

export const CreateApiKeySchema = Type.Object(
  {
    description: Type.Optional(
      Type.Union([
        Type.String({
          description: 'A description for the key. `null` if empty.',
          examples: [null],
        }),
        Type.Null(),
      ]),
    ),
    name: Type.Optional(
      Type.Union([
        Type.String({
          description: 'A human-readable name for the key. `null` if empty.',
          examples: ['Indexing Products API key'],
        }),
        Type.Null(),
      ]),
    ),
    uid: Type.String({
      format: 'uuid',
      description:
        "A uuid v4 to identify the API Key. If not specified, it's generated by Meilisearch.",
      examples: [null],
    }),
    actions: Type.Array(ActionSchema, {
      description:
        'A list of actions permitted for the key. `["*"]` for all actions. The `*` character can be used as a wildcard when located at the last position. e.g. `documents.*` to authorize access on all documents endpoints.',
      examples: [['documents.add']],
    }),
    indexes: Type.Array(Type.String(), {
      description:
        'A list of accessible indexes permitted for the key. `["*"]` for all indexes. The `*` character can be used as a wildcard when located at the last position. e.g. `products_*` to allow access to all indexes whose names start with `products_`.',
      examples: [['products']],
    }),
    expiresAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'Represent the expiration date and time as RFC 3339 format. `null` equals to no expiration time.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'CreateApiKey' },
)

export type CreateApiKey = Static<typeof CreateApiKeySchema>

export const DocumentDeletionByFilterSchema = Type.Object(
  { filter: Type.Any() },
  { ref: 'DocumentDeletionByFilter' },
)

export type DocumentDeletionByFilter = Static<typeof DocumentDeletionByFilterSchema>

export const DocumentEditionByFunctionSchema = Type.Object(
  {
    filter: Type.Optional(Type.Any({ description: 'A string containing a RHAI function.' })),
    context: Type.Optional(Type.Any({ description: 'A string containing a filter expression.' })),
    function: Type.String({
      description:
        'An object with data Meilisearch should make available for the editing function.',
    }),
  },
  { ref: 'DocumentEditionByFunction' },
)

export type DocumentEditionByFunction = Static<typeof DocumentEditionByFunctionSchema>

export const FacetSearchQuerySchema = Type.Object(
  {
    facet_query: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    facet_name: Type.String(),
    q: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    vector: Type.Optional(Type.Union([Type.Array(Type.Number()), Type.Null()])),
    hybrid: Type.Optional(Type.Union([Type.Null(), HybridQuerySchema])),
    filter: Type.Optional(Type.Any()),
    matching_strategy: MatchingStrategySchema,
    attributes_to_search_on: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    ranking_score_threshold: Type.Optional(Type.Union([Type.Null(), RankingScoreThresholdSchema])),
    locales: Type.Optional(Type.Union([Type.Array(LocaleSchema), Type.Null()])),
    exhaustive_facet_count: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
  },
  { ref: 'FacetSearchQuery' },
)

export type FacetSearchQuery = Static<typeof FacetSearchQuerySchema>

export const FederatedFacetsSchema = Type.Record(Type.String(), ComputedFacetsSchema, {
  ref: 'FederatedFacets',
  propertyNames: Type.String(),
})

export type FederatedFacets = Static<typeof FederatedFacetsSchema>

export const IndexUidSchema = Type.String({
  ref: 'IndexUid',
  description:
    'An index uid is composed of only ascii alphanumeric characters, - and _, between 1 and 400\nbytes long',
  examples: ['movies'],
})

export type IndexUid = Static<typeof IndexUidSchema>

export const FederationOptionsSchema = Type.Object(
  {
    weight: Type.Number(),
    remote: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    queryPosition: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
  },
  { ref: 'FederationOptions' },
)

export type FederationOptions = Static<typeof FederationOptionsSchema>

export const SearchQueryWithIndexSchema = Type.Object(
  {
    indexUid: IndexUidSchema,
    q: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    vector: Type.Optional(Type.Union([Type.Array(Type.Number()), Type.Null()])),
    hybrid: Type.Optional(Type.Union([Type.Null(), HybridQuerySchema])),
    offset: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
    limit: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
    page: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
    hitsPerPage: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
    attributesToRetrieve: Type.Optional(
      Type.Union([Type.Array(Type.String(), { uniqueItems: true }), Type.Null()]),
    ),
    retrieveVectors: Type.Boolean(),
    attributesToCrop: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    cropLength: Type.Integer({ minimum: 0 }),
    attributesToHighlight: Type.Optional(
      Type.Union([Type.Array(Type.String(), { uniqueItems: true }), Type.Null()]),
    ),
    showRankingScore: Type.Boolean(),
    showRankingScoreDetails: Type.Boolean(),
    showMatchesPosition: Type.Boolean(),
    filter: Type.Optional(Type.Any()),
    sort: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    distinct: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    facets: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    highlightPreTag: Type.String(),
    highlightPostTag: Type.String(),
    cropMarker: Type.String(),
    matchingStrategy: MatchingStrategySchema,
    attributesToSearchOn: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    rankingScoreThreshold: Type.Optional(Type.Union([Type.Null(), RankingScoreThresholdSchema])),
    locales: Type.Optional(Type.Union([Type.Array(LocaleSchema), Type.Null()])),
    federationOptions: Type.Optional(Type.Union([Type.Null(), FederationOptionsSchema])),
  },
  {
    ref: 'SearchQueryWithIndex',
    description: 'A `SearchQuery` + an index UID and optional FederationOptions.',
  },
)

export type SearchQueryWithIndex = Static<typeof SearchQueryWithIndexSchema>

export const MergeFacetsSchema = Type.Object(
  { maxValuesPerFacet: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])) },
  { ref: 'MergeFacets' },
)

export type MergeFacets = Static<typeof MergeFacetsSchema>

export const FederationSchema = Type.Object(
  {
    limit: Type.Integer({ minimum: 0 }),
    offset: Type.Integer({ minimum: 0 }),
    facetsByIndex: Type.Record(
      Type.String(),
      Type.Union([Type.Array(Type.String()), Type.Null()]),
      {
        propertyNames: Type.String({
          description:
            'An index uid is composed of only ascii alphanumeric characters, - and _, between 1 and 400\nbytes long',
          examples: ['movies'],
        }),
      },
    ),
    mergeFacets: Type.Optional(Type.Union([Type.Null(), MergeFacetsSchema])),
  },
  { ref: 'Federation' },
)

export type Federation = Static<typeof FederationSchema>

export const FederatedSearchSchema = Type.Object(
  {
    queries: Type.Array(SearchQueryWithIndexSchema),
    federation: Type.Optional(Type.Union([Type.Null(), FederationSchema])),
  },
  { ref: 'FederatedSearch' },
)

export type FederatedSearch = Static<typeof FederatedSearchSchema>

export const HitsInfoSchema = Type.Union(
  [
    Type.Object({
      hitsPerPage: Type.Integer({ minimum: 0 }),
      page: Type.Integer({ minimum: 0 }),
      totalPages: Type.Integer({ minimum: 0 }),
      totalHits: Type.Integer({ minimum: 0 }),
    }),
    Type.Object({
      limit: Type.Integer({ minimum: 0 }),
      offset: Type.Integer({ minimum: 0 }),
      estimatedTotalHits: Type.Integer({ minimum: 0 }),
    }),
  ],
  { ref: 'HitsInfo' },
)

export type HitsInfo = Static<typeof HitsInfoSchema>

export const SearchHitSchema = Type.Object(
  {
    _formatted: Type.Optional(Type.Any()),
    _matchesPosition: Type.Optional(Type.Union([Type.Null(), BTreeMapSchema])),
    _rankingScore: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    _rankingScoreDetails: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'SearchHit', additionalProperties: Type.Any() },
)

export type SearchHit = Static<typeof SearchHitSchema>

export const FederatedSearchResultSchema = Type.Intersect(
  [
    HitsInfoSchema,
    Type.Object({
      hits: Type.Array(SearchHitSchema),
      processingTimeMs: Type.Integer({ minimum: 0 }),
      semanticHitCount: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
      facetDistribution: Type.Optional(
        Type.Union([
          Type.Record(
            Type.String(),
            Type.Record(Type.String(), Type.Integer({ minimum: 0 }), {
              propertyNames: Type.String(),
            }),
            { propertyNames: Type.String() },
          ),
          Type.Null(),
        ]),
      ),
      facetStats: Type.Optional(
        Type.Union([
          Type.Record(Type.String(), FacetStatsSchema, { propertyNames: Type.String() }),
          Type.Null(),
        ]),
      ),
      facetsByIndex: Type.Optional(FederatedFacetsSchema),
      remoteErrors: Type.Optional(
        Type.Union([
          Type.Record(Type.String(), ResponseErrorSchema, { propertyNames: Type.String() }),
          Type.Null(),
        ]),
      ),
    }),
  ],
  { ref: 'FederatedSearchResult' },
)

export type FederatedSearchResult = Static<typeof FederatedSearchResultSchema>

export const LogModeSchema = Type.Union(
  [Type.Literal('human'), Type.Literal('json'), Type.Literal('profile')],
  { ref: 'LogMode' },
)

export type LogMode = Static<typeof LogModeSchema>

export const GetLogsSchema = Type.Object(
  {
    target: Type.Optional(
      Type.String({
        description:
          'Lets you specify which parts of the code you want to inspect and is formatted like that: code_part=log_level,code_part=log_level\n- If the `code_part` is missing, then the `log_level` will be applied to everything.\n- If the `log_level` is missing, then the `code_part` will be selected in `info` log level.',
        examples: ['milli=trace,index_scheduler,actix_web=off'],
        default: 'info',
      }),
    ),
    mode: Type.Optional(Type.Union([LogModeSchema], { default: 'Human' })),
    profileMemory: Type.Optional(
      Type.Boolean({
        description:
          'A boolean to indicate if you want to profile the memory as well. This is only useful while using the `profile` mode.\nBe cautious, though; it slows down the engine a lot.',
        default: false,
      }),
    ),
  },
  { ref: 'GetLogs' },
)

export type GetLogs = Static<typeof GetLogsSchema>

export const HealthStatusSchema = Type.Literal('available', { ref: 'HealthStatus' })

export type HealthStatus = Static<typeof HealthStatusSchema>

export const HealthResponseSchema = Type.Object(
  { status: HealthStatusSchema },
  { ref: 'HealthResponse' },
)

export type HealthResponse = Static<typeof HealthResponseSchema>

export const IndexCreateRequestSchema = Type.Object(
  {
    uid: IndexUidSchema,
    primaryKey: Type.Optional(
      Type.Union([
        Type.String({ description: 'The primary key of the index', examples: ['id'] }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'IndexCreateRequest' },
)

export type IndexCreateRequest = Static<typeof IndexCreateRequestSchema>

export const IndexStatsSchema = Type.Object(
  {
    numberOfDocuments: Type.Integer({
      minimum: 0,
      description: 'Number of documents in the index',
    }),
    rawDocumentDbSize: Type.Integer({
      minimum: 0,
      description: 'Size of the documents database, in bytes.',
    }),
    avgDocumentSize: Type.Integer({
      minimum: 0,
      description: 'Average size of a document in the documents database.',
    }),
    isIndexing: Type.Boolean({
      description: 'Whether or not the index is currently ingesting document',
    }),
    numberOfEmbeddings: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 0, description: 'Number of embeddings in the index' }),
        Type.Null(),
      ]),
    ),
    numberOfEmbeddedDocuments: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 0, description: 'Number of embedded documents in the index' }),
        Type.Null(),
      ]),
    ),
    fieldDistribution: Type.Record(Type.String(), Type.Integer({ minimum: 0 }), {
      propertyNames: Type.String(),
      description:
        'Association of every field name with the number of times it occurs in the documents.',
    }),
  },
  { ref: 'IndexStats', description: 'Stats of an `Index`, as known to the `stats` route.' },
)

export type IndexStats = Static<typeof IndexStatsSchema>

export const IndexViewSchema = Type.Object(
  {
    uid: Type.String({ description: 'Unique identifier for the index' }),
    createdAt: Type.String({
      format: 'date-time',
      description: 'An `RFC 3339` format for date/time/duration.',
    }),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'An `RFC 3339` format for date/time/duration.',
    }),
    primaryKey: Type.Optional(
      Type.Union([Type.String({ description: 'Custom primaryKey for documents' }), Type.Null()]),
    ),
  },
  { ref: 'IndexView' },
)

export type IndexView = Static<typeof IndexViewSchema>

export const KeyViewSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Union([Type.String({ description: 'The name of the API Key if any' }), Type.Null()]),
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({ description: 'The description of the API Key if any' }),
        Type.Null(),
      ]),
    ),
    key: Type.String({ description: 'The actual API Key you can send to Meilisearch' }),
    uid: Type.String({
      format: 'uuid',
      description: 'The `Uuid` specified while creating the key or autogenerated by Meilisearch.',
    }),
    actions: Type.Array(ActionSchema, { description: 'The actions accessible with this key.' }),
    indexes: Type.Array(Type.String(), { description: 'The indexes accessible with this key.' }),
    expiresAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'The expiration date of the key. Once this timestamp is exceeded the key is not deleted but cannot be used anymore.',
        }),
        Type.Null(),
      ]),
    ),
    createdAt: Type.String({
      format: 'date-time',
      description: 'The date of creation of this API Key.',
      readOnly: true,
    }),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'The date of the last update made on this key.',
      readOnly: true,
    }),
  },
  { ref: 'KeyView' },
)

export type KeyView = Static<typeof KeyViewSchema>

export const RemoteSchema = Type.Object(
  {
    url: Type.Optional(
      Type.Union([
        Type.String({
          examples: [
            {
              'ms-0': { url: 'http://localhost:7700', searchApiKey: null },
              'ms-1': { url: 'http://localhost:7701', searchApiKey: 'foo' },
              'ms-2': { url: 'http://localhost:7702', searchApiKey: 'bar' },
            },
          ],
        }),
        Type.Null(),
      ]),
    ),
    searchApiKey: Type.Optional(
      Type.Union([
        Type.String({ examples: ['XWnBI8QHUc-4IlqbKPLUDuhftNq19mQtjc6JvmivzJU'] }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'Remote' },
)

export type Remote = Static<typeof RemoteSchema>

export const NetworkSchema = Type.Object(
  {
    remotes: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), RemoteSchema, {
          propertyNames: Type.String(),
          examples: ['http://localhost:7700'],
        }),
        Type.Null(),
      ]),
    ),
    self: Type.Optional(Type.Union([Type.String({ examples: ['ms-00'] }), Type.Null()])),
  },
  { ref: 'Network' },
)

export type Network = Static<typeof NetworkSchema>

export const PaginationViewIndexViewSchema = Type.Object(
  {
    results: Type.Array(
      Type.Object({
        uid: Type.String({ description: 'Unique identifier for the index' }),
        createdAt: Type.String({
          format: 'date-time',
          description: 'An `RFC 3339` format for date/time/duration.',
        }),
        updatedAt: Type.String({
          format: 'date-time',
          description: 'An `RFC 3339` format for date/time/duration.',
        }),
        primaryKey: Type.Optional(
          Type.Union([
            Type.String({ description: 'Custom primaryKey for documents' }),
            Type.Null(),
          ]),
        ),
      }),
    ),
    offset: Type.Integer({ minimum: 0 }),
    limit: Type.Integer({ minimum: 0 }),
    total: Type.Integer({ minimum: 0 }),
  },
  { ref: 'PaginationView_IndexView' },
)

export type PaginationViewIndexView = Static<typeof PaginationViewIndexViewSchema>

export const PaginationViewKeyViewSchema = Type.Object(
  {
    results: Type.Array(
      Type.Object({
        name: Type.Optional(
          Type.Union([Type.String({ description: 'The name of the API Key if any' }), Type.Null()]),
        ),
        description: Type.Optional(
          Type.Union([
            Type.String({ description: 'The description of the API Key if any' }),
            Type.Null(),
          ]),
        ),
        key: Type.String({ description: 'The actual API Key you can send to Meilisearch' }),
        uid: Type.String({
          format: 'uuid',
          description:
            'The `Uuid` specified while creating the key or autogenerated by Meilisearch.',
        }),
        actions: Type.Array(ActionSchema, { description: 'The actions accessible with this key.' }),
        indexes: Type.Array(Type.String(), {
          description: 'The indexes accessible with this key.',
        }),
        expiresAt: Type.Optional(
          Type.Union([
            Type.String({
              format: 'date-time',
              description:
                'The expiration date of the key. Once this timestamp is exceeded the key is not deleted but cannot be used anymore.',
            }),
            Type.Null(),
          ]),
        ),
        createdAt: Type.String({
          format: 'date-time',
          description: 'The date of creation of this API Key.',
          readOnly: true,
        }),
        updatedAt: Type.String({
          format: 'date-time',
          description: 'The date of the last update made on this key.',
          readOnly: true,
        }),
      }),
    ),
    offset: Type.Integer({ minimum: 0 }),
    limit: Type.Integer({ minimum: 0 }),
    total: Type.Integer({ minimum: 0 }),
  },
  { ref: 'PaginationView_KeyView' },
)

export type PaginationViewKeyView = Static<typeof PaginationViewKeyViewSchema>

export const PaginationViewValueSchema = Type.Object(
  {
    results: Type.Array(Type.Any()),
    offset: Type.Integer({ minimum: 0 }),
    limit: Type.Integer({ minimum: 0 }),
    total: Type.Integer({ minimum: 0 }),
  },
  { ref: 'PaginationView_Value' },
)

export type PaginationViewValue = Static<typeof PaginationViewValueSchema>

export const PatchApiKeySchema = Type.Object(
  {
    description: Type.Optional(
      Type.Union([
        Type.String({ examples: ['This key is used to update documents in the products index'] }),
        Type.Null(),
      ]),
    ),
    name: Type.Optional(
      Type.Union([Type.String({ examples: ['Indexing Products API key'] }), Type.Null()]),
    ),
  },
  { ref: 'PatchApiKey' },
)

export type PatchApiKey = Static<typeof PatchApiKeySchema>

export const ProximityPrecisionViewSchema = Type.Union(
  [Type.Literal('byWord'), Type.Literal('byAttribute')],
  { ref: 'ProximityPrecisionView' },
)

export type ProximityPrecisionView = Static<typeof ProximityPrecisionViewSchema>

export const RankingRuleViewSchema = Type.Union(
  [
    Type.Literal('Words', {
      description:
        'Sorted by decreasing number of matched query terms.\nQuery words at the front of an attribute is considered better than if it was at the back.',
    }),
    Type.Literal('Typo', { description: 'Sorted by increasing number of typos.' }),
    Type.Literal('Proximity', {
      description: 'Sorted by increasing distance between matched query terms.',
    }),
    Type.Literal('Attribute', {
      description:
        'Documents with quey words contained in more important\nattributes are considered better.',
    }),
    Type.Literal('Sort', {
      description:
        'Dynamically sort at query time the documents. None, one or multiple Asc/Desc sortable\nattributes can be used in place of this criterion at query time.',
    }),
    Type.Literal('Exactness', {
      description: 'Sorted by the similarity of the matched words with the query words.',
    }),
    Type.Object(
      {
        Asc: Type.String({ description: 'Sorted by the increasing value of the field specified.' }),
      },
      { description: 'Sorted by the increasing value of the field specified.' },
    ),
    Type.Object(
      {
        Desc: Type.String({
          description: 'Sorted by the decreasing value of the field specified.',
        }),
      },
      { description: 'Sorted by the decreasing value of the field specified.' },
    ),
  ],
  { ref: 'RankingRuleView' },
)

export type RankingRuleView = Static<typeof RankingRuleViewSchema>

export const RuntimeTogglableFeaturesSchema = Type.Object(
  {
    metrics: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    logsRoute: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    editDocumentsByFunction: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    containsFilter: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    network: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    getTaskDocumentsRoute: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    compositeEmbedders: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    chatCompletions: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
  },
  { ref: 'RuntimeTogglableFeatures' },
)

export type RuntimeTogglableFeatures = Static<typeof RuntimeTogglableFeaturesSchema>

export const SearchQuerySchema = Type.Object(
  {
    q: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    vector: Type.Optional(Type.Union([Type.Array(Type.Number()), Type.Null()])),
    hybrid: Type.Optional(Type.Union([Type.Null(), HybridQuerySchema])),
    offset: Type.Optional(Type.Integer({ minimum: 0, default: 0 })),
    limit: Type.Optional(Type.Integer({ minimum: 0, default: 20 })),
    page: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
    hits_per_page: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
    attributes_to_retrieve: Type.Optional(
      Type.Union([Type.Array(Type.String(), { uniqueItems: true }), Type.Null()]),
    ),
    retrieve_vectors: Type.Boolean(),
    attributes_to_crop: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    crop_length: Type.Optional(Type.Integer({ minimum: 0, default: 10 })),
    attributes_to_highlight: Type.Optional(
      Type.Union([Type.Array(Type.String(), { uniqueItems: true }), Type.Null()]),
    ),
    show_matches_position: Type.Boolean(),
    show_ranking_score: Type.Boolean(),
    show_ranking_score_details: Type.Boolean(),
    filter: Type.Optional(Type.Any()),
    sort: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    distinct: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    facets: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    highlight_pre_tag: Type.Optional(Type.String({ default: '<em>' })),
    highlight_post_tag: Type.Optional(Type.String({ default: '</em>' })),
    crop_marker: Type.Optional(Type.String({ default: '…' })),
    matching_strategy: MatchingStrategySchema,
    attributes_to_search_on: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    ranking_score_threshold: Type.Optional(Type.Union([Type.Null(), RankingScoreThresholdSchema])),
    locales: Type.Optional(Type.Union([Type.Array(LocaleSchema), Type.Null()])),
  },
  { ref: 'SearchQuery' },
)

export type SearchQuery = Static<typeof SearchQuerySchema>

export const SearchResultSchema = Type.Intersect(
  [
    HitsInfoSchema,
    Type.Object({
      hits: Type.Array(SearchHitSchema),
      query: Type.String(),
      processingTimeMs: Type.Integer({ minimum: 0 }),
      facetDistribution: Type.Optional(
        Type.Union([
          Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
          Type.Null(),
        ]),
      ),
      facetStats: Type.Optional(
        Type.Union([
          Type.Record(Type.String(), FacetStatsSchema, { propertyNames: Type.String() }),
          Type.Null(),
        ]),
      ),
      semanticHitCount: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
    }),
  ],
  { ref: 'SearchResult' },
)

export type SearchResult = Static<typeof SearchResultSchema>

export const SearchResultWithIndexSchema = Type.Intersect(
  [SearchResultSchema, Type.Object({ indexUid: Type.String() })],
  { ref: 'SearchResultWithIndex' },
)

export type SearchResultWithIndex = Static<typeof SearchResultWithIndexSchema>

export const SearchResultsSchema = Type.Object(
  { results: Type.Array(SearchResultWithIndexSchema) },
  { ref: 'SearchResults' },
)

export type SearchResults = Static<typeof SearchResultsSchema>

export const SettingsCheckedSchema = Type.Object(
  {
    displayedAttributes: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description: 'Fields displayed in the returned documents.',
          examples: [['id', 'title', 'description', 'url']],
        }),
        Type.Null(),
      ]),
    ),
    searchableAttributes: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description:
            'Fields in which to search for matching query words sorted by order of importance.',
          examples: [['title', 'description']],
        }),
        Type.Null(),
      ]),
    ),
    filterableAttributes: Type.Optional(
      Type.Union([
        Type.Array(FilterableAttributesRuleSchema, {
          description:
            'Attributes to use for faceting and filtering. See [Filtering and Faceted Search](https://www.meilisearch.com/docs/learn/filtering_and_sorting/search_with_facet_filters).',
          examples: [['release_date', 'genre']],
        }),
        Type.Null(),
      ]),
    ),
    sortableAttributes: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description: 'Attributes to use when sorting search results.',
          examples: [['release_date']],
        }),
        Type.Null(),
      ]),
    ),
    rankingRules: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description:
            'List of ranking rules sorted by order of importance. The order is customizable.\n[A list of ordered built-in ranking rules](https://www.meilisearch.com/docs/learn/relevancy/relevancy).',
          examples: [['words', 'typo', 'proximity', 'attribute', 'exactness']],
        }),
        Type.Null(),
      ]),
    ),
    stopWords: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description: 'List of words ignored when present in search queries.',
          examples: [['the', 'a', 'them', 'their']],
        }),
        Type.Null(),
      ]),
    ),
    nonSeparatorTokens: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description: 'List of characters not delimiting where one term begins and ends.',
          examples: [[' ', '\n']],
        }),
        Type.Null(),
      ]),
    ),
    separatorTokens: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description: 'List of characters delimiting where one term begins and ends.',
          examples: [['S']],
        }),
        Type.Null(),
      ]),
    ),
    dictionary: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description: 'List of strings Meilisearch should parse as a single term.',
          examples: [['iPhone pro']],
        }),
        Type.Null(),
      ]),
    ),
    synonyms: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.Array(Type.String()), {
          propertyNames: Type.String(),
          description:
            'List of associated words treated similarly. A word associated to an array of word as synonyms.',
          examples: [{ he: ['she', 'they', 'them'], phone: ['iPhone', 'android'] }],
        }),
        Type.Null(),
      ]),
    ),
    distinctAttribute: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Search returns documents with distinct (different) values of the given field.',
          examples: ['sku'],
        }),
        Type.Null(),
      ]),
    ),
    proximityPrecision: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Precision level when calculating the proximity ranking rule.',
          examples: ['byAttribute'],
        }),
        Type.Null(),
      ]),
    ),
    typoTolerance: Type.Optional(Type.Union([Type.Null(), TypoSettingsSchema])),
    faceting: Type.Optional(Type.Union([Type.Null(), FacetingSettingsSchema])),
    pagination: Type.Optional(Type.Union([Type.Null(), PaginationSettingsSchema])),
    embedders: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), SettingEmbeddingSettingsSchema, {
          propertyNames: Type.String(),
          description: 'Embedder required for performing semantic search queries.',
        }),
        Type.Null(),
      ]),
    ),
    searchCutoffMs: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description: 'Maximum duration of a search query.',
          examples: [50],
        }),
        Type.Null(),
      ]),
    ),
    localizedAttributes: Type.Optional(
      Type.Union([Type.Array(LocalizedAttributesRuleViewSchema, { examples: [50] }), Type.Null()]),
    ),
    facetSearch: Type.Optional(Type.Union([Type.Boolean({ examples: [true] }), Type.Null()])),
    prefixSearch: Type.Optional(Type.Union([Type.Null(), PrefixSearchSettingsSchema])),
    chat: Type.Optional(Type.Union([Type.Null(), ChatSettingsSchema])),
  },
  {
    ref: 'Settings_Checked',
    additionalProperties: false,
    description:
      'Holds all the settings for an index. `T` can either be `Checked` if they represents settings\nwhose validity is guaranteed, or `Unchecked` if they need to be validated. In the later case, a\ncall to `check` will return a `Settings<Checked>` from a `Settings<Unchecked>`.',
  },
)

export type SettingsChecked = Static<typeof SettingsCheckedSchema>

export const SimilarQuerySchema = Type.Object(
  {
    id: Type.String(),
    offset: Type.Integer({ minimum: 0 }),
    limit: Type.Integer({ minimum: 0 }),
    filter: Type.Optional(Type.Any()),
    embedder: Type.String(),
    attributes_to_retrieve: Type.Optional(
      Type.Union([Type.Array(Type.String(), { uniqueItems: true }), Type.Null()]),
    ),
    retrieve_vectors: Type.Boolean(),
    show_ranking_score: Type.Boolean(),
    show_ranking_score_details: Type.Boolean(),
    ranking_score_threshold: Type.Number(),
  },
  { ref: 'SimilarQuery' },
)

export type SimilarQuery = Static<typeof SimilarQuerySchema>

export const SimilarResultSchema = Type.Intersect(
  [
    HitsInfoSchema,
    Type.Object({
      hits: Type.Array(SearchHitSchema),
      id: Type.String(),
      processingTimeMs: Type.Integer({ minimum: 0 }),
    }),
  ],
  { ref: 'SimilarResult' },
)

export type SimilarResult = Static<typeof SimilarResultSchema>

export const StatsSchema = Type.Object(
  {
    databaseSize: Type.Integer({
      minimum: 0,
      description: 'The disk space used by the database, in bytes.',
    }),
    usedDatabaseSize: Type.Integer({
      minimum: 0,
      description: 'The size of the database, in bytes.',
    }),
    lastUpdate: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'The date of the last update in the RFC 3339 formats. Can be `null` if no update has ever been processed.',
        }),
        Type.Null(),
      ]),
    ),
    indexes: Type.Record(Type.String(), IndexStatsSchema, {
      propertyNames: Type.String(),
      description: 'The stats of every individual index your API key lets you access.',
    }),
  },
  { ref: 'Stats' },
)

export type Stats = Static<typeof StatsSchema>

export const SummarizedTaskViewSchema = Type.Object(
  {
    taskUid: Type.Integer({ minimum: 0, description: 'The task unique identifier.' }),
    indexUid: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The index affected by this task. May be `null` if the task is not linked to any index.',
        }),
        Type.Null(),
      ]),
    ),
    status: StatusSchema,
    type: KindSchema,
    enqueuedAt: Type.String({
      format: 'date-time',
      description: 'The date on which the task was enqueued.',
    }),
  },
  { ref: 'SummarizedTaskView' },
)

export type SummarizedTaskView = Static<typeof SummarizedTaskViewSchema>

export const SwapIndexesPayloadSchema = Type.Object(
  {
    indexes: Type.Array(IndexUidSchema, {
      description: 'Array of the two indexUids to be swapped',
    }),
  },
  { ref: 'SwapIndexesPayload' },
)

export type SwapIndexesPayload = Static<typeof SwapIndexesPayloadSchema>

export const UncheckedSchema = Type.Any({ ref: 'Unchecked' })

export type Unchecked = Static<typeof UncheckedSchema>

export const UpdateIndexRequestSchema = Type.Object(
  {
    primaryKey: Type.Optional(
      Type.Union([Type.String({ description: 'The new primary key of the index' }), Type.Null()]),
    ),
  },
  { ref: 'UpdateIndexRequest' },
)

export type UpdateIndexRequest = Static<typeof UpdateIndexRequestSchema>

export const UpdateStderrLogsSchema = Type.Object(
  {
    target: Type.Optional(
      Type.String({
        description:
          'Lets you specify which parts of the code you want to inspect and is formatted like that: code_part=log_level,code_part=log_level\n- If the `code_part` is missing, then the `log_level` will be applied to everything.\n- If the `log_level` is missing, then the `code_part` will be selected in `info` log level.',
        examples: ['milli=trace,index_scheduler,actix_web=off'],
        default: 'info',
      }),
    ),
  },
  { ref: 'UpdateStderrLogs' },
)

export type UpdateStderrLogs = Static<typeof UpdateStderrLogsSchema>

export const VersionResponseSchema = Type.Object(
  {
    commitSha: Type.String({
      description: 'The commit used to compile this build of Meilisearch.',
    }),
    commitDate: Type.String({ description: 'The date of this build.' }),
    pkgVersion: Type.String({ description: 'The version of Meilisearch.' }),
  },
  { ref: 'VersionResponse' },
)

export type VersionResponse = Static<typeof VersionResponseSchema>

export const BearerSecurityScheme = {
  type: 'http',
  scheme: 'bearer',
  bearerFormat: 'Uuidv4, string or JWT',
  description:
    'An API key is a token that you provide when making API calls. Include the token in a header parameter called `Authorization`.\nExample: `Authorization: Bearer 8fece4405662dd830e4cb265e7e047aab2e79672a760a12712d2a263c9003509`',
}
