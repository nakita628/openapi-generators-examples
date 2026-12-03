import { Elysia } from 'elysia'
import { CoverSchema, GroupSchema, PhotoURLsSchema, StatSchema } from '../../components/schemas'
import { RestMethodFlickrGroupsGetinfoModel } from './model'

export const restMethodFlickrGroupsGetinfo = new Elysia()
  .model({ Cover: CoverSchema, Group: GroupSchema, PhotoURLs: PhotoURLsSchema, Stat: StatSchema })
  .get('/rest?method=flickr.groups.getInfo', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestMethodFlickrGroupsGetinfoModel.getGroupByIDQuery,
    response: { 200: RestMethodFlickrGroupsGetinfoModel.getGroupByIDResponse200 },
    detail: {
      tags: ['Public'],
      description: 'Get information about a group',
      operationId: 'getGroupByID',
    },
  })
