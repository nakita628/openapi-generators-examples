import { Elysia, t } from 'elysia'
import { ResizeimageModel } from './model'

export const resizeimage = new Elysia().post('/ResizeImage', ({ body }) => { throw new Error('Not implemented') }, {
  body: ResizeimageModel.ResizeImageBody,
  response: { 200: t.Void(), 400: t.Void() },
  detail: {
    tags: ['Files'],
    summary: 'Files - Resize Image',
    description: 'Resize an image',
    operationId: 'ResizeImage',
  },
})
