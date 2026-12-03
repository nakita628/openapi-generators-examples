import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const searchRouter = t.router({
  getSearchV1Dataset: t.procedure
    .input(
      type({
        'entity_id?': 'string',
        'dataset_id?': 'string',
        'limit?': 'number',
        'offset?': 'number',
        'app_token?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchV1Question: t.procedure
    .input(
      type({ query: 'string', 'limit?': 'number', 'offset?': 'number', 'app_token?': 'string' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
