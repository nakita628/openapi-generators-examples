import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const similarityHandler = new Hono()
  .post(
    '/similarity/by_content',
    tbValidator(
      'json',
      Type.Object({
        content: Type.Optional(Type.String({ description: 'Content for searching similarity.' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/similarity/by_song',
    tbValidator(
      'query',
      Type.Object({
        song_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
