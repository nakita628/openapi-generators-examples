import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ItemSchema } from '../components'

export const itemsHandler = new Hono().post(
  '/items',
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
            'The Amazon Resource Name (ARN) of the Items dataset you are adding the item or items to.',
        }),
        items: Schema.Array(ItemSchema)
          .check(Schema.isMinLength(1), Schema.isMaxLength(10))
          .annotate({ description: 'A list of item data.' }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
