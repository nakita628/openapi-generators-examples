import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { VideoSchema } from '../components'

const t = initTRPC.create()

export const uploadRouter = t.router({
  postUpload: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })))
    .output(Schema.toStandardSchemaV1(VideoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
