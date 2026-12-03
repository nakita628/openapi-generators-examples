import { Elysia } from 'elysia'
import {
  ClientErrorSchema,
  CollectionSchema,
  CollectionsSchema,
  FileSchema,
  FileBaseSchema,
  FileFullSchema,
  FileMiniSchema,
  FileVersionBaseSchema,
  FileVersionMiniSchema,
  FolderBaseSchema,
  FolderMiniSchema,
  ItemSchema,
  ItemsOffsetPaginatedSchema,
  MetadataSchema,
  MetadataBaseSchema,
  MetadataFullSchema,
  ResourceSchema,
  ResourceScopeSchema,
  SharedLinkOtpAllowlistEntrySchema,
  UserBaseSchema,
  UserMiniSchema,
  WebLinkSchema,
  WebLinkBaseSchema,
  WebLinkMiniSchema,
} from '../../components/schemas'
import { CollectionsModel } from './model'

export const collections = new Elysia()
  .model({
    ClientError: ClientErrorSchema,
    Collection: CollectionSchema,
    Collections: CollectionsSchema,
    File: FileSchema,
    FileBase: FileBaseSchema,
    FileFull: FileFullSchema,
    FileMini: FileMiniSchema,
    FileVersionBase: FileVersionBaseSchema,
    FileVersionMini: FileVersionMiniSchema,
    FolderBase: FolderBaseSchema,
    FolderMini: FolderMiniSchema,
    Item: ItemSchema,
    ItemsOffsetPaginated: ItemsOffsetPaginatedSchema,
    Metadata: MetadataSchema,
    MetadataBase: MetadataBaseSchema,
    MetadataFull: MetadataFullSchema,
    Resource: ResourceSchema,
    ResourceScope: ResourceScopeSchema,
    SharedLinkOtpAllowlistEntry: SharedLinkOtpAllowlistEntrySchema,
    UserBase: UserBaseSchema,
    UserMini: UserMiniSchema,
    WebLink: WebLinkSchema,
    WebLinkBase: WebLinkBaseSchema,
    WebLinkMini: WebLinkMiniSchema,
  })
  .get('/collections', ({ query }) => { throw new Error('Not implemented') }, {
    query: CollectionsModel.get_collectionsQuery,
    response: { 200: 'Collections', default: 'ClientError' },
    detail: {
      tags: ['Collections'],
      summary: 'List all collections',
      description:
        'Retrieves all collections for a given user.\n\nCurrently, only the `favorites` collection\nis supported.',
      operationId: 'get_collections',
    },
  })
  .get('/collections/:collection_id/items', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CollectionsModel.get_collections_id_itemsParams,
    query: CollectionsModel.get_collections_id_itemsQuery,
    response: { 200: 'ItemsOffsetPaginated', default: 'ClientError' },
    detail: {
      tags: ['Collections'],
      summary: 'List collection items',
      description: 'Retrieves the files and/or folders contained within\nthis collection.',
      operationId: 'get_collections_id_items',
    },
  })
  .get('/collections/:collection_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CollectionsModel.get_collections_idParams,
    response: { 200: 'Collection', default: 'ClientError' },
    detail: {
      tags: ['Collections'],
      summary: 'Get collection by ID',
      description: 'Retrieves a collection by its ID.',
      operationId: 'get_collections_id',
    },
  })
