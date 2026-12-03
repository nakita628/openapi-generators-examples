import { Type, type Static } from 'typebox'

export const ArrayofstringsSchema = Type.Array(Type.String())

export type Arrayofstrings = Static<typeof ArrayofstringsSchema>

export const ArrayOfRelatedEntriesSchema = Type.Array(
  Type.Object(
    {
      domains: Type.Optional(ArrayofstringsSchema),
      id: Type.String({ description: 'The identifier of the word' }),
      language: Type.Optional(
        Type.String({ description: 'IANA language code specifying the language of the word' }),
      ),
      regions: Type.Optional(ArrayofstringsSchema),
      registers: Type.Optional(ArrayofstringsSchema),
      text: Type.String(),
    },
    { additionalProperties: false },
  ),
  { minItems: 1, description: 'A list of written or spoken words' },
)

export type ArrayOfRelatedEntries = Static<typeof ArrayOfRelatedEntriesSchema>

export const CategorizedTextListSchema = Type.Array(
  Type.Object(
    {
      id: Type.Optional(Type.String({ description: 'The identifier of the word' })),
      text: Type.String({ description: 'A note text' }),
      type: Type.String({ description: 'The descriptive category of the text' }),
    },
    { additionalProperties: false },
  ),
  { minItems: 1, description: 'various types of notes that appear' },
)

export type CategorizedTextList = Static<typeof CategorizedTextListSchema>

export const CrossReferencesListSchema = Type.Array(
  Type.Object(
    {
      id: Type.String({ description: 'The word id of cooccurrence' }),
      text: Type.String({ description: 'The word of cooccurrence' }),
      type: Type.String({
        description:
          "The type of relation between the two words. Possible values are 'close match', 'related', 'see also', 'variant spelling', and 'abbreviation' in case of crossreferences, or 'pre', 'post' in case of collocates.",
      }),
    },
    { additionalProperties: false, description: 'cross references of a sense' },
  ),
  {
    minItems: 1,
    description:
      'A reference to another word that is closely related, might provide additional information about the subject, has a variant spelling or is an abbreviated form of it.',
  },
)

export type CrossReferencesList = Static<typeof CrossReferencesListSchema>

export const GrammaticalFeaturesListSchema = Type.Array(
  Type.Object({ text: Type.String(), type: Type.String() }, { additionalProperties: false }),
  {
    minItems: 1,
    description:
      "The different forms are correlated with meanings or functions which we text as 'features'",
  },
)

export type GrammaticalFeaturesList = Static<typeof GrammaticalFeaturesListSchema>

export const PronunciationsListSchema = Type.Array(
  Type.Object(
    {
      audioFile: Type.Optional(Type.String({ description: 'The URL of the sound file' })),
      dialects: Type.Optional(ArrayofstringsSchema),
      phoneticNotation: Type.Optional(
        Type.String({ description: 'The alphabetic system used to display the phonetic spelling' }),
      ),
      phoneticSpelling: Type.Optional(
        Type.String({
          description:
            'Phonetic spelling is the representation of vocal sounds which express pronunciations of words. It is a system of spelling in which each letter represents invariably the same spoken sound',
        }),
      ),
      regions: Type.Optional(ArrayofstringsSchema),
    },
    {
      additionalProperties: false,
      minProperties: 1,
      description: 'A grouping of pronunciation information',
    },
  ),
  { minItems: 1, description: 'A list of possible pronunciations of a word' },
)

export type PronunciationsList = Static<typeof PronunciationsListSchema>

export const TranslationsListSchema = Type.Array(
  Type.Object(
    {
      domains: Type.Optional(ArrayofstringsSchema),
      grammaticalFeatures: Type.Optional(GrammaticalFeaturesListSchema),
      language: Type.String({
        description: 'IANA language code specifying the language of the translation',
      }),
      notes: Type.Optional(CategorizedTextListSchema),
      regions: Type.Optional(ArrayofstringsSchema),
      registers: Type.Optional(ArrayofstringsSchema),
      text: Type.String(),
    },
    { additionalProperties: false },
  ),
  {
    minItems: 1,
    description:
      'A list of written or spoken rendering of the meaning of a word or text in another language(s)',
  },
)

export type TranslationsList = Static<typeof TranslationsListSchema>

export const ExamplesListSchema = Type.Array(
  Type.Object(
    {
      definitions: Type.Optional(ArrayofstringsSchema),
      domains: Type.Optional(ArrayofstringsSchema),
      notes: Type.Optional(CategorizedTextListSchema),
      regions: Type.Optional(ArrayofstringsSchema),
      registers: Type.Optional(ArrayofstringsSchema),
      senseIds: Type.Optional(ArrayofstringsSchema),
      text: Type.String(),
      translations: Type.Optional(TranslationsListSchema),
    },
    { additionalProperties: false },
  ),
  {
    minItems: 1,
    description: 'A list of written or spoken rendering of examples of use of a word or text',
  },
)

export type ExamplesList = Static<typeof ExamplesListSchema>

export const ThesaurusLinkSchema = Type.Object(
  {
    entry_id: Type.String({ description: 'identifier of a word' }),
    sense_id: Type.String({ description: 'identifier of a sense' }),
  },
  { description: 'Link to a sense of a specific entry in the thesaurus Dictionary' },
)

export type ThesaurusLink = Static<typeof ThesaurusLinkSchema>

export const VariantFormsListSchema = Type.Array(
  Type.Object(
    { regions: Type.Optional(ArrayofstringsSchema), text: Type.String() },
    { additionalProperties: false },
  ),
  {
    minItems: 1,
    description:
      "Various words that are used interchangeably depending on the context, e.g 'aluminium' and 'aluminum'",
  },
)

export type VariantFormsList = Static<typeof VariantFormsListSchema>

export const SenseSchema = Type.Cyclic(
  {
    SenseSchema: Type.Object(
      {
        crossReferenceMarkers: Type.Optional(ArrayofstringsSchema),
        crossReferences: Type.Optional(CrossReferencesListSchema),
        definitions: Type.Optional(ArrayofstringsSchema),
        domains: Type.Optional(ArrayofstringsSchema),
        examples: Type.Optional(ExamplesListSchema),
        id: Type.Optional(
          Type.String({
            description: 'The id of the sense that is required for the delete procedure',
          }),
        ),
        notes: Type.Optional(CategorizedTextListSchema),
        pronunciations: Type.Optional(PronunciationsListSchema),
        regions: Type.Optional(ArrayofstringsSchema),
        registers: Type.Optional(ArrayofstringsSchema),
        short_definitions: Type.Optional(ArrayofstringsSchema),
        subsenses: Type.Optional(
          Type.Array(Type.Ref('SenseSchema'), {
            minItems: 1,
            description: 'Ordered list of subsenses of a sense',
          }),
        ),
        thesaurusLinks: Type.Optional(
          Type.Array(ThesaurusLinkSchema, {
            minItems: 1,
            description: 'Ordered list of links to the Thesaurus Dictionary',
          }),
        ),
        translations: Type.Optional(TranslationsListSchema),
        variantForms: Type.Optional(VariantFormsListSchema),
      },
      {
        additionalProperties: false,
        minProperties: 1,
        description:
          'A lexical sense represents the lexical meaning of a lexical entry when interpreted as referring to the corresponding ontology element',
      },
    ),
  },
  'SenseSchema',
)

export type Sense = Static<typeof SenseSchema>

export const EntrySchema = Type.Object(
  {
    etymologies: Type.Optional(ArrayofstringsSchema),
    grammaticalFeatures: Type.Optional(GrammaticalFeaturesListSchema),
    homographNumber: Type.Optional(
      Type.String({
        description:
          'Identifies the homograph grouping. The last two digits identify different entries of the same homograph. The first one/two digits identify the homograph number.',
      }),
    ),
    notes: Type.Optional(CategorizedTextListSchema),
    pronunciations: Type.Optional(PronunciationsListSchema),
    senses: Type.Optional(
      Type.Array(SenseSchema, { minItems: 1, description: 'Complete list of senses' }),
    ),
    variantForms: Type.Optional(VariantFormsListSchema),
  },
  { additionalProperties: false, minProperties: 1 },
)

export type Entry = Static<typeof EntrySchema>

export const FiltersSchema = Type.Object(
  {
    metadata: Type.Optional(
      Type.Object({}, { description: 'Additional Information provided by OUP' }),
    ),
    results: Type.Optional(
      Type.Object(
        {
          entries: Type.Optional(ArrayofstringsSchema),
          inflections: Type.Optional(ArrayofstringsSchema),
          translations: Type.Optional(ArrayofstringsSchema),
          wordlist: Type.Optional(ArrayofstringsSchema),
        },
        {
          additionalProperties: false,
          minProperties: 1,
          description: 'A mapping of filters available per endpoints.',
        },
      ),
    ),
  },
  { description: 'Schema for the Filters endpoint.' },
)

export type Filters = Static<typeof FiltersSchema>

export const LexicalEntrySchema = Type.Object(
  {
    derivativeOf: Type.Optional(ArrayOfRelatedEntriesSchema),
    derivatives: Type.Optional(ArrayOfRelatedEntriesSchema),
    entries: Type.Optional(Type.Array(EntrySchema, { minItems: 1 })),
    grammaticalFeatures: Type.Optional(GrammaticalFeaturesListSchema),
    language: Type.String({ description: 'IANA language code' }),
    lexicalCategory: Type.String({
      description:
        'A linguistic category of words (or more precisely lexical items), generally defined by the syntactic or morphological behaviour of the lexical item in question, such as noun or verb',
    }),
    notes: Type.Optional(CategorizedTextListSchema),
    pronunciations: Type.Optional(PronunciationsListSchema),
    text: Type.String({ description: 'A given written or spoken realisation of a an entry.' }),
    variantForms: Type.Optional(VariantFormsListSchema),
  },
  {
    additionalProperties: false,
    description: 'Description of an entry for a particular part of speech',
  },
)

export type LexicalEntry = Static<typeof LexicalEntrySchema>

export const HeadwordEntrySchema = Type.Object(
  {
    id: Type.String({ description: 'The identifier of a word' }),
    language: Type.String({ description: 'IANA language code' }),
    lexicalEntries: Type.Array(LexicalEntrySchema, {
      minItems: 1,
      description:
        'A grouping of various senses in a specific language, and a lexical category that relates to a word',
    }),
    pronunciations: Type.Optional(PronunciationsListSchema),
    type: Type.Optional(
      Type.String({
        description: "The json object type. Could be 'headword', 'inflection' or 'phrase'",
      }),
    ),
    word: Type.String({
      description: 'A given written or spoken realisation of a an entry, lowercased.',
    }),
  },
  { additionalProperties: false, description: 'Description of a word' },
)

export type HeadwordEntry = Static<typeof HeadwordEntrySchema>

export const InflectionsListSchema = Type.Array(
  Type.Object(
    { id: Type.String({ description: 'The identifier of the word' }), text: Type.String() },
    { additionalProperties: false },
  ),
  {
    minItems: 1,
    description:
      'A grouping of the modifications of a word to express different grammatical categories',
  },
)

export type InflectionsList = Static<typeof InflectionsListSchema>

export const LemmatronLexicalEntrySchema = Type.Object(
  {
    grammaticalFeatures: Type.Optional(GrammaticalFeaturesListSchema),
    inflectionOf: InflectionsListSchema,
    language: Type.String({ description: 'IANA language code' }),
    lexicalCategory: Type.String({
      description:
        'A linguistic category of words (or more precisely lexical items), generally defined by the syntactic or morphological behaviour of the lexical item in question, such as noun or verb',
    }),
    text: Type.String({ description: 'A given written or spoken realisation of a an entry.' }),
  },
  {
    additionalProperties: false,
    description: 'Description of an entry for a particular part of speech and grammatical features',
  },
)

export type LemmatronLexicalEntry = Static<typeof LemmatronLexicalEntrySchema>

export const HeadwordLemmatronSchema = Type.Object(
  {
    id: Type.String({ description: 'The identifier of a word' }),
    language: Type.String({ description: 'IANA language code' }),
    lexicalEntries: Type.Array(LemmatronLexicalEntrySchema, {
      minItems: 1,
      description:
        'A grouping of various senses in a specific language, and a lexical category that relates to a word',
    }),
    type: Type.Optional(
      Type.String({
        description: "The json object type. Could be 'headword', 'inflection' or 'phrase'",
      }),
    ),
    word: Type.String({
      description: 'A given written or spoken realisation of a an entry, lowercased.',
    }),
  },
  { additionalProperties: false, description: 'Description of an inflected form of a word' },
)

export type HeadwordLemmatron = Static<typeof HeadwordLemmatronSchema>

export const SynonymsAntonymsSchema = Type.Array(
  Type.Object(
    {
      domains: Type.Optional(ArrayofstringsSchema),
      id: Type.String(),
      language: Type.Optional(Type.String()),
      regions: Type.Optional(ArrayofstringsSchema),
      registers: Type.Optional(ArrayofstringsSchema),
      text: Type.String(),
    },
    { additionalProperties: false },
  ),
  { minItems: 1 },
)

export type SynonymsAntonyms = Static<typeof SynonymsAntonymsSchema>

export const ThesaurusSenseSchema = Type.Cyclic(
  {
    ThesaurusSenseSchema: Type.Object(
      {
        antonyms: Type.Optional(SynonymsAntonymsSchema),
        domains: Type.Optional(ArrayofstringsSchema),
        examples: Type.Optional(ExamplesListSchema),
        id: Type.Optional(
          Type.String({
            description: 'The id of the sense that is required for the delete procedure',
          }),
        ),
        regions: Type.Optional(ArrayofstringsSchema),
        registers: Type.Optional(ArrayofstringsSchema),
        subsenses: Type.Optional(
          Type.Array(Type.Ref('ThesaurusSenseSchema'), {
            minItems: 1,
            description: 'subsenses of word',
          }),
        ),
        synonyms: Type.Optional(SynonymsAntonymsSchema),
      },
      {
        additionalProperties: false,
        minProperties: 1,
        description:
          'A lexical sense represents the lexical meaning of a lexical entry when interpreted as referring to the corresponding ontology element',
      },
    ),
  },
  'ThesaurusSenseSchema',
)

export type ThesaurusSense = Static<typeof ThesaurusSenseSchema>

export const ThesaurusEntrySchema = Type.Object(
  {
    homographNumber: Type.Optional(
      Type.String({
        description:
          'Identifies the homograph grouping. The last two digits identify different entries of the same homograph. The first one/two digits identify the homograph number.',
      }),
    ),
    senses: Type.Optional(
      Type.Array(ThesaurusSenseSchema, { minItems: 1, description: 'Complete list of senses' }),
    ),
    variantForms: Type.Optional(VariantFormsListSchema),
  },
  { additionalProperties: false, minProperties: 1 },
)

export type ThesaurusEntry = Static<typeof ThesaurusEntrySchema>

export const ThesaurusLexicalEntrySchema = Type.Object(
  {
    entries: Type.Optional(Type.Array(ThesaurusEntrySchema, { minItems: 1 })),
    language: Type.String({ description: 'IANA language code' }),
    lexicalCategory: Type.String({
      description:
        'A linguistic category of words (or more precisely lexical items), generally defined by the syntactic or morphological behaviour of the lexical item in question, such as noun or verb',
    }),
    text: Type.String({ description: 'A given written or spoken realisation of a an entry.' }),
    variantForms: Type.Optional(VariantFormsListSchema),
  },
  {
    additionalProperties: false,
    description: 'Description of an entry for a particular part of speech',
  },
)

export type ThesaurusLexicalEntry = Static<typeof ThesaurusLexicalEntrySchema>

export const HeadwordThesaurusSchema = Type.Object(
  {
    id: Type.String({ description: 'The identifier of a word' }),
    language: Type.String({ description: 'IANA language code' }),
    lexicalEntries: Type.Array(ThesaurusLexicalEntrySchema, {
      minItems: 1,
      description:
        'A grouping of various senses in a specific language, and a lexical category that relates to a word',
    }),
    type: Type.Optional(
      Type.String({
        description: "The json object type. Could be 'headword', 'inflection' or 'phrase'",
      }),
    ),
    word: Type.String({
      description: 'A given written or spoken realisation of a an entry, lowercased.',
    }),
  },
  { additionalProperties: false, description: 'description of thesaurus information of a word' },
)

export type HeadwordThesaurus = Static<typeof HeadwordThesaurusSchema>

export const LanguagesSchema = Type.Object(
  {
    metadata: Type.Optional(
      Type.Object({}, { description: 'Additional Information provided by OUP' }),
    ),
    results: Type.Optional(
      Type.Array(
        Type.Object(
          {
            region: Type.Optional(Type.String({ description: 'Name of region.' })),
            source: Type.Optional(Type.String({ description: 'Name of source dictionary.' })),
            sourceLanguage: Type.Optional(
              Type.Object(
                {
                  id: Type.Optional(Type.String({ description: 'IANA language code' })),
                  language: Type.Optional(Type.String({ description: 'Language label.' })),
                },
                { description: 'Source language of the results' },
              ),
            ),
            targetLanguage: Type.Optional(
              Type.Object(
                {
                  id: Type.Optional(Type.String({ description: 'IANA language code' })),
                  language: Type.Optional(Type.String({ description: 'Language label.' })),
                },
                { description: 'Translation language of the results' },
              ),
            ),
            type: Type.Optional(
              Type.Union([Type.Literal('monolingual'), Type.Literal('bilingual')], {
                description: 'whether monolingual or bilingual.',
              }),
            ),
          },
          { additionalProperties: false, minProperties: 1 },
        ),
        { minItems: 1, description: 'A list of languages available.' },
      ),
    ),
  },
  { description: 'Schema for the languages endpoint.' },
)

export type Languages = Static<typeof LanguagesSchema>

export const LemmatronSchema = Type.Object(
  {
    metadata: Type.Optional(
      Type.Object({}, { description: 'Additional Information provided by OUP' }),
    ),
    results: Type.Optional(
      Type.Array(HeadwordLemmatronSchema, {
        minItems: 1,
        description: 'A list of inflections matching a given word',
      }),
    ),
  },
  { description: 'Schema for the inflections endpoint.' },
)

export type Lemmatron = Static<typeof LemmatronSchema>

export const NgramsResultSchema = Type.Object(
  {
    metadata: Type.Optional(
      Type.Object({}, { description: 'Additional Information provided by OUP' }),
    ),
    results: Type.Optional(
      Type.Array(
        Type.Object(
          {
            frequency: Type.Integer({
              description:
                'The number of times the ngram (a sequence of n words) appears in the corpus',
            }),
            tokens: Type.Array(Type.String(), { minItems: 1, description: 'A list of tokens' }),
          },
          { description: 'Ngrams matching the given options' },
        ),
        { minItems: 0, description: 'A list of found ngrams along with their frequencies' },
      ),
    ),
  },
  { description: 'Schema for corpus ngrams.' },
)

export type NgramsResult = Static<typeof NgramsResultSchema>

export const RegionsSchema = Type.Object(
  {
    metadata: Type.Optional(
      Type.Object({}, { description: 'Additional Information provided by OUP' }),
    ),
    results: Type.Optional(
      Type.Record(Type.String(), ArrayofstringsSchema, {
        description: 'A mapping of regions available.',
      }),
    ),
  },
  { description: 'Schema for region endpoint.' },
)

export type Regions = Static<typeof RegionsSchema>

export const RetrieveEntrySchema = Type.Object(
  {
    metadata: Type.Optional(
      Type.Object({}, { description: 'Additional Information provided by OUP' }),
    ),
    results: Type.Optional(
      Type.Array(HeadwordEntrySchema, {
        minItems: 1,
        description: 'A list of entries and all the data related to them',
      }),
    ),
  },
  { description: "Schema for the 'entries' endpoints" },
)

export type RetrieveEntry = Static<typeof RetrieveEntrySchema>

export const SentencesLexicalEntrySchema = Type.Object(
  {
    grammaticalFeatures: Type.Optional(GrammaticalFeaturesListSchema),
    language: Type.String({ description: 'IANA language code' }),
    lexicalCategory: Type.Optional(
      Type.String({
        description:
          'A linguistic category of words (or more precisely lexical items), generally defined by the syntactic or morphological behaviour of the lexical item in question, such as noun or verb',
      }),
    ),
    sentences: ExamplesListSchema,
    text: Type.String({ description: 'A given written or spoken realisation of a an entry.' }),
  },
  {
    additionalProperties: false,
    description: 'Description of an entry for a particular part of speech',
  },
)

export type SentencesLexicalEntry = Static<typeof SentencesLexicalEntrySchema>

export const SentencesEntrySchema = Type.Object(
  {
    id: Type.String({ description: 'The identifier of a word' }),
    language: Type.String({ description: 'IANA language code' }),
    lexicalEntries: Type.Array(SentencesLexicalEntrySchema, {
      minItems: 1,
      description:
        'A grouping of various senses in a specific language, and a lexical category that relates to a word',
    }),
    type: Type.Optional(
      Type.String({
        description: "The json object type. Could be 'headword', 'inflection' or 'phrase'",
      }),
    ),
    word: Type.String({
      description: 'A given written or spoken realisation of a an entry, lowercased.',
    }),
  },
  { additionalProperties: false, description: 'Description of a word' },
)

export type SentencesEntry = Static<typeof SentencesEntrySchema>

export const SentencesResultsSchema = Type.Object(
  {
    metadata: Type.Optional(
      Type.Object({}, { description: 'Additional Information provided by OUP' }),
    ),
    results: Type.Optional(
      Type.Array(SentencesEntrySchema, {
        minItems: 1,
        description: 'A list of entries and all the data related to them',
      }),
    ),
  },
  { description: "Schema for the 'sentences' endpoint" },
)

export type SentencesResults = Static<typeof SentencesResultsSchema>

export const StatsWordResultSchema = Type.Object(
  {
    metadata: Type.Optional(
      Type.Object({}, { description: 'Additional Information provided by OUP' }),
    ),
    result: Type.Optional(
      Type.Object(
        {
          frequency: Type.Integer({
            description: 'The number of times a word appears in the entire corpus',
          }),
          lemma: Type.Optional(
            Type.String({
              description:
                'A lemma of the word (e.g., wordforms "lay", "laid" and "laying" have all lemma "lay")',
            }),
          ),
          lexicalCategory: Type.Optional(
            Type.String({ description: "A lexical category such as 'verb' or 'noun'" }),
          ),
          matchCount: Type.Integer({
            description:
              'The number of database records that matched the query params (stated frequency is the sum of the individual frequencies)',
          }),
          normalizedFrequency: Type.Integer({
            description: 'The number of times a word appears on average in 1 million words',
          }),
          trueCase: Type.Optional(
            Type.String({
              description:
                'A given written realisation of a an entry (e.g., "lay") usually lower case',
            }),
          ),
          wordform: Type.Optional(
            Type.String({
              description:
                'A given written realisation of a an entry (e.g., "Lay") preserving case',
            }),
          ),
        },
        { description: 'Frequency information for a given entity' },
      ),
    ),
  },
  {
    description:
      'Schema for lexi-stats results for a word/trueCase/lemma/lexicalCategory returned as a frequency',
  },
)

export type StatsWordResult = Static<typeof StatsWordResultSchema>

export const StatsWordResultListSchema = Type.Object(
  {
    metadata: Type.Optional(
      Type.Object({}, { description: 'Additional Information provided by OUP' }),
    ),
    results: Type.Optional(
      Type.Array(
        Type.Object(
          {
            frequency: Type.Integer({
              description: 'The number of times a word appears in the entire corpus',
            }),
            lemma: Type.String({ description: 'A lemma of the word.' }),
            lexicalCategory: Type.String({
              description: "A lexical category such as 'verb' or 'noun'",
            }),
            normalizedFrequency: Type.Integer({
              description: 'The number of times a word appears on average in 1 million words',
            }),
            trueCase: Type.String({
              description:
                'A given written realisation of a an entry (e.g., "lay") usually lower case',
            }),
            wordform: Type.String({
              description:
                'A given written realisation of a an entry (e.g., "lay") preserving case',
            }),
          },
          { description: 'Statistical information about a word' },
        ),
        { minItems: 0, description: 'A list of found words along with their frequencies' },
      ),
    ),
  },
  {
    description:
      'Schema for lexi-stats results for a word/trueCase/lemma/lexicalCategory returned as a list of frequencies per wordform-trueCase-lemma-lexicalCategory entry.',
  },
)

export type StatsWordResultList = Static<typeof StatsWordResultListSchema>

export const ThesaurusSchema = Type.Object(
  {
    metadata: Type.Optional(
      Type.Object({}, { description: 'Additional Information provided by OUP' }),
    ),
    results: Type.Optional(
      Type.Array(HeadwordThesaurusSchema, {
        minItems: 1,
        description: 'A list of found synonyms or antonyms',
      }),
    ),
  },
  { description: 'Schema for thesaurus endpoint' },
)

export type Thesaurus = Static<typeof ThesaurusSchema>

export const UtilityLabelsSchema = Type.Object(
  {
    metadata: Type.Optional(
      Type.Object({}, { description: 'Additional Information provided by OUP' }),
    ),
    results: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Object(
          { en: Type.Optional(Type.String({ description: 'Label in English' })) },
          {
            description:
              'the list of labels for an object. Every object can be a lexical category, or a register, or a domain.',
          },
        ),
        { description: 'Mapping of labels available.' },
      ),
    ),
  },
  { description: 'Schema for lexicalcategories, registers utility endpoints.' },
)

export type UtilityLabels = Static<typeof UtilityLabelsSchema>

export const WordlistSchema = Type.Object(
  {
    metadata: Type.Optional(
      Type.Object({}, { description: 'Additional Information provided by OUP' }),
    ),
    results: Type.Optional(
      Type.Array(
        Type.Object(
          {
            id: Type.String({ description: 'The identifier of a word' }),
            matchString: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            matchType: Type.Optional(Type.String()),
            region: Type.Optional(Type.String({ description: 'Name of region.' })),
            word: Type.String({
              description: 'A given written or spoken realisation of a an entry, lowercased.',
            }),
          },
          { description: 'Description of found word' },
        ),
        { minItems: 0, description: 'A list of found words' },
      ),
    ),
  },
  { description: 'Schema for wordlist endpoint.' },
)

export type Wordlist = Static<typeof WordlistSchema>

export const AppIdParamsSchema = Type.Optional(Type.String({ default: '5037d509' }))
export const AppKeyParamsSchema = Type.Optional(
  Type.String({ default: '4dc1aebaa63721f0f8e79a55e2514bc7' }),
)
export const EntriesWordIdParamsSchema = Type.Optional(Type.String({ default: 'ace' }))
export const KeyValFiltersParamsSchema = Type.Optional(
  Type.String({ default: 'grammaticalFeatures=singular,past;lexicalCategory=noun' }),
)
export const MonolingualLemmatronSourceLangParamsSchema = Type.Union([
  Type.Literal('en'),
  Type.Literal('es'),
  Type.Literal('hi'),
  Type.Literal('nso'),
  Type.Literal('tn'),
  Type.Literal('zu'),
  Type.Literal('de'),
  Type.Literal('pt'),
])
export const MonolingualSourceLangParamsSchema = Type.Union([
  Type.Literal('en'),
  Type.Literal('es'),
  Type.Literal('lv'),
  Type.Literal('hi'),
  Type.Literal('sw'),
  Type.Literal('ta'),
  Type.Literal('gu'),
  Type.Literal('fr'),
])
export const MonolingualWordlistSourceLangParamsSchema = Type.Union([
  Type.Literal('en'),
  Type.Literal('es'),
  Type.Literal('hi'),
  Type.Literal('lv'),
  Type.Literal('sw'),
  Type.Literal('ta'),
  Type.Literal('gu'),
])
export const ThesaurusSourceLangParamsSchema = Type.Literal('en')
