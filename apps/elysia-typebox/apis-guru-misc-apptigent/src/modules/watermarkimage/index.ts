import { Elysia, t } from 'elysia'
import { WatermarkimageModel } from './model'

export const watermarkimage = new Elysia().post('/WatermarkImage', ({ body }) => { throw new Error('Not implemented') }, {
  body: WatermarkimageModel.WatermarkImageBody,
  response: { 200: t.Void(), 400: t.Void() },
  detail: {
    tags: ['Files'],
    summary: 'Files - Watermark Image',
    description: 'Add watermark text to an image',
    operationId: 'WatermarkImage',
  },
})
