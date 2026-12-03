import { Elysia } from 'elysia'
import { ContextPhotoSchema, StatSchema } from '../../components/schemas'
import { RestMethodFlickrPhotosetsGetcontextModel } from './model'

export const restMethodFlickrPhotosetsGetcontext = new Elysia()
  .model({ ContextPhoto: ContextPhotoSchema, Stat: StatSchema })
  .get('/rest?method=flickr.photosets.getContext', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestMethodFlickrPhotosetsGetcontextModel.getAlbumContextByIDQuery,
    response: { 200: RestMethodFlickrPhotosetsGetcontextModel.getAlbumContextByIDResponse200 },
    detail: {
      tags: ['Public'],
      description: 'Returns next and previous photos for a photo in a set',
      operationId: 'getAlbumContextByID',
    },
  })
