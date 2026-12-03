import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CategorySchema } from '../components'

const t = initTRPC.create()

export const categoryInfoJsonRouter = t.router({
  getCategoryInfoJson: t.procedure
    .input(
      type({
        id: 'string',
        'params?': 'string',
        'response_fields?': 'string',
        'exclude?': 'string',
        'store_id?': 'string',
        'lang_id?': 'string',
      }),
    )
    .output(
      type({
        'result?': CategorySchema,
        'return_code?': 'number.integer',
        'return_message?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
