import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const draftHandler = new Hono()
  .get(
    '/draft/picks',
    sValidator(
      'query',
      v.partial(
        v.object({
          year: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          nflTeam: v.string(),
          college: v.string(),
          conference: v.string(),
          position: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/draft/positions', (c) => { throw new Error('Not implemented') })
  .get('/draft/teams', (c) => { throw new Error('Not implemented') })
