import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { DiscordMessageRequestSchema } from '../components'

export const discordHandler = new Hono()
  .get(
    '/discord',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channel: Schema.String,
          message: Schema.optionalKey(Schema.String),
          base64_message: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ authorization: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/discord',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ authorization: Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DiscordMessageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
