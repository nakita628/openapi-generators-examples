import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-target': v.literal('AWSInsightsIndexService.UpdateCostAllocationTagsStatus'),
      }),
    ),
    validator('json', UpdateCostAllocationTagsStatusRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
