import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { AssociateEntityToThingRequestSchema } from '../components'

export const xAmzTargetIotThingsGraphFrontEndServiceAssociateEntityToThingHandler = new Hono().post(
  '/#X-Amz-Target=IotThingsGraphFrontEndService.AssociateEntityToThing',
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
        'x-amz-target': Schema.Literal('IotThingsGraphFrontEndService.AssociateEntityToThing'),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(AssociateEntityToThingRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
