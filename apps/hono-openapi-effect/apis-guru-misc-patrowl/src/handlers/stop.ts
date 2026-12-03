import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { ApiResponseSchema } from '../components'

export const stopHandler = new Hono().get(
  '/stop/:scanId',
  describeRoute({
    description: 'Stop a scan identified by id.',
    operationId: 'StopScanPage',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiResponseSchema)) },
        },
        description: 'successful operation',
      },
    },
    summary: 'Stop a scan',
    tags: ['patrowl-engine'],
  }),
  validator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        scanId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
