import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CustomerSchema } from '../components'

const t = initTRPC.create()

export const customerInfoJsonRouter = t.router({
  getCustomerInfoJson: t.procedure
    .input(
      type({
        id: 'string',
        'params?': 'string',
        'response_fields?': 'string',
        'exclude?': 'string',
        'store_id?': 'string',
      }),
    )
    .output(
      type({
        'result?': CustomerSchema,
        'return_code?': 'number.integer',
        'return_message?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
