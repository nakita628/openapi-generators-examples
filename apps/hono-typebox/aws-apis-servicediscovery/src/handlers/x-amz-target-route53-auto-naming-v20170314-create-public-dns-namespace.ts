import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { CreatePublicDnsNamespaceRequestSchema } from '../components'

export const xAmzTargetRoute53AutoNamingV20170314CreatePublicDnsNamespaceHandler = new Hono().post(
  '/#X-Amz-Target=Route53AutoNaming_v20170314.CreatePublicDnsNamespace',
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
      'x-amz-target': Type.Literal('Route53AutoNaming_v20170314.CreatePublicDnsNamespace'),
    }),
  ),
  tbValidator('json', CreatePublicDnsNamespaceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
