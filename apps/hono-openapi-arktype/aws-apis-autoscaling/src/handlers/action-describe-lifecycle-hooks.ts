import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceContentionFaultSchema,
  DescribeLifecycleHooksAnswerSchema,
  AsciiStringMaxLen255Schema,
} from '../components'

export const actionDescribeLifecycleHooksHandler = new Hono()
  .get(
    '/#Action=DescribeLifecycleHooks',
    describeRoute({
      operationId: 'GET_DescribeLifecycleHooks',
      description:
        'Gets information about the lifecycle hooks for the specified Auto Scaling group.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DescribeLifecycleHooksAnswerSchema) } },
        },
        '480': {
          description: 'ResourceContentionFault',
          content: { 'text/xml': { schema: resolver(ResourceContentionFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        AutoScalingGroupName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'LifecycleHookNames?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(AsciiStringMaxLen255Schema).array()).and(type('unknown[] <= 50')),
        ),
        Action: "'DescribeLifecycleHooks'",
        Version: "'2011-01-01'",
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
    '/#Action=DescribeLifecycleHooks',
    describeRoute({
      operationId: 'POST_DescribeLifecycleHooks',
      description:
        'Gets information about the lifecycle hooks for the specified Auto Scaling group.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DescribeLifecycleHooksAnswerSchema) } },
        },
        '480': {
          description: 'ResourceContentionFault',
          content: { 'text/xml': { schema: resolver(ResourceContentionFaultSchema) } },
        },
      },
    }),
    validator('query', type({ Action: "'DescribeLifecycleHooks'", Version: "'2011-01-01'" })),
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
