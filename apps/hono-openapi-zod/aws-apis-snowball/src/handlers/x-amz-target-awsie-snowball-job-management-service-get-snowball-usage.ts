import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSIESnowballJobManagementService.GetSnowballUsage'),
    }),
  ),
  validator('json', GetSnowballUsageRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
