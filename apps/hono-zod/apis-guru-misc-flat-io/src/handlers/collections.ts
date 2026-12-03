import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CollectionCreationSchema, CollectionModificationSchema } from '../components'

export const collectionsHandler = new Hono()
  .get(
    '/collections',
    sValidator(
      'query',
      z.object({
        parent: z.string().default('root').exactOptional(),
        sort: z.enum(['creationDate', 'title']).exactOptional(),
        direction: z.enum(['asc', 'desc']).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(25)
          .exactOptional(),
        next: z.string().exactOptional(),
        previous: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/collections', sValidator('json', CollectionCreationSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/collections/:collection',
    sValidator('param', z.object({ collection: z.string() })),
    sValidator('query', z.object({ sharingKey: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/collections/:collection',
    sValidator('param', z.object({ collection: z.string() })),
    sValidator('json', CollectionModificationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/collections/:collection',
    sValidator('param', z.object({ collection: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collection/scores',
    sValidator('param', z.object({ collection: z.string() })),
    sValidator(
      'query',
      z.object({
        sharingKey: z.string().exactOptional(),
        sort: z.enum(['creationDate', 'modificationDate', 'title']).exactOptional(),
        direction: z.enum(['asc', 'desc']).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(25)
          .exactOptional(),
        next: z.string().exactOptional(),
        previous: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/collections/:collection/scores/:score',
    sValidator('param', z.object({ collection: z.string(), score: z.string() })),
    sValidator('query', z.object({ sharingKey: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/collections/:collection/scores/:score',
    sValidator('param', z.object({ collection: z.string(), score: z.string() })),
    sValidator('query', z.object({ sharingKey: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/:collection/untrash',
    sValidator('param', z.object({ collection: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
