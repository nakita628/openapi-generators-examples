import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  EnvironmentDescriptionsMessageSchema,
  EnvironmentIdSchema,
  EnvironmentNameSchema,
} from '../components'

export const actionDescribeEnvironmentsHandler = new Hono()
  .get(
    '/#Action=DescribeEnvironments',
    describeRoute({
      operationId: 'GET_DescribeEnvironments',
      description: 'Returns descriptions for existing environments.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(EnvironmentDescriptionsMessageSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        ApplicationName: z.string().min(1).max(100).exactOptional(),
        VersionLabel: z.string().min(1).max(100).exactOptional(),
        EnvironmentIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(EnvironmentIdSchema),
          )
          .exactOptional(),
        EnvironmentNames: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(EnvironmentNameSchema),
          )
          .exactOptional(),
        IncludeDeleted: z.stringbool().exactOptional(),
        IncludedDeletedBackTo: z.iso.datetime({ offset: true }).exactOptional(),
        MaxRecords: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('DescribeEnvironments'),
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
    '/#Action=DescribeEnvironments',
    describeRoute({
      operationId: 'POST_DescribeEnvironments',
      description: 'Returns descriptions for existing environments.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(EnvironmentDescriptionsMessageSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('DescribeEnvironments'), Version: z.literal('2010-12-01') }),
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
