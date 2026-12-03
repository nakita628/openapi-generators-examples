import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DistrictRankingSchema,
  EventSchema,
  EventSimpleSchema,
  TeamSchema,
  TeamSimpleSchema,
} from '../components'

const t = initTRPC.create()

export const districtRouter = t.router({
  getDistrictDistrictKeyEvents: t.procedure
    .input(type({ district_key: 'string' }))
    .output(type(EventSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDistrictDistrictKeyEventsKeys: t.procedure
    .input(type({ district_key: 'string' }))
    .output(type('string[]').describe('Array of Event Keys'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDistrictDistrictKeyEventsSimple: t.procedure
    .input(type({ district_key: 'string' }))
    .output(type(EventSimpleSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDistrictDistrictKeyRankings: t.procedure
    .input(type({ district_key: 'string' }))
    .output(type(DistrictRankingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDistrictDistrictKeyTeams: t.procedure
    .input(type({ district_key: 'string' }))
    .output(type(TeamSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDistrictDistrictKeyTeamsKeys: t.procedure
    .input(type({ district_key: 'string' }))
    .output(type('string[]').describe('Array of Team Keys'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDistrictDistrictKeyTeamsSimple: t.procedure
    .input(type({ district_key: 'string' }))
    .output(type(TeamSimpleSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
