import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AuthSchema } from '../components'

const t = initTRPC.create()

export const authInfoRouter = t.router({
  postAuthInfo: t.procedure.output(type({ 'data?': AuthSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
