import { Elysia } from 'elysia'
import {
  NoteSchema,
  OwnerSchema,
  PhotoSchema,
  TagSchema,
  URLSchema,
} from '../../components/schemas'
import { RestMethodFlickrPhotosSearchModel } from './model'

export const restMethodFlickrPhotosSearch = new Elysia()
  .model({
    Note: NoteSchema,
    Owner: OwnerSchema,
    Photo: PhotoSchema,
    Tag: TagSchema,
    URL: URLSchema,
  })
  .get('/rest?method=flickr.photos.search', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestMethodFlickrPhotosSearchModel.getMediaBySearchQuery,
    response: { 200: RestMethodFlickrPhotosSearchModel.getMediaBySearchResponse200 },
    detail: {
      tags: ['Public'],
      description: 'Return a list of photos matching some criteria.',
      operationId: 'getMediaBySearch',
    },
  })
