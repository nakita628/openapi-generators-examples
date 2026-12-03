import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { _401Response, _404Response, CsvReportResponseResponse } from '../components'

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

export const v3Handler = new Hono().get(
  '/v3/media/:file_id',
  describeRoute({
    description:
      'Download a zipped archive of the rendered report. The file is available for download for 72 hours.<br> The zip file will be named `<PRODUCT>_<REPORT_ID>.zip`<br> The csv file in the zip archive will be named as `report_<PRODUCT>_<ACCOUNT_ID>_<DATE>.csv` the date will be formatted as `yyyyMMdd`.\n',
    operationId: 'download-report',
    responses: { '200': CsvReportResponseResponse, '401': _401Response, '404': _404Response },
    security: [{ basicAuth: [] }],
    summary: 'Get report data',
  }),
  validator(
    'param',
    toStandardSchemaV1(
      Type.Object({ file_id: Type.String({ examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'] }) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
