import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const accountSupportedPlatformsJsonRouter = t.router({
  getAccountSupportedPlatformsJson: t.procedure
    .output(
      type({
        'result?': type({
          'supported_platforms?': type(
            type({
              'cart_id?': 'string',
              'cart_method?': 'string',
              'cart_name?': 'string',
              'cart_versions?': 'string',
              'params?': type({
                'additional?': type(type({ 'description?': 'string', 'name?': 'string' })).array(),
                'required?': type(
                  type(type({ 'description?': 'string', 'name?': 'string' })).array(),
                ).array(),
              }),
            }),
          ).array(),
        }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
