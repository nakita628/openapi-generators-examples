import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ExtensionSchema } from '../components'

const t = initTRPC.create()

export const userExtensionsRouter = t.router({
  getUserExtensions: t.procedure.output(type(ExtensionSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
