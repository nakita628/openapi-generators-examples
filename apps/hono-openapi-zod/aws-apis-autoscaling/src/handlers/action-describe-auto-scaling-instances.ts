import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        InstanceIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(XmlStringMaxLen19Schema),
          )
          .exactOptional(),
        MaxRecords: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('DescribeAutoScalingInstances'),
        Version: z.literal('2011-01-01'),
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
      z.object({
        MaxRecords: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('DescribeAutoScalingInstances'),
        Version: z.literal('2011-01-01'),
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
