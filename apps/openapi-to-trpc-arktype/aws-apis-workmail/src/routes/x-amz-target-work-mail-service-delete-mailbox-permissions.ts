import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteMailboxPermissionsRequestSchema,
  DeleteMailboxPermissionsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceDeleteMailboxPermissionsRouter = t.router({
  postXAmzTargetWorkMailServiceDeleteMailboxPermissions: t.procedure
    .input(DeleteMailboxPermissionsRequestSchema)
    .output(DeleteMailboxPermissionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
