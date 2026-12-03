import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  LimitExceededExceptionSchema,
  UpdateCostAllocationTagsStatusResponseSchema,
  UpdateCostAllocationTagsStatusRequestSchema,
} from '../components'

export const xAmzTargetAwsInsightsIndexServiceUpdateCostAllocationTagsStatusHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSInsightsIndexService.UpdateCostAllocationTagsStatus',
    describeRoute({
      operationId: 'UpdateCostAllocationTagsStatus',
      description:
        "Updates status for cost allocation tags in bulk, with maximum batch size of 20. If the tag status that's updated is the same as the existing tag status, the request doesn't fail. Instead, it doesn't have any effect on the tag status (for example, activating the active tag). ",
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(UpdateCostAllocationTagsStatusResponseSchema) },
          },
        },
        '480': {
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
        'x-amz-target': z.literal('AWSInsightsIndexService.UpdateCostAllocationTagsStatus'),
      }),
    ),
    validator('json', UpdateCostAllocationTagsStatusRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
