import { Elysia, t } from 'elysia'
import {
  CrsReportSchema,
  CrsReportDetailSchema,
  AuthorSchema,
  CrsreportSchema,
  FormatSchema,
  RelatedMaterialSchema,
  TopicSchema,
} from '../../components/schemas'
import { CrsreportModel } from './model'

export const crsreport = new Elysia()
  .model({
    CrsReport: CrsReportSchema,
    CrsReportDetail: CrsReportDetailSchema,
    Author: AuthorSchema,
    Crsreport: CrsreportSchema,
    Format: FormatSchema,
    RelatedMaterial: RelatedMaterialSchema,
    Topic: TopicSchema,
  })
  .get('/crsreport', ({ query }) => { throw new Error('Not implemented') }, {
    query: CrsreportModel.getCRSReportsQuery,
    response: { 200: 'CrsReport', 400: t.Void() },
    detail: {
      tags: ['crsreport'],
      summary: 'Returns a list of Congressional Research Service (CRS) reports',
      description: 'Returns a list of Congressional Research Service (CRS) reports',
      operationId: 'getCRSReports',
    },
  })
  .get('/crsreport/:reportNumber', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CrsreportModel.getCRSReportByNumberParams,
    query: CrsreportModel.getCRSReportByNumberQuery,
    response: { 200: 'CrsReportDetail', 400: t.Void() },
    detail: {
      tags: ['crsreport'],
      summary: 'Returns a specific Congressional Research Service (CRS) report',
      description: 'Returns a specific Congressional Research Service (CRS) report',
      operationId: 'getCRSReportByNumber',
    },
  })
