import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AssetSchema, AssetsSchema, EmptySchema, PostAssetsSchema } from '../components'

const t = initTRPC.create()

export const assetsRouter = t.router({
  getAssets: t.procedure
    .input(type({ 'nextToken?': 'string', 'maxResults?': 'string' }))
    .output(AssetsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssets: t.procedure
    .input(PostAssetsSchema)
    .output(AssetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsAssets: t.procedure
    .input(EmptySchema)
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAssetsAssetId: t.procedure
    .input(type({ assetId: 'string' }))
    .output(AssetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAssetsAssetId: t.procedure
    .input(type({ assetId: 'string' }))
    .output(AssetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsAssetsAssetId: t.procedure
    .input(type({ assetId: 'string', body: EmptySchema }))
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAssetsAssetId: t.procedure
    .input(
      type({
        assetId: 'string',
        'content?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'description?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
          ),
        ).or('null'),
        'name?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
          ),
        ).or('null'),
      }),
    )
    .output(AssetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
