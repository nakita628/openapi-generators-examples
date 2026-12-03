import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { SnippetSchema, SnippetCommentSchema } from '../components'

export const snippetsHandler = new Hono()
  .get(
    '/snippets',
    sValidator('query', type({ 'role?': "'owner' | 'contributor' | 'member'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/snippets', sValidator('json', SnippetSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/snippets/:workspace',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('query', type({ 'role?': "'owner' | 'contributor' | 'member'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/snippets/:workspace',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('json', SnippetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/snippets/:workspace/:encoded_id',
    sValidator('param', type({ encoded_id: 'string', workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/snippets/:workspace/:encoded_id',
    sValidator('param', type({ encoded_id: 'string', workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/snippets/:workspace/:encoded_id',
    sValidator('param', type({ encoded_id: 'string', workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/snippets/:workspace/:encoded_id/comments',
    sValidator('param', type({ encoded_id: 'string', workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/snippets/:workspace/:encoded_id/comments',
    sValidator('param', type({ encoded_id: 'string', workspace: 'string' })),
    sValidator('json', SnippetCommentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/snippets/:workspace/:encoded_id/comments/:comment_id',
    sValidator(
      'param',
      type({
        comment_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        encoded_id: 'string',
        workspace: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/snippets/:workspace/:encoded_id/comments/:comment_id',
    sValidator(
      'param',
      type({
        comment_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        encoded_id: 'string',
        workspace: 'string',
      }),
    ),
    sValidator('json', SnippetCommentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/snippets/:workspace/:encoded_id/comments/:comment_id',
    sValidator(
      'param',
      type({
        comment_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        encoded_id: 'string',
        workspace: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/snippets/:workspace/:encoded_id/commits',
    sValidator('param', type({ encoded_id: 'string', workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/snippets/:workspace/:encoded_id/commits/:revision',
    sValidator('param', type({ encoded_id: 'string', revision: 'string', workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/snippets/:workspace/:encoded_id/files/:path',
    sValidator('param', type({ encoded_id: 'string', path: 'string', workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/snippets/:workspace/:encoded_id/watch',
    sValidator('param', type({ encoded_id: 'string', workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/snippets/:workspace/:encoded_id/watch',
    sValidator('param', type({ encoded_id: 'string', workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/snippets/:workspace/:encoded_id/watch',
    sValidator('param', type({ encoded_id: 'string', workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/snippets/:workspace/:encoded_id/watchers',
    sValidator('param', type({ encoded_id: 'string', workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/snippets/:workspace/:encoded_id/:node_id',
    sValidator('param', type({ encoded_id: 'string', node_id: 'string', workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/snippets/:workspace/:encoded_id/:node_id',
    sValidator('param', type({ encoded_id: 'string', node_id: 'string', workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/snippets/:workspace/:encoded_id/:node_id',
    sValidator('param', type({ encoded_id: 'string', node_id: 'string', workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/snippets/:workspace/:encoded_id/:node_id/files/:path',
    sValidator(
      'param',
      type({ encoded_id: 'string', node_id: 'string', path: 'string', workspace: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/snippets/:workspace/:encoded_id/:revision/diff',
    sValidator('param', type({ encoded_id: 'string', revision: 'string', workspace: 'string' })),
    sValidator('query', type({ 'path?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/snippets/:workspace/:encoded_id/:revision/patch',
    sValidator('param', type({ encoded_id: 'string', revision: 'string', workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
