import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InsufficientPrivilegesExceptionSchema,
  DescribeAccountAttributesResultSchema,
} from '../components'

export const actionDescribeAccountAttributesHandler = new Hono()
  .get(
    '/#Action=DescribeAccountAttributes',
    describeRoute({
      operationId: 'GET_DescribeAccountAttributes',
      description:
        '<p>Returns attributes related to AWS Elastic Beanstalk that are associated with the calling AWS account.</p> <p>The result currently has one set of attributes—resource quotas.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DescribeAccountAttributesResultSchema) } },
        },
        '480': {
          description: 'InsufficientPrivilegesException',
          content: { 'text/xml': { schema: resolver(InsufficientPrivilegesExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        Action: z.literal('DescribeAccountAttributes'),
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
    '/#Action=DescribeAccountAttributes',
    describeRoute({
      operationId: 'POST_DescribeAccountAttributes',
      description:
        '<p>Returns attributes related to AWS Elastic Beanstalk that are associated with the calling AWS account.</p> <p>The result currently has one set of attributes—resource quotas.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DescribeAccountAttributesResultSchema) } },
        },
        '480': {
          description: 'InsufficientPrivilegesException',
          content: { 'text/xml': { schema: resolver(InsufficientPrivilegesExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        Action: z.literal('DescribeAccountAttributes'),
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
