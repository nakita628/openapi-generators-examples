import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const attorneyHandler = new Hono()
  .get(
    '/attorney/:attorneyId',
    sValidator('param', v.object({ attorneyId: v.pipe(v.string(), v.codePoints(18)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/attorney/:attorneyId/associatedParties',
    sValidator(
      'param',
      v.object({
        attorneyId: v.pipe(
          v.pipe(v.string(), v.codePoints(18)),
          v.metadata({ examples: ['ATTYgu01be2e4de654'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          pageNumber: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
