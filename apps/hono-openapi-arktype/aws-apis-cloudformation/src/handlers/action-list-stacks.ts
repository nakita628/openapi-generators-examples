import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ListStacksOutputSchema, StackStatusSchema } from '../components'

export const actionListStacksHandler = new Hono()
  .get(
    '/#Action=ListStacks',
    describeRoute({
      operationId: 'GET_ListStacks',
      description:
        'Returns the summary information for stacks whose status matches the specified StackStatusFilter. Summary information for stacks that have been deleted is kept for 90 days after the stack is deleted. If no StackStatusFilter is specified, summary information for all stacks is returned (including existing stacks and stacks that have been deleted).',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ListStacksOutputSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'NextToken?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        'StackStatusFilter?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(StackStatusSchema).array(),
        ),
        Action: "'ListStacks'",
        Version: "'2010-05-15'",
      }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=ListStacks',
    describeRoute({
      operationId: 'POST_ListStacks',
      description:
        'Returns the summary information for stacks whose status matches the specified StackStatusFilter. Summary information for stacks that have been deleted is kept for 90 days after the stack is deleted. If no StackStatusFilter is specified, summary information for all stacks is returned (including existing stacks and stacks that have been deleted).',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ListStacksOutputSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({ 'NextToken?': 'string', Action: "'ListStacks'", Version: "'2010-05-15'" }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
