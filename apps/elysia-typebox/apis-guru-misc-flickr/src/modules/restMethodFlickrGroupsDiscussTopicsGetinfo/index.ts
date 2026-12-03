import { Elysia } from 'elysia'
import { StatSchema, TopicSchema } from '../../components/schemas'
import { RestMethodFlickrGroupsDiscussTopicsGetinfoModel } from './model'

export const restMethodFlickrGroupsDiscussTopicsGetinfo = new Elysia()
  .model({ Stat: StatSchema, Topic: TopicSchema })
  .get('/rest?method=flickr.groups.discuss.topics.getInfo', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestMethodFlickrGroupsDiscussTopicsGetinfoModel.getGroupTopicByIDQuery,
    response: { 200: RestMethodFlickrGroupsDiscussTopicsGetinfoModel.getGroupTopicByIDResponse200 },
    detail: {
      tags: ['Public'],
      description: 'Get information about a group discussion topic',
      operationId: 'getGroupTopicByID',
    },
  })
