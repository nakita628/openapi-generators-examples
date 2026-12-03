import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const surveyHandler = new Hono().get(
  '/survey/responses/:conversation_uuid',
  describeRoute({
    tags: ['CSAT Survey Page'],
    operationId: 'get-csat-survey-page',
    summary: 'Get CSAT survey page',
    description:
      'You can redirect the client to this URL, instead of implementing the CSAT survey component yourself.',
    security: [],
    responses: { '200': { description: 'Success' } },
  }),
  validator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        conversation_uuid: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
