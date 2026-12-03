import { initTRPC, TRPCError } from '@trpc/server'
import {
  StartSupportDataExportRequestSchema,
  StartSupportDataExportResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetMarketplaceCommerceAnalytics20150701StartSupportDataExportRouter = t.router({
  postXAmzTargetMarketplaceCommerceAnalytics20150701StartSupportDataExport: t.procedure
    .input(StartSupportDataExportRequestSchema)
    .output(StartSupportDataExportResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
