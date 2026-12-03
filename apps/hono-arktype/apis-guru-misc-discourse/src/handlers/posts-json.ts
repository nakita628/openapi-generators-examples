import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const postsJsonHandler = new Hono()
  .get(
    '/posts.json',
    sValidator('query', type({ 'before?': 'string' })),
    sValidator('header', type({ 'api-key': 'string', 'api-username': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/posts.json',
    sValidator(
      'json',
      type({
        'archetype?': type('string').describe('Required for new private message.'),
        'category?': type('number.integer').describe(
          'Optional if creating a new topic, and ignored if creating\na new post.',
        ),
        'created_at?': 'string',
        'embed_url?': type('string').describe(
          'Provide a URL from a remote system to associate a forum\ntopic with that URL, typically for using Discourse as a comments\nsystem for an external blog.',
        ),
        'external_id?': type('string').describe(
          'Provide an external_id from a remote system to associate\na forum topic with that id.',
        ),
        raw: 'string',
        'target_recipients?': type('string').describe(
          'Required for private message, comma separated.',
        ),
        'target_usernames?': type('string').describe('Deprecated. Use target_recipients instead.'),
        'title?': type('string').describe(
          'Required if creating a new topic or new private message.',
        ),
        'topic_id?': type('number.integer').describe('Required if creating a new post.'),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
