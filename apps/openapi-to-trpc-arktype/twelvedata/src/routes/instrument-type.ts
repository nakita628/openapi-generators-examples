import { initTRPC, TRPCError } from '@trpc/server'
import { GetInstrumentType200ResponseSchema } from '../components'

const t = initTRPC.create()

export const instrumentTypeRouter = t.router({
  getInstrumentType: t.procedure.output(GetInstrumentType200ResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
