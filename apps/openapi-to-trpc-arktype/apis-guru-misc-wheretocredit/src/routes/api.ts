import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CalculateResultSchema, ItinerarySchema, ProgramSchema } from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  postApi10Calculate: t.procedure
    .input(
      type(type(ItinerarySchema).array())
        .or('null')
        .describe(
          'Collection of <code>Itinerary</code> to allow multiple frequent flyer mile or point calculations at once.',
        ),
    )
    .output(type(CalculateResultSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi10Programs: t.procedure.output(type(ProgramSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
