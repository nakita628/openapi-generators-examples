import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ExpiringBaseGrantModelSchema,
  PaginatedExpiringBaseGrantModelListSchema,
  PaginatedTokenModelListSchema,
  TokenModelSchema,
  UsedBySchema,
} from '../components'

const t = initTRPC.create()

export const oauth2Router = t.router({
  getOauth2AccessTokens: t.procedure
    .input(
      type({
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'provider?': 'number.integer',
        'search?': 'string',
        'user?': 'number.integer',
      }),
    )
    .output(PaginatedTokenModelListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauth2AccessTokensId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(TokenModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOauth2AccessTokensId: t.procedure.input(type({ id: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOauth2AccessTokensIdUsedBy: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauth2AuthorizationCodes: t.procedure
    .input(
      type({
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'provider?': 'number.integer',
        'search?': 'string',
        'user?': 'number.integer',
      }),
    )
    .output(PaginatedExpiringBaseGrantModelListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauth2AuthorizationCodesId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(ExpiringBaseGrantModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOauth2AuthorizationCodesId: t.procedure
    .input(type({ id: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauth2AuthorizationCodesIdUsedBy: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauth2RefreshTokens: t.procedure
    .input(
      type({
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'provider?': 'number.integer',
        'search?': 'string',
        'user?': 'number.integer',
      }),
    )
    .output(PaginatedTokenModelListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauth2RefreshTokensId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(TokenModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOauth2RefreshTokensId: t.procedure.input(type({ id: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOauth2RefreshTokensIdUsedBy: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
