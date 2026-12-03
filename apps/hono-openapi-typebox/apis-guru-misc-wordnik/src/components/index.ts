import { Type, type Static } from 'typebox'

export const ApiTokenStatusSchema = Type.Object(
  {
    expiresInMillis: Type.Optional(Type.Integer()),
    remainingCalls: Type.Optional(Type.Integer()),
    resetsInMillis: Type.Optional(Type.Integer()),
    token: Type.Optional(Type.String()),
    totalRequests: Type.Optional(Type.Integer()),
    valid: Type.Optional(Type.Boolean()),
  },
  { ref: 'ApiTokenStatus' },
)

export type ApiTokenStatus = Static<typeof ApiTokenStatusSchema>

export const AudioFileSchema = Type.Object(
  {
    attributionText: Type.Optional(Type.String()),
    attributionUrl: Type.Optional(Type.String()),
    audioType: Type.Optional(Type.String()),
    commentCount: Type.Optional(Type.Integer()),
    createdAt: Type.Optional(Type.String({ format: 'date' })),
    createdBy: Type.Optional(Type.String()),
    description: Type.Optional(Type.String()),
    duration: Type.Optional(Type.Number()),
    fileUrl: Type.Optional(Type.String()),
    id: Type.Integer(),
    voteAverage: Type.Optional(Type.Number()),
    voteCount: Type.Optional(Type.Integer()),
    voteWeightedAverage: Type.Optional(Type.Number()),
    word: Type.Optional(Type.String()),
  },
  { ref: 'AudioFile' },
)

export type AudioFile = Static<typeof AudioFileSchema>

export const AudioTypeSchema = Type.Object(
  { id: Type.Optional(Type.Integer()), name: Type.Optional(Type.String()) },
  { ref: 'AudioType' },
)

export type AudioType = Static<typeof AudioTypeSchema>

export const AuthenticationTokenSchema = Type.Object(
  {
    token: Type.Optional(Type.String()),
    userId: Type.Optional(Type.Integer()),
    userSignature: Type.Optional(Type.String()),
  },
  { ref: 'AuthenticationToken' },
)

export type AuthenticationToken = Static<typeof AuthenticationTokenSchema>

export const BigramSchema = Type.Object(
  {
    count: Type.Optional(Type.Integer()),
    gram1: Type.Optional(Type.String()),
    gram2: Type.Optional(Type.String()),
    mi: Type.Optional(Type.Number()),
    wlmi: Type.Optional(Type.Number()),
  },
  { ref: 'Bigram' },
)

export type Bigram = Static<typeof BigramSchema>

export const CategorySchema = Type.Object(
  { id: Type.Integer(), name: Type.Optional(Type.String()) },
  { ref: 'Category' },
)

export type Category = Static<typeof CategorySchema>

export const CitationSchema = Type.Object(
  { cite: Type.Optional(Type.String()), source: Type.Optional(Type.String()) },
  { ref: 'Citation' },
)

export type Citation = Static<typeof CitationSchema>

export const ContentProviderSchema = Type.Object(
  { id: Type.Optional(Type.Integer()), name: Type.Optional(Type.String()) },
  { ref: 'ContentProvider' },
)

export type ContentProvider = Static<typeof ContentProviderSchema>

export const DefinitionSchema = Type.Object(
  {
    attributionText: Type.Optional(Type.String()),
    attributionUrl: Type.Optional(Type.String()),
    citations: Type.Optional(Type.Array(Type.Any())),
    exampleUses: Type.Optional(Type.Array(Type.Any())),
    extendedText: Type.Optional(Type.String()),
    labels: Type.Optional(Type.Array(Type.Any())),
    notes: Type.Optional(Type.Array(Type.Any())),
    partOfSpeech: Type.Optional(Type.String()),
    relatedWords: Type.Optional(Type.Array(Type.Any())),
    score: Type.Optional(Type.Number()),
    seqString: Type.Optional(Type.String()),
    sequence: Type.Optional(Type.String()),
    sourceDictionary: Type.Optional(Type.String()),
    text: Type.Optional(Type.String()),
    textProns: Type.Optional(Type.Array(Type.Any())),
    word: Type.Optional(Type.String()),
  },
  { ref: 'Definition' },
)

export type Definition = Static<typeof DefinitionSchema>

export const DefinitionSearchResultsSchema = Type.Object(
  { results: Type.Optional(Type.Array(Type.Any())), totalResults: Type.Optional(Type.Integer()) },
  { ref: 'DefinitionSearchResults' },
)

export type DefinitionSearchResults = Static<typeof DefinitionSearchResultsSchema>

export const ScoredWordSchema = Type.Object(
  {
    baseWordScore: Type.Optional(Type.Number()),
    docTermCount: Type.Optional(Type.Integer()),
    id: Type.Optional(Type.Integer()),
    lemma: Type.Optional(Type.String()),
    partOfSpeech: Type.Optional(Type.String()),
    position: Type.Optional(Type.Integer()),
    score: Type.Optional(Type.Number()),
    sentenceId: Type.Optional(Type.Integer()),
    stopword: Type.Optional(Type.Boolean()),
    word: Type.Optional(Type.String()),
    wordType: Type.Optional(Type.String()),
  },
  { ref: 'ScoredWord' },
)

export type ScoredWord = Static<typeof ScoredWordSchema>

export const SentenceSchema = Type.Object(
  {
    display: Type.Optional(Type.String()),
    documentMetadataId: Type.Optional(Type.Integer()),
    hasScoredWords: Type.Optional(Type.Boolean()),
    id: Type.Optional(Type.Integer()),
    rating: Type.Optional(Type.Integer()),
    scoredWords: Type.Optional(Type.Array(Type.Any())),
  },
  { ref: 'Sentence' },
)

export type Sentence = Static<typeof SentenceSchema>

export const ExampleSchema = Type.Object(
  {
    documentId: Type.Optional(Type.Integer()),
    exampleId: Type.Optional(Type.Integer()),
    id: Type.Optional(Type.Integer()),
    provider: Type.Optional(ContentProviderSchema),
    rating: Type.Optional(Type.Number()),
    score: Type.Optional(ScoredWordSchema),
    sentence: Type.Optional(SentenceSchema),
    text: Type.Optional(Type.String()),
    title: Type.Optional(Type.String()),
    url: Type.Optional(Type.String()),
    word: Type.Optional(Type.String()),
    year: Type.Optional(Type.Integer()),
  },
  { ref: 'Example' },
)

export type Example = Static<typeof ExampleSchema>

export const ExampleSearchResultsSchema = Type.Object(
  {
    examples: Type.Optional(Type.Array(Type.Any())),
    facets: Type.Optional(Type.Array(Type.Any())),
  },
  { ref: 'ExampleSearchResults' },
)

export type ExampleSearchResults = Static<typeof ExampleSearchResultsSchema>

export const ExampleUsageSchema = Type.Object(
  { text: Type.Optional(Type.String()) },
  { ref: 'ExampleUsage' },
)

export type ExampleUsage = Static<typeof ExampleUsageSchema>

export const FacetSchema = Type.Object(
  { facetValues: Type.Optional(Type.Array(Type.Any())), name: Type.Optional(Type.String()) },
  { ref: 'Facet' },
)

export type Facet = Static<typeof FacetSchema>

export const FacetValueSchema = Type.Object(
  { count: Type.Optional(Type.Integer()), value: Type.Optional(Type.String()) },
  { ref: 'FacetValue' },
)

export type FacetValue = Static<typeof FacetValueSchema>

export const FrequencySchema = Type.Object(
  { count: Type.Optional(Type.Integer()), year: Type.Optional(Type.Integer()) },
  { ref: 'Frequency' },
)

export type Frequency = Static<typeof FrequencySchema>

export const FrequencySummarySchema = Type.Object(
  {
    frequency: Type.Optional(Type.Array(Type.Any())),
    frequencyString: Type.Optional(Type.String()),
    totalCount: Type.Optional(Type.Integer()),
    unknownYearCount: Type.Optional(Type.Integer()),
    word: Type.Optional(Type.String()),
  },
  { ref: 'FrequencySummary' },
)

export type FrequencySummary = Static<typeof FrequencySummarySchema>

export const LabelSchema = Type.Object(
  { text: Type.Optional(Type.String()), type: Type.Optional(Type.String()) },
  { ref: 'Label' },
)

export type Label = Static<typeof LabelSchema>

export const LongSchema = Type.Object({ value: Type.Optional(Type.Integer()) }, { ref: 'Long' })

export type Long = Static<typeof LongSchema>

export const NoteSchema = Type.Object(
  {
    appliesTo: Type.Optional(Type.Array(Type.String())),
    noteType: Type.Optional(Type.String()),
    pos: Type.Optional(Type.Integer()),
    value: Type.Optional(Type.String()),
  },
  { ref: 'Note' },
)

export type Note = Static<typeof NoteSchema>

export const PartOfSpeechSchema = Type.Object(
  {
    allCategories: Type.Optional(Type.Array(Type.Any())),
    roots: Type.Optional(Type.Array(Type.Any())),
    storageAbbr: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'PartOfSpeech' },
)

export type PartOfSpeech = Static<typeof PartOfSpeechSchema>

export const RelatedSchema = Type.Object(
  {
    gram: Type.Optional(Type.String()),
    label1: Type.Optional(Type.String()),
    label2: Type.Optional(Type.String()),
    label3: Type.Optional(Type.String()),
    label4: Type.Optional(Type.String()),
    relationshipType: Type.Optional(Type.String()),
    words: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'Related' },
)

export type Related = Static<typeof RelatedSchema>

export const RootSchema = Type.Object(
  {
    categories: Type.Optional(Type.Array(Type.Any())),
    id: Type.Integer(),
    name: Type.Optional(Type.String()),
  },
  { ref: 'Root' },
)

export type Root = Static<typeof RootSchema>

export const SimpleDefinitionSchema = Type.Object(
  {
    note: Type.Optional(Type.String()),
    partOfSpeech: Type.Optional(Type.String()),
    source: Type.Optional(Type.String()),
    text: Type.Optional(Type.String()),
  },
  { ref: 'SimpleDefinition' },
)

export type SimpleDefinition = Static<typeof SimpleDefinitionSchema>

export const SimpleExampleSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    text: Type.Optional(Type.String()),
    title: Type.Optional(Type.String()),
    url: Type.Optional(Type.String()),
  },
  { ref: 'SimpleExample' },
)

export type SimpleExample = Static<typeof SimpleExampleSchema>

export const StringValueSchema = Type.Object(
  { word: Type.Optional(Type.String()) },
  { ref: 'StringValue' },
)

export type StringValue = Static<typeof StringValueSchema>

export const SyllableSchema = Type.Object(
  {
    seq: Type.Optional(Type.Integer()),
    text: Type.Optional(Type.String()),
    type: Type.Optional(Type.String()),
  },
  { ref: 'Syllable' },
)

export type Syllable = Static<typeof SyllableSchema>

export const TextPronSchema = Type.Object(
  {
    raw: Type.Optional(Type.String()),
    rawType: Type.Optional(Type.String()),
    seq: Type.Optional(Type.Integer()),
  },
  { ref: 'TextPron' },
)

export type TextPron = Static<typeof TextPronSchema>

export const UserSchema = Type.Object(
  {
    displayName: Type.Optional(Type.String()),
    email: Type.Optional(Type.String()),
    faceBookId: Type.Optional(Type.String()),
    id: Type.Optional(Type.Integer()),
    password: Type.Optional(Type.String()),
    status: Type.Optional(Type.Integer()),
    userName: Type.Optional(Type.String()),
    username: Type.Optional(Type.String()),
  },
  { ref: 'User' },
)

export type User = Static<typeof UserSchema>

export const WordListSchema = Type.Object(
  {
    createdAt: Type.Optional(Type.String({ format: 'date' })),
    description: Type.Optional(Type.String()),
    id: Type.Integer(),
    lastActivityAt: Type.Optional(Type.String({ format: 'date' })),
    name: Type.Optional(Type.String()),
    numberWordsInList: Type.Optional(Type.Integer()),
    permalink: Type.Optional(Type.String()),
    type: Type.Optional(Type.String()),
    updatedAt: Type.Optional(Type.String({ format: 'date' })),
    userId: Type.Optional(Type.Integer()),
    username: Type.Optional(Type.String()),
  },
  { ref: 'WordList' },
)

export type WordList = Static<typeof WordListSchema>

export const WordListWordSchema = Type.Object(
  {
    createdAt: Type.Optional(Type.String({ format: 'date' })),
    id: Type.Integer(),
    numberCommentsOnWord: Type.Optional(Type.Integer()),
    numberLists: Type.Optional(Type.Integer()),
    userId: Type.Optional(Type.Integer()),
    username: Type.Optional(Type.String()),
    word: Type.Optional(Type.String()),
  },
  { ref: 'WordListWord' },
)

export type WordListWord = Static<typeof WordListWordSchema>

export const WordObjectSchema = Type.Object(
  {
    canonicalForm: Type.Optional(Type.String()),
    id: Type.Integer(),
    originalWord: Type.Optional(Type.String()),
    suggestions: Type.Optional(Type.Array(Type.String())),
    vulgar: Type.Optional(Type.String()),
    word: Type.Optional(Type.String()),
  },
  { ref: 'WordObject' },
)

export type WordObject = Static<typeof WordObjectSchema>

export const WordOfTheDaySchema = Type.Object(
  {
    category: Type.Optional(Type.String()),
    contentProvider: Type.Optional(ContentProviderSchema),
    createdAt: Type.Optional(Type.String({ format: 'date' })),
    createdBy: Type.Optional(Type.String()),
    definitions: Type.Optional(Type.Array(Type.Any())),
    examples: Type.Optional(Type.Array(Type.Any())),
    htmlExtra: Type.Optional(Type.String()),
    id: Type.Integer(),
    note: Type.Optional(Type.String()),
    parentId: Type.Optional(Type.String()),
    publishDate: Type.Optional(Type.String({ format: 'date' })),
    word: Type.Optional(Type.String()),
  },
  { ref: 'WordOfTheDay' },
)

export type WordOfTheDay = Static<typeof WordOfTheDaySchema>

export const WordSearchResultSchema = Type.Object(
  {
    count: Type.Optional(Type.Integer()),
    lexicality: Type.Optional(Type.Number()),
    word: Type.Optional(Type.String()),
  },
  { ref: 'WordSearchResult' },
)

export type WordSearchResult = Static<typeof WordSearchResultSchema>

export const WordSearchResultsSchema = Type.Object(
  {
    searchResults: Type.Optional(Type.Array(Type.Any())),
    totalResults: Type.Optional(Type.Integer()),
  },
  { ref: 'WordSearchResults' },
)

export type WordSearchResults = Static<typeof WordSearchResultsSchema>

export const ApiKeySecurityScheme = { in: 'query', name: 'api_key', type: 'apiKey' }
