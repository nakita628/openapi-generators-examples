import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TaxClassSchema } from '../components'

const t = initTRPC.create()

export const taxClassInfoJsonRouter = t.router({
  getTaxClassInfoJson: t.procedure
    .input(
      type({
        tax_class_id: 'string',
        'store_id?': 'string',
        'lang_id?': 'string',
        'params?': 'string',
        'response_fields?': 'string',
        'exclude?': 'string',
      }),
    )
    .output(
      type({
        'result?': TaxClassSchema,
        'return_code?': 'number.integer',
        'return_message?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
