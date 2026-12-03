import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { APIResponseSongSchema } from '../components'

const t = initTRPC.create()

export const songRouter = t.router({
  getSongSearch: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ query: Schema.String })))
    .output(Schema.toStandardSchemaV1(APIResponseSongSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
