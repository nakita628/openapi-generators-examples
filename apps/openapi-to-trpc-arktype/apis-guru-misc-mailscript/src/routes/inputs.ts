import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetAllInputsResponseSchema } from '../components'

const t = initTRPC.create()

export const inputsRouter = t.router({
  getInputs: t.procedure
    .input(type({ 'name?': 'string' }))
    .output(GetAllInputsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
