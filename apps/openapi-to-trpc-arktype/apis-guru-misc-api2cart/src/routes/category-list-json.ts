import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ModelResponseCategoryListSchema } from '../components'

const t = initTRPC.create()

export const categoryListJsonRouter = t.router({
  getCategoryListJson: t.procedure
    .input(
      type({
        'start?': 'number.integer',
        'count?': 'number.integer',
        'page_cursor?': 'string',
        'parent_id?': 'string',
        'params?': 'string',
        'response_fields?': 'string',
        'exclude?': 'string',
        'store_id?': 'string',
        'lang_id?': 'string',
        'created_from?': 'string',
        'created_to?': 'string',
        'modified_from?': 'string',
        'modified_to?': 'string',
        'avail?': 'boolean',
      }),
    )
    .output(ModelResponseCategoryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
