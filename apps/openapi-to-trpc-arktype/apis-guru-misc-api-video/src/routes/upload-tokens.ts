import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TokenCreatePayloadSchema, TokenListResponseSchema, UploadTokenSchema } from '../components'

const t = initTRPC.create()

export const uploadTokensRouter = t.router({
  getUploadTokens: t.procedure
    .input(
      type({
        'sortBy?': "'createdAt' | 'ttl'",
        'sortOrder?': "'asc' | 'desc'",
        'currentPage?': 'number.integer',
        'pageSize?': 'number.integer',
      }),
    )
    .output(TokenListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUploadTokens: t.procedure
    .input(TokenCreatePayloadSchema)
    .output(UploadTokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUploadTokensUploadToken: t.procedure
    .input(type({ uploadToken: 'string' }))
    .output(UploadTokenSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUploadTokensUploadToken: t.procedure.input(type({ uploadToken: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
