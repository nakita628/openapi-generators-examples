import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ImageByNameInfoSchema } from '../components'

const t = initTRPC.create()

export const ImagesRouter = t.router({
  getImagesGeneral: t.procedure.output(type(ImageByNameInfoSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getImagesGeneralNameType: t.procedure
    .input(
      type({
        name: type('string').describe('The name of the image.'),
        type: type('string').describe('Image Type (primary, backdrop, logo, etc).'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImagesMediaInfo: t.procedure.output(type(ImageByNameInfoSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getImagesMediaInfoThemeName: t.procedure
    .input(
      type({
        theme: type('string').describe('The theme to get the image from.'),
        name: type('string').describe('The name of the image.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImagesRatings: t.procedure.output(type(ImageByNameInfoSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getImagesRatingsThemeName: t.procedure
    .input(
      type({
        theme: type('string').describe('The theme to get the image from.'),
        name: type('string').describe('The name of the image.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImagesRemote: t.procedure
    .input(type({ imageUrl: type('string.url').describe('The image url.') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
