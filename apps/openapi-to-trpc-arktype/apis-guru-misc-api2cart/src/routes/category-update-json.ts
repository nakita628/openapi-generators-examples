import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const categoryUpdateJsonRouter = t.router({
  putCategoryUpdateJson: t.procedure
    .input(
      type({
        id: 'string',
        'name?': 'string',
        'parent_id?': 'string',
        'stores_ids?': 'string',
        'avail?': 'boolean',
        'sort_order?': 'number.integer',
        'modified_time?': 'string',
        'description?': 'string',
        'meta_title?': 'string',
        'meta_description?': 'string',
        'meta_keywords?': 'string',
        'seo_url?': 'string',
        'lang_id?': 'string',
        'store_id?': 'string',
      }),
    )
    .output(
      type({
        'result?': type({ 'updated_items?': 'number.integer' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
