import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const cartMetaDataUnsetJsonRouter = t.router({
  deleteCartMetaDataUnsetJson: t.procedure
    .input(
      type({
        entity_id: 'string',
        'entity?': 'string',
        'store_id?': 'string',
        key: 'string',
        id: 'string',
      }),
    )
    .output(
      type({
        'result?': type({ 'status?': 'boolean' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
