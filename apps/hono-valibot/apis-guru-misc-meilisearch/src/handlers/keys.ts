import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const keysHandler = new Hono()
  .get(
    '/keys',
    sValidator(
      'query',
      v.partial(
        v.object({
          offset: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
          limit: v.pipe(v.string(), v.metadata({ examples: ['10'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/keys',
    sValidator(
      'json',
      v.partial(
        v.object({
          actions: v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: ['documents.add'] }))),
            v.metadata({ examples: [['documents.add', 'documents.delete']] }),
          ),
          description: v.pipe(
            v.string(),
            v.metadata({ examples: ['Key to add and delete documents, in `books` index.'] }),
          ),
          expiresAt: v.pipe(v.nullable(v.any()), v.metadata({ examples: [null] })),
          indexes: v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: ['books'] }))),
            v.metadata({ examples: [['books']] }),
          ),
          name: v.pipe(v.string(), v.metadata({ examples: ['docs-key'] })),
        }),
      ),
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
    sValidator(
      'json',
      v.partial(
        v.object({
          description: v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'Key to add and delete documents, but also to create indexes, in `book` index.',
              ],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
