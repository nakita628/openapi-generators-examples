import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { CrsReportSchema, CrsReportDetailSchema } from '../components'

export const crsreportHandler = new Hono()
  .get(
    '/crsreport',
    describeRoute({
      operationId: 'getCRSReports',
      tags: ['crsreport'],
      summary: 'Returns a list of Congressional Research Service (CRS) reports',
      description: 'Returns a list of Congressional Research Service (CRS) reports',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(CrsReportSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(CrsReportSchema)) },
          },
        },
        '400': { description: 'Invalid status value' },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['xml', 'json']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('xml')),
          ),
          offset: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
          limit: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
          fromDateTime: Schema.optionalKey(Schema.String),
          toDateTime: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crsreport/:reportNumber',
    describeRoute({
      operationId: 'getCRSReportByNumber',
      tags: ['crsreport'],
      summary: 'Returns a specific Congressional Research Service (CRS) report',
      description: 'Returns a specific Congressional Research Service (CRS) report',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CrsReportDetailSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CrsReportDetailSchema)),
            },
          },
        },
        '400': { description: 'Invalid status value' },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ reportNumber: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['xml', 'json']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('xml')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
