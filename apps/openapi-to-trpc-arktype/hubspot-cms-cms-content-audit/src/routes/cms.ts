import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CmsAuditLoggingExportSettingsSchema,
  CollectionResponsePublicAuditLogSchema,
} from '../components'

const t = initTRPC.create()

export const cmsRouter = t.router({
  getCmsAuditLogs202609: t.procedure
    .input(
      type({
        'after?': 'string',
        'before?': 'string',
        'eventType?': 'string[]',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'objectId?': 'string[]',
        'objectType?': 'string[]',
        'sort?': 'string[]',
        'userId?': 'string[]',
      }),
    )
    .output(CollectionResponsePublicAuditLogSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsAuditLogs202609Export: t.procedure
    .input(CmsAuditLoggingExportSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
