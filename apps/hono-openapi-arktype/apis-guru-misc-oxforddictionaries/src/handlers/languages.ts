import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'sourceLanguage?':
        "'es' | 'en' | 'lv' | 'nso' | 'zu' | 'ms' | 'id' | 'tn' | 'ur' | 'hi' | 'sw' | 'ro' | 'de' | 'pt' | 'ta' | 'gu'",
      'targetLanguage?':
        "'es' | 'en' | 'lv' | 'nso' | 'zu' | 'ms' | 'id' | 'tn' | 'ur' | 'hi' | 'sw' | 'ro'",
    }),
  ),
  validator('header', type({ app_id: 'string', app_key: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
