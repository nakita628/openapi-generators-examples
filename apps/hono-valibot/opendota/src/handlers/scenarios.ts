import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const scenariosHandler = new Hono()
  .get(
    '/scenarios/itemTimings',
    sValidator(
      'query',
      v.partial(
        v.object({
          item: v.string(),
          hero_id: v.pipe(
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
  .get(
    '/scenarios/laneRoles',
    sValidator(
      'query',
      v.partial(
        v.object({
          lane_role: v.string(),
          hero_id: v.pipe(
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
  .get(
    '/scenarios/misc',
    sValidator('query', v.partial(v.object({ scenario: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
