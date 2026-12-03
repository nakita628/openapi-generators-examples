import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AMLSchema } from '../components'

const t = initTRPC.create()

export const amlRouter = t.router({
  getAml: t.procedure
    .input(
      type({ firstName: 'string', lastName: 'string', 'dob?': 'string', 'country?': 'string' }),
    )
    .output(type(AMLSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
