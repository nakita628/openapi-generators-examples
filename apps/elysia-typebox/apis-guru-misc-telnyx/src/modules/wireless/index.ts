import { Elysia } from 'elysia'
import {
  ErrorSchema,
  ErrorsSchema,
  WdrReportSchema,
  WdrReportRequestSchema,
} from '../../components/schemas'
import { WirelessModel } from './model'

export const wireless = new Elysia()
  .model({
    Error: ErrorSchema,
    Errors: ErrorsSchema,
    WdrReport: WdrReportSchema,
    WdrReportRequest: WdrReportRequestSchema,
  })
  .get('/wireless/detail_records_reports', ({ query }) => { throw new Error('Not implemented') }, {
    query: WirelessModel.getWdrReportsQuery,
    response: { 200: WirelessModel.getWdrReportsResponse200, default: 'Errors' },
    detail: {
      tags: ['Reporting'],
      summary: 'Get all Wireless Detail Records (WDRs) Reports',
      description: 'Returns the WDR Reports that match the given parameters.',
      operationId: 'getWdrReports',
    },
  })
  .post('/wireless/detail_records_reports', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WdrReportRequest',
    response: { 201: WirelessModel.createWdrReportResponse201, 422: 'Errors', default: 'Errors' },
    detail: {
      tags: ['Reporting'],
      summary: 'Create a Wireless Detail Records (WDRs) Report',
      description:
        'Asynchronously create a report containing Wireless Detail Records (WDRs) for the SIM cards that consumed wireless data in the given time period.\n',
      operationId: 'createWdrReport',
    },
  })
  .get('/wireless/detail_records_reports/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: WirelessModel.getWdrReportParams,
    response: { 200: WirelessModel.getWdrReportResponse200, 404: 'Error', default: 'Errors' },
    detail: {
      tags: ['Reporting'],
      summary: 'Get a Wireless Detail Record (WDR) Report',
      description: 'Returns one specific WDR report',
      operationId: 'getWdrReport',
    },
  })
  .delete('/wireless/detail_records_reports/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: WirelessModel.deleteWdrReportParams,
    response: { 200: WirelessModel.deleteWdrReportResponse200, 404: 'Error', default: 'Errors' },
    detail: {
      tags: ['Reporting'],
      summary: 'Delete a Wireless Detail Record (WDR) Report',
      description: 'Deletes one specific WDR report',
      operationId: 'deleteWdrReport',
    },
  })
