import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AuthTokenCreateResponseSchema,
  AuthTokenCreateSchema,
  AuthTokenListResponseSchema,
  AuthTokenResponseSchema,
  AuthTokenUpdateSchema,
  IdResponseSchema,
} from '../components'

const t = initTRPC.create()

export const authTokensRouter = t.router({
  getAuthTokens: t.procedure
    .input(
      type({
        'page[limit]?': 'number.integer >= 1 & number.integer <= 1000',
        'page[cursor]?': 'string',
        'sort?': 'string',
        'filter[name]?': 'string',
        'filter[active]?': 'boolean',
      }),
    )
    .output(AuthTokenListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthTokens: t.procedure
    .input(AuthTokenCreateSchema)
    .output(AuthTokenCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthTokensTokenId: t.procedure
    .input(type({ tokenId: 'string' }))
    .output(AuthTokenResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAuthTokensTokenId: t.procedure
    .input(type({ tokenId: 'string', body: AuthTokenUpdateSchema }))
    .output(IdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthTokensTokenId: t.procedure.input(type({ tokenId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
