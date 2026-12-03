import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { InstanceSchema } from '../components'

export const actionRegisterInstancesWithLoadBalancerHandler = new Hono()
  .get(
    '/#Action=RegisterInstancesWithLoadBalancer',
    tbValidator(
      'query',
      Type.Object({
        LoadBalancerName: Type.String(),
        Instances: Type.Array(InstanceSchema),
        Action: Type.Literal('RegisterInstancesWithLoadBalancer'),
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
    '/#Action=RegisterInstancesWithLoadBalancer',
    tbValidator(
      'query',
      Type.Object({
        Action: Type.Literal('RegisterInstancesWithLoadBalancer'),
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
