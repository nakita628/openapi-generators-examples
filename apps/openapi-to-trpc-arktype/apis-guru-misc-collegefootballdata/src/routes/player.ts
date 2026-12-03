import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  PlayerSearchResultSchema,
  PlayerUsageSchema,
  PortalPlayerSchema,
  ReturningProductionSchema,
} from '../components'

const t = initTRPC.create()

export const playerRouter = t.router({
  getPlayerPortal: t.procedure
    .input(type({ year: 'number.integer' }))
    .output(type(PortalPlayerSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlayerReturning: t.procedure
    .input(type({ 'year?': 'number.integer >= 2014', 'team?': 'string', 'conference?': 'string' }))
    .output(type(ReturningProductionSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlayerSearch: t.procedure
    .input(
      type({
        searchTerm: 'string',
        'position?': 'string',
        'team?': 'string',
        'year?': 'number.integer >= 2001',
      }),
    )
    .output(type(PlayerSearchResultSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlayerUsage: t.procedure
    .input(
      type({
        year: 'number.integer >= 2013',
        'team?': 'string',
        'conference?': 'string',
        'position?': 'string',
        'playerId?': 'number.integer',
        'excludeGarbageTime?': 'boolean',
      }),
    )
    .output(type(PlayerUsageSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
