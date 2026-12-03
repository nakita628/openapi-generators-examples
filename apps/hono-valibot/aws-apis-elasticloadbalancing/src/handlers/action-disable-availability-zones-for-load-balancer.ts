import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { AvailabilityZoneSchema } from '../components'

export const actionDisableAvailabilityZonesForLoadBalancerHandler = new Hono()
  .get(
    '/#Action=DisableAvailabilityZonesForLoadBalancer',
    sValidator(
      'query',
      v.object({
        LoadBalancerName: v.string(),
        AvailabilityZones: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(AvailabilityZoneSchema),
        ),
        Action: v.literal('DisableAvailabilityZonesForLoadBalancer'),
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
    '/#Action=DisableAvailabilityZonesForLoadBalancer',
    sValidator(
      'query',
      v.object({
        Action: v.literal('DisableAvailabilityZonesForLoadBalancer'),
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
