import { Elysia, t } from 'elysia'
import {
  GrammaticalFeaturesListSchema,
  HeadwordLemmatronSchema,
  InflectionsListSchema,
  LemmatronSchema,
  LemmatronLexicalEntrySchema,
} from '../../components/schemas'
import { InflectionsModel } from './model'

export const inflections = new Elysia()
  .model({
    GrammaticalFeaturesList: GrammaticalFeaturesListSchema,
    HeadwordLemmatron: HeadwordLemmatronSchema,
    InflectionsList: InflectionsListSchema,
    Lemmatron: LemmatronSchema,
    LemmatronLexicalEntry: LemmatronLexicalEntrySchema,
  })
  .get('/inflections/:source_lang/:word_id/:filters', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: InflectionsModel.getInflectionsBySource_langByWord_idByFiltersParams,
    headers: InflectionsModel.getInflectionsBySource_langByWord_idByFiltersHeaders,
    response: { 200: 'Lemmatron', 500: t.Void() },
    detail: {
      tags: ['Lemmatron'],
      summary: 'Check a word exists in the dictionary and retrieve its root form',
      description:
        '\nUse this to check if a word exists in the dictionary, or what \'root\' form it links to (e.g., swimming > swim). The response tells you the possible [lemmas](documentation/glossary?term=lemma) for a given [inflected](documentation/glossary?term=inflection) word. This can then be combined with other endpoints to retrieve more information.\n\n  <div id="lemmatron"></div>\n',
      operationId: 'getInflectionsBySource_langByWord_idByFilters',
    },
  })
