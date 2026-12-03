import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const constantsRouter = t.router({
  getConstantsResource: t.procedure
    .input(type({ resource: 'string' }))
    .output(
      type(
        type(type({ '[string]': 'unknown' })).or(
          type(type(type({ '[string]': 'unknown' })).or('number.integer')).array(),
        ),
      ).or('null'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
