import { Elysia } from 'elysia'
import { SizeSchema, StatSchema } from '../../components/schemas'
import { RestMethodFlickrPhotosGetsizesModel } from './model'

export const restMethodFlickrPhotosGetsizes = new Elysia()
  .model({ Size: SizeSchema, Stat: StatSchema })
  .get('/rest?method=flickr.photos.getSizes', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestMethodFlickrPhotosGetsizesModel.getPhotoSizesByIDQuery,
    response: { 200: RestMethodFlickrPhotosGetsizesModel.getPhotoSizesByIDResponse200 },
    detail: {
      tags: ['Public'],
      description: 'Returns photo sizes',
      operationId: 'getPhotoSizesByID',
    },
  })
