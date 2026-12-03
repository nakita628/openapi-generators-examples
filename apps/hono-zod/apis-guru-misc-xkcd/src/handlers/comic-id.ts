import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const comicIdHandler = new Hono().get(
  '/:comicId/info.0.json',
  sValidator(
    'param',
    z.object({
      comicId: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
