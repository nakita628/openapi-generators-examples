import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { StoreAttributeSchema } from '../components'

const t = initTRPC.create()

export const attributeInfoJsonRouter = t.router({
  getAttributeInfoJson: t.procedure
    .input(
      type({
        id: 'string',
        'store_id?': 'string',
        'lang_id?': 'string',
        'params?': 'string',
        'exclude?': 'string',
        'response_fields?': 'string',
      }),
    )
    .output(
      type({
        'result?': StoreAttributeSchema,
        'return_code?': 'number.integer',
        'return_message?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
