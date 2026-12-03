import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ArrayofstringsSchema = z.array(z.string())

export type Arrayofstrings = z.infer<typeof ArrayofstringsSchema>

export const ArrayOfRelatedEntriesSchema = z
  .array(
    z.strictObject({
      domains: ArrayofstringsSchema.exactOptional(),
      id: z.string().meta({ description: 'The identifier of the word' }),
      language: z
        .string()
        .meta({ description: 'IANA language code specifying the language of the word' })
        .exactOptional(),
      regions: ArrayofstringsSchema.exactOptional(),
      registers: ArrayofstringsSchema.exactOptional(),
      text: z.string(),
    }),
  )
  .min(1)
  .meta({ description: 'A list of written or spoken words' })

export type ArrayOfRelatedEntries = z.infer<typeof ArrayOfRelatedEntriesSchema>

export const CategorizedTextListSchema = z
  .array(
    z.strictObject({
      id: z.string().meta({ description: 'The identifier of the word' }).exactOptional(),
      text: z.string().meta({ description: 'A note text' }),
      type: z.string().meta({ description: 'The descriptive category of the text' }),
    }),
  )
  .min(1)
  .meta({ description: 'various types of notes that appear' })

export type CategorizedTextList = z.infer<typeof CategorizedTextListSchema>

export const CrossReferencesListSchema = z
  .array(
    z
      .strictObject({
        id: z.string().meta({ description: 'The word id of cooccurrence' }),
        text: z.string().meta({ description: 'The word of cooccurrence' }),
        type: z
          .string()
          .meta({
            description:
              "The type of relation between the two words. Possible values are 'close match', 'related', 'see also', 'variant spelling', and 'abbreviation' in case of crossreferences, or 'pre', 'post' in case of collocates.",
          }),
      })
      .meta({ description: 'cross references of a sense' }),
  )
  .min(1)
  .meta({
    description:
      'A reference to another word that is closely related, might provide additional information about the subject, has a variant spelling or is an abbreviated form of it.',
  })

export type CrossReferencesList = z.infer<typeof CrossReferencesListSchema>

export const GrammaticalFeaturesListSchema = z
  .array(z.strictObject({ text: z.string(), type: z.string() }))
  .min(1)
  .meta({
    description:
      "The different forms are correlated with meanings or functions which we text as 'features'",
  })

export type GrammaticalFeaturesList = z.infer<typeof GrammaticalFeaturesListSchema>

export const PronunciationsListSchema = z
  .array(
    z
      .strictObject({
        audioFile: z.string().meta({ description: 'The URL of the sound file' }).exactOptional(),
        dialects: ArrayofstringsSchema.exactOptional(),
        phoneticNotation: z
          .string()
          .meta({ description: 'The alphabetic system used to display the phonetic spelling' })
          .exactOptional(),
        phoneticSpelling: z
          .string()
          .meta({
            description:
              'Phonetic spelling is the representation of vocal sounds which express pronunciations of words. It is a system of spelling in which each letter represents invariably the same spoken sound',
          })
          .exactOptional(),
        regions: ArrayofstringsSchema.exactOptional(),
      })
      .refine((val) => Object.keys(val).length >= 1)
      .meta({ description: 'A grouping of pronunciation information' }),
  )
  .min(1)
  .meta({ description: 'A list of possible pronunciations of a word' })

export type PronunciationsList = z.infer<typeof PronunciationsListSchema>

export const TranslationsListSchema = z
  .array(
    z.strictObject({
      domains: ArrayofstringsSchema.exactOptional(),
      grammaticalFeatures: GrammaticalFeaturesListSchema.exactOptional(),
      language: z
        .string()
        .meta({ description: 'IANA language code specifying the language of the translation' }),
      notes: CategorizedTextListSchema.exactOptional(),
      regions: ArrayofstringsSchema.exactOptional(),
      registers: ArrayofstringsSchema.exactOptional(),
      text: z.string(),
    }),
  )
  .min(1)
  .meta({
    description:
      'A list of written or spoken rendering of the meaning of a word or text in another language(s)',
  })

export type TranslationsList = z.infer<typeof TranslationsListSchema>

export const ExamplesListSchema = z
  .array(
    z.strictObject({
      definitions: ArrayofstringsSchema.exactOptional(),
      domains: ArrayofstringsSchema.exactOptional(),
      notes: CategorizedTextListSchema.exactOptional(),
      regions: ArrayofstringsSchema.exactOptional(),
      registers: ArrayofstringsSchema.exactOptional(),
      senseIds: ArrayofstringsSchema.exactOptional(),
      text: z.string(),
      translations: TranslationsListSchema.exactOptional(),
    }),
  )
  .min(1)
  .meta({
    description: 'A list of written or spoken rendering of examples of use of a word or text',
  })

export type ExamplesList = z.infer<typeof ExamplesListSchema>

export const ThesaurusLinkSchema = z
  .object({
    entry_id: z.string().meta({ description: 'identifier of a word' }),
    sense_id: z.string().meta({ description: 'identifier of a sense' }),
  })
  .meta({ description: 'Link to a sense of a specific entry in the thesaurus Dictionary' })

export type ThesaurusLink = z.infer<typeof ThesaurusLinkSchema>

export const VariantFormsListSchema = z
  .array(z.strictObject({ regions: ArrayofstringsSchema.exactOptional(), text: z.string() }))
  .min(1)
  .meta({
    description:
      "Various words that are used interchangeably depending on the context, e.g 'aluminium' and 'aluminum'",
  })

export type VariantFormsList = z.infer<typeof VariantFormsListSchema>

type SenseType = {
  crossReferenceMarkers?: z.infer<typeof ArrayofstringsSchema>
  crossReferences?: z.infer<typeof CrossReferencesListSchema>
  definitions?: z.infer<typeof ArrayofstringsSchema>
  domains?: z.infer<typeof ArrayofstringsSchema>
  examples?: z.infer<typeof ExamplesListSchema>
  id?: string
  notes?: z.infer<typeof CategorizedTextListSchema>
  pronunciations?: z.infer<typeof PronunciationsListSchema>
  regions?: z.infer<typeof ArrayofstringsSchema>
  registers?: z.infer<typeof ArrayofstringsSchema>
  short_definitions?: z.infer<typeof ArrayofstringsSchema>
  subsenses?: SenseType[]
  thesaurusLinks?: z.infer<typeof ThesaurusLinkSchema>[]
  translations?: z.infer<typeof TranslationsListSchema>
  variantForms?: z.infer<typeof VariantFormsListSchema>
}

export const SenseSchema: z.ZodType<SenseType> = z
  .strictObject({
    crossReferenceMarkers: ArrayofstringsSchema.exactOptional(),
    crossReferences: CrossReferencesListSchema.exactOptional(),
    definitions: ArrayofstringsSchema.exactOptional(),
    domains: ArrayofstringsSchema.exactOptional(),
    examples: ExamplesListSchema.exactOptional(),
    id: z
      .string()
      .meta({ description: 'The id of the sense that is required for the delete procedure' })
      .exactOptional(),
    notes: CategorizedTextListSchema.exactOptional(),
    pronunciations: PronunciationsListSchema.exactOptional(),
    regions: ArrayofstringsSchema.exactOptional(),
    registers: ArrayofstringsSchema.exactOptional(),
    short_definitions: ArrayofstringsSchema.exactOptional(),
    subsenses: z
      .array(z.lazy(() => SenseSchema))
      .min(1)
      .meta({ description: 'Ordered list of subsenses of a sense' })
      .exactOptional(),
    thesaurusLinks: z
      .array(ThesaurusLinkSchema)
      .min(1)
      .meta({ description: 'Ordered list of links to the Thesaurus Dictionary' })
      .exactOptional(),
    translations: TranslationsListSchema.exactOptional(),
    variantForms: VariantFormsListSchema.exactOptional(),
  })
  .refine((val) => Object.keys(val).length >= 1)
  .meta({
    description:
      'A lexical sense represents the lexical meaning of a lexical entry when interpreted as referring to the corresponding ontology element',
  })

export type Sense = z.infer<typeof SenseSchema>

export const EntrySchema = z
  .strictObject({
    etymologies: ArrayofstringsSchema.exactOptional(),
    grammaticalFeatures: GrammaticalFeaturesListSchema.exactOptional(),
    homographNumber: z
      .string()
      .meta({
        description:
          'Identifies the homograph grouping. The last two digits identify different entries of the same homograph. The first one/two digits identify the homograph number.',
      })
      .exactOptional(),
    notes: CategorizedTextListSchema.exactOptional(),
    pronunciations: PronunciationsListSchema.exactOptional(),
    senses: z
      .array(SenseSchema)
      .min(1)
      .meta({ description: 'Complete list of senses' })
      .exactOptional(),
    variantForms: VariantFormsListSchema.exactOptional(),
  })
  .refine((val) => Object.keys(val).length >= 1)

export type Entry = z.infer<typeof EntrySchema>

export const FiltersSchema = z
  .object({
    metadata: z
      .object({})
      .meta({ description: 'Additional Information provided by OUP' })
      .exactOptional(),
    results: z
      .strictObject({
        entries: ArrayofstringsSchema.exactOptional(),
        inflections: ArrayofstringsSchema.exactOptional(),
        translations: ArrayofstringsSchema.exactOptional(),
        wordlist: ArrayofstringsSchema.exactOptional(),
      })
      .refine((val) => Object.keys(val).length >= 1)
      .meta({ description: 'A mapping of filters available per endpoints.' })
      .exactOptional(),
  })
  .meta({ description: 'Schema for the Filters endpoint.' })

export type Filters = z.infer<typeof FiltersSchema>

export const LexicalEntrySchema = z
  .strictObject({
    derivativeOf: ArrayOfRelatedEntriesSchema.exactOptional(),
    derivatives: ArrayOfRelatedEntriesSchema.exactOptional(),
    entries: z.array(EntrySchema).min(1).exactOptional(),
    grammaticalFeatures: GrammaticalFeaturesListSchema.exactOptional(),
    language: z.string().meta({ description: 'IANA language code' }),
    lexicalCategory: z
      .string()
      .meta({
        description:
          'A linguistic category of words (or more precisely lexical items), generally defined by the syntactic or morphological behaviour of the lexical item in question, such as noun or verb',
      }),
    notes: CategorizedTextListSchema.exactOptional(),
    pronunciations: PronunciationsListSchema.exactOptional(),
    text: z.string().meta({ description: 'A given written or spoken realisation of a an entry.' }),
    variantForms: VariantFormsListSchema.exactOptional(),
  })
  .meta({ description: 'Description of an entry for a particular part of speech' })

export type LexicalEntry = z.infer<typeof LexicalEntrySchema>

export const HeadwordEntrySchema = z
  .strictObject({
    id: z.string().meta({ description: 'The identifier of a word' }),
    language: z.string().meta({ description: 'IANA language code' }),
    lexicalEntries: z
      .array(LexicalEntrySchema)
      .min(1)
      .meta({
        description:
          'A grouping of various senses in a specific language, and a lexical category that relates to a word',
      }),
    pronunciations: PronunciationsListSchema.exactOptional(),
    type: z
      .string()
      .meta({ description: "The json object type. Could be 'headword', 'inflection' or 'phrase'" })
      .exactOptional(),
    word: z
      .string()
      .meta({ description: 'A given written or spoken realisation of a an entry, lowercased.' }),
  })
  .meta({ description: 'Description of a word' })

export type HeadwordEntry = z.infer<typeof HeadwordEntrySchema>

export const InflectionsListSchema = z
  .array(
    z.strictObject({
      id: z.string().meta({ description: 'The identifier of the word' }),
      text: z.string(),
    }),
  )
  .min(1)
  .meta({
    description:
      'A grouping of the modifications of a word to express different grammatical categories',
  })

export type InflectionsList = z.infer<typeof InflectionsListSchema>

export const LemmatronLexicalEntrySchema = z
  .strictObject({
    grammaticalFeatures: GrammaticalFeaturesListSchema.exactOptional(),
    inflectionOf: InflectionsListSchema,
    language: z.string().meta({ description: 'IANA language code' }),
    lexicalCategory: z
      .string()
      .meta({
        description:
          'A linguistic category of words (or more precisely lexical items), generally defined by the syntactic or morphological behaviour of the lexical item in question, such as noun or verb',
      }),
    text: z.string().meta({ description: 'A given written or spoken realisation of a an entry.' }),
  })
  .meta({
    description: 'Description of an entry for a particular part of speech and grammatical features',
  })

export type LemmatronLexicalEntry = z.infer<typeof LemmatronLexicalEntrySchema>

export const HeadwordLemmatronSchema = z
  .strictObject({
    id: z.string().meta({ description: 'The identifier of a word' }),
    language: z.string().meta({ description: 'IANA language code' }),
    lexicalEntries: z
      .array(LemmatronLexicalEntrySchema)
      .min(1)
      .meta({
        description:
          'A grouping of various senses in a specific language, and a lexical category that relates to a word',
      }),
    type: z
      .string()
      .meta({ description: "The json object type. Could be 'headword', 'inflection' or 'phrase'" })
      .exactOptional(),
    word: z
      .string()
      .meta({ description: 'A given written or spoken realisation of a an entry, lowercased.' }),
  })
  .meta({ description: 'Description of an inflected form of a word' })

export type HeadwordLemmatron = z.infer<typeof HeadwordLemmatronSchema>

export const SynonymsAntonymsSchema = z
  .array(
    z.strictObject({
      domains: ArrayofstringsSchema.exactOptional(),
      id: z.string(),
      language: z.string().exactOptional(),
      regions: ArrayofstringsSchema.exactOptional(),
      registers: ArrayofstringsSchema.exactOptional(),
      text: z.string(),
    }),
  )
  .min(1)

export type SynonymsAntonyms = z.infer<typeof SynonymsAntonymsSchema>

type ThesaurusSenseType = {
  antonyms?: z.infer<typeof SynonymsAntonymsSchema>
  domains?: z.infer<typeof ArrayofstringsSchema>
  examples?: z.infer<typeof ExamplesListSchema>
  id?: string
  regions?: z.infer<typeof ArrayofstringsSchema>
  registers?: z.infer<typeof ArrayofstringsSchema>
  subsenses?: ThesaurusSenseType[]
  synonyms?: z.infer<typeof SynonymsAntonymsSchema>
}

export const ThesaurusSenseSchema: z.ZodType<ThesaurusSenseType> = z
  .strictObject({
    antonyms: SynonymsAntonymsSchema.exactOptional(),
    domains: ArrayofstringsSchema.exactOptional(),
    examples: ExamplesListSchema.exactOptional(),
    id: z
      .string()
      .meta({ description: 'The id of the sense that is required for the delete procedure' })
      .exactOptional(),
    regions: ArrayofstringsSchema.exactOptional(),
    registers: ArrayofstringsSchema.exactOptional(),
    subsenses: z
      .array(z.lazy(() => ThesaurusSenseSchema))
      .min(1)
      .meta({ description: 'subsenses of word' })
      .exactOptional(),
    synonyms: SynonymsAntonymsSchema.exactOptional(),
  })
  .refine((val) => Object.keys(val).length >= 1)
  .meta({
    description:
      'A lexical sense represents the lexical meaning of a lexical entry when interpreted as referring to the corresponding ontology element',
  })

export type ThesaurusSense = z.infer<typeof ThesaurusSenseSchema>

export const ThesaurusEntrySchema = z
  .strictObject({
    homographNumber: z
      .string()
      .meta({
        description:
          'Identifies the homograph grouping. The last two digits identify different entries of the same homograph. The first one/two digits identify the homograph number.',
      })
      .exactOptional(),
    senses: z
      .array(ThesaurusSenseSchema)
      .min(1)
      .meta({ description: 'Complete list of senses' })
      .exactOptional(),
    variantForms: VariantFormsListSchema.exactOptional(),
  })
  .refine((val) => Object.keys(val).length >= 1)

export type ThesaurusEntry = z.infer<typeof ThesaurusEntrySchema>

export const ThesaurusLexicalEntrySchema = z
  .strictObject({
    entries: z.array(ThesaurusEntrySchema).min(1).exactOptional(),
    language: z.string().meta({ description: 'IANA language code' }),
    lexicalCategory: z
      .string()
      .meta({
        description:
          'A linguistic category of words (or more precisely lexical items), generally defined by the syntactic or morphological behaviour of the lexical item in question, such as noun or verb',
      }),
    text: z.string().meta({ description: 'A given written or spoken realisation of a an entry.' }),
    variantForms: VariantFormsListSchema.exactOptional(),
  })
  .meta({ description: 'Description of an entry for a particular part of speech' })

export type ThesaurusLexicalEntry = z.infer<typeof ThesaurusLexicalEntrySchema>

export const HeadwordThesaurusSchema = z
  .strictObject({
    id: z.string().meta({ description: 'The identifier of a word' }),
    language: z.string().meta({ description: 'IANA language code' }),
    lexicalEntries: z
      .array(ThesaurusLexicalEntrySchema)
      .min(1)
      .meta({
        description:
          'A grouping of various senses in a specific language, and a lexical category that relates to a word',
      }),
    type: z
      .string()
      .meta({ description: "The json object type. Could be 'headword', 'inflection' or 'phrase'" })
      .exactOptional(),
    word: z
      .string()
      .meta({ description: 'A given written or spoken realisation of a an entry, lowercased.' }),
  })
  .meta({ description: 'description of thesaurus information of a word' })

export type HeadwordThesaurus = z.infer<typeof HeadwordThesaurusSchema>

export const LanguagesSchema = z
  .object({
    metadata: z
      .object({})
      .meta({ description: 'Additional Information provided by OUP' })
      .exactOptional(),
    results: z
      .array(
        z
          .strictObject({
            region: z.string().meta({ description: 'Name of region.' }).exactOptional(),
            source: z.string().meta({ description: 'Name of source dictionary.' }).exactOptional(),
            sourceLanguage: z
              .object({
                id: z.string().meta({ description: 'IANA language code' }).exactOptional(),
                language: z.string().meta({ description: 'Language label.' }).exactOptional(),
              })
              .meta({ description: 'Source language of the results' })
              .exactOptional(),
            targetLanguage: z
              .object({
                id: z.string().meta({ description: 'IANA language code' }).exactOptional(),
                language: z.string().meta({ description: 'Language label.' }).exactOptional(),
              })
              .meta({ description: 'Translation language of the results' })
              .exactOptional(),
            type: z
              .enum(['monolingual', 'bilingual'])
              .meta({ description: 'whether monolingual or bilingual.' })
              .exactOptional(),
          })
          .refine((val) => Object.keys(val).length >= 1),
      )
      .min(1)
      .meta({ description: 'A list of languages available.' })
      .exactOptional(),
  })
  .meta({ description: 'Schema for the languages endpoint.' })

export type Languages = z.infer<typeof LanguagesSchema>

export const LemmatronSchema = z
  .object({
    metadata: z
      .object({})
      .meta({ description: 'Additional Information provided by OUP' })
      .exactOptional(),
    results: z
      .array(HeadwordLemmatronSchema)
      .min(1)
      .meta({ description: 'A list of inflections matching a given word' })
      .exactOptional(),
  })
  .meta({ description: 'Schema for the inflections endpoint.' })

export type Lemmatron = z.infer<typeof LemmatronSchema>

export const NgramsResultSchema = z
  .object({
    metadata: z
      .object({})
      .meta({ description: 'Additional Information provided by OUP' })
      .exactOptional(),
    results: z
      .array(
        z
          .looseObject({
            frequency: z
              .int()
              .meta({
                description:
                  'The number of times the ngram (a sequence of n words) appears in the corpus',
              }),
            tokens: z.array(z.string()).min(1).meta({ description: 'A list of tokens' }),
          })
          .meta({ description: 'Ngrams matching the given options' }),
      )
      .min(0)
      .meta({ description: 'A list of found ngrams along with their frequencies' })
      .exactOptional(),
  })
  .meta({ description: 'Schema for corpus ngrams.' })

export type NgramsResult = z.infer<typeof NgramsResultSchema>

export const RegionsSchema = z
  .object({
    metadata: z
      .object({})
      .meta({ description: 'Additional Information provided by OUP' })
      .exactOptional(),
    results: z
      .record(z.string(), ArrayofstringsSchema)
      .meta({ description: 'A mapping of regions available.' })
      .exactOptional(),
  })
  .meta({ description: 'Schema for region endpoint.' })

export type Regions = z.infer<typeof RegionsSchema>

export const RetrieveEntrySchema = z
  .object({
    metadata: z
      .object({})
      .meta({ description: 'Additional Information provided by OUP' })
      .exactOptional(),
    results: z
      .array(HeadwordEntrySchema)
      .min(1)
      .meta({ description: 'A list of entries and all the data related to them' })
      .exactOptional(),
  })
  .meta({ description: "Schema for the 'entries' endpoints" })

export type RetrieveEntry = z.infer<typeof RetrieveEntrySchema>

export const SentencesLexicalEntrySchema = z
  .strictObject({
    grammaticalFeatures: GrammaticalFeaturesListSchema.exactOptional(),
    language: z.string().meta({ description: 'IANA language code' }),
    lexicalCategory: z
      .string()
      .meta({
        description:
          'A linguistic category of words (or more precisely lexical items), generally defined by the syntactic or morphological behaviour of the lexical item in question, such as noun or verb',
      })
      .exactOptional(),
    sentences: ExamplesListSchema,
    text: z.string().meta({ description: 'A given written or spoken realisation of a an entry.' }),
  })
  .meta({ description: 'Description of an entry for a particular part of speech' })

export type SentencesLexicalEntry = z.infer<typeof SentencesLexicalEntrySchema>

export const SentencesEntrySchema = z
  .strictObject({
    id: z.string().meta({ description: 'The identifier of a word' }),
    language: z.string().meta({ description: 'IANA language code' }),
    lexicalEntries: z
      .array(SentencesLexicalEntrySchema)
      .min(1)
      .meta({
        description:
          'A grouping of various senses in a specific language, and a lexical category that relates to a word',
      }),
    type: z
      .string()
      .meta({ description: "The json object type. Could be 'headword', 'inflection' or 'phrase'" })
      .exactOptional(),
    word: z
      .string()
      .meta({ description: 'A given written or spoken realisation of a an entry, lowercased.' }),
  })
  .meta({ description: 'Description of a word' })

export type SentencesEntry = z.infer<typeof SentencesEntrySchema>

export const SentencesResultsSchema = z
  .object({
    metadata: z
      .object({})
      .meta({ description: 'Additional Information provided by OUP' })
      .exactOptional(),
    results: z
      .array(SentencesEntrySchema)
      .min(1)
      .meta({ description: 'A list of entries and all the data related to them' })
      .exactOptional(),
  })
  .meta({ description: "Schema for the 'sentences' endpoint" })

export type SentencesResults = z.infer<typeof SentencesResultsSchema>

export const StatsWordResultSchema = z
  .object({
    metadata: z
      .object({})
      .meta({ description: 'Additional Information provided by OUP' })
      .exactOptional(),
    result: z
      .looseObject({
        frequency: z
          .int()
          .meta({ description: 'The number of times a word appears in the entire corpus' }),
        lemma: z
          .string()
          .meta({
            description:
              'A lemma of the word (e.g., wordforms "lay", "laid" and "laying" have all lemma "lay")',
          })
          .exactOptional(),
        lexicalCategory: z
          .string()
          .meta({ description: "A lexical category such as 'verb' or 'noun'" })
          .exactOptional(),
        matchCount: z
          .int()
          .meta({
            description:
              'The number of database records that matched the query params (stated frequency is the sum of the individual frequencies)',
          }),
        normalizedFrequency: z
          .int()
          .meta({
            description: 'The number of times a word appears on average in 1 million words',
          }),
        trueCase: z
          .string()
          .meta({
            description:
              'A given written realisation of a an entry (e.g., "lay") usually lower case',
          })
          .exactOptional(),
        wordform: z
          .string()
          .meta({
            description: 'A given written realisation of a an entry (e.g., "Lay") preserving case',
          })
          .exactOptional(),
      })
      .meta({ description: 'Frequency information for a given entity' })
      .exactOptional(),
  })
  .meta({
    description:
      'Schema for lexi-stats results for a word/trueCase/lemma/lexicalCategory returned as a frequency',
  })

export type StatsWordResult = z.infer<typeof StatsWordResultSchema>

export const StatsWordResultListSchema = z
  .object({
    metadata: z
      .object({})
      .meta({ description: 'Additional Information provided by OUP' })
      .exactOptional(),
    results: z
      .array(
        z
          .looseObject({
            frequency: z
              .int()
              .meta({ description: 'The number of times a word appears in the entire corpus' }),
            lemma: z.string().meta({ description: 'A lemma of the word.' }),
            lexicalCategory: z
              .string()
              .meta({ description: "A lexical category such as 'verb' or 'noun'" }),
            normalizedFrequency: z
              .int()
              .meta({
                description: 'The number of times a word appears on average in 1 million words',
              }),
            trueCase: z
              .string()
              .meta({
                description:
                  'A given written realisation of a an entry (e.g., "lay") usually lower case',
              }),
            wordform: z
              .string()
              .meta({
                description:
                  'A given written realisation of a an entry (e.g., "lay") preserving case',
              }),
          })
          .meta({ description: 'Statistical information about a word' }),
      )
      .min(0)
      .meta({ description: 'A list of found words along with their frequencies' })
      .exactOptional(),
  })
  .meta({
    description:
      'Schema for lexi-stats results for a word/trueCase/lemma/lexicalCategory returned as a list of frequencies per wordform-trueCase-lemma-lexicalCategory entry.',
  })

export type StatsWordResultList = z.infer<typeof StatsWordResultListSchema>

export const ThesaurusSchema = z
  .object({
    metadata: z
      .object({})
      .meta({ description: 'Additional Information provided by OUP' })
      .exactOptional(),
    results: z
      .array(HeadwordThesaurusSchema)
      .min(1)
      .meta({ description: 'A list of found synonyms or antonyms' })
      .exactOptional(),
  })
  .meta({ description: 'Schema for thesaurus endpoint' })

export type Thesaurus = z.infer<typeof ThesaurusSchema>

export const UtilityLabelsSchema = z
  .object({
    metadata: z
      .object({})
      .meta({ description: 'Additional Information provided by OUP' })
      .exactOptional(),
    results: z
      .record(
        z.string(),
        z
          .object({ en: z.string().meta({ description: 'Label in English' }).exactOptional() })
          .meta({
            description:
              'the list of labels for an object. Every object can be a lexical category, or a register, or a domain.',
          }),
      )
      .meta({ description: 'Mapping of labels available.' })
      .exactOptional(),
  })
  .meta({ description: 'Schema for lexicalcategories, registers utility endpoints.' })

export type UtilityLabels = z.infer<typeof UtilityLabelsSchema>

export const WordlistSchema = z
  .object({
    metadata: z
      .object({})
      .meta({ description: 'Additional Information provided by OUP' })
      .exactOptional(),
    results: z
      .array(
        z
          .looseObject({
            id: z.string().meta({ description: 'The identifier of a word' }),
            matchString: z.string().nullable().exactOptional(),
            matchType: z.string().exactOptional(),
            region: z.string().meta({ description: 'Name of region.' }).exactOptional(),
            word: z
              .string()
              .meta({
                description: 'A given written or spoken realisation of a an entry, lowercased.',
              }),
          })
          .meta({ description: 'Description of found word' }),
      )
      .min(0)
      .meta({ description: 'A list of found words' })
      .exactOptional(),
  })
  .meta({ description: 'Schema for wordlist endpoint.' })

export type Wordlist = z.infer<typeof WordlistSchema>

export const AppIdParamsSchema = z.string().default('5037d509')
export const AppKeyParamsSchema = z.string().default('4dc1aebaa63721f0f8e79a55e2514bc7')
export const EntriesWordIdParamsSchema = z.string().default('ace')
export const KeyValFiltersParamsSchema = z.preprocess((val) => {
  if (typeof val !== 'string') return val
  const text = val
  return text === '' ? [] : text.split(',')
}, z.string().default('grammaticalFeatures=singular,past;lexicalCategory=noun'))
export const MonolingualLemmatronSourceLangParamsSchema = z.enum([
  'en',
  'es',
  'hi',
  'nso',
  'tn',
  'zu',
  'de',
  'pt',
])
export const MonolingualSourceLangParamsSchema = z.enum([
  'en',
  'es',
  'lv',
  'hi',
  'sw',
  'ta',
  'gu',
  'fr',
])
export const MonolingualWordlistSourceLangParamsSchema = z.enum([
  'en',
  'es',
  'hi',
  'lv',
  'sw',
  'ta',
  'gu',
])
export const ThesaurusSourceLangParamsSchema = z.literal('en')

export const getDomainsSourceDomainsLanguageTargetDomainsLanguageHandler = defineHandler({
  param: z.object({
    source_domains_language: z.enum(['en', 'es', 'nso', 'zu', 'ur', 'de', 'pt']),
    target_domains_language: z.enum(['es', 'nso', 'zu', 'ms', 'id', 'tn', 'ro', 'de', 'pt']),
  }),
  header: z.object({
    app_id: z.string().default('5037d509'),
    app_key: z.string().default('4dc1aebaa63721f0f8e79a55e2514bc7'),
  }),
  response: UtilityLabelsSchema,
})

export const getDomainsSourceLanguageHandler = defineHandler({
  param: z.object({
    source_language: z.enum(['en', 'es', 'nso', 'zu', 'hi', 'sw', 'ur', 'de', 'pt', 'ta', 'gu']),
  }),
  header: z.object({
    app_id: z.string().default('5037d509'),
    app_key: z.string().default('4dc1aebaa63721f0f8e79a55e2514bc7'),
  }),
  response: UtilityLabelsSchema,
})

export const getEntriesSourceLanguageWordIdSentencesHandler = defineHandler({
  param: z.object({ source_language: z.enum(['en', 'es']), word_id: z.string().default('ace') }),
  header: z.object({
    app_id: z.string().default('5037d509'),
    app_key: z.string().default('4dc1aebaa63721f0f8e79a55e2514bc7'),
  }),
  response: SentencesResultsSchema,
})

export const getEntriesSourceLangWordIdHandler = defineHandler({
  param: z.object({
    source_lang: z.enum(['en', 'es', 'lv', 'hi', 'sw', 'ta', 'gu', 'fr']),
    word_id: z.string().default('ace'),
  }),
  header: z.object({
    app_id: z.string().default('5037d509'),
    app_key: z.string().default('4dc1aebaa63721f0f8e79a55e2514bc7'),
  }),
  response: RetrieveEntrySchema,
})

export const getEntriesSourceLangWordIdAntonymsHandler = defineHandler({
  param: z.object({ source_lang: z.literal('en'), word_id: z.string().default('ace') }),
  header: z.object({
    app_id: z.string().default('5037d509'),
    app_key: z.string().default('4dc1aebaa63721f0f8e79a55e2514bc7'),
  }),
  response: ThesaurusSchema,
})

export const getEntriesSourceLangWordIdRegionsRegionHandler = defineHandler({
  param: z.object({
    source_lang: z.literal('en'),
    word_id: z.string().default('ace'),
    region: z.enum(['gb', 'us']),
  }),
  header: z.object({
    app_id: z.string().default('5037d509'),
    app_key: z.string().default('4dc1aebaa63721f0f8e79a55e2514bc7'),
  }),
  response: RetrieveEntrySchema,
})

export const getEntriesSourceLangWordIdSynonymsHandler = defineHandler({
  param: z.object({ source_lang: z.literal('en'), word_id: z.string().default('ace') }),
  header: z.object({
    app_id: z.string().default('5037d509'),
    app_key: z.string().default('4dc1aebaa63721f0f8e79a55e2514bc7'),
  }),
  response: ThesaurusSchema,
})

export const getEntriesSourceLangWordIdSynonymsAntonymsHandler = defineHandler({
  param: z.object({ source_lang: z.literal('en'), word_id: z.string().default('ace') }),
  header: z.object({
    app_id: z.string().default('5037d509'),
    app_key: z.string().default('4dc1aebaa63721f0f8e79a55e2514bc7'),
  }),
  response: ThesaurusSchema,
})

export const getEntriesSourceLangWordIdFiltersHandler = defineHandler({
  param: z.object({
    source_lang: z.enum(['en', 'es', 'lv', 'hi', 'sw', 'ta', 'gu', 'fr']),
    word_id: z.string().default('ace'),
    filters: z.string().default('grammaticalFeatures=singular,past;lexicalCategory=noun'),
  }),
  header: z.object({
    app_id: z.string().default('5037d509'),
    app_key: z.string().default('4dc1aebaa63721f0f8e79a55e2514bc7'),
  }),
  response: RetrieveEntrySchema,
})

export const getEntriesSourceTranslationLanguageWordIdTranslationsTargetTranslationLanguageHandler =
  defineHandler({
    param: z.object({
      source_translation_language: z.enum([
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
      word_id: z.string().default('change'),
      target_translation_language: z.enum(['es', 'nso', 'zu', 'ms', 'id', 'tn', 'ro', 'de', 'pt']),
    }),
    header: z.object({
      app_id: z.string().default('5037d509'),
      app_key: z.string().default('4dc1aebaa63721f0f8e79a55e2514bc7'),
    }),
    response: RetrieveEntrySchema,
  })

export const getFiltersHandler = defineHandler({
  header: z.object({
    app_id: z.string().default('5037d509'),
    app_key: z.string().default('4dc1aebaa63721f0f8e79a55e2514bc7'),
  }),
  response: FiltersSchema,
})

export const getFiltersEndpointHandler = defineHandler({
  param: z.object({ endpoint: z.enum(['entries', 'inflections', 'translations']) }),
  header: z.object({
    app_id: z.string().default('5037d509'),
    app_key: z.string().default('4dc1aebaa63721f0f8e79a55e2514bc7'),
  }),
  response: FiltersSchema,
})

export const getGrammaticalFeaturesSourceLanguageHandler = defineHandler({
  param: z.object({
    source_language: z.enum([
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
  header: z.object({
    app_id: z.string().default('5037d509'),
    app_key: z.string().default('4dc1aebaa63721f0f8e79a55e2514bc7'),
  }),
  response: UtilityLabelsSchema,
})

export const getInflectionsSourceLangWordIdFiltersHandler = defineHandler({
  param: z.object({
    source_lang: z.enum(['en', 'es', 'hi', 'nso', 'tn', 'zu', 'de', 'pt']),
    filters: z.string().default('grammaticalFeatures=singular,past;lexicalCategory=noun'),
    word_id: z.string().default('swimming'),
  }),
  header: z.object({
    app_id: z.string().default('5037d509'),
    app_key: z.string().default('4dc1aebaa63721f0f8e79a55e2514bc7'),
  }),
  response: LemmatronSchema,
})

export const getLanguagesHandler = defineHandler({
  query: z.object({
    sourceLanguage: z
      .enum([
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
      ])
      .exactOptional(),
    targetLanguage: z
      .enum(['es', 'en', 'lv', 'nso', 'zu', 'ms', 'id', 'tn', 'ur', 'hi', 'sw', 'ro'])
      .exactOptional(),
  }),
  header: z.object({
    app_id: z.string().default('5037d509'),
    app_key: z.string().default('4dc1aebaa63721f0f8e79a55e2514bc7'),
  }),
  response: LanguagesSchema,
})

export const getLexicalcategoriesLanguageHandler = defineHandler({
  param: z.object({
    language: z.enum([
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
  header: z.object({
    app_id: z.string().default('5037d509'),
    app_key: z.string().default('4dc1aebaa63721f0f8e79a55e2514bc7'),
  }),
  response: UtilityLabelsSchema,
})

export const getRegionsSourceLanguageHandler = defineHandler({
  param: z.object({ source_language: z.literal('en') }),
  header: z.object({
    app_id: z.string().default('5037d509'),
    app_key: z.string().default('4dc1aebaa63721f0f8e79a55e2514bc7'),
  }),
  response: RegionsSchema,
})

export const getRegistersSourceLanguageHandler = defineHandler({
  param: z.object({
    source_language: z.enum([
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
  header: z.object({
    app_id: z.string().default('5037d509'),
    app_key: z.string().default('4dc1aebaa63721f0f8e79a55e2514bc7'),
  }),
  response: UtilityLabelsSchema,
})

export const getRegistersSourceRegisterLanguageTargetRegisterLanguageHandler = defineHandler({
  param: z.object({
    source_register_language: z.enum(['en', 'es', 'ms', 'id', 'ur', 'de', 'pt']),
    target_register_language: z.enum(['es', 'en', 'nso', 'zu', 'ms', 'id', 'tn', 'ro', 'de', 'pt']),
  }),
  header: z.object({
    app_id: z.string().default('5037d509'),
    app_key: z.string().default('4dc1aebaa63721f0f8e79a55e2514bc7'),
  }),
  response: UtilityLabelsSchema,
})

export const getSearchSourceLangHandler = defineHandler({
  param: z.object({ source_lang: z.enum(['en', 'es', 'hi', 'lv', 'sw', 'ta', 'gu']) }),
  query: z.object({
    q: z.string().default('eye').exactOptional(),
    prefix: z
      .union([z.literal('false'), z.literal('true')])
      .default('false')
      .exactOptional(),
    regions: z.string().exactOptional(),
    limit: z.string().exactOptional(),
    offset: z.string().exactOptional(),
  }),
  header: z.object({
    app_id: z.string().default('5037d509'),
    app_key: z.string().default('4dc1aebaa63721f0f8e79a55e2514bc7'),
  }),
  response: WordlistSchema,
})

export const getSearchSourceSearchLanguageTranslationsTargetSearchLanguageHandler = defineHandler({
  param: z.object({
    source_search_language: z.enum(['en', 'es', 'nso', 'zu', 'ms', 'id', 'tn', 'ur', 'de', 'pt']),
    target_search_language: z.enum(['es', 'nso', 'zu', 'ms', 'id', 'tn', 'ro', 'de', 'pt']),
  }),
  query: z.object({
    q: z.string().default('eye').exactOptional(),
    prefix: z
      .union([z.literal('false'), z.literal('true')])
      .default('false')
      .exactOptional(),
    regions: z.string().exactOptional(),
    limit: z.string().exactOptional(),
    offset: z.string().exactOptional(),
  }),
  header: z.object({
    app_id: z.string().default('5037d509'),
    app_key: z.string().default('4dc1aebaa63721f0f8e79a55e2514bc7'),
  }),
  response: WordlistSchema,
})

export const getStatsFrequencyNgramsSourceLangCorpusNgramSizeIndexHandler = defineHandler({
  param: z.object({
    source_lang: z.string().default('en'),
    corpus: z.string().default('nmc'),
    'ngram-size': z.string().default('2'),
  }),
  query: z.object({
    tokens: z.string().default('a word').exactOptional(),
    contains: z.string().exactOptional(),
    punctuation: z.string().exactOptional(),
    format: z.string().default('oup').exactOptional(),
    minFrequency: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    maxFrequency: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    minDocumentFrequency: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    maxDocumentFrequency: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    collate: z.string().exactOptional(),
    sort: z.string().exactOptional(),
    offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64()).default(100n).exactOptional(),
  }),
  header: z.object({
    app_id: z.string().default('5037d509'),
    app_key: z.string().default('4dc1aebaa63721f0f8e79a55e2514bc7'),
  }),
  response: NgramsResultSchema,
})

export const getStatsFrequencyWordSourceLangIndexHandler = defineHandler({
  param: z.object({ source_lang: z.string().default('en') }),
  query: z.object({
    corpus: z.string().default('nmc').exactOptional(),
    wordform: z.string().exactOptional(),
    trueCase: z.string().exactOptional(),
    lemma: z.string().default('test').exactOptional(),
    lexicalCategory: z.string().exactOptional(),
  }),
  header: z.object({
    app_id: z.string().default('5037d509'),
    app_key: z.string().default('4dc1aebaa63721f0f8e79a55e2514bc7'),
  }),
  response: StatsWordResultSchema,
})

export const getStatsFrequencyWordsSourceLangIndexHandler = defineHandler({
  param: z.object({ source_lang: z.string().default('en') }),
  query: z.object({
    corpus: z.string().default('nmc').exactOptional(),
    wordform: z.string().exactOptional(),
    trueCase: z.string().exactOptional(),
    lemma: z.string().default('test').exactOptional(),
    lexicalCategory: z.string().exactOptional(),
    grammaticalFeatures: z.string().exactOptional(),
    sort: z.string().exactOptional(),
    collate: z.string().exactOptional(),
    minFrequency: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    maxFrequency: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    minNormalizedFrequency: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      )
      .exactOptional(),
    maxNormalizedFrequency: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      )
      .exactOptional(),
    offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64()).default(100n).exactOptional(),
  }),
  header: z.object({
    app_id: z.string().default('5037d509'),
    app_key: z.string().default('4dc1aebaa63721f0f8e79a55e2514bc7'),
  }),
  response: StatsWordResultListSchema,
})

export const getWordlistSourceLangFiltersAdvancedHandler = defineHandler({
  param: z.object({
    source_lang: z.enum(['en', 'es', 'hi', 'lv', 'sw', 'ta', 'gu']),
    filters_advanced: z.string().default('lexicalCategory=Noun;domains=sport'),
  }),
  query: z.object({
    exclude: z.string().exactOptional(),
    exclude_senses: z.string().exactOptional(),
    exclude_prime_senses: z.string().exactOptional(),
    word_length: z.string().default('>5,<10').exactOptional(),
    prefix: z.string().default('goal').exactOptional(),
    exact: z
      .union([z.literal('false'), z.literal('true')])
      .default('false')
      .exactOptional(),
    limit: z.string().exactOptional(),
    offset: z.string().exactOptional(),
  }),
  header: z.object({
    app_id: z.string().default('5037d509'),
    app_key: z.string().default('4dc1aebaa63721f0f8e79a55e2514bc7'),
  }),
  response: WordlistSchema,
})

export const getWordlistSourceLangFiltersBasicHandler = defineHandler({
  param: z.object({
    source_lang: z.enum(['en', 'es', 'hi', 'lv', 'sw', 'ta', 'gu']),
    filters_basic: z.string().default('registers=Rare;domains=Art'),
  }),
  query: z.object({ limit: z.string().exactOptional(), offset: z.string().exactOptional() }),
  header: z.object({
    app_id: z.string().default('5037d509'),
    app_key: z.string().default('4dc1aebaa63721f0f8e79a55e2514bc7'),
  }),
  response: WordlistSchema,
})
