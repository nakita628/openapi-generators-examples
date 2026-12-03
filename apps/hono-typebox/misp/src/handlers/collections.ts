import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { UUIDSchema, CollectionIdSchema, BaseCollectionSchema } from '../components'

export const collectionsHandler = new Hono()
  .post(
    '/collections/add',
    tbValidator(
      'json',
      Type.Intersect([Type.Object({ uuid: Type.Optional(UUIDSchema) }), BaseCollectionSchema]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/edit/:collectionId',
    tbValidator(
      'param',
      Type.Object({ collectionId: Type.Union([CollectionIdSchema, UUIDSchema]) }),
    ),
    tbValidator('json', BaseCollectionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/collections/delete/:collectionId',
    tbValidator(
      'param',
      Type.Object({ collectionId: Type.Union([CollectionIdSchema, UUIDSchema]) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/view/:collectionId',
    tbValidator(
      'param',
      Type.Object({ collectionId: Type.Union([CollectionIdSchema, UUIDSchema]) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/index/:filter',
    tbValidator(
      'param',
      Type.Object({
        filter: Type.Union([Type.Literal('my_collections'), Type.Literal('org_collections')]),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        'Collection.uuid': Type.Optional(Type.String({ maxLength: 36, examples: ['c99506a6-%'] })),
        'Collection.type': Type.Optional(Type.String({ examples: ['campaign%'] })),
        'Collection.name': Type.Optional(
          Type.String({ maxLength: 191, examples: ['APT Campaign%'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
