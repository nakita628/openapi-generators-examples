import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ModelResponseCustomerGroupListSchema } from '../components'

const t = initTRPC.create()

export const customerGroupListJsonRouter = t.router({
  getCustomerGroupListJson: t.procedure
    .input(
      type({
        'page_cursor?': 'string',
        'start?': 'number.integer',
        'count?': 'number.integer',
        'store_id?': 'string',
        'lang_id?': 'string',
        'group_ids?': 'string',
        'params?': 'string',
        'exclude?': 'string',
        'response_fields?': 'string',
      }),
    )
    .output(ModelResponseCustomerGroupListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
