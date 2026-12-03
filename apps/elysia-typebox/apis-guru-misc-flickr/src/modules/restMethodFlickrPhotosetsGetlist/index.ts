import { Elysia } from 'elysia'
import { AlbumSchema } from '../../components/schemas'
import { RestMethodFlickrPhotosetsGetlistModel } from './model'

export const restMethodFlickrPhotosetsGetlist = new Elysia()
  .model({ Album: AlbumSchema })
  .get('/rest?method=flickr.photosets.getList', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestMethodFlickrPhotosetsGetlistModel.getAlbumsByPersonIDQuery,
    response: { 200: RestMethodFlickrPhotosetsGetlistModel.getAlbumsByPersonIDResponse200 },
    detail: {
      tags: ['Public'],
      description: 'Returns the albums belonging to the specified user',
      operationId: 'getAlbumsByPersonID',
    },
  })
