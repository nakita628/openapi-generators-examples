import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { SnippetSchema, SnippetCommentSchema } from '../components'

export const snippetsHandler = new Hono()
  .get(
    '/snippets',
    sValidator(
      'query',
      v.partial(v.object({ role: v.picklist(['owner', 'contributor', 'member']) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/snippets', sValidator('json', SnippetSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/snippets/:workspace',
    sValidator('param', v.object({ workspace: v.string() })),
    sValidator(
      'query',
      v.partial(v.object({ role: v.picklist(['owner', 'contributor', 'member']) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/snippets/:workspace',
    sValidator('param', v.object({ workspace: v.string() })),
    sValidator('json', SnippetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/snippets/:workspace/:encoded_id',
    sValidator('param', v.object({ encoded_id: v.string(), workspace: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/snippets/:workspace/:encoded_id',
    sValidator('param', v.object({ encoded_id: v.string(), workspace: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/snippets/:workspace/:encoded_id',
    sValidator('param', v.object({ encoded_id: v.string(), workspace: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/snippets/:workspace/:encoded_id/comments',
    sValidator('param', v.object({ encoded_id: v.string(), workspace: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/snippets/:workspace/:encoded_id/comments',
    sValidator('param', v.object({ encoded_id: v.string(), workspace: v.string() })),
    sValidator('json', SnippetCommentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/snippets/:workspace/:encoded_id/comments/:comment_id',
    sValidator(
      'param',
      v.object({
        comment_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        encoded_id: v.string(),
        workspace: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/snippets/:workspace/:encoded_id/comments/:comment_id',
    sValidator(
      'param',
      v.object({
        comment_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        encoded_id: v.string(),
        workspace: v.string(),
      }),
    ),
    sValidator('json', SnippetCommentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/snippets/:workspace/:encoded_id/comments/:comment_id',
    sValidator(
      'param',
      v.object({
        comment_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        encoded_id: v.string(),
        workspace: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/snippets/:workspace/:encoded_id/commits',
    sValidator('param', v.object({ encoded_id: v.string(), workspace: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/snippets/:workspace/:encoded_id/commits/:revision',
    sValidator(
      'param',
      v.object({ encoded_id: v.string(), revision: v.string(), workspace: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/snippets/:workspace/:encoded_id/files/:path',
    sValidator(
      'param',
      v.object({ encoded_id: v.string(), path: v.string(), workspace: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/snippets/:workspace/:encoded_id/watch',
    sValidator('param', v.object({ encoded_id: v.string(), workspace: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/snippets/:workspace/:encoded_id/watch',
    sValidator('param', v.object({ encoded_id: v.string(), workspace: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/snippets/:workspace/:encoded_id/watch',
    sValidator('param', v.object({ encoded_id: v.string(), workspace: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/snippets/:workspace/:encoded_id/watchers',
    sValidator('param', v.object({ encoded_id: v.string(), workspace: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/snippets/:workspace/:encoded_id/:node_id',
    sValidator(
      'param',
      v.object({ encoded_id: v.string(), node_id: v.string(), workspace: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/snippets/:workspace/:encoded_id/:node_id',
    sValidator(
      'param',
      v.object({ encoded_id: v.string(), node_id: v.string(), workspace: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/snippets/:workspace/:encoded_id/:node_id',
    sValidator(
      'param',
      v.object({ encoded_id: v.string(), node_id: v.string(), workspace: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/snippets/:workspace/:encoded_id/:node_id/files/:path',
    sValidator(
      'param',
      v.object({
        encoded_id: v.string(),
        node_id: v.string(),
        path: v.string(),
        workspace: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/snippets/:workspace/:encoded_id/:revision/diff',
    sValidator(
      'param',
      v.object({ encoded_id: v.string(), revision: v.string(), workspace: v.string() }),
    ),
    sValidator('query', v.partial(v.object({ path: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/snippets/:workspace/:encoded_id/:revision/patch',
    sValidator(
      'param',
      v.object({ encoded_id: v.string(), revision: v.string(), workspace: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
