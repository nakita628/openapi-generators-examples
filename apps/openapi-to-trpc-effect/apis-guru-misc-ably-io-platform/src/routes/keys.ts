import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SignedTokenRequestSchema, TokenDetailsSchema, TokenRequestSchema } from '../components'

const t = initTRPC.create()

export const keysRouter = t.router({
  postKeysKeyNameRequestToken: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.Literals(['json', 'jsonp', 'msgpack', 'html'])),
          keyName: Schema.String,
          body: Schema.Union([TokenRequestSchema, SignedTokenRequestSchema]),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TokenDetailsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
