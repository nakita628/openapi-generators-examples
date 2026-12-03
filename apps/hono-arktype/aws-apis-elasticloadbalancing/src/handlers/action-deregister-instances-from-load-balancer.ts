import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { InstanceSchema } from '../components'

export const actionDeregisterInstancesFromLoadBalancerHandler = new Hono()
  .get(
    '/#Action=DeregisterInstancesFromLoadBalancer',
    sValidator(
      'query',
      type({
        LoadBalancerName: 'string',
        Instances: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(InstanceSchema).array(),
        ),
        Action: "'DeregisterInstancesFromLoadBalancer'",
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
    '/#Action=DeregisterInstancesFromLoadBalancer',
    sValidator(
      'query',
      type({ Action: "'DeregisterInstancesFromLoadBalancer'", Version: "'2012-06-01'" }),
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
