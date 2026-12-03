import { initTRPC, TRPCError } from '@trpc/server'
import {
  DisconnectCustomKeyStoreRequestSchema,
  DisconnectCustomKeyStoreResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetTrentServiceDisconnectCustomKeyStoreRouter = t.router({
  postXAmzTargetTrentServiceDisconnectCustomKeyStore: t.procedure
    .input(DisconnectCustomKeyStoreRequestSchema)
    .output(DisconnectCustomKeyStoreResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
