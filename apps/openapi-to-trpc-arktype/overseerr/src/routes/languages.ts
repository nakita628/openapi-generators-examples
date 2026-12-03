import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const languagesRouter = t.router({
  getLanguages: t.procedure
    .output(
      type(type({ 'iso_639_1?': 'string', 'english_name?': 'string', 'name?': 'string' })).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
