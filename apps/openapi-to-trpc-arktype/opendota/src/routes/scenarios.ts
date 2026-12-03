import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ScenarioItemTimingsResponseSchema,
  ScenarioLaneRolesResponseSchema,
  ScenarioMiscResponseSchema,
} from '../components'

const t = initTRPC.create()

export const scenariosRouter = t.router({
  getScenariosItemTimings: t.procedure
    .input(type({ 'item?': 'string', 'hero_id?': 'number.integer' }))
    .output(type(ScenarioItemTimingsResponseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScenariosLaneRoles: t.procedure
    .input(type({ 'lane_role?': 'string', 'hero_id?': 'number.integer' }))
    .output(type(ScenarioLaneRolesResponseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScenariosMisc: t.procedure
    .input(type({ 'scenario?': 'string' }))
    .output(type(ScenarioMiscResponseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
