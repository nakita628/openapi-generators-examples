import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { TagSchema } from '../components'

export const actionCreateHsmConfigurationHandler = new Hono()
  .get(
    '/#Action=CreateHsmConfiguration',
    tbValidator(
      'query',
      Type.Object({
        HsmConfigurationIdentifier: Type.String({ maxLength: 2147483647 }),
        Description: Type.String({ maxLength: 2147483647 }),
        HsmIpAddress: Type.String({ maxLength: 2147483647 }),
        HsmPartitionName: Type.String({ maxLength: 2147483647 }),
        HsmPartitionPassword: Type.String({ maxLength: 2147483647 }),
        HsmServerPublicCertificate: Type.String({ maxLength: 2147483647 }),
        Tags: Type.Optional(Type.Array(Type.Intersect([TagSchema, Type.Any()]))),
        Action: Type.Literal('CreateHsmConfiguration'),
        Version: Type.Literal('2012-12-01'),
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
    '/#Action=CreateHsmConfiguration',
    tbValidator(
      'query',
      Type.Object({
        Action: Type.Literal('CreateHsmConfiguration'),
        Version: Type.Literal('2012-12-01'),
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
