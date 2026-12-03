import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const restMethodFlickrGroupsDiscussRepliesGetInfoHandler = new Hono().get(
  '/rest?method=flickr.groups.discuss.replies.getInfo',
  sValidator(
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
