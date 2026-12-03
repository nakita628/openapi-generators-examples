import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AwardSchema,
  EliminationAllianceSchema,
  EventDistrictPointsSchema,
  EventInsightsSchema,
  EventOPRsSchema,
  EventPredictionsSchema,
  EventRankingSchema,
  EventSchema,
  EventSimpleSchema,
  MatchSchema,
  MatchSimpleSchema,
  TeamEventStatusSchema,
  TeamSchema,
  TeamSimpleSchema,
} from '../components'

const t = initTRPC.create()

export const eventRouter = t.router({
  getEventEventKey: t.procedure
    .input(type({ event_key: 'string' }))
    .output(EventSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventEventKeyAlliances: t.procedure
    .input(type({ event_key: 'string' }))
    .output(type(EliminationAllianceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventEventKeyAwards: t.procedure
    .input(type({ event_key: 'string' }))
    .output(type(AwardSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventEventKeyDistrictPoints: t.procedure
    .input(type({ event_key: 'string' }))
    .output(EventDistrictPointsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventEventKeyInsights: t.procedure
    .input(type({ event_key: 'string' }))
    .output(EventInsightsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventEventKeyMatches: t.procedure
    .input(type({ event_key: 'string' }))
    .output(type(MatchSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventEventKeyMatchesKeys: t.procedure
    .input(type({ event_key: 'string' }))
    .output(type('string[]').describe('Array of Match Keys'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventEventKeyMatchesSimple: t.procedure
    .input(type({ event_key: 'string' }))
    .output(type(MatchSimpleSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventEventKeyMatchesTimeseries: t.procedure
    .input(type({ event_key: 'string' }))
    .output(type(type('string').describe('Match Key')).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventEventKeyOprs: t.procedure
    .input(type({ event_key: 'string' }))
    .output(EventOPRsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventEventKeyPredictions: t.procedure
    .input(type({ event_key: 'string' }))
    .output(EventPredictionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventEventKeyRankings: t.procedure
    .input(type({ event_key: 'string' }))
    .output(EventRankingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventEventKeySimple: t.procedure
    .input(type({ event_key: 'string' }))
    .output(EventSimpleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventEventKeyTeams: t.procedure
    .input(type({ event_key: 'string' }))
    .output(type(TeamSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventEventKeyTeamsKeys: t.procedure
    .input(type({ event_key: 'string' }))
    .output(type('string[]').describe('Array of Team Keys'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventEventKeyTeamsSimple: t.procedure
    .input(type({ event_key: 'string' }))
    .output(type(TeamSimpleSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventEventKeyTeamsStatuses: t.procedure
    .input(type({ event_key: 'string' }))
    .output(
      type({ '[string]': TeamEventStatusSchema }).describe(
        'A key-value pair of `Team_Event_Status` objects with the event key as the key.',
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
