import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const syncDeploymentJobHandler = new Hono().post(
  '/syncDeploymentJob',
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
        clientRequestToken: Schema.String.check(
          Schema.isPattern(/[a-zA-Z0-9_\-=]*/),
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 64, {
            expected: 'a string of at most 64 characters',
          }),
        ).annotate({
          description:
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        }),
        fleet: Schema.String.check(
          Schema.isPattern(/arn:.*/),
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 1224, {
            expected: 'a string of at most 1224 characters',
          }),
        ).annotate({ description: 'The target fleet for the synchronization.' }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
