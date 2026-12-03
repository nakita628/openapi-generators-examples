import { t, type UnwrapSchema } from 'elysia'
import {
  BaseCollectionSchema,
  CollectionAddEditSchema,
  CollectionFullSchema,
  CollectionFullNoElementsSchema,
  ModelIdSchema,
  UUIDSchema,
} from '../../components/schemas'

export const CollectionsModel = {
  addCollectionBody: t.Intersect([
    t.Object({ uuid: t.Optional(UUIDSchema) }),
    BaseCollectionSchema,
  ]),
  addCollectionResponse200: t.Object({ Collection: t.Optional(CollectionAddEditSchema) }),
  editCollectionParams: t.Object({
    collectionId: t.Union([
      t.String({ pattern: '^\\d+$', maxLength: 10, example: '12345' }),
      t.String({ format: 'uuid', example: 'c99506a6-1255-4b71-afa5-7b8ba48c3b1b' }),
    ]),
  }),
  editCollectionResponse200: t.Object({ Collection: t.Optional(CollectionAddEditSchema) }),
  deleteCollectionParams: t.Object({
    collectionId: t.Union([
      t.String({ pattern: '^\\d+$', maxLength: 10, example: '12345' }),
      t.String({ format: 'uuid', example: 'c99506a6-1255-4b71-afa5-7b8ba48c3b1b' }),
    ]),
  }),
  deleteCollectionResponse200: t.Object({
    saved: t.Optional(t.Boolean()),
    success: t.Optional(t.Boolean()),
    name: t.Optional(t.String({ example: 'Collection deleted.' })),
    message: t.Optional(t.String({ example: 'Collection deleted.' })),
    url: t.Optional(t.String({ example: '/collections/delete/1' })),
    id: t.Optional(ModelIdSchema),
  }),
  getCollectionByIdParams: t.Object({
    collectionId: t.Union([
      t.String({ pattern: '^\\d+$', maxLength: 10, example: '12345' }),
      t.String({ format: 'uuid', example: 'c99506a6-1255-4b71-afa5-7b8ba48c3b1b' }),
    ]),
  }),
  getCollectionByIdResponse200: t.Object({ Collection: t.Optional(CollectionFullSchema) }),
  getCollectionsParams: t.Object({
    filter: t.UnionEnum(['my_collections', 'org_collections'], { default: undefined }),
  }),
  getCollectionsBody: t.Object({
    'Collection.uuid': t.Optional(t.String({ maxLength: 36, example: 'c99506a6-%' })),
    'Collection.type': t.Optional(t.String({ example: 'campaign%' })),
    'Collection.name': t.Optional(t.String({ maxLength: 191, example: 'APT Campaign%' })),
  }),
  getCollectionsResponse200: t.Array(
    t.Object({ Collection: t.Optional(CollectionFullNoElementsSchema) }),
  ),
} as const

export type CollectionsModel = {
  [k in keyof typeof CollectionsModel]: UnwrapSchema<(typeof CollectionsModel)[k]>
}
