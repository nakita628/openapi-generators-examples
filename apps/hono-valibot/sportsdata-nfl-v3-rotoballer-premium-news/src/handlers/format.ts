import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const formatHandler = new Hono()
  .get(
    '/:format/RotoBallerPremiumNews',
    sValidator('param', v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/RotoBallerPremiumNewsByDate/:date',
    sValidator(
      'param',
      v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), date: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/RotoBallerPremiumNewsByPlayerID/:playerid',
    sValidator(
      'param',
      v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), playerid: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/RotoBallerPremiumNewsByTeam/:team',
    sValidator(
      'param',
      v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), team: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
