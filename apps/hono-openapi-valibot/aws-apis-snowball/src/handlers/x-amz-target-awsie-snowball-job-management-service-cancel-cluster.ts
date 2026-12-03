import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  CancelClusterResultSchema,
  CancelClusterRequestSchema,
  KMSRequestFailedExceptionSchema,
  InvalidJobStateExceptionSchema,
  InvalidResourceExceptionSchema,
} from '../components'

export const xAmzTargetAwsieSnowballJobManagementServiceCancelClusterHandler = new Hono().post(
  '/#X-Amz-Target=AWSIESnowballJobManagementService.CancelCluster',
  describeRoute({
    operationId: 'CancelCluster',
    description:
      "Cancels a cluster job. You can only cancel a cluster job while it's in the <code>AwaitingQuorum</code> status. You'll have at least an hour after creating a cluster job to cancel it.",
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CancelClusterResultSchema) } },
      },
      '480': {
        description: 'KMSRequestFailedException',
        content: { 'application/json': { schema: resolver(KMSRequestFailedExceptionSchema) } },
      },
      '481': {
        description: 'InvalidJobStateException',
        content: { 'application/json': { schema: resolver(InvalidJobStateExceptionSchema) } },
      },
      '482': {
        description: 'InvalidResourceException',
        content: { 'application/json': { schema: resolver(InvalidResourceExceptionSchema) } },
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
      'x-amz-target': v.literal('AWSIESnowballJobManagementService.CancelCluster'),
    }),
  ),
  validator('json', CancelClusterRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
