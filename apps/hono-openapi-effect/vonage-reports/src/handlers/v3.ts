import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { _401Response, _404Response, CsvReportResponseResponse } from '../components'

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
    Schema.toStandardSchemaV1(
      Schema.Struct({
        file_id: Schema.String.annotate({
          jsonSchemaExamples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
