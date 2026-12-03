import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const getStreamSessionHandler = new Hono().post(
  '/GetStreamSession',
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
        channelArn: Schema.String.check(
          Schema.isPattern(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:channel\/[a-zA-Z0-9-]+$/),
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 128, {
            expected: 'a string of at most 128 characters',
          }),
        ).annotate({ description: 'ARN of the channel resource' }),
        streamId: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^st-[a-zA-Z0-9]+$/),
            Schema.makeFilter((input) => [...input].length === 26, {
              expected: 'a string of 26 characters',
            }),
          ).annotate({
            description:
              'Unique identifier for a live or previously live stream in the specified channel. If no <code>streamId</code> is provided, this returns the most recent stream session for the channel, if it exists.',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
