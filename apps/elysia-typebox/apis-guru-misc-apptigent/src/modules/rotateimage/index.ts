import { Elysia, t } from 'elysia'
import { RotateimageModel } from './model'

export const rotateimage = new Elysia().post('/RotateImage', ({ body }) => { throw new Error('Not implemented') }, {
  body: RotateimageModel.RotateImageBody,
  response: { 200: t.Void(), 400: t.Void() },
  detail: {
    tags: ['Files'],
    summary: 'Files - Rotate Image',
    description: 'Rotate an image by specified number of degrees',
    operationId: 'RotateImage',
  },
})
