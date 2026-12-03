import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { XmlStringMaxLen511Schema } from '../components'

export const actionDetachLoadBalancerTargetGroupsHandler = new Hono()
  .get(
    '/#Action=DetachLoadBalancerTargetGroups',
    tbValidator(
      'query',
      Type.Object({
        AutoScalingGroupName: Type.String({ minLength: 1, maxLength: 255 }),
        TargetGroupARNs: Type.Array(XmlStringMaxLen511Schema),
        Action: Type.Literal('DetachLoadBalancerTargetGroups'),
        Version: Type.Literal('2011-01-01'),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=DetachLoadBalancerTargetGroups',
    tbValidator(
      'query',
      Type.Object({
        Action: Type.Literal('DetachLoadBalancerTargetGroups'),
        Version: Type.Literal('2011-01-01'),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
