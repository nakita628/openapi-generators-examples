import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const lookupRouter = t.router({
  getLookupMd5Md5: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ md5: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLookupSha1Sha1: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ sha1: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLookupSha256Sha256: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ sha256: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
