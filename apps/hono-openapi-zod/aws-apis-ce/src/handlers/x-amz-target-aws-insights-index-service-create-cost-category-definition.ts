import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSInsightsIndexService.CreateCostCategoryDefinition'),
    }),
  ),
  validator('json', CreateCostCategoryDefinitionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
