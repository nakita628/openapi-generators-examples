import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ResourceTokenListSchema, ResourceTokenSchema } from '../components'

const t = initTRPC.create()

export const tokensRouter = t.router({
  getTokensBucketsBucketIdFilesFileId: t.procedure
    .input(type({ bucketId: 'string', fileId: 'string', 'queries?': 'string' }))
    .output(ResourceTokenListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTokensBucketsBucketIdFilesFileId: t.procedure
    .input(
      type({
        bucketId: 'string',
        fileId: 'string',
        'expire?': type('string').describe('Token expiry date'),
      }),
    )
    .output(ResourceTokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTokensTokenId: t.procedure
    .input(type({ tokenId: 'string' }))
    .output(ResourceTokenSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTokensTokenId: t.procedure.input(type({ tokenId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchTokensTokenId: t.procedure
    .input(
      type({ tokenId: 'string', 'expire?': type('string').describe('File token expiry date') }),
    )
    .output(ResourceTokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
