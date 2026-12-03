import { t, type UnwrapSchema } from 'elysia'
import { ImageByNameInfoSchema } from '../../components/schemas'

export const ImagesModel = {
  GetGeneralImagesResponse200: t.Array(ImageByNameInfoSchema),
  GetGeneralImageParams: t.Object({
    name: t.String({ description: 'The name of the image.' }),
    type: t.String({ description: 'Image Type (primary, backdrop, logo, etc).' }),
  }),
  GetMediaInfoImagesResponse200: t.Array(ImageByNameInfoSchema),
  GetMediaInfoImageParams: t.Object({
    theme: t.String({ description: 'The theme to get the image from.' }),
    name: t.String({ description: 'The name of the image.' }),
  }),
  GetRatingImagesResponse200: t.Array(ImageByNameInfoSchema),
  GetRatingImageParams: t.Object({
    theme: t.String({ description: 'The theme to get the image from.' }),
    name: t.String({ description: 'The name of the image.' }),
  }),
  GetRemoteImageQuery: t.Object({
    imageUrl: t.String({ format: 'uri', description: 'The image url.' }),
  }),
} as const

export type ImagesModel = { [k in keyof typeof ImagesModel]: UnwrapSchema<(typeof ImagesModel)[k]> }
