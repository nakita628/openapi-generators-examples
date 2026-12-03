import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DateTimeJsonResponseSchema, ListJsonResponseSchema } from '../components'

const t = initTRPC.create()

export const timezoneRouter = t.router({
  getTimezone: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getTimezoneArea: t.procedure
    .input(type({ area: 'string' }))
    .output(ListJsonResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTimezoneAreaTxt: t.procedure.input(type({ area: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getTimezoneAreaLocation: t.procedure
    .input(type({ area: 'string', location: 'string' }))
    .output(DateTimeJsonResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTimezoneAreaLocationTxt: t.procedure
    .input(type({ area: 'string', location: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTimezoneAreaLocationRegion: t.procedure
    .input(type({ area: 'string', location: 'string', region: 'string' }))
    .output(DateTimeJsonResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTimezoneAreaLocationRegionTxt: t.procedure
    .input(type({ area: 'string', location: 'string', region: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
