import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const authRouter = t.router({
  postAuthInit: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          auth_token: Schema.String.annotate({
            description: 'new token created for the new anonymous user',
          }),
          expires_in: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'duration in seconds of the token validity',
            }),
          ),
          type: Schema.String.annotate({ description: 'type of the token' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthJwt: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          jwt_token: Schema.String.annotate({ description: 'the jwt token' }),
          payload: Schema.Struct({}).annotate({
            description: 'the payload contained in the jwt token',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthRenew: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          access_token: Schema.String.annotate({
            description: 'the access token transformed from the temporary one',
          }),
          token_type: Schema.String.annotate({ description: 'the access token type' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthToken: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expires_in: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'duration in seconds of the token validity',
            }),
          ),
          scope: Schema.String.annotate({ description: 'the token scope' }),
          token: Schema.String.annotate({ description: 'the requested token' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthToken: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAuthTokenAccess: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          access_token: Schema.String.annotate({
            description: 'the access token transformed from the temporary one',
          }),
          token_type: Schema.String.annotate({ description: 'the access token type' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthTokenCode: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          access: Schema.String.annotate({
            description: 'the reusability of a token (standard or single use)',
          }),
          code: Schema.String.annotate({ description: 'the temporary token' }),
          expires_in: Schema.Number.check(Schema.isInt()).annotate({
            description: 'duration in seconds of the token validity',
          }),
          type: Schema.Struct({}).annotate({ description: 'the token type' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
