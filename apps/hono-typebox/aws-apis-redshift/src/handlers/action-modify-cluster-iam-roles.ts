import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { StringSchema } from '../components'

export const actionModifyClusterIamRolesHandler = new Hono()
  .get(
    '/#Action=ModifyClusterIamRoles',
    tbValidator(
      'query',
      Type.Object({
        ClusterIdentifier: Type.String({ maxLength: 2147483647 }),
        AddIamRoles: Type.Optional(Type.Array(Type.Intersect([StringSchema, Type.Any()]))),
        RemoveIamRoles: Type.Optional(Type.Array(Type.Intersect([StringSchema, Type.Any()]))),
        DefaultIamRoleArn: Type.Optional(Type.String({ maxLength: 2147483647 })),
        Action: Type.Literal('ModifyClusterIamRoles'),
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
    '/#Action=ModifyClusterIamRoles',
    tbValidator(
      'query',
      Type.Object({
        Action: Type.Literal('ModifyClusterIamRoles'),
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
