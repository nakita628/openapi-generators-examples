import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DeletePermissionVersionResponseSchema } from '../components'

const t = initTRPC.create()

export const deletepermissionversionPermissionArnPermissionVersionRouter = t.router({
  deleteDeletepermissionversionPermissionArnPermissionVersion: t.procedure
    .input(
      type({
        permissionArn: 'string',
        permissionVersion: 'number.integer',
        'clientToken?': 'string',
      }),
    )
    .output(DeletePermissionVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
