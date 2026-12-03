import { Elysia, t } from 'elysia'
import { ErrorSchema } from '../../components/schemas'
import { DownloadModel } from './model'

export const download = new Elysia()
  .model({ Error: ErrorSchema })
  .get('/download/reporting_data/:job_identifier', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: DownloadModel.getDownloadReporting_dataByJob_identifierParams,
    headers: DownloadModel.getDownloadReporting_dataByJob_identifierHeaders,
    response: { 200: t.Void(), 400: 'Error', 401: 'Error', 404: 'Error' },
    detail: {
      tags: ['Reporting Data Export'],
      summary: 'Download completed export job data',
      description:
        'Download the data from a completed reporting data export job.\n\n> Octet header required\n>\n> You will have to specify the header Accept: `application/octet-stream` when hitting this endpoint.\n\nRequires the `export_reporting_data` OAuth scope.\n',
      operationId: 'getDownloadReporting_dataByJob_identifier',
    },
  })
  .get('/download/content/data/:job_identifier', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: DownloadModel.downloadDataExportParams,
    headers: DownloadModel.downloadDataExportHeaders,
    response: { 200: t.Void(), 401: 'Error', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['Data Export'],
      summary: 'Download content data export',
      description:
        'When a job has a status of complete, and thus a filled download_url, you can download your data by hitting that provided URL, formatted like so: https://api.intercom.io/download/content/data/xyz1234.\n\nYour exported message data is returned as a ZIP archive containing one CSV file per data group. The response is sent with the header `Content-Encoding: zip`.\n\n> 📘 Octet header required\n>\n> You will have to specify the header Accept: `application/octet-stream` when hitting this endpoint.\n\nRequires the `export_content_data` OAuth scope.\n',
      operationId: 'downloadDataExport',
    },
  })
