import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { AcceleratorTypeNameSchema } from '../components'

export const describeAcceleratorOfferingsHandler = new Hono().post(
  '/describe-accelerator-offerings',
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
      }),
    ),
  ),
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        locationType: Schema.Literals([
          'region',
          'availability-zone',
          'availability-zone-id',
        ]).annotate({
          description:
            ' The location type that you want to describe accelerator type offerings for. It can assume the following values: region: will return the accelerator type offering at the regional level. availability-zone: will return the accelerator type offering at the availability zone level. availability-zone-id: will return the accelerator type offering at the availability zone level returning the availability zone id. ',
        }),
        acceleratorTypes: Schema.optionalKey(
          Schema.Array(AcceleratorTypeNameSchema)
            .check(Schema.isMinLength(0), Schema.isMaxLength(100))
            .annotate({ description: ' The list of accelerator types to describe. ' }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
