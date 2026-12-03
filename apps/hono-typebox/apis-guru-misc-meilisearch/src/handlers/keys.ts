import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const keysHandler = new Hono()
  .get(
    '/keys',
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(Type.String({ examples: ['0'] })),
        limit: Type.Optional(Type.String({ examples: ['10'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/keys',
    tbValidator(
      'json',
      Type.Object({
        actions: Type.Optional(
          Type.Array(Type.String({ examples: ['documents.add'] }), {
            examples: [['documents.add', 'documents.delete']],
          }),
        ),
        description: Type.Optional(
          Type.String({ examples: ['Key to add and delete documents, in `books` index.'] }),
        ),
        expiresAt: Type.Optional(Type.Union([Type.Any({ examples: [null] }), Type.Null()])),
        indexes: Type.Optional(
          Type.Array(Type.String({ examples: ['books'] }), { examples: [['books']] }),
        ),
        name: Type.Optional(Type.String({ examples: ['docs-key'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/keys/L8l05tFb188aab693735bbaf1f898b9902fb39f865160d39dddba2b47b940115a0430705', (c) => { throw new Error('Not implemented') })
  .delete(
    '/keys/kN2aK9EO8a7b627e425717d9196c8081552ca004e513545ed178f8a56981dbd3080d4a5b',
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/keys/wYZjGJyBcdb0621b97999c233246a8ec0a35d0fcd9a6417ef8ccee0c8978b64b123af2dd',
    tbValidator(
      'json',
      Type.Object({
        description: Type.Optional(
          Type.String({
            examples: [
              'Key to add and delete documents, but also to create indexes, in `book` index.',
            ],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
