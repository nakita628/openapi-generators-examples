import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const cartScriptAddJsonRouter = t.router({
  postCartScriptAddJson: t.procedure
    .input(
      type({
        'name?': 'string',
        'description?': 'string',
        'html?': 'string',
        'src?': 'string',
        'load_method?': 'string',
        'scope?': 'string',
        'store_id?': 'string',
      }),
    )
    .output(
      type({
        'result?': type({ 'script_id?': 'string' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
