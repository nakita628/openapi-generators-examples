import * as v from 'valibot'

export const ApiTokenStatusSchema = v.pipe(
  v.partial(
    v.object({
      expiresInMillis: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      remainingCalls: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      resetsInMillis: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      token: v.string(),
      totalRequests: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      valid: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'ApiTokenStatus' }),
)

export type ApiTokenStatus = v.InferOutput<typeof ApiTokenStatusSchema>

export const AudioFileSchema = v.pipe(
  v.object({
    attributionText: v.optional(v.string()),
    attributionUrl: v.optional(v.string()),
    audioType: v.optional(v.string()),
    commentCount: v.optional(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    createdAt: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    createdBy: v.optional(v.string()),
    description: v.optional(v.string()),
    duration: v.optional(v.number()),
    fileUrl: v.optional(v.string()),
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    voteAverage: v.optional(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
    ),
    voteCount: v.optional(v.pipe(v.number(), v.integer())),
    voteWeightedAverage: v.optional(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
    ),
    word: v.optional(v.string()),
  }),
  v.metadata({ ref: 'AudioFile' }),
)

export type AudioFile = v.InferOutput<typeof AudioFileSchema>

export const AudioTypeSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      name: v.string(),
    }),
  ),
  v.metadata({ ref: 'AudioType' }),
)

export type AudioType = v.InferOutput<typeof AudioTypeSchema>

export const AuthenticationTokenSchema = v.pipe(
  v.partial(
    v.object({
      token: v.string(),
      userId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      userSignature: v.string(),
    }),
  ),
  v.metadata({ ref: 'AuthenticationToken' }),
)

export type AuthenticationToken = v.InferOutput<typeof AuthenticationTokenSchema>

export const BigramSchema = v.pipe(
  v.partial(
    v.object({
      count: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      gram1: v.string(),
      gram2: v.string(),
      mi: v.number(),
      wlmi: v.number(),
    }),
  ),
  v.metadata({ ref: 'Bigram' }),
)

export type Bigram = v.InferOutput<typeof BigramSchema>

export const CategorySchema = v.pipe(
  v.object({
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    name: v.optional(v.string()),
  }),
  v.metadata({ ref: 'Category' }),
)

export type Category = v.InferOutput<typeof CategorySchema>

export const CitationSchema = v.pipe(
  v.partial(v.object({ cite: v.string(), source: v.string() })),
  v.metadata({ ref: 'Citation' }),
)

export type Citation = v.InferOutput<typeof CitationSchema>

export const ContentProviderSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      name: v.string(),
    }),
  ),
  v.metadata({ ref: 'ContentProvider' }),
)

export type ContentProvider = v.InferOutput<typeof ContentProviderSchema>

export const DefinitionSchema = v.pipe(
  v.partial(
    v.object({
      attributionText: v.string(),
      attributionUrl: v.string(),
      citations: v.array(v.any()),
      exampleUses: v.array(v.any()),
      extendedText: v.string(),
      labels: v.array(v.any()),
      notes: v.array(v.any()),
      partOfSpeech: v.string(),
      relatedWords: v.array(v.any()),
      score: v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      seqString: v.string(),
      sequence: v.string(),
      sourceDictionary: v.string(),
      text: v.string(),
      textProns: v.array(v.any()),
      word: v.string(),
    }),
  ),
  v.metadata({ ref: 'Definition' }),
)

export type Definition = v.InferOutput<typeof DefinitionSchema>

export const DefinitionSearchResultsSchema = v.pipe(
  v.partial(
    v.object({
      results: v.array(v.any()),
      totalResults: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  v.metadata({ ref: 'DefinitionSearchResults' }),
)

export type DefinitionSearchResults = v.InferOutput<typeof DefinitionSearchResultsSchema>

export const ScoredWordSchema = v.pipe(
  v.partial(
    v.object({
      baseWordScore: v.number(),
      docTermCount: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      lemma: v.string(),
      partOfSpeech: v.string(),
      position: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      score: v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      sentenceId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      stopword: v.boolean(),
      word: v.string(),
      wordType: v.string(),
    }),
  ),
  v.metadata({ ref: 'ScoredWord' }),
)

export type ScoredWord = v.InferOutput<typeof ScoredWordSchema>

export const SentenceSchema = v.pipe(
  v.partial(
    v.object({
      display: v.string(),
      documentMetadataId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      hasScoredWords: v.boolean(),
      id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      rating: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      scoredWords: v.array(v.any()),
    }),
  ),
  v.metadata({ ref: 'Sentence' }),
)

export type Sentence = v.InferOutput<typeof SentenceSchema>

export const ExampleSchema = v.pipe(
  v.partial(
    v.object({
      documentId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      exampleId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      provider: ContentProviderSchema,
      rating: v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      score: ScoredWordSchema,
      sentence: SentenceSchema,
      text: v.string(),
      title: v.string(),
      url: v.string(),
      word: v.string(),
      year: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.metadata({ ref: 'Example' }),
)

export type Example = v.InferOutput<typeof ExampleSchema>

export const ExampleSearchResultsSchema = v.pipe(
  v.partial(v.object({ examples: v.array(v.any()), facets: v.array(v.any()) })),
  v.metadata({ ref: 'ExampleSearchResults' }),
)

export type ExampleSearchResults = v.InferOutput<typeof ExampleSearchResultsSchema>

export const ExampleUsageSchema = v.pipe(
  v.partial(v.object({ text: v.string() })),
  v.metadata({ ref: 'ExampleUsage' }),
)

export type ExampleUsage = v.InferOutput<typeof ExampleUsageSchema>

export const FacetSchema = v.pipe(
  v.partial(v.object({ facetValues: v.array(v.any()), name: v.string() })),
  v.metadata({ ref: 'Facet' }),
)

export type Facet = v.InferOutput<typeof FacetSchema>

export const FacetValueSchema = v.pipe(
  v.partial(
    v.object({
      count: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      value: v.string(),
    }),
  ),
  v.metadata({ ref: 'FacetValue' }),
)

export type FacetValue = v.InferOutput<typeof FacetValueSchema>

export const FrequencySchema = v.pipe(
  v.partial(
    v.object({
      count: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      year: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'Frequency' }),
)

export type Frequency = v.InferOutput<typeof FrequencySchema>

export const FrequencySummarySchema = v.pipe(
  v.partial(
    v.object({
      frequency: v.array(v.any()),
      frequencyString: v.string(),
      totalCount: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      unknownYearCount: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      word: v.string(),
    }),
  ),
  v.metadata({ ref: 'FrequencySummary' }),
)

export type FrequencySummary = v.InferOutput<typeof FrequencySummarySchema>

export const LabelSchema = v.pipe(
  v.partial(v.object({ text: v.string(), type: v.string() })),
  v.metadata({ ref: 'Label' }),
)

export type Label = v.InferOutput<typeof LabelSchema>

export const LongSchema = v.pipe(
  v.partial(
    v.object({
      value: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.metadata({ ref: 'Long' }),
)

export type Long = v.InferOutput<typeof LongSchema>

export const NoteSchema = v.pipe(
  v.partial(
    v.object({
      appliesTo: v.array(v.string()),
      noteType: v.string(),
      pos: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      value: v.string(),
    }),
  ),
  v.metadata({ ref: 'Note' }),
)

export type Note = v.InferOutput<typeof NoteSchema>

export const PartOfSpeechSchema = v.pipe(
  v.partial(
    v.object({
      allCategories: v.array(v.any()),
      roots: v.array(v.any()),
      storageAbbr: v.array(v.string()),
    }),
  ),
  v.metadata({ ref: 'PartOfSpeech' }),
)

export type PartOfSpeech = v.InferOutput<typeof PartOfSpeechSchema>

export const RelatedSchema = v.pipe(
  v.partial(
    v.object({
      gram: v.string(),
      label1: v.string(),
      label2: v.string(),
      label3: v.string(),
      label4: v.string(),
      relationshipType: v.string(),
      words: v.array(v.string()),
    }),
  ),
  v.metadata({ ref: 'Related' }),
)

export type Related = v.InferOutput<typeof RelatedSchema>

export const RootSchema = v.pipe(
  v.object({
    categories: v.optional(v.array(v.any())),
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    name: v.optional(v.string()),
  }),
  v.metadata({ ref: 'Root' }),
)

export type Root = v.InferOutput<typeof RootSchema>

export const SimpleDefinitionSchema = v.pipe(
  v.partial(
    v.object({ note: v.string(), partOfSpeech: v.string(), source: v.string(), text: v.string() }),
  ),
  v.metadata({ ref: 'SimpleDefinition' }),
)

export type SimpleDefinition = v.InferOutput<typeof SimpleDefinitionSchema>

export const SimpleExampleSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      text: v.string(),
      title: v.string(),
      url: v.string(),
    }),
  ),
  v.metadata({ ref: 'SimpleExample' }),
)

export type SimpleExample = v.InferOutput<typeof SimpleExampleSchema>

export const StringValueSchema = v.pipe(
  v.partial(v.object({ word: v.string() })),
  v.metadata({ ref: 'StringValue' }),
)

export type StringValue = v.InferOutput<typeof StringValueSchema>

export const SyllableSchema = v.pipe(
  v.partial(
    v.object({
      seq: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      text: v.string(),
      type: v.string(),
    }),
  ),
  v.metadata({ ref: 'Syllable' }),
)

export type Syllable = v.InferOutput<typeof SyllableSchema>

export const TextPronSchema = v.pipe(
  v.partial(
    v.object({
      raw: v.string(),
      rawType: v.string(),
      seq: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'TextPron' }),
)

export type TextPron = v.InferOutput<typeof TextPronSchema>

export const UserSchema = v.pipe(
  v.partial(
    v.object({
      displayName: v.string(),
      email: v.string(),
      faceBookId: v.string(),
      id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      password: v.string(),
      status: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      userName: v.string(),
      username: v.string(),
    }),
  ),
  v.metadata({ ref: 'User' }),
)

export type User = v.InferOutput<typeof UserSchema>

export const WordListSchema = v.pipe(
  v.object({
    createdAt: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    description: v.optional(v.string()),
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    lastActivityAt: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    name: v.optional(v.string()),
    numberWordsInList: v.optional(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    permalink: v.optional(v.string()),
    type: v.optional(v.string()),
    updatedAt: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    userId: v.optional(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    username: v.optional(v.string()),
  }),
  v.metadata({ ref: 'WordList' }),
)

export type WordList = v.InferOutput<typeof WordListSchema>

export const WordListWordSchema = v.pipe(
  v.object({
    createdAt: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    numberCommentsOnWord: v.optional(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    numberLists: v.optional(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    userId: v.optional(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    username: v.optional(v.string()),
    word: v.optional(v.string()),
  }),
  v.metadata({ ref: 'WordListWord' }),
)

export type WordListWord = v.InferOutput<typeof WordListWordSchema>

export const WordObjectSchema = v.pipe(
  v.object({
    canonicalForm: v.optional(v.string()),
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    originalWord: v.optional(v.string()),
    suggestions: v.optional(v.array(v.string())),
    vulgar: v.optional(v.string()),
    word: v.optional(v.string()),
  }),
  v.metadata({ ref: 'WordObject' }),
)

export type WordObject = v.InferOutput<typeof WordObjectSchema>

export const WordOfTheDaySchema = v.pipe(
  v.object({
    category: v.optional(v.string()),
    contentProvider: v.optional(ContentProviderSchema),
    createdAt: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    createdBy: v.optional(v.string()),
    definitions: v.optional(v.array(v.any())),
    examples: v.optional(v.array(v.any())),
    htmlExtra: v.optional(v.string()),
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    note: v.optional(v.string()),
    parentId: v.optional(v.string()),
    publishDate: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    word: v.optional(v.string()),
  }),
  v.metadata({ ref: 'WordOfTheDay' }),
)

export type WordOfTheDay = v.InferOutput<typeof WordOfTheDaySchema>

export const WordSearchResultSchema = v.pipe(
  v.partial(
    v.object({
      count: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      lexicality: v.number(),
      word: v.string(),
    }),
  ),
  v.metadata({ ref: 'WordSearchResult' }),
)

export type WordSearchResult = v.InferOutput<typeof WordSearchResultSchema>

export const WordSearchResultsSchema = v.pipe(
  v.partial(
    v.object({
      searchResults: v.array(v.any()),
      totalResults: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  v.metadata({ ref: 'WordSearchResults' }),
)

export type WordSearchResults = v.InferOutput<typeof WordSearchResultsSchema>

export const ApiKeySecurityScheme = { in: 'query', name: 'api_key', type: 'apiKey' }
