import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { UtilityLabelsSchema } from '../components'

export const domainsHandler = new Hono()
  .get(
    '/domains/:source_domains_language/:target_domains_language',
    describeRoute({
      description:
        'Returns a list of the available [domains](documentation/glossary?term=domain) for a given bilingual language dataset.\n',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UtilityLabelsSchema) } },
          description: 'Successful response.',
        },
        '400': { description: 'source_language and target_language are same.' },
        '404': { description: 'Unknown source_language and/or target_language.' },
      },
      summary: 'Lists available domains in a bilingual dataset',
      tags: ['Utility'],
    }),
    validator(
      'param',
      type({
        source_domains_language: "'en' | 'es' | 'nso' | 'zu' | 'ur' | 'de' | 'pt'",
        target_domains_language: "'es' | 'nso' | 'zu' | 'ms' | 'id' | 'tn' | 'ro' | 'de' | 'pt'",
      }),
    ),
    validator('header', type({ app_id: 'string', app_key: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/:source_language',
    describeRoute({
      description:
        'Returns a list of the available [domains](documentation/glossary?term=domain) for a given monolingual language dataset.\n',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UtilityLabelsSchema) } },
          description: 'Successful response.',
        },
        '404': { description: 'Unknown source_language.' },
      },
      summary: 'Lists available domains in a monolingual dataset',
      tags: ['Utility'],
    }),
    validator(
      'param',
      type({
        source_language:
          "'en' | 'es' | 'nso' | 'zu' | 'hi' | 'sw' | 'ur' | 'de' | 'pt' | 'ta' | 'gu'",
      }),
    ),
    validator('header', type({ app_id: 'string', app_key: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
