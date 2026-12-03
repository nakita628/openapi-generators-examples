import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      source_language: z.enum([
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
    z.object({
      app_id: z.string().default('5037d509'),
      app_key: z.string().default('4dc1aebaa63721f0f8e79a55e2514bc7'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
