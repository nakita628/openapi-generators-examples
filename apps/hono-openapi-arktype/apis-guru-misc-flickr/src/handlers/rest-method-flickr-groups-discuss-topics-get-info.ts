import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { StatSchema, TopicSchema } from '../components'

export const restMethodFlickrGroupsDiscussTopicsGetInfoHandler = new Hono().get(
  '/rest?method=flickr.groups.discuss.topics.getInfo',
  describeRoute({
    description: 'Get information about a group discussion topic',
    operationId: 'getGroupTopicByID',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(type({ 'stat?': StatSchema, 'topic?': TopicSchema })),
          },
        },
        description: 'OK',
      },
    },
    tags: ['Public'],
  }),
  validator(
    'query',
    type({
      api_key: 'string',
      'group_id?': type('string').and(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/),
      topic_id: type('string').and(/^[0-9]+$/),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
