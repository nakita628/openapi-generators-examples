import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  PayRunCalendarObjectSchema,
  PayRunCalendarSchema,
  PayRunCalendarsSchema,
} from '../components'

const t = initTRPC.create()

export const PayRunCalendarsRouter = t.router({
  getPayRunCalendars: t.procedure
    .input(type({ 'page?': 'number.integer' }))
    .output(PayRunCalendarsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPayRunCalendars: t.procedure
    .input(PayRunCalendarSchema)
    .output(PayRunCalendarObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPayRunCalendarsPayRunCalendarID: t.procedure
    .input(type({ PayRunCalendarID: 'string.uuid' }))
    .output(PayRunCalendarObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
