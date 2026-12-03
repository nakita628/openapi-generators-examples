import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { UUIDSchema, CollectionIdSchema, BaseCollectionSchema } from '../components'

export const collectionsHandler = new Hono()
  .post(
    '/collections/add',
    sValidator(
      'json',
      z.intersection(z.object({ uuid: UUIDSchema.exactOptional() }), BaseCollectionSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/edit/:collectionId',
    sValidator('param', z.object({ collectionId: z.union([CollectionIdSchema, UUIDSchema]) })),
    sValidator('json', BaseCollectionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/collections/delete/:collectionId',
    sValidator('param', z.object({ collectionId: z.union([CollectionIdSchema, UUIDSchema]) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/view/:collectionId',
    sValidator('param', z.object({ collectionId: z.union([CollectionIdSchema, UUIDSchema]) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/index/:filter',
    sValidator('param', z.object({ filter: z.enum(['my_collections', 'org_collections']) })),
    sValidator(
      'json',
      z.object({
        'Collection.uuid': z
          .string()
          .max(36)
          .meta({ examples: ['c99506a6-%'] })
          .exactOptional(),
        'Collection.type': z
          .string()
          .meta({ examples: ['campaign%'] })
          .exactOptional(),
        'Collection.name': z
          .string()
          .max(191)
          .meta({ examples: ['APT Campaign%'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
