import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { EntryInfoResponseSchema, InfoResponseSchema } from '../components'

const t = initTRPC.create()

export const infoRouter = t.router({
  getInfo: t.procedure.output(InfoResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getInfoEntry: t.procedure
    .input(type({ entry: 'string' }))
    .output(EntryInfoResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
