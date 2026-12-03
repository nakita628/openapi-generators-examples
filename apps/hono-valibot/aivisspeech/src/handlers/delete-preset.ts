import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const deletePresetHandler = new Hono().post(
  '/delete_preset',
  sValidator(
    'query',
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('削除するプリセットのプリセットID'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
