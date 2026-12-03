import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetRemoteAccessSessionRequestSchema,
  GetRemoteAccessSessionResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623GetRemoteAccessSessionRouter = t.router({
  postXAmzTargetDeviceFarm20150623GetRemoteAccessSession: t.procedure
    .input(GetRemoteAccessSessionRequestSchema)
    .output(GetRemoteAccessSessionResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
