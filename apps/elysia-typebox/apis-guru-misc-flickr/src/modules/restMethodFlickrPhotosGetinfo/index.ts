import { Elysia } from 'elysia'
import {
  NoteSchema,
  OwnerSchema,
  PhotoSchema,
  StatSchema,
  TagSchema,
  URLSchema,
} from '../../components/schemas'
import { RestMethodFlickrPhotosGetinfoModel } from './model'

export const restMethodFlickrPhotosGetinfo = new Elysia()
  .model({
    Note: NoteSchema,
    Owner: OwnerSchema,
    Photo: PhotoSchema,
    Stat: StatSchema,
    Tag: TagSchema,
    URL: URLSchema,
  })
  .get('/rest?method=flickr.photos.getInfo', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestMethodFlickrPhotosGetinfoModel.getPhotoByIDQuery,
    response: { 200: RestMethodFlickrPhotosGetinfoModel.getPhotoByIDResponse200 },
    detail: { tags: ['Public'], description: 'Returns a photo', operationId: 'getPhotoByID' },
  })
