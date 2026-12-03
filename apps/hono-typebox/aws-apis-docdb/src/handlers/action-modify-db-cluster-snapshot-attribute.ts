import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { StringSchema } from '../components'

export const actionModifyDbClusterSnapshotAttributeHandler = new Hono()
  .get(
    '/#Action=ModifyDBClusterSnapshotAttribute',
    tbValidator(
      'query',
      Type.Object({
        DBClusterSnapshotIdentifier: Type.String(),
        AttributeName: Type.String(),
        ValuesToAdd: Type.Optional(Type.Array(Type.Intersect([StringSchema, Type.Any()]))),
        ValuesToRemove: Type.Optional(Type.Array(Type.Intersect([StringSchema, Type.Any()]))),
        Action: Type.Literal('ModifyDBClusterSnapshotAttribute'),
        Version: Type.Literal('2014-10-31'),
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
    '/#Action=ModifyDBClusterSnapshotAttribute',
    tbValidator(
      'query',
      Type.Object({
        Action: Type.Literal('ModifyDBClusterSnapshotAttribute'),
        Version: Type.Literal('2014-10-31'),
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
