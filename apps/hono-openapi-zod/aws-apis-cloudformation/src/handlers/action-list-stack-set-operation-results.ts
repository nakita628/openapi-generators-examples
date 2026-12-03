import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  OperationNotFoundExceptionSchema,
  StackSetNotFoundExceptionSchema,
  ListStackSetOperationResultsOutputSchema,
  OperationResultFilterSchema,
} from '../components'

export const actionListStackSetOperationResultsHandler = new Hono()
  .get(
    '/#Action=ListStackSetOperationResults',
    describeRoute({
      operationId: 'GET_ListStackSetOperationResults',
      description: 'Returns summary information about the results of a stack set operation.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ListStackSetOperationResultsOutputSchema) } },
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
      z.object({
        StackSetName: z.string(),
        OperationId: z
          .string()
          .regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/)
          .min(1)
          .max(128),
        NextToken: z.string().min(1).max(1024).exactOptional(),
        MaxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        CallAs: z.enum(['SELF', 'DELEGATED_ADMIN']).exactOptional(),
        Filters: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(OperationResultFilterSchema).max(1),
          )
          .exactOptional(),
        Action: z.literal('ListStackSetOperationResults'),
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
    '/#Action=ListStackSetOperationResults',
    describeRoute({
      operationId: 'POST_ListStackSetOperationResults',
      description: 'Returns summary information about the results of a stack set operation.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ListStackSetOperationResultsOutputSchema) } },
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
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('ListStackSetOperationResults'),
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
