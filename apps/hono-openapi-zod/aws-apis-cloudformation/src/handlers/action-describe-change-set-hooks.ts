import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ChangeSetNotFoundExceptionSchema, DescribeChangeSetHooksOutputSchema } from '../components'

export const actionDescribeChangeSetHooksHandler = new Hono()
  .get(
    '/#Action=DescribeChangeSetHooks',
    describeRoute({
      operationId: 'GET_DescribeChangeSetHooks',
      description:
        'Returns hook-related information for the change set and a list of changes that CloudFormation makes when you run the change set.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DescribeChangeSetHooksOutputSchema) } },
        },
        '480': {
          description: 'ChangeSetNotFoundException',
          content: { 'text/xml': { schema: resolver(ChangeSetNotFoundExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        ChangeSetName: z
          .string()
          .regex(/[a-zA-Z][-a-zA-Z0-9]*|arn:[-a-zA-Z0-9:\/]*/)
          .min(1)
          .max(1600),
        StackName: z
          .string()
          .regex(/([a-zA-Z][-a-zA-Z0-9]*)|(arn:\b(aws|aws-us-gov|aws-cn)\b:[-a-zA-Z0-9:\/._+]*)/)
          .min(1)
          .exactOptional(),
        NextToken: z.string().min(1).max(1024).exactOptional(),
        LogicalResourceId: z.string().exactOptional(),
        Action: z.literal('DescribeChangeSetHooks'),
        Version: z.literal('2010-05-15'),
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
    '/#Action=DescribeChangeSetHooks',
    describeRoute({
      operationId: 'POST_DescribeChangeSetHooks',
      description:
        'Returns hook-related information for the change set and a list of changes that CloudFormation makes when you run the change set.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DescribeChangeSetHooksOutputSchema) } },
        },
        '480': {
          description: 'ChangeSetNotFoundException',
          content: { 'text/xml': { schema: resolver(ChangeSetNotFoundExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('DescribeChangeSetHooks'), Version: z.literal('2010-05-15') }),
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
