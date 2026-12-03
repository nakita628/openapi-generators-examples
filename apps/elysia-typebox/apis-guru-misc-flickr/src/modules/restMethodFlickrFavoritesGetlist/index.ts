import { Elysia } from 'elysia'
import {
  NoteSchema,
  OwnerSchema,
  PhotoSchema,
  TagSchema,
  URLSchema,
} from '../../components/schemas'
import { RestMethodFlickrFavoritesGetlistModel } from './model'

export const restMethodFlickrFavoritesGetlist = new Elysia()
  .model({
    Note: NoteSchema,
    Owner: OwnerSchema,
    Photo: PhotoSchema,
    Tag: TagSchema,
    URL: URLSchema,
  })
  .get('/rest?method=flickr.favorites.getList', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestMethodFlickrFavoritesGetlistModel.getFavoritesByPersonIDQuery,
    response: { 200: RestMethodFlickrFavoritesGetlistModel.getFavoritesByPersonIDResponse200 },
    detail: {
      tags: ['Public'],
      description:
        "Returns a list of the user's favorite photos. Only photos which the calling user has permission to see are returned.",
      operationId: 'getFavoritesByPersonID',
    },
  })
