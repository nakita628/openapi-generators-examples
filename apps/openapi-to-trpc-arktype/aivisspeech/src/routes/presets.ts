import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PresetSchema } from '../components'

const t = initTRPC.create()

export const presetsRouter = t.router({
  getPresets: t.procedure.output(type(PresetSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
