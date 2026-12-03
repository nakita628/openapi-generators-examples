import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ProductSchema } from '../components'

const t = initTRPC.create()

export const productInfoJsonRouter = t.router({
  getProductInfoJson: t.procedure
    .input(
      type({
        id: 'string',
        'params?': 'string',
        'response_fields?': 'string',
        'exclude?': 'string',
        'store_id?': 'string',
        'lang_id?': 'string',
        'currency_id?': 'string',
        'report_request_id?': 'string',
        'disable_report_cache?': 'boolean',
      }),
    )
    .output(
      type({
        'result?': ProductSchema,
        'return_code?': 'number.integer',
        'return_message?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
