import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const deletePresetHandler = new Hono().post(
  '/delete_preset',
  sValidator(
    'query',
    z.object({
      id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '削除するプリセットのプリセットID' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
