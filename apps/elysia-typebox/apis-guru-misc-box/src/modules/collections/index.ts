import { Elysia } from 'elysia'
import {
  ClientErrorSchema,
  CollectionSchema,
  CollectionsSchema,
  FileBaseSchema,
  FileMiniSchema,
  FileVersionBaseSchema,
  FileVersionMiniSchema,
  FolderBaseSchema,
  FolderMiniSchema,
  ItemsSchema,
  WebLinkBaseSchema,
  WebLinkMiniSchema,
} from '../../components/schemas'
import { CollectionsModel } from './model'

export const collections = new Elysia()
  .model({
    ClientError: ClientErrorSchema,
    Collection: CollectionSchema,
    Collections: CollectionsSchema,
    FileBase: FileBaseSchema,
    FileMini: FileMiniSchema,
    FileVersionBase: FileVersionBaseSchema,
    FileVersionMini: FileVersionMiniSchema,
    FolderBase: FolderBaseSchema,
    FolderMini: FolderMiniSchema,
    Items: ItemsSchema,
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
    response: { 200: 'Items', default: 'ClientError' },
    detail: {
      tags: ['Collections'],
      summary: 'List collection items',
      description: 'Retrieves the files and/or folders contained within\nthis collection.',
      operationId: 'get_collections_id_items',
    },
  })
