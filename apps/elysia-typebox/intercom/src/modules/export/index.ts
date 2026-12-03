import { Elysia } from 'elysia'
import {
  CreateDataExportsRequestSchema,
  DataExportSchema,
  ErrorSchema,
  WorkflowExportSchema,
} from '../../components/schemas'
import { ExportModel } from './model'

export const exportModule = new Elysia()
  .model({
    CreateDataExportsRequest: CreateDataExportsRequestSchema,
    DataExport: DataExportSchema,
    Error: ErrorSchema,
    WorkflowExport: WorkflowExportSchema,
  })
  .post('/export/reporting_data/enqueue', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ExportModel.postExportReporting_dataEnqueueHeaders,
    body: ExportModel.postExportReporting_dataEnqueueBody,
    response: {
      200: ExportModel.postExportReporting_dataEnqueueResponse200,
      400: 'Error',
      401: 'Error',
      429: 'Error',
    },
    detail: {
      tags: ['Reporting Data Export'],
      summary: 'Enqueue a new reporting data export job',
      description:
        'For the conversation dataset, from API version 2.16 this export returns all conversations, including those that never received a user reply. Earlier versions return only conversations that received at least one user reply. Other datasets are unaffected.\n\nRequires the `export_reporting_data` OAuth scope.\n',
      operationId: 'postExportReporting_dataEnqueue',
    },
  })
  .get('/export/reporting_data/:job_identifier', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ExportModel.getExportReporting_dataByJob_identifierParams,
    headers: ExportModel.getExportReporting_dataByJob_identifierHeaders,
    response: {
      200: ExportModel.getExportReporting_dataByJob_identifierResponse200,
      400: 'Error',
      401: 'Error',
      404: 'Error',
    },
    detail: {
      tags: ['Reporting Data Export'],
      summary: 'Get export job status',
      description: 'Requires the `export_reporting_data` OAuth scope.',
      operationId: 'getExportReporting_dataByJob_identifier',
    },
  })
  .get('/export/reporting_data/get_datasets', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ExportModel.getExportReporting_dataGet_datasetsHeaders,
    response: {
      200: ExportModel.getExportReporting_dataGet_datasetsResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Reporting Data Export'],
      summary: 'List available datasets and attributes',
      description: 'Requires the `export_reporting_data` or `read_reporting_datasets` OAuth scope.',
      operationId: 'getExportReporting_dataGet_datasets',
    },
  })
  .post('/export/content/data', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ExportModel.createDataExportHeaders,
    body: 'CreateDataExportsRequest',
    response: {
      200: 'DataExport',
      400: 'Error',
      401: 'Error',
      422: 'Error',
      429: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Data Export'],
      summary: 'Create content data export',
      description:
        'To create your export job, you need to send a `POST` request to the export endpoint `https://api.intercom.io/export/content/data`.\n\nThis endpoint exports **message delivery and engagement data** for outbound content (Emails, Posts, Custom Bots, Surveys, Tours, Series, and more). The exported data includes who received each message, when they received it, and how they engaged with it (opens, clicks, replies, completions, dismissals, unsubscribes, and bounces). It does not export raw message or conversation content.\n\nThe only parameters you need to provide are the range of dates that you want exported. The range cannot be longer than 90 days.\n\n>🚧 Limit of two active jobs\n>\n> You can only have two active jobs per workspace. You will receive a HTTP status code of 429 with the message Exceeded rate limit of 2 pending content data export jobs if you attempt to create a third concurrent job.\n\n>❗️ Updated_at not included\n>\n> It should be noted that the timeframe only includes messages sent during the time period and not messages that were only updated during this period. For example, if a message was updated yesterday but sent two days ago, you would need to set the created_at_after date before the message was sent to include that in your retrieval job.\n\n>📘 Date ranges are inclusive\n>\n> Requesting data for 2018-06-01 until 2018-06-30 will get all data for those days including those specified - e.g. 2018-06-01 00:00:00 until 2018-06-30 23:59:99.\n\nRequires the `export_content_data` OAuth scope.\n',
      operationId: 'createDataExport',
    },
  })
  .get('/export/content/data/:job_identifier', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ExportModel.getDataExportParams,
    headers: ExportModel.getDataExportHeaders,
    response: { 200: 'DataExport', 401: 'Error', 404: 'Error', 504: 'DataExport' },
    detail: {
      tags: ['Data Export'],
      summary: 'Show content data export',
      description:
        'You can view the status of your job by sending a `GET` request to the URL\n`https://api.intercom.io/export/content/data/{job_identifier}` - the `{job_identifier}` is the value returned in the response when you first created the export job. More on it can be seen in the Export Job Model.\n\n> 🚧 Jobs expire after one week\n> All jobs that have completed processing (and are thus available to download from the provided URL) will have an expiry limit of one week from when the export job was created. After this, the data will no longer be available.\n\nA job that failed is returned with a `504` status code and a `status` of `failed`. A job left in progress for more than a day is marked failed when you poll it.\n\nRequires the `export_content_data` OAuth scope.\n',
      operationId: 'getDataExport',
    },
  })
  .post('/export/cancel/:job_identifier', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ExportModel.cancelDataExportParams,
    headers: ExportModel.cancelDataExportHeaders,
    response: { 200: 'DataExport', 401: 'Error', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['Data Export'],
      summary: 'Cancel content data export',
      description:
        'You can cancel your job. A job that has already reached a terminal state is returned unchanged.\n\nRequires the `export_content_data` OAuth scope.\n',
      operationId: 'cancelDataExport',
    },
  })
  .get('/export/workflows/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ExportModel.exportWorkflowParams,
    headers: ExportModel.exportWorkflowHeaders,
    response: { 200: 'WorkflowExport', 401: 'Error', 404: 'Error', 503: 'Error' },
    detail: {
      tags: ['Workflows'],
      summary: 'Export a workflow',
      description:
        "Export a workflow configuration by its ID. This endpoint returns the complete workflow definition including its steps, targeting rules, and attributes.\n\nThe `id` in the path is the workflow's ruleset ID, the number at the end of the workflow's URL in Intercom (`https://app.intercom.com/a/apps/<app_id>/automation/workflows/<id>`). The `workflow.id` in the response is a different ID, so don't pass it back as `id`.\n\nThis endpoint is designed for EU Data Act compliance, allowing customers to export their workflow configurations.\n",
      operationId: 'exportWorkflow',
    },
  })
