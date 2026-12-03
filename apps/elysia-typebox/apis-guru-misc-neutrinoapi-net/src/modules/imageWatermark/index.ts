import { Elysia } from 'elysia'
import { APIErrorSchema } from '../../components/schemas'
import { ImageWatermarkModel } from './model'

export const imageWatermark = new Elysia()
  .model({ APIError: APIErrorSchema })
  .post('/image-watermark', ({ body }) => { throw new Error('Not implemented') }, {
    body: ImageWatermarkModel.ImageWatermarkBody,
    response: {
      200: ImageWatermarkModel.ImageWatermarkResponse200,
      400: 'APIError',
      403: 'APIError',
      500: 'APIError',
      default: 'APIError',
    },
    detail: {
      tags: ['Imaging'],
      summary: 'Image Watermark',
      description: 'Watermark one image with another image',
      operationId: 'ImageWatermark',
    },
  })
