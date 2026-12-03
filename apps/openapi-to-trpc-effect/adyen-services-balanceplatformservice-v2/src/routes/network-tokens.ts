import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetNetworkTokenResponseSchema } from '../components'

const t = initTRPC.create()

export const networkTokensRouter = t.router({
  getNetworkTokensNetworkTokenId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ networkTokenId: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetNetworkTokenResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchNetworkTokensNetworkTokenId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkTokenId: Schema.String,
          status: Schema.optionalKey(
            Schema.Literals(['active', 'suspended', 'closed']).annotate({
              description:
                'The new status of the network token. Possible values: **active**, **suspended**, **closed**. The **closed** status is final and cannot be changed.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
