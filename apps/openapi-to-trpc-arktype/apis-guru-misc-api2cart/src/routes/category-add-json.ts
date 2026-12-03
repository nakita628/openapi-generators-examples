import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const categoryAddJsonRouter = t.router({
  postCategoryAddJson: t.procedure
    .input(
      type({
        name: 'string',
        'parent_id?': 'string',
        'stores_ids?': 'string',
        'store_id?': 'string',
        'lang_id?': 'string',
        'avail?': 'boolean',
        'sort_order?': 'number.integer',
        'created_time?': 'string',
        'modified_time?': 'string',
        'description?': 'string',
        'meta_title?': 'string',
        'meta_description?': 'string',
        'meta_keywords?': 'string',
        'seo_url?': 'string',
      }),
    )
    .output(
      type({
        'result?': type({ 'category_id?': 'string' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
