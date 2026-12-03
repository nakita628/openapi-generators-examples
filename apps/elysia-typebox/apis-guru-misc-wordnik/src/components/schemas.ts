import { t } from 'elysia'

export const ApiTokenStatusSchema = t.Object({
  expiresInMillis: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  remainingCalls: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  resetsInMillis: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  token: t.Optional(t.String()),
  totalRequests: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  valid: t.Optional(t.Boolean()),
})

export const AudioFileSchema = t.Object({
  attributionText: t.Optional(t.String()),
  attributionUrl: t.Optional(t.String()),
  audioType: t.Optional(t.String()),
  commentCount: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  createdAt: t.Optional(t.Date()),
  createdBy: t.Optional(t.String()),
  description: t.Optional(t.String()),
  duration: t.Optional(t.Number({ format: 'double' })),
  fileUrl: t.Optional(t.String()),
  id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  voteAverage: t.Optional(t.Number({ format: 'float' })),
  voteCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  voteWeightedAverage: t.Optional(t.Number({ format: 'float' })),
  word: t.Optional(t.String()),
})

export const AudioTypeSchema = t.Object({
  id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  name: t.Optional(t.String()),
})

export const AuthenticationTokenSchema = t.Object({
  token: t.Optional(t.String()),
  userId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  userSignature: t.Optional(t.String()),
})

export const BigramSchema = t.Object({
  count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  gram1: t.Optional(t.String()),
  gram2: t.Optional(t.String()),
  mi: t.Optional(t.Number({ format: 'double' })),
  wlmi: t.Optional(t.Number({ format: 'double' })),
})

export const CategorySchema = t.Object({
  id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  name: t.Optional(t.String()),
})

export const CitationSchema = t.Object({
  cite: t.Optional(t.String()),
  source: t.Optional(t.String()),
})

export const ContentProviderSchema = t.Object({
  id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  name: t.Optional(t.String()),
})

export const DefinitionSchema = t.Object({
  attributionText: t.Optional(t.String()),
  attributionUrl: t.Optional(t.String()),
  citations: t.Optional(t.Array(t.Unknown(), { uniqueItems: false })),
  exampleUses: t.Optional(t.Array(t.Unknown(), { uniqueItems: false })),
  extendedText: t.Optional(t.String()),
  labels: t.Optional(t.Array(t.Unknown(), { uniqueItems: false })),
  notes: t.Optional(t.Array(t.Unknown(), { uniqueItems: false })),
  partOfSpeech: t.Optional(t.String()),
  relatedWords: t.Optional(t.Array(t.Unknown(), { uniqueItems: false })),
  score: t.Optional(t.Number({ format: 'float' })),
  seqString: t.Optional(t.String()),
  sequence: t.Optional(t.String()),
  sourceDictionary: t.Optional(t.String()),
  text: t.Optional(t.String()),
  textProns: t.Optional(t.Array(t.Unknown(), { uniqueItems: false })),
  word: t.Optional(t.String()),
})

export const DefinitionSearchResultsSchema = t.Object({
  results: t.Optional(t.Array(t.Unknown(), { uniqueItems: false })),
  totalResults: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
})

export const ScoredWordSchema = t.Object({
  baseWordScore: t.Optional(t.Number({ format: 'double' })),
  docTermCount: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  lemma: t.Optional(t.String()),
  partOfSpeech: t.Optional(t.String()),
  position: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  score: t.Optional(t.Number({ format: 'float' })),
  sentenceId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  stopword: t.Optional(t.Boolean()),
  word: t.Optional(t.String()),
  wordType: t.Optional(t.String()),
})

export const SentenceSchema = t.Object({
  display: t.Optional(t.String()),
  documentMetadataId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  hasScoredWords: t.Optional(t.Boolean()),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  rating: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  scoredWords: t.Optional(t.Array(t.Unknown(), { uniqueItems: false })),
})

export const ExampleSchema = t.Object({
  documentId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  exampleId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  provider: t.Optional(ContentProviderSchema),
  rating: t.Optional(t.Number({ format: 'float' })),
  score: t.Optional(ScoredWordSchema),
  sentence: t.Optional(SentenceSchema),
  text: t.Optional(t.String()),
  title: t.Optional(t.String()),
  url: t.Optional(t.String()),
  word: t.Optional(t.String()),
  year: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const ExampleSearchResultsSchema = t.Object({
  examples: t.Optional(t.Array(t.Unknown(), { uniqueItems: false })),
  facets: t.Optional(t.Array(t.Unknown(), { uniqueItems: false })),
})

export const ExampleUsageSchema = t.Object({ text: t.Optional(t.String()) })

export const FacetSchema = t.Object({
  facetValues: t.Optional(t.Array(t.Unknown(), { uniqueItems: false })),
  name: t.Optional(t.String()),
})

export const FacetValueSchema = t.Object({
  count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  value: t.Optional(t.String()),
})

export const FrequencySchema = t.Object({
  count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  year: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const FrequencySummarySchema = t.Object({
  frequency: t.Optional(t.Array(t.Unknown(), { uniqueItems: false })),
  frequencyString: t.Optional(t.String()),
  totalCount: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  unknownYearCount: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  word: t.Optional(t.String()),
})

export const LabelSchema = t.Object({ text: t.Optional(t.String()), type: t.Optional(t.String()) })

export const LongSchema = t.Object({
  value: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const NoteSchema = t.Object({
  appliesTo: t.Optional(t.Array(t.String(), { uniqueItems: false })),
  noteType: t.Optional(t.String()),
  pos: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  value: t.Optional(t.String()),
})

export const PartOfSpeechSchema = t.Object({
  allCategories: t.Optional(t.Array(t.Unknown(), { uniqueItems: false })),
  roots: t.Optional(t.Array(t.Unknown(), { uniqueItems: false })),
  storageAbbr: t.Optional(t.Array(t.String(), { uniqueItems: false })),
})

export const RelatedSchema = t.Object({
  gram: t.Optional(t.String()),
  label1: t.Optional(t.String()),
  label2: t.Optional(t.String()),
  label3: t.Optional(t.String()),
  label4: t.Optional(t.String()),
  relationshipType: t.Optional(t.String()),
  words: t.Optional(t.Array(t.String(), { uniqueItems: false })),
})

export const RootSchema = t.Object({
  categories: t.Optional(t.Array(t.Unknown(), { uniqueItems: false })),
  id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  name: t.Optional(t.String()),
})

export const SimpleDefinitionSchema = t.Object({
  note: t.Optional(t.String()),
  partOfSpeech: t.Optional(t.String()),
  source: t.Optional(t.String()),
  text: t.Optional(t.String()),
})

export const SimpleExampleSchema = t.Object({
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  text: t.Optional(t.String()),
  title: t.Optional(t.String()),
  url: t.Optional(t.String()),
})

export const StringValueSchema = t.Object({ word: t.Optional(t.String()) })

export const SyllableSchema = t.Object({
  seq: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  text: t.Optional(t.String()),
  type: t.Optional(t.String()),
})

export const TextPronSchema = t.Object({
  raw: t.Optional(t.String()),
  rawType: t.Optional(t.String()),
  seq: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const UserSchema = t.Object({
  displayName: t.Optional(t.String()),
  email: t.Optional(t.String()),
  faceBookId: t.Optional(t.String()),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  password: t.Optional(t.String()),
  status: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  userName: t.Optional(t.String()),
  username: t.Optional(t.String()),
})

export const WordListSchema = t.Object({
  createdAt: t.Optional(t.Date()),
  description: t.Optional(t.String()),
  id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  lastActivityAt: t.Optional(t.Date()),
  name: t.Optional(t.String()),
  numberWordsInList: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  permalink: t.Optional(t.String()),
  type: t.Optional(t.String()),
  updatedAt: t.Optional(t.Date()),
  userId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  username: t.Optional(t.String()),
})

export const WordListWordSchema = t.Object({
  createdAt: t.Optional(t.Date()),
  id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  numberCommentsOnWord: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  numberLists: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  userId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  username: t.Optional(t.String()),
  word: t.Optional(t.String()),
})

export const WordObjectSchema = t.Object({
  canonicalForm: t.Optional(t.String()),
  id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  originalWord: t.Optional(t.String()),
  suggestions: t.Optional(t.Array(t.String(), { uniqueItems: false })),
  vulgar: t.Optional(t.String()),
  word: t.Optional(t.String()),
})

export const WordOfTheDaySchema = t.Object({
  category: t.Optional(t.String()),
  contentProvider: t.Optional(ContentProviderSchema),
  createdAt: t.Optional(t.Date()),
  createdBy: t.Optional(t.String()),
  definitions: t.Optional(t.Array(t.Unknown(), { uniqueItems: false })),
  examples: t.Optional(t.Array(t.Unknown(), { uniqueItems: false })),
  htmlExtra: t.Optional(t.String()),
  id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  note: t.Optional(t.String()),
  parentId: t.Optional(t.String()),
  publishDate: t.Optional(t.Date()),
  word: t.Optional(t.String()),
})

export const WordSearchResultSchema = t.Object({
  count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  lexicality: t.Optional(t.Number({ format: 'double' })),
  word: t.Optional(t.String()),
})

export const WordSearchResultsSchema = t.Object({
  searchResults: t.Optional(t.Array(t.Unknown(), { uniqueItems: false })),
  totalResults: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
})
