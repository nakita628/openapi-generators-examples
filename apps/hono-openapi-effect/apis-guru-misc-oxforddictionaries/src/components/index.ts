import { resolver } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const ArrayofstringsSchema = Schema.Array(Schema.String).annotate({
  identifier: 'arrayofstrings',
})

export type Arrayofstrings = Schema.Schema.Type<typeof ArrayofstringsSchema>

export const ArrayOfRelatedEntriesSchema = Schema.Array(
  Schema.StructWithRest(
    Schema.Struct({
      domains: Schema.optionalKey(ArrayofstringsSchema),
      id: Schema.String.annotate({ description: 'The identifier of the word' }),
      language: Schema.optionalKey(
        Schema.String.annotate({
          description: 'IANA language code specifying the language of the word',
        }),
      ),
      regions: Schema.optionalKey(ArrayofstringsSchema),
      registers: Schema.optionalKey(ArrayofstringsSchema),
      text: Schema.String,
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['domains', 'id', 'language', 'regions', 'registers', 'text'].includes(key),
      ),
    ),
  ),
)
  .check(Schema.isMinLength(1))
  .annotate({ description: 'A list of written or spoken words' })
  .annotate({ identifier: 'ArrayOfRelatedEntries' })

export type ArrayOfRelatedEntries = Schema.Schema.Type<typeof ArrayOfRelatedEntriesSchema>

export const CategorizedTextListSchema = Schema.Array(
  Schema.StructWithRest(
    Schema.Struct({
      id: Schema.optionalKey(Schema.String.annotate({ description: 'The identifier of the word' })),
      text: Schema.String.annotate({ description: 'A note text' }),
      type: Schema.String.annotate({ description: 'The descriptive category of the text' }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['id', 'text', 'type'].includes(key)),
    ),
  ),
)
  .check(Schema.isMinLength(1))
  .annotate({ description: 'various types of notes that appear' })
  .annotate({ identifier: 'CategorizedTextList' })

export type CategorizedTextList = Schema.Schema.Type<typeof CategorizedTextListSchema>

export const CrossReferencesListSchema = Schema.Array(
  Schema.StructWithRest(
    Schema.Struct({
      id: Schema.String.annotate({ description: 'The word id of cooccurrence' }),
      text: Schema.String.annotate({ description: 'The word of cooccurrence' }),
      type: Schema.String.annotate({
        description:
          "The type of relation between the two words. Possible values are 'close match', 'related', 'see also', 'variant spelling', and 'abbreviation' in case of crossreferences, or 'pre', 'post' in case of collocates.",
      }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  )
    .check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['id', 'text', 'type'].includes(key)),
      ),
    )
    .annotate({ description: 'cross references of a sense' }),
)
  .check(Schema.isMinLength(1))
  .annotate({
    description:
      'A reference to another word that is closely related, might provide additional information about the subject, has a variant spelling or is an abbreviated form of it.',
  })
  .annotate({ identifier: 'CrossReferencesList' })

export type CrossReferencesList = Schema.Schema.Type<typeof CrossReferencesListSchema>

export const GrammaticalFeaturesListSchema = Schema.Array(
  Schema.StructWithRest(Schema.Struct({ text: Schema.String, type: Schema.String }), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['text', 'type'].includes(key))),
  ),
)
  .check(Schema.isMinLength(1))
  .annotate({
    description:
      "The different forms are correlated with meanings or functions which we text as 'features'",
  })
  .annotate({ identifier: 'GrammaticalFeaturesList' })

export type GrammaticalFeaturesList = Schema.Schema.Type<typeof GrammaticalFeaturesListSchema>

export const PronunciationsListSchema = Schema.Array(
  Schema.StructWithRest(
    Schema.Struct({
      audioFile: Schema.optionalKey(
        Schema.String.annotate({ description: 'The URL of the sound file' }),
      ),
      dialects: Schema.optionalKey(ArrayofstringsSchema),
      phoneticNotation: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The alphabetic system used to display the phonetic spelling',
        }),
      ),
      phoneticSpelling: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Phonetic spelling is the representation of vocal sounds which express pronunciations of words. It is a system of spelling in which each letter represents invariably the same spoken sound',
        }),
      ),
      regions: Schema.optionalKey(ArrayofstringsSchema),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  )
    .check(
      Schema.makeFilter((input) => Object.keys(input).length >= 1),
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          ['audioFile', 'dialects', 'phoneticNotation', 'phoneticSpelling', 'regions'].includes(
            key,
          ),
        ),
      ),
    )
    .annotate({ description: 'A grouping of pronunciation information' }),
)
  .check(Schema.isMinLength(1))
  .annotate({ description: 'A list of possible pronunciations of a word' })
  .annotate({ identifier: 'PronunciationsList' })

export type PronunciationsList = Schema.Schema.Type<typeof PronunciationsListSchema>

export const TranslationsListSchema = Schema.Array(
  Schema.StructWithRest(
    Schema.Struct({
      domains: Schema.optionalKey(ArrayofstringsSchema),
      grammaticalFeatures: Schema.optionalKey(GrammaticalFeaturesListSchema),
      language: Schema.String.annotate({
        description: 'IANA language code specifying the language of the translation',
      }),
      notes: Schema.optionalKey(CategorizedTextListSchema),
      regions: Schema.optionalKey(ArrayofstringsSchema),
      registers: Schema.optionalKey(ArrayofstringsSchema),
      text: Schema.String,
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'domains',
          'grammaticalFeatures',
          'language',
          'notes',
          'regions',
          'registers',
          'text',
        ].includes(key),
      ),
    ),
  ),
)
  .check(Schema.isMinLength(1))
  .annotate({
    description:
      'A list of written or spoken rendering of the meaning of a word or text in another language(s)',
  })
  .annotate({ identifier: 'TranslationsList' })

export type TranslationsList = Schema.Schema.Type<typeof TranslationsListSchema>

export const ExamplesListSchema = Schema.Array(
  Schema.StructWithRest(
    Schema.Struct({
      definitions: Schema.optionalKey(ArrayofstringsSchema),
      domains: Schema.optionalKey(ArrayofstringsSchema),
      notes: Schema.optionalKey(CategorizedTextListSchema),
      regions: Schema.optionalKey(ArrayofstringsSchema),
      registers: Schema.optionalKey(ArrayofstringsSchema),
      senseIds: Schema.optionalKey(ArrayofstringsSchema),
      text: Schema.String,
      translations: Schema.optionalKey(TranslationsListSchema),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'definitions',
          'domains',
          'notes',
          'regions',
          'registers',
          'senseIds',
          'text',
          'translations',
        ].includes(key),
      ),
    ),
  ),
)
  .check(Schema.isMinLength(1))
  .annotate({
    description: 'A list of written or spoken rendering of examples of use of a word or text',
  })
  .annotate({ identifier: 'ExamplesList' })

export type ExamplesList = Schema.Schema.Type<typeof ExamplesListSchema>

export const ThesaurusLinkSchema = Schema.Struct({
  entry_id: Schema.String.annotate({ description: 'identifier of a word' }),
  sense_id: Schema.String.annotate({ description: 'identifier of a sense' }),
})
  .annotate({ description: 'Link to a sense of a specific entry in the thesaurus Dictionary' })
  .annotate({ identifier: 'thesaurusLink' })

export type ThesaurusLink = Schema.Schema.Type<typeof ThesaurusLinkSchema>

export const VariantFormsListSchema = Schema.Array(
  Schema.StructWithRest(
    Schema.Struct({ regions: Schema.optionalKey(ArrayofstringsSchema), text: Schema.String }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['regions', 'text'].includes(key)),
    ),
  ),
)
  .check(Schema.isMinLength(1))
  .annotate({
    description:
      "Various words that are used interchangeably depending on the context, e.g 'aluminium' and 'aluminum'",
  })
  .annotate({ identifier: 'VariantFormsList' })

export type VariantFormsList = Schema.Schema.Type<typeof VariantFormsListSchema>

type SenseType = {
  crossReferenceMarkers?: Schema.Schema.Type<typeof ArrayofstringsSchema>
  crossReferences?: Schema.Schema.Type<typeof CrossReferencesListSchema>
  definitions?: Schema.Schema.Type<typeof ArrayofstringsSchema>
  domains?: Schema.Schema.Type<typeof ArrayofstringsSchema>
  examples?: Schema.Schema.Type<typeof ExamplesListSchema>
  id?: string
  notes?: Schema.Schema.Type<typeof CategorizedTextListSchema>
  pronunciations?: Schema.Schema.Type<typeof PronunciationsListSchema>
  regions?: Schema.Schema.Type<typeof ArrayofstringsSchema>
  registers?: Schema.Schema.Type<typeof ArrayofstringsSchema>
  short_definitions?: Schema.Schema.Type<typeof ArrayofstringsSchema>
  subsenses?: readonly SenseType[]
  thesaurusLinks?: readonly Schema.Schema.Type<typeof ThesaurusLinkSchema>[]
  translations?: Schema.Schema.Type<typeof TranslationsListSchema>
  variantForms?: Schema.Schema.Type<typeof VariantFormsListSchema>
}

export const SenseSchema: Schema.Codec<SenseType, unknown> = Schema.StructWithRest(
  Schema.Struct({
    crossReferenceMarkers: Schema.optionalKey(ArrayofstringsSchema),
    crossReferences: Schema.optionalKey(CrossReferencesListSchema),
    definitions: Schema.optionalKey(ArrayofstringsSchema),
    domains: Schema.optionalKey(ArrayofstringsSchema),
    examples: Schema.optionalKey(ExamplesListSchema),
    id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The id of the sense that is required for the delete procedure',
      }),
    ),
    notes: Schema.optionalKey(CategorizedTextListSchema),
    pronunciations: Schema.optionalKey(PronunciationsListSchema),
    regions: Schema.optionalKey(ArrayofstringsSchema),
    registers: Schema.optionalKey(ArrayofstringsSchema),
    short_definitions: Schema.optionalKey(ArrayofstringsSchema),
    subsenses: Schema.optionalKey(
      Schema.Array(Schema.suspend(() => SenseSchema))
        .check(Schema.isMinLength(1))
        .annotate({ description: 'Ordered list of subsenses of a sense' }),
    ),
    thesaurusLinks: Schema.optionalKey(
      Schema.Array(ThesaurusLinkSchema)
        .check(Schema.isMinLength(1))
        .annotate({ description: 'Ordered list of links to the Thesaurus Dictionary' }),
    ),
    translations: Schema.optionalKey(TranslationsListSchema),
    variantForms: Schema.optionalKey(VariantFormsListSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).length >= 1),
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'crossReferenceMarkers',
          'crossReferences',
          'definitions',
          'domains',
          'examples',
          'id',
          'notes',
          'pronunciations',
          'regions',
          'registers',
          'short_definitions',
          'subsenses',
          'thesaurusLinks',
          'translations',
          'variantForms',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'A lexical sense represents the lexical meaning of a lexical entry when interpreted as referring to the corresponding ontology element',
  })
  .annotate({ identifier: 'Sense' })

export type Sense = Schema.Schema.Type<typeof SenseSchema>

export const EntrySchema = Schema.StructWithRest(
  Schema.Struct({
    etymologies: Schema.optionalKey(ArrayofstringsSchema),
    grammaticalFeatures: Schema.optionalKey(GrammaticalFeaturesListSchema),
    homographNumber: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Identifies the homograph grouping. The last two digits identify different entries of the same homograph. The first one/two digits identify the homograph number.',
      }),
    ),
    notes: Schema.optionalKey(CategorizedTextListSchema),
    pronunciations: Schema.optionalKey(PronunciationsListSchema),
    senses: Schema.optionalKey(
      Schema.Array(SenseSchema)
        .check(Schema.isMinLength(1))
        .annotate({ description: 'Complete list of senses' }),
    ),
    variantForms: Schema.optionalKey(VariantFormsListSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).length >= 1),
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'etymologies',
          'grammaticalFeatures',
          'homographNumber',
          'notes',
          'pronunciations',
          'senses',
          'variantForms',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'Entry' })

export type Entry = Schema.Schema.Type<typeof EntrySchema>

export const FiltersSchema = Schema.Struct({
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'Additional Information provided by OUP' }),
  ),
  results: Schema.optionalKey(
    Schema.StructWithRest(
      Schema.Struct({
        entries: Schema.optionalKey(ArrayofstringsSchema),
        inflections: Schema.optionalKey(ArrayofstringsSchema),
        translations: Schema.optionalKey(ArrayofstringsSchema),
        wordlist: Schema.optionalKey(ArrayofstringsSchema),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) => Object.keys(input).length >= 1),
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            ['entries', 'inflections', 'translations', 'wordlist'].includes(key),
          ),
        ),
      )
      .annotate({ description: 'A mapping of filters available per endpoints.' }),
  ),
})
  .annotate({ description: 'Schema for the Filters endpoint.' })
  .annotate({ identifier: 'Filters' })

export type Filters = Schema.Schema.Type<typeof FiltersSchema>

export const LexicalEntrySchema = Schema.StructWithRest(
  Schema.Struct({
    derivativeOf: Schema.optionalKey(ArrayOfRelatedEntriesSchema),
    derivatives: Schema.optionalKey(ArrayOfRelatedEntriesSchema),
    entries: Schema.optionalKey(Schema.Array(EntrySchema).check(Schema.isMinLength(1))),
    grammaticalFeatures: Schema.optionalKey(GrammaticalFeaturesListSchema),
    language: Schema.String.annotate({ description: 'IANA language code' }),
    lexicalCategory: Schema.String.annotate({
      description:
        'A linguistic category of words (or more precisely lexical items), generally defined by the syntactic or morphological behaviour of the lexical item in question, such as noun or verb',
    }),
    notes: Schema.optionalKey(CategorizedTextListSchema),
    pronunciations: Schema.optionalKey(PronunciationsListSchema),
    text: Schema.String.annotate({
      description: 'A given written or spoken realisation of a an entry.',
    }),
    variantForms: Schema.optionalKey(VariantFormsListSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'derivativeOf',
          'derivatives',
          'entries',
          'grammaticalFeatures',
          'language',
          'lexicalCategory',
          'notes',
          'pronunciations',
          'text',
          'variantForms',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Description of an entry for a particular part of speech' })
  .annotate({ identifier: 'lexicalEntry' })

export type LexicalEntry = Schema.Schema.Type<typeof LexicalEntrySchema>

export const HeadwordEntrySchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.annotate({ description: 'The identifier of a word' }),
    language: Schema.String.annotate({ description: 'IANA language code' }),
    lexicalEntries: Schema.Array(LexicalEntrySchema)
      .check(Schema.isMinLength(1))
      .annotate({
        description:
          'A grouping of various senses in a specific language, and a lexical category that relates to a word',
      }),
    pronunciations: Schema.optionalKey(PronunciationsListSchema),
    type: Schema.optionalKey(
      Schema.String.annotate({
        description: "The json object type. Could be 'headword', 'inflection' or 'phrase'",
      }),
    ),
    word: Schema.String.annotate({
      description: 'A given written or spoken realisation of a an entry, lowercased.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['id', 'language', 'lexicalEntries', 'pronunciations', 'type', 'word'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Description of a word' })
  .annotate({ identifier: 'HeadwordEntry' })

export type HeadwordEntry = Schema.Schema.Type<typeof HeadwordEntrySchema>

export const InflectionsListSchema = Schema.Array(
  Schema.StructWithRest(
    Schema.Struct({
      id: Schema.String.annotate({ description: 'The identifier of the word' }),
      text: Schema.String,
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['id', 'text'].includes(key))),
  ),
)
  .check(Schema.isMinLength(1))
  .annotate({
    description:
      'A grouping of the modifications of a word to express different grammatical categories',
  })
  .annotate({ identifier: 'InflectionsList' })

export type InflectionsList = Schema.Schema.Type<typeof InflectionsListSchema>

export const LemmatronLexicalEntrySchema = Schema.StructWithRest(
  Schema.Struct({
    grammaticalFeatures: Schema.optionalKey(GrammaticalFeaturesListSchema),
    inflectionOf: InflectionsListSchema,
    language: Schema.String.annotate({ description: 'IANA language code' }),
    lexicalCategory: Schema.String.annotate({
      description:
        'A linguistic category of words (or more precisely lexical items), generally defined by the syntactic or morphological behaviour of the lexical item in question, such as noun or verb',
    }),
    text: Schema.String.annotate({
      description: 'A given written or spoken realisation of a an entry.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['grammaticalFeatures', 'inflectionOf', 'language', 'lexicalCategory', 'text'].includes(
          key,
        ),
      ),
    ),
  )
  .annotate({
    description: 'Description of an entry for a particular part of speech and grammatical features',
  })
  .annotate({ identifier: 'LemmatronLexicalEntry' })

export type LemmatronLexicalEntry = Schema.Schema.Type<typeof LemmatronLexicalEntrySchema>

export const HeadwordLemmatronSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.annotate({ description: 'The identifier of a word' }),
    language: Schema.String.annotate({ description: 'IANA language code' }),
    lexicalEntries: Schema.Array(LemmatronLexicalEntrySchema)
      .check(Schema.isMinLength(1))
      .annotate({
        description:
          'A grouping of various senses in a specific language, and a lexical category that relates to a word',
      }),
    type: Schema.optionalKey(
      Schema.String.annotate({
        description: "The json object type. Could be 'headword', 'inflection' or 'phrase'",
      }),
    ),
    word: Schema.String.annotate({
      description: 'A given written or spoken realisation of a an entry, lowercased.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['id', 'language', 'lexicalEntries', 'type', 'word'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Description of an inflected form of a word' })
  .annotate({ identifier: 'HeadwordLemmatron' })

export type HeadwordLemmatron = Schema.Schema.Type<typeof HeadwordLemmatronSchema>

export const SynonymsAntonymsSchema = Schema.Array(
  Schema.StructWithRest(
    Schema.Struct({
      domains: Schema.optionalKey(ArrayofstringsSchema),
      id: Schema.String,
      language: Schema.optionalKey(Schema.String),
      regions: Schema.optionalKey(ArrayofstringsSchema),
      registers: Schema.optionalKey(ArrayofstringsSchema),
      text: Schema.String,
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['domains', 'id', 'language', 'regions', 'registers', 'text'].includes(key),
      ),
    ),
  ),
)
  .check(Schema.isMinLength(1))
  .annotate({ identifier: 'SynonymsAntonyms' })

export type SynonymsAntonyms = Schema.Schema.Type<typeof SynonymsAntonymsSchema>

type ThesaurusSenseType = {
  antonyms?: Schema.Schema.Type<typeof SynonymsAntonymsSchema>
  domains?: Schema.Schema.Type<typeof ArrayofstringsSchema>
  examples?: Schema.Schema.Type<typeof ExamplesListSchema>
  id?: string
  regions?: Schema.Schema.Type<typeof ArrayofstringsSchema>
  registers?: Schema.Schema.Type<typeof ArrayofstringsSchema>
  subsenses?: readonly ThesaurusSenseType[]
  synonyms?: Schema.Schema.Type<typeof SynonymsAntonymsSchema>
}

export const ThesaurusSenseSchema: Schema.Codec<ThesaurusSenseType, unknown> =
  Schema.StructWithRest(
    Schema.Struct({
      antonyms: Schema.optionalKey(SynonymsAntonymsSchema),
      domains: Schema.optionalKey(ArrayofstringsSchema),
      examples: Schema.optionalKey(ExamplesListSchema),
      id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The id of the sense that is required for the delete procedure',
        }),
      ),
      regions: Schema.optionalKey(ArrayofstringsSchema),
      registers: Schema.optionalKey(ArrayofstringsSchema),
      subsenses: Schema.optionalKey(
        Schema.Array(Schema.suspend(() => ThesaurusSenseSchema))
          .check(Schema.isMinLength(1))
          .annotate({ description: 'subsenses of word' }),
      ),
      synonyms: Schema.optionalKey(SynonymsAntonymsSchema),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  )
    .check(
      Schema.makeFilter((input) => Object.keys(input).length >= 1),
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'antonyms',
            'domains',
            'examples',
            'id',
            'regions',
            'registers',
            'subsenses',
            'synonyms',
          ].includes(key),
        ),
      ),
    )
    .annotate({
      description:
        'A lexical sense represents the lexical meaning of a lexical entry when interpreted as referring to the corresponding ontology element',
    })
    .annotate({ identifier: 'ThesaurusSense' })

export type ThesaurusSense = Schema.Schema.Type<typeof ThesaurusSenseSchema>

export const ThesaurusEntrySchema = Schema.StructWithRest(
  Schema.Struct({
    homographNumber: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Identifies the homograph grouping. The last two digits identify different entries of the same homograph. The first one/two digits identify the homograph number.',
      }),
    ),
    senses: Schema.optionalKey(
      Schema.Array(ThesaurusSenseSchema)
        .check(Schema.isMinLength(1))
        .annotate({ description: 'Complete list of senses' }),
    ),
    variantForms: Schema.optionalKey(VariantFormsListSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).length >= 1),
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['homographNumber', 'senses', 'variantForms'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ThesaurusEntry' })

export type ThesaurusEntry = Schema.Schema.Type<typeof ThesaurusEntrySchema>

export const ThesaurusLexicalEntrySchema = Schema.StructWithRest(
  Schema.Struct({
    entries: Schema.optionalKey(Schema.Array(ThesaurusEntrySchema).check(Schema.isMinLength(1))),
    language: Schema.String.annotate({ description: 'IANA language code' }),
    lexicalCategory: Schema.String.annotate({
      description:
        'A linguistic category of words (or more precisely lexical items), generally defined by the syntactic or morphological behaviour of the lexical item in question, such as noun or verb',
    }),
    text: Schema.String.annotate({
      description: 'A given written or spoken realisation of a an entry.',
    }),
    variantForms: Schema.optionalKey(VariantFormsListSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['entries', 'language', 'lexicalCategory', 'text', 'variantForms'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Description of an entry for a particular part of speech' })
  .annotate({ identifier: 'ThesaurusLexicalEntry' })

export type ThesaurusLexicalEntry = Schema.Schema.Type<typeof ThesaurusLexicalEntrySchema>

export const HeadwordThesaurusSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.annotate({ description: 'The identifier of a word' }),
    language: Schema.String.annotate({ description: 'IANA language code' }),
    lexicalEntries: Schema.Array(ThesaurusLexicalEntrySchema)
      .check(Schema.isMinLength(1))
      .annotate({
        description:
          'A grouping of various senses in a specific language, and a lexical category that relates to a word',
      }),
    type: Schema.optionalKey(
      Schema.String.annotate({
        description: "The json object type. Could be 'headword', 'inflection' or 'phrase'",
      }),
    ),
    word: Schema.String.annotate({
      description: 'A given written or spoken realisation of a an entry, lowercased.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['id', 'language', 'lexicalEntries', 'type', 'word'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'description of thesaurus information of a word' })
  .annotate({ identifier: 'HeadwordThesaurus' })

export type HeadwordThesaurus = Schema.Schema.Type<typeof HeadwordThesaurusSchema>

export const LanguagesSchema = Schema.Struct({
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'Additional Information provided by OUP' }),
  ),
  results: Schema.optionalKey(
    Schema.Array(
      Schema.StructWithRest(
        Schema.Struct({
          region: Schema.optionalKey(Schema.String.annotate({ description: 'Name of region.' })),
          source: Schema.optionalKey(
            Schema.String.annotate({ description: 'Name of source dictionary.' }),
          ),
          sourceLanguage: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(Schema.String.annotate({ description: 'IANA language code' })),
              language: Schema.optionalKey(
                Schema.String.annotate({ description: 'Language label.' }),
              ),
            }).annotate({ description: 'Source language of the results' }),
          ),
          targetLanguage: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(Schema.String.annotate({ description: 'IANA language code' })),
              language: Schema.optionalKey(
                Schema.String.annotate({ description: 'Language label.' }),
              ),
            }).annotate({ description: 'Translation language of the results' }),
          ),
          type: Schema.optionalKey(
            Schema.Literals(['monolingual', 'bilingual']).annotate({
              description: 'whether monolingual or bilingual.',
            }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) => Object.keys(input).length >= 1),
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            ['region', 'source', 'sourceLanguage', 'targetLanguage', 'type'].includes(key),
          ),
        ),
      ),
    )
      .check(Schema.isMinLength(1))
      .annotate({ description: 'A list of languages available.' }),
  ),
})
  .annotate({ description: 'Schema for the languages endpoint.' })
  .annotate({ identifier: 'Languages' })

export type Languages = Schema.Schema.Type<typeof LanguagesSchema>

export const LemmatronSchema = Schema.Struct({
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'Additional Information provided by OUP' }),
  ),
  results: Schema.optionalKey(
    Schema.Array(HeadwordLemmatronSchema)
      .check(Schema.isMinLength(1))
      .annotate({ description: 'A list of inflections matching a given word' }),
  ),
})
  .annotate({ description: 'Schema for the inflections endpoint.' })
  .annotate({ identifier: 'Lemmatron' })

export type Lemmatron = Schema.Schema.Type<typeof LemmatronSchema>

export const NgramsResultSchema = Schema.Struct({
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'Additional Information provided by OUP' }),
  ),
  results: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        frequency: Schema.Number.check(Schema.isInt()).annotate({
          description:
            'The number of times the ngram (a sequence of n words) appears in the corpus',
        }),
        tokens: Schema.Array(Schema.String)
          .check(Schema.isMinLength(1))
          .annotate({ description: 'A list of tokens' }),
      }).annotate({ description: 'Ngrams matching the given options' }),
    )
      .check(Schema.isMinLength(0))
      .annotate({ description: 'A list of found ngrams along with their frequencies' }),
  ),
})
  .annotate({ description: 'Schema for corpus ngrams.' })
  .annotate({ identifier: 'NgramsResult' })

export type NgramsResult = Schema.Schema.Type<typeof NgramsResultSchema>

export const RegionsSchema = Schema.Struct({
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'Additional Information provided by OUP' }),
  ),
  results: Schema.optionalKey(
    Schema.Record(Schema.String, ArrayofstringsSchema).annotate({
      description: 'A mapping of regions available.',
    }),
  ),
})
  .annotate({ description: 'Schema for region endpoint.' })
  .annotate({ identifier: 'Regions' })

export type Regions = Schema.Schema.Type<typeof RegionsSchema>

export const RetrieveEntrySchema = Schema.Struct({
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'Additional Information provided by OUP' }),
  ),
  results: Schema.optionalKey(
    Schema.Array(HeadwordEntrySchema)
      .check(Schema.isMinLength(1))
      .annotate({ description: 'A list of entries and all the data related to them' }),
  ),
})
  .annotate({ description: "Schema for the 'entries' endpoints" })
  .annotate({ identifier: 'RetrieveEntry' })

export type RetrieveEntry = Schema.Schema.Type<typeof RetrieveEntrySchema>

export const SentencesLexicalEntrySchema = Schema.StructWithRest(
  Schema.Struct({
    grammaticalFeatures: Schema.optionalKey(GrammaticalFeaturesListSchema),
    language: Schema.String.annotate({ description: 'IANA language code' }),
    lexicalCategory: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A linguistic category of words (or more precisely lexical items), generally defined by the syntactic or morphological behaviour of the lexical item in question, such as noun or verb',
      }),
    ),
    sentences: ExamplesListSchema,
    text: Schema.String.annotate({
      description: 'A given written or spoken realisation of a an entry.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['grammaticalFeatures', 'language', 'lexicalCategory', 'sentences', 'text'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Description of an entry for a particular part of speech' })
  .annotate({ identifier: 'SentencesLexicalEntry' })

export type SentencesLexicalEntry = Schema.Schema.Type<typeof SentencesLexicalEntrySchema>

export const SentencesEntrySchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.annotate({ description: 'The identifier of a word' }),
    language: Schema.String.annotate({ description: 'IANA language code' }),
    lexicalEntries: Schema.Array(SentencesLexicalEntrySchema)
      .check(Schema.isMinLength(1))
      .annotate({
        description:
          'A grouping of various senses in a specific language, and a lexical category that relates to a word',
      }),
    type: Schema.optionalKey(
      Schema.String.annotate({
        description: "The json object type. Could be 'headword', 'inflection' or 'phrase'",
      }),
    ),
    word: Schema.String.annotate({
      description: 'A given written or spoken realisation of a an entry, lowercased.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['id', 'language', 'lexicalEntries', 'type', 'word'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Description of a word' })
  .annotate({ identifier: 'SentencesEntry' })

export type SentencesEntry = Schema.Schema.Type<typeof SentencesEntrySchema>

export const SentencesResultsSchema = Schema.Struct({
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'Additional Information provided by OUP' }),
  ),
  results: Schema.optionalKey(
    Schema.Array(SentencesEntrySchema)
      .check(Schema.isMinLength(1))
      .annotate({ description: 'A list of entries and all the data related to them' }),
  ),
})
  .annotate({ description: "Schema for the 'sentences' endpoint" })
  .annotate({ identifier: 'SentencesResults' })

export type SentencesResults = Schema.Schema.Type<typeof SentencesResultsSchema>

export const StatsWordResultSchema = Schema.Struct({
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'Additional Information provided by OUP' }),
  ),
  result: Schema.optionalKey(
    Schema.Struct({
      frequency: Schema.Number.check(Schema.isInt()).annotate({
        description: 'The number of times a word appears in the entire corpus',
      }),
      lemma: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'A lemma of the word (e.g., wordforms "lay", "laid" and "laying" have all lemma "lay")',
        }),
      ),
      lexicalCategory: Schema.optionalKey(
        Schema.String.annotate({ description: "A lexical category such as 'verb' or 'noun'" }),
      ),
      matchCount: Schema.Number.check(Schema.isInt()).annotate({
        description:
          'The number of database records that matched the query params (stated frequency is the sum of the individual frequencies)',
      }),
      normalizedFrequency: Schema.Number.check(Schema.isInt()).annotate({
        description: 'The number of times a word appears on average in 1 million words',
      }),
      trueCase: Schema.optionalKey(
        Schema.String.annotate({
          description: 'A given written realisation of a an entry (e.g., "lay") usually lower case',
        }),
      ),
      wordform: Schema.optionalKey(
        Schema.String.annotate({
          description: 'A given written realisation of a an entry (e.g., "Lay") preserving case',
        }),
      ),
    }).annotate({ description: 'Frequency information for a given entity' }),
  ),
})
  .annotate({
    description:
      'Schema for lexi-stats results for a word/trueCase/lemma/lexicalCategory returned as a frequency',
  })
  .annotate({ identifier: 'StatsWordResult' })

export type StatsWordResult = Schema.Schema.Type<typeof StatsWordResultSchema>

export const StatsWordResultListSchema = Schema.Struct({
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'Additional Information provided by OUP' }),
  ),
  results: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        frequency: Schema.Number.check(Schema.isInt()).annotate({
          description: 'The number of times a word appears in the entire corpus',
        }),
        lemma: Schema.String.annotate({ description: 'A lemma of the word.' }),
        lexicalCategory: Schema.String.annotate({
          description: "A lexical category such as 'verb' or 'noun'",
        }),
        normalizedFrequency: Schema.Number.check(Schema.isInt()).annotate({
          description: 'The number of times a word appears on average in 1 million words',
        }),
        trueCase: Schema.String.annotate({
          description: 'A given written realisation of a an entry (e.g., "lay") usually lower case',
        }),
        wordform: Schema.String.annotate({
          description: 'A given written realisation of a an entry (e.g., "lay") preserving case',
        }),
      }).annotate({ description: 'Statistical information about a word' }),
    )
      .check(Schema.isMinLength(0))
      .annotate({ description: 'A list of found words along with their frequencies' }),
  ),
})
  .annotate({
    description:
      'Schema for lexi-stats results for a word/trueCase/lemma/lexicalCategory returned as a list of frequencies per wordform-trueCase-lemma-lexicalCategory entry.',
  })
  .annotate({ identifier: 'StatsWordResultList' })

export type StatsWordResultList = Schema.Schema.Type<typeof StatsWordResultListSchema>

export const ThesaurusSchema = Schema.Struct({
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'Additional Information provided by OUP' }),
  ),
  results: Schema.optionalKey(
    Schema.Array(HeadwordThesaurusSchema)
      .check(Schema.isMinLength(1))
      .annotate({ description: 'A list of found synonyms or antonyms' }),
  ),
})
  .annotate({ description: 'Schema for thesaurus endpoint' })
  .annotate({ identifier: 'Thesaurus' })

export type Thesaurus = Schema.Schema.Type<typeof ThesaurusSchema>

export const UtilityLabelsSchema = Schema.Struct({
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'Additional Information provided by OUP' }),
  ),
  results: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Struct({
        en: Schema.optionalKey(Schema.String.annotate({ description: 'Label in English' })),
      }).annotate({
        description:
          'the list of labels for an object. Every object can be a lexical category, or a register, or a domain.',
      }),
    ).annotate({ description: 'Mapping of labels available.' }),
  ),
})
  .annotate({ description: 'Schema for lexicalcategories, registers utility endpoints.' })
  .annotate({ identifier: 'UtilityLabels' })

export type UtilityLabels = Schema.Schema.Type<typeof UtilityLabelsSchema>

export const WordlistSchema = Schema.Struct({
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'Additional Information provided by OUP' }),
  ),
  results: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        id: Schema.String.annotate({ description: 'The identifier of a word' }),
        matchString: Schema.optionalKey(Schema.NullOr(Schema.String)),
        matchType: Schema.optionalKey(Schema.String),
        region: Schema.optionalKey(Schema.String.annotate({ description: 'Name of region.' })),
        word: Schema.String.annotate({
          description: 'A given written or spoken realisation of a an entry, lowercased.',
        }),
      }).annotate({ description: 'Description of found word' }),
    )
      .check(Schema.isMinLength(0))
      .annotate({ description: 'A list of found words' }),
  ),
})
  .annotate({ description: 'Schema for wordlist endpoint.' })
  .annotate({ identifier: 'Wordlist' })

export type Wordlist = Schema.Schema.Type<typeof WordlistSchema>

export const AppIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('5037d509'))),
  ),
)
export const AppKeyParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.pipe(
      Schema.withDecodingDefaultType(Effect.succeed('4dc1aebaa63721f0f8e79a55e2514bc7')),
    ),
  ),
)
export const EntriesWordIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('ace'))),
  ),
)
export const KeyValFiltersParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          },
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(
        Schema.String.pipe(
          Schema.withDecodingDefaultType(
            Effect.succeed('grammaticalFeatures=singular,past;lexicalCategory=noun'),
          ),
        ),
      ),
    ),
  ),
)
export const MonolingualLemmatronSourceLangParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['en', 'es', 'hi', 'nso', 'tn', 'zu', 'de', 'pt'])),
)
export const MonolingualSourceLangParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['en', 'es', 'lv', 'hi', 'sw', 'ta', 'gu', 'fr'])),
)
export const MonolingualWordlistSourceLangParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['en', 'es', 'hi', 'lv', 'sw', 'ta', 'gu'])),
)
export const ThesaurusSourceLangParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literal('en')),
)
