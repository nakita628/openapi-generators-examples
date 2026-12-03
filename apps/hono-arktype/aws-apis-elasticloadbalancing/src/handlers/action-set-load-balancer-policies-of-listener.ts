import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PolicyNameSchema } from '../components'

export const actionSetLoadBalancerPoliciesOfListenerHandler = new Hono()
  .get(
    '/#Action=SetLoadBalancerPoliciesOfListener',
    sValidator(
      'query',
      type({
        LoadBalancerName: 'string',
        LoadBalancerPort: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        PolicyNames: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(PolicyNameSchema).array(),
        ),
        Action: "'SetLoadBalancerPoliciesOfListener'",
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
    '/#Action=SetLoadBalancerPoliciesOfListener',
    sValidator(
      'query',
      type({ Action: "'SetLoadBalancerPoliciesOfListener'", Version: "'2012-06-01'" }),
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
