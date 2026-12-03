import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { DeleteCapacityReservationInputSchema } from '../components'

export const xAmzTargetAmazonAthenaDeleteCapacityReservationHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.DeleteCapacityReservation',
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
        'x-amz-target': Schema.Literal('AmazonAthena.DeleteCapacityReservation'),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(DeleteCapacityReservationInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
