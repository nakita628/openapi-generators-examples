import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { CreateContactRequestSchema } from '../components'

export const xAmzTargetAlexaForBusinessCreateContactHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.CreateContact',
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
        'x-amz-target': Schema.Literal('AlexaForBusiness.CreateContact'),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(CreateContactRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
