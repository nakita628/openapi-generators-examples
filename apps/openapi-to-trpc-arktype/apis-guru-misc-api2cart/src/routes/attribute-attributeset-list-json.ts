import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { StoreAttributeGroupSchema } from '../components'

const t = initTRPC.create()

export const attributeAttributesetListJsonRouter = t.router({
  getAttributeAttributesetListJson: t.procedure
    .input(
      type({
        'start?': 'number.integer',
        'count?': 'number.integer',
        'params?': 'string',
        'exclude?': 'string',
        'response_fields?': 'string',
      }),
    )
    .output(
      type({
        'result?': type(StoreAttributeGroupSchema).array(),
        'return_code?': 'number.integer',
        'return_message?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
