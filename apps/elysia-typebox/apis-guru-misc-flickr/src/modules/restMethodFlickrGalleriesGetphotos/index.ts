import { Elysia } from 'elysia'
import {
  NoteSchema,
  OwnerSchema,
  PhotoSchema,
  TagSchema,
  URLSchema,
} from '../../components/schemas'
import { RestMethodFlickrGalleriesGetphotosModel } from './model'

export const restMethodFlickrGalleriesGetphotos = new Elysia()
  .model({
    Note: NoteSchema,
    Owner: OwnerSchema,
    Photo: PhotoSchema,
    Tag: TagSchema,
    URL: URLSchema,
  })
  .get('/rest?method=flickr.galleries.getPhotos', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestMethodFlickrGalleriesGetphotosModel.getGalleryPhotosByIDQuery,
    response: { 200: RestMethodFlickrGalleriesGetphotosModel.getGalleryPhotosByIDResponse200 },
    detail: {
      tags: ['Public'],
      description: 'Returns a list of photos in a gallery.',
      operationId: 'getGalleryPhotosByID',
    },
  })
