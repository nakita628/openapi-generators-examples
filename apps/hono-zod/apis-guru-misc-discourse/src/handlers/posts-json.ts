import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const postsJsonHandler = new Hono()
  .get(
    '/posts.json',
    sValidator('query', z.object({ before: z.string().exactOptional() })),
    sValidator('header', z.object({ 'api-key': z.string(), 'api-username': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/posts.json',
    sValidator(
      'json',
      z.strictObject({
        archetype: z
          .string()
          .meta({ description: 'Required for new private message.', examples: ['private_message'] })
          .exactOptional(),
        category: z
          .int()
          .meta({
            description: 'Optional if creating a new topic, and ignored if creating\na new post.',
          })
          .exactOptional(),
        created_at: z.string().exactOptional(),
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
        raw: z.string(),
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
        title: z
          .string()
          .meta({ description: 'Required if creating a new topic or new private message.' })
          .exactOptional(),
        topic_id: z.int().meta({ description: 'Required if creating a new post.' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
