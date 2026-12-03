import { Elysia } from 'elysia'
import { CacheImageResponseSchema, ErrorSchema } from '../../components/schemas'
import { ImageModel } from './model'

export const image = new Elysia()
  .model({ CacheImageResponse: CacheImageResponseSchema, Error: ErrorSchema })
  .get('/image/cache/car/:listingID/:imageID', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ImageModel.getCachedImageParams,
    query: ImageModel.getCachedImageQuery,
    response: { 200: 'CacheImageResponse', default: 'Error' },
    detail: {
      tags: ['Car Cached Image'],
      summary: 'Fetch cached image',
      description: 'Fetch the cached car image',
      operationId: 'getCachedImage',
    },
  })
