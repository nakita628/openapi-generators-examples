import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const ArrayofstringsSchema = Schema.Array(Schema.String)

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

export type ExamplesList = Schema.Schema.Type<typeof ExamplesListSchema>

export const ThesaurusLinkSchema = Schema.Struct({
  entry_id: Schema.String.annotate({ description: 'identifier of a word' }),
  sense_id: Schema.String.annotate({ description: 'identifier of a sense' }),
}).annotate({ description: 'Link to a sense of a specific entry in the thesaurus Dictionary' })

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
).check(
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
}).annotate({ description: 'Schema for the Filters endpoint.' })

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
).check(Schema.isMinLength(1))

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
).check(
  Schema.makeFilter((input) => Object.keys(input).length >= 1),
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['homographNumber', 'senses', 'variantForms'].includes(key)),
  ),
)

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
}).annotate({ description: 'Schema for the languages endpoint.' })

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
}).annotate({ description: 'Schema for the inflections endpoint.' })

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
}).annotate({ description: 'Schema for corpus ngrams.' })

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
}).annotate({ description: 'Schema for region endpoint.' })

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
}).annotate({ description: "Schema for the 'entries' endpoints" })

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
}).annotate({ description: "Schema for the 'sentences' endpoint" })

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
}).annotate({
  description:
    'Schema for lexi-stats results for a word/trueCase/lemma/lexicalCategory returned as a frequency',
})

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
}).annotate({
  description:
    'Schema for lexi-stats results for a word/trueCase/lemma/lexicalCategory returned as a list of frequencies per wordform-trueCase-lemma-lexicalCategory entry.',
})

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
}).annotate({ description: 'Schema for thesaurus endpoint' })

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
}).annotate({ description: 'Schema for lexicalcategories, registers utility endpoints.' })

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
}).annotate({ description: 'Schema for wordlist endpoint.' })

export type Wordlist = Schema.Schema.Type<typeof WordlistSchema>

export const AppIdParamsSchema = Schema.String.pipe(
  Schema.withDecodingDefaultType(Effect.succeed('5037d509')),
)
export const AppKeyParamsSchema = Schema.String.pipe(
  Schema.withDecodingDefaultType(Effect.succeed('4dc1aebaa63721f0f8e79a55e2514bc7')),
)
export const EntriesWordIdParamsSchema = Schema.String.pipe(
  Schema.withDecodingDefaultType(Effect.succeed('ace')),
)
export const KeyValFiltersParamsSchema = Schema.Unknown.pipe(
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
)
export const MonolingualLemmatronSourceLangParamsSchema = Schema.Literals([
  'en',
  'es',
  'hi',
  'nso',
  'tn',
  'zu',
  'de',
  'pt',
])
export const MonolingualSourceLangParamsSchema = Schema.Literals([
  'en',
  'es',
  'lv',
  'hi',
  'sw',
  'ta',
  'gu',
  'fr',
])
export const MonolingualWordlistSourceLangParamsSchema = Schema.Literals([
  'en',
  'es',
  'hi',
  'lv',
  'sw',
  'ta',
  'gu',
])
export const ThesaurusSourceLangParamsSchema = Schema.Literal('en')

export const getDomainsSourceDomainsLanguageTargetDomainsLanguageHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      source_domains_language: Schema.Literals(['en', 'es', 'nso', 'zu', 'ur', 'de', 'pt']),
      target_domains_language: Schema.Literals([
        'es',
        'nso',
        'zu',
        'ms',
        'id',
        'tn',
        'ro',
        'de',
        'pt',
      ]),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      app_id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('5037d509'))),
      app_key: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('4dc1aebaa63721f0f8e79a55e2514bc7')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(UtilityLabelsSchema),
})

export const getDomainsSourceLanguageHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      source_language: Schema.Literals([
        'en',
        'es',
        'nso',
        'zu',
        'hi',
        'sw',
        'ur',
        'de',
        'pt',
        'ta',
        'gu',
      ]),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      app_id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('5037d509'))),
      app_key: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('4dc1aebaa63721f0f8e79a55e2514bc7')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(UtilityLabelsSchema),
})

export const getEntriesSourceLanguageWordIdSentencesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      source_language: Schema.Literals(['en', 'es']),
      word_id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('ace'))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      app_id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('5037d509'))),
      app_key: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('4dc1aebaa63721f0f8e79a55e2514bc7')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SentencesResultsSchema),
})

export const getEntriesSourceLangWordIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      source_lang: Schema.Literals(['en', 'es', 'lv', 'hi', 'sw', 'ta', 'gu', 'fr']),
      word_id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('ace'))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      app_id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('5037d509'))),
      app_key: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('4dc1aebaa63721f0f8e79a55e2514bc7')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(RetrieveEntrySchema),
})

export const getEntriesSourceLangWordIdAntonymsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      source_lang: Schema.Literal('en'),
      word_id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('ace'))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      app_id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('5037d509'))),
      app_key: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('4dc1aebaa63721f0f8e79a55e2514bc7')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ThesaurusSchema),
})

export const getEntriesSourceLangWordIdRegionsRegionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      source_lang: Schema.Literal('en'),
      word_id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('ace'))),
      region: Schema.Literals(['gb', 'us']),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      app_id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('5037d509'))),
      app_key: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('4dc1aebaa63721f0f8e79a55e2514bc7')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(RetrieveEntrySchema),
})

export const getEntriesSourceLangWordIdSynonymsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      source_lang: Schema.Literal('en'),
      word_id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('ace'))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      app_id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('5037d509'))),
      app_key: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('4dc1aebaa63721f0f8e79a55e2514bc7')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ThesaurusSchema),
})

export const getEntriesSourceLangWordIdSynonymsAntonymsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      source_lang: Schema.Literal('en'),
      word_id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('ace'))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      app_id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('5037d509'))),
      app_key: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('4dc1aebaa63721f0f8e79a55e2514bc7')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ThesaurusSchema),
})

export const getEntriesSourceLangWordIdFiltersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      source_lang: Schema.Literals(['en', 'es', 'lv', 'hi', 'sw', 'ta', 'gu', 'fr']),
      word_id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('ace'))),
      filters: Schema.String.pipe(
        Schema.withDecodingDefaultType(
          Effect.succeed('grammaticalFeatures=singular,past;lexicalCategory=noun'),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      app_id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('5037d509'))),
      app_key: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('4dc1aebaa63721f0f8e79a55e2514bc7')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(RetrieveEntrySchema),
})

export const getEntriesSourceTranslationLanguageWordIdTranslationsTargetTranslationLanguageHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        source_translation_language: Schema.Literals([
          'en',
          'es',
          'nso',
          'zu',
          'ms',
          'id',
          'tn',
          'ur',
          'de',
          'pt',
        ]),
        word_id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('change'))),
        target_translation_language: Schema.Literals([
          'es',
          'nso',
          'zu',
          'ms',
          'id',
          'tn',
          'ro',
          'de',
          'pt',
        ]),
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        app_id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('5037d509'))),
        app_key: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('4dc1aebaa63721f0f8e79a55e2514bc7')),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(RetrieveEntrySchema),
  })

export const getFiltersHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      app_id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('5037d509'))),
      app_key: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('4dc1aebaa63721f0f8e79a55e2514bc7')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(FiltersSchema),
})

export const getFiltersEndpointHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ endpoint: Schema.Literals(['entries', 'inflections', 'translations']) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      app_id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('5037d509'))),
      app_key: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('4dc1aebaa63721f0f8e79a55e2514bc7')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(FiltersSchema),
})

export const getGrammaticalFeaturesSourceLanguageHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      source_language: Schema.Literals([
        'en',
        'es',
        'lv',
        'nso',
        'zu',
        'ms',
        'tn',
        'ur',
        'hi',
        'sw',
        'de',
        'pt',
        'ta',
        'gu',
      ]),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      app_id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('5037d509'))),
      app_key: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('4dc1aebaa63721f0f8e79a55e2514bc7')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(UtilityLabelsSchema),
})

export const getInflectionsSourceLangWordIdFiltersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      source_lang: Schema.Literals(['en', 'es', 'hi', 'nso', 'tn', 'zu', 'de', 'pt']),
      filters: Schema.String.pipe(
        Schema.withDecodingDefaultType(
          Effect.succeed('grammaticalFeatures=singular,past;lexicalCategory=noun'),
        ),
      ),
      word_id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('swimming'))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      app_id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('5037d509'))),
      app_key: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('4dc1aebaa63721f0f8e79a55e2514bc7')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(LemmatronSchema),
})

export const getLanguagesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      sourceLanguage: Schema.optionalKey(
        Schema.Literals([
          'es',
          'en',
          'lv',
          'nso',
          'zu',
          'ms',
          'id',
          'tn',
          'ur',
          'hi',
          'sw',
          'ro',
          'de',
          'pt',
          'ta',
          'gu',
        ]),
      ),
      targetLanguage: Schema.optionalKey(
        Schema.Literals(['es', 'en', 'lv', 'nso', 'zu', 'ms', 'id', 'tn', 'ur', 'hi', 'sw', 'ro']),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      app_id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('5037d509'))),
      app_key: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('4dc1aebaa63721f0f8e79a55e2514bc7')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(LanguagesSchema),
})

export const getLexicalcategoriesLanguageHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      language: Schema.Literals([
        'es',
        'en',
        'lv',
        'nso',
        'zu',
        'ms',
        'id',
        'tn',
        'ur',
        'hi',
        'sw',
        'ro',
        'de',
        'pt',
        'ta',
        'gu',
      ]),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      app_id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('5037d509'))),
      app_key: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('4dc1aebaa63721f0f8e79a55e2514bc7')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(UtilityLabelsSchema),
})

export const getRegionsSourceLanguageHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ source_language: Schema.Literal('en') })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      app_id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('5037d509'))),
      app_key: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('4dc1aebaa63721f0f8e79a55e2514bc7')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(RegionsSchema),
})

export const getRegistersSourceLanguageHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      source_language: Schema.Literals([
        'en',
        'es',
        'hi',
        'id',
        'lv',
        'ms',
        'sw',
        'ur',
        'de',
        'pt',
        'ta',
        'gu',
      ]),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      app_id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('5037d509'))),
      app_key: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('4dc1aebaa63721f0f8e79a55e2514bc7')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(UtilityLabelsSchema),
})

export const getRegistersSourceRegisterLanguageTargetRegisterLanguageHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      source_register_language: Schema.Literals(['en', 'es', 'ms', 'id', 'ur', 'de', 'pt']),
      target_register_language: Schema.Literals([
        'es',
        'en',
        'nso',
        'zu',
        'ms',
        'id',
        'tn',
        'ro',
        'de',
        'pt',
      ]),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      app_id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('5037d509'))),
      app_key: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('4dc1aebaa63721f0f8e79a55e2514bc7')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(UtilityLabelsSchema),
})

export const getSearchSourceLangHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ source_lang: Schema.Literals(['en', 'es', 'hi', 'lv', 'sw', 'ta', 'gu']) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      q: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('eye'))),
      prefix: Schema.Literals(['false', 'true']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('false')),
      ),
      regions: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(Schema.String),
      offset: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      app_id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('5037d509'))),
      app_key: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('4dc1aebaa63721f0f8e79a55e2514bc7')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(WordlistSchema),
})

export const getSearchSourceSearchLanguageTranslationsTargetSearchLanguageHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      source_search_language: Schema.Literals([
        'en',
        'es',
        'nso',
        'zu',
        'ms',
        'id',
        'tn',
        'ur',
        'de',
        'pt',
      ]),
      target_search_language: Schema.Literals([
        'es',
        'nso',
        'zu',
        'ms',
        'id',
        'tn',
        'ro',
        'de',
        'pt',
      ]),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      q: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('eye'))),
      prefix: Schema.Literals(['false', 'true']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('false')),
      ),
      regions: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(Schema.String),
      offset: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      app_id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('5037d509'))),
      app_key: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('4dc1aebaa63721f0f8e79a55e2514bc7')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(WordlistSchema),
})

export const getStatsFrequencyNgramsSourceLangCorpusNgramSizeIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      source_lang: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('en'))),
      corpus: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('nmc'))),
      'ngram-size': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('2'))),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      tokens: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('a word'))),
      contains: Schema.optionalKey(Schema.String),
      punctuation: Schema.optionalKey(Schema.String),
      format: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('oup'))),
      minFrequency: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      maxFrequency: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      minDocumentFrequency: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      maxDocumentFrequency: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      collate: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.String),
      offset: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
      limit: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(100n))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      app_id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('5037d509'))),
      app_key: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('4dc1aebaa63721f0f8e79a55e2514bc7')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(NgramsResultSchema),
})

export const getStatsFrequencyWordSourceLangIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      source_lang: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('en'))),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      corpus: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('nmc'))),
      wordform: Schema.optionalKey(Schema.String),
      trueCase: Schema.optionalKey(Schema.String),
      lemma: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('test'))),
      lexicalCategory: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      app_id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('5037d509'))),
      app_key: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('4dc1aebaa63721f0f8e79a55e2514bc7')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(StatsWordResultSchema),
})

export const getStatsFrequencyWordsSourceLangIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      source_lang: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('en'))),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      corpus: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('nmc'))),
      wordform: Schema.optionalKey(Schema.String),
      trueCase: Schema.optionalKey(Schema.String),
      lemma: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('test'))),
      lexicalCategory: Schema.optionalKey(Schema.String),
      grammaticalFeatures: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.String),
      collate: Schema.optionalKey(Schema.String),
      minFrequency: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      maxFrequency: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      minNormalizedFrequency: Schema.optionalKey(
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
      maxNormalizedFrequency: Schema.optionalKey(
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
      offset: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
      limit: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(100n))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      app_id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('5037d509'))),
      app_key: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('4dc1aebaa63721f0f8e79a55e2514bc7')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(StatsWordResultListSchema),
})

export const getWordlistSourceLangFiltersAdvancedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      source_lang: Schema.Literals(['en', 'es', 'hi', 'lv', 'sw', 'ta', 'gu']),
      filters_advanced: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('lexicalCategory=Noun;domains=sport')),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      exclude: Schema.optionalKey(Schema.String),
      exclude_senses: Schema.optionalKey(Schema.String),
      exclude_prime_senses: Schema.optionalKey(Schema.String),
      word_length: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('>5,<10'))),
      prefix: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('goal'))),
      exact: Schema.Literals(['false', 'true']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('false')),
      ),
      limit: Schema.optionalKey(Schema.String),
      offset: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      app_id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('5037d509'))),
      app_key: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('4dc1aebaa63721f0f8e79a55e2514bc7')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(WordlistSchema),
})

export const getWordlistSourceLangFiltersBasicHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      source_lang: Schema.Literals(['en', 'es', 'hi', 'lv', 'sw', 'ta', 'gu']),
      filters_basic: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('registers=Rare;domains=Art')),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(Schema.String),
      offset: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      app_id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('5037d509'))),
      app_key: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('4dc1aebaa63721f0f8e79a55e2514bc7')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(WordlistSchema),
})
