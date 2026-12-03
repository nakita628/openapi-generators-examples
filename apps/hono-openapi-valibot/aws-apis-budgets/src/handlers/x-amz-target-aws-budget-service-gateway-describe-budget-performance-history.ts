import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidParameterExceptionSchema,
  InternalErrorExceptionSchema,
  AccessDeniedExceptionSchema,
  ThrottlingExceptionSchema,
  NotFoundExceptionSchema,
  InvalidNextTokenExceptionSchema,
  ExpiredNextTokenExceptionSchema,
  DescribeBudgetPerformanceHistoryResponseSchema,
  DescribeBudgetPerformanceHistoryRequestSchema,
} from '../components'

export const xAmzTargetAwsBudgetServiceGatewayDescribeBudgetPerformanceHistoryHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetPerformanceHistory',
    describeRoute({
      operationId: 'DescribeBudgetPerformanceHistory',
      description:
        "Describes the history for <code>DAILY</code>, <code>MONTHLY</code>, and <code>QUARTERLY</code> budgets. Budget history isn't available for <code>ANNUAL</code> budgets.",
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(DescribeBudgetPerformanceHistoryResponseSchema),
            },
          },
        },
        '480': {
          description: 'InternalErrorException',
          content: { 'application/json': { schema: resolver(InternalErrorExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterException',
          content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '482': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '483': {
          description: 'InvalidNextTokenException',
          content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
        },
        '484': {
          description: 'ExpiredNextTokenException',
          content: { 'application/json': { schema: resolver(ExpiredNextTokenExceptionSchema) } },
        },
        '485': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '486': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
      },
    }),
    validator('query', v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() }))),
    validator(
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-target': v.literal('AWSBudgetServiceGateway.DescribeBudgetPerformanceHistory'),
      }),
    ),
    validator('json', DescribeBudgetPerformanceHistoryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
