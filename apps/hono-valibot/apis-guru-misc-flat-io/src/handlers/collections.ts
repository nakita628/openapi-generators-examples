import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CollectionCreationSchema, CollectionModificationSchema } from '../components'

export const collectionsHandler = new Hono()
  .get(
    '/collections',
    sValidator(
      'query',
      v.object({
        parent: v.optional(v.string(), 'root'),
        sort: v.optional(v.picklist(['creationDate', 'title'])),
        direction: v.optional(v.picklist(['asc', 'desc'])),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
        next: v.optional(v.string()),
        previous: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/collections', sValidator('json', CollectionCreationSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/collections/:collection',
    sValidator('param', v.object({ collection: v.string() })),
    sValidator('query', v.partial(v.object({ sharingKey: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/collections/:collection',
    sValidator('param', v.object({ collection: v.string() })),
    sValidator('json', CollectionModificationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/collections/:collection',
    sValidator('param', v.object({ collection: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collection/scores',
    sValidator('param', v.object({ collection: v.string() })),
    sValidator(
      'query',
      v.object({
        sharingKey: v.optional(v.string()),
        sort: v.optional(v.picklist(['creationDate', 'modificationDate', 'title'])),
        direction: v.optional(v.picklist(['asc', 'desc'])),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
        next: v.optional(v.string()),
        previous: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/collections/:collection/scores/:score',
    sValidator('param', v.object({ collection: v.string(), score: v.string() })),
    sValidator('query', v.partial(v.object({ sharingKey: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/collections/:collection/scores/:score',
    sValidator('param', v.object({ collection: v.string(), score: v.string() })),
    sValidator('query', v.partial(v.object({ sharingKey: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/:collection/untrash',
    sValidator('param', v.object({ collection: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
