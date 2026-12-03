import { Elysia } from 'elysia'
import { ContextPhotoSchema, StatSchema } from '../../components/schemas'
import { RestMethodFlickrPhotolistGetcontextModel } from './model'

export const restMethodFlickrPhotolistGetcontext = new Elysia()
  .model({ ContextPhoto: ContextPhotoSchema, Stat: StatSchema })
  .get('/rest?method=flickr.photolist.getContext', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestMethodFlickrPhotolistGetcontextModel.getPhotolistContextByIDQuery,
    response: { 200: RestMethodFlickrPhotolistGetcontextModel.getPhotolistContextByIDResponse200 },
    detail: {
      tags: ['Public'],
      description: 'Returns next and previous photos in a photo list',
      operationId: 'getPhotolistContextByID',
    },
  })
