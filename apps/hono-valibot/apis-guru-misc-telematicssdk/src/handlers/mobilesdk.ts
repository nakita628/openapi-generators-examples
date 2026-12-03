import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const mobilesdkHandler = new Hono().get(
  '/mobilesdk/stage/track/get_track/v1',
  sValidator(
    'query',
    v.partial(v.object({ trackToken: v.pipe(v.string(), v.metadata({ examples: [''] })) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
