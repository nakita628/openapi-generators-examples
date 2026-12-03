import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  ApiResponseListPublishedWrittenQuestionSchema,
  ApiResponseObjectSchema,
} from '../components'

export const earlyDayMotionHandler = new Hono().get(
  '/EarlyDayMotion/:id',
  describeRoute({
    description: 'Get a single Early Day Motion which has the ID specified.',
    operationId: 'PublishedEarlyDayMotion_Get',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(ApiResponseListPublishedWrittenQuestionSchema),
            ),
          },
          'text/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(ApiResponseListPublishedWrittenQuestionSchema),
            ),
          },
        },
        description: 'OK',
      },
      '400': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ApiResponseObjectSchema)),
          },
          'text/json': { schema: resolver(Schema.toStandardSchemaV1(ApiResponseObjectSchema)) },
        },
        description: 'BadRequest',
      },
      '404': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ApiResponseObjectSchema)),
          },
          'text/json': { schema: resolver(Schema.toStandardSchemaV1(ApiResponseObjectSchema)) },
        },
        description: 'NotFound',
      },
    },
    summary: 'Returns a single Early Day Motion by ID',
    tags: ['Early Day Motions'],
  }),
  validator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
