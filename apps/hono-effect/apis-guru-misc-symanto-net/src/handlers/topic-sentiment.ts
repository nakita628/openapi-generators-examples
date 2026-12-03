import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { PostRequestSchema } from '../components'

export const topicSentimentHandler = new Hono().post(
  '/topic-sentiment',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        domain: Schema.optionalKey(Schema.Literals(['Ecom', 'Employee', 'Hotel', 'Restaurant'])),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(PostRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
