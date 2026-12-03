import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { CrsReportSchema, CrsReportDetailSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
            'application/json': { schema: resolver(toStandardSchemaV1(CrsReportSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(CrsReportSchema)) },
          },
        },
        '400': { description: 'Invalid status value' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(
            Type.Union([Type.Literal('xml'), Type.Literal('json')], { default: 'xml' }),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          fromDateTime: Type.Optional(Type.String()),
          toDateTime: Type.Optional(Type.String()),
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
            'application/json': { schema: resolver(toStandardSchemaV1(CrsReportDetailSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(CrsReportDetailSchema)) },
          },
        },
        '400': { description: 'Invalid status value' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ reportNumber: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(
            Type.Union([Type.Literal('xml'), Type.Literal('json')], { default: 'xml' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
