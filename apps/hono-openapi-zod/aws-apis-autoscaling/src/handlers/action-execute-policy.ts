import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ResourceContentionFaultSchema, ScalingActivityInProgressFaultSchema } from '../components'

export const actionExecutePolicyHandler = new Hono()
  .get(
    '/#Action=ExecutePolicy',
    describeRoute({
      operationId: 'GET_ExecutePolicy',
      description:
        'Executes the specified policy. This can be useful for testing the design of your scaling policy.',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'ScalingActivityInProgressFault',
          content: { 'text/xml': { schema: resolver(ScalingActivityInProgressFaultSchema) } },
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
        AutoScalingGroupName: z.string().min(1).max(255).exactOptional(),
        PolicyName: z.string().min(1).max(1600),
        HonorCooldown: z.stringbool().exactOptional(),
        MetricValue: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        BreachThreshold: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        Action: z.literal('ExecutePolicy'),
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
    '/#Action=ExecutePolicy',
    describeRoute({
      operationId: 'POST_ExecutePolicy',
      description:
        'Executes the specified policy. This can be useful for testing the design of your scaling policy.',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'ScalingActivityInProgressFault',
          content: { 'text/xml': { schema: resolver(ScalingActivityInProgressFaultSchema) } },
        },
        '481': {
          description: 'ResourceContentionFault',
          content: { 'text/xml': { schema: resolver(ResourceContentionFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('ExecutePolicy'), Version: z.literal('2011-01-01') }),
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
