import { Elysia } from 'elysia'
import { ContextPhotoSchema, StatSchema } from '../../components/schemas'
import { RestMethodFlickrFavoritesGetcontextModel } from './model'

export const restMethodFlickrFavoritesGetcontext = new Elysia()
  .model({ ContextPhoto: ContextPhotoSchema, Stat: StatSchema })
  .get('/rest?method=flickr.favorites.getContext', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestMethodFlickrFavoritesGetcontextModel.getFavoritesContextByIDQuery,
    response: { 200: RestMethodFlickrFavoritesGetcontextModel.getFavoritesContextByIDResponse200 },
    detail: {
      tags: ['Public'],
      description: "Returns next and previous favorites for a photo in a user's favorites",
      operationId: 'getFavoritesContextByID',
    },
  })
