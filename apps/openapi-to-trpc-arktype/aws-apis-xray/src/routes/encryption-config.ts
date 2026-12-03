import { initTRPC, TRPCError } from '@trpc/server'
import { GetEncryptionConfigResultSchema } from '../components'

const t = initTRPC.create()

export const EncryptionConfigRouter = t.router({
  postEncryptionConfig: t.procedure.output(GetEncryptionConfigResultSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
