import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const nestedTestHandler = new Hono().put(
  '/nestedTest',
  sValidator(
    'json',
    z.object({
      foo: z.string().exactOptional(),
      arr: z
        .array(z.array(z.array(z.array(z.array(z.array(z.array(z.array(z.array(z.string())))))))))
        .exactOptional(),
      obj: z
        .object({
          ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff:
            z
              .object({
                fooa: z
                  .object({
                    'foob:': z.object({ fooc: z.string().exactOptional() }).exactOptional(),
                  })
                  .exactOptional(),
              })
              .exactOptional(),
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
