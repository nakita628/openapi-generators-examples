import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const singersHandler = new Hono().get(
  '/singers',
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
  (c) => { throw new Error('Not implemented') },
)
