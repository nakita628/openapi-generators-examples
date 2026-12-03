import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  LimitExceededExceptionSchema,
  ResourceNotFoundExceptionSchema,
  DescribeCostCategoryDefinitionResponseSchema,
  DescribeCostCategoryDefinitionRequestSchema,
} from '../components'

export const xAmzTargetAwsInsightsIndexServiceDescribeCostCategoryDefinitionHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSInsightsIndexService.DescribeCostCategoryDefinition',
    describeRoute({
      operationId: 'DescribeCostCategoryDefinition',
      description:
        "<p>Returns the name, Amazon Resource Name (ARN), rules, definition, and effective dates of a Cost Category that's defined in the account.</p> <p>You have the option to use <code>EffectiveOn</code> to return a Cost Category that's active on a specific date. If there's no <code>EffectiveOn</code> specified, you see a Cost Category that's effective on the current date. If Cost Category is still effective, <code>EffectiveEnd</code> is omitted in the response. </p>",
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(DescribeCostCategoryDefinitionResponseSchema) },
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
        'x-amz-target': z.literal('AWSInsightsIndexService.DescribeCostCategoryDefinition'),
      }),
    ),
    validator('json', DescribeCostCategoryDefinitionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
