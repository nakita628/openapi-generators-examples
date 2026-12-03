import { Elysia } from 'elysia'
import {
  ApiErrorBadRequestSchema,
  ApiErrorForbiddenSchema,
  ApiErrorNotFoundSchema,
  ApiErrorUnauthorizedSchema,
  ApiErrorUnprocessableEntitySchema,
  BillableMetricSchema,
  BillableMetricBaseInputSchema,
  BillableMetricCreateInputSchema,
  BillableMetricEvaluateExpressionInputSchema,
  BillableMetricEvaluateExpressionResultSchema,
  BillableMetricFilterInputSchema,
  BillableMetricFilterObjectSchema,
  BillableMetricObjectSchema,
  BillableMetricUpdateInputSchema,
  BillableMetricsPaginatedSchema,
  PaginationMetaSchema,
} from '../../components/schemas'
import { BillableMetricsModel } from './model'

export const billableMetrics = new Elysia()
  .model({
    ApiErrorBadRequest: ApiErrorBadRequestSchema,
    ApiErrorForbidden: ApiErrorForbiddenSchema,
    ApiErrorNotFound: ApiErrorNotFoundSchema,
    ApiErrorUnauthorized: ApiErrorUnauthorizedSchema,
    ApiErrorUnprocessableEntity: ApiErrorUnprocessableEntitySchema,
    BillableMetric: BillableMetricSchema,
    BillableMetricBaseInput: BillableMetricBaseInputSchema,
    BillableMetricCreateInput: BillableMetricCreateInputSchema,
    BillableMetricEvaluateExpressionInput: BillableMetricEvaluateExpressionInputSchema,
    BillableMetricEvaluateExpressionResult: BillableMetricEvaluateExpressionResultSchema,
    BillableMetricFilterInput: BillableMetricFilterInputSchema,
    BillableMetricFilterObject: BillableMetricFilterObjectSchema,
    BillableMetricObject: BillableMetricObjectSchema,
    BillableMetricUpdateInput: BillableMetricUpdateInputSchema,
    BillableMetricsPaginated: BillableMetricsPaginatedSchema,
    PaginationMeta: PaginationMetaSchema,
  })
  .get('/billable_metrics', ({ query }) => { throw new Error('Not implemented') }, {
    query: BillableMetricsModel.findAllBillableMetricsQuery,
    response: {
      200: 'BillableMetricsPaginated',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
    },
    detail: {
      tags: ['billable_metrics'],
      summary: 'List all billable metrics',
      description:
        'This endpoint retrieves all existing billable metrics that represent pricing components of your application.',
      operationId: 'findAllBillableMetrics',
    },
  })
  .post('/billable_metrics', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BillableMetricCreateInput',
    response: {
      200: 'BillableMetric',
      400: 'ApiErrorBadRequest',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      422: 'ApiErrorUnprocessableEntity',
    },
    detail: {
      tags: ['billable_metrics'],
      summary: 'Create a billable metric',
      description:
        'This endpoint creates a new billable metric representing a pricing component of your application.',
      operationId: 'createBillableMetric',
    },
  })
  .post('/billable_metrics/evaluate_expression', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BillableMetricEvaluateExpressionInput',
    response: {
      200: 'BillableMetricEvaluateExpressionResult',
      400: 'ApiErrorBadRequest',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      422: 'ApiErrorUnprocessableEntity',
    },
    detail: {
      tags: ['billable_metrics'],
      summary: 'Evaluate an expression for a billable metric',
      description:
        'This endpoint evaluates an expression against a test event. Use it to check an expression before you set it on a billable metric.',
      operationId: 'evaluateBillableMetricExpression',
    },
  })
  .get('/billable_metrics/:code', ({ params }) => { throw new Error('Not implemented') }, {
    params: BillableMetricsModel.findBillableMetricParams,
    response: {
      200: 'BillableMetric',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
    },
    detail: {
      tags: ['billable_metrics'],
      summary: 'Retrieve a billable metric',
      description:
        'This endpoint retrieves an existing billable metric that represents a pricing component of your application. The billable metric is identified by its unique code.',
      operationId: 'findBillableMetric',
    },
  })
  .put('/billable_metrics/:code', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: BillableMetricsModel.updateBillableMetricParams,
    body: 'BillableMetricUpdateInput',
    response: {
      200: 'BillableMetric',
      400: 'ApiErrorBadRequest',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
      422: 'ApiErrorUnprocessableEntity',
    },
    detail: {
      tags: ['billable_metrics'],
      summary: 'Update a billable metric',
      description:
        'This endpoint updates an existing billable metric representing a pricing component of your application.\n\nOnce the billable metric is used by a plan charge, only `name`, `description` and `filters` are applied. The other fields are ignored.',
      operationId: 'updateBillableMetric',
    },
  })
  .delete('/billable_metrics/:code', ({ params }) => { throw new Error('Not implemented') }, {
    params: BillableMetricsModel.destroyBillableMetricParams,
    response: {
      200: 'BillableMetric',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
    },
    detail: {
      tags: ['billable_metrics'],
      summary: 'Delete a billable metric',
      description:
        'This endpoint deletes an existing billable metric representing a pricing component of your application.',
      operationId: 'destroyBillableMetric',
    },
  })
