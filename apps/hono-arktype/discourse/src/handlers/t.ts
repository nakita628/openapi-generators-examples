import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const tHandler = new Hono()
  .get(
    '/t/:id/posts.json',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'api-key': 'string', 'api-username': 'string' })),
    sValidator('json', type({ 'post_ids[]': 'number.integer' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/t/:id.json',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'api-key': 'string', 'api-username': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/t/:id.json',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'api-key': 'string', 'api-username': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/t/-/:id.json',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'api-key': 'string', 'api-username': 'string' })),
    sValidator(
      'json',
      type({ 'topic?': type({ 'title?': 'string', 'category_id?': 'number.integer' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/t/:id/invite.json',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'api-key': 'string', 'api-username': 'string' })),
    sValidator('json', type({ 'user?': 'string', 'email?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/t/:id/invite-group.json',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'api-key': 'string', 'api-username': 'string' })),
    sValidator(
      'json',
      type({
        'group?': type('string').describe('The name of the group to invite'),
        'should_notify?': type('boolean').describe(
          'Whether to notify the group, it defaults to true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/t/:id/bookmark.json',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'api-key': 'string', 'api-username': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/t/:id/status.json',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'api-key': 'string', 'api-username': 'string' })),
    sValidator(
      'json',
      type({
        status: "'closed' | 'pinned' | 'pinned_globally' | 'archived' | 'visible'",
        enabled: "'true' | 'false'",
        'until?': type('string').describe('Only required for `pinned` and `pinned_globally`'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/t/:id/notifications.json',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'api-key': 'string', 'api-username': 'string' })),
    sValidator('json', type({ notification_level: "'0' | '1' | '2' | '3'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/t/:id/change-timestamp.json',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'api-key': 'string', 'api-username': 'string' })),
    sValidator('json', type({ timestamp: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/t/:id/timer.json',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'api-key': 'string', 'api-username': 'string' })),
    sValidator(
      'json',
      type({
        'time?': 'string',
        'status_type?': 'string',
        'based_on_last_post?': 'boolean',
        'category_id?': 'number.integer',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/t/external_id/:external_id.json',
    sValidator('param', type({ external_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
