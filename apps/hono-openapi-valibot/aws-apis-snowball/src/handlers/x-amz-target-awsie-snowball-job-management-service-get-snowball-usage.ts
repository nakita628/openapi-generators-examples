import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { GetSnowballUsageResultSchema, GetSnowballUsageRequestSchema } from '../components'

export const xAmzTargetAwsieSnowballJobManagementServiceGetSnowballUsageHandler = new Hono().post(
  '/#X-Amz-Target=AWSIESnowballJobManagementService.GetSnowballUsage',
  describeRoute({
    operationId: 'GetSnowballUsage',
    description:
      '<p>Returns information about the Snow Family service limit for your account, and also the number of Snow devices your account has in use.</p> <p>The default service limit for the number of Snow devices that you can have at one time is 1. If you want to increase your service limit, contact Amazon Web Services Support.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetSnowballUsageResultSchema) } },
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
      'x-amz-target': v.literal('AWSIESnowballJobManagementService.GetSnowballUsage'),
    }),
  ),
  validator('json', GetSnowballUsageRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
