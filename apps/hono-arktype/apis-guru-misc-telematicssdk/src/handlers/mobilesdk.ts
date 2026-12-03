import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const mobilesdkHandler = new Hono().get(
  '/mobilesdk/stage/track/get_track/v1',
  sValidator('query', type({ 'trackToken?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
