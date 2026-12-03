import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ApiTokenStatusSchema = type({
  'expiresInMillis?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'remainingCalls?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'resetsInMillis?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'token?': 'string',
  'totalRequests?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'valid?': 'boolean',
})

export type ApiTokenStatus = typeof ApiTokenStatusSchema.infer

export const AudioFileSchema = type({
  'attributionText?': 'string',
  'attributionUrl?': 'string',
  'audioType?': 'string',
  'commentCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'createdBy?': 'string',
  'description?': 'string',
  'duration?': 'number',
  'fileUrl?': 'string',
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'voteAverage?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'voteCount?': 'number.integer',
  'voteWeightedAverage?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38),
  'word?': 'string',
})

export type AudioFile = typeof AudioFileSchema.infer

export const AudioTypeSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string',
})

export type AudioType = typeof AudioTypeSchema.infer

export const AuthenticationTokenSchema = type({
  'token?': 'string',
  'userId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'userSignature?': 'string',
})

export type AuthenticationToken = typeof AuthenticationTokenSchema.infer

export const BigramSchema = type({
  'count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'gram1?': 'string',
  'gram2?': 'string',
  'mi?': 'number',
  'wlmi?': 'number',
})

export type Bigram = typeof BigramSchema.infer

export const CategorySchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'name?': 'string',
})

export type Category = typeof CategorySchema.infer

export const CitationSchema = type({ 'cite?': 'string', 'source?': 'string' })

export type Citation = typeof CitationSchema.infer

export const ContentProviderSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string',
})

export type ContentProvider = typeof ContentProviderSchema.infer

export const DefinitionSchema = type({
  'attributionText?': 'string',
  'attributionUrl?': 'string',
  'citations?': 'unknown[]',
  'exampleUses?': 'unknown[]',
  'extendedText?': 'string',
  'labels?': 'unknown[]',
  'notes?': 'unknown[]',
  'partOfSpeech?': 'string',
  'relatedWords?': 'unknown[]',
  'score?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'seqString?': 'string',
  'sequence?': 'string',
  'sourceDictionary?': 'string',
  'text?': 'string',
  'textProns?': 'unknown[]',
  'word?': 'string',
})

export type Definition = typeof DefinitionSchema.infer

export const DefinitionSearchResultsSchema = type({
  'results?': 'unknown[]',
  'totalResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type DefinitionSearchResults = typeof DefinitionSearchResultsSchema.infer

export const ScoredWordSchema = type({
  'baseWordScore?': 'number',
  'docTermCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'lemma?': 'string',
  'partOfSpeech?': 'string',
  'position?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'score?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'sentenceId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'stopword?': 'boolean',
  'word?': 'string',
  'wordType?': 'string',
})

export type ScoredWord = typeof ScoredWordSchema.infer

export const SentenceSchema = type({
  'display?': 'string',
  'documentMetadataId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'hasScoredWords?': 'boolean',
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'rating?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'scoredWords?': 'unknown[]',
})

export type Sentence = typeof SentenceSchema.infer

export const ExampleSchema = type({
  'documentId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'exampleId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'provider?': ContentProviderSchema,
  'rating?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'score?': ScoredWordSchema,
  'sentence?': SentenceSchema,
  'text?': 'string',
  'title?': 'string',
  'url?': 'string',
  'word?': 'string',
  'year?': 'number.integer',
})

export type Example = typeof ExampleSchema.infer

export const ExampleSearchResultsSchema = type({ 'examples?': 'unknown[]', 'facets?': 'unknown[]' })

export type ExampleSearchResults = typeof ExampleSearchResultsSchema.infer

export const ExampleUsageSchema = type({ 'text?': 'string' })

export type ExampleUsage = typeof ExampleUsageSchema.infer

export const FacetSchema = type({ 'facetValues?': 'unknown[]', 'name?': 'string' })

export type Facet = typeof FacetSchema.infer

export const FacetValueSchema = type({
  'count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'value?': 'string',
})

export type FacetValue = typeof FacetValueSchema.infer

export const FrequencySchema = type({
  'count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'year?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type Frequency = typeof FrequencySchema.infer

export const FrequencySummarySchema = type({
  'frequency?': 'unknown[]',
  'frequencyString?': 'string',
  'totalCount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'unknownYearCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'word?': 'string',
})

export type FrequencySummary = typeof FrequencySummarySchema.infer

export const LabelSchema = type({ 'text?': 'string', 'type?': 'string' })

export type Label = typeof LabelSchema.infer

export const LongSchema = type({
  'value?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type Long = typeof LongSchema.infer

export const NoteSchema = type({
  'appliesTo?': 'string[]',
  'noteType?': 'string',
  'pos?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'value?': 'string',
})

export type Note = typeof NoteSchema.infer

export const PartOfSpeechSchema = type({
  'allCategories?': 'unknown[]',
  'roots?': 'unknown[]',
  'storageAbbr?': 'string[]',
})

export type PartOfSpeech = typeof PartOfSpeechSchema.infer

export const RelatedSchema = type({
  'gram?': 'string',
  'label1?': 'string',
  'label2?': 'string',
  'label3?': 'string',
  'label4?': 'string',
  'relationshipType?': 'string',
  'words?': 'string[]',
})

export type Related = typeof RelatedSchema.infer

export const RootSchema = type({
  'categories?': 'unknown[]',
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'name?': 'string',
})

export type Root = typeof RootSchema.infer

export const SimpleDefinitionSchema = type({
  'note?': 'string',
  'partOfSpeech?': 'string',
  'source?': 'string',
  'text?': 'string',
})

export type SimpleDefinition = typeof SimpleDefinitionSchema.infer

export const SimpleExampleSchema = type({
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'text?': 'string',
  'title?': 'string',
  'url?': 'string',
})

export type SimpleExample = typeof SimpleExampleSchema.infer

export const StringValueSchema = type({ 'word?': 'string' })

export type StringValue = typeof StringValueSchema.infer

export const SyllableSchema = type({
  'seq?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'text?': 'string',
  'type?': 'string',
})

export type Syllable = typeof SyllableSchema.infer

export const TextPronSchema = type({
  'raw?': 'string',
  'rawType?': 'string',
  'seq?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type TextPron = typeof TextPronSchema.infer

export const UserSchema = type({
  'displayName?': 'string',
  'email?': 'string',
  'faceBookId?': 'string',
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'password?': 'string',
  'status?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'userName?': 'string',
  'username?': 'string',
})

export type User = typeof UserSchema.infer

export const WordListSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'description?': 'string',
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'lastActivityAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'name?': 'string',
  'numberWordsInList?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'permalink?': 'string',
  'type?': 'string',
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'userId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'username?': 'string',
})

export type WordList = typeof WordListSchema.infer

export const WordListWordSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'numberCommentsOnWord?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'numberLists?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'userId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'username?': 'string',
  'word?': 'string',
})

export type WordListWord = typeof WordListWordSchema.infer

export const WordObjectSchema = type({
  'canonicalForm?': 'string',
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'originalWord?': 'string',
  'suggestions?': 'string[]',
  'vulgar?': 'string',
  'word?': 'string',
})

export type WordObject = typeof WordObjectSchema.infer

export const WordOfTheDaySchema = type({
  'category?': 'string',
  'contentProvider?': ContentProviderSchema,
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'createdBy?': 'string',
  'definitions?': 'unknown[]',
  'examples?': 'unknown[]',
  'htmlExtra?': 'string',
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'note?': 'string',
  'parentId?': 'string',
  'publishDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'word?': 'string',
})

export type WordOfTheDay = typeof WordOfTheDaySchema.infer

export const WordSearchResultSchema = type({
  'count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'lexicality?': 'number',
  'word?': 'string',
})

export type WordSearchResult = typeof WordSearchResultSchema.infer

export const WordSearchResultsSchema = type({
  'searchResults?': 'unknown[]',
  'totalResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type WordSearchResults = typeof WordSearchResultsSchema.infer

export const ApiKeySecurityScheme = { in: 'query', name: 'api_key', type: 'apiKey' }

export const getWordJsonWordAudioHandler = defineHandler({
  param: { '~standard': type({ word: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'useCanonical?': "'false' | 'true'",
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getWordJsonWordDefinitionsHandler = defineHandler({
  param: { '~standard': type({ word: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'partOfSpeech?': type.enumerated(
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
      ),
      'includeRelated?': 'string',
      'sourceDictionaries?': "'all' | 'ahd-5' | 'century' | 'wiktionary' | 'webster' | 'wordnet'",
      'useCanonical?': "'false' | 'true'",
      'includeTags?': "'false' | 'true'",
    })['~standard'],
  },
})

export const getWordJsonWordEtymologiesHandler = defineHandler({
  param: { '~standard': type({ word: 'string' })['~standard'] },
  query: { '~standard': type({ 'useCanonical?': "'false' | 'true'" })['~standard'] },
})

export const getWordJsonWordExamplesHandler = defineHandler({
  param: { '~standard': type({ word: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'includeDuplicates?': "'false' | 'true'",
      'useCanonical?': "'false' | 'true'",
      'skip?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getWordJsonWordFrequencyHandler = defineHandler({
  param: { '~standard': type({ word: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'useCanonical?': "'false' | 'true'",
      'startYear?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'endYear?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getWordJsonWordHyphenationHandler = defineHandler({
  param: { '~standard': type({ word: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'useCanonical?': "'false' | 'true'",
      'sourceDictionary?': "'ahd-5' | 'century' | 'wiktionary' | 'webster' | 'wordnet'",
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getWordJsonWordPhrasesHandler = defineHandler({
  param: { '~standard': type({ word: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'wlmi?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'useCanonical?': "'false' | 'true'",
    })['~standard'],
  },
})

export const getWordJsonWordPronunciationsHandler = defineHandler({
  param: { '~standard': type({ word: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'useCanonical?': "'false' | 'true'",
      'sourceDictionary?':
        "'ahd-5' | 'century' | 'cmu' | 'macmillan' | 'wiktionary' | 'webster' | 'wordnet'",
      'typeFormat?': "'ahd-5' | 'arpabet' | 'gcide-diacritical' | 'IPA'",
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getWordJsonWordRelatedWordsHandler = defineHandler({
  param: { '~standard': type({ word: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'useCanonical?': "'false' | 'true'",
      'relationshipTypes?': type.enumerated(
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
      ),
      'limitPerRelationshipType?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getWordJsonWordScrabbleScoreHandler = defineHandler({
  param: { '~standard': type({ word: 'string' })['~standard'] },
})

export const getWordJsonWordTopExampleHandler = defineHandler({
  param: { '~standard': type({ word: 'string' })['~standard'] },
  query: { '~standard': type({ 'useCanonical?': "'false' | 'true'" })['~standard'] },
})

export const getWordsJsonRandomWordHandler = defineHandler({
  query: {
    '~standard': type({
      'hasDictionaryDef?': 'string',
      'includePartOfSpeech?': 'string',
      'excludePartOfSpeech?': 'string',
      'minCorpusCount?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'maxCorpusCount?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'minDictionaryCount?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'maxDictionaryCount?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'minLength?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'maxLength?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getWordsJsonRandomWordsHandler = defineHandler({
  query: {
    '~standard': type({
      'hasDictionaryDef?': 'string',
      'includePartOfSpeech?': 'string',
      'excludePartOfSpeech?': 'string',
      'minCorpusCount?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'maxCorpusCount?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'minDictionaryCount?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'maxDictionaryCount?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'minLength?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'maxLength?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sortBy?': "'alpha' | 'count'",
      'sortOrder?': "'asc' | 'desc'",
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getWordsJsonReverseDictionaryHandler = defineHandler({
  query: {
    '~standard': type({
      query: 'string',
      'findSenseForWord?': 'string',
      'includeSourceDictionaries?':
        "'ahd-5' | 'century' | 'cmu' | 'macmillan' | 'wiktionary' | 'webster' | 'wordnet'",
      'excludeSourceDictionaries?':
        "'ahd-5' | 'century' | 'cmu' | 'macmillan' | 'wiktionary' | 'webster' | 'wordnet'",
      'includePartOfSpeech?': 'string',
      'excludePartOfSpeech?': 'string',
      'minCorpusCount?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'maxCorpusCount?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'minLength?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'maxLength?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'expandTerms?': 'string',
      'includeTags?': "'false' | 'true'",
      'sortBy?': "'alpha' | 'count'",
      'sortOrder?': "'asc' | 'desc'",
      'skip?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getWordsJsonSearchQueryHandler = defineHandler({
  param: { '~standard': type({ query: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'allowRegex?': 'string',
      'caseSensitive?': 'string',
      'includePartOfSpeech?': 'string',
      'excludePartOfSpeech?': 'string',
      'minCorpusCount?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'maxCorpusCount?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'minDictionaryCount?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'maxDictionaryCount?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'minLength?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'maxLength?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'skip?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getWordsJsonWordOfTheDayHandler = defineHandler({
  query: { '~standard': type({ 'date?': 'string' })['~standard'] },
})
