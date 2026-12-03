import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        StackSetName: 'string',
        StackInstanceAccount: type('string').and(/^[0-9]{12}$/),
        StackInstanceRegion: type('string').and(/^[a-zA-Z0-9-]{1,128}$/),
        'CallAs?': "'SELF' | 'DELEGATED_ADMIN'",
        Action: "'DescribeStackInstance'",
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
    validator('query', type({ Action: "'DescribeStackInstance'", Version: "'2010-05-15'" })),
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
