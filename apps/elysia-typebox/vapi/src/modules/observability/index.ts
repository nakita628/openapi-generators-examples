import { Elysia } from 'elysia'
import {
  BooleanComparatorScorecardMetricConditionSchema,
  CreateScorecardDTOSchema,
  NumberComparatorScorecardMetricConditionSchema,
  PaginationMetaSchema,
  ScorecardSchema,
  ScorecardMetricSchema,
  ScorecardPaginatedResponseSchema,
  UpdateScorecardDTOSchema,
} from '../../components/schemas'
import { ObservabilityModel } from './model'

export const observability = new Elysia()
  .model({
    BooleanComparatorScorecardMetricCondition: BooleanComparatorScorecardMetricConditionSchema,
    CreateScorecardDTO: CreateScorecardDTOSchema,
    NumberComparatorScorecardMetricCondition: NumberComparatorScorecardMetricConditionSchema,
    PaginationMeta: PaginationMetaSchema,
    Scorecard: ScorecardSchema,
    ScorecardMetric: ScorecardMetricSchema,
    ScorecardPaginatedResponse: ScorecardPaginatedResponseSchema,
    UpdateScorecardDTO: UpdateScorecardDTOSchema,
  })
  .get('/observability/scorecard/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ObservabilityModel.ScorecardController_getParams,
    response: { 200: 'Scorecard' },
    detail: {
      tags: ['Observability/Scorecard'],
      summary: 'Get Scorecard',
      operationId: 'ScorecardController_get',
      security: [{ bearer: [] }],
    },
  })
  .delete('/observability/scorecard/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ObservabilityModel.ScorecardController_removeParams,
    response: { 200: 'Scorecard' },
    detail: {
      tags: ['Observability/Scorecard'],
      summary: 'Delete Scorecard',
      operationId: 'ScorecardController_remove',
      security: [{ bearer: [] }],
    },
  })
  .patch('/observability/scorecard/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ObservabilityModel.ScorecardController_updateParams,
    body: 'UpdateScorecardDTO',
    response: { 200: 'Scorecard' },
    detail: {
      tags: ['Observability/Scorecard'],
      summary: 'Update Scorecard',
      operationId: 'ScorecardController_update',
      security: [{ bearer: [] }],
    },
  })
  .get('/observability/scorecard', ({ query }) => { throw new Error('Not implemented') }, {
    query: ObservabilityModel.ScorecardController_getPaginatedQuery,
    response: { 200: 'ScorecardPaginatedResponse' },
    detail: {
      tags: ['Observability/Scorecard'],
      summary: 'List Scorecards',
      operationId: 'ScorecardController_getPaginated',
      security: [{ bearer: [] }],
    },
  })
  .post('/observability/scorecard', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateScorecardDTO',
    response: { 201: 'Scorecard' },
    detail: {
      tags: ['Observability/Scorecard'],
      summary: 'Create Scorecard',
      operationId: 'ScorecardController_create',
      security: [{ bearer: [] }],
    },
  })
