import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { DedicatedHostIdSchema } from '../components'

export const actionModifyHostsHandler = new Hono()
  .get(
    '/#Action=ModifyHosts',
    tbValidator(
      'query',
      Type.Object({
        AutoPlacement: Type.Optional(Type.Union([Type.Literal('on'), Type.Literal('off')])),
        HostId: Type.Array(Type.Intersect([DedicatedHostIdSchema, Type.Any()])),
        HostRecovery: Type.Optional(Type.Union([Type.Literal('on'), Type.Literal('off')])),
        InstanceType: Type.Optional(Type.String()),
        InstanceFamily: Type.Optional(Type.String()),
        HostMaintenance: Type.Optional(Type.Union([Type.Literal('on'), Type.Literal('off')])),
        Action: Type.Literal('ModifyHosts'),
        Version: Type.Literal('2016-11-15'),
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
    '/#Action=ModifyHosts',
    tbValidator(
      'query',
      Type.Object({ Action: Type.Literal('ModifyHosts'), Version: Type.Literal('2016-11-15') }),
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
