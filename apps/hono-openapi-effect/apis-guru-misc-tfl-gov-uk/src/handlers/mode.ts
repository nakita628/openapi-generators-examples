import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  TflApiPresentationEntitiesActiveServiceTypeSchema,
  TflApiPresentationEntitiesPredictionSchema,
} from '../components'

export const modeHandler = new Hono()
  .get(
    '/Mode/ActiveServiceTypes',
    describeRoute({
      deprecated: false,
      operationId: 'Mode_GetActiveServiceTypes',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(TflApiPresentationEntitiesActiveServiceTypeSchema),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(TflApiPresentationEntitiesActiveServiceTypeSchema),
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(TflApiPresentationEntitiesActiveServiceTypeSchema),
                ),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(TflApiPresentationEntitiesActiveServiceTypeSchema),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary:
        'Returns the service type active for a mode.\r\n            Currently only supports tube',
      tags: ['Mode'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Mode/:mode/Arrivals',
    describeRoute({
      deprecated: false,
      operationId: 'Mode_Arrivals',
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
      summary: 'Gets the next arrival predictions for all stops of a given mode',
      tags: ['Mode'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ mode: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
