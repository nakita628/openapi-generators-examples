import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const shortenLinkHandler = new Hono().post(
  '/ShortenLink',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        source: Schema.String.annotate({ description: 'String variable or text value' }),
      }).annotate({
        jsonSchemaExamples: [
          { source: 'http://www.somewebsite.com/path1/path2?query1=value&query2=value' },
        ],
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
