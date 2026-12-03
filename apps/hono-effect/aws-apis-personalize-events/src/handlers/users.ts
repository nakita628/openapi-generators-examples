import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { UserSchema } from '../components'

export const usersHandler = new Hono().post(
  '/users',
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
        datasetArn: Schema.String.check(
          Schema.isPattern(/arn:([a-z\d-]+):personalize:.*:.*:.+/),
          Schema.makeFilter((input) => [...input].length <= 256, {
            expected: 'a string of at most 256 characters',
          }),
        ).annotate({
          description:
            'The Amazon Resource Name (ARN) of the Users dataset you are adding the user or users to.',
        }),
        users: Schema.Array(UserSchema)
          .check(Schema.isMinLength(1), Schema.isMaxLength(10))
          .annotate({ description: 'A list of user data.' }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
