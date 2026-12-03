import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  FormatEnumSchema,
  LangEnumSchema,
  GenericErrorResponseResponse,
  ValidationErrorResponseResponse,
} from '../components'

export const schemaHandler = new Hono().get(
  '/schema/',
  describeRoute({
    operationId: 'schema_retrieve',
    description:
      'OpenApi3 schema for this API. Format can be selected via content negotiation.\n\n- YAML: application/vnd.oai.openapi\n- JSON: application/vnd.oai.openapi+json',
    tags: ['schema'],
    security: [{ authentik: [] }, {}],
    responses: {
      '200': {
        content: {
          'application/vnd.oai.openapi': { schema: resolver(type({ '[string]': 'unknown' })) },
          'application/yaml': { schema: resolver(type({ '[string]': 'unknown' })) },
          'application/vnd.oai.openapi+json': { schema: resolver(type({ '[string]': 'unknown' })) },
          'application/json': { schema: resolver(type({ '[string]': 'unknown' })) },
        },
        description: '',
      },
      '400': ValidationErrorResponseResponse,
      '403': GenericErrorResponseResponse,
    },
  }),
  validator('query', type({ 'format?': FormatEnumSchema, 'lang?': LangEnumSchema })),
  (c) => { throw new Error('Not implemented') },
)
