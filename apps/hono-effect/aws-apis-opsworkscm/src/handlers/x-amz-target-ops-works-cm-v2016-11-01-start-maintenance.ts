import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { StartMaintenanceRequestSchema } from '../components'

export const xAmzTargetOpsWorksCmV20161101StartMaintenanceHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorksCM_V2016_11_01.StartMaintenance',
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
        'x-amz-target': Schema.Literal('OpsWorksCM_V2016_11_01.StartMaintenance'),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(StartMaintenanceRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
