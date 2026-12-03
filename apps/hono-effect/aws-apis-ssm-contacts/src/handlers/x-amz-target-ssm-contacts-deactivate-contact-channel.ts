import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { DeactivateContactChannelRequestSchema } from '../components'

export const xAmzTargetSsmContactsDeactivateContactChannelHandler = new Hono().post(
  '/#X-Amz-Target=SSMContacts.DeactivateContactChannel',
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
        'x-amz-target': Schema.Literal('SSMContacts.DeactivateContactChannel'),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(DeactivateContactChannelRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
