import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const tHandler = new Hono()
  .put(
    '/t/-/:id.json',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'api-key': 'string', 'api-username': 'string' })),
    sValidator(
      'json',
      type({ 'topic?': type({ 'category_id?': 'number.integer', 'title?': 'string' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/t/external_id/:external_id.json',
    sValidator('param', type({ external_id: 'string' })),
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
    '/t/:id/bookmark.json',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'api-key': 'string', 'api-username': 'string' })),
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
    '/t/:id/invite.json',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'api-key': 'string', 'api-username': 'string' })),
    sValidator('json', type({ 'email?': 'string', 'user?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/t/:id/notifications.json',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'api-key': 'string', 'api-username': 'string' })),
    sValidator('json', type({ notification_level: "'0' | '1' | '2' | '3'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/t/:id/posts.json',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'api-key': 'string', 'api-username': 'string' })),
    sValidator('json', type({ 'post_ids[]': 'number.integer' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/t/:id/status.json',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'api-key': 'string', 'api-username': 'string' })),
    sValidator(
      'json',
      type({
        enabled: "'true' | 'false'",
        status: "'closed' | 'pinned' | 'pinned_globally' | 'archived' | 'visible'",
        'until?': type('string').describe('Only required for `pinned` and `pinned_globally`'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/t/:id/timer.json',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'api-key': 'string', 'api-username': 'string' })),
    sValidator(
      'json',
      type({
        'based_on_last_post?': 'boolean',
        'category_id?': 'number.integer',
        'status_type?': 'string',
        'time?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
