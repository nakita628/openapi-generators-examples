import { Elysia, t } from 'elysia'
import { PortfolioModelSchema } from '../../components/schemas'
import { ReportModel } from './model'

export const report = new Elysia()
  .model({ PortfolioModel: PortfolioModelSchema })
  .get('/report/performance/sku-rationalization/:planningLevelId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ReportModel.getReportPerformanceSkuRationalizationByPlanningLevelIdParams,
    headers: ReportModel.getReportPerformanceSkuRationalizationByPlanningLevelIdHeaders,
    response: {
      200: ReportModel.getReportPerformanceSkuRationalizationByPlanningLevelIdResponse200,
    },
    detail: {
      tags: ['Reporting and Monitoring'],
      summary: 'SKU rationalization report',
      description: 'SKU rationalization report',
      operationId: 'getReportPerformanceSkuRationalizationByPlanningLevelId',
    },
  })
  .get('/report/performance/:planningLevelId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ReportModel.getReportPerformanceByPlanningLevelIdParams,
    headers: ReportModel.getReportPerformanceByPlanningLevelIdHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Reporting and Monitoring'],
      summary: 'Month over month performance per planning level',
      description: 'Month over month performance per planning level',
      operationId: 'getReportPerformanceByPlanningLevelId',
    },
  })
  .get('/report/planning-level/organization', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ReportModel.getReportPlanningLevelOrganizationHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Reporting and Monitoring'],
      summary: 'Get list of plannign levels by organization',
      description: 'Get list of plannign levels by organization',
      operationId: 'getReportPlanningLevelOrganization',
    },
  })
  .get('/report/planning-level/user', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ReportModel.getReportPlanningLevelUserHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Reporting and Monitoring'],
      summary: 'Get list of plannign levels by user',
      description: 'Get list of plannign levels by user',
      operationId: 'getReportPlanningLevelUser',
    },
  })
  .get('/report/user', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ReportModel.getReportUserHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Reporting and Monitoring'],
      summary: 'Get usage statistics per user',
      description: 'Get usage statistics per user',
      operationId: 'getReportUser',
    },
  })
