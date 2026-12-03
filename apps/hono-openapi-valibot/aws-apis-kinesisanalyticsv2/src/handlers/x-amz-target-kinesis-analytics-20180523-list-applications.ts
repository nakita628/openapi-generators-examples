import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidRequestExceptionSchema,
  ListApplicationsResponseSchema,
  ListApplicationsRequestSchema,
} from '../components'

export const xAmzTargetKinesisAnalytics20180523ListApplicationsHandler = new Hono().post(
  '/#X-Amz-Target=KinesisAnalytics_20180523.ListApplications',
  describeRoute({
    operationId: 'ListApplications',
    description:
      '<p>Returns a list of Kinesis Data Analytics applications in your account. For each application, the response includes the application name, Amazon Resource Name (ARN), and status. </p> <p>If you want detailed information about a specific application, use <a>DescribeApplication</a>.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListApplicationsResponseSchema) } },
      },
      '480': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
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
      'x-amz-target': v.literal('KinesisAnalytics_20180523.ListApplications'),
    }),
  ),
  validator('json', ListApplicationsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
