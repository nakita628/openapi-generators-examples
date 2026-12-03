import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TimesheetObjectSchema, TimesheetSchema, TimesheetsSchema } from '../components'

const t = initTRPC.create()

export const TimesheetsRouter = t.router({
  getTimesheets: t.procedure
    .input(type({ 'where?': 'string', 'order?': 'string', 'page?': 'number.integer' }))
    .output(TimesheetsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTimesheets: t.procedure
    .input(type(TimesheetSchema).array())
    .output(TimesheetsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTimesheetsTimesheetID: t.procedure
    .input(type({ TimesheetID: 'string.uuid' }))
    .output(TimesheetObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTimesheetsTimesheetID: t.procedure
    .input(type({ TimesheetID: 'string.uuid', body: type(TimesheetSchema).array() }))
    .output(TimesheetsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
