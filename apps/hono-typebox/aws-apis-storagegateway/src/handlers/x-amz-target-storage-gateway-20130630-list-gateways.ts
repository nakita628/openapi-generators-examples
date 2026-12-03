import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ListGatewaysInputSchema } from '../components'

export const xAmzTargetStorageGateway20130630ListGatewaysHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.ListGateways',
  tbValidator(
    'query',
    Type.Object({ Limit: Type.Optional(Type.String()), Marker: Type.Optional(Type.String()) }),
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
      'x-amz-target': Type.Literal('StorageGateway_20130630.ListGateways'),
    }),
  ),
  tbValidator('json', ListGatewaysInputSchema),
  (c) => { throw new Error('Not implemented') },
)
