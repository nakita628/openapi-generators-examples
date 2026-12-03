import { Elysia, t } from 'elysia'
import { ReportingModel } from './model'

export const reporting = new Elysia()
  .post('/reporting/counts/issues', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ReportingModel.GetIssueCountsQuery,
    body: ReportingModel.GetIssueCountsBody,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Reporting API'],
      summary: 'Get issue counts',
      operationId: 'Get issue counts',
    },
  })
  .post('/reporting/counts/issues/latest', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ReportingModel.GetLatestIssueCountsQuery,
    body: ReportingModel.GetLatestIssueCountsBody,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Reporting API'],
      summary: 'Get latest issue counts',
      operationId: 'Get latest issue counts',
    },
  })
  .post('/reporting/counts/projects', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ReportingModel.GetProjectCountsQuery,
    body: ReportingModel.GetProjectCountsBody,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Reporting API'],
      summary: 'Get project counts',
      operationId: 'Get project counts',
    },
  })
  .post('/reporting/counts/projects/latest', ({ body }) => { throw new Error('Not implemented') }, {
    body: ReportingModel.GetLatestProjectCountsBody,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Reporting API'],
      summary: 'Get latest project counts',
      operationId: 'Get latest project counts',
    },
  })
  .post('/reporting/counts/tests', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ReportingModel.GetTestCountsQuery,
    body: ReportingModel.GetTestCountsBody,
    response: { 200: t.Void(), 400: t.Void() },
    detail: { tags: ['Reporting API'], summary: 'Get test counts', operationId: 'Get test counts' },
  })
  .post('/reporting/issues', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ReportingModel.GetListOfIssuesQuery,
    body: ReportingModel.GetListOfIssuesBody,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Reporting API'],
      summary: 'Get list of issues',
      operationId: 'Get list of issues',
    },
  })
  .post('/reporting/issues/latest', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ReportingModel.GetListOfLatestIssuesQuery,
    body: ReportingModel.GetListOfLatestIssuesBody,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Reporting API'],
      summary: 'Get list of latest issues',
      operationId: 'Get list of latest issues',
    },
  })
