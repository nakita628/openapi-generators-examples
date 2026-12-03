import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const postsHandler = new Hono()
  .get('/posts/:id.json', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/posts/:id.json',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'json',
      type({
        'post?': type({ raw: 'string', 'edit_reason?': 'string', '+': 'reject' }),
        'bypass_bump?': type('boolean').describe(
          'Skip bumping the topic when updating the post. Requires\nstaff or TL4 permissions.',
        ),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/posts/:id.json',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
      'json',
      type({
        'force_destroy?': type('boolean').describe(
          'The `SiteSetting.can_permanently_delete` needs to be\nenabled first before this param can be used. Also this endpoint\nneeds to be called first without `force_destroy` and then followed\nup with a second call 5 minutes later with `force_destroy` to\npermanently delete.',
        ),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/posts/:id/replies.json', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/posts/:id/locked.json',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'api-key': 'string', 'api-username': 'string' })),
    sValidator(
      'json',
      type({ locked: type('string').describe('Whether to lock the post (true/false)') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
