import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { EcSchema } from '../components'

export const ecHandler = new Hono().get(
  '/ec',
  describeRoute({
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(EcSchema)) },
          'application/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(EcSchema)) },
          'application/xml': { schema: resolver(Schema.toStandardSchemaV1(EcSchema)) },
        },
        description: 'The password analysis, including the calculated entropy.',
      },
      '400': { description: '**At least one error was found in the request parameters.**\n' },
      '405': { description: '**HTTP method POST is not allowed.**\n' },
      '500': { description: '**Unexpected server error.**\n' },
    },
    summary:
      'The entropy calculator - alias ec -, analyzes a password and calculates its entropy.\n\nEntropy calculator requests are billed.\n',
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        password: Schema.String,
        outputFormat: Schema.optionalKey(Schema.String),
        penalty: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        ),
        reqId: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
