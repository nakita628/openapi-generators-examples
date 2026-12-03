import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const formHandler = new Hono().put(
  '/form/primitive',
  sValidator(
    'form',
    z.object({
      primitive: z.string().exactOptional(),
      array: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      object: z
        .object({ foo: z.string().exactOptional(), bar: z.string().exactOptional() })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
