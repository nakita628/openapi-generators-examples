import { Elysia } from 'elysia'
import {
  NoteSchema,
  OwnerSchema,
  PhotoSchema,
  TagSchema,
  URLSchema,
} from '../../components/schemas'
import { RestMethodFlickrPhotosetsGetphotosModel } from './model'

export const restMethodFlickrPhotosetsGetphotos = new Elysia()
  .model({
    Note: NoteSchema,
    Owner: OwnerSchema,
    Photo: PhotoSchema,
    Tag: TagSchema,
    URL: URLSchema,
  })
  .get('/rest?method=flickr.photosets.getPhotos', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestMethodFlickrPhotosetsGetphotosModel.getAlbumByIDQuery,
    response: { 200: RestMethodFlickrPhotosetsGetphotosModel.getAlbumByIDResponse200 },
    detail: {
      tags: ['Public'],
      description: 'Returns a list of photos in an album.',
      operationId: 'getAlbumByID',
    },
  })
