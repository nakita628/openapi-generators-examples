import { Elysia } from 'elysia'
import { CreateImageRequestSchema, ImagesResponseSchema } from '../../components/schemas'
import { ImagesModel } from './model'

export const images = new Elysia()
  .model({ CreateImageRequest: CreateImageRequestSchema, ImagesResponse: ImagesResponseSchema })
  .post('/images/edits', ({ body }) => { throw new Error('Not implemented') }, {
    body: ImagesModel.createImageEditBody,
    response: { 200: 'ImagesResponse' },
    detail: {
      tags: ['OpenAI'],
      summary: 'Creates an edited or extended image given an original image and a prompt.',
      operationId: 'createImageEdit',
    },
  })
  .post('/images/generations', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateImageRequest',
    response: { 200: 'ImagesResponse' },
    detail: {
      tags: ['OpenAI'],
      summary: 'Creates an image given a prompt.',
      operationId: 'createImage',
    },
  })
  .post('/images/variations', ({ body }) => { throw new Error('Not implemented') }, {
    body: ImagesModel.createImageVariationBody,
    response: { 200: 'ImagesResponse' },
    detail: {
      tags: ['OpenAI'],
      summary: 'Creates a variation of a given image.',
      operationId: 'createImageVariation',
    },
  })
