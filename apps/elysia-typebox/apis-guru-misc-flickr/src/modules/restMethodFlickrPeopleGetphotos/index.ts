import { Elysia } from 'elysia'
import {
  NoteSchema,
  OwnerSchema,
  PhotoSchema,
  TagSchema,
  URLSchema,
} from '../../components/schemas'
import { RestMethodFlickrPeopleGetphotosModel } from './model'

export const restMethodFlickrPeopleGetphotos = new Elysia()
  .model({
    Note: NoteSchema,
    Owner: OwnerSchema,
    Photo: PhotoSchema,
    Tag: TagSchema,
    URL: URLSchema,
  })
  .get('/rest?method=flickr.people.getPhotos', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestMethodFlickrPeopleGetphotosModel.getMediaByPersonIDQuery,
    response: { 200: RestMethodFlickrPeopleGetphotosModel.getMediaByPersonIDResponse200 },
    detail: {
      tags: ['Public'],
      description: "Return photos from the given user's photostream",
      operationId: 'getMediaByPersonID',
    },
  })
