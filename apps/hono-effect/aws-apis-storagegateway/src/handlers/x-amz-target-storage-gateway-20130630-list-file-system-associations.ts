import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ListFileSystemAssociationsInputSchema } from '../components'

export const xAmzTargetStorageGateway20130630ListFileSystemAssociationsHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.ListFileSystemAssociations',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        Limit: Schema.optionalKey(Schema.String),
        Marker: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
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
        'x-amz-target': Schema.Literal('StorageGateway_20130630.ListFileSystemAssociations'),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(ListFileSystemAssociationsInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
