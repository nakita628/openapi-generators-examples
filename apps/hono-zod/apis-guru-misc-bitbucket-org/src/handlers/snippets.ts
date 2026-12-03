import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { SnippetSchema, SnippetCommentSchema } from '../components'

export const snippetsHandler = new Hono()
  .get(
    '/snippets',
    sValidator(
      'query',
      z.object({ role: z.enum(['owner', 'contributor', 'member']).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/snippets', sValidator('json', SnippetSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/snippets/:workspace',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'query',
      z.object({ role: z.enum(['owner', 'contributor', 'member']).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/snippets/:workspace',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('json', SnippetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/snippets/:workspace/:encoded_id',
    sValidator('param', z.object({ encoded_id: z.string(), workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/snippets/:workspace/:encoded_id',
    sValidator('param', z.object({ encoded_id: z.string(), workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/snippets/:workspace/:encoded_id',
    sValidator('param', z.object({ encoded_id: z.string(), workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/snippets/:workspace/:encoded_id/comments',
    sValidator('param', z.object({ encoded_id: z.string(), workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/snippets/:workspace/:encoded_id/comments',
    sValidator('param', z.object({ encoded_id: z.string(), workspace: z.string() })),
    sValidator('json', SnippetCommentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/snippets/:workspace/:encoded_id/comments/:comment_id',
    sValidator(
      'param',
      z.object({
        comment_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        encoded_id: z.string(),
        workspace: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/snippets/:workspace/:encoded_id/comments/:comment_id',
    sValidator(
      'param',
      z.object({
        comment_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        encoded_id: z.string(),
        workspace: z.string(),
      }),
    ),
    sValidator('json', SnippetCommentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/snippets/:workspace/:encoded_id/comments/:comment_id',
    sValidator(
      'param',
      z.object({
        comment_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        encoded_id: z.string(),
        workspace: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/snippets/:workspace/:encoded_id/commits',
    sValidator('param', z.object({ encoded_id: z.string(), workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/snippets/:workspace/:encoded_id/commits/:revision',
    sValidator(
      'param',
      z.object({ encoded_id: z.string(), revision: z.string(), workspace: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/snippets/:workspace/:encoded_id/files/:path',
    sValidator(
      'param',
      z.object({ encoded_id: z.string(), path: z.string(), workspace: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/snippets/:workspace/:encoded_id/watch',
    sValidator('param', z.object({ encoded_id: z.string(), workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/snippets/:workspace/:encoded_id/watch',
    sValidator('param', z.object({ encoded_id: z.string(), workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/snippets/:workspace/:encoded_id/watch',
    sValidator('param', z.object({ encoded_id: z.string(), workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/snippets/:workspace/:encoded_id/watchers',
    sValidator('param', z.object({ encoded_id: z.string(), workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/snippets/:workspace/:encoded_id/:node_id',
    sValidator(
      'param',
      z.object({ encoded_id: z.string(), node_id: z.string(), workspace: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/snippets/:workspace/:encoded_id/:node_id',
    sValidator(
      'param',
      z.object({ encoded_id: z.string(), node_id: z.string(), workspace: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/snippets/:workspace/:encoded_id/:node_id',
    sValidator(
      'param',
      z.object({ encoded_id: z.string(), node_id: z.string(), workspace: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/snippets/:workspace/:encoded_id/:node_id/files/:path',
    sValidator(
      'param',
      z.object({
        encoded_id: z.string(),
        node_id: z.string(),
        path: z.string(),
        workspace: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/snippets/:workspace/:encoded_id/:revision/diff',
    sValidator(
      'param',
      z.object({ encoded_id: z.string(), revision: z.string(), workspace: z.string() }),
    ),
    sValidator('query', z.object({ path: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/snippets/:workspace/:encoded_id/:revision/patch',
    sValidator(
      'param',
      z.object({ encoded_id: z.string(), revision: z.string(), workspace: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
