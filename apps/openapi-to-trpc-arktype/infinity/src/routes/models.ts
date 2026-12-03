import { initTRPC, TRPCError } from '@trpc/server'
import { OpenAIModelInfoSchema } from '../components'

const t = initTRPC.create()

export const modelsRouter = t.router({
  getModels: t.procedure.output(OpenAIModelInfoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
