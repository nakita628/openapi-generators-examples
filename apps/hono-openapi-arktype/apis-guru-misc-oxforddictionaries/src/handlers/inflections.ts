import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { LemmatronSchema } from '../components'

export const inflectionsHandler = new Hono().get(
  '/inflections/:source_lang/:word_id/:filters',
  describeRoute({
    description:
      '\nUse this to check if a word exists in the dictionary, or what \'root\' form it links to (e.g., swimming > swim). The response tells you the possible [lemmas](documentation/glossary?term=lemma) for a given [inflected](documentation/glossary?term=inflection) word. This can then be combined with other endpoints to retrieve more information.\n\n  <div id="lemmatron"></div>\n',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(LemmatronSchema) } },
        description: 'Successful response.',
      },
      '500': { description: 'Internal Error. An error occurred while processing the data.\n' },
    },
    summary: 'Check a word exists in the dictionary and retrieve its root form',
    tags: ['Lemmatron'],
  }),
  validator(
    'param',
    type({
      source_lang: "'en' | 'es' | 'hi' | 'nso' | 'tn' | 'zu' | 'de' | 'pt'",
      filters: 'string',
      word_id: 'string',
    }),
  ),
  validator('header', type({ app_id: 'string', app_key: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
