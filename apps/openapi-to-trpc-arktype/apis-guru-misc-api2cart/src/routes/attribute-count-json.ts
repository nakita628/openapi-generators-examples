import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const attributeCountJsonRouter = t.router({
  getAttributeCountJson: t.procedure
    .input(
      type({
        'type?': 'string',
        'store_id?': 'string',
        'lang_id?': 'string',
        'visible?': 'boolean',
        'required?': 'boolean',
        'system?': 'boolean',
      }),
    )
    .output(
      type({
        'result?': type({ 'attributes_count?': 'number.integer' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
