import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      source_lang: v.picklist(['en', 'es', 'hi', 'nso', 'tn', 'zu', 'de', 'pt']),
      filters: v.optional(v.string(), 'grammaticalFeatures=singular,past;lexicalCategory=noun'),
      word_id: v.optional(v.string(), 'swimming'),
    }),
  ),
  validator(
    'header',
    v.object({
      app_id: v.optional(v.string(), '5037d509'),
      app_key: v.optional(v.string(), '4dc1aebaa63721f0f8e79a55e2514bc7'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
