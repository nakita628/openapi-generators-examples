import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { SubmissionSchema, ErrorResponse } from '../components'

export const submissionsHandler = new Hono()
  .get(
    '/submissions/:submission_id',
    describeRoute({
      operationId: 'listFormSubmission',
      summary: 'Get a form submission',
      tags: ['submission'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(SubmissionSchema))),
            },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ submission_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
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
          per_page: Schema.optionalKey(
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
  .delete(
    '/submissions/:submission_id',
    describeRoute({
      operationId: 'deleteSubmission',
      summary: 'Delete a form submission',
      tags: ['submission'],
      responses: { '204': { description: 'Deleted' }, default: ErrorResponse },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ submission_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
