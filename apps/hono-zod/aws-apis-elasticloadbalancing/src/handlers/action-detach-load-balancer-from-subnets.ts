import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { SubnetIdSchema } from '../components'

export const actionDetachLoadBalancerFromSubnetsHandler = new Hono()
  .get(
    '/#Action=DetachLoadBalancerFromSubnets',
    sValidator(
      'query',
      z.object({
        LoadBalancerName: z.string(),
        Subnets: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(SubnetIdSchema),
        ),
        Action: z.literal('DetachLoadBalancerFromSubnets'),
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
    '/#Action=DetachLoadBalancerFromSubnets',
    sValidator(
      'query',
      z.object({
        Action: z.literal('DetachLoadBalancerFromSubnets'),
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
