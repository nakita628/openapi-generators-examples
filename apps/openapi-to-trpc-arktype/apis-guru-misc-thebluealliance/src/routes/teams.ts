import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TeamSchema, TeamSimpleSchema } from '../components'

const t = initTRPC.create()

export const teamsRouter = t.router({
  getTeamsPageNum: t.procedure
    .input(type({ page_num: 'number.integer' }))
    .output(type(TeamSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsPageNumKeys: t.procedure
    .input(type({ page_num: 'number.integer' }))
    .output(type('string[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsPageNumSimple: t.procedure
    .input(type({ page_num: 'number.integer' }))
    .output(type(TeamSimpleSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsYearPageNum: t.procedure
    .input(type({ year: 'number.integer', page_num: 'number.integer' }))
    .output(type(TeamSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsYearPageNumKeys: t.procedure
    .input(type({ year: 'number.integer', page_num: 'number.integer' }))
    .output(type('string[]').describe('Array of Team Keys'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsYearPageNumSimple: t.procedure
    .input(type({ year: 'number.integer', page_num: 'number.integer' }))
    .output(type(TeamSimpleSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
