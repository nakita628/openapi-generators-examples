import { Elysia, t } from 'elysia'
import {
  AnnotationOptionsSchema,
  EvaluationsOptionsSchema,
  FieldsInMetadataSchema,
  MetadataOptionsSchema,
  ReportModelFullGenerateSchema,
  ReportModelGetSchema,
  ReportModelPostSchema,
  SimpleIncludeSchema,
} from '../../components/schemas'
import { ReportsModel } from './model'

export const reports = new Elysia()
  .model({
    AnnotationOptions: AnnotationOptionsSchema,
    EvaluationsOptions: EvaluationsOptionsSchema,
    FieldsInMetadata: FieldsInMetadataSchema,
    MetadataOptions: MetadataOptionsSchema,
    ReportModelFullGenerate: ReportModelFullGenerateSchema,
    ReportModelGet: ReportModelGetSchema,
    ReportModelPost: ReportModelPostSchema,
    SimpleInclude: SimpleIncludeSchema,
  })
  .get('/reports', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ReportsModel.get_reports_resourceHeaders,
    response: { 200: ReportsModel.get_reports_resourceResponse200, 403: t.Void() },
    detail: {
      tags: ['reports'],
      summary: 'Get all reports',
      description: 'Return the list of reports\n\n**Permission required:** read_reports',
      operationId: 'get_reports_resource',
    },
  })
  .post('/reports', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ReportsModel.post_reports_resourceHeaders,
    body: 'ReportModelPost',
    response: { 201: 'ReportModelGet', 403: t.Void(), 405: t.Void() },
    detail: {
      tags: ['reports'],
      summary: 'Create report',
      description: 'Create a new report\n\n**Permission required:** edit_reports',
      operationId: 'post_reports_resource',
    },
  })
  .post('/reports/generate', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ReportModelFullGenerate',
    response: { 403: t.Void() },
    detail: {
      tags: ['reports'],
      summary: 'Generate report based on input',
      description:
        '**Note**: start_date and end_date filter on status update\n\n**Permission required:** read_reports',
      operationId: 'post_generate_report_resource',
    },
  })
  .get('/reports/:report_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ReportsModel.get_report_resourceParams,
    headers: ReportsModel.get_report_resourceHeaders,
    response: { 200: 'ReportModelGet', 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['reports'],
      summary: 'Get report',
      description: 'Return report attributes\n\n**Permission required:** read_reports',
      operationId: 'get_report_resource',
    },
  })
  .delete('/reports/:report_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReportsModel.delete_report_resourceParams,
    response: { 204: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['reports'],
      summary: 'Delete a report',
      description:
        'Delete the given report.\n\n**WARNING** This will completely remove the report, this is not recoverable\n\n**Permission required:** edit_reports',
      operationId: 'delete_report_resource',
    },
  })
  .patch('/reports/:report_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ReportsModel.patch_report_resourceParams,
    headers: ReportsModel.patch_report_resourceHeaders,
    body: 'ReportModelPost',
    response: { 200: 'ReportModelPost', 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['reports'],
      summary: 'Update report',
      description:
        'Modify the report with the given arguments\n\n**Permission required:** edit_reports',
      operationId: 'patch_report_resource',
    },
  })
  .post('/reports/:report_id/generate', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ReportsModel.post_generate_report_id_resourceParams,
    query: ReportsModel.post_generate_report_id_resourceQuery,
    response: { 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['reports'],
      summary: 'Generate report based on report id',
      description:
        '**Note**: start_date and end_date filter on status update\n\n**Permission required:** read_reports',
      operationId: 'post_generate_report_id_resource',
    },
  })
