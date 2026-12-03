import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const apiHandler = new Hono()
  .get(
    '/api/v1/games',
    sValidator('query', type({ 'seasons[]?': 'string', 'team_ids[]?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/games/32881', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/players', sValidator('query', type({ 'search?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/api/v1/players/237', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/stats',
    sValidator('query', type({ 'season[]?': 'string', 'player_ids[]?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/teams', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/teams/1', (c) => { throw new Error('Not implemented') })
