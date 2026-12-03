import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const validateForVoiceHandler = new Hono().post(
  '/validate_for_voice',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        number: Schema.String,
        callback: Schema.optionalKey(
          Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
