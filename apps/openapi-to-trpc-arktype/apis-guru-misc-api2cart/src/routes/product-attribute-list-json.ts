import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ModelResponseProductAttributeListSchema } from '../components'

const t = initTRPC.create()

export const productAttributeListJsonRouter = t.router({
  getProductAttributeListJson: t.procedure
    .input(
      type({
        product_id: 'string',
        'attribute_id?': 'string',
        'variant_id?': 'string',
        'page_cursor?': 'string',
        'start?': 'number.integer',
        'count?': 'number.integer',
        'attribute_group_id?': 'string',
        'set_name?': 'string',
        'lang_id?': 'string',
        'store_id?': 'string',
        'sort_by?': 'string',
        'sort_direction?': 'string',
        'params?': 'string',
        'response_fields?': 'string',
        'exclude?': 'string',
      }),
    )
    .output(ModelResponseProductAttributeListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
