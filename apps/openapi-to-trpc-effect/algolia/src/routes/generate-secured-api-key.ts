import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SecuredApiKeyRestrictionsSchema } from '../components'

const t = initTRPC.create()

export const generateSecuredApiKeyRouter = t.router({
  getGenerateSecuredApiKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parentApiKey: Schema.String,
          restrictions: SecuredApiKeyRestrictionsSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
