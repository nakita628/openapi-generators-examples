import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { WordlistSchema } from '../components'

export const searchHandler = new Hono()
  .get(
    '/search/:source_lang',
    describeRoute({
      description:
        '\nUse this to retrieve possible [headword](documentation/glossary?term=headword) matches for a given string of text. The results are culculated using headword matching, fuzzy matching, and [lemmatization](documentation/glossary?term=lemma) \n\n  <div id="search"></div>\n',
      externalDocs: { description: 'find more info here', url: 'https://helloreverb.com/about' },
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(WordlistSchema) } },
          description: 'Successful response.',
        },
        '404': {
          description:
            'No entry is found matching supplied id and source_lang or filters are not recognized\n',
        },
        '500': { description: 'Internal Error. An error occurred while processing the data.\n' },
      },
      summary: 'Retrieve possible matches to input',
      tags: ['Search'],
    }),
    validator('param', type({ source_lang: "'en' | 'es' | 'hi' | 'lv' | 'sw' | 'ta' | 'gu'" })),
    validator(
      'query',
      type({
        'q?': 'string',
        'prefix?': "'false' | 'true'",
        'regions?': 'string',
        'limit?': 'string',
        'offset?': 'string',
      }),
    ),
    validator('header', type({ app_id: 'string', app_key: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/:source_search_language/translations=:target_search_language',
    describeRoute({
      description:
        '\nUse this to find matches in our translation dictionaries.\n\n  <div id="search_translation"></div>\n',
      externalDocs: { description: 'find more info here', url: 'https://helloreverb.com/about' },
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(WordlistSchema) } },
          description: 'Successful response.',
        },
        '404': {
          description:
            'No entry is found matching supplied id and source_lang or filters are not recognized\n',
        },
        '500': { description: 'Internal Error. An error occurred while processing the data.\n' },
      },
      summary: 'Retrieve possible translation matches to input',
      tags: ['Search'],
    }),
    validator(
      'param',
      type({
        source_search_language:
          "'en' | 'es' | 'nso' | 'zu' | 'ms' | 'id' | 'tn' | 'ur' | 'de' | 'pt'",
        target_search_language: "'es' | 'nso' | 'zu' | 'ms' | 'id' | 'tn' | 'ro' | 'de' | 'pt'",
      }),
    ),
    validator(
      'query',
      type({
        'q?': 'string',
        'prefix?': "'false' | 'true'",
        'regions?': 'string',
        'limit?': 'string',
        'offset?': 'string',
      }),
    ),
    validator('header', type({ app_id: 'string', app_key: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
