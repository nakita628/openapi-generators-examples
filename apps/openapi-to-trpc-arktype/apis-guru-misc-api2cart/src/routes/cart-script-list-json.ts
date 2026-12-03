import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ModelResponseCartScriptListSchema } from '../components'

const t = initTRPC.create()

export const cartScriptListJsonRouter = t.router({
  getCartScriptListJson: t.procedure
    .input(
      type({
        'page_cursor?': 'string',
        'start?': 'number.integer',
        'count?': 'number.integer',
        'created_from?': 'string',
        'created_to?': 'string',
        'modified_from?': 'string',
        'modified_to?': 'string',
        'script_ids?': 'string',
        'store_id?': 'string',
        'params?': 'string',
        'response_fields?': 'string',
        'exclude?': 'string',
      }),
    )
    .output(ModelResponseCartScriptListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
