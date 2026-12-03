import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { InstanceSchema } from '../components'

export const actionDeregisterInstancesFromLoadBalancerHandler = new Hono()
  .get(
    '/#Action=DeregisterInstancesFromLoadBalancer',
    sValidator(
      'query',
      z.object({
        LoadBalancerName: z.string(),
        Instances: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(InstanceSchema),
        ),
        Action: z.literal('DeregisterInstancesFromLoadBalancer'),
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
    '/#Action=DeregisterInstancesFromLoadBalancer',
    sValidator(
      'query',
      z.object({
        Action: z.literal('DeregisterInstancesFromLoadBalancer'),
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
