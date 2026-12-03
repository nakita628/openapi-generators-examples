import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DagWarningCollectionSchema } from '../components'

const t = initTRPC.create()

export const dagWarningsRouter = t.router({
  getDagWarnings: t.procedure
    .input(
      type({
        'dag_id?': 'string',
        'warning_type?': 'string',
        'limit?': 'number.integer',
        'offset?': 'number.integer >= 0',
        'order_by?': 'string',
      }),
    )
    .output(DagWarningCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
