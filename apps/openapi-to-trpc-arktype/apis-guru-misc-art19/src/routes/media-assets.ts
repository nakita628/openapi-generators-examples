import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { LinksSchema, MediaAssetSchema, ResourceLinkSchema } from '../components'

const t = initTRPC.create()

export const mediaAssetsRouter = t.router({
  getMediaAssets: t.procedure
    .input(
      type({
        'ids[]': type('string.uuid[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(type({ 'data?': type(MediaAssetSchema).array(), 'links?': LinksSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMediaAssetsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(type({ 'data?': MediaAssetSchema, 'links?': ResourceLinkSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
