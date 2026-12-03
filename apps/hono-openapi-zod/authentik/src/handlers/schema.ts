import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
          'application/vnd.oai.openapi': { schema: resolver(z.record(z.string(), z.any())) },
          'application/yaml': { schema: resolver(z.record(z.string(), z.any())) },
          'application/vnd.oai.openapi+json': { schema: resolver(z.record(z.string(), z.any())) },
          'application/json': { schema: resolver(z.record(z.string(), z.any())) },
        },
        description: '',
      },
      '400': ValidationErrorResponseResponse,
      '403': GenericErrorResponseResponse,
    },
  }),
  validator(
    'query',
    z.object({ format: FormatEnumSchema.exactOptional(), lang: LangEnumSchema.exactOptional() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
