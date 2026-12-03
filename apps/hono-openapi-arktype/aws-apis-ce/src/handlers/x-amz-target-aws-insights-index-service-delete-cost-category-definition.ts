import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  LimitExceededExceptionSchema,
  DeleteCostCategoryDefinitionResponseSchema,
  DeleteCostCategoryDefinitionRequestSchema,
  ResourceNotFoundExceptionSchema,
} from '../components'

export const xAmzTargetAwsInsightsIndexServiceDeleteCostCategoryDefinitionHandler = new Hono().post(
  '/#X-Amz-Target=AWSInsightsIndexService.DeleteCostCategoryDefinition',
  describeRoute({
    operationId: 'DeleteCostCategoryDefinition',
    description:
      'Deletes a Cost Category. Expenses from this month going forward will no longer be categorized with this Cost Category.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DeleteCostCategoryDefinitionResponseSchema) },
        },
      },
      '480': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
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
      'x-amz-target': "'AWSInsightsIndexService.DeleteCostCategoryDefinition'",
    }),
  ),
  validator('json', DeleteCostCategoryDefinitionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
