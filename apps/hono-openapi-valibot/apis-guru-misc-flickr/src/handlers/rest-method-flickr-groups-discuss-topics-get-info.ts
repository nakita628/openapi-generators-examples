import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
            schema: resolver(v.partial(v.object({ stat: StatSchema, topic: TopicSchema }))),
          },
        },
        description: 'OK',
      },
    },
    tags: ['Public'],
  }),
  validator(
    'query',
    v.object({
      api_key: v.string(),
      group_id: v.optional(v.pipe(v.string(), v.regex(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/))),
      topic_id: v.pipe(v.string(), v.regex(/^[0-9]+$/)),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
