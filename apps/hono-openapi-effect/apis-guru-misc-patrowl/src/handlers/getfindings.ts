import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { FindingsSchema } from '../components'

export const getfindingsHandler = new Hono().get(
  '/getfindings/:scanId',
  describeRoute({
    description: 'Get findings on finished scans.',
    operationId: 'GetFindingPage',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(FindingsSchema)) },
        },
        description: 'successful operation',
      },
    },
    summary: 'Get findings on finished scans',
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
