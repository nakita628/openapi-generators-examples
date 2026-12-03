import { Elysia } from 'elysia'
import {
  NoteSchema,
  OwnerSchema,
  PhotoSchema,
  TagSchema,
  URLSchema,
} from '../../components/schemas'
import { RestMethodFlickrGroupsPoolsGetphotosModel } from './model'

export const restMethodFlickrGroupsPoolsGetphotos = new Elysia()
  .model({
    Note: NoteSchema,
    Owner: OwnerSchema,
    Photo: PhotoSchema,
    Tag: TagSchema,
    URL: URLSchema,
  })
  .get('/rest?method=flickr.groups.pools.getPhotos', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestMethodFlickrGroupsPoolsGetphotosModel.getGroupPhotosByIDQuery,
    response: { 200: RestMethodFlickrGroupsPoolsGetphotosModel.getGroupPhotosByIDResponse200 },
    detail: {
      tags: ['Public'],
      description: 'Returns a list of pool photos for a given group',
      operationId: 'getGroupPhotosByID',
    },
  })
