import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  XmlStringMaxLen19Schema,
  ResourceContentionFaultSchema,
  InvalidNextTokenSchema,
  AutoScalingInstancesTypeSchema,
} from '../components'

export const actionDescribeAutoScalingInstancesHandler = new Hono()
  .get(
    '/#Action=DescribeAutoScalingInstances',
    describeRoute({
      operationId: 'GET_DescribeAutoScalingInstances',
      description: 'Gets information about the Auto Scaling instances in the account and Region.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(AutoScalingInstancesTypeSchema) } },
        },
        '480': {
          description: 'InvalidNextToken',
          content: { 'text/xml': { schema: resolver(InvalidNextTokenSchema) } },
        },
        '481': {
          description: 'ResourceContentionFault',
          content: { 'text/xml': { schema: resolver(ResourceContentionFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'InstanceIds?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(XmlStringMaxLen19Schema).array(),
        ),
        'MaxRecords?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'NextToken?': 'string',
        Action: "'DescribeAutoScalingInstances'",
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
    '/#Action=DescribeAutoScalingInstances',
    describeRoute({
      operationId: 'POST_DescribeAutoScalingInstances',
      description: 'Gets information about the Auto Scaling instances in the account and Region.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(AutoScalingInstancesTypeSchema) } },
        },
        '480': {
          description: 'InvalidNextToken',
          content: { 'text/xml': { schema: resolver(InvalidNextTokenSchema) } },
        },
        '481': {
          description: 'ResourceContentionFault',
          content: { 'text/xml': { schema: resolver(ResourceContentionFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'MaxRecords?': 'string',
        'NextToken?': 'string',
        Action: "'DescribeAutoScalingInstances'",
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
