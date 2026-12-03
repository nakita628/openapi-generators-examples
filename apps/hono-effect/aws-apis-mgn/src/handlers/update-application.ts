import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const updateApplicationHandler = new Hono().post(
  '/UpdateApplication',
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
        applicationID: Schema.String.check(
          Schema.isPattern(/^app-[0-9a-zA-Z]{17}$/),
          Schema.makeFilter((input) => [...input].length === 21, {
            expected: 'a string of 21 characters',
          }),
        ).annotate({ description: 'Application ID.' }),
        description: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^[^\x00]*$/),
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 600, {
              expected: 'a string of at most 600 characters',
            }),
          ).annotate({ description: 'Application description.' }),
        ),
        name: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^[^\s\x00]( *[^\s\x00])*$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ description: 'Application name.' }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
