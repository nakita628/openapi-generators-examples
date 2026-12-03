import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { UpdateVTLDeviceTypeInputSchema } from '../components'

export const xAmzTargetStorageGateway20130630UpdateVtlDeviceTypeHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.UpdateVTLDeviceType',
  sValidator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        'x-amz-target': Schema.Literal('StorageGateway_20130630.UpdateVTLDeviceType'),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(UpdateVTLDeviceTypeInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
