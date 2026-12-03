import { initTRPC } from '@trpc/server'
import { metastoreV1TenantServiceRouter } from './metastore-v1-tenant-service'

const t = initTRPC.create()

export const appRouter = t.router({ metastoreV1TenantService: metastoreV1TenantServiceRouter })
