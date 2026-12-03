import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { StackSetNotFoundExceptionSchema, ListStackSetOperationsOutputSchema } from '../components'

export const actionListStackSetOperationsHandler = new Hono()
  .get(
    '/#Action=ListStackSetOperations',
    describeRoute({
      operationId: 'GET_ListStackSetOperations',
      description: 'Returns summary information about operations performed on a stack set.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ListStackSetOperationsOutputSchema) } },
        },
        '480': {
          description: 'StackSetNotFoundException',
          content: { 'text/xml': { schema: resolver(StackSetNotFoundExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        StackSetName: v.string(),
        NextToken: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
        MaxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        CallAs: v.optional(v.picklist(['SELF', 'DELEGATED_ADMIN'])),
        Action: v.literal('ListStackSetOperations'),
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
    '/#Action=ListStackSetOperations',
    describeRoute({
      operationId: 'POST_ListStackSetOperations',
      description: 'Returns summary information about operations performed on a stack set.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ListStackSetOperationsOutputSchema) } },
        },
        '480': {
          description: 'StackSetNotFoundException',
          content: { 'text/xml': { schema: resolver(StackSetNotFoundExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Action: v.literal('ListStackSetOperations'),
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
