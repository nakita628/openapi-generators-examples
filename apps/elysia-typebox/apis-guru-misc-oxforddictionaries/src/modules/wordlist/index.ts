import { Elysia, t } from 'elysia'
import { WordlistSchema } from '../../components/schemas'
import { WordlistModel } from './model'

export const wordlist = new Elysia()
  .model({ Wordlist: WordlistSchema })
  .get('/wordlist/:source_lang/:filters_advanced', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: WordlistModel.getWordlistBySource_langByFilters_advancedParams,
    query: WordlistModel.getWordlistBySource_langByFilters_advancedQuery,
    headers: WordlistModel.getWordlistBySource_langByFilters_advancedHeaders,
    response: { 200: 'Wordlist', 400: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Wordlist'],
      summary: 'Retrieve list of words for category with advanced options',
      description:
        'Use this to apply more complex filters to the [list of words](documentation/glossary?term=wordlist). For example, you may only want to filter out words for which all [senses](documentation/glossary?term=sense) match the filter, or only its \'prime sense\'. You can also filter by word length or match by substring (prefix). \n\n  <div id="wordlist_advanced"></div>\n',
      operationId: 'getWordlistBySource_langByFilters_advanced',
    },
  })
  .get('/wordlist/:source_lang/:filters_advanced', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: WordlistModel.getWordlistBySource_langByFilters_advancedParams,
    query: WordlistModel.getWordlistBySource_langByFilters_advancedQuery,
    headers: WordlistModel.getWordlistBySource_langByFilters_advancedHeaders,
    response: { 200: 'Wordlist', 400: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Wordlist'],
      summary: 'Retrieve a list of words in a category',
      description:
        '\nUse this to retrieve a [list of words](documentation/glossary?term=wordlist) for particular [domain](documentation/glossary?term=domain), [lexical category](documentation/glossary?term=lexicalcategory), [register](documentation/glossary?term=registers) and/or [region](documentation/glossary?term=regions). View the full list of possible filters using the filters Utility endpoint.  The response only includes [headwords](documentation/glossary?term=headword), not all their possible [inflections](documentation/glossary?term=inflection). If you require a full [wordlist](documentation/glossary?term=wordlist) including [inflected forms](documentation/glossary?term=inflection), contact us and we can help.\n\n  <div id="wordlist"></div>\n',
      operationId: 'getWordlistBySource_langByFilters_advanced',
    },
  })
