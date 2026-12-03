import { initTRPC, TRPCError } from '@trpc/server'
import {
  MetastoreV1DeleteTenantRequestSchema,
  MetastoreV1DeleteTenantResponseSchema,
  MetastoreV1GetTenantRequestSchema,
  MetastoreV1GetTenantResponseSchema,
  MetastoreV1GetTenantsRequestSchema,
  MetastoreV1GetTenantsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const metastoreV1TenantServiceRouter = t.router({
  postMetastoreV1TenantServiceDeleteTenant: t.procedure
    .input(MetastoreV1DeleteTenantRequestSchema)
    .output(MetastoreV1DeleteTenantResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMetastoreV1TenantServiceGetTenant: t.procedure
    .input(MetastoreV1GetTenantRequestSchema)
    .output(MetastoreV1GetTenantResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMetastoreV1TenantServiceGetTenants: t.procedure
    .input(MetastoreV1GetTenantsRequestSchema)
    .output(MetastoreV1GetTenantsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
