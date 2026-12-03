import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { PolicyNameSchema } from '../components'

export const actionDescribeLoadBalancerPoliciesHandler = new Hono()
  .get(
    '/#Action=DescribeLoadBalancerPolicies',
    tbValidator(
      'query',
      Type.Object({
        LoadBalancerName: Type.Optional(Type.String()),
        PolicyNames: Type.Optional(Type.Array(PolicyNameSchema)),
        Action: Type.Literal('DescribeLoadBalancerPolicies'),
        Version: Type.Literal('2012-06-01'),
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
    '/#Action=DescribeLoadBalancerPolicies',
    tbValidator(
      'query',
      Type.Object({
        Action: Type.Literal('DescribeLoadBalancerPolicies'),
        Version: Type.Literal('2012-06-01'),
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
