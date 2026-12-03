import { Elysia } from 'elysia'
import { ContextPhotoSchema, StatSchema } from '../../components/schemas'
import { RestMethodFlickrPhotosGetcontextModel } from './model'

export const restMethodFlickrPhotosGetcontext = new Elysia()
  .model({ ContextPhoto: ContextPhotoSchema, Stat: StatSchema })
  .get('/rest?method=flickr.photos.getContext', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestMethodFlickrPhotosGetcontextModel.getPhotostreamContextByIDQuery,
    response: { 200: RestMethodFlickrPhotosGetcontextModel.getPhotostreamContextByIDResponse200 },
    detail: {
      tags: ['Public'],
      description: 'Returns next and previous photos for a photo in a photostream',
      operationId: 'getPhotostreamContextByID',
    },
  })
