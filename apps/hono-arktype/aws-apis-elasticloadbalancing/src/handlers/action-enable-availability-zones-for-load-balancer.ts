import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { AvailabilityZoneSchema } from '../components'

export const actionEnableAvailabilityZonesForLoadBalancerHandler = new Hono()
  .get(
    '/#Action=EnableAvailabilityZonesForLoadBalancer',
    sValidator(
      'query',
      type({
        LoadBalancerName: 'string',
        AvailabilityZones: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(AvailabilityZoneSchema).array(),
        ),
        Action: "'EnableAvailabilityZonesForLoadBalancer'",
        Version: "'2012-06-01'",
      }),
    ),
    sValidator(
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
    '/#Action=EnableAvailabilityZonesForLoadBalancer',
    sValidator(
      'query',
      type({ Action: "'EnableAvailabilityZonesForLoadBalancer'", Version: "'2012-06-01'" }),
    ),
    sValidator(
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
