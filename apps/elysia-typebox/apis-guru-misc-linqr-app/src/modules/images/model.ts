import { t, type UnwrapSchema } from 'elysia'
import { ImageMetadataSchema } from '../../components/schemas'

export const ImagesModel = {
  imageListAll_images_getResponse200: t.Array(ImageMetadataSchema, {
    title: 'Response Imagelistall Images Get',
  }),
  imageUpload_images_postBody: t.Form(
    {
      image: t.File({
        title: 'Image',
        description:
          'Binary file to be uploaded into LinQR storage. Maximum single file size is 1MiB (1,048,576 bytes).',
      }),
    },
    { title: 'ImageMultipartBody' },
  ),
  imageList_images__id__getParams: t.Object({ id: t.String({ title: 'Id' }) }),
  imageDelete_images__id__deleteParams: t.Object({ id: t.String({ title: 'Id' }) }),
} as const

export type ImagesModel = { [k in keyof typeof ImagesModel]: UnwrapSchema<(typeof ImagesModel)[k]> }
