import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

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
}).configure({ ref: 'ApiTokenStatus' })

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
}).configure({ ref: 'AudioFile' })

export type AudioFile = typeof AudioFileSchema.infer

export const AudioTypeSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string',
}).configure({ ref: 'AudioType' })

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
}).configure({ ref: 'AuthenticationToken' })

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
}).configure({ ref: 'Bigram' })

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
}).configure({ ref: 'Category' })

export type Category = typeof CategorySchema.infer

export const CitationSchema = type({ 'cite?': 'string', 'source?': 'string' }).configure({
  ref: 'Citation',
})

export type Citation = typeof CitationSchema.infer

export const ContentProviderSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string',
}).configure({ ref: 'ContentProvider' })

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
}).configure({ ref: 'Definition' })

export type Definition = typeof DefinitionSchema.infer

export const DefinitionSearchResultsSchema = type({
  'results?': 'unknown[]',
  'totalResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'DefinitionSearchResults' })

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
}).configure({ ref: 'ScoredWord' })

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
}).configure({ ref: 'Sentence' })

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
}).configure({ ref: 'Example' })

export type Example = typeof ExampleSchema.infer

export const ExampleSearchResultsSchema = type({
  'examples?': 'unknown[]',
  'facets?': 'unknown[]',
}).configure({ ref: 'ExampleSearchResults' })

export type ExampleSearchResults = typeof ExampleSearchResultsSchema.infer

export const ExampleUsageSchema = type({ 'text?': 'string' }).configure({ ref: 'ExampleUsage' })

export type ExampleUsage = typeof ExampleUsageSchema.infer

export const FacetSchema = type({ 'facetValues?': 'unknown[]', 'name?': 'string' }).configure({
  ref: 'Facet',
})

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
}).configure({ ref: 'FacetValue' })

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
}).configure({ ref: 'Frequency' })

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
}).configure({ ref: 'FrequencySummary' })

export type FrequencySummary = typeof FrequencySummarySchema.infer

export const LabelSchema = type({ 'text?': 'string', 'type?': 'string' }).configure({
  ref: 'Label',
})

export type Label = typeof LabelSchema.infer

export const LongSchema = type({
  'value?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).configure({ ref: 'Long' })

export type Long = typeof LongSchema.infer

export const NoteSchema = type({
  'appliesTo?': 'string[]',
  'noteType?': 'string',
  'pos?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'value?': 'string',
}).configure({ ref: 'Note' })

export type Note = typeof NoteSchema.infer

export const PartOfSpeechSchema = type({
  'allCategories?': 'unknown[]',
  'roots?': 'unknown[]',
  'storageAbbr?': 'string[]',
}).configure({ ref: 'PartOfSpeech' })

export type PartOfSpeech = typeof PartOfSpeechSchema.infer

export const RelatedSchema = type({
  'gram?': 'string',
  'label1?': 'string',
  'label2?': 'string',
  'label3?': 'string',
  'label4?': 'string',
  'relationshipType?': 'string',
  'words?': 'string[]',
}).configure({ ref: 'Related' })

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
}).configure({ ref: 'Root' })

export type Root = typeof RootSchema.infer

export const SimpleDefinitionSchema = type({
  'note?': 'string',
  'partOfSpeech?': 'string',
  'source?': 'string',
  'text?': 'string',
}).configure({ ref: 'SimpleDefinition' })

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
}).configure({ ref: 'SimpleExample' })

export type SimpleExample = typeof SimpleExampleSchema.infer

export const StringValueSchema = type({ 'word?': 'string' }).configure({ ref: 'StringValue' })

export type StringValue = typeof StringValueSchema.infer

export const SyllableSchema = type({
  'seq?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'text?': 'string',
  'type?': 'string',
}).configure({ ref: 'Syllable' })

export type Syllable = typeof SyllableSchema.infer

export const TextPronSchema = type({
  'raw?': 'string',
  'rawType?': 'string',
  'seq?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'TextPron' })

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
}).configure({ ref: 'User' })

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
}).configure({ ref: 'WordList' })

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
}).configure({ ref: 'WordListWord' })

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
}).configure({ ref: 'WordObject' })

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
}).configure({ ref: 'WordOfTheDay' })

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
}).configure({ ref: 'WordSearchResult' })

export type WordSearchResult = typeof WordSearchResultSchema.infer

export const WordSearchResultsSchema = type({
  'searchResults?': 'unknown[]',
  'totalResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'WordSearchResults' })

export type WordSearchResults = typeof WordSearchResultsSchema.infer

export const ApiKeySecurityScheme = { in: 'query', name: 'api_key', type: 'apiKey' }
