import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ArrayofstringsSchema = v.array(v.string())

export type Arrayofstrings = v.InferOutput<typeof ArrayofstringsSchema>

export const ArrayOfRelatedEntriesSchema = v.pipe(
  v.pipe(
    v.array(
      v.strictObject({
        domains: v.optional(ArrayofstringsSchema),
        id: v.pipe(v.string(), v.description('The identifier of the word')),
        language: v.optional(
          v.pipe(
            v.string(),
            v.description('IANA language code specifying the language of the word'),
          ),
        ),
        regions: v.optional(ArrayofstringsSchema),
        registers: v.optional(ArrayofstringsSchema),
        text: v.string(),
      }),
    ),
    v.minLength(1),
  ),
  v.description('A list of written or spoken words'),
)

export type ArrayOfRelatedEntries = v.InferOutput<typeof ArrayOfRelatedEntriesSchema>

export const CategorizedTextListSchema = v.pipe(
  v.pipe(
    v.array(
      v.strictObject({
        id: v.optional(v.pipe(v.string(), v.description('The identifier of the word'))),
        text: v.pipe(v.string(), v.description('A note text')),
        type: v.pipe(v.string(), v.description('The descriptive category of the text')),
      }),
    ),
    v.minLength(1),
  ),
  v.description('various types of notes that appear'),
)

export type CategorizedTextList = v.InferOutput<typeof CategorizedTextListSchema>

export const CrossReferencesListSchema = v.pipe(
  v.pipe(
    v.array(
      v.pipe(
        v.strictObject({
          id: v.pipe(v.string(), v.description('The word id of cooccurrence')),
          text: v.pipe(v.string(), v.description('The word of cooccurrence')),
          type: v.pipe(
            v.string(),
            v.description(
              "The type of relation between the two words. Possible values are 'close match', 'related', 'see also', 'variant spelling', and 'abbreviation' in case of crossreferences, or 'pre', 'post' in case of collocates.",
            ),
          ),
        }),
        v.description('cross references of a sense'),
      ),
    ),
    v.minLength(1),
  ),
  v.description(
    'A reference to another word that is closely related, might provide additional information about the subject, has a variant spelling or is an abbreviated form of it.',
  ),
)

export type CrossReferencesList = v.InferOutput<typeof CrossReferencesListSchema>

export const GrammaticalFeaturesListSchema = v.pipe(
  v.pipe(v.array(v.strictObject({ text: v.string(), type: v.string() })), v.minLength(1)),
  v.description(
    "The different forms are correlated with meanings or functions which we text as 'features'",
  ),
)

export type GrammaticalFeaturesList = v.InferOutput<typeof GrammaticalFeaturesListSchema>

export const PronunciationsListSchema = v.pipe(
  v.pipe(
    v.array(
      v.pipe(
        v.pipe(
          v.partial(
            v.strictObject({
              audioFile: v.pipe(v.string(), v.description('The URL of the sound file')),
              dialects: ArrayofstringsSchema,
              phoneticNotation: v.pipe(
                v.string(),
                v.description('The alphabetic system used to display the phonetic spelling'),
              ),
              phoneticSpelling: v.pipe(
                v.string(),
                v.description(
                  'Phonetic spelling is the representation of vocal sounds which express pronunciations of words. It is a system of spelling in which each letter represents invariably the same spoken sound',
                ),
              ),
              regions: ArrayofstringsSchema,
            }),
          ),
          v.check((input) => Object.keys(input).length >= 1),
        ),
        v.description('A grouping of pronunciation information'),
      ),
    ),
    v.minLength(1),
  ),
  v.description('A list of possible pronunciations of a word'),
)

export type PronunciationsList = v.InferOutput<typeof PronunciationsListSchema>

export const TranslationsListSchema = v.pipe(
  v.pipe(
    v.array(
      v.strictObject({
        domains: v.optional(ArrayofstringsSchema),
        grammaticalFeatures: v.optional(GrammaticalFeaturesListSchema),
        language: v.pipe(
          v.string(),
          v.description('IANA language code specifying the language of the translation'),
        ),
        notes: v.optional(CategorizedTextListSchema),
        regions: v.optional(ArrayofstringsSchema),
        registers: v.optional(ArrayofstringsSchema),
        text: v.string(),
      }),
    ),
    v.minLength(1),
  ),
  v.description(
    'A list of written or spoken rendering of the meaning of a word or text in another language(s)',
  ),
)

export type TranslationsList = v.InferOutput<typeof TranslationsListSchema>

export const ExamplesListSchema = v.pipe(
  v.pipe(
    v.array(
      v.strictObject({
        definitions: v.optional(ArrayofstringsSchema),
        domains: v.optional(ArrayofstringsSchema),
        notes: v.optional(CategorizedTextListSchema),
        regions: v.optional(ArrayofstringsSchema),
        registers: v.optional(ArrayofstringsSchema),
        senseIds: v.optional(ArrayofstringsSchema),
        text: v.string(),
        translations: v.optional(TranslationsListSchema),
      }),
    ),
    v.minLength(1),
  ),
  v.description('A list of written or spoken rendering of examples of use of a word or text'),
)

export type ExamplesList = v.InferOutput<typeof ExamplesListSchema>

export const ThesaurusLinkSchema = v.pipe(
  v.object({
    entry_id: v.pipe(v.string(), v.description('identifier of a word')),
    sense_id: v.pipe(v.string(), v.description('identifier of a sense')),
  }),
  v.description('Link to a sense of a specific entry in the thesaurus Dictionary'),
)

export type ThesaurusLink = v.InferOutput<typeof ThesaurusLinkSchema>

export const VariantFormsListSchema = v.pipe(
  v.pipe(
    v.array(v.strictObject({ regions: v.optional(ArrayofstringsSchema), text: v.string() })),
    v.minLength(1),
  ),
  v.description(
    "Various words that are used interchangeably depending on the context, e.g 'aluminium' and 'aluminum'",
  ),
)

export type VariantFormsList = v.InferOutput<typeof VariantFormsListSchema>

type SenseType = {
  crossReferenceMarkers?: v.InferOutput<typeof ArrayofstringsSchema> | undefined
  crossReferences?: v.InferOutput<typeof CrossReferencesListSchema> | undefined
  definitions?: v.InferOutput<typeof ArrayofstringsSchema> | undefined
  domains?: v.InferOutput<typeof ArrayofstringsSchema> | undefined
  examples?: v.InferOutput<typeof ExamplesListSchema> | undefined
  id?: string | undefined
  notes?: v.InferOutput<typeof CategorizedTextListSchema> | undefined
  pronunciations?: v.InferOutput<typeof PronunciationsListSchema> | undefined
  regions?: v.InferOutput<typeof ArrayofstringsSchema> | undefined
  registers?: v.InferOutput<typeof ArrayofstringsSchema> | undefined
  short_definitions?: v.InferOutput<typeof ArrayofstringsSchema> | undefined
  subsenses?: SenseType[] | undefined
  thesaurusLinks?: v.InferOutput<typeof ThesaurusLinkSchema>[] | undefined
  translations?: v.InferOutput<typeof TranslationsListSchema> | undefined
  variantForms?: v.InferOutput<typeof VariantFormsListSchema> | undefined
}

export const SenseSchema: v.GenericSchema<SenseType> = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        crossReferenceMarkers: ArrayofstringsSchema,
        crossReferences: CrossReferencesListSchema,
        definitions: ArrayofstringsSchema,
        domains: ArrayofstringsSchema,
        examples: ExamplesListSchema,
        id: v.pipe(
          v.string(),
          v.description('The id of the sense that is required for the delete procedure'),
        ),
        notes: CategorizedTextListSchema,
        pronunciations: PronunciationsListSchema,
        regions: ArrayofstringsSchema,
        registers: ArrayofstringsSchema,
        short_definitions: ArrayofstringsSchema,
        subsenses: v.pipe(
          v.pipe(v.array(v.lazy(() => SenseSchema)), v.minLength(1)),
          v.description('Ordered list of subsenses of a sense'),
        ),
        thesaurusLinks: v.pipe(
          v.pipe(v.array(ThesaurusLinkSchema), v.minLength(1)),
          v.description('Ordered list of links to the Thesaurus Dictionary'),
        ),
        translations: TranslationsListSchema,
        variantForms: VariantFormsListSchema,
      }),
    ),
    v.check((input) => Object.keys(input).length >= 1),
  ),
  v.description(
    'A lexical sense represents the lexical meaning of a lexical entry when interpreted as referring to the corresponding ontology element',
  ),
)

export type Sense = v.InferOutput<typeof SenseSchema>

export const EntrySchema = v.pipe(
  v.partial(
    v.strictObject({
      etymologies: ArrayofstringsSchema,
      grammaticalFeatures: GrammaticalFeaturesListSchema,
      homographNumber: v.pipe(
        v.string(),
        v.description(
          'Identifies the homograph grouping. The last two digits identify different entries of the same homograph. The first one/two digits identify the homograph number.',
        ),
      ),
      notes: CategorizedTextListSchema,
      pronunciations: PronunciationsListSchema,
      senses: v.pipe(
        v.pipe(v.array(SenseSchema), v.minLength(1)),
        v.description('Complete list of senses'),
      ),
      variantForms: VariantFormsListSchema,
    }),
  ),
  v.check((input) => Object.keys(input).length >= 1),
)

export type Entry = v.InferOutput<typeof EntrySchema>

export const FiltersSchema = v.pipe(
  v.partial(
    v.object({
      metadata: v.pipe(v.object({}), v.description('Additional Information provided by OUP')),
      results: v.pipe(
        v.pipe(
          v.partial(
            v.strictObject({
              entries: ArrayofstringsSchema,
              inflections: ArrayofstringsSchema,
              translations: ArrayofstringsSchema,
              wordlist: ArrayofstringsSchema,
            }),
          ),
          v.check((input) => Object.keys(input).length >= 1),
        ),
        v.description('A mapping of filters available per endpoints.'),
      ),
    }),
  ),
  v.description('Schema for the Filters endpoint.'),
)

export type Filters = v.InferOutput<typeof FiltersSchema>

export const LexicalEntrySchema = v.pipe(
  v.strictObject({
    derivativeOf: v.optional(ArrayOfRelatedEntriesSchema),
    derivatives: v.optional(ArrayOfRelatedEntriesSchema),
    entries: v.optional(v.pipe(v.array(EntrySchema), v.minLength(1))),
    grammaticalFeatures: v.optional(GrammaticalFeaturesListSchema),
    language: v.pipe(v.string(), v.description('IANA language code')),
    lexicalCategory: v.pipe(
      v.string(),
      v.description(
        'A linguistic category of words (or more precisely lexical items), generally defined by the syntactic or morphological behaviour of the lexical item in question, such as noun or verb',
      ),
    ),
    notes: v.optional(CategorizedTextListSchema),
    pronunciations: v.optional(PronunciationsListSchema),
    text: v.pipe(v.string(), v.description('A given written or spoken realisation of a an entry.')),
    variantForms: v.optional(VariantFormsListSchema),
  }),
  v.description('Description of an entry for a particular part of speech'),
)

export type LexicalEntry = v.InferOutput<typeof LexicalEntrySchema>

export const HeadwordEntrySchema = v.pipe(
  v.strictObject({
    id: v.pipe(v.string(), v.description('The identifier of a word')),
    language: v.pipe(v.string(), v.description('IANA language code')),
    lexicalEntries: v.pipe(
      v.pipe(v.array(LexicalEntrySchema), v.minLength(1)),
      v.description(
        'A grouping of various senses in a specific language, and a lexical category that relates to a word',
      ),
    ),
    pronunciations: v.optional(PronunciationsListSchema),
    type: v.optional(
      v.pipe(
        v.string(),
        v.description("The json object type. Could be 'headword', 'inflection' or 'phrase'"),
      ),
    ),
    word: v.pipe(
      v.string(),
      v.description('A given written or spoken realisation of a an entry, lowercased.'),
    ),
  }),
  v.description('Description of a word'),
)

export type HeadwordEntry = v.InferOutput<typeof HeadwordEntrySchema>

export const InflectionsListSchema = v.pipe(
  v.pipe(
    v.array(
      v.strictObject({
        id: v.pipe(v.string(), v.description('The identifier of the word')),
        text: v.string(),
      }),
    ),
    v.minLength(1),
  ),
  v.description(
    'A grouping of the modifications of a word to express different grammatical categories',
  ),
)

export type InflectionsList = v.InferOutput<typeof InflectionsListSchema>

export const LemmatronLexicalEntrySchema = v.pipe(
  v.strictObject({
    grammaticalFeatures: v.optional(GrammaticalFeaturesListSchema),
    inflectionOf: InflectionsListSchema,
    language: v.pipe(v.string(), v.description('IANA language code')),
    lexicalCategory: v.pipe(
      v.string(),
      v.description(
        'A linguistic category of words (or more precisely lexical items), generally defined by the syntactic or morphological behaviour of the lexical item in question, such as noun or verb',
      ),
    ),
    text: v.pipe(v.string(), v.description('A given written or spoken realisation of a an entry.')),
  }),
  v.description('Description of an entry for a particular part of speech and grammatical features'),
)

export type LemmatronLexicalEntry = v.InferOutput<typeof LemmatronLexicalEntrySchema>

export const HeadwordLemmatronSchema = v.pipe(
  v.strictObject({
    id: v.pipe(v.string(), v.description('The identifier of a word')),
    language: v.pipe(v.string(), v.description('IANA language code')),
    lexicalEntries: v.pipe(
      v.pipe(v.array(LemmatronLexicalEntrySchema), v.minLength(1)),
      v.description(
        'A grouping of various senses in a specific language, and a lexical category that relates to a word',
      ),
    ),
    type: v.optional(
      v.pipe(
        v.string(),
        v.description("The json object type. Could be 'headword', 'inflection' or 'phrase'"),
      ),
    ),
    word: v.pipe(
      v.string(),
      v.description('A given written or spoken realisation of a an entry, lowercased.'),
    ),
  }),
  v.description('Description of an inflected form of a word'),
)

export type HeadwordLemmatron = v.InferOutput<typeof HeadwordLemmatronSchema>

export const SynonymsAntonymsSchema = v.pipe(
  v.array(
    v.strictObject({
      domains: v.optional(ArrayofstringsSchema),
      id: v.string(),
      language: v.optional(v.string()),
      regions: v.optional(ArrayofstringsSchema),
      registers: v.optional(ArrayofstringsSchema),
      text: v.string(),
    }),
  ),
  v.minLength(1),
)

export type SynonymsAntonyms = v.InferOutput<typeof SynonymsAntonymsSchema>

type ThesaurusSenseType = {
  antonyms?: v.InferOutput<typeof SynonymsAntonymsSchema> | undefined
  domains?: v.InferOutput<typeof ArrayofstringsSchema> | undefined
  examples?: v.InferOutput<typeof ExamplesListSchema> | undefined
  id?: string | undefined
  regions?: v.InferOutput<typeof ArrayofstringsSchema> | undefined
  registers?: v.InferOutput<typeof ArrayofstringsSchema> | undefined
  subsenses?: ThesaurusSenseType[] | undefined
  synonyms?: v.InferOutput<typeof SynonymsAntonymsSchema> | undefined
}

export const ThesaurusSenseSchema: v.GenericSchema<ThesaurusSenseType> = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        antonyms: SynonymsAntonymsSchema,
        domains: ArrayofstringsSchema,
        examples: ExamplesListSchema,
        id: v.pipe(
          v.string(),
          v.description('The id of the sense that is required for the delete procedure'),
        ),
        regions: ArrayofstringsSchema,
        registers: ArrayofstringsSchema,
        subsenses: v.pipe(
          v.pipe(v.array(v.lazy(() => ThesaurusSenseSchema)), v.minLength(1)),
          v.description('subsenses of word'),
        ),
        synonyms: SynonymsAntonymsSchema,
      }),
    ),
    v.check((input) => Object.keys(input).length >= 1),
  ),
  v.description(
    'A lexical sense represents the lexical meaning of a lexical entry when interpreted as referring to the corresponding ontology element',
  ),
)

export type ThesaurusSense = v.InferOutput<typeof ThesaurusSenseSchema>

export const ThesaurusEntrySchema = v.pipe(
  v.partial(
    v.strictObject({
      homographNumber: v.pipe(
        v.string(),
        v.description(
          'Identifies the homograph grouping. The last two digits identify different entries of the same homograph. The first one/two digits identify the homograph number.',
        ),
      ),
      senses: v.pipe(
        v.pipe(v.array(ThesaurusSenseSchema), v.minLength(1)),
        v.description('Complete list of senses'),
      ),
      variantForms: VariantFormsListSchema,
    }),
  ),
  v.check((input) => Object.keys(input).length >= 1),
)

export type ThesaurusEntry = v.InferOutput<typeof ThesaurusEntrySchema>

export const ThesaurusLexicalEntrySchema = v.pipe(
  v.strictObject({
    entries: v.optional(v.pipe(v.array(ThesaurusEntrySchema), v.minLength(1))),
    language: v.pipe(v.string(), v.description('IANA language code')),
    lexicalCategory: v.pipe(
      v.string(),
      v.description(
        'A linguistic category of words (or more precisely lexical items), generally defined by the syntactic or morphological behaviour of the lexical item in question, such as noun or verb',
      ),
    ),
    text: v.pipe(v.string(), v.description('A given written or spoken realisation of a an entry.')),
    variantForms: v.optional(VariantFormsListSchema),
  }),
  v.description('Description of an entry for a particular part of speech'),
)

export type ThesaurusLexicalEntry = v.InferOutput<typeof ThesaurusLexicalEntrySchema>

export const HeadwordThesaurusSchema = v.pipe(
  v.strictObject({
    id: v.pipe(v.string(), v.description('The identifier of a word')),
    language: v.pipe(v.string(), v.description('IANA language code')),
    lexicalEntries: v.pipe(
      v.pipe(v.array(ThesaurusLexicalEntrySchema), v.minLength(1)),
      v.description(
        'A grouping of various senses in a specific language, and a lexical category that relates to a word',
      ),
    ),
    type: v.optional(
      v.pipe(
        v.string(),
        v.description("The json object type. Could be 'headword', 'inflection' or 'phrase'"),
      ),
    ),
    word: v.pipe(
      v.string(),
      v.description('A given written or spoken realisation of a an entry, lowercased.'),
    ),
  }),
  v.description('description of thesaurus information of a word'),
)

export type HeadwordThesaurus = v.InferOutput<typeof HeadwordThesaurusSchema>

export const LanguagesSchema = v.pipe(
  v.partial(
    v.object({
      metadata: v.pipe(v.object({}), v.description('Additional Information provided by OUP')),
      results: v.pipe(
        v.pipe(
          v.array(
            v.pipe(
              v.partial(
                v.strictObject({
                  region: v.pipe(v.string(), v.description('Name of region.')),
                  source: v.pipe(v.string(), v.description('Name of source dictionary.')),
                  sourceLanguage: v.pipe(
                    v.partial(
                      v.object({
                        id: v.pipe(v.string(), v.description('IANA language code')),
                        language: v.pipe(v.string(), v.description('Language label.')),
                      }),
                    ),
                    v.description('Source language of the results'),
                  ),
                  targetLanguage: v.pipe(
                    v.partial(
                      v.object({
                        id: v.pipe(v.string(), v.description('IANA language code')),
                        language: v.pipe(v.string(), v.description('Language label.')),
                      }),
                    ),
                    v.description('Translation language of the results'),
                  ),
                  type: v.pipe(
                    v.picklist(['monolingual', 'bilingual']),
                    v.description('whether monolingual or bilingual.'),
                  ),
                }),
              ),
              v.check((input) => Object.keys(input).length >= 1),
            ),
          ),
          v.minLength(1),
        ),
        v.description('A list of languages available.'),
      ),
    }),
  ),
  v.description('Schema for the languages endpoint.'),
)

export type Languages = v.InferOutput<typeof LanguagesSchema>

export const LemmatronSchema = v.pipe(
  v.partial(
    v.object({
      metadata: v.pipe(v.object({}), v.description('Additional Information provided by OUP')),
      results: v.pipe(
        v.pipe(v.array(HeadwordLemmatronSchema), v.minLength(1)),
        v.description('A list of inflections matching a given word'),
      ),
    }),
  ),
  v.description('Schema for the inflections endpoint.'),
)

export type Lemmatron = v.InferOutput<typeof LemmatronSchema>

export const NgramsResultSchema = v.pipe(
  v.partial(
    v.object({
      metadata: v.pipe(v.object({}), v.description('Additional Information provided by OUP')),
      results: v.pipe(
        v.pipe(
          v.array(
            v.pipe(
              v.looseObject({
                frequency: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'The number of times the ngram (a sequence of n words) appears in the corpus',
                  ),
                ),
                tokens: v.pipe(
                  v.pipe(v.array(v.string()), v.minLength(1)),
                  v.description('A list of tokens'),
                ),
              }),
              v.description('Ngrams matching the given options'),
            ),
          ),
          v.minLength(0),
        ),
        v.description('A list of found ngrams along with their frequencies'),
      ),
    }),
  ),
  v.description('Schema for corpus ngrams.'),
)

export type NgramsResult = v.InferOutput<typeof NgramsResultSchema>

export const RegionsSchema = v.pipe(
  v.partial(
    v.object({
      metadata: v.pipe(v.object({}), v.description('Additional Information provided by OUP')),
      results: v.pipe(
        v.record(v.string(), ArrayofstringsSchema),
        v.description('A mapping of regions available.'),
      ),
    }),
  ),
  v.description('Schema for region endpoint.'),
)

export type Regions = v.InferOutput<typeof RegionsSchema>

export const RetrieveEntrySchema = v.pipe(
  v.partial(
    v.object({
      metadata: v.pipe(v.object({}), v.description('Additional Information provided by OUP')),
      results: v.pipe(
        v.pipe(v.array(HeadwordEntrySchema), v.minLength(1)),
        v.description('A list of entries and all the data related to them'),
      ),
    }),
  ),
  v.description("Schema for the 'entries' endpoints"),
)

export type RetrieveEntry = v.InferOutput<typeof RetrieveEntrySchema>

export const SentencesLexicalEntrySchema = v.pipe(
  v.strictObject({
    grammaticalFeatures: v.optional(GrammaticalFeaturesListSchema),
    language: v.pipe(v.string(), v.description('IANA language code')),
    lexicalCategory: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A linguistic category of words (or more precisely lexical items), generally defined by the syntactic or morphological behaviour of the lexical item in question, such as noun or verb',
        ),
      ),
    ),
    sentences: ExamplesListSchema,
    text: v.pipe(v.string(), v.description('A given written or spoken realisation of a an entry.')),
  }),
  v.description('Description of an entry for a particular part of speech'),
)

export type SentencesLexicalEntry = v.InferOutput<typeof SentencesLexicalEntrySchema>

export const SentencesEntrySchema = v.pipe(
  v.strictObject({
    id: v.pipe(v.string(), v.description('The identifier of a word')),
    language: v.pipe(v.string(), v.description('IANA language code')),
    lexicalEntries: v.pipe(
      v.pipe(v.array(SentencesLexicalEntrySchema), v.minLength(1)),
      v.description(
        'A grouping of various senses in a specific language, and a lexical category that relates to a word',
      ),
    ),
    type: v.optional(
      v.pipe(
        v.string(),
        v.description("The json object type. Could be 'headword', 'inflection' or 'phrase'"),
      ),
    ),
    word: v.pipe(
      v.string(),
      v.description('A given written or spoken realisation of a an entry, lowercased.'),
    ),
  }),
  v.description('Description of a word'),
)

export type SentencesEntry = v.InferOutput<typeof SentencesEntrySchema>

export const SentencesResultsSchema = v.pipe(
  v.partial(
    v.object({
      metadata: v.pipe(v.object({}), v.description('Additional Information provided by OUP')),
      results: v.pipe(
        v.pipe(v.array(SentencesEntrySchema), v.minLength(1)),
        v.description('A list of entries and all the data related to them'),
      ),
    }),
  ),
  v.description("Schema for the 'sentences' endpoint"),
)

export type SentencesResults = v.InferOutput<typeof SentencesResultsSchema>

export const StatsWordResultSchema = v.pipe(
  v.partial(
    v.object({
      metadata: v.pipe(v.object({}), v.description('Additional Information provided by OUP')),
      result: v.pipe(
        v.looseObject({
          frequency: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The number of times a word appears in the entire corpus'),
          ),
          lemma: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'A lemma of the word (e.g., wordforms "lay", "laid" and "laying" have all lemma "lay")',
              ),
            ),
          ),
          lexicalCategory: v.optional(
            v.pipe(v.string(), v.description("A lexical category such as 'verb' or 'noun'")),
          ),
          matchCount: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The number of database records that matched the query params (stated frequency is the sum of the individual frequencies)',
            ),
          ),
          normalizedFrequency: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The number of times a word appears on average in 1 million words'),
          ),
          trueCase: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'A given written realisation of a an entry (e.g., "lay") usually lower case',
              ),
            ),
          ),
          wordform: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'A given written realisation of a an entry (e.g., "Lay") preserving case',
              ),
            ),
          ),
        }),
        v.description('Frequency information for a given entity'),
      ),
    }),
  ),
  v.description(
    'Schema for lexi-stats results for a word/trueCase/lemma/lexicalCategory returned as a frequency',
  ),
)

export type StatsWordResult = v.InferOutput<typeof StatsWordResultSchema>

export const StatsWordResultListSchema = v.pipe(
  v.partial(
    v.object({
      metadata: v.pipe(v.object({}), v.description('Additional Information provided by OUP')),
      results: v.pipe(
        v.pipe(
          v.array(
            v.pipe(
              v.looseObject({
                frequency: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The number of times a word appears in the entire corpus'),
                ),
                lemma: v.pipe(v.string(), v.description('A lemma of the word.')),
                lexicalCategory: v.pipe(
                  v.string(),
                  v.description("A lexical category such as 'verb' or 'noun'"),
                ),
                normalizedFrequency: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The number of times a word appears on average in 1 million words'),
                ),
                trueCase: v.pipe(
                  v.string(),
                  v.description(
                    'A given written realisation of a an entry (e.g., "lay") usually lower case',
                  ),
                ),
                wordform: v.pipe(
                  v.string(),
                  v.description(
                    'A given written realisation of a an entry (e.g., "lay") preserving case',
                  ),
                ),
              }),
              v.description('Statistical information about a word'),
            ),
          ),
          v.minLength(0),
        ),
        v.description('A list of found words along with their frequencies'),
      ),
    }),
  ),
  v.description(
    'Schema for lexi-stats results for a word/trueCase/lemma/lexicalCategory returned as a list of frequencies per wordform-trueCase-lemma-lexicalCategory entry.',
  ),
)

export type StatsWordResultList = v.InferOutput<typeof StatsWordResultListSchema>

export const ThesaurusSchema = v.pipe(
  v.partial(
    v.object({
      metadata: v.pipe(v.object({}), v.description('Additional Information provided by OUP')),
      results: v.pipe(
        v.pipe(v.array(HeadwordThesaurusSchema), v.minLength(1)),
        v.description('A list of found synonyms or antonyms'),
      ),
    }),
  ),
  v.description('Schema for thesaurus endpoint'),
)

export type Thesaurus = v.InferOutput<typeof ThesaurusSchema>

export const UtilityLabelsSchema = v.pipe(
  v.partial(
    v.object({
      metadata: v.pipe(v.object({}), v.description('Additional Information provided by OUP')),
      results: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.partial(v.object({ en: v.pipe(v.string(), v.description('Label in English')) })),
            v.description(
              'the list of labels for an object. Every object can be a lexical category, or a register, or a domain.',
            ),
          ),
        ),
        v.description('Mapping of labels available.'),
      ),
    }),
  ),
  v.description('Schema for lexicalcategories, registers utility endpoints.'),
)

export type UtilityLabels = v.InferOutput<typeof UtilityLabelsSchema>

export const WordlistSchema = v.pipe(
  v.partial(
    v.object({
      metadata: v.pipe(v.object({}), v.description('Additional Information provided by OUP')),
      results: v.pipe(
        v.pipe(
          v.array(
            v.pipe(
              v.looseObject({
                id: v.pipe(v.string(), v.description('The identifier of a word')),
                matchString: v.optional(v.nullable(v.string())),
                matchType: v.optional(v.string()),
                region: v.optional(v.pipe(v.string(), v.description('Name of region.'))),
                word: v.pipe(
                  v.string(),
                  v.description('A given written or spoken realisation of a an entry, lowercased.'),
                ),
              }),
              v.description('Description of found word'),
            ),
          ),
          v.minLength(0),
        ),
        v.description('A list of found words'),
      ),
    }),
  ),
  v.description('Schema for wordlist endpoint.'),
)

export type Wordlist = v.InferOutput<typeof WordlistSchema>

export const AppIdParamsSchema = v.optional(v.string(), '5037d509')
export const AppKeyParamsSchema = v.optional(v.string(), '4dc1aebaa63721f0f8e79a55e2514bc7')
export const EntriesWordIdParamsSchema = v.optional(v.string(), 'ace')
export const KeyValFiltersParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => {
    if (typeof input !== 'string') return input
    const text = input
    return text === '' ? [] : text.split(',')
  }),
  v.optional(v.string(), 'grammaticalFeatures=singular,past;lexicalCategory=noun'),
)
export const MonolingualLemmatronSourceLangParamsSchema = v.picklist([
  'en',
  'es',
  'hi',
  'nso',
  'tn',
  'zu',
  'de',
  'pt',
])
export const MonolingualSourceLangParamsSchema = v.picklist([
  'en',
  'es',
  'lv',
  'hi',
  'sw',
  'ta',
  'gu',
  'fr',
])
export const MonolingualWordlistSourceLangParamsSchema = v.picklist([
  'en',
  'es',
  'hi',
  'lv',
  'sw',
  'ta',
  'gu',
])
export const ThesaurusSourceLangParamsSchema = v.literal('en')

export const getDomainsSourceDomainsLanguageTargetDomainsLanguageHandler = defineHandler({
  param: v.object({
    source_domains_language: v.picklist(['en', 'es', 'nso', 'zu', 'ur', 'de', 'pt']),
    target_domains_language: v.picklist(['es', 'nso', 'zu', 'ms', 'id', 'tn', 'ro', 'de', 'pt']),
  }),
  header: v.object({
    app_id: v.optional(v.string(), '5037d509'),
    app_key: v.optional(v.string(), '4dc1aebaa63721f0f8e79a55e2514bc7'),
  }),
  response: UtilityLabelsSchema,
})

export const getDomainsSourceLanguageHandler = defineHandler({
  param: v.object({
    source_language: v.picklist([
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
  header: v.object({
    app_id: v.optional(v.string(), '5037d509'),
    app_key: v.optional(v.string(), '4dc1aebaa63721f0f8e79a55e2514bc7'),
  }),
  response: UtilityLabelsSchema,
})

export const getEntriesSourceLanguageWordIdSentencesHandler = defineHandler({
  param: v.object({
    source_language: v.picklist(['en', 'es']),
    word_id: v.optional(v.string(), 'ace'),
  }),
  header: v.object({
    app_id: v.optional(v.string(), '5037d509'),
    app_key: v.optional(v.string(), '4dc1aebaa63721f0f8e79a55e2514bc7'),
  }),
  response: SentencesResultsSchema,
})

export const getEntriesSourceLangWordIdHandler = defineHandler({
  param: v.object({
    source_lang: v.picklist(['en', 'es', 'lv', 'hi', 'sw', 'ta', 'gu', 'fr']),
    word_id: v.optional(v.string(), 'ace'),
  }),
  header: v.object({
    app_id: v.optional(v.string(), '5037d509'),
    app_key: v.optional(v.string(), '4dc1aebaa63721f0f8e79a55e2514bc7'),
  }),
  response: RetrieveEntrySchema,
})

export const getEntriesSourceLangWordIdAntonymsHandler = defineHandler({
  param: v.object({ source_lang: v.literal('en'), word_id: v.optional(v.string(), 'ace') }),
  header: v.object({
    app_id: v.optional(v.string(), '5037d509'),
    app_key: v.optional(v.string(), '4dc1aebaa63721f0f8e79a55e2514bc7'),
  }),
  response: ThesaurusSchema,
})

export const getEntriesSourceLangWordIdRegionsRegionHandler = defineHandler({
  param: v.object({
    source_lang: v.literal('en'),
    word_id: v.optional(v.string(), 'ace'),
    region: v.picklist(['gb', 'us']),
  }),
  header: v.object({
    app_id: v.optional(v.string(), '5037d509'),
    app_key: v.optional(v.string(), '4dc1aebaa63721f0f8e79a55e2514bc7'),
  }),
  response: RetrieveEntrySchema,
})

export const getEntriesSourceLangWordIdSynonymsHandler = defineHandler({
  param: v.object({ source_lang: v.literal('en'), word_id: v.optional(v.string(), 'ace') }),
  header: v.object({
    app_id: v.optional(v.string(), '5037d509'),
    app_key: v.optional(v.string(), '4dc1aebaa63721f0f8e79a55e2514bc7'),
  }),
  response: ThesaurusSchema,
})

export const getEntriesSourceLangWordIdSynonymsAntonymsHandler = defineHandler({
  param: v.object({ source_lang: v.literal('en'), word_id: v.optional(v.string(), 'ace') }),
  header: v.object({
    app_id: v.optional(v.string(), '5037d509'),
    app_key: v.optional(v.string(), '4dc1aebaa63721f0f8e79a55e2514bc7'),
  }),
  response: ThesaurusSchema,
})

export const getEntriesSourceLangWordIdFiltersHandler = defineHandler({
  param: v.object({
    source_lang: v.picklist(['en', 'es', 'lv', 'hi', 'sw', 'ta', 'gu', 'fr']),
    word_id: v.optional(v.string(), 'ace'),
    filters: v.optional(v.string(), 'grammaticalFeatures=singular,past;lexicalCategory=noun'),
  }),
  header: v.object({
    app_id: v.optional(v.string(), '5037d509'),
    app_key: v.optional(v.string(), '4dc1aebaa63721f0f8e79a55e2514bc7'),
  }),
  response: RetrieveEntrySchema,
})

export const getEntriesSourceTranslationLanguageWordIdTranslationsTargetTranslationLanguageHandler =
  defineHandler({
    param: v.object({
      source_translation_language: v.picklist([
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
      word_id: v.optional(v.string(), 'change'),
      target_translation_language: v.picklist([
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
    header: v.object({
      app_id: v.optional(v.string(), '5037d509'),
      app_key: v.optional(v.string(), '4dc1aebaa63721f0f8e79a55e2514bc7'),
    }),
    response: RetrieveEntrySchema,
  })

export const getFiltersHandler = defineHandler({
  header: v.object({
    app_id: v.optional(v.string(), '5037d509'),
    app_key: v.optional(v.string(), '4dc1aebaa63721f0f8e79a55e2514bc7'),
  }),
  response: FiltersSchema,
})

export const getFiltersEndpointHandler = defineHandler({
  param: v.object({ endpoint: v.picklist(['entries', 'inflections', 'translations']) }),
  header: v.object({
    app_id: v.optional(v.string(), '5037d509'),
    app_key: v.optional(v.string(), '4dc1aebaa63721f0f8e79a55e2514bc7'),
  }),
  response: FiltersSchema,
})

export const getGrammaticalFeaturesSourceLanguageHandler = defineHandler({
  param: v.object({
    source_language: v.picklist([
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
  header: v.object({
    app_id: v.optional(v.string(), '5037d509'),
    app_key: v.optional(v.string(), '4dc1aebaa63721f0f8e79a55e2514bc7'),
  }),
  response: UtilityLabelsSchema,
})

export const getInflectionsSourceLangWordIdFiltersHandler = defineHandler({
  param: v.object({
    source_lang: v.picklist(['en', 'es', 'hi', 'nso', 'tn', 'zu', 'de', 'pt']),
    filters: v.optional(v.string(), 'grammaticalFeatures=singular,past;lexicalCategory=noun'),
    word_id: v.optional(v.string(), 'swimming'),
  }),
  header: v.object({
    app_id: v.optional(v.string(), '5037d509'),
    app_key: v.optional(v.string(), '4dc1aebaa63721f0f8e79a55e2514bc7'),
  }),
  response: LemmatronSchema,
})

export const getLanguagesHandler = defineHandler({
  query: v.partial(
    v.object({
      sourceLanguage: v.picklist([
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
      targetLanguage: v.picklist([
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
      ]),
    }),
  ),
  header: v.object({
    app_id: v.optional(v.string(), '5037d509'),
    app_key: v.optional(v.string(), '4dc1aebaa63721f0f8e79a55e2514bc7'),
  }),
  response: LanguagesSchema,
})

export const getLexicalcategoriesLanguageHandler = defineHandler({
  param: v.object({
    language: v.picklist([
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
  header: v.object({
    app_id: v.optional(v.string(), '5037d509'),
    app_key: v.optional(v.string(), '4dc1aebaa63721f0f8e79a55e2514bc7'),
  }),
  response: UtilityLabelsSchema,
})

export const getRegionsSourceLanguageHandler = defineHandler({
  param: v.object({ source_language: v.literal('en') }),
  header: v.object({
    app_id: v.optional(v.string(), '5037d509'),
    app_key: v.optional(v.string(), '4dc1aebaa63721f0f8e79a55e2514bc7'),
  }),
  response: RegionsSchema,
})

export const getRegistersSourceLanguageHandler = defineHandler({
  param: v.object({
    source_language: v.picklist([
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
  header: v.object({
    app_id: v.optional(v.string(), '5037d509'),
    app_key: v.optional(v.string(), '4dc1aebaa63721f0f8e79a55e2514bc7'),
  }),
  response: UtilityLabelsSchema,
})

export const getRegistersSourceRegisterLanguageTargetRegisterLanguageHandler = defineHandler({
  param: v.object({
    source_register_language: v.picklist(['en', 'es', 'ms', 'id', 'ur', 'de', 'pt']),
    target_register_language: v.picklist([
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
  header: v.object({
    app_id: v.optional(v.string(), '5037d509'),
    app_key: v.optional(v.string(), '4dc1aebaa63721f0f8e79a55e2514bc7'),
  }),
  response: UtilityLabelsSchema,
})

export const getSearchSourceLangHandler = defineHandler({
  param: v.object({ source_lang: v.picklist(['en', 'es', 'hi', 'lv', 'sw', 'ta', 'gu']) }),
  query: v.object({
    q: v.optional(v.string(), 'eye'),
    prefix: v.optional(v.union([v.literal('false'), v.literal('true')]), 'false'),
    regions: v.optional(v.string()),
    limit: v.optional(v.string()),
    offset: v.optional(v.string()),
  }),
  header: v.object({
    app_id: v.optional(v.string(), '5037d509'),
    app_key: v.optional(v.string(), '4dc1aebaa63721f0f8e79a55e2514bc7'),
  }),
  response: WordlistSchema,
})

export const getSearchSourceSearchLanguageTranslationsTargetSearchLanguageHandler = defineHandler({
  param: v.object({
    source_search_language: v.picklist([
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
    target_search_language: v.picklist(['es', 'nso', 'zu', 'ms', 'id', 'tn', 'ro', 'de', 'pt']),
  }),
  query: v.object({
    q: v.optional(v.string(), 'eye'),
    prefix: v.optional(v.union([v.literal('false'), v.literal('true')]), 'false'),
    regions: v.optional(v.string()),
    limit: v.optional(v.string()),
    offset: v.optional(v.string()),
  }),
  header: v.object({
    app_id: v.optional(v.string(), '5037d509'),
    app_key: v.optional(v.string(), '4dc1aebaa63721f0f8e79a55e2514bc7'),
  }),
  response: WordlistSchema,
})

export const getStatsFrequencyNgramsSourceLangCorpusNgramSizeIndexHandler = defineHandler({
  param: v.object({
    source_lang: v.optional(v.string(), 'en'),
    corpus: v.optional(v.string(), 'nmc'),
    'ngram-size': v.optional(v.string(), '2'),
  }),
  query: v.object({
    tokens: v.optional(v.string(), 'a word'),
    contains: v.optional(v.string()),
    punctuation: v.optional(v.string()),
    format: v.optional(v.string(), 'oup'),
    minFrequency: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    maxFrequency: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    minDocumentFrequency: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    maxDocumentFrequency: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    collate: v.optional(v.string()),
    sort: v.optional(v.string()),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '0',
    ),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '100',
    ),
  }),
  header: v.object({
    app_id: v.optional(v.string(), '5037d509'),
    app_key: v.optional(v.string(), '4dc1aebaa63721f0f8e79a55e2514bc7'),
  }),
  response: NgramsResultSchema,
})

export const getStatsFrequencyWordSourceLangIndexHandler = defineHandler({
  param: v.object({ source_lang: v.optional(v.string(), 'en') }),
  query: v.object({
    corpus: v.optional(v.string(), 'nmc'),
    wordform: v.optional(v.string()),
    trueCase: v.optional(v.string()),
    lemma: v.optional(v.string(), 'test'),
    lexicalCategory: v.optional(v.string()),
  }),
  header: v.object({
    app_id: v.optional(v.string(), '5037d509'),
    app_key: v.optional(v.string(), '4dc1aebaa63721f0f8e79a55e2514bc7'),
  }),
  response: StatsWordResultSchema,
})

export const getStatsFrequencyWordsSourceLangIndexHandler = defineHandler({
  param: v.object({ source_lang: v.optional(v.string(), 'en') }),
  query: v.object({
    corpus: v.optional(v.string(), 'nmc'),
    wordform: v.optional(v.string()),
    trueCase: v.optional(v.string()),
    lemma: v.optional(v.string(), 'test'),
    lexicalCategory: v.optional(v.string()),
    grammaticalFeatures: v.optional(v.string()),
    sort: v.optional(v.string()),
    collate: v.optional(v.string()),
    minFrequency: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    maxFrequency: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    minNormalizedFrequency: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({
          type: 'number',
          minimum: -3.4028234663852886e38,
          maximum: 3.4028234663852886e38,
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
    ),
    maxNormalizedFrequency: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({
          type: 'number',
          minimum: -3.4028234663852886e38,
          maximum: 3.4028234663852886e38,
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
    ),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '0',
    ),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '100',
    ),
  }),
  header: v.object({
    app_id: v.optional(v.string(), '5037d509'),
    app_key: v.optional(v.string(), '4dc1aebaa63721f0f8e79a55e2514bc7'),
  }),
  response: StatsWordResultListSchema,
})

export const getWordlistSourceLangFiltersAdvancedHandler = defineHandler({
  param: v.object({
    source_lang: v.picklist(['en', 'es', 'hi', 'lv', 'sw', 'ta', 'gu']),
    filters_advanced: v.optional(v.string(), 'lexicalCategory=Noun;domains=sport'),
  }),
  query: v.object({
    exclude: v.optional(v.string()),
    exclude_senses: v.optional(v.string()),
    exclude_prime_senses: v.optional(v.string()),
    word_length: v.optional(v.string(), '>5,<10'),
    prefix: v.optional(v.string(), 'goal'),
    exact: v.optional(v.union([v.literal('false'), v.literal('true')]), 'false'),
    limit: v.optional(v.string()),
    offset: v.optional(v.string()),
  }),
  header: v.object({
    app_id: v.optional(v.string(), '5037d509'),
    app_key: v.optional(v.string(), '4dc1aebaa63721f0f8e79a55e2514bc7'),
  }),
  response: WordlistSchema,
})

export const getWordlistSourceLangFiltersBasicHandler = defineHandler({
  param: v.object({
    source_lang: v.picklist(['en', 'es', 'hi', 'lv', 'sw', 'ta', 'gu']),
    filters_basic: v.optional(v.string(), 'registers=Rare;domains=Art'),
  }),
  query: v.partial(v.object({ limit: v.string(), offset: v.string() })),
  header: v.object({
    app_id: v.optional(v.string(), '5037d509'),
    app_key: v.optional(v.string(), '4dc1aebaa63721f0f8e79a55e2514bc7'),
  }),
  response: WordlistSchema,
})
