import { t } from 'elysia'

export const ArrayofstringsSchema = t.Array(t.String())

export const ArrayOfRelatedEntriesSchema = t.Array(
  t.Object(
    {
      domains: t.Optional(ArrayofstringsSchema),
      id: t.String({ description: 'The identifier of the word' }),
      language: t.Optional(
        t.String({ description: 'IANA language code specifying the language of the word' }),
      ),
      regions: t.Optional(ArrayofstringsSchema),
      registers: t.Optional(ArrayofstringsSchema),
      text: t.String(),
    },
    { additionalProperties: false },
  ),
  { minItems: 1, description: 'A list of written or spoken words' },
)

export const CategorizedTextListSchema = t.Array(
  t.Object(
    {
      id: t.Optional(t.String({ description: 'The identifier of the word' })),
      text: t.String({ description: 'A note text' }),
      type: t.String({ description: 'The descriptive category of the text' }),
    },
    { additionalProperties: false },
  ),
  { minItems: 1, description: 'various types of notes that appear' },
)

export const CrossReferencesListSchema = t.Array(
  t.Object(
    {
      id: t.String({ description: 'The word id of cooccurrence' }),
      text: t.String({ description: 'The word of cooccurrence' }),
      type: t.String({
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

export const GrammaticalFeaturesListSchema = t.Array(
  t.Object({ text: t.String(), type: t.String() }, { additionalProperties: false }),
  {
    minItems: 1,
    description:
      "The different forms are correlated with meanings or functions which we text as 'features'",
  },
)

export const PronunciationsListSchema = t.Array(
  t.Object(
    {
      audioFile: t.Optional(t.String({ description: 'The URL of the sound file' })),
      dialects: t.Optional(ArrayofstringsSchema),
      phoneticNotation: t.Optional(
        t.String({ description: 'The alphabetic system used to display the phonetic spelling' }),
      ),
      phoneticSpelling: t.Optional(
        t.String({
          description:
            'Phonetic spelling is the representation of vocal sounds which express pronunciations of words. It is a system of spelling in which each letter represents invariably the same spoken sound',
        }),
      ),
      regions: t.Optional(ArrayofstringsSchema),
    },
    {
      minProperties: 1,
      additionalProperties: false,
      description: 'A grouping of pronunciation information',
    },
  ),
  { minItems: 1, description: 'A list of possible pronunciations of a word' },
)

export const TranslationsListSchema = t.Array(
  t.Object(
    {
      domains: t.Optional(ArrayofstringsSchema),
      grammaticalFeatures: t.Optional(GrammaticalFeaturesListSchema),
      language: t.String({
        description: 'IANA language code specifying the language of the translation',
      }),
      notes: t.Optional(CategorizedTextListSchema),
      regions: t.Optional(ArrayofstringsSchema),
      registers: t.Optional(ArrayofstringsSchema),
      text: t.String(),
    },
    { additionalProperties: false },
  ),
  {
    minItems: 1,
    description:
      'A list of written or spoken rendering of the meaning of a word or text in another language(s)',
  },
)

export const ExamplesListSchema = t.Array(
  t.Object(
    {
      definitions: t.Optional(ArrayofstringsSchema),
      domains: t.Optional(ArrayofstringsSchema),
      notes: t.Optional(CategorizedTextListSchema),
      regions: t.Optional(ArrayofstringsSchema),
      registers: t.Optional(ArrayofstringsSchema),
      senseIds: t.Optional(ArrayofstringsSchema),
      text: t.String(),
      translations: t.Optional(TranslationsListSchema),
    },
    { additionalProperties: false },
  ),
  {
    minItems: 1,
    description: 'A list of written or spoken rendering of examples of use of a word or text',
  },
)

export const ThesaurusLinkSchema = t.Object(
  {
    entry_id: t.String({ description: 'identifier of a word' }),
    sense_id: t.String({ description: 'identifier of a sense' }),
  },
  { description: 'Link to a sense of a specific entry in the thesaurus Dictionary' },
)

export const VariantFormsListSchema = t.Array(
  t.Object(
    { regions: t.Optional(ArrayofstringsSchema), text: t.String() },
    { additionalProperties: false },
  ),
  {
    minItems: 1,
    description:
      "Various words that are used interchangeably depending on the context, e.g 'aluminium' and 'aluminum'",
  },
)

export const SenseSchema = t.Recursive((Self) =>
  t.Object(
    {
      crossReferenceMarkers: t.Optional(ArrayofstringsSchema),
      crossReferences: t.Optional(CrossReferencesListSchema),
      definitions: t.Optional(ArrayofstringsSchema),
      domains: t.Optional(ArrayofstringsSchema),
      examples: t.Optional(ExamplesListSchema),
      id: t.Optional(
        t.String({ description: 'The id of the sense that is required for the delete procedure' }),
      ),
      notes: t.Optional(CategorizedTextListSchema),
      pronunciations: t.Optional(PronunciationsListSchema),
      regions: t.Optional(ArrayofstringsSchema),
      registers: t.Optional(ArrayofstringsSchema),
      short_definitions: t.Optional(ArrayofstringsSchema),
      subsenses: t.Optional(
        t.Array(Self, { minItems: 1, description: 'Ordered list of subsenses of a sense' }),
      ),
      thesaurusLinks: t.Optional(
        t.Array(ThesaurusLinkSchema, {
          minItems: 1,
          description: 'Ordered list of links to the Thesaurus Dictionary',
        }),
      ),
      translations: t.Optional(TranslationsListSchema),
      variantForms: t.Optional(VariantFormsListSchema),
    },
    {
      minProperties: 1,
      additionalProperties: false,
      description:
        'A lexical sense represents the lexical meaning of a lexical entry when interpreted as referring to the corresponding ontology element',
    },
  ),
)

export const EntrySchema = t.Object(
  {
    etymologies: t.Optional(ArrayofstringsSchema),
    grammaticalFeatures: t.Optional(GrammaticalFeaturesListSchema),
    homographNumber: t.Optional(
      t.String({
        description:
          'Identifies the homograph grouping. The last two digits identify different entries of the same homograph. The first one/two digits identify the homograph number.',
      }),
    ),
    notes: t.Optional(CategorizedTextListSchema),
    pronunciations: t.Optional(PronunciationsListSchema),
    senses: t.Optional(
      t.Array(SenseSchema, { minItems: 1, description: 'Complete list of senses' }),
    ),
    variantForms: t.Optional(VariantFormsListSchema),
  },
  { minProperties: 1, additionalProperties: false },
)

export const FiltersSchema = t.Object(
  {
    metadata: t.Optional(t.Object({}, { description: 'Additional Information provided by OUP' })),
    results: t.Optional(
      t.Object(
        {
          entries: t.Optional(ArrayofstringsSchema),
          inflections: t.Optional(ArrayofstringsSchema),
          translations: t.Optional(ArrayofstringsSchema),
          wordlist: t.Optional(ArrayofstringsSchema),
        },
        {
          minProperties: 1,
          additionalProperties: false,
          description: 'A mapping of filters available per endpoints.',
        },
      ),
    ),
  },
  { description: 'Schema for the Filters endpoint.' },
)

export const LexicalEntrySchema = t.Object(
  {
    derivativeOf: t.Optional(ArrayOfRelatedEntriesSchema),
    derivatives: t.Optional(ArrayOfRelatedEntriesSchema),
    entries: t.Optional(t.Array(EntrySchema, { minItems: 1 })),
    grammaticalFeatures: t.Optional(GrammaticalFeaturesListSchema),
    language: t.String({ description: 'IANA language code' }),
    lexicalCategory: t.String({
      description:
        'A linguistic category of words (or more precisely lexical items), generally defined by the syntactic or morphological behaviour of the lexical item in question, such as noun or verb',
    }),
    notes: t.Optional(CategorizedTextListSchema),
    pronunciations: t.Optional(PronunciationsListSchema),
    text: t.String({ description: 'A given written or spoken realisation of a an entry.' }),
    variantForms: t.Optional(VariantFormsListSchema),
  },
  {
    additionalProperties: false,
    description: 'Description of an entry for a particular part of speech',
  },
)

export const HeadwordEntrySchema = t.Object(
  {
    id: t.String({ description: 'The identifier of a word' }),
    language: t.String({ description: 'IANA language code' }),
    lexicalEntries: t.Array(LexicalEntrySchema, {
      minItems: 1,
      description:
        'A grouping of various senses in a specific language, and a lexical category that relates to a word',
    }),
    pronunciations: t.Optional(PronunciationsListSchema),
    type: t.Optional(
      t.String({
        description: "The json object type. Could be 'headword', 'inflection' or 'phrase'",
      }),
    ),
    word: t.String({
      description: 'A given written or spoken realisation of a an entry, lowercased.',
    }),
  },
  { additionalProperties: false, description: 'Description of a word' },
)

export const InflectionsListSchema = t.Array(
  t.Object(
    { id: t.String({ description: 'The identifier of the word' }), text: t.String() },
    { additionalProperties: false },
  ),
  {
    minItems: 1,
    description:
      'A grouping of the modifications of a word to express different grammatical categories',
  },
)

export const LemmatronLexicalEntrySchema = t.Object(
  {
    grammaticalFeatures: t.Optional(GrammaticalFeaturesListSchema),
    inflectionOf: InflectionsListSchema,
    language: t.String({ description: 'IANA language code' }),
    lexicalCategory: t.String({
      description:
        'A linguistic category of words (or more precisely lexical items), generally defined by the syntactic or morphological behaviour of the lexical item in question, such as noun or verb',
    }),
    text: t.String({ description: 'A given written or spoken realisation of a an entry.' }),
  },
  {
    additionalProperties: false,
    description: 'Description of an entry for a particular part of speech and grammatical features',
  },
)

export const HeadwordLemmatronSchema = t.Object(
  {
    id: t.String({ description: 'The identifier of a word' }),
    language: t.String({ description: 'IANA language code' }),
    lexicalEntries: t.Array(LemmatronLexicalEntrySchema, {
      minItems: 1,
      description:
        'A grouping of various senses in a specific language, and a lexical category that relates to a word',
    }),
    type: t.Optional(
      t.String({
        description: "The json object type. Could be 'headword', 'inflection' or 'phrase'",
      }),
    ),
    word: t.String({
      description: 'A given written or spoken realisation of a an entry, lowercased.',
    }),
  },
  { additionalProperties: false, description: 'Description of an inflected form of a word' },
)

export const SynonymsAntonymsSchema = t.Array(
  t.Object(
    {
      domains: t.Optional(ArrayofstringsSchema),
      id: t.String(),
      language: t.Optional(t.String()),
      regions: t.Optional(ArrayofstringsSchema),
      registers: t.Optional(ArrayofstringsSchema),
      text: t.String(),
    },
    { additionalProperties: false },
  ),
  { minItems: 1 },
)

export const ThesaurusSenseSchema = t.Recursive((Self) =>
  t.Object(
    {
      antonyms: t.Optional(SynonymsAntonymsSchema),
      domains: t.Optional(ArrayofstringsSchema),
      examples: t.Optional(ExamplesListSchema),
      id: t.Optional(
        t.String({ description: 'The id of the sense that is required for the delete procedure' }),
      ),
      regions: t.Optional(ArrayofstringsSchema),
      registers: t.Optional(ArrayofstringsSchema),
      subsenses: t.Optional(t.Array(Self, { minItems: 1, description: 'subsenses of word' })),
      synonyms: t.Optional(SynonymsAntonymsSchema),
    },
    {
      minProperties: 1,
      additionalProperties: false,
      description:
        'A lexical sense represents the lexical meaning of a lexical entry when interpreted as referring to the corresponding ontology element',
    },
  ),
)

export const ThesaurusEntrySchema = t.Object(
  {
    homographNumber: t.Optional(
      t.String({
        description:
          'Identifies the homograph grouping. The last two digits identify different entries of the same homograph. The first one/two digits identify the homograph number.',
      }),
    ),
    senses: t.Optional(
      t.Array(ThesaurusSenseSchema, { minItems: 1, description: 'Complete list of senses' }),
    ),
    variantForms: t.Optional(VariantFormsListSchema),
  },
  { minProperties: 1, additionalProperties: false },
)

export const ThesaurusLexicalEntrySchema = t.Object(
  {
    entries: t.Optional(t.Array(ThesaurusEntrySchema, { minItems: 1 })),
    language: t.String({ description: 'IANA language code' }),
    lexicalCategory: t.String({
      description:
        'A linguistic category of words (or more precisely lexical items), generally defined by the syntactic or morphological behaviour of the lexical item in question, such as noun or verb',
    }),
    text: t.String({ description: 'A given written or spoken realisation of a an entry.' }),
    variantForms: t.Optional(VariantFormsListSchema),
  },
  {
    additionalProperties: false,
    description: 'Description of an entry for a particular part of speech',
  },
)

export const HeadwordThesaurusSchema = t.Object(
  {
    id: t.String({ description: 'The identifier of a word' }),
    language: t.String({ description: 'IANA language code' }),
    lexicalEntries: t.Array(ThesaurusLexicalEntrySchema, {
      minItems: 1,
      description:
        'A grouping of various senses in a specific language, and a lexical category that relates to a word',
    }),
    type: t.Optional(
      t.String({
        description: "The json object type. Could be 'headword', 'inflection' or 'phrase'",
      }),
    ),
    word: t.String({
      description: 'A given written or spoken realisation of a an entry, lowercased.',
    }),
  },
  { additionalProperties: false, description: 'description of thesaurus information of a word' },
)

export const LanguagesSchema = t.Object(
  {
    metadata: t.Optional(t.Object({}, { description: 'Additional Information provided by OUP' })),
    results: t.Optional(
      t.Array(
        t.Object(
          {
            region: t.Optional(t.String({ description: 'Name of region.' })),
            source: t.Optional(t.String({ description: 'Name of source dictionary.' })),
            sourceLanguage: t.Optional(
              t.Object(
                {
                  id: t.Optional(t.String({ description: 'IANA language code' })),
                  language: t.Optional(t.String({ description: 'Language label.' })),
                },
                { description: 'Source language of the results' },
              ),
            ),
            targetLanguage: t.Optional(
              t.Object(
                {
                  id: t.Optional(t.String({ description: 'IANA language code' })),
                  language: t.Optional(t.String({ description: 'Language label.' })),
                },
                { description: 'Translation language of the results' },
              ),
            ),
            type: t.Optional(
              t.UnionEnum(['monolingual', 'bilingual'], {
                description: 'whether monolingual or bilingual.',
                default: undefined,
              }),
            ),
          },
          { minProperties: 1, additionalProperties: false },
        ),
        { minItems: 1, description: 'A list of languages available.' },
      ),
    ),
  },
  { description: 'Schema for the languages endpoint.' },
)

export const LemmatronSchema = t.Object(
  {
    metadata: t.Optional(t.Object({}, { description: 'Additional Information provided by OUP' })),
    results: t.Optional(
      t.Array(HeadwordLemmatronSchema, {
        minItems: 1,
        description: 'A list of inflections matching a given word',
      }),
    ),
  },
  { description: 'Schema for the inflections endpoint.' },
)

export const NgramsResultSchema = t.Object(
  {
    metadata: t.Optional(t.Object({}, { description: 'Additional Information provided by OUP' })),
    results: t.Optional(
      t.Array(
        t.Object(
          {
            frequency: t.Integer({
              maximum: 9007199254740991,
              description:
                'The number of times the ngram (a sequence of n words) appears in the corpus',
            }),
            tokens: t.Array(t.String(), { minItems: 1, description: 'A list of tokens' }),
          },
          { description: 'Ngrams matching the given options' },
        ),
        { minItems: 0, description: 'A list of found ngrams along with their frequencies' },
      ),
    ),
  },
  { description: 'Schema for corpus ngrams.' },
)

export const RegionsSchema = t.Object(
  {
    metadata: t.Optional(t.Object({}, { description: 'Additional Information provided by OUP' })),
    results: t.Optional(
      t.Record(t.String(), ArrayofstringsSchema, {
        description: 'A mapping of regions available.',
      }),
    ),
  },
  { description: 'Schema for region endpoint.' },
)

export const RetrieveEntrySchema = t.Object(
  {
    metadata: t.Optional(t.Object({}, { description: 'Additional Information provided by OUP' })),
    results: t.Optional(
      t.Array(HeadwordEntrySchema, {
        minItems: 1,
        description: 'A list of entries and all the data related to them',
      }),
    ),
  },
  { description: "Schema for the 'entries' endpoints" },
)

export const SentencesLexicalEntrySchema = t.Object(
  {
    grammaticalFeatures: t.Optional(GrammaticalFeaturesListSchema),
    language: t.String({ description: 'IANA language code' }),
    lexicalCategory: t.Optional(
      t.String({
        description:
          'A linguistic category of words (or more precisely lexical items), generally defined by the syntactic or morphological behaviour of the lexical item in question, such as noun or verb',
      }),
    ),
    sentences: ExamplesListSchema,
    text: t.String({ description: 'A given written or spoken realisation of a an entry.' }),
  },
  {
    additionalProperties: false,
    description: 'Description of an entry for a particular part of speech',
  },
)

export const SentencesEntrySchema = t.Object(
  {
    id: t.String({ description: 'The identifier of a word' }),
    language: t.String({ description: 'IANA language code' }),
    lexicalEntries: t.Array(SentencesLexicalEntrySchema, {
      minItems: 1,
      description:
        'A grouping of various senses in a specific language, and a lexical category that relates to a word',
    }),
    type: t.Optional(
      t.String({
        description: "The json object type. Could be 'headword', 'inflection' or 'phrase'",
      }),
    ),
    word: t.String({
      description: 'A given written or spoken realisation of a an entry, lowercased.',
    }),
  },
  { additionalProperties: false, description: 'Description of a word' },
)

export const SentencesResultsSchema = t.Object(
  {
    metadata: t.Optional(t.Object({}, { description: 'Additional Information provided by OUP' })),
    results: t.Optional(
      t.Array(SentencesEntrySchema, {
        minItems: 1,
        description: 'A list of entries and all the data related to them',
      }),
    ),
  },
  { description: "Schema for the 'sentences' endpoint" },
)

export const StatsWordResultSchema = t.Object(
  {
    metadata: t.Optional(t.Object({}, { description: 'Additional Information provided by OUP' })),
    result: t.Optional(
      t.Object(
        {
          frequency: t.Integer({
            maximum: 9007199254740991,
            description: 'The number of times a word appears in the entire corpus',
          }),
          lemma: t.Optional(
            t.String({
              description:
                'A lemma of the word (e.g., wordforms "lay", "laid" and "laying" have all lemma "lay")',
            }),
          ),
          lexicalCategory: t.Optional(
            t.String({ description: "A lexical category such as 'verb' or 'noun'" }),
          ),
          matchCount: t.Integer({
            maximum: 9007199254740991,
            description:
              'The number of database records that matched the query params (stated frequency is the sum of the individual frequencies)',
          }),
          normalizedFrequency: t.Integer({
            maximum: 9007199254740991,
            description: 'The number of times a word appears on average in 1 million words',
          }),
          trueCase: t.Optional(
            t.String({
              description:
                'A given written realisation of a an entry (e.g., "lay") usually lower case',
            }),
          ),
          wordform: t.Optional(
            t.String({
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

export const StatsWordResultListSchema = t.Object(
  {
    metadata: t.Optional(t.Object({}, { description: 'Additional Information provided by OUP' })),
    results: t.Optional(
      t.Array(
        t.Object(
          {
            frequency: t.Integer({
              maximum: 9007199254740991,
              description: 'The number of times a word appears in the entire corpus',
            }),
            lemma: t.String({ description: 'A lemma of the word.' }),
            lexicalCategory: t.String({
              description: "A lexical category such as 'verb' or 'noun'",
            }),
            normalizedFrequency: t.Integer({
              maximum: 9007199254740991,
              description: 'The number of times a word appears on average in 1 million words',
            }),
            trueCase: t.String({
              description:
                'A given written realisation of a an entry (e.g., "lay") usually lower case',
            }),
            wordform: t.String({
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

export const ThesaurusSchema = t.Object(
  {
    metadata: t.Optional(t.Object({}, { description: 'Additional Information provided by OUP' })),
    results: t.Optional(
      t.Array(HeadwordThesaurusSchema, {
        minItems: 1,
        description: 'A list of found synonyms or antonyms',
      }),
    ),
  },
  { description: 'Schema for thesaurus endpoint' },
)

export const UtilityLabelsSchema = t.Object(
  {
    metadata: t.Optional(t.Object({}, { description: 'Additional Information provided by OUP' })),
    results: t.Optional(
      t.Record(
        t.String(),
        t.Object(
          { en: t.Optional(t.String({ description: 'Label in English' })) },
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

export const WordlistSchema = t.Object(
  {
    metadata: t.Optional(t.Object({}, { description: 'Additional Information provided by OUP' })),
    results: t.Optional(
      t.Array(
        t.Object(
          {
            id: t.String({ description: 'The identifier of a word' }),
            matchString: t.Optional(t.Union([t.String(), t.Null()])),
            matchType: t.Optional(t.String()),
            region: t.Optional(t.String({ description: 'Name of region.' })),
            word: t.String({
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
