import { Elysia, t } from 'elysia'
import { ReportModel } from './model'

export const report = new Elysia()
  .get('/report/reportStatus/:reportId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ReportModel.GetreportstatusbyIDParams,
    headers: ReportModel.GetreportstatusbyIDHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Report'],
      summary: 'Get report status by ID',
      description: "Retrieves the Subscription's report status, filtering by its reportId.",
      operationId: 'GetreportstatusbyID',
    },
  })
  .get('/report/subscriptionsByDate', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ReportModel.RequestreportbydateQuery,
    headers: ReportModel.RequestreportbydateHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Report'],
      summary: 'Retrieve Subscription report by date',
      description:
        'Retrieves a report with the subscriptions created at the date interval requested',
      operationId: 'Requestreportbydate',
    },
  })
  .get('/report/subscriptionsByStatus', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ReportModel.RequestreportbyStatusQuery,
    headers: ReportModel.RequestreportbyStatusHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Report'],
      summary: 'Retrieve Subscription report by Status',
      description:
        "Retrieves Subscriptions' reports, filtering by status. The report will be sent by email, to the address inserted in the API's path.",
      operationId: 'RequestreportbyStatus',
    },
  })
  .get('/report/subscriptionsOrderByDate', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ReportModel.RequestreportbyorderdateQuery,
    headers: ReportModel.RequestreportbyorderdateHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Report'],
      summary: 'Retrieve Subscription report by order date',
      description:
        'Retrieves a report regarding the Subscriptions created during the date interval of orders.',
      operationId: 'Requestreportbyorderdate',
    },
  })
  .get('/report/subscriptionsScheduled', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ReportModel.RequestreportbyscheduleQuery,
    headers: ReportModel.RequestreportbyscheduleHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Report'],
      summary: 'Retrieve Subscription report by schedule',
      description:
        'Retrieves a report regarding the Subscriptions scheduled to execute at the date interval requested',
      operationId: 'Requestreportbyschedule',
    },
  })
  .get('/report/subscriptionsUpdated', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ReportModel.RequestreportbyupdateQuery,
    headers: ReportModel.RequestreportbyupdateHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Report'],
      summary: 'Request report by update',
      description:
        "Retrieves a report regarding Subscriptions updated in the date interval chosen. The report will be sent by email, to the address inserted in the API's path.",
      operationId: 'Requestreportbyupdate',
    },
  })
