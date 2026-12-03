import { Elysia } from 'elysia'
import {
  ImpactBreakdownSchema,
  ImpactErrorResponseSchema,
  ImpactResourceTreeNodeSchema,
  ImpactValueWithUnitSchema,
  ZoneImpactSchema,
} from '../../components/schemas'
import { EnvironmentalImpactModel } from './model'

export const environmentalImpact = new Elysia()
  .model({
    ImpactBreakdown: ImpactBreakdownSchema,
    ImpactErrorResponse: ImpactErrorResponseSchema,
    ImpactResourceTreeNode: ImpactResourceTreeNodeSchema,
    ImpactValueWithUnit: ImpactValueWithUnitSchema,
    ZoneImpact: ZoneImpactSchema,
  })
  .post('/environmental-impact/estimate', ({ body }) => { throw new Error('Not implemented') }, {
    body: EnvironmentalImpactModel.getImpactEstimateBody,
    response: {
      200: EnvironmentalImpactModel.getImpactEstimateResponse200,
      400: 'ImpactErrorResponse',
      500: 'ImpactErrorResponse',
    },
    detail: {
      tags: [],
      summary: 'Return an estimate of the impact of a given usage',
      operationId: 'get-impact-estimate',
    },
  })
  .get('/environmental-impact/report', ({ query }) => { throw new Error('Not implemented') }, {
    query: EnvironmentalImpactModel.getImpactReportQuery,
    response: { 200: 'ImpactBreakdown', 400: 'ImpactErrorResponse', 500: 'ImpactErrorResponse' },
    detail: {
      tags: [],
      summary: 'Return an environmental impact report for the given period',
      operationId: 'get-impact-report',
    },
  })
