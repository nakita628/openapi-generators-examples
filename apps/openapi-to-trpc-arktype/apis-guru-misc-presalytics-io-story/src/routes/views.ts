import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ViewSchema } from '../components'

const t = initTRPC.create()

export const viewsRouter = t.router({
  getViewsViewId: t.procedure
    .input(type({ view_id: 'string.uuid' }))
    .output(ViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteViewsViewId: t.procedure.input(type({ view_id: 'string.uuid' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
