import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const apiHandler = new Hono()
  .get(
    '/api/v1/games',
    sValidator(
      'query',
      z.object({
        'seasons[]': z
          .string()
          .meta({ examples: ['2018'] })
          .exactOptional(),
        'team_ids[]': z
          .string()
          .meta({ examples: ['1'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/games/32881', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/players',
    sValidator(
      'query',
      z.object({
        search: z
          .string()
          .meta({ examples: ['lebron'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/players/237', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/stats',
    sValidator(
      'query',
      z.object({
        'season[]': z
          .string()
          .meta({ examples: ['2018'] })
          .exactOptional(),
        'player_ids[]': z
          .string()
          .meta({ examples: ['237'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/teams', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/teams/1', (c) => { throw new Error('Not implemented') })
