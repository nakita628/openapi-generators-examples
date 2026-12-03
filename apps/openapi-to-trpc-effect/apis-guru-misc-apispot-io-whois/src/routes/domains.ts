import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const domainsRouter = t.router({
  getDomainsDomainCheck: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ domain: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ isAvailable: Schema.optionalKey(Schema.Boolean) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsDomainRank: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ domain: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({ rank: Schema.optionalKey(Schema.Number) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsDomainWhois: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain: Schema.String,
          format: Schema.optionalKey(Schema.Literals(['raw', 'formatted', 'json'])),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
