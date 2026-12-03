import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { TagSpecificationSchema } from '../components'

export const actionAllocateHostsHandler = new Hono()
  .get(
    '/#Action=AllocateHosts',
    tbValidator(
      'query',
      Type.Object({
        AutoPlacement: Type.Optional(Type.Union([Type.Literal('on'), Type.Literal('off')])),
        AvailabilityZone: Type.String(),
        ClientToken: Type.Optional(Type.String()),
        InstanceType: Type.Optional(Type.String()),
        InstanceFamily: Type.Optional(Type.String()),
        Quantity: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        TagSpecification: Type.Optional(
          Type.Array(Type.Intersect([TagSpecificationSchema, Type.Any()])),
        ),
        HostRecovery: Type.Optional(Type.Union([Type.Literal('on'), Type.Literal('off')])),
        OutpostArn: Type.Optional(Type.String()),
        HostMaintenance: Type.Optional(Type.Union([Type.Literal('on'), Type.Literal('off')])),
        Action: Type.Literal('AllocateHosts'),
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
    '/#Action=AllocateHosts',
    tbValidator(
      'query',
      Type.Object({ Action: Type.Literal('AllocateHosts'), Version: Type.Literal('2016-11-15') }),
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
