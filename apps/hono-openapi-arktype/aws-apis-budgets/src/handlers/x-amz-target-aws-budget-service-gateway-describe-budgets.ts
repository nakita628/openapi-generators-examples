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
  DescribeBudgetsResponseSchema,
  DescribeBudgetsRequestSchema,
} from '../components'

export const xAmzTargetAwsBudgetServiceGatewayDescribeBudgetsHandler = new Hono().post(
  '/#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgets',
  describeRoute({
    operationId: 'DescribeBudgets',
    description:
      '<p>Lists the budgets that are associated with an account.</p> <important> <p>The Request Syntax section shows the <code>BudgetLimit</code> syntax. For <code>PlannedBudgetLimits</code>, see the <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_budgets_DescribeBudgets.html#API_DescribeBudgets_Examples">Examples</a> section. </p> </important>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeBudgetsResponseSchema) } },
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
      'x-amz-target': "'AWSBudgetServiceGateway.DescribeBudgets'",
    }),
  ),
  validator('json', DescribeBudgetsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
