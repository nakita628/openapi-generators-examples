import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const dataRouter = t.router({
  getDataIpGeolocationFull: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ip: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['193.114.112.122'] }),
          ),
          localityLanguage: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['en'] }),
          ),
          key: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['{{API KEY}}'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataIpGeolocationWithConfidence: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ip: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['193.114.112.122'] }),
          ),
          localityLanguage: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['en'] }),
          ),
          key: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['{{API KEY}}'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
