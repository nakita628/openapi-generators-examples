import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { InstanceSchema } from '../components'

export const actionDeregisterInstancesFromLoadBalancerHandler = new Hono()
  .get(
    '/#Action=DeregisterInstancesFromLoadBalancer',
    sValidator(
      'query',
      v.object({
        LoadBalancerName: v.string(),
        Instances: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(InstanceSchema),
        ),
        Action: v.literal('DeregisterInstancesFromLoadBalancer'),
        Version: v.literal('2012-06-01'),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=DeregisterInstancesFromLoadBalancer',
    sValidator(
      'query',
      v.object({
        Action: v.literal('DeregisterInstancesFromLoadBalancer'),
        Version: v.literal('2012-06-01'),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
