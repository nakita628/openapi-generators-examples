import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ActionNotificationExportEntitySchema } from '../components'

const t = initTRPC.create()

export const actionNotificationExportsRouter = t.router({
  postActionNotificationExports: t.procedure
    .output(ActionNotificationExportEntitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionNotificationExportsId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(ActionNotificationExportEntitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
