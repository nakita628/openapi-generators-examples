import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const postureFieldsHandler = new Hono().get(
  '/posture_fields',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        provider: Schema.optionalKey(
          Schema.Literals([
            'firezone',
            'intune',
            'iru',
            'defender',
            'santa',
            'sentinelone',
            'sophos',
          ]),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
