import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const removeSourceServerActionHandler = new Hono().post(
  '/RemoveSourceServerAction',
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
        actionID: Schema.String.check(
          Schema.isPattern(/[0-9a-zA-Z]$/),
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 64, {
            expected: 'a string of at most 64 characters',
          }),
        ).annotate({ description: 'Source server post migration custom action ID to remove.' }),
        sourceServerID: Schema.String.check(
          Schema.isPattern(/^s-[0-9a-zA-Z]{17}$/),
          Schema.makeFilter((input) => [...input].length === 19, {
            expected: 'a string of 19 characters',
          }),
        ).annotate({
          description: 'Source server ID of the post migration custom action to remove.',
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
