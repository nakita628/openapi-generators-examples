import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const institutionHandler = new Hono().post(
  '/institution/hrfeed/upload',
  sValidator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        hrfeed: Schema.optionalKey(
          Schema.instanceOf(File).annotate({
            description: 'You can find an example in the Hr Feed section',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
