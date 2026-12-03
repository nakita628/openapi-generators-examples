import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const postsJsonHandler = new Hono()
  .get(
    '/posts.json',
    sValidator(
      'query',
      type({
        'before?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/posts.json',
    sValidator(
      'json',
      type({
        'title?': type('string').describe(
          'Required if creating a new topic or new private message.',
        ),
        raw: 'string',
        'topic_id?': type('number.integer').describe('Required if creating a new post.'),
        'category?': type('number.integer').describe(
          'Optional if creating a new topic, and ignored if creating\na new post.',
        ),
        'target_recipients?': type('string').describe(
          'Required for private message, comma separated.',
        ),
        'target_usernames?': type('string').describe('Deprecated. Use target_recipients instead.'),
        'archetype?': type('string').describe('Required for new private message.'),
        'created_at?': 'string',
        'reply_to_post_number?': type('number.integer').describe(
          'Optional, the post number to reply to inside a topic.',
        ),
        'embed_url?': type('string').describe(
          'Provide a URL from a remote system to associate a forum\ntopic with that URL, typically for using Discourse as a comments\nsystem for an external blog.',
        ),
        'external_id?': type('string').describe(
          'Provide an external_id from a remote system to associate\na forum topic with that id.',
        ),
        'auto_track?': type('boolean').describe(
          'If false, the user will not track the topic. By default,\nthe user will track the topic.',
        ),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
