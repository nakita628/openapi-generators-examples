import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const restMethodFlickrGroupsDiscussRepliesGetInfoHandler = new Hono().get(
  '/rest?method=flickr.groups.discuss.replies.getInfo',
  sValidator(
    'query',
    v.object({
      api_key: v.string(),
      group_id: v.optional(v.pipe(v.string(), v.regex(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/))),
      topic_id: v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      reply_id: v.pipe(v.string(), v.regex(/^[0-9]+$/)),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
