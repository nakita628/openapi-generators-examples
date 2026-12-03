import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const callsEndHandler = new Hono().post(
  '/calls.end',
  sValidator('header', z.object({ token: z.string() })),
  sValidator(
    'form',
    z.object({
      duration: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'Call duration in seconds' })
        .exactOptional(),
      id: z
        .string()
        .meta({
          description:
            '`id` returned when registering the call using the [`calls.add`](/methods/calls.add) method.',
        }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
