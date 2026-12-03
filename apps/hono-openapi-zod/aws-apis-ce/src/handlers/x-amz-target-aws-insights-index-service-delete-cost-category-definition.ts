import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSInsightsIndexService.DeleteCostCategoryDefinition'),
    }),
  ),
  validator('json', DeleteCostCategoryDefinitionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
