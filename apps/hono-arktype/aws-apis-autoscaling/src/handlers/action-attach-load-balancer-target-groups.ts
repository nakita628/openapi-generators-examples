import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { XmlStringMaxLen511Schema } from '../components'

export const actionAttachLoadBalancerTargetGroupsHandler = new Hono()
  .get(
    '/#Action=AttachLoadBalancerTargetGroups',
    sValidator(
      'query',
      type({
        AutoScalingGroupName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        TargetGroupARNs: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(XmlStringMaxLen511Schema).array(),
        ),
        Action: "'AttachLoadBalancerTargetGroups'",
        Version: "'2011-01-01'",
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
    '/#Action=AttachLoadBalancerTargetGroups',
    sValidator(
      'query',
      type({ Action: "'AttachLoadBalancerTargetGroups'", Version: "'2011-01-01'" }),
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
