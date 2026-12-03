import { Elysia } from 'elysia'
import { APIErrorSchema } from '../../components/schemas'
import { ImageResizeModel } from './model'

export const imageResize = new Elysia()
  .model({ APIError: APIErrorSchema })
  .post('/image-resize', ({ body }) => { throw new Error('Not implemented') }, {
    body: ImageResizeModel.ImageResizeBody,
    response: {
      200: ImageResizeModel.ImageResizeResponse200,
      400: 'APIError',
      403: 'APIError',
      500: 'APIError',
      default: 'APIError',
    },
    detail: {
      tags: ['Imaging'],
      summary: 'Image Resize',
      description: 'Resize an image and output as either JPEG or PNG',
      operationId: 'ImageResize',
    },
  })
