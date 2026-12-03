import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
          'application/vnd.oai.openapi': {
            schema: resolver(
              Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Unknown)),
            ),
          },
          'application/yaml': {
            schema: resolver(
              Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Unknown)),
            ),
          },
          'application/vnd.oai.openapi+json': {
            schema: resolver(
              Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Unknown)),
            ),
          },
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Unknown)),
            ),
          },
        },
        description: '',
      },
      '400': ValidationErrorResponseResponse,
      '403': GenericErrorResponseResponse,
    },
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        format: Schema.optionalKey(FormatEnumSchema),
        lang: Schema.optionalKey(LangEnumSchema),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
