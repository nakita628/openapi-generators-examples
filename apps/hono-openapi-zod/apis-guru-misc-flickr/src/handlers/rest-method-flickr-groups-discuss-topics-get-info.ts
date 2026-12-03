import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
            schema: resolver(
              z.object({ stat: StatSchema.exactOptional(), topic: TopicSchema.exactOptional() }),
            ),
          },
        },
        description: 'OK',
      },
    },
    tags: ['Public'],
  }),
  validator(
    'query',
    z.object({
      api_key: z.string(),
      group_id: z
        .string()
        .regex(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/)
        .exactOptional(),
      topic_id: z.string().regex(/^[0-9]+$/),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
