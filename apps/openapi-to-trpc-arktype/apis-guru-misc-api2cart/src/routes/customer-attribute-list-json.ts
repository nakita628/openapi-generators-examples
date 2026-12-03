import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ModelResponseCustomerAttributeListSchema } from '../components'

const t = initTRPC.create()

export const customerAttributeListJsonRouter = t.router({
  getCustomerAttributeListJson: t.procedure
    .input(
      type({
        'count?': 'number.integer',
        'page_cursor?': 'string',
        customer_id: 'string',
        'store_id?': 'string',
        'lang_id?': 'string',
        'params?': 'string',
        'exclude?': 'string',
        'response_fields?': 'string',
      }),
    )
    .output(ModelResponseCustomerAttributeListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
