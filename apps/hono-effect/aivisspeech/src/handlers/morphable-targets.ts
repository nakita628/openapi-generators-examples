import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const morphableTargetsHandler = new Hono().post(
  '/morphable_targets',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        core_version: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
          }),
        ),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt())))),
  (c) => { throw new Error('Not implemented') },
)
