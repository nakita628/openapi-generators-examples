import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        ChangeSetName: type('string')
          .and(/[a-zA-Z][-a-zA-Z0-9]*|arn:[-a-zA-Z0-9:\/]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters')),
        'StackName?': type('string')
          .and(/([a-zA-Z][-a-zA-Z0-9]*)|(arn:\b(aws|aws-us-gov|aws-cn)\b:[-a-zA-Z0-9:\/._+]*)/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
        'NextToken?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        'LogicalResourceId?': 'string',
        Action: "'DescribeChangeSetHooks'",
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
    validator('query', type({ Action: "'DescribeChangeSetHooks'", Version: "'2010-05-15'" })),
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
