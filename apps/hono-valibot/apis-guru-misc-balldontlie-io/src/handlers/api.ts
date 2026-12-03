import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const apiHandler = new Hono()
  .get(
    '/api/v1/games',
    sValidator(
      'query',
      v.partial(
        v.object({
          'seasons[]': v.pipe(v.string(), v.metadata({ examples: ['2018'] })),
          'team_ids[]': v.pipe(v.string(), v.metadata({ examples: ['1'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/games/32881', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/players',
    sValidator(
      'query',
      v.partial(v.object({ search: v.pipe(v.string(), v.metadata({ examples: ['lebron'] })) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/players/237', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/stats',
    sValidator(
      'query',
      v.partial(
        v.object({
          'season[]': v.pipe(v.string(), v.metadata({ examples: ['2018'] })),
          'player_ids[]': v.pipe(v.string(), v.metadata({ examples: ['237'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/teams', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/teams/1', (c) => { throw new Error('Not implemented') })
