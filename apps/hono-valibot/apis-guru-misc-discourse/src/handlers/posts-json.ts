import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const postsJsonHandler = new Hono()
  .get(
    '/posts.json',
    sValidator('query', v.partial(v.object({ before: v.string() }))),
    sValidator('header', v.object({ 'api-key': v.string(), 'api-username': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/posts.json',
    sValidator(
      'json',
      v.strictObject({
        archetype: v.optional(
          v.pipe(
            v.string(),
            v.description('Required for new private message.'),
            v.metadata({ examples: ['private_message'] }),
          ),
        ),
        category: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Optional if creating a new topic, and ignored if creating\na new post.'),
          ),
        ),
        created_at: v.optional(v.string()),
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
        raw: v.string(),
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
        title: v.optional(
          v.pipe(
            v.string(),
            v.description('Required if creating a new topic or new private message.'),
          ),
        ),
        topic_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Required if creating a new post.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
