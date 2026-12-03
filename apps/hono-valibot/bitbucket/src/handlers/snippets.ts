import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { SnippetCommentSchema, SnippetSchema } from '../components'

export const snippetsHandler = new Hono()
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
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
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
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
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
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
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
