import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const deleteJobHandler = new Hono().post(
  '/DeleteJob',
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
        jobID: Schema.String.check(
          Schema.isPattern(/^mgnjob-[0-9a-zA-Z]{17}$/),
          Schema.makeFilter((input) => [...input].length === 24, {
            expected: 'a string of 24 characters',
          }),
        ).annotate({ description: 'Request to delete Job from service by Job ID.' }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
