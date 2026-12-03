import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const docsHandler = new Hono().get(
  '/docs/schema/',
  describeRoute({
    description:
      'OpenApi3 schema for this API. Format can be selected via content negotiation.\n\n- YAML: application/vnd.oai.openapi\n- JSON: application/vnd.oai.openapi+json',
    operationId: 'docs_schema_retrieve',
    responses: {
      '200': {
        content: {
          'application/json; version=2.4.13': { schema: resolver(z.record(z.string(), z.any())) },
          'application/vnd.oai.openapi+json; version=2.4.13': {
            schema: resolver(z.record(z.string(), z.any())),
          },
          'application/vnd.oai.openapi; version=2.4.13': {
            schema: resolver(z.record(z.string(), z.any())),
          },
          'application/yaml; version=2.4.13': { schema: resolver(z.record(z.string(), z.any())) },
        },
        description: '',
      },
    },
    security: [{ tokenAuth: [] }, {}],
    tags: ['docs'],
  }),
  validator(
    'query',
    z.object({
      format: z.enum(['json', 'yaml']).exactOptional(),
      lang: z
        .enum(['de', 'en', 'es', 'et', 'fi', 'fr', 'it', 'lt', 'lv', 'pl', 'ru', 'sv'])
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
