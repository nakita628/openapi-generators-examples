import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CalendarSchema } from '../components'

const t = initTRPC.create()

export const calendarsRouter = t.router({
  getCalendars: t.procedure
    .input(type({ 'all?': 'boolean', 'userId?': 'number.integer' }))
    .output(type(CalendarSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCalendars: t.procedure
    .input(CalendarSchema)
    .output(CalendarSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCalendarsId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'attributes?': type({}),
        'data?': type('string').describe('base64 encoded in iCalendar format'),
        'name?': 'string',
      }),
    )
    .output(CalendarSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCalendarsId: t.procedure.input(type({ id: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
