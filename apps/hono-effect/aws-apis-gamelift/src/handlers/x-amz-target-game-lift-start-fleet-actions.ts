import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { StartFleetActionsInputSchema } from '../components'

export const xAmzTargetGameLiftStartFleetActionsHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.StartFleetActions',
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
        'x-amz-target': Schema.Literal('GameLift.StartFleetActions'),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(StartFleetActionsInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
