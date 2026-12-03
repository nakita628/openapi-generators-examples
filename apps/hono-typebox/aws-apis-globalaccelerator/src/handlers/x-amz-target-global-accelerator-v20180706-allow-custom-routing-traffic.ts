import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { AllowCustomRoutingTrafficRequestSchema } from '../components'

export const xAmzTargetGlobalAcceleratorV20180706AllowCustomRoutingTrafficHandler = new Hono().post(
  '/#X-Amz-Target=GlobalAccelerator_V20180706.AllowCustomRoutingTraffic',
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
      'x-amz-target': Type.Literal('GlobalAccelerator_V20180706.AllowCustomRoutingTraffic'),
    }),
  ),
  tbValidator('json', AllowCustomRoutingTrafficRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
