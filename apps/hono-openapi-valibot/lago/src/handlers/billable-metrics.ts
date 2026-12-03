import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  BillableMetricsPaginatedSchema,
  BillableMetricCreateInputSchema,
  BillableMetricSchema,
  BillableMetricEvaluateExpressionInputSchema,
  BillableMetricEvaluateExpressionResultSchema,
  BillableMetricUpdateInputSchema,
  UnauthorizedResponse,
  ForbiddenResponse,
  BadRequestResponse,
  UnprocessableEntityResponse,
  NotFoundResponse,
} from '../components'

export const billableMetricsHandler = new Hono()
  .get(
    '/billable_metrics',
    describeRoute({
      tags: ['billable_metrics'],
      summary: 'List all billable metrics',
      description:
        'This endpoint retrieves all existing billable metrics that represent pricing components of your application.',
      operationId: 'findAllBillableMetrics',
      responses: {
        '200': {
          description: 'List of billable metrics',
          content: { 'application/json': { schema: resolver(BillableMetricsPaginatedSchema) } },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
          per_page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/billable_metrics',
    describeRoute({
      tags: ['billable_metrics'],
      summary: 'Create a billable metric',
      description:
        'This endpoint creates a new billable metric representing a pricing component of your application.',
      operationId: 'createBillableMetric',
      responses: {
        '200': {
          description: 'Billable metric created',
          content: { 'application/json': { schema: resolver(BillableMetricSchema) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator('json', BillableMetricCreateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/billable_metrics/evaluate_expression',
    describeRoute({
      tags: ['billable_metrics'],
      summary: 'Evaluate an expression for a billable metric',
      description:
        'This endpoint evaluates an expression against a test event. Use it to check an expression before you set it on a billable metric.',
      operationId: 'evaluateBillableMetricExpression',
      responses: {
        '200': {
          description: 'Billable metric expression evaluation result',
          content: {
            'application/json': { schema: resolver(BillableMetricEvaluateExpressionResultSchema) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator('json', BillableMetricEvaluateExpressionInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/billable_metrics/:code',
    describeRoute({
      tags: ['billable_metrics'],
      summary: 'Retrieve a billable metric',
      description:
        'This endpoint retrieves an existing billable metric that represents a pricing component of your application. The billable metric is identified by its unique code.',
      operationId: 'findBillableMetric',
      responses: {
        '200': {
          description: 'Billable metric',
          content: { 'application/json': { schema: resolver(BillableMetricSchema) } },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      v.object({ code: v.pipe(v.string(), v.metadata({ examples: ['storage'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/billable_metrics/:code',
    describeRoute({
      tags: ['billable_metrics'],
      summary: 'Update a billable metric',
      description:
        'This endpoint updates an existing billable metric representing a pricing component of your application.\n\nOnce the billable metric is used by a plan charge, only `name`, `description` and `filters` are applied. The other fields are ignored.',
      operationId: 'updateBillableMetric',
      responses: {
        '200': {
          description: 'Billable metric updated',
          content: { 'application/json': { schema: resolver(BillableMetricSchema) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'param',
      v.object({ code: v.pipe(v.string(), v.metadata({ examples: ['storage'] })) }),
    ),
    validator('json', BillableMetricUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/billable_metrics/:code',
    describeRoute({
      tags: ['billable_metrics'],
      summary: 'Delete a billable metric',
      description:
        'This endpoint deletes an existing billable metric representing a pricing component of your application.',
      operationId: 'destroyBillableMetric',
      responses: {
        '200': {
          description: 'Billable metric deleted',
          content: { 'application/json': { schema: resolver(BillableMetricSchema) } },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      v.object({ code: v.pipe(v.string(), v.metadata({ examples: ['storage'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
