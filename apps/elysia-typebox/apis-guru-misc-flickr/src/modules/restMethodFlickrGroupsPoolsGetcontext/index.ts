import { Elysia } from 'elysia'
import { ContextPhotoSchema, StatSchema } from '../../components/schemas'
import { RestMethodFlickrGroupsPoolsGetcontextModel } from './model'

export const restMethodFlickrGroupsPoolsGetcontext = new Elysia()
  .model({ ContextPhoto: ContextPhotoSchema, Stat: StatSchema })
  .get('/rest?method=flickr.groups.pools.getContext', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestMethodFlickrGroupsPoolsGetcontextModel.getRestMethodFlickrGroupsPoolsGetContextQuery,
    response: {
      200: RestMethodFlickrGroupsPoolsGetcontextModel.getRestMethodFlickrGroupsPoolsGetContextResponse200,
    },
    detail: {
      tags: ['Public'],
      description: 'Returns next and previous photos for a photo in a group pool',
      operationId: 'getRest?method=flickr.groups.pools.getContext',
    },
  })
