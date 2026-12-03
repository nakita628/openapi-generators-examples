import { Elysia } from 'elysia'
import {
  ErrorSchema,
  PaginationMetaSchema,
  WhatsAppDetailRecordReportSchema,
  WhatsAppDetailReportResponseSchema,
  WhatsAppGetAllDetailReportResponseSchema,
  WhatsAppReportsReqSchema,
} from '../../components/schemas'
import { WhatsappDetailRecordReportsModel } from './model'

export const whatsappDetailRecordReports = new Elysia()
  .model({
    Error: ErrorSchema,
    PaginationMeta: PaginationMetaSchema,
    WhatsAppDetailRecordReport: WhatsAppDetailRecordReportSchema,
    WhatsAppDetailReportResponse: WhatsAppDetailReportResponseSchema,
    WhatsAppGetAllDetailReportResponse: WhatsAppGetAllDetailReportResponseSchema,
    WhatsAppReportsReq: WhatsAppReportsReqSchema,
  })
  .get('/whatsapp_detail_record_reports', ({ query }) => { throw new Error('Not implemented') }, {
    query: WhatsappDetailRecordReportsModel.getRequestsQuery,
    response: { 200: 'WhatsAppGetAllDetailReportResponse' },
    detail: {
      tags: ['WhatsApp Detail Reports'],
      description:
        'Fetch all previous requests for WhatsApp detail reports. WhatsApp detail reports are reports for pulling all WhatsApp records. ',
      operationId: 'getRequests',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/whatsapp_detail_record_reports', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WhatsAppReportsReq',
    response: { 200: 'WhatsAppDetailReportResponse' },
    detail: {
      tags: ['WhatsApp Detail Reports'],
      description:
        'Submit a request for new WhatsApp detail report. WhatsApp detail report pulls all raw WhatsApp data according to defined filters.',
      operationId: 'submitRequest',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/whatsapp_detail_record_reports/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: WhatsappDetailRecordReportsModel.getRequestParams,
    response: { 200: 'WhatsAppDetailReportResponse', 404: 'Error' },
    detail: {
      tags: ['WhatsApp Detail Reports'],
      description: 'Fetch single whatsapp detail report by id.',
      operationId: 'getRequest',
      security: [{ bearerAuth: [] }],
    },
  })
  .delete('/whatsapp_detail_record_reports/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: WhatsappDetailRecordReportsModel.deleteRequestParams,
    response: { 200: 'WhatsAppDetailReportResponse' },
    detail: {
      tags: ['WhatsApp Detail Reports'],
      description: 'Delete generated WhatsApp detail report by id',
      operationId: 'deleteRequest',
      security: [{ bearerAuth: [] }],
    },
  })
