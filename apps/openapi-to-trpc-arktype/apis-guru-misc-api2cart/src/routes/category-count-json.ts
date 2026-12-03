import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const categoryCountJsonRouter = t.router({
  getCategoryCountJson: t.procedure
    .input(
      type({
        'parent_id?': 'string',
        'store_id?': 'string',
        'lang_id?': 'string',
        'created_from?': 'string',
        'created_to?': 'string',
        'modified_from?': 'string',
        'modified_to?': 'string',
        'avail?': 'boolean',
      }),
    )
    .output(
      type({
        'result?': type({ 'categories_count?': 'number.integer' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
