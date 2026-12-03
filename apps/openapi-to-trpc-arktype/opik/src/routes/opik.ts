import { initTRPC, TRPCError } from '@trpc/server'
import { ValidatedTokenSchema } from '../components'

const t = initTRPC.create()

export const opikRouter = t.router({
  postOpikAuthOauth: t.procedure.output(ValidatedTokenSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
