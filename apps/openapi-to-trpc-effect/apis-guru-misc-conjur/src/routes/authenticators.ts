import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const authenticatorsRouter = t.router({
  getAuthenticators: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          configured: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'The authenticators configured on the Conjur server',
              jsonSchemaExamples: [['authn']],
            }),
          ),
          enabled: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'The authenticators enabled on the Conjur server',
              jsonSchemaExamples: [['authn']],
            }),
          ),
          installed: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'The authenticators installed on the Conjur server',
              jsonSchemaExamples: [['authn']],
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
