import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SystemObjectSchema } from '../components'

const t = initTRPC.create()

export const imageRouter = t.router({
  postImageAvatar: t.procedure
    .output(Schema.toStandardSchemaV1(SystemObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
