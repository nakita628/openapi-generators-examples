import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const tHandler = new Hono()
  .put(
    '/t/-/:id.json',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('header', z.object({ 'api-key': z.string(), 'api-username': z.string() })),
    sValidator(
      'json',
      z.object({
        topic: z
          .object({ category_id: z.int().exactOptional(), title: z.string().exactOptional() })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/t/external_id/:external_id.json',
    sValidator('param', z.object({ external_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/t/:id.json',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('header', z.object({ 'api-key': z.string(), 'api-username': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/t/:id.json',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('header', z.object({ 'api-key': z.string(), 'api-username': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/t/:id/bookmark.json',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('header', z.object({ 'api-key': z.string(), 'api-username': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/t/:id/change-timestamp.json',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('header', z.object({ 'api-key': z.string(), 'api-username': z.string() })),
    sValidator('json', z.object({ timestamp: z.string().meta({ examples: ['1594291380'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/t/:id/invite.json',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('header', z.object({ 'api-key': z.string(), 'api-username': z.string() })),
    sValidator(
      'json',
      z.object({ email: z.string().exactOptional(), user: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/t/:id/notifications.json',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('header', z.object({ 'api-key': z.string(), 'api-username': z.string() })),
    sValidator('json', z.object({ notification_level: z.enum(['0', '1', '2', '3']) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/t/:id/posts.json',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('header', z.object({ 'api-key': z.string(), 'api-username': z.string() })),
    sValidator('json', z.object({ 'post_ids[]': z.int() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/t/:id/status.json',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('header', z.object({ 'api-key': z.string(), 'api-username': z.string() })),
    sValidator(
      'json',
      z.object({
        enabled: z.enum(['true', 'false']),
        status: z.enum(['closed', 'pinned', 'pinned_globally', 'archived', 'visible']),
        until: z
          .string()
          .meta({
            description: 'Only required for `pinned` and `pinned_globally`',
            examples: ['2030-12-31'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/t/:id/timer.json',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('header', z.object({ 'api-key': z.string(), 'api-username': z.string() })),
    sValidator(
      'json',
      z.object({
        based_on_last_post: z.boolean().exactOptional(),
        category_id: z.int().exactOptional(),
        status_type: z.string().exactOptional(),
        time: z
          .string()
          .meta({ examples: [''] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
