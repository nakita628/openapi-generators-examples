import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { TokenCreatePayloadSchema, TokenListResponseSchema, UploadTokenSchema } from '../components'

const t = initTRPC.create()

export const uploadTokensRouter = t.router({
  getUploadTokens: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sortBy: Schema.optionalKey(Schema.Literals(['createdAt', 'ttl'])),
          sortOrder: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
          currentPage: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          pageSize: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(25)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TokenListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUploadTokens: t.procedure
    .input(Schema.toStandardSchemaV1(TokenCreatePayloadSchema))
    .output(Schema.toStandardSchemaV1(UploadTokenSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUploadTokensUploadToken: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ uploadToken: Schema.String })))
    .output(Schema.toStandardSchemaV1(UploadTokenSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUploadTokensUploadToken: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ uploadToken: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
