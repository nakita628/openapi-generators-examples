import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const authConfigRouter = t.router({
  postAuthConfig: t.procedure
    .output(
      type({
        'data?': type({
          'name?': 'string',
          'hostname?': 'string',
          'services?': type(
            type({ 'id?': 'string', 'name?': 'string', 'authUrl?': 'string' }),
          ).array(),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
