import { initTRPC, TRPCError } from '@trpc/server'
import { LinkCollectionSchema, LinkSchema } from '../components'

const t = initTRPC.create()

export const SecretsRouter = t.router({
  getSecrets: t.procedure.output(LinkCollectionSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSecrets: t.procedure.output(LinkSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
