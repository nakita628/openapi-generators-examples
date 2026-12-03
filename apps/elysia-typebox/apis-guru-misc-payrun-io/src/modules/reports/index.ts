import { Elysia } from 'elysia'
import {
  ErrorModelSchema,
  LinkSchema,
  LinkCollectionSchema,
  ReportDefinitionSchema,
} from '../../components/schemas'
import { ReportsModel } from './model'

export const reports = new Elysia()
  .model({
    ErrorModel: ErrorModelSchema,
    Link: LinkSchema,
    LinkCollection: LinkCollectionSchema,
    ReportDefinition: ReportDefinitionSchema,
  })
  .get('/Reports', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ReportsModel.GetReportDefinitionsFromApplicationHeaders,
    response: {
      200: 'LinkCollection',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Reports'],
      summary: 'Gets all reports',
      description: 'Get links to all saved report definitions under authorised application',
      operationId: 'GetReportDefinitionsFromApplication',
    },
  })
  .post('/Reports', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ReportsModel.PostReportDefinitionHeaders,
    body: 'ReportDefinition',
    response: {
      201: 'Link',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Reports'],
      summary: 'Create a new report definition',
      description: 'Creates a new report defintion object',
      operationId: 'PostReportDefinition',
    },
  })
