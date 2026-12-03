import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const asyncEventRouter = t.router({
  getAsyncEvent: t.procedure
    .input(type({ 'last_id?': 'string' }))
    .output(
      type({
        'result?': type(
          type({
            'channel_id?': 'string',
            'errors?': type(type({})).array(),
            'id?': 'string',
            'job_id?': 'string',
            'result_url?': 'string',
            'status?': 'string',
            'user_id?': 'number.integer',
          }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
