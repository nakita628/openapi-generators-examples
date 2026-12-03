import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  OperationNotFoundExceptionSchema,
  StackSetNotFoundExceptionSchema,
  DescribeStackSetOperationOutputSchema,
} from '../components'

export const actionDescribeStackSetOperationHandler = new Hono()
  .get(
    '/#Action=DescribeStackSetOperation',
    describeRoute({
      operationId: 'GET_DescribeStackSetOperation',
      description: 'Returns the description of the specified StackSet operation.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DescribeStackSetOperationOutputSchema) } },
        },
        '480': {
          description: 'StackSetNotFoundException',
          content: { 'text/xml': { schema: resolver(StackSetNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'OperationNotFoundException',
          content: { 'text/xml': { schema: resolver(OperationNotFoundExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        StackSetName: v.string(),
        OperationId: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        CallAs: v.optional(v.picklist(['SELF', 'DELEGATED_ADMIN'])),
        Action: v.literal('DescribeStackSetOperation'),
        Version: v.literal('2010-05-15'),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=DescribeStackSetOperation',
    describeRoute({
      operationId: 'POST_DescribeStackSetOperation',
      description: 'Returns the description of the specified StackSet operation.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DescribeStackSetOperationOutputSchema) } },
        },
        '480': {
          description: 'StackSetNotFoundException',
          content: { 'text/xml': { schema: resolver(StackSetNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'OperationNotFoundException',
          content: { 'text/xml': { schema: resolver(OperationNotFoundExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        Action: v.literal('DescribeStackSetOperation'),
        Version: v.literal('2010-05-15'),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
