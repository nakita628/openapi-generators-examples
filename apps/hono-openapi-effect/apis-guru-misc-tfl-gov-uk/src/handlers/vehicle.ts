import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { TflApiPresentationEntitiesPredictionSchema } from '../components'

export const vehicleHandler = new Hono().get(
  '/Vehicle/:ids/Arrivals',
  describeRoute({
    deprecated: false,
    operationId: 'Vehicle_Get',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesPredictionSchema)),
            ),
          },
          'application/xml': {
            schema: resolver(
              Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesPredictionSchema)),
            ),
          },
          'text/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesPredictionSchema)),
            ),
          },
          'text/xml': {
            schema: resolver(
              Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesPredictionSchema)),
            ),
          },
        },
        description: 'OK',
      },
    },
    summary: "Gets the predictions for a given list of vehicle Id's.",
    tags: ['Vehicle'],
  }),
  validator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        ids: Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
