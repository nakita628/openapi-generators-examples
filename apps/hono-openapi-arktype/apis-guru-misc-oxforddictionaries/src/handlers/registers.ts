import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { UtilityLabelsSchema } from '../components'

export const registersHandler = new Hono()
  .get(
    '/registers/:source_language',
    describeRoute({
      description:
        'Returns a list of the available [registers](documentation/glossary?term=registers) for a given monolingual language dataset.\n',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UtilityLabelsSchema) } },
          description: 'Successful response.',
        },
        '404': { description: 'Unknown source_language.' },
        '500': { description: 'Internal Error. An error occurred while processing the data.' },
      },
      summary: 'Lists available registers in a  monolingual dataset',
      tags: ['Utility'],
    }),
    validator(
      'param',
      type({
        source_language:
          "'en' | 'es' | 'hi' | 'id' | 'lv' | 'ms' | 'sw' | 'ur' | 'de' | 'pt' | 'ta' | 'gu'",
      }),
    ),
    validator('header', type({ app_id: 'string', app_key: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registers/:source_register_language/:target_register_language',
    describeRoute({
      description:
        'Returns a list of the available [registers](documentation/glossary?term=registers) for a given bilingual language dataset.\n',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UtilityLabelsSchema) } },
          description: 'Successful response.',
        },
        '400': { description: 'source_language and target_language are same.' },
        '404': { description: 'Unknown source_language and/or target_language.' },
        '500': { description: 'Internal Error. An error occurred while processing the data.' },
      },
      summary: 'Lists available registers in a bilingual dataset',
      tags: ['Utility'],
    }),
    validator(
      'param',
      type({
        source_register_language: "'en' | 'es' | 'ms' | 'id' | 'ur' | 'de' | 'pt'",
        target_register_language:
          "'es' | 'en' | 'nso' | 'zu' | 'ms' | 'id' | 'tn' | 'ro' | 'de' | 'pt'",
      }),
    ),
    validator('header', type({ app_id: 'string', app_key: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
