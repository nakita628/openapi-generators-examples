import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { StatSchema, TopicReplySchema } from '../components'

export const restMethodFlickrGroupsDiscussRepliesGetInfoHandler = new Hono().get(
  '/rest?method=flickr.groups.discuss.replies.getInfo',
  describeRoute({
    description: 'Get information on a group topic reply',
    operationId: 'getGroupTopicRepliesByID',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                reply: TopicReplySchema.exactOptional(),
                stat: StatSchema.exactOptional(),
              }),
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
      reply_id: z.string().regex(/^[0-9]+$/),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
