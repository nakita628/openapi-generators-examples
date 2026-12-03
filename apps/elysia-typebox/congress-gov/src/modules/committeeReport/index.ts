import { Elysia, t } from 'elysia'
import {
  CommitteeReports2Schema,
  CommitteeReportsNumberSchema,
  CommitteeReportsTextSchema,
  AssociatedBillSchema,
  CommitteeReportsSchema,
  CommitteereportsformatsSchema,
} from '../../components/schemas'
import { CommitteeReportModel } from './model'

export const committeeReport = new Elysia()
  .model({
    CommitteeReports2: CommitteeReports2Schema,
    CommitteeReportsNumber: CommitteeReportsNumberSchema,
    CommitteeReportsText: CommitteeReportsTextSchema,
    AssociatedBill: AssociatedBillSchema,
    CommitteeReports: CommitteeReportsSchema,
    Committeereportsformats: CommitteereportsformatsSchema,
  })
  .get('/committee-report', ({ query }) => { throw new Error('Not implemented') }, {
    query: CommitteeReportModel.getCommitteeReportsQuery,
    response: { 200: 'CommitteeReports2', 400: t.Void() },
    detail: {
      tags: ['committee-report'],
      summary: 'Returns the list of committee reports.',
      description: 'Returns the list of committee reports.',
      operationId: 'getCommitteeReports',
    },
  })
  .get('/committee-report/:congress', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CommitteeReportModel.getCommitteeReportByCongressParams,
    query: CommitteeReportModel.getCommitteeReportByCongressQuery,
    response: { 200: 'CommitteeReports2', 400: t.Void() },
    detail: {
      tags: ['committee-report'],
      summary: 'Returns the list of committee reports filtered by specified congress.',
      description: 'Returns the list of committee reports filtered by specified congress.',
      operationId: 'getCommitteeReportByCongress',
    },
  })
  .get('/committee-report/:congress/:reportType', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CommitteeReportModel.getCommitteeReportsByCongressAndTypeParams,
    query: CommitteeReportModel.getCommitteeReportsByCongressAndTypeQuery,
    response: { 200: 'CommitteeReports2', 400: t.Void() },
    detail: {
      tags: ['committee-report'],
      summary:
        'Returns the list of committee reports filtered by specified congress and report type.',
      description:
        'Returns the list of committee reports filtered by specified congress and report type.',
      operationId: 'getCommitteeReportsByCongressAndType',
    },
  })
  .get('/committee-report/:congress/:reportType/:reportNumber', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CommitteeReportModel.getCommitteeReportByCongressTypeAndNumberParams,
    query: CommitteeReportModel.getCommitteeReportByCongressTypeAndNumberQuery,
    response: { 200: 'CommitteeReportsNumber', 400: t.Void() },
    detail: {
      tags: ['committee-report'],
      summary: 'Returns detailed information for a specified committee report.',
      description: 'Returns detailed information for a specified committee report.',
      operationId: 'getCommitteeReportByCongressTypeAndNumber',
    },
  })
  .get('/committee-report/:congress/:reportType/:reportNumber/text', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CommitteeReportModel.getCommitteeReportTextParams,
    query: CommitteeReportModel.getCommitteeReportTextQuery,
    response: { 200: 'CommitteeReportsText', 400: t.Void() },
    detail: {
      tags: ['committee-report'],
      summary: 'Returns the list of texts for a specified committee report.',
      description: 'Returns the list of texts for a specified committee report.',
      operationId: 'getCommitteeReportText',
    },
  })
