import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ListTablesInputSchema } from '../components'

export const xAmzTargetDynamoDb20120810ListTablesHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDB_20120810.ListTables',
  tbValidator(
    'query',
    Type.Object({
      Limit: Type.Optional(Type.String()),
      ExclusiveStartTableName: Type.Optional(Type.String()),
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
      'x-amz-target': Type.Literal('DynamoDB_20120810.ListTables'),
    }),
  ),
  tbValidator('json', ListTablesInputSchema),
  (c) => { throw new Error('Not implemented') },
)
