import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { VersionLabelSchema, ApplicationVersionDescriptionsMessageSchema } from '../components'

export const actionDescribeApplicationVersionsHandler = new Hono()
  .get(
    '/#Action=DescribeApplicationVersions',
    describeRoute({
      operationId: 'GET_DescribeApplicationVersions',
      description: 'Retrieve a list of application versions.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(ApplicationVersionDescriptionsMessageSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        ApplicationName: z.string().min(1).max(100).exactOptional(),
        VersionLabels: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(VersionLabelSchema),
          )
          .exactOptional(),
        MaxRecords: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('DescribeApplicationVersions'),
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
    '/#Action=DescribeApplicationVersions',
    describeRoute({
      operationId: 'POST_DescribeApplicationVersions',
      description: 'Retrieve a list of application versions.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(ApplicationVersionDescriptionsMessageSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        Action: z.literal('DescribeApplicationVersions'),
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
