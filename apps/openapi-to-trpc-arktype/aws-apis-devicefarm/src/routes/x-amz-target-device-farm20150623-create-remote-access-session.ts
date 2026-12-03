import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateRemoteAccessSessionRequestSchema,
  CreateRemoteAccessSessionResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623CreateRemoteAccessSessionRouter = t.router({
  postXAmzTargetDeviceFarm20150623CreateRemoteAccessSession: t.procedure
    .input(CreateRemoteAccessSessionRequestSchema)
    .output(CreateRemoteAccessSessionResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
