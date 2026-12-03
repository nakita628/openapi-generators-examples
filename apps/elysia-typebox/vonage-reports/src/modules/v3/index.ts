import { Elysia, t } from 'elysia'
import { V3Model } from './model'

export const v3 = new Elysia().get('/v3/media/:file_id', ({ params }) => { throw new Error('Not implemented') }, {
  params: V3Model.downloadReportParams,
  response: {
    200: t.Void(),
    401: V3Model.downloadReportResponse401,
    404: V3Model.downloadReportResponse404,
  },
  detail: {
    tags: [],
    summary: 'Get report data',
    description:
      'Download a zipped archive of the rendered report. The file is available for download for 72 hours.<br> The zip file will be named `<PRODUCT>_<REPORT_ID>.zip`<br> The csv file in the zip archive will be named as `report_<PRODUCT>_<ACCOUNT_ID>_<DATE>.csv` the date will be formatted as `yyyyMMdd`.\n',
    operationId: 'download-report',
    security: [{ basicAuth: [] }],
  },
})
