import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ImageSchema, LinksSchema, ResourceLinkSchema } from '../components'

const t = initTRPC.create()

export const imagesRouter = t.router({
  getImages: t.procedure
    .input(
      type({
        'ids[]': type('string.uuid[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(type({ 'data?': type(ImageSchema).array(), 'links?': LinksSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImagesId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(type({ 'data?': ImageSchema, 'links?': ResourceLinkSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
