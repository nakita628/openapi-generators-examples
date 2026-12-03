import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const postsJsonHandler = new Hono()
  .get(
    '/posts.json',
    sValidator(
      'query',
      v.partial(
        v.object({
          before: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/posts.json',
    sValidator(
      'json',
      v.strictObject({
        title: v.optional(
          v.pipe(
            v.string(),
            v.description('Required if creating a new topic or new private message.'),
          ),
        ),
        raw: v.string(),
        topic_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Required if creating a new post.'),
          ),
        ),
        category: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Optional if creating a new topic, and ignored if creating\na new post.'),
          ),
        ),
        target_recipients: v.optional(
          v.pipe(
            v.string(),
            v.description('Required for private message, comma separated.'),
            v.metadata({ examples: ['blake,sam'] }),
          ),
        ),
        target_usernames: v.optional(
          v.pipe(
            v.string(),
            v.description('Deprecated. Use target_recipients instead.'),
            v.metadata({ deprecated: true }),
          ),
        ),
        archetype: v.optional(
          v.pipe(
            v.string(),
            v.description('Required for new private message.'),
            v.metadata({ examples: ['private_message'] }),
          ),
        ),
        created_at: v.optional(v.string()),
        reply_to_post_number: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Optional, the post number to reply to inside a topic.'),
          ),
        ),
        embed_url: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Provide a URL from a remote system to associate a forum\ntopic with that URL, typically for using Discourse as a comments\nsystem for an external blog.',
            ),
          ),
        ),
        external_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Provide an external_id from a remote system to associate\na forum topic with that id.',
            ),
          ),
        ),
        auto_track: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If false, the user will not track the topic. By default,\nthe user will track the topic.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
