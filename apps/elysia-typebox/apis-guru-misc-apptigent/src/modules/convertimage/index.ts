import { Elysia, t } from 'elysia'
import { ConvertimageModel } from './model'

export const convertimage = new Elysia().post('/ConvertImage', ({ body }) => { throw new Error('Not implemented') }, {
  body: ConvertimageModel.ConvertImageBody,
  response: { 200: t.Void(), 400: t.Void() },
  detail: {
    tags: ['Files'],
    summary: 'Files - Convert Image',
    description: 'Convert an image from one format to another',
    operationId: 'ConvertImage',
  },
})
