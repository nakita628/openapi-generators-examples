import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { CollectionResponsePublicBusinessUnitNoPagingSchema, ErrorResponse } from '../components'

export const businessUnitsHandler = new Hono().get(
  '/business-units/public/2026-09/business-units/user/:userId',
  describeRoute({
    tags: ['Basic'],
    summary: 'Retrieve brands by associated user',
    description: 'Retrieve the brands that a specific user can access.',
    operationId: 'get-/business-units/public/2026-09/business-units/user/{userId}_getByUserID',
    responses: {
      '200': {
        description: 'successful operation',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(CollectionResponsePublicBusinessUnitNoPagingSchema),
            ),
            example: null,
          },
        },
      },
      default: ErrorResponse,
    },
    security: [{ oauth2: ['business_units_view.read'] }],
  }),
  validator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({ userId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
    ),
  ),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        name: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] }))),
          ).annotate({ jsonSchemaExamples: [null] }),
        ),
        properties: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] }))),
          ).annotate({ jsonSchemaExamples: [null] }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
