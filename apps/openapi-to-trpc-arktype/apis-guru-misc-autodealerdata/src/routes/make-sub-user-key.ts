import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SubUserJSONWebTokenSchema } from '../components'

const t = initTRPC.create()

export const makeSubUserKeyRouter = t.router({
  postMakeSubUserKey: t.procedure
    .input(
      type({ apiID: 'string', apiKey: 'string', 'siteName?': 'string', 'endPoints?': 'string[]' }),
    )
    .output(SubUserJSONWebTokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
