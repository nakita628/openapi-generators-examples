import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const formatHandler = new Hono()
  .get(
    '/:format/RotoBallerPremiumNews',
    sValidator('param', z.object({ format: z.enum(['xml', 'json']).default('xml') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/RotoBallerPremiumNewsByDate/:date',
    sValidator(
      'param',
      z.object({ format: z.enum(['xml', 'json']).default('xml'), date: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/RotoBallerPremiumNewsByPlayerID/:playerid',
    sValidator(
      'param',
      z.object({ format: z.enum(['xml', 'json']).default('xml'), playerid: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/RotoBallerPremiumNewsByTeam/:team',
    sValidator(
      'param',
      z.object({ format: z.enum(['xml', 'json']).default('xml'), team: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
