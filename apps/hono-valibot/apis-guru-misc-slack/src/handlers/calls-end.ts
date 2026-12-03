import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const callsEndHandler = new Hono().post(
  '/calls.end',
  sValidator('header', v.object({ token: v.string() })),
  sValidator(
    'form',
    v.object({
      duration: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description('Call duration in seconds'),
        ),
      ),
      id: v.pipe(
        v.string(),
        v.description(
          '`id` returned when registering the call using the [`calls.add`](/methods/calls.add) method.',
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
