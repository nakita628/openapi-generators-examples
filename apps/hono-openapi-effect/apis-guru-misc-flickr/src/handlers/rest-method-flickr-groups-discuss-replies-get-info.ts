import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  reply: Schema.optionalKey(TopicReplySchema),
                  stat: Schema.optionalKey(StatSchema),
                }),
              ),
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
    Schema.toStandardSchemaV1(
      Schema.Struct({
        api_key: Schema.String,
        group_id: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/)),
        ),
        topic_id: Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        reply_id: Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
