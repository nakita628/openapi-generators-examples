import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const tHandler = new Hono()
  .get(
    '/t/:id/posts.json',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('header', v.object({ 'api-key': v.string(), 'api-username': v.string() })),
    sValidator('json', v.object({ 'post_ids[]': v.pipe(v.number(), v.integer()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/t/:id.json',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('header', v.object({ 'api-key': v.string(), 'api-username': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/t/:id.json',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('header', v.object({ 'api-key': v.string(), 'api-username': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/t/-/:id.json',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('header', v.object({ 'api-key': v.string(), 'api-username': v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          topic: v.partial(
            v.object({ title: v.string(), category_id: v.pipe(v.number(), v.integer()) }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/t/:id/invite.json',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('header', v.object({ 'api-key': v.string(), 'api-username': v.string() })),
    sValidator('json', v.partial(v.object({ user: v.string(), email: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/t/:id/invite-group.json',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('header', v.object({ 'api-key': v.string(), 'api-username': v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          group: v.pipe(v.string(), v.description('The name of the group to invite')),
          should_notify: v.pipe(
            v.boolean(),
            v.description('Whether to notify the group, it defaults to true'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/t/:id/bookmark.json',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('header', v.object({ 'api-key': v.string(), 'api-username': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/t/:id/status.json',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('header', v.object({ 'api-key': v.string(), 'api-username': v.string() })),
    sValidator(
      'json',
      v.object({
        status: v.picklist(['closed', 'pinned', 'pinned_globally', 'archived', 'visible']),
        enabled: v.picklist(['true', 'false']),
        until: v.optional(
          v.pipe(
            v.string(),
            v.description('Only required for `pinned` and `pinned_globally`'),
            v.metadata({ examples: ['2030-12-31'] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/t/:id/notifications.json',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('header', v.object({ 'api-key': v.string(), 'api-username': v.string() })),
    sValidator('json', v.object({ notification_level: v.picklist(['0', '1', '2', '3']) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/t/:id/change-timestamp.json',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('header', v.object({ 'api-key': v.string(), 'api-username': v.string() })),
    sValidator(
      'json',
      v.object({ timestamp: v.pipe(v.string(), v.metadata({ examples: ['1594291380'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/t/:id/timer.json',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('header', v.object({ 'api-key': v.string(), 'api-username': v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          time: v.pipe(v.string(), v.metadata({ examples: [''] })),
          status_type: v.string(),
          based_on_last_post: v.boolean(),
          category_id: v.pipe(v.number(), v.integer()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/t/external_id/:external_id.json',
    sValidator('param', v.object({ external_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
