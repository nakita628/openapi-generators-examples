import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { SnippetSchema, SnippetCommentSchema } from '../components'

export const snippetsHandler = new Hono()
  .get(
    '/snippets',
    tbValidator(
      'query',
      Type.Object({
        role: Type.Optional(
          Type.Union([Type.Literal('owner'), Type.Literal('contributor'), Type.Literal('member')]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/snippets', tbValidator('json', SnippetSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/snippets/:workspace',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        role: Type.Optional(
          Type.Union([Type.Literal('owner'), Type.Literal('contributor'), Type.Literal('member')]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/snippets/:workspace',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('json', SnippetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/snippets/:workspace/:encoded_id',
    tbValidator('param', Type.Object({ encoded_id: Type.String(), workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/snippets/:workspace/:encoded_id',
    tbValidator('param', Type.Object({ encoded_id: Type.String(), workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/snippets/:workspace/:encoded_id',
    tbValidator('param', Type.Object({ encoded_id: Type.String(), workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/snippets/:workspace/:encoded_id/comments',
    tbValidator('param', Type.Object({ encoded_id: Type.String(), workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/snippets/:workspace/:encoded_id/comments',
    tbValidator('param', Type.Object({ encoded_id: Type.String(), workspace: Type.String() })),
    tbValidator('json', SnippetCommentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/snippets/:workspace/:encoded_id/comments/:comment_id',
    tbValidator(
      'param',
      Type.Object({
        comment_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        encoded_id: Type.String(),
        workspace: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/snippets/:workspace/:encoded_id/comments/:comment_id',
    tbValidator(
      'param',
      Type.Object({
        comment_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        encoded_id: Type.String(),
        workspace: Type.String(),
      }),
    ),
    tbValidator('json', SnippetCommentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/snippets/:workspace/:encoded_id/comments/:comment_id',
    tbValidator(
      'param',
      Type.Object({
        comment_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        encoded_id: Type.String(),
        workspace: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/snippets/:workspace/:encoded_id/commits',
    tbValidator('param', Type.Object({ encoded_id: Type.String(), workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/snippets/:workspace/:encoded_id/commits/:revision',
    tbValidator(
      'param',
      Type.Object({ encoded_id: Type.String(), revision: Type.String(), workspace: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/snippets/:workspace/:encoded_id/files/:path',
    tbValidator(
      'param',
      Type.Object({ encoded_id: Type.String(), path: Type.String(), workspace: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/snippets/:workspace/:encoded_id/watch',
    tbValidator('param', Type.Object({ encoded_id: Type.String(), workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/snippets/:workspace/:encoded_id/watch',
    tbValidator('param', Type.Object({ encoded_id: Type.String(), workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/snippets/:workspace/:encoded_id/watch',
    tbValidator('param', Type.Object({ encoded_id: Type.String(), workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/snippets/:workspace/:encoded_id/watchers',
    tbValidator('param', Type.Object({ encoded_id: Type.String(), workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/snippets/:workspace/:encoded_id/:node_id',
    tbValidator(
      'param',
      Type.Object({ encoded_id: Type.String(), node_id: Type.String(), workspace: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/snippets/:workspace/:encoded_id/:node_id',
    tbValidator(
      'param',
      Type.Object({ encoded_id: Type.String(), node_id: Type.String(), workspace: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/snippets/:workspace/:encoded_id/:node_id',
    tbValidator(
      'param',
      Type.Object({ encoded_id: Type.String(), node_id: Type.String(), workspace: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/snippets/:workspace/:encoded_id/:node_id/files/:path',
    tbValidator(
      'param',
      Type.Object({
        encoded_id: Type.String(),
        node_id: Type.String(),
        path: Type.String(),
        workspace: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/snippets/:workspace/:encoded_id/:revision/diff',
    tbValidator(
      'param',
      Type.Object({ encoded_id: Type.String(), revision: Type.String(), workspace: Type.String() }),
    ),
    tbValidator('query', Type.Object({ path: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/snippets/:workspace/:encoded_id/:revision/patch',
    tbValidator(
      'param',
      Type.Object({ encoded_id: Type.String(), revision: Type.String(), workspace: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
