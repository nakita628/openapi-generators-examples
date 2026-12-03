import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    validator('query', type({ 'MaxResults?': 'string', 'NextToken?': 'string' })),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSBudgetServiceGateway.DescribeBudgetPerformanceHistory'",
      }),
    ),
    validator('json', DescribeBudgetPerformanceHistoryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
