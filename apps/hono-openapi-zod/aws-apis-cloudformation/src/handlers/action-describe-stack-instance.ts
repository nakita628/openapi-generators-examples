import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  StackSetNotFoundExceptionSchema,
  DescribeStackInstanceOutputSchema,
  StackInstanceNotFoundExceptionSchema,
} from '../components'

export const actionDescribeStackInstanceHandler = new Hono()
  .get(
    '/#Action=DescribeStackInstance',
    describeRoute({
      operationId: 'GET_DescribeStackInstance',
      description:
        "<p>Returns the stack instance that's associated with the specified StackSet, Amazon Web Services account, and Amazon Web Services Region.</p> <p>For a list of stack instances that are associated with a specific StackSet, use <a>ListStackInstances</a>.</p>",
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DescribeStackInstanceOutputSchema) } },
        },
        '480': {
          description: 'StackSetNotFoundException',
          content: { 'text/xml': { schema: resolver(StackSetNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'StackInstanceNotFoundException',
          content: { 'text/xml': { schema: resolver(StackInstanceNotFoundExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        StackSetName: z.string(),
        StackInstanceAccount: z.string().regex(/^[0-9]{12}$/),
        StackInstanceRegion: z.string().regex(/^[a-zA-Z0-9-]{1,128}$/),
        CallAs: z.enum(['SELF', 'DELEGATED_ADMIN']).exactOptional(),
        Action: z.literal('DescribeStackInstance'),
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
    '/#Action=DescribeStackInstance',
    describeRoute({
      operationId: 'POST_DescribeStackInstance',
      description:
        "<p>Returns the stack instance that's associated with the specified StackSet, Amazon Web Services account, and Amazon Web Services Region.</p> <p>For a list of stack instances that are associated with a specific StackSet, use <a>ListStackInstances</a>.</p>",
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DescribeStackInstanceOutputSchema) } },
        },
        '480': {
          description: 'StackSetNotFoundException',
          content: { 'text/xml': { schema: resolver(StackSetNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'StackInstanceNotFoundException',
          content: { 'text/xml': { schema: resolver(StackInstanceNotFoundExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('DescribeStackInstance'), Version: z.literal('2010-05-15') }),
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
