import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CollectionCreationSchema, CollectionModificationSchema } from '../components'

export const collectionsHandler = new Hono()
  .get(
    '/collections',
    sValidator(
      'query',
      type({
        'parent?': 'string',
        'sort?': "'creationDate' | 'title'",
        'direction?': "'asc' | 'desc'",
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'next?': 'string',
        'previous?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/collections', sValidator('json', CollectionCreationSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/collections/:collection',
    sValidator('param', type({ collection: 'string' })),
    sValidator('query', type({ 'sharingKey?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/collections/:collection',
    sValidator('param', type({ collection: 'string' })),
    sValidator('json', CollectionModificationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/collections/:collection',
    sValidator('param', type({ collection: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collection/scores',
    sValidator('param', type({ collection: 'string' })),
    sValidator(
      'query',
      type({
        'sharingKey?': 'string',
        'sort?': "'creationDate' | 'modificationDate' | 'title'",
        'direction?': "'asc' | 'desc'",
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'next?': 'string',
        'previous?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/collections/:collection/scores/:score',
    sValidator('param', type({ collection: 'string', score: 'string' })),
    sValidator('query', type({ 'sharingKey?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/collections/:collection/scores/:score',
    sValidator('param', type({ collection: 'string', score: 'string' })),
    sValidator('query', type({ 'sharingKey?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/:collection/untrash',
    sValidator('param', type({ collection: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
