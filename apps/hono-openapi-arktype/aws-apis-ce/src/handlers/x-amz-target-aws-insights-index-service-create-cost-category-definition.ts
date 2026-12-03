import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  LimitExceededExceptionSchema,
  CreateCostCategoryDefinitionResponseSchema,
  CreateCostCategoryDefinitionRequestSchema,
  ServiceQuotaExceededExceptionSchema,
} from '../components'

export const xAmzTargetAwsInsightsIndexServiceCreateCostCategoryDefinitionHandler = new Hono().post(
  '/#X-Amz-Target=AWSInsightsIndexService.CreateCostCategoryDefinition',
  describeRoute({
    operationId: 'CreateCostCategoryDefinition',
    description: 'Creates a new Cost Category with the requested name and rules.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(CreateCostCategoryDefinitionResponseSchema) },
        },
      },
      '480': {
        description: 'ServiceQuotaExceededException',
        content: { 'application/json': { schema: resolver(ServiceQuotaExceededExceptionSchema) } },
      },
      '481': {
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
      },
    },
  }),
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
      'x-amz-target': "'AWSInsightsIndexService.CreateCostCategoryDefinition'",
    }),
  ),
  validator('json', CreateCostCategoryDefinitionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
