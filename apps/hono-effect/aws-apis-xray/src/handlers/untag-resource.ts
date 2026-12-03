import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { TagKeySchema } from '../components'

export const untagResourceHandler = new Hono().post(
  '/UntagResource',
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
        ResourceARN: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 1011, {
            expected: 'a string of at most 1011 characters',
          }),
        ).annotate({
          description: 'The Amazon Resource Number (ARN) of an X-Ray group or sampling rule.',
        }),
        TagKeys: Schema.Array(TagKeySchema)
          .check(Schema.isMinLength(0), Schema.isMaxLength(200))
          .annotate({
            description:
              'Keys for one or more tags that you want to remove from an X-Ray group or sampling rule.',
          }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
