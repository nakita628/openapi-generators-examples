import { resolver } from 'hono-openapi'
import { type, scope } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const ArrayofstringsSchema = type('string[]').configure({ ref: 'arrayofstrings' })

export type Arrayofstrings = typeof ArrayofstringsSchema.infer

export const ArrayOfRelatedEntriesSchema = type(
  type(
    type({
      'domains?': ArrayofstringsSchema,
      id: type('string').describe('The identifier of the word'),
      'language?': type('string').describe(
        'IANA language code specifying the language of the word',
      ),
      'regions?': ArrayofstringsSchema,
      'registers?': ArrayofstringsSchema,
      text: 'string',
      '+': 'reject',
    }),
  ).array(),
)
  .and(type('unknown[] >= 1'))
  .describe('A list of written or spoken words')
  .configure({ ref: 'ArrayOfRelatedEntries' })

export type ArrayOfRelatedEntries = typeof ArrayOfRelatedEntriesSchema.infer

export const CategorizedTextListSchema = type(
  type(
    type({
      'id?': type('string').describe('The identifier of the word'),
      text: type('string').describe('A note text'),
      type: type('string').describe('The descriptive category of the text'),
      '+': 'reject',
    }),
  ).array(),
)
  .and(type('unknown[] >= 1'))
  .describe('various types of notes that appear')
  .configure({ ref: 'CategorizedTextList' })

export type CategorizedTextList = typeof CategorizedTextListSchema.infer

export const CrossReferencesListSchema = type(
  type(
    type({
      id: type('string').describe('The word id of cooccurrence'),
      text: type('string').describe('The word of cooccurrence'),
      type: type('string').describe(
        "The type of relation between the two words. Possible values are 'close match', 'related', 'see also', 'variant spelling', and 'abbreviation' in case of crossreferences, or 'pre', 'post' in case of collocates.",
      ),
      '+': 'reject',
    }).describe('cross references of a sense'),
  ).array(),
)
  .and(type('unknown[] >= 1'))
  .describe(
    'A reference to another word that is closely related, might provide additional information about the subject, has a variant spelling or is an abbreviated form of it.',
  )
  .configure({ ref: 'CrossReferencesList' })

export type CrossReferencesList = typeof CrossReferencesListSchema.infer

export const GrammaticalFeaturesListSchema = type(
  type(type({ text: 'string', type: 'string', '+': 'reject' })).array(),
)
  .and(type('unknown[] >= 1'))
  .describe(
    "The different forms are correlated with meanings or functions which we text as 'features'",
  )
  .configure({ ref: 'GrammaticalFeaturesList' })

export type GrammaticalFeaturesList = typeof GrammaticalFeaturesListSchema.infer

export const PronunciationsListSchema = type(
  type(
    type({
      'audioFile?': type('string').describe('The URL of the sound file'),
      'dialects?': ArrayofstringsSchema,
      'phoneticNotation?': type('string').describe(
        'The alphabetic system used to display the phonetic spelling',
      ),
      'phoneticSpelling?': type('string').describe(
        'Phonetic spelling is the representation of vocal sounds which express pronunciations of words. It is a system of spelling in which each letter represents invariably the same spoken sound',
      ),
      'regions?': ArrayofstringsSchema,
      '+': 'reject',
    })
      .narrow((data) => Object.keys(data).length >= 1)
      .describe('A grouping of pronunciation information'),
  ).array(),
)
  .and(type('unknown[] >= 1'))
  .describe('A list of possible pronunciations of a word')
  .configure({ ref: 'PronunciationsList' })

export type PronunciationsList = typeof PronunciationsListSchema.infer

export const TranslationsListSchema = type(
  type(
    type({
      'domains?': ArrayofstringsSchema,
      'grammaticalFeatures?': GrammaticalFeaturesListSchema,
      language: type('string').describe(
        'IANA language code specifying the language of the translation',
      ),
      'notes?': CategorizedTextListSchema,
      'regions?': ArrayofstringsSchema,
      'registers?': ArrayofstringsSchema,
      text: 'string',
      '+': 'reject',
    }),
  ).array(),
)
  .and(type('unknown[] >= 1'))
  .describe(
    'A list of written or spoken rendering of the meaning of a word or text in another language(s)',
  )
  .configure({ ref: 'TranslationsList' })

export type TranslationsList = typeof TranslationsListSchema.infer

export const ExamplesListSchema = type(
  type(
    type({
      'definitions?': ArrayofstringsSchema,
      'domains?': ArrayofstringsSchema,
      'notes?': CategorizedTextListSchema,
      'regions?': ArrayofstringsSchema,
      'registers?': ArrayofstringsSchema,
      'senseIds?': ArrayofstringsSchema,
      text: 'string',
      'translations?': TranslationsListSchema,
      '+': 'reject',
    }),
  ).array(),
)
  .and(type('unknown[] >= 1'))
  .describe('A list of written or spoken rendering of examples of use of a word or text')
  .configure({ ref: 'ExamplesList' })

export type ExamplesList = typeof ExamplesListSchema.infer

export const ThesaurusLinkSchema = type({
  entry_id: type('string').describe('identifier of a word'),
  sense_id: type('string').describe('identifier of a sense'),
})
  .describe('Link to a sense of a specific entry in the thesaurus Dictionary')
  .configure({ ref: 'thesaurusLink' })

export type ThesaurusLink = typeof ThesaurusLinkSchema.infer

export const VariantFormsListSchema = type(
  type(type({ 'regions?': ArrayofstringsSchema, text: 'string', '+': 'reject' })).array(),
)
  .and(type('unknown[] >= 1'))
  .describe(
    "Various words that are used interchangeably depending on the context, e.g 'aluminium' and 'aluminum'",
  )
  .configure({ ref: 'VariantFormsList' })

export type VariantFormsList = typeof VariantFormsListSchema.infer

export const SenseSchema = scope({
  ArrayofstringsSchema: ArrayofstringsSchema,
  CrossReferencesListSchema: CrossReferencesListSchema,
  ExamplesListSchema: ExamplesListSchema,
  CategorizedTextListSchema: CategorizedTextListSchema,
  PronunciationsListSchema: PronunciationsListSchema,
  ThesaurusLinkSchema: ThesaurusLinkSchema,
  TranslationsListSchema: TranslationsListSchema,
  VariantFormsListSchema: VariantFormsListSchema,
  SenseSchema: [
    [
      {
        'crossReferenceMarkers?': 'ArrayofstringsSchema',
        'crossReferences?': 'CrossReferencesListSchema',
        'definitions?': 'ArrayofstringsSchema',
        'domains?': 'ArrayofstringsSchema',
        'examples?': 'ExamplesListSchema',
        'id?': ['string', '@', 'The id of the sense that is required for the delete procedure'],
        'notes?': 'CategorizedTextListSchema',
        'pronunciations?': 'PronunciationsListSchema',
        'regions?': 'ArrayofstringsSchema',
        'registers?': 'ArrayofstringsSchema',
        'short_definitions?': 'ArrayofstringsSchema',
        'subsenses?': [
          ['SenseSchema[]', '&', 'unknown[] >= 1'],
          '@',
          'Ordered list of subsenses of a sense',
        ],
        'thesaurusLinks?': [
          ['ThesaurusLinkSchema[]', '&', 'unknown[] >= 1'],
          '@',
          'Ordered list of links to the Thesaurus Dictionary',
        ],
        'translations?': 'TranslationsListSchema',
        'variantForms?': 'VariantFormsListSchema',
        '+': 'reject',
      },
      ':',
      (data) => Object.keys(data).length >= 1,
    ],
    '@',
    'A lexical sense represents the lexical meaning of a lexical entry when interpreted as referring to the corresponding ontology element',
  ],
})
  .export()
  .SenseSchema.configure({ ref: 'Sense' })

export type Sense = typeof SenseSchema.infer

export const EntrySchema = type({
  'etymologies?': ArrayofstringsSchema,
  'grammaticalFeatures?': GrammaticalFeaturesListSchema,
  'homographNumber?': type('string').describe(
    'Identifies the homograph grouping. The last two digits identify different entries of the same homograph. The first one/two digits identify the homograph number.',
  ),
  'notes?': CategorizedTextListSchema,
  'pronunciations?': PronunciationsListSchema,
  'senses?': type(type(SenseSchema).array())
    .and(type('unknown[] >= 1'))
    .describe('Complete list of senses'),
  'variantForms?': VariantFormsListSchema,
  '+': 'reject',
})
  .narrow((data) => Object.keys(data).length >= 1)
  .configure({ ref: 'Entry' })

export type Entry = typeof EntrySchema.infer

export const FiltersSchema = type({
  'metadata?': type({}).describe('Additional Information provided by OUP'),
  'results?': type({
    'entries?': ArrayofstringsSchema,
    'inflections?': ArrayofstringsSchema,
    'translations?': ArrayofstringsSchema,
    'wordlist?': ArrayofstringsSchema,
    '+': 'reject',
  })
    .narrow((data) => Object.keys(data).length >= 1)
    .describe('A mapping of filters available per endpoints.'),
})
  .describe('Schema for the Filters endpoint.')
  .configure({ ref: 'Filters' })

export type Filters = typeof FiltersSchema.infer

export const LexicalEntrySchema = type({
  'derivativeOf?': ArrayOfRelatedEntriesSchema,
  'derivatives?': ArrayOfRelatedEntriesSchema,
  'entries?': type(type(EntrySchema).array()).and(type('unknown[] >= 1')),
  'grammaticalFeatures?': GrammaticalFeaturesListSchema,
  language: type('string').describe('IANA language code'),
  lexicalCategory: type('string').describe(
    'A linguistic category of words (or more precisely lexical items), generally defined by the syntactic or morphological behaviour of the lexical item in question, such as noun or verb',
  ),
  'notes?': CategorizedTextListSchema,
  'pronunciations?': PronunciationsListSchema,
  text: type('string').describe('A given written or spoken realisation of a an entry.'),
  'variantForms?': VariantFormsListSchema,
  '+': 'reject',
})
  .describe('Description of an entry for a particular part of speech')
  .configure({ ref: 'lexicalEntry' })

export type LexicalEntry = typeof LexicalEntrySchema.infer

export const HeadwordEntrySchema = type({
  id: type('string').describe('The identifier of a word'),
  language: type('string').describe('IANA language code'),
  lexicalEntries: type(type(LexicalEntrySchema).array())
    .and(type('unknown[] >= 1'))
    .describe(
      'A grouping of various senses in a specific language, and a lexical category that relates to a word',
    ),
  'pronunciations?': PronunciationsListSchema,
  'type?': type('string').describe(
    "The json object type. Could be 'headword', 'inflection' or 'phrase'",
  ),
  word: type('string').describe('A given written or spoken realisation of a an entry, lowercased.'),
  '+': 'reject',
})
  .describe('Description of a word')
  .configure({ ref: 'HeadwordEntry' })

export type HeadwordEntry = typeof HeadwordEntrySchema.infer

export const InflectionsListSchema = type(
  type(
    type({
      id: type('string').describe('The identifier of the word'),
      text: 'string',
      '+': 'reject',
    }),
  ).array(),
)
  .and(type('unknown[] >= 1'))
  .describe('A grouping of the modifications of a word to express different grammatical categories')
  .configure({ ref: 'InflectionsList' })

export type InflectionsList = typeof InflectionsListSchema.infer

export const LemmatronLexicalEntrySchema = type({
  'grammaticalFeatures?': GrammaticalFeaturesListSchema,
  inflectionOf: InflectionsListSchema,
  language: type('string').describe('IANA language code'),
  lexicalCategory: type('string').describe(
    'A linguistic category of words (or more precisely lexical items), generally defined by the syntactic or morphological behaviour of the lexical item in question, such as noun or verb',
  ),
  text: type('string').describe('A given written or spoken realisation of a an entry.'),
  '+': 'reject',
})
  .describe('Description of an entry for a particular part of speech and grammatical features')
  .configure({ ref: 'LemmatronLexicalEntry' })

export type LemmatronLexicalEntry = typeof LemmatronLexicalEntrySchema.infer

export const HeadwordLemmatronSchema = type({
  id: type('string').describe('The identifier of a word'),
  language: type('string').describe('IANA language code'),
  lexicalEntries: type(type(LemmatronLexicalEntrySchema).array())
    .and(type('unknown[] >= 1'))
    .describe(
      'A grouping of various senses in a specific language, and a lexical category that relates to a word',
    ),
  'type?': type('string').describe(
    "The json object type. Could be 'headword', 'inflection' or 'phrase'",
  ),
  word: type('string').describe('A given written or spoken realisation of a an entry, lowercased.'),
  '+': 'reject',
})
  .describe('Description of an inflected form of a word')
  .configure({ ref: 'HeadwordLemmatron' })

export type HeadwordLemmatron = typeof HeadwordLemmatronSchema.infer

export const SynonymsAntonymsSchema = type(
  type(
    type({
      'domains?': ArrayofstringsSchema,
      id: 'string',
      'language?': 'string',
      'regions?': ArrayofstringsSchema,
      'registers?': ArrayofstringsSchema,
      text: 'string',
      '+': 'reject',
    }),
  ).array(),
)
  .and(type('unknown[] >= 1'))
  .configure({ ref: 'SynonymsAntonyms' })

export type SynonymsAntonyms = typeof SynonymsAntonymsSchema.infer

export const ThesaurusSenseSchema = scope({
  SynonymsAntonymsSchema: SynonymsAntonymsSchema,
  ArrayofstringsSchema: ArrayofstringsSchema,
  ExamplesListSchema: ExamplesListSchema,
  ThesaurusSenseSchema: [
    [
      {
        'antonyms?': 'SynonymsAntonymsSchema',
        'domains?': 'ArrayofstringsSchema',
        'examples?': 'ExamplesListSchema',
        'id?': ['string', '@', 'The id of the sense that is required for the delete procedure'],
        'regions?': 'ArrayofstringsSchema',
        'registers?': 'ArrayofstringsSchema',
        'subsenses?': [['ThesaurusSenseSchema[]', '&', 'unknown[] >= 1'], '@', 'subsenses of word'],
        'synonyms?': 'SynonymsAntonymsSchema',
        '+': 'reject',
      },
      ':',
      (data) => Object.keys(data).length >= 1,
    ],
    '@',
    'A lexical sense represents the lexical meaning of a lexical entry when interpreted as referring to the corresponding ontology element',
  ],
})
  .export()
  .ThesaurusSenseSchema.configure({ ref: 'ThesaurusSense' })

export type ThesaurusSense = typeof ThesaurusSenseSchema.infer

export const ThesaurusEntrySchema = type({
  'homographNumber?': type('string').describe(
    'Identifies the homograph grouping. The last two digits identify different entries of the same homograph. The first one/two digits identify the homograph number.',
  ),
  'senses?': type(type(ThesaurusSenseSchema).array())
    .and(type('unknown[] >= 1'))
    .describe('Complete list of senses'),
  'variantForms?': VariantFormsListSchema,
  '+': 'reject',
})
  .narrow((data) => Object.keys(data).length >= 1)
  .configure({ ref: 'ThesaurusEntry' })

export type ThesaurusEntry = typeof ThesaurusEntrySchema.infer

export const ThesaurusLexicalEntrySchema = type({
  'entries?': type(type(ThesaurusEntrySchema).array()).and(type('unknown[] >= 1')),
  language: type('string').describe('IANA language code'),
  lexicalCategory: type('string').describe(
    'A linguistic category of words (or more precisely lexical items), generally defined by the syntactic or morphological behaviour of the lexical item in question, such as noun or verb',
  ),
  text: type('string').describe('A given written or spoken realisation of a an entry.'),
  'variantForms?': VariantFormsListSchema,
  '+': 'reject',
})
  .describe('Description of an entry for a particular part of speech')
  .configure({ ref: 'ThesaurusLexicalEntry' })

export type ThesaurusLexicalEntry = typeof ThesaurusLexicalEntrySchema.infer

export const HeadwordThesaurusSchema = type({
  id: type('string').describe('The identifier of a word'),
  language: type('string').describe('IANA language code'),
  lexicalEntries: type(type(ThesaurusLexicalEntrySchema).array())
    .and(type('unknown[] >= 1'))
    .describe(
      'A grouping of various senses in a specific language, and a lexical category that relates to a word',
    ),
  'type?': type('string').describe(
    "The json object type. Could be 'headword', 'inflection' or 'phrase'",
  ),
  word: type('string').describe('A given written or spoken realisation of a an entry, lowercased.'),
  '+': 'reject',
})
  .describe('description of thesaurus information of a word')
  .configure({ ref: 'HeadwordThesaurus' })

export type HeadwordThesaurus = typeof HeadwordThesaurusSchema.infer

export const LanguagesSchema = type({
  'metadata?': type({}).describe('Additional Information provided by OUP'),
  'results?': type(
    type(
      type({
        'region?': type('string').describe('Name of region.'),
        'source?': type('string').describe('Name of source dictionary.'),
        'sourceLanguage?': type({
          'id?': type('string').describe('IANA language code'),
          'language?': type('string').describe('Language label.'),
        }).describe('Source language of the results'),
        'targetLanguage?': type({
          'id?': type('string').describe('IANA language code'),
          'language?': type('string').describe('Language label.'),
        }).describe('Translation language of the results'),
        'type?': type("'monolingual' | 'bilingual'").describe('whether monolingual or bilingual.'),
        '+': 'reject',
      }).narrow((data) => Object.keys(data).length >= 1),
    ).array(),
  )
    .and(type('unknown[] >= 1'))
    .describe('A list of languages available.'),
})
  .describe('Schema for the languages endpoint.')
  .configure({ ref: 'Languages' })

export type Languages = typeof LanguagesSchema.infer

export const LemmatronSchema = type({
  'metadata?': type({}).describe('Additional Information provided by OUP'),
  'results?': type(type(HeadwordLemmatronSchema).array())
    .and(type('unknown[] >= 1'))
    .describe('A list of inflections matching a given word'),
})
  .describe('Schema for the inflections endpoint.')
  .configure({ ref: 'Lemmatron' })

export type Lemmatron = typeof LemmatronSchema.infer

export const NgramsResultSchema = type({
  'metadata?': type({}).describe('Additional Information provided by OUP'),
  'results?': type(
    type(
      type({
        frequency: type('number.integer').describe(
          'The number of times the ngram (a sequence of n words) appears in the corpus',
        ),
        tokens: type('string[]').and(type('unknown[] >= 1')).describe('A list of tokens'),
        '+': 'delete',
      }).describe('Ngrams matching the given options'),
    ).array(),
  )
    .and(type('unknown[] >= 0'))
    .describe('A list of found ngrams along with their frequencies'),
})
  .describe('Schema for corpus ngrams.')
  .configure({ ref: 'NgramsResult' })

export type NgramsResult = typeof NgramsResultSchema.infer

export const RegionsSchema = type({
  'metadata?': type({}).describe('Additional Information provided by OUP'),
  'results?': type({ '[string]': ArrayofstringsSchema }).describe(
    'A mapping of regions available.',
  ),
})
  .describe('Schema for region endpoint.')
  .configure({ ref: 'Regions' })

export type Regions = typeof RegionsSchema.infer

export const RetrieveEntrySchema = type({
  'metadata?': type({}).describe('Additional Information provided by OUP'),
  'results?': type(type(HeadwordEntrySchema).array())
    .and(type('unknown[] >= 1'))
    .describe('A list of entries and all the data related to them'),
})
  .describe("Schema for the 'entries' endpoints")
  .configure({ ref: 'RetrieveEntry' })

export type RetrieveEntry = typeof RetrieveEntrySchema.infer

export const SentencesLexicalEntrySchema = type({
  'grammaticalFeatures?': GrammaticalFeaturesListSchema,
  language: type('string').describe('IANA language code'),
  'lexicalCategory?': type('string').describe(
    'A linguistic category of words (or more precisely lexical items), generally defined by the syntactic or morphological behaviour of the lexical item in question, such as noun or verb',
  ),
  sentences: ExamplesListSchema,
  text: type('string').describe('A given written or spoken realisation of a an entry.'),
  '+': 'reject',
})
  .describe('Description of an entry for a particular part of speech')
  .configure({ ref: 'SentencesLexicalEntry' })

export type SentencesLexicalEntry = typeof SentencesLexicalEntrySchema.infer

export const SentencesEntrySchema = type({
  id: type('string').describe('The identifier of a word'),
  language: type('string').describe('IANA language code'),
  lexicalEntries: type(type(SentencesLexicalEntrySchema).array())
    .and(type('unknown[] >= 1'))
    .describe(
      'A grouping of various senses in a specific language, and a lexical category that relates to a word',
    ),
  'type?': type('string').describe(
    "The json object type. Could be 'headword', 'inflection' or 'phrase'",
  ),
  word: type('string').describe('A given written or spoken realisation of a an entry, lowercased.'),
  '+': 'reject',
})
  .describe('Description of a word')
  .configure({ ref: 'SentencesEntry' })

export type SentencesEntry = typeof SentencesEntrySchema.infer

export const SentencesResultsSchema = type({
  'metadata?': type({}).describe('Additional Information provided by OUP'),
  'results?': type(type(SentencesEntrySchema).array())
    .and(type('unknown[] >= 1'))
    .describe('A list of entries and all the data related to them'),
})
  .describe("Schema for the 'sentences' endpoint")
  .configure({ ref: 'SentencesResults' })

export type SentencesResults = typeof SentencesResultsSchema.infer

export const StatsWordResultSchema = type({
  'metadata?': type({}).describe('Additional Information provided by OUP'),
  'result?': type({
    frequency: type('number.integer').describe(
      'The number of times a word appears in the entire corpus',
    ),
    'lemma?': type('string').describe(
      'A lemma of the word (e.g., wordforms "lay", "laid" and "laying" have all lemma "lay")',
    ),
    'lexicalCategory?': type('string').describe("A lexical category such as 'verb' or 'noun'"),
    matchCount: type('number.integer').describe(
      'The number of database records that matched the query params (stated frequency is the sum of the individual frequencies)',
    ),
    normalizedFrequency: type('number.integer').describe(
      'The number of times a word appears on average in 1 million words',
    ),
    'trueCase?': type('string').describe(
      'A given written realisation of a an entry (e.g., "lay") usually lower case',
    ),
    'wordform?': type('string').describe(
      'A given written realisation of a an entry (e.g., "Lay") preserving case',
    ),
    '+': 'delete',
  }).describe('Frequency information for a given entity'),
})
  .describe(
    'Schema for lexi-stats results for a word/trueCase/lemma/lexicalCategory returned as a frequency',
  )
  .configure({ ref: 'StatsWordResult' })

export type StatsWordResult = typeof StatsWordResultSchema.infer

export const StatsWordResultListSchema = type({
  'metadata?': type({}).describe('Additional Information provided by OUP'),
  'results?': type(
    type(
      type({
        frequency: type('number.integer').describe(
          'The number of times a word appears in the entire corpus',
        ),
        lemma: type('string').describe('A lemma of the word.'),
        lexicalCategory: type('string').describe("A lexical category such as 'verb' or 'noun'"),
        normalizedFrequency: type('number.integer').describe(
          'The number of times a word appears on average in 1 million words',
        ),
        trueCase: type('string').describe(
          'A given written realisation of a an entry (e.g., "lay") usually lower case',
        ),
        wordform: type('string').describe(
          'A given written realisation of a an entry (e.g., "lay") preserving case',
        ),
        '+': 'delete',
      }).describe('Statistical information about a word'),
    ).array(),
  )
    .and(type('unknown[] >= 0'))
    .describe('A list of found words along with their frequencies'),
})
  .describe(
    'Schema for lexi-stats results for a word/trueCase/lemma/lexicalCategory returned as a list of frequencies per wordform-trueCase-lemma-lexicalCategory entry.',
  )
  .configure({ ref: 'StatsWordResultList' })

export type StatsWordResultList = typeof StatsWordResultListSchema.infer

export const ThesaurusSchema = type({
  'metadata?': type({}).describe('Additional Information provided by OUP'),
  'results?': type(type(HeadwordThesaurusSchema).array())
    .and(type('unknown[] >= 1'))
    .describe('A list of found synonyms or antonyms'),
})
  .describe('Schema for thesaurus endpoint')
  .configure({ ref: 'Thesaurus' })

export type Thesaurus = typeof ThesaurusSchema.infer

export const UtilityLabelsSchema = type({
  'metadata?': type({}).describe('Additional Information provided by OUP'),
  'results?': type({
    '[string]': type({ 'en?': type('string').describe('Label in English') }).describe(
      'the list of labels for an object. Every object can be a lexical category, or a register, or a domain.',
    ),
  }).describe('Mapping of labels available.'),
})
  .describe('Schema for lexicalcategories, registers utility endpoints.')
  .configure({ ref: 'UtilityLabels' })

export type UtilityLabels = typeof UtilityLabelsSchema.infer

export const WordlistSchema = type({
  'metadata?': type({}).describe('Additional Information provided by OUP'),
  'results?': type(
    type(
      type({
        id: type('string').describe('The identifier of a word'),
        'matchString?': 'string | null',
        'matchType?': 'string',
        'region?': type('string').describe('Name of region.'),
        word: type('string').describe(
          'A given written or spoken realisation of a an entry, lowercased.',
        ),
        '+': 'delete',
      }).describe('Description of found word'),
    ).array(),
  )
    .and(type('unknown[] >= 0'))
    .describe('A list of found words'),
})
  .describe('Schema for wordlist endpoint.')
  .configure({ ref: 'Wordlist' })

export type Wordlist = typeof WordlistSchema.infer

export const AppIdParamsSchema = resolver(type('string'))
export const AppKeyParamsSchema = resolver(type('string'))
export const EntriesWordIdParamsSchema = resolver(type('string'))
export const KeyValFiltersParamsSchema = resolver(
  type('unknown')
    .pipe((data) => {
      if (typeof data !== 'string') return data
      const text = data
      return text === '' ? [] : text.split(',')
    })
    .to('string'),
)
export const MonolingualLemmatronSourceLangParamsSchema = resolver(
  type("'en' | 'es' | 'hi' | 'nso' | 'tn' | 'zu' | 'de' | 'pt'"),
)
export const MonolingualSourceLangParamsSchema = resolver(
  type("'en' | 'es' | 'lv' | 'hi' | 'sw' | 'ta' | 'gu' | 'fr'"),
)
export const MonolingualWordlistSourceLangParamsSchema = resolver(
  type("'en' | 'es' | 'hi' | 'lv' | 'sw' | 'ta' | 'gu'"),
)
export const ThesaurusSourceLangParamsSchema = resolver(type("'en'"))
