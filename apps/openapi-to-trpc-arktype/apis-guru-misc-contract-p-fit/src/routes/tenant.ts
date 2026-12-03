import { initTRPC, TRPCError } from '@trpc/server'
import { TenantModelGetSchema, TenantModelPatchSchema } from '../components'

const t = initTRPC.create()

export const tenantRouter = t.router({
  deleteTenant: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchTenantActivate: t.procedure
    .input(TenantModelPatchSchema)
    .output(TenantModelGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
