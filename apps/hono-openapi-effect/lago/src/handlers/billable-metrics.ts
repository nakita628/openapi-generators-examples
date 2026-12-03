import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BillableMetricsPaginatedSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [20] }),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BillableMetricSchema)),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(BillableMetricCreateInputSchema)),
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(BillableMetricEvaluateExpressionResultSchema),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(BillableMetricEvaluateExpressionInputSchema)),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BillableMetricSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ code: Schema.String.annotate({ jsonSchemaExamples: ['storage'] }) }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BillableMetricSchema)),
            },
          },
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ code: Schema.String.annotate({ jsonSchemaExamples: ['storage'] }) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(BillableMetricUpdateInputSchema)),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BillableMetricSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ code: Schema.String.annotate({ jsonSchemaExamples: ['storage'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
