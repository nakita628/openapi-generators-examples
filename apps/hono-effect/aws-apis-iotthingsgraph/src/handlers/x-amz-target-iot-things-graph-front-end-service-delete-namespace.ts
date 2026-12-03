import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { DeleteNamespaceRequestSchema } from '../components'

export const xAmzTargetIotThingsGraphFrontEndServiceDeleteNamespaceHandler = new Hono().post(
  '/#X-Amz-Target=IotThingsGraphFrontEndService.DeleteNamespace',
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
        'x-amz-target': Schema.Literal('IotThingsGraphFrontEndService.DeleteNamespace'),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(DeleteNamespaceRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
