import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const jobsHandler = new Hono()
  .get('/jobs/db_clock', (c) => { throw new Error('Not implemented') })
  .get(
    '/jobs/completed/count_by_tag',
    sValidator(
      'query',
      v.partial(
        v.object({
          horizon_secs: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          workspace_id: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
