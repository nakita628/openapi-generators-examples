import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { WeekSchema } from '../components'

const t = initTRPC.create()

export const calendarRouter = t.router({
  getCalendar: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ year: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(WeekSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
