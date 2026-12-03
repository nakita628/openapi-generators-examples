import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ModifyReplicationInstanceMessageSchema } from '../components'

export const xAmzTargetAmazonDmSv20160101ModifyReplicationInstanceHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.ModifyReplicationInstance',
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
        'x-amz-target': Schema.Literal('AmazonDMSv20160101.ModifyReplicationInstance'),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(ModifyReplicationInstanceMessageSchema)),
  (c) => { throw new Error('Not implemented') },
)
