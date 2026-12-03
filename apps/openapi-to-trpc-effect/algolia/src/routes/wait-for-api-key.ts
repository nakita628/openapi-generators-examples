import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ApiKeyOperationSchema, ApiKeySchema, GetApiKeyResponseSchema } from '../components'

const t = initTRPC.create()

export const waitForApiKeyRouter = t.router({
  getWaitForApiKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.String,
          operation: ApiKeyOperationSchema,
          apiKey: Schema.optionalKey(ApiKeySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetApiKeyResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
