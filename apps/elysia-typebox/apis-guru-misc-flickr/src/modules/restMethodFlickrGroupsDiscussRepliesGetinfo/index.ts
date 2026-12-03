import { Elysia } from 'elysia'
import { StatSchema, TopicReplySchema } from '../../components/schemas'
import { RestMethodFlickrGroupsDiscussRepliesGetinfoModel } from './model'

export const restMethodFlickrGroupsDiscussRepliesGetinfo = new Elysia()
  .model({ Stat: StatSchema, TopicReply: TopicReplySchema })
  .get('/rest?method=flickr.groups.discuss.replies.getInfo', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestMethodFlickrGroupsDiscussRepliesGetinfoModel.getGroupTopicRepliesByIDQuery,
    response: {
      200: RestMethodFlickrGroupsDiscussRepliesGetinfoModel.getGroupTopicRepliesByIDResponse200,
    },
    detail: {
      tags: ['Public'],
      description: 'Get information on a group topic reply',
      operationId: 'getGroupTopicRepliesByID',
    },
  })
