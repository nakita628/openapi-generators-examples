import { Elysia, t } from 'elysia'
import { WordlistSchema } from '../../components/schemas'
import { SearchModel } from './model'

export const search = new Elysia()
  .model({ Wordlist: WordlistSchema })
  .get('/search/:source_search_language', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: SearchModel.getSearchBySource_search_languageParams,
    query: SearchModel.getSearchBySource_search_languageQuery,
    headers: SearchModel.getSearchBySource_search_languageHeaders,
    response: { 200: 'Wordlist', 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Search'],
      summary: 'Retrieve possible matches to input',
      description:
        '\nUse this to retrieve possible [headword](documentation/glossary?term=headword) matches for a given string of text. The results are culculated using headword matching, fuzzy matching, and [lemmatization](documentation/glossary?term=lemma) \n\n  <div id="search"></div>\n',
      operationId: 'getSearchBySource_search_language',
    },
  })
  .get(
    '/search/:source_search_language/translations=:target_search_language',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: SearchModel.getSearchBySourceSearchLanguageTranslationsByTargetSearchLanguageParams,
      query: SearchModel.getSearchBySourceSearchLanguageTranslationsByTargetSearchLanguageQuery,
      headers: SearchModel.getSearchBySourceSearchLanguageTranslationsByTargetSearchLanguageHeaders,
      response: { 200: 'Wordlist', 404: t.Void(), 500: t.Void() },
      detail: {
        tags: ['Search'],
        summary: 'Retrieve possible translation matches to input',
        description:
          '\nUse this to find matches in our translation dictionaries.\n\n  <div id="search_translation"></div>\n',
        operationId: 'getSearchBySource_search_languageTranslations=ByTarget_search_language',
      },
    },
  )
