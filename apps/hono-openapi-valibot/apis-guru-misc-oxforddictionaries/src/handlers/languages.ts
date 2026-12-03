import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { LanguagesSchema } from '../components'

export const languagesHandler = new Hono().get(
  '/languages',
  describeRoute({
    description:
      'Returns a list of monolingual and bilingual language datasets available in the API\n',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(LanguagesSchema) } },
        description: 'Successful response.',
      },
      '404': { description: 'Unknown sourceLanguage and/or targetLanguage.' },
      '500': { description: 'Internal Error. An error occurred while processing the data.' },
    },
    summary: 'Lists available dictionaries',
    tags: ['Utility'],
  }),
  validator(
    'query',
    v.partial(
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
