import { Elysia, t } from 'elysia'
import { FlipimageModel } from './model'

export const flipimage = new Elysia().post('/FlipImage', ({ body }) => { throw new Error('Not implemented') }, {
  body: FlipimageModel.FlipImageBody,
  response: { 200: t.Void(), 400: t.Void() },
  detail: {
    tags: ['Files'],
    summary: 'Files - Flip Image',
    description: 'Flip an image (horizontal or vertical)',
    operationId: 'FlipImage',
  },
})
