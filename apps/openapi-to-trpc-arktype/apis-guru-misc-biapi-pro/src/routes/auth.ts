import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const authRouter = t.router({
  postAuthInit: t.procedure
    .output(
      type({
        auth_token: type('string').describe('new token created for the new anonymous user'),
        'expires_in?': type('number.integer').describe('duration in seconds of the token validity'),
        type: type('string').describe('type of the token'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthJwt: t.procedure
    .output(
      type({
        jwt_token: type('string').describe('the jwt token'),
        payload: type({}).describe('the payload contained in the jwt token'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthRenew: t.procedure
    .output(
      type({
        access_token: type('string').describe(
          'the access token transformed from the temporary one',
        ),
        token_type: type('string').describe('the access token type'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthToken: t.procedure
    .output(
      type({
        'expires_in?': type('number.integer').describe('duration in seconds of the token validity'),
        scope: type('string').describe('the token scope'),
        token: type('string').describe('the requested token'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthToken: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAuthTokenAccess: t.procedure
    .output(
      type({
        access_token: type('string').describe(
          'the access token transformed from the temporary one',
        ),
        token_type: type('string').describe('the access token type'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthTokenCode: t.procedure
    .output(
      type({
        access: type('string').describe('the reusability of a token (standard or single use)'),
        code: type('string').describe('the temporary token'),
        expires_in: type('number.integer').describe('duration in seconds of the token validity'),
        type: type({}).describe('the token type'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
