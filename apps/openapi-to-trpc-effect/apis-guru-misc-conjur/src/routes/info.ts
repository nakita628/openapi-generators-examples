import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const infoRouter = t.router({
  getInfo: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authenticators: Schema.optionalKey(
            Schema.Struct({
              configured: Schema.optionalKey(Schema.Array(Schema.String)),
              enabled: Schema.optionalKey(Schema.Array(Schema.String)),
              installed: Schema.optionalKey(Schema.Array(Schema.String)),
            }),
          ),
          configuration: Schema.optionalKey(Schema.Struct({})),
          container: Schema.optionalKey(Schema.String),
          release: Schema.optionalKey(Schema.String),
          role: Schema.optionalKey(Schema.String),
          services: Schema.optionalKey(Schema.Struct({})),
          version: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
