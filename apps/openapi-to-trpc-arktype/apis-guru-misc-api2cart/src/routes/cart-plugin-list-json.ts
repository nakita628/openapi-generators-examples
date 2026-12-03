import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PluginListSchema } from '../components'

const t = initTRPC.create()

export const cartPluginListJsonRouter = t.router({
  getCartPluginListJson: t.procedure
    .input(
      type({
        'store_key?': 'string',
        'store_id?': 'string',
        'start?': 'number.integer',
        'count?': 'number.integer',
      }),
    )
    .output(
      type({
        'result?': type({
          'all_plugins?': 'number.integer',
          'plugins?': type(PluginListSchema).array(),
        }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
