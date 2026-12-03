import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const postsHandler = new Hono()
  .get('/posts/:id.json', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/posts/:id.json',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'json',
      z.strictObject({
        post: z
          .strictObject({ raw: z.string(), edit_reason: z.string().exactOptional() })
          .exactOptional(),
        bypass_bump: z
          .boolean()
          .meta({
            description:
              'Skip bumping the topic when updating the post. Requires\nstaff or TL4 permissions.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/posts/:id.json',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'json',
      z.strictObject({
        force_destroy: z
          .boolean()
          .meta({
            description:
              'The `SiteSetting.can_permanently_delete` needs to be\nenabled first before this param can be used. Also this endpoint\nneeds to be called first without `force_destroy` and then followed\nup with a second call 5 minutes later with `force_destroy` to\npermanently delete.',
            examples: [true],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/posts/:id/replies.json', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/posts/:id/locked.json',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('header', z.object({ 'api-key': z.string(), 'api-username': z.string() })),
    sValidator(
      'json',
      z.object({
        locked: z.string().meta({ description: 'Whether to lock the post (true/false)' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
