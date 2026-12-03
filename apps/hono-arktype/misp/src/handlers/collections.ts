import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UUIDSchema, CollectionIdSchema, BaseCollectionSchema } from '../components'

export const collectionsHandler = new Hono()
  .post(
    '/collections/add',
    sValidator('json', type(type({ 'uuid?': UUIDSchema })).and(BaseCollectionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/edit/:collectionId',
    sValidator('param', type({ collectionId: type(CollectionIdSchema).or(UUIDSchema) })),
    sValidator('json', BaseCollectionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/collections/delete/:collectionId',
    sValidator('param', type({ collectionId: type(CollectionIdSchema).or(UUIDSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/view/:collectionId',
    sValidator('param', type({ collectionId: type(CollectionIdSchema).or(UUIDSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/index/:filter',
    sValidator('param', type({ filter: "'my_collections' | 'org_collections'" })),
    sValidator(
      'json',
      type({
        'Collection.uuid?': type('string').narrow(
          (data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'),
        ),
        'Collection.type?': 'string',
        'Collection.name?': type('string').narrow(
          (data, ctx) => [...data].length <= 191 || ctx.mustBe('at most 191 characters'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
