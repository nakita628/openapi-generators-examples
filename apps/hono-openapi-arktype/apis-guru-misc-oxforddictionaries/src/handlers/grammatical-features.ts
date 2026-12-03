import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      source_language:
        "'en' | 'es' | 'lv' | 'nso' | 'zu' | 'ms' | 'tn' | 'ur' | 'hi' | 'sw' | 'de' | 'pt' | 'ta' | 'gu'",
    }),
  ),
  validator('header', type({ app_id: 'string', app_key: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
