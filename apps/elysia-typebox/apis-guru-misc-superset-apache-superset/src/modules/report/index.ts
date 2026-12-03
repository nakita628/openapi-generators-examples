import { Elysia } from 'elysia'
import {
  Meta33Schema,
  Meta34Schema,
  Meta35Schema,
  Meta36Schema,
  Meta37Schema,
  Meta38Schema,
  Meta39Schema,
  Meta40Schema,
  Meta41Schema,
  RelatedResponseSchemaSchema,
  RelatedResultResponseSchema,
  ReportExecutionLogRestApiGetSchema,
  ReportExecutionLogRestApiGetListSchema,
  ReportRecipientSchema,
  ReportRecipientConfigJSONSchema,
  ReportScheduleRestApiGetSchema,
  ReportScheduleRestApiGetListSchema,
  ReportScheduleRestApiPostSchema,
  ReportScheduleRestApiPutSchema,
  ValidatorConfigJSONSchema,
  GetDeleteIdsSchemaSchema,
  GetInfoSchemaSchema,
  GetItemSchemaSchema,
  GetListSchemaSchema,
  GetRelatedSchemaSchema,
} from '../../components/schemas'
import { ReportModel } from './model'

export const report = new Elysia()
  .model({
    Meta33: Meta33Schema,
    Meta34: Meta34Schema,
    Meta35: Meta35Schema,
    Meta36: Meta36Schema,
    Meta37: Meta37Schema,
    Meta38: Meta38Schema,
    Meta39: Meta39Schema,
    Meta40: Meta40Schema,
    Meta41: Meta41Schema,
    RelatedResponseSchema: RelatedResponseSchemaSchema,
    RelatedResultResponse: RelatedResultResponseSchema,
    ReportExecutionLogRestApiGet: ReportExecutionLogRestApiGetSchema,
    ReportExecutionLogRestApiGetList: ReportExecutionLogRestApiGetListSchema,
    ReportRecipient: ReportRecipientSchema,
    ReportRecipientConfigJSON: ReportRecipientConfigJSONSchema,
    ReportScheduleRestApiGet: ReportScheduleRestApiGetSchema,
    ReportScheduleRestApiGetList: ReportScheduleRestApiGetListSchema,
    ReportScheduleRestApiPost: ReportScheduleRestApiPostSchema,
    ReportScheduleRestApiPut: ReportScheduleRestApiPutSchema,
    ValidatorConfigJSON: ValidatorConfigJSONSchema,
    GetDeleteIdsSchema: GetDeleteIdsSchemaSchema,
    GetInfoSchema: GetInfoSchemaSchema,
    GetItemSchema: GetItemSchemaSchema,
    GetListSchema: GetListSchemaSchema,
    GetRelatedSchema: GetRelatedSchemaSchema,
  })
  .get('/report', ({ query }) => { throw new Error('Not implemented') }, {
    query: ReportModel.getReportQuery,
    response: {
      200: ReportModel.getReportResponse200,
      400: ReportModel.getReportResponse400,
      401: ReportModel.getReportResponse401,
      422: ReportModel.getReportResponse422,
      500: ReportModel.getReportResponse500,
    },
    detail: {
      tags: ['Report Schedules'],
      description:
        'Get a list of report schedules, use Rison or JSON query parameters for filtering, sorting, pagination and for selecting specific columns and metadata.',
      operationId: 'getReport',
      security: [{ jwt: [] }],
    },
  })
  .post('/report', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ReportScheduleRestApiPost',
    response: {
      201: ReportModel.postReportResponse201,
      400: ReportModel.postReportResponse400,
      401: ReportModel.postReportResponse401,
      404: ReportModel.postReportResponse404,
      500: ReportModel.postReportResponse500,
    },
    detail: {
      tags: ['Report Schedules'],
      description: 'Create a report schedule',
      operationId: 'postReport',
      security: [{ jwt: [] }],
    },
  })
  .delete('/report', ({ query }) => { throw new Error('Not implemented') }, {
    query: ReportModel.deleteReportQuery,
    response: {
      200: ReportModel.deleteReportResponse200,
      401: ReportModel.deleteReportResponse401,
      403: ReportModel.deleteReportResponse403,
      404: ReportModel.deleteReportResponse404,
      422: ReportModel.deleteReportResponse422,
      500: ReportModel.deleteReportResponse500,
    },
    detail: {
      tags: ['Report Schedules'],
      description: 'Deletes multiple report schedules in a bulk operation.',
      operationId: 'deleteReport',
      security: [{ jwt: [] }],
    },
  })
  .get('/report/_info', ({ query }) => { throw new Error('Not implemented') }, {
    query: ReportModel.getReport_infoQuery,
    response: {
      200: ReportModel.getReport_infoResponse200,
      400: ReportModel.getReport_infoResponse400,
      401: ReportModel.getReport_infoResponse401,
      422: ReportModel.getReport_infoResponse422,
      500: ReportModel.getReport_infoResponse500,
    },
    detail: {
      tags: ['Report Schedules'],
      description: 'Get metadata information about this API resource',
      operationId: 'getReport_info',
      security: [{ jwt: [] }],
    },
  })
  .get('/report/related/:column_name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ReportModel.getReportRelatedByColumn_nameParams,
    query: ReportModel.getReportRelatedByColumn_nameQuery,
    response: {
      200: 'RelatedResponseSchema',
      400: ReportModel.getReportRelatedByColumn_nameResponse400,
      401: ReportModel.getReportRelatedByColumn_nameResponse401,
      404: ReportModel.getReportRelatedByColumn_nameResponse404,
      500: ReportModel.getReportRelatedByColumn_nameResponse500,
    },
    detail: {
      tags: ['Report Schedules'],
      operationId: 'getReportRelatedByColumn_name',
      security: [{ jwt: [] }],
    },
  })
  .get('/report/:pk', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ReportModel.getReportByPkParams,
    query: ReportModel.getReportByPkQuery,
    response: {
      200: ReportModel.getReportByPkResponse200,
      400: ReportModel.getReportByPkResponse400,
      401: ReportModel.getReportByPkResponse401,
      404: ReportModel.getReportByPkResponse404,
      422: ReportModel.getReportByPkResponse422,
      500: ReportModel.getReportByPkResponse500,
    },
    detail: {
      tags: ['Report Schedules'],
      description: 'Get a report schedule',
      operationId: 'getReportByPk',
      security: [{ jwt: [] }],
    },
  })
  .put('/report/:pk', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ReportModel.putReportByPkParams,
    body: 'ReportScheduleRestApiPut',
    response: {
      200: ReportModel.putReportByPkResponse200,
      400: ReportModel.putReportByPkResponse400,
      401: ReportModel.putReportByPkResponse401,
      403: ReportModel.putReportByPkResponse403,
      404: ReportModel.putReportByPkResponse404,
      500: ReportModel.putReportByPkResponse500,
    },
    detail: {
      tags: ['Report Schedules'],
      description: 'Update a report schedule',
      operationId: 'putReportByPk',
      security: [{ jwt: [] }],
    },
  })
  .delete('/report/:pk', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReportModel.deleteReportByPkParams,
    response: {
      200: ReportModel.deleteReportByPkResponse200,
      403: ReportModel.deleteReportByPkResponse403,
      404: ReportModel.deleteReportByPkResponse404,
      422: ReportModel.deleteReportByPkResponse422,
      500: ReportModel.deleteReportByPkResponse500,
    },
    detail: {
      tags: ['Report Schedules'],
      description: 'Delete a report schedule',
      operationId: 'deleteReportByPk',
      security: [{ jwt: [] }],
    },
  })
  .get('/report/:pk/log', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ReportModel.getReportByPkLogParams,
    query: ReportModel.getReportByPkLogQuery,
    response: {
      200: ReportModel.getReportByPkLogResponse200,
      400: ReportModel.getReportByPkLogResponse400,
      401: ReportModel.getReportByPkLogResponse401,
      422: ReportModel.getReportByPkLogResponse422,
      500: ReportModel.getReportByPkLogResponse500,
    },
    detail: {
      tags: ['Report Schedules'],
      description:
        'Get a list of report schedule logs, use Rison or JSON query parameters for filtering, sorting, pagination and for selecting specific columns and metadata.',
      operationId: 'getReportByPkLog',
      security: [{ jwt: [] }],
    },
  })
  .get('/report/:pk/log/:log_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ReportModel.getReportByPkLogByLog_idParams,
    query: ReportModel.getReportByPkLogByLog_idQuery,
    response: {
      200: ReportModel.getReportByPkLogByLog_idResponse200,
      400: ReportModel.getReportByPkLogByLog_idResponse400,
      401: ReportModel.getReportByPkLogByLog_idResponse401,
      404: ReportModel.getReportByPkLogByLog_idResponse404,
      422: ReportModel.getReportByPkLogByLog_idResponse422,
      500: ReportModel.getReportByPkLogByLog_idResponse500,
    },
    detail: {
      tags: ['Report Schedules'],
      description: 'Get a report schedule log',
      operationId: 'getReportByPkLogByLog_id',
      security: [{ jwt: [] }],
    },
  })
