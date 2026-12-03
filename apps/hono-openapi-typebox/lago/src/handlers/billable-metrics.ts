import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
              schema: resolver(toStandardSchemaV1(BillableMetricsPaginatedSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(BillableMetricSchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator('json', toStandardSchemaV1(BillableMetricCreateInputSchema)),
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
              schema: resolver(toStandardSchemaV1(BillableMetricEvaluateExpressionResultSchema)),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator('json', toStandardSchemaV1(BillableMetricEvaluateExpressionInputSchema)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(BillableMetricSchema)) },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ code: Type.String({ examples: ['storage'] }) })),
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
            'application/json': { schema: resolver(toStandardSchemaV1(BillableMetricSchema)) },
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
      toStandardSchemaV1(Type.Object({ code: Type.String({ examples: ['storage'] }) })),
    ),
    validator('json', toStandardSchemaV1(BillableMetricUpdateInputSchema)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(BillableMetricSchema)) },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ code: Type.String({ examples: ['storage'] }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
