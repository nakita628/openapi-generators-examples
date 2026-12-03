import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { InterviewSchema, SurveyDetailSchema, SurveyMetadataSchema } from '../components'

export const surveysHandler = new Hono()
  .get(
    '/Surveys',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(SurveyDetailSchema))),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(SurveyDetailSchema))),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(SurveyDetailSchema))),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns a list of available Surveys',
      tags: ['Surveys'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Surveys/:surveyId/Interviews',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(InterviewSchema))),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(InterviewSchema))),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(InterviewSchema))),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Fetches some interview records for a specific survey',
      tags: ['Surveys'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ surveyId: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.optionalKey(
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
          maxLength: Schema.optionalKey(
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
  .get(
    '/Surveys/:surveyId/Metadata',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SurveyMetadataSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(SurveyMetadataSchema)) },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(SurveyMetadataSchema)) },
          },
          description: 'Success',
        },
      },
      summary: 'Fetches the metadata for a specific survey',
      tags: ['Surveys'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ surveyId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
