import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { GetContainerPolicyInputSchema } from '../components'

export const xAmzTargetMediaStore20170901GetContainerPolicyHandler = new Hono().post(
  '/#X-Amz-Target=MediaStore_20170901.GetContainerPolicy',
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
        'x-amz-target': Schema.Literal('MediaStore_20170901.GetContainerPolicy'),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(GetContainerPolicyInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
