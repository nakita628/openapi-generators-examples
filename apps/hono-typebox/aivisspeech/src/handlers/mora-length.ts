import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { AccentPhraseSchema } from '../components'

export const moraLengthHandler = new Hono().post(
  '/mora_length',
  tbValidator(
    'query',
    Type.Object({
      speaker: Codec(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
          (value) => Number.isSafeInteger(Number(value)),
          () => 'must be a safe integer',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
      core_version: Type.Optional(
        Type.String({
          description:
            'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
        }),
      ),
    }),
  ),
  tbValidator('json', Type.Array(AccentPhraseSchema)),
  (c) => { throw new Error('Not implemented') },
)
