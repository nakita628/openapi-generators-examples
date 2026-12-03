import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const postsHandler = new Hono()
  .get('/posts/:id.json', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/posts/:id.json',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.strictObject({
          post: v.strictObject({ raw: v.string(), edit_reason: v.optional(v.string()) }),
          bypass_bump: v.pipe(
            v.boolean(),
            v.description(
              'Skip bumping the topic when updating the post. Requires\nstaff or TL4 permissions.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/posts/:id.json',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.strictObject({
          force_destroy: v.pipe(
            v.boolean(),
            v.description(
              'The `SiteSetting.can_permanently_delete` needs to be\nenabled first before this param can be used. Also this endpoint\nneeds to be called first without `force_destroy` and then followed\nup with a second call 5 minutes later with `force_destroy` to\npermanently delete.',
            ),
            v.metadata({ examples: [true] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/posts/:id/replies.json', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/posts/:id/locked.json',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('header', v.object({ 'api-key': v.string(), 'api-username': v.string() })),
    sValidator(
      'json',
      v.object({
        locked: v.pipe(v.string(), v.description('Whether to lock the post (true/false)')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
