import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PayrollCalendarSchema, PayrollCalendarsSchema } from '../components'

const t = initTRPC.create()

export const PayrollCalendarsRouter = t.router({
  getPayrollCalendars: t.procedure
    .input(type({ 'where?': 'string', 'order?': 'string', 'page?': 'number.integer' }))
    .output(PayrollCalendarsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPayrollCalendars: t.procedure
    .input(type(PayrollCalendarSchema).array())
    .output(PayrollCalendarsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPayrollCalendarsPayrollCalendarID: t.procedure
    .input(type({ PayrollCalendarID: 'string.uuid' }))
    .output(PayrollCalendarsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
