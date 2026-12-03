import { Elysia } from 'elysia'
import { TopicSchema } from '../../components/schemas'
import { RestMethodFlickrGroupsDiscussTopicsGetlistModel } from './model'

export const restMethodFlickrGroupsDiscussTopicsGetlist = new Elysia()
  .model({ Topic: TopicSchema })
  .get('/rest?method=flickr.groups.discuss.topics.getList', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestMethodFlickrGroupsDiscussTopicsGetlistModel.getGroupDiscussionsByIDQuery,
    response: {
      200: RestMethodFlickrGroupsDiscussTopicsGetlistModel.getGroupDiscussionsByIDResponse200,
    },
    detail: {
      tags: ['Public'],
      description: 'Get a list of discussion topics in a group.',
      operationId: 'getGroupDiscussionsByID',
    },
  })
