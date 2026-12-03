import { Elysia, t } from 'elysia'
import { CropimageModel } from './model'

export const cropimage = new Elysia().post('/CropImage', ({ body }) => { throw new Error('Not implemented') }, {
  body: CropimageModel.CropImageBody,
  response: { 200: t.Void(), 400: t.Void() },
  detail: {
    tags: ['Files'],
    summary: 'Files - Crop Image',
    description: 'Crop an image',
    operationId: 'CropImage',
  },
})
