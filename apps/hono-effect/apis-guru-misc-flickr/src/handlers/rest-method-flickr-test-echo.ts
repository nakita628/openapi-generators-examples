import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const restMethodFlickrTestEchoHandler = new Hono().get(
  '/rest?method=flickr.test.echo',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({ api_key: Schema.String, echo: Schema.optionalKey(Schema.String) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
