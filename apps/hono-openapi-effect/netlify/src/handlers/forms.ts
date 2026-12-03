import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { SubmissionSchema, ErrorResponse } from '../components'

export const formsHandler = new Hono().get(
  '/forms/:form_id/submissions',
  describeRoute({
    operationId: 'listFormSubmissions',
    summary: "List a form's submissions",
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
  validator('param', Schema.toStandardSchemaV1(Schema.Struct({ form_id: Schema.String }))),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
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
