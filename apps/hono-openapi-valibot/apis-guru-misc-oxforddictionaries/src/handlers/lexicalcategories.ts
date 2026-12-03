import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { UtilityLabelsSchema } from '../components'

export const lexicalcategoriesHandler = new Hono().get(
  '/lexicalcategories/:language',
  describeRoute({
    description:
      'Returns a list of available [lexical categories](documentation/glossary?term=lexicalcategory) for a given language dataset.\n',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(UtilityLabelsSchema) } },
        description: 'Successful response.',
      },
      '404': { description: 'Unknown language.' },
      '500': { description: 'Internal Error. An error occurred while processing the data.' },
    },
    summary: 'Lists available lexical categories in a dataset',
    tags: ['Utility'],
  }),
  validator(
    'param',
    v.object({
      language: v.picklist([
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
