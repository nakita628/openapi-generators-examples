import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { UUIDSchema, CollectionIdSchema, BaseCollectionSchema } from '../components'

export const collectionsHandler = new Hono()
  .post(
    '/collections/add',
    sValidator(
      'json',
      v.intersect([v.partial(v.object({ uuid: UUIDSchema })), BaseCollectionSchema]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/edit/:collectionId',
    sValidator('param', v.object({ collectionId: v.union([CollectionIdSchema, UUIDSchema]) })),
    sValidator('json', BaseCollectionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/collections/delete/:collectionId',
    sValidator('param', v.object({ collectionId: v.union([CollectionIdSchema, UUIDSchema]) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/view/:collectionId',
    sValidator('param', v.object({ collectionId: v.union([CollectionIdSchema, UUIDSchema]) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/index/:filter',
    sValidator('param', v.object({ filter: v.picklist(['my_collections', 'org_collections']) })),
    sValidator(
      'json',
      v.partial(
        v.object({
          'Collection.uuid': v.pipe(
            v.pipe(v.string(), v.maxCodePoints(36)),
            v.metadata({ examples: ['c99506a6-%'] }),
          ),
          'Collection.type': v.pipe(v.string(), v.metadata({ examples: ['campaign%'] })),
          'Collection.name': v.pipe(
            v.pipe(v.string(), v.maxCodePoints(191)),
            v.metadata({ examples: ['APT Campaign%'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
