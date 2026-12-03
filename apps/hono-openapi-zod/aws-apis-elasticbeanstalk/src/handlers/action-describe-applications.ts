import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ApplicationNameSchema, ApplicationDescriptionsMessageSchema } from '../components'

export const actionDescribeApplicationsHandler = new Hono()
  .get(
    '/#Action=DescribeApplications',
    describeRoute({
      operationId: 'GET_DescribeApplications',
      description: 'Returns the descriptions of existing applications.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ApplicationDescriptionsMessageSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        ApplicationNames: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ApplicationNameSchema),
          )
          .exactOptional(),
        Action: z.literal('DescribeApplications'),
        Version: z.literal('2010-12-01'),
      }),
    ),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=DescribeApplications',
    describeRoute({
      operationId: 'POST_DescribeApplications',
      description: 'Returns the descriptions of existing applications.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ApplicationDescriptionsMessageSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('DescribeApplications'), Version: z.literal('2010-12-01') }),
    ),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
