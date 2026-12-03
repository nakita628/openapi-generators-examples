import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DeletePermissionResponseSchema } from '../components'

const t = initTRPC.create()

export const deletepermissionPermissionArnRouter = t.router({
  deleteDeletepermissionPermissionArn: t.procedure
    .input(type({ permissionArn: 'string', 'clientToken?': 'string' }))
    .output(DeletePermissionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
