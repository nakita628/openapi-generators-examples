import { initTRPC, TRPCError } from '@trpc/server'
import { PermissionSchema } from '../components'

const t = initTRPC.create()

export const permissionsRouter = t.router({
  postPermissions: t.procedure
    .input(PermissionSchema)
    .output(PermissionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePermissions: t.procedure.input(PermissionSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
