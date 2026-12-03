import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const postsJsonHandler = new Hono()
  .get(
    '/posts.json',
    sValidator(
      'query',
      z.object({
        before: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/posts.json',
    sValidator(
      'json',
      z.strictObject({
        title: z
          .string()
          .meta({ description: 'Required if creating a new topic or new private message.' })
          .exactOptional(),
        raw: z.string(),
        topic_id: z.int().meta({ description: 'Required if creating a new post.' }).exactOptional(),
        category: z
          .int()
          .meta({
            description: 'Optional if creating a new topic, and ignored if creating\na new post.',
          })
          .exactOptional(),
        target_recipients: z
          .string()
          .meta({
            description: 'Required for private message, comma separated.',
            examples: ['blake,sam'],
          })
          .exactOptional(),
        target_usernames: z
          .string()
          .meta({ description: 'Deprecated. Use target_recipients instead.', deprecated: true })
          .exactOptional(),
        archetype: z
          .string()
          .meta({ description: 'Required for new private message.', examples: ['private_message'] })
          .exactOptional(),
        created_at: z.string().exactOptional(),
        reply_to_post_number: z
          .int()
          .meta({ description: 'Optional, the post number to reply to inside a topic.' })
          .exactOptional(),
        embed_url: z
          .string()
          .meta({
            description:
              'Provide a URL from a remote system to associate a forum\ntopic with that URL, typically for using Discourse as a comments\nsystem for an external blog.',
          })
          .exactOptional(),
        external_id: z
          .string()
          .meta({
            description:
              'Provide an external_id from a remote system to associate\na forum topic with that id.',
          })
          .exactOptional(),
        auto_track: z
          .boolean()
          .meta({
            description:
              'If false, the user will not track the topic. By default,\nthe user will track the topic.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
