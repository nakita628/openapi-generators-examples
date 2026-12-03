import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteRemoteAccessSessionRequestSchema,
  DeleteRemoteAccessSessionResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623DeleteRemoteAccessSessionRouter = t.router({
  postXAmzTargetDeviceFarm20150623DeleteRemoteAccessSession: t.procedure
    .input(DeleteRemoteAccessSessionRequestSchema)
    .output(DeleteRemoteAccessSessionResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
