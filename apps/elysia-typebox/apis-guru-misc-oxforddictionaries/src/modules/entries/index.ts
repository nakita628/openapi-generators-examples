import { Elysia, t } from 'elysia'
import {
  ArrayOfRelatedEntriesSchema,
  CategorizedTextListSchema,
  CrossReferencesListSchema,
  EntrySchema,
  ExamplesListSchema,
  GrammaticalFeaturesListSchema,
  HeadwordEntrySchema,
  HeadwordThesaurusSchema,
  PronunciationsListSchema,
  RetrieveEntrySchema,
  SenseSchema,
  SentencesEntrySchema,
  SentencesLexicalEntrySchema,
  SentencesResultsSchema,
  SynonymsAntonymsSchema,
  ThesaurusSchema,
  ThesaurusEntrySchema,
  ThesaurusLexicalEntrySchema,
  ThesaurusSenseSchema,
  TranslationsListSchema,
  VariantFormsListSchema,
  ArrayofstringsSchema,
  LexicalEntrySchema,
  ThesaurusLinkSchema,
} from '../../components/schemas'
import { EntriesModel } from './model'

export const entries = new Elysia()
  .model({
    ArrayOfRelatedEntries: ArrayOfRelatedEntriesSchema,
    CategorizedTextList: CategorizedTextListSchema,
    CrossReferencesList: CrossReferencesListSchema,
    Entry: EntrySchema,
    ExamplesList: ExamplesListSchema,
    GrammaticalFeaturesList: GrammaticalFeaturesListSchema,
    HeadwordEntry: HeadwordEntrySchema,
    HeadwordThesaurus: HeadwordThesaurusSchema,
    PronunciationsList: PronunciationsListSchema,
    RetrieveEntry: RetrieveEntrySchema,
    Sense: SenseSchema,
    SentencesEntry: SentencesEntrySchema,
    SentencesLexicalEntry: SentencesLexicalEntrySchema,
    SentencesResults: SentencesResultsSchema,
    SynonymsAntonyms: SynonymsAntonymsSchema,
    Thesaurus: ThesaurusSchema,
    ThesaurusEntry: ThesaurusEntrySchema,
    ThesaurusLexicalEntry: ThesaurusLexicalEntrySchema,
    ThesaurusSense: ThesaurusSenseSchema,
    TranslationsList: TranslationsListSchema,
    VariantFormsList: VariantFormsListSchema,
    Arrayofstrings: ArrayofstringsSchema,
    LexicalEntry: LexicalEntrySchema,
    ThesaurusLink: ThesaurusLinkSchema,
  })
  .get('/entries/:source_translation_language/:word_id/sentences', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EntriesModel.getEntriesBySource_translation_languageByWord_idSentencesParams,
    headers: EntriesModel.getEntriesBySource_translation_languageByWord_idSentencesHeaders,
    response: { 200: 'SentencesResults', 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['The Sentence Dictionary'],
      summary: 'Retrieve corpus sentences for a given word',
      description:
        '\nUse this to retrieve sentences extracted from  corpora which show how a word is used in the language. This is available for English and Spanish. For English, the sentences are linked to the correct [sense](documentation/glossary?term=sense) of the word in the dictionary. In Spanish, they are linked at the [headword](documentation/glossary?term=headword) level.\n  <div id="sentences"></div>\n',
      operationId: 'getEntriesBySource_translation_languageByWord_idSentences',
    },
  })
  .get('/entries/:source_translation_language/:word_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EntriesModel.getEntriesBySource_translation_languageByWord_idParams,
    headers: EntriesModel.getEntriesBySource_translation_languageByWord_idHeaders,
    response: { 200: 'RetrieveEntry', 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Dictionary entries'],
      summary: 'Retrieve dictionary information for a given word',
      description:
        "\nUse this to retrieve definitions, [pronunciations](documentation/glossary?term=pronunciation), example sentences, [grammatical information](documentation/glossary?term=grammaticalfeatures) and [word origins](documentation/glossary?term=etymology). It only works for dictionary [headwords](documentation/glossary?term=headword), so you may need to use the [Lemmatron](documentation/glossary?term=lemma) first if your input is likely to be an [inflected](documentation/glossary?term=inflection) form (e.g., 'swimming'). This would return the linked [headword](documentation/glossary?term=headword) (e.g., 'swim') which you can then use in the Entries endpoint. Unless specified using a region filter, the default lookup will be the Oxford Dictionary of English (GB). \n  <div id=\"dictionary_entries\"></div>\n",
      operationId: 'getEntriesBySource_translation_languageByWord_id',
    },
  })
  .get('/entries/:source_translation_language/:word_id/antonyms', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EntriesModel.getEntriesBySource_translation_languageByWord_idAntonymsParams,
    headers: EntriesModel.getEntriesBySource_translation_languageByWord_idAntonymsHeaders,
    response: { 200: 'Thesaurus', 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Thesaurus'],
      summary: 'Retrieve words that mean the opposite',
      description:
        '\nRetrieve words that are opposite in meaning to the input word ([antonym](documentation/glossary?term=thesaurus)).\n\n  <div id="antonyms"></div>\n',
      operationId: 'getEntriesBySource_translation_languageByWord_idAntonyms',
    },
  })
  .get(
    '/entries/:source_translation_language/:word_id/regions=:region',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EntriesModel.getEntriesBySourceTranslationLanguageByWordIdRegionsByRegionParams,
      headers: EntriesModel.getEntriesBySourceTranslationLanguageByWordIdRegionsByRegionHeaders,
      response: { 200: 'RetrieveEntry', 404: t.Void(), 500: t.Void() },
      detail: {
        tags: ['Dictionary entries'],
        summary: 'Specify GB or US dictionary for English entry search',
        description:
          '\nUSe this filter to restrict the lookup to either our Oxford Dictionary of English (GB) or New Oxford American Dictionary (US).\n',
        operationId: 'getEntriesBySource_translation_languageByWord_idRegions=ByRegion',
      },
    },
  )
  .get('/entries/:source_translation_language/:word_id/synonyms', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EntriesModel.getEntriesBySource_translation_languageByWord_idSynonymsParams,
    headers: EntriesModel.getEntriesBySource_translation_languageByWord_idSynonymsHeaders,
    response: { 200: 'Thesaurus', 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Thesaurus'],
      summary: 'Retrieve words that are similar',
      description:
        '\nUse this to retrieve words that are similar in meaning to the input word ([synonym](documentation/glossary?term=synonym)).\n\n  <div id="synonyms"></div>\n',
      operationId: 'getEntriesBySource_translation_languageByWord_idSynonyms',
    },
  })
  .get(
    '/entries/:source_translation_language/:word_id/synonyms;antonyms',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EntriesModel.getEntriesBySourceTranslationLanguageByWordIdSynonymsAntonymsParams,
      headers: EntriesModel.getEntriesBySourceTranslationLanguageByWordIdSynonymsAntonymsHeaders,
      response: { 200: 'Thesaurus', 404: t.Void(), 500: t.Void() },
      detail: {
        tags: ['Thesaurus'],
        summary: 'Retrieve synonyms and antonyms for a given word',
        description:
          '\nRetrieve available [synonyms](documentation/glossary?term=thesaurus) and [antonyms](documentation/glossary?term=thesaurus) for a given word and language. \n\n  <div id="synonyms_and_antonyms"></div>\n',
        operationId: 'getEntriesBySource_translation_languageByWord_idSynonyms;antonyms',
      },
    },
  )
  .get('/entries/:source_translation_language/:word_id/:filters', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EntriesModel.getEntriesBySource_translation_languageByWord_idByFiltersParams,
    headers: EntriesModel.getEntriesBySource_translation_languageByWord_idByFiltersHeaders,
    response: { 200: 'RetrieveEntry', 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Dictionary entries'],
      summary: 'Apply filters to response',
      description:
        "\nUse filters to limit the [entry](documentation/glossary?term=entry) information that is returned. For example, you may only require definitions and not everything else, or just [pronunciations](documentation/glossary?term=pronunciation). The full list of filters can be retrieved from the filters Utility endpoint. You can also specify values within the filter using '='. For example 'grammaticalFeatures=singular'. Filters can also be combined using a semicolon.\n\n  <div id=\"dictionary_entries_filters\"></div>\n",
      operationId: 'getEntriesBySource_translation_languageByWord_idByFilters',
    },
  })
  .get(
    '/entries/:source_translation_language/:word_id/translations=:target_translation_language',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params:
        EntriesModel.getEntriesBySourceTranslationLanguageByWordIdTranslationsByTargetTranslationLanguageParams,
      headers:
        EntriesModel.getEntriesBySourceTranslationLanguageByWordIdTranslationsByTargetTranslationLanguageHeaders,
      response: { 200: 'RetrieveEntry', 400: t.Void(), 404: t.Void(), 500: t.Void() },
      detail: {
        tags: ['Translation'],
        summary: 'Retrieve translation for a given word',
        description:
          '\nUse this to return translations for a given word. In the event that a word in the dataset does not have a direct translation, the response will be a [definition](documentation/glossary?term=entry) in the target language.\n\n  <div id="translation"></div>\n',
        operationId:
          'getEntriesBySource_translation_languageByWord_idTranslations=ByTarget_translation_language',
      },
    },
  )
