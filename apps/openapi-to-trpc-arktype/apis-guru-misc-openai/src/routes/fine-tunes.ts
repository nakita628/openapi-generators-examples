import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateFineTuneRequestSchema,
  FineTuneSchema,
  ListFineTuneEventsResponseSchema,
  ListFineTunesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const fineTunesRouter = t.router({
  getFineTunes: t.procedure.output(ListFineTunesResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postFineTunes: t.procedure
    .input(CreateFineTuneRequestSchema)
    .output(FineTuneSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFineTunesFineTuneId: t.procedure
    .input(type({ fine_tune_id: 'string' }))
    .output(FineTuneSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFineTunesFineTuneIdCancel: t.procedure
    .input(type({ fine_tune_id: 'string' }))
    .output(FineTuneSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFineTunesFineTuneIdEvents: t.procedure
    .input(type({ fine_tune_id: 'string', 'stream?': 'boolean' }))
    .output(ListFineTuneEventsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
