import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { TflApiPresentationEntitiesAccidentStatsAccidentDetailSchema } from '../components'

export const accidentStatsHandler = new Hono().get(
  '/AccidentStats/:year',
  describeRoute({
    deprecated: false,
    operationId: 'AccidentStats_Get',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Array(TflApiPresentationEntitiesAccidentStatsAccidentDetailSchema),
              ),
            ),
          },
          'application/xml': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Array(TflApiPresentationEntitiesAccidentStatsAccidentDetailSchema),
              ),
            ),
          },
          'text/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Array(TflApiPresentationEntitiesAccidentStatsAccidentDetailSchema),
              ),
            ),
          },
          'text/xml': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Array(TflApiPresentationEntitiesAccidentStatsAccidentDetailSchema),
              ),
            ),
          },
        },
        description: 'OK',
      },
    },
    summary: 'Gets all accident details for accidents occuring in the specified year',
    tags: ['AccidentStats'],
  }),
  validator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
