import { initTRPC, TRPCError } from '@trpc/server'
import {
  SetLocalConsolePasswordInputSchema,
  SetLocalConsolePasswordOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630SetLocalConsolePasswordRouter = t.router({
  postXAmzTargetStorageGateway20130630SetLocalConsolePassword: t.procedure
    .input(SetLocalConsolePasswordInputSchema)
    .output(SetLocalConsolePasswordOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
