import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const apiHandler = new Hono()
  .get(
    '/api/v1/games',
    tbValidator(
      'query',
      Type.Object({
        'seasons[]': Type.Optional(Type.String({ examples: ['2018'] })),
        'team_ids[]': Type.Optional(Type.String({ examples: ['1'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/games/32881', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/players',
    tbValidator(
      'query',
      Type.Object({ search: Type.Optional(Type.String({ examples: ['lebron'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/players/237', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/stats',
    tbValidator(
      'query',
      Type.Object({
        'season[]': Type.Optional(Type.String({ examples: ['2018'] })),
        'player_ids[]': Type.Optional(Type.String({ examples: ['237'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/teams', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/teams/1', (c) => { throw new Error('Not implemented') })
