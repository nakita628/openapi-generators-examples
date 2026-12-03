import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  WdrReportRequestSchema,
  CreateWdrReportResponseResponse,
  DeleteWdrReportResponseResponse,
  GenericErrorResponseResponse,
  GetWdrReportResponseResponse,
  GetWdrReportsResponseResponse,
  ResourceNotFoundResponse,
  UnprocessableEntityResponse,
} from '../components'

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

export const wirelessHandler = new Hono()
  .get(
    '/wireless/detail_records_reports',
    describeRoute({
      description: 'Returns the WDR Reports that match the given parameters.',
      operationId: 'getWdrReports',
      responses: { '200': GetWdrReportsResponseResponse, default: GenericErrorResponseResponse },
      summary: 'Get all Wireless Detail Records (WDRs) Reports',
      tags: ['Reporting'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'page[number]': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'page[size]': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 250,
                () => 'must be <= 250',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wireless/detail_records_reports',
    describeRoute({
      description:
        'Asynchronously create a report containing Wireless Detail Records (WDRs) for the SIM cards that consumed wireless data in the given time period.\n',
      operationId: 'createWdrReport',
      responses: {
        '201': CreateWdrReportResponseResponse,
        '422': UnprocessableEntityResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Create a Wireless Detail Records (WDRs) Report',
      tags: ['Reporting'],
    }),
    validator('json', toStandardSchemaV1(WdrReportRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wireless/detail_records_reports/:id',
    describeRoute({
      description: 'Returns one specific WDR report',
      operationId: 'getWdrReport',
      responses: {
        '200': GetWdrReportResponseResponse,
        '404': ResourceNotFoundResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Get a Wireless Detail Record (WDR) Report',
      tags: ['Reporting'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ format: 'uuid', examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wireless/detail_records_reports/:id',
    describeRoute({
      description: 'Deletes one specific WDR report',
      operationId: 'deleteWdrReport',
      responses: {
        '200': DeleteWdrReportResponseResponse,
        '404': ResourceNotFoundResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Delete a Wireless Detail Record (WDR) Report',
      tags: ['Reporting'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ format: 'uuid', examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
