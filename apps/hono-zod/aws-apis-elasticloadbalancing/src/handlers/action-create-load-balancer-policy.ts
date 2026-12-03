import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { PolicyAttributeSchema } from '../components'

export const actionCreateLoadBalancerPolicyHandler = new Hono()
  .get(
    '/#Action=CreateLoadBalancerPolicy',
    sValidator(
      'query',
      z.object({
        LoadBalancerName: z.string(),
        PolicyName: z.string(),
        PolicyTypeName: z.string(),
        PolicyAttributes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(PolicyAttributeSchema),
          )
          .exactOptional(),
        Action: z.literal('CreateLoadBalancerPolicy'),
        Version: z.literal('2012-06-01'),
      }),
    ),
    sValidator(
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
    '/#Action=CreateLoadBalancerPolicy',
    sValidator(
      'query',
      z.object({ Action: z.literal('CreateLoadBalancerPolicy'), Version: z.literal('2012-06-01') }),
    ),
    sValidator(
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
