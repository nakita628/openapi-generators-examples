import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const businessUnitsHandler = new Hono().get(
  '/business-units/public/2026-09/business-units/user/:userId',
  sValidator('param', v.object({ userId: v.pipe(v.string(), v.metadata({ examples: [null] })) })),
  sValidator(
    'query',
    v.partial(
      v.object({
        name: v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
          ),
          v.metadata({ examples: [null] }),
        ),
        properties: v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
