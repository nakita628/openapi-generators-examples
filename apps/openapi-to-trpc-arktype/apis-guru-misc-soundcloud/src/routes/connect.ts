import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const connectRouter = t.router({
  getConnect: t.procedure
    .input(
      type({
        client_id: 'string',
        redirect_uri: 'string',
        response_type: "'code' | 'token' | 'code_and_token'",
        scope: 'string',
        'state?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
