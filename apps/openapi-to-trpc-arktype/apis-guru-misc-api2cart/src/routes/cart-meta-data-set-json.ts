import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const cartMetaDataSetJsonRouter = t.router({
  postCartMetaDataSetJson: t.procedure
    .input(
      type({
        entity_id: 'string',
        'entity?': 'string',
        'store_id?': 'string',
        key: 'string',
        value: 'string',
        namespace: 'string',
      }),
    )
    .output(
      type({
        'result?': type({ 'id?': 'string' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
