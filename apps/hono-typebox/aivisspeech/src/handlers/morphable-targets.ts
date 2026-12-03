import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const morphableTargetsHandler = new Hono().post(
  '/morphable_targets',
  tbValidator(
    'query',
    Type.Object({
      core_version: Type.Optional(
        Type.String({
          description:
            'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
        }),
      ),
    }),
  ),
  tbValidator('json', Type.Array(Type.Integer())),
  (c) => { throw new Error('Not implemented') },
)
