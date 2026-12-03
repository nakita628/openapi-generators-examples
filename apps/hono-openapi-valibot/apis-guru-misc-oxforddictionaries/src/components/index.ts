import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const ArrayofstringsSchema = v.pipe(
  v.array(v.string()),
  v.metadata({ ref: 'arrayofstrings' }),
)

export type Arrayofstrings = v.InferOutput<typeof ArrayofstringsSchema>

export const ArrayOfRelatedEntriesSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ArrayOfRelatedEntries' }),
)

export type ArrayOfRelatedEntries = v.InferOutput<typeof ArrayOfRelatedEntriesSchema>

export const CategorizedTextListSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'CategorizedTextList' }),
)

export type CategorizedTextList = v.InferOutput<typeof CategorizedTextListSchema>

export const CrossReferencesListSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'CrossReferencesList' }),
)

export type CrossReferencesList = v.InferOutput<typeof CrossReferencesListSchema>

export const GrammaticalFeaturesListSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(v.strictObject({ text: v.string(), type: v.string() })), v.minLength(1)),
    v.description(
      "The different forms are correlated with meanings or functions which we text as 'features'",
    ),
  ),
  v.metadata({ ref: 'GrammaticalFeaturesList' }),
)

export type GrammaticalFeaturesList = v.InferOutput<typeof GrammaticalFeaturesListSchema>

export const PronunciationsListSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'PronunciationsList' }),
)

export type PronunciationsList = v.InferOutput<typeof PronunciationsListSchema>

export const TranslationsListSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'TranslationsList' }),
)

export type TranslationsList = v.InferOutput<typeof TranslationsListSchema>

export const ExamplesListSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ExamplesList' }),
)

export type ExamplesList = v.InferOutput<typeof ExamplesListSchema>

export const ThesaurusLinkSchema = v.pipe(
  v.pipe(
    v.object({
      entry_id: v.pipe(v.string(), v.description('identifier of a word')),
      sense_id: v.pipe(v.string(), v.description('identifier of a sense')),
    }),
    v.description('Link to a sense of a specific entry in the thesaurus Dictionary'),
  ),
  v.metadata({ ref: 'thesaurusLink' }),
)

export type ThesaurusLink = v.InferOutput<typeof ThesaurusLinkSchema>

export const VariantFormsListSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.array(v.strictObject({ regions: v.optional(ArrayofstringsSchema), text: v.string() })),
      v.minLength(1),
    ),
    v.description(
      "Various words that are used interchangeably depending on the context, e.g 'aluminium' and 'aluminum'",
    ),
  ),
  v.metadata({ ref: 'VariantFormsList' }),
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
  ),
  v.metadata({ ref: 'Sense' }),
)

export type Sense = v.InferOutput<typeof SenseSchema>

export const EntrySchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'Entry' }),
)

export type Entry = v.InferOutput<typeof EntrySchema>

export const FiltersSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'Filters' }),
)

export type Filters = v.InferOutput<typeof FiltersSchema>

export const LexicalEntrySchema = v.pipe(
  v.pipe(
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
      text: v.pipe(
        v.string(),
        v.description('A given written or spoken realisation of a an entry.'),
      ),
      variantForms: v.optional(VariantFormsListSchema),
    }),
    v.description('Description of an entry for a particular part of speech'),
  ),
  v.metadata({ ref: 'lexicalEntry' }),
)

export type LexicalEntry = v.InferOutput<typeof LexicalEntrySchema>

export const HeadwordEntrySchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'HeadwordEntry' }),
)

export type HeadwordEntry = v.InferOutput<typeof HeadwordEntrySchema>

export const InflectionsListSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'InflectionsList' }),
)

export type InflectionsList = v.InferOutput<typeof InflectionsListSchema>

export const LemmatronLexicalEntrySchema = v.pipe(
  v.pipe(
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
      text: v.pipe(
        v.string(),
        v.description('A given written or spoken realisation of a an entry.'),
      ),
    }),
    v.description(
      'Description of an entry for a particular part of speech and grammatical features',
    ),
  ),
  v.metadata({ ref: 'LemmatronLexicalEntry' }),
)

export type LemmatronLexicalEntry = v.InferOutput<typeof LemmatronLexicalEntrySchema>

export const HeadwordLemmatronSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'HeadwordLemmatron' }),
)

export type HeadwordLemmatron = v.InferOutput<typeof HeadwordLemmatronSchema>

export const SynonymsAntonymsSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'SynonymsAntonyms' }),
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
  ),
  v.metadata({ ref: 'ThesaurusSense' }),
)

export type ThesaurusSense = v.InferOutput<typeof ThesaurusSenseSchema>

export const ThesaurusEntrySchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ThesaurusEntry' }),
)

export type ThesaurusEntry = v.InferOutput<typeof ThesaurusEntrySchema>

export const ThesaurusLexicalEntrySchema = v.pipe(
  v.pipe(
    v.strictObject({
      entries: v.optional(v.pipe(v.array(ThesaurusEntrySchema), v.minLength(1))),
      language: v.pipe(v.string(), v.description('IANA language code')),
      lexicalCategory: v.pipe(
        v.string(),
        v.description(
          'A linguistic category of words (or more precisely lexical items), generally defined by the syntactic or morphological behaviour of the lexical item in question, such as noun or verb',
        ),
      ),
      text: v.pipe(
        v.string(),
        v.description('A given written or spoken realisation of a an entry.'),
      ),
      variantForms: v.optional(VariantFormsListSchema),
    }),
    v.description('Description of an entry for a particular part of speech'),
  ),
  v.metadata({ ref: 'ThesaurusLexicalEntry' }),
)

export type ThesaurusLexicalEntry = v.InferOutput<typeof ThesaurusLexicalEntrySchema>

export const HeadwordThesaurusSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'HeadwordThesaurus' }),
)

export type HeadwordThesaurus = v.InferOutput<typeof HeadwordThesaurusSchema>

export const LanguagesSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'Languages' }),
)

export type Languages = v.InferOutput<typeof LanguagesSchema>

export const LemmatronSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'Lemmatron' }),
)

export type Lemmatron = v.InferOutput<typeof LemmatronSchema>

export const NgramsResultSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'NgramsResult' }),
)

export type NgramsResult = v.InferOutput<typeof NgramsResultSchema>

export const RegionsSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'Regions' }),
)

export type Regions = v.InferOutput<typeof RegionsSchema>

export const RetrieveEntrySchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'RetrieveEntry' }),
)

export type RetrieveEntry = v.InferOutput<typeof RetrieveEntrySchema>

export const SentencesLexicalEntrySchema = v.pipe(
  v.pipe(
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
      text: v.pipe(
        v.string(),
        v.description('A given written or spoken realisation of a an entry.'),
      ),
    }),
    v.description('Description of an entry for a particular part of speech'),
  ),
  v.metadata({ ref: 'SentencesLexicalEntry' }),
)

export type SentencesLexicalEntry = v.InferOutput<typeof SentencesLexicalEntrySchema>

export const SentencesEntrySchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'SentencesEntry' }),
)

export type SentencesEntry = v.InferOutput<typeof SentencesEntrySchema>

export const SentencesResultsSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'SentencesResults' }),
)

export type SentencesResults = v.InferOutput<typeof SentencesResultsSchema>

export const StatsWordResultSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'StatsWordResult' }),
)

export type StatsWordResult = v.InferOutput<typeof StatsWordResultSchema>

export const StatsWordResultListSchema = v.pipe(
  v.pipe(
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
                    v.description(
                      'The number of times a word appears on average in 1 million words',
                    ),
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
  ),
  v.metadata({ ref: 'StatsWordResultList' }),
)

export type StatsWordResultList = v.InferOutput<typeof StatsWordResultListSchema>

export const ThesaurusSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'Thesaurus' }),
)

export type Thesaurus = v.InferOutput<typeof ThesaurusSchema>

export const UtilityLabelsSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'UtilityLabels' }),
)

export type UtilityLabels = v.InferOutput<typeof UtilityLabelsSchema>

export const WordlistSchema = v.pipe(
  v.pipe(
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
                    v.description(
                      'A given written or spoken realisation of a an entry, lowercased.',
                    ),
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
  ),
  v.metadata({ ref: 'Wordlist' }),
)

export type Wordlist = v.InferOutput<typeof WordlistSchema>

export const AppIdParamsSchema = resolver(v.optional(v.string(), '5037d509'))
export const AppKeyParamsSchema = resolver(
  v.optional(v.string(), '4dc1aebaa63721f0f8e79a55e2514bc7'),
)
export const EntriesWordIdParamsSchema = resolver(v.optional(v.string(), 'ace'))
export const KeyValFiltersParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => {
      if (typeof input !== 'string') return input
      const text = input
      return text === '' ? [] : text.split(',')
    }),
    v.optional(v.string(), 'grammaticalFeatures=singular,past;lexicalCategory=noun'),
  ),
)
export const MonolingualLemmatronSourceLangParamsSchema = resolver(
  v.picklist(['en', 'es', 'hi', 'nso', 'tn', 'zu', 'de', 'pt']),
)
export const MonolingualSourceLangParamsSchema = resolver(
  v.picklist(['en', 'es', 'lv', 'hi', 'sw', 'ta', 'gu', 'fr']),
)
export const MonolingualWordlistSourceLangParamsSchema = resolver(
  v.picklist(['en', 'es', 'hi', 'lv', 'sw', 'ta', 'gu']),
)
export const ThesaurusSourceLangParamsSchema = resolver(v.literal('en'))
