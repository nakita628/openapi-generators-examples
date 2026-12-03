import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AccessTokenCreateRequestBodySchema,
  AccessTokenCreateResponseSchema,
  AccessTokenListResponseSchema,
  AccessTokenRevokeResponseSchema,
  AccessTokenUpdateResponseSchema,
} from '../components'

const t = initTRPC.create()

export const accessTokenRouter = t.router({
  getAccessToken: t.procedure
    .output(Schema.toStandardSchemaV1(AccessTokenListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccessToken: t.procedure
    .input(Schema.toStandardSchemaV1(AccessTokenCreateRequestBodySchema))
    .output(Schema.toStandardSchemaV1(AccessTokenCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccessTokenTokenPrefix: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token_prefix: Schema.String,
          description: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 1000, {
              expected: 'a string of at most 1000 characters',
            }),
          ).annotate({ description: 'Name / description of an access token' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccessTokenUpdateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccessTokenTokenPrefix: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ token_prefix: Schema.String })))
    .output(Schema.toStandardSchemaV1(AccessTokenRevokeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
