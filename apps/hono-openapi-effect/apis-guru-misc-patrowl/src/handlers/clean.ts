import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { ApiResponseSchema } from '../components'

export const cleanHandler = new Hono()
  .get(
    '/clean',
    describeRoute({
      description: 'Clean all current scans.',
      operationId: 'CleanScansPage',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiResponseSchema)) },
          },
          description: 'successful operation',
        },
      },
      summary: 'Clean all scans',
      tags: ['patrowl-engine'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clean/:scanId',
    describeRoute({
      description: 'Clean scan identified by id.',
      operationId: 'CleanScanPage',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiResponseSchema)) },
          },
          description: 'successful operation',
        },
      },
      summary: 'Clean scan',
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
