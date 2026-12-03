import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { StoreAttributeGroupSchema } from '../components'

const t = initTRPC.create()

export const attributeGroupListJsonRouter = t.router({
  getAttributeGroupListJson: t.procedure
    .input(
      type({
        'start?': 'number.integer',
        'count?': 'number.integer',
        'lang_id?': 'string',
        'params?': 'string',
        'exclude?': 'string',
        'response_fields?': 'string',
        'attribute_set_id?': 'string',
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
