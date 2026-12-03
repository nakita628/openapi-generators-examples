import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ApiTokenStatusSchema = v.partial(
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
)

export type ApiTokenStatus = v.InferOutput<typeof ApiTokenStatusSchema>

export const AudioFileSchema = v.object({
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
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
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
})

export type AudioFile = v.InferOutput<typeof AudioFileSchema>

export const AudioTypeSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.string(),
  }),
)

export type AudioType = v.InferOutput<typeof AudioTypeSchema>

export const AuthenticationTokenSchema = v.partial(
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
)

export type AuthenticationToken = v.InferOutput<typeof AuthenticationTokenSchema>

export const BigramSchema = v.partial(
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
)

export type Bigram = v.InferOutput<typeof BigramSchema>

export const CategorySchema = v.object({
  id: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  name: v.optional(v.string()),
})

export type Category = v.InferOutput<typeof CategorySchema>

export const CitationSchema = v.partial(v.object({ cite: v.string(), source: v.string() }))

export type Citation = v.InferOutput<typeof CitationSchema>

export const ContentProviderSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.string(),
  }),
)

export type ContentProvider = v.InferOutput<typeof ContentProviderSchema>

export const DefinitionSchema = v.partial(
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
)

export type Definition = v.InferOutput<typeof DefinitionSchema>

export const DefinitionSearchResultsSchema = v.partial(
  v.object({
    results: v.array(v.any()),
    totalResults: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type DefinitionSearchResults = v.InferOutput<typeof DefinitionSearchResultsSchema>

export const ScoredWordSchema = v.partial(
  v.object({
    baseWordScore: v.number(),
    docTermCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
)

export type ScoredWord = v.InferOutput<typeof ScoredWordSchema>

export const SentenceSchema = v.partial(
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
)

export type Sentence = v.InferOutput<typeof SentenceSchema>

export const ExampleSchema = v.partial(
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
)

export type Example = v.InferOutput<typeof ExampleSchema>

export const ExampleSearchResultsSchema = v.partial(
  v.object({ examples: v.array(v.any()), facets: v.array(v.any()) }),
)

export type ExampleSearchResults = v.InferOutput<typeof ExampleSearchResultsSchema>

export const ExampleUsageSchema = v.partial(v.object({ text: v.string() }))

export type ExampleUsage = v.InferOutput<typeof ExampleUsageSchema>

export const FacetSchema = v.partial(v.object({ facetValues: v.array(v.any()), name: v.string() }))

export type Facet = v.InferOutput<typeof FacetSchema>

export const FacetValueSchema = v.partial(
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
)

export type FacetValue = v.InferOutput<typeof FacetValueSchema>

export const FrequencySchema = v.partial(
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
)

export type Frequency = v.InferOutput<typeof FrequencySchema>

export const FrequencySummarySchema = v.partial(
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
)

export type FrequencySummary = v.InferOutput<typeof FrequencySummarySchema>

export const LabelSchema = v.partial(v.object({ text: v.string(), type: v.string() }))

export type Label = v.InferOutput<typeof LabelSchema>

export const LongSchema = v.partial(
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
)

export type Long = v.InferOutput<typeof LongSchema>

export const NoteSchema = v.partial(
  v.object({
    appliesTo: v.array(v.string()),
    noteType: v.string(),
    pos: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    value: v.string(),
  }),
)

export type Note = v.InferOutput<typeof NoteSchema>

export const PartOfSpeechSchema = v.partial(
  v.object({
    allCategories: v.array(v.any()),
    roots: v.array(v.any()),
    storageAbbr: v.array(v.string()),
  }),
)

export type PartOfSpeech = v.InferOutput<typeof PartOfSpeechSchema>

export const RelatedSchema = v.partial(
  v.object({
    gram: v.string(),
    label1: v.string(),
    label2: v.string(),
    label3: v.string(),
    label4: v.string(),
    relationshipType: v.string(),
    words: v.array(v.string()),
  }),
)

export type Related = v.InferOutput<typeof RelatedSchema>

export const RootSchema = v.object({
  categories: v.optional(v.array(v.any())),
  id: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  name: v.optional(v.string()),
})

export type Root = v.InferOutput<typeof RootSchema>

export const SimpleDefinitionSchema = v.partial(
  v.object({ note: v.string(), partOfSpeech: v.string(), source: v.string(), text: v.string() }),
)

export type SimpleDefinition = v.InferOutput<typeof SimpleDefinitionSchema>

export const SimpleExampleSchema = v.partial(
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
)

export type SimpleExample = v.InferOutput<typeof SimpleExampleSchema>

export const StringValueSchema = v.partial(v.object({ word: v.string() }))

export type StringValue = v.InferOutput<typeof StringValueSchema>

export const SyllableSchema = v.partial(
  v.object({
    seq: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    text: v.string(),
    type: v.string(),
  }),
)

export type Syllable = v.InferOutput<typeof SyllableSchema>

export const TextPronSchema = v.partial(
  v.object({
    raw: v.string(),
    rawType: v.string(),
    seq: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type TextPron = v.InferOutput<typeof TextPronSchema>

export const UserSchema = v.partial(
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
)

export type User = v.InferOutput<typeof UserSchema>

export const WordListSchema = v.object({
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
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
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
})

export type WordList = v.InferOutput<typeof WordListSchema>

export const WordListWordSchema = v.object({
  createdAt: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  id: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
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
})

export type WordListWord = v.InferOutput<typeof WordListWordSchema>

export const WordObjectSchema = v.object({
  canonicalForm: v.optional(v.string()),
  id: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  originalWord: v.optional(v.string()),
  suggestions: v.optional(v.array(v.string())),
  vulgar: v.optional(v.string()),
  word: v.optional(v.string()),
})

export type WordObject = v.InferOutput<typeof WordObjectSchema>

export const WordOfTheDaySchema = v.object({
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
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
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
})

export type WordOfTheDay = v.InferOutput<typeof WordOfTheDaySchema>

export const WordSearchResultSchema = v.partial(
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
)

export type WordSearchResult = v.InferOutput<typeof WordSearchResultSchema>

export const WordSearchResultsSchema = v.partial(
  v.object({
    searchResults: v.array(v.any()),
    totalResults: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type WordSearchResults = v.InferOutput<typeof WordSearchResultsSchema>

export const ApiKeySecurityScheme = { in: 'query', name: 'api_key', type: 'apiKey' }

export const getWordJsonWordAudioHandler = defineHandler({
  param: v.object({ word: v.string() }),
  query: v.object({
    useCanonical: v.optional(v.picklist(['false', 'true']), 'false'),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
  }),
})

export const getWordJsonWordDefinitionsHandler = defineHandler({
  param: v.object({ word: v.string() }),
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '200',
      ),
      v.metadata({ default: 200 }),
    ),
    partOfSpeech: v.optional(
      v.picklist([
        'noun',
        'adjective',
        'verb',
        'adverb',
        'interjection',
        'pronoun',
        'preposition',
        'abbreviation',
        'affix',
        'article',
        'auxiliary-verb',
        'conjunction',
        'definite-article',
        'family-name',
        'given-name',
        'idiom',
        'imperative',
        'noun-plural',
        'noun-posessive',
        'past-participle',
        'phrasal-prefix',
        'proper-noun',
        'proper-noun-plural',
        'proper-noun-posessive',
        'suffix',
        'verb-intransitive',
        'verb-transitive',
      ]),
    ),
    includeRelated: v.optional(v.string(), 'false'),
    sourceDictionaries: v.optional(
      v.union([
        v.literal('all'),
        v.literal('ahd-5'),
        v.literal('century'),
        v.literal('wiktionary'),
        v.literal('webster'),
        v.literal('wordnet'),
      ]),
    ),
    useCanonical: v.optional(v.picklist(['false', 'true']), 'false'),
    includeTags: v.optional(v.picklist(['false', 'true']), 'false'),
  }),
})

export const getWordJsonWordEtymologiesHandler = defineHandler({
  param: v.object({ word: v.string() }),
  query: v.object({ useCanonical: v.optional(v.picklist(['false', 'true']), 'false') }),
})

export const getWordJsonWordExamplesHandler = defineHandler({
  param: v.object({ word: v.string() }),
  query: v.object({
    includeDuplicates: v.optional(v.picklist(['false', 'true']), 'false'),
    useCanonical: v.optional(v.picklist(['false', 'true']), 'false'),
    skip: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '5',
      ),
      v.metadata({ default: 5 }),
    ),
  }),
})

export const getWordJsonWordFrequencyHandler = defineHandler({
  param: v.object({ word: v.string() }),
  query: v.object({
    useCanonical: v.optional(v.picklist(['false', 'true']), 'false'),
    startYear: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1800',
      ),
      v.metadata({ default: 1800 }),
    ),
    endYear: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '2012',
      ),
      v.metadata({ default: 2012 }),
    ),
  }),
})

export const getWordJsonWordHyphenationHandler = defineHandler({
  param: v.object({ word: v.string() }),
  query: v.object({
    useCanonical: v.optional(v.picklist(['false', 'true']), 'false'),
    sourceDictionary: v.optional(
      v.picklist(['ahd-5', 'century', 'wiktionary', 'webster', 'wordnet']),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
  }),
})

export const getWordJsonWordPhrasesHandler = defineHandler({
  param: v.object({ word: v.string() }),
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '5',
      ),
      v.metadata({ default: 5 }),
    ),
    wlmi: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    useCanonical: v.optional(v.picklist(['false', 'true']), 'false'),
  }),
})

export const getWordJsonWordPronunciationsHandler = defineHandler({
  param: v.object({ word: v.string() }),
  query: v.object({
    useCanonical: v.optional(v.picklist(['false', 'true']), 'false'),
    sourceDictionary: v.optional(
      v.picklist(['ahd-5', 'century', 'cmu', 'macmillan', 'wiktionary', 'webster', 'wordnet']),
    ),
    typeFormat: v.optional(v.picklist(['ahd-5', 'arpabet', 'gcide-diacritical', 'IPA'])),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
  }),
})

export const getWordJsonWordRelatedWordsHandler = defineHandler({
  param: v.object({ word: v.string() }),
  query: v.object({
    useCanonical: v.optional(v.picklist(['false', 'true']), 'false'),
    relationshipTypes: v.optional(
      v.picklist([
        'synonym',
        'antonym',
        'variant',
        'equivalent',
        'cross-reference',
        'related-word',
        'rhyme',
        'form',
        'etymologically-related-term',
        'hypernym',
        'hyponym',
        'inflected-form',
        'primary',
        'same-context',
        'verb-form',
        'verb-stem',
        'has_topic',
      ]),
    ),
    limitPerRelationshipType: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
  }),
})

export const getWordJsonWordScrabbleScoreHandler = defineHandler({
  param: v.object({ word: v.string() }),
})

export const getWordJsonWordTopExampleHandler = defineHandler({
  param: v.object({ word: v.string() }),
  query: v.object({ useCanonical: v.optional(v.picklist(['false', 'true']), 'false') }),
})

export const getWordsJsonRandomWordHandler = defineHandler({
  query: v.object({
    hasDictionaryDef: v.optional(v.string(), 'true'),
    includePartOfSpeech: v.optional(v.string()),
    excludePartOfSpeech: v.optional(v.string()),
    minCorpusCount: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    maxCorpusCount: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '-1',
      ),
      v.metadata({ default: -1 }),
    ),
    minDictionaryCount: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    maxDictionaryCount: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '-1',
      ),
      v.metadata({ default: -1 }),
    ),
    minLength: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '5',
      ),
      v.metadata({ default: 5 }),
    ),
    maxLength: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '-1',
      ),
      v.metadata({ default: -1 }),
    ),
  }),
})

export const getWordsJsonRandomWordsHandler = defineHandler({
  query: v.object({
    hasDictionaryDef: v.optional(v.string(), 'true'),
    includePartOfSpeech: v.optional(v.string()),
    excludePartOfSpeech: v.optional(v.string()),
    minCorpusCount: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    maxCorpusCount: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '-1',
      ),
      v.metadata({ default: -1 }),
    ),
    minDictionaryCount: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    maxDictionaryCount: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '-1',
      ),
      v.metadata({ default: -1 }),
    ),
    minLength: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '5',
      ),
      v.metadata({ default: 5 }),
    ),
    maxLength: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '-1',
      ),
      v.metadata({ default: -1 }),
    ),
    sortBy: v.optional(v.picklist(['alpha', 'count'])),
    sortOrder: v.optional(v.picklist(['asc', 'desc'])),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
  }),
})

export const getWordsJsonReverseDictionaryHandler = defineHandler({
  query: v.object({
    query: v.string(),
    findSenseForWord: v.optional(v.string()),
    includeSourceDictionaries: v.optional(
      v.picklist(['ahd-5', 'century', 'cmu', 'macmillan', 'wiktionary', 'webster', 'wordnet']),
    ),
    excludeSourceDictionaries: v.optional(
      v.picklist(['ahd-5', 'century', 'cmu', 'macmillan', 'wiktionary', 'webster', 'wordnet']),
    ),
    includePartOfSpeech: v.optional(v.string()),
    excludePartOfSpeech: v.optional(v.string()),
    minCorpusCount: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '5',
      ),
      v.metadata({ default: 5 }),
    ),
    maxCorpusCount: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '-1',
      ),
      v.metadata({ default: -1 }),
    ),
    minLength: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    maxLength: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '-1',
      ),
      v.metadata({ default: -1 }),
    ),
    expandTerms: v.optional(v.string()),
    includeTags: v.optional(v.picklist(['false', 'true']), 'false'),
    sortBy: v.optional(v.picklist(['alpha', 'count'])),
    sortOrder: v.optional(v.picklist(['asc', 'desc'])),
    skip: v.optional(v.string(), '0'),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
  }),
})

export const getWordsJsonSearchQueryHandler = defineHandler({
  param: v.object({ query: v.string() }),
  query: v.object({
    allowRegex: v.optional(v.string(), 'false'),
    caseSensitive: v.optional(v.string(), 'true'),
    includePartOfSpeech: v.optional(v.string()),
    excludePartOfSpeech: v.optional(v.string()),
    minCorpusCount: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '5',
      ),
      v.metadata({ default: 5 }),
    ),
    maxCorpusCount: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '-1',
      ),
      v.metadata({ default: -1 }),
    ),
    minDictionaryCount: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    maxDictionaryCount: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '-1',
      ),
      v.metadata({ default: -1 }),
    ),
    minLength: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    maxLength: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '-1',
      ),
      v.metadata({ default: -1 }),
    ),
    skip: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
  }),
})

export const getWordsJsonWordOfTheDayHandler = defineHandler({
  query: v.partial(v.object({ date: v.string() })),
})
