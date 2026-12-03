import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { UtilityLabelsSchema } from '../components'

export const grammaticalFeaturesHandler = new Hono().get(
  '/grammaticalFeatures/:source_language',
  describeRoute({
    description:
      'Returns a list of the available [grammatical features](documentation/glossary?term=grammaticalfeatures) for a given language dataset.\n',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(UtilityLabelsSchema) } },
        description: 'Successful response.',
      },
      '404': { description: 'Unknown source_language.' },
    },
    summary: 'Lists available grammatical features in a dataset',
    tags: ['Utility'],
  }),
  validator(
    'param',
    v.object({
      source_language: v.picklist([
        'en',
        'es',
        'lv',
        'nso',
        'zu',
        'ms',
        'tn',
        'ur',
        'hi',
        'sw',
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
