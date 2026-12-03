import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetRelationalDatabaseMasterUserPasswordRequestSchema,
  GetRelationalDatabaseMasterUserPasswordResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetRelationalDatabaseMasterUserPasswordRouter = t.router({
  postXAmzTargetLightsail20161128GetRelationalDatabaseMasterUserPassword: t.procedure
    .input(GetRelationalDatabaseMasterUserPasswordRequestSchema)
    .output(GetRelationalDatabaseMasterUserPasswordResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
