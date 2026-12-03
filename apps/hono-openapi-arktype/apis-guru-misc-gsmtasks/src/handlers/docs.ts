import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const docsHandler = new Hono().get(
  '/docs/schema/',
  describeRoute({
    description:
      'OpenApi3 schema for this API. Format can be selected via content negotiation.\n\n- YAML: application/vnd.oai.openapi\n- JSON: application/vnd.oai.openapi+json',
    operationId: 'docs_schema_retrieve',
    responses: {
      '200': {
        content: {
          'application/json; version=2.4.13': { schema: resolver(type({ '[string]': 'unknown' })) },
          'application/vnd.oai.openapi+json; version=2.4.13': {
            schema: resolver(type({ '[string]': 'unknown' })),
          },
          'application/vnd.oai.openapi; version=2.4.13': {
            schema: resolver(type({ '[string]': 'unknown' })),
          },
          'application/yaml; version=2.4.13': { schema: resolver(type({ '[string]': 'unknown' })) },
        },
        description: '',
      },
    },
    security: [{ tokenAuth: [] }, {}],
    tags: ['docs'],
  }),
  validator(
    'query',
    type({
      'format?': "'json' | 'yaml'",
      'lang?': "'de' | 'en' | 'es' | 'et' | 'fi' | 'fr' | 'it' | 'lt' | 'lv' | 'pl' | 'ru' | 'sv'",
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
