import { Elysia, t } from 'elysia'
import {
  ClientErrorSchema,
  CollectionSchema,
  FileSchema,
  FileBaseSchema,
  FileFullSchema,
  FileMiniSchema,
  FileVersionBaseSchema,
  FileVersionMiniSchema,
  FolderBaseSchema,
  FolderMiniSchema,
  MetadataSchema,
  MetadataBaseSchema,
  MetadataFullSchema,
  ResourceSchema,
  ResourceScopeSchema,
  SharedLinkOtpAllowlistEntrySchema,
  UserBaseSchema,
  UserMiniSchema,
} from '../../components/schemas'
import { SharedItemsModel } from './model'

export const sharedItems = new Elysia()
  .model({
    ClientError: ClientErrorSchema,
    Collection: CollectionSchema,
    File: FileSchema,
    FileBase: FileBaseSchema,
    FileFull: FileFullSchema,
    FileMini: FileMiniSchema,
    FileVersionBase: FileVersionBaseSchema,
    FileVersionMini: FileVersionMiniSchema,
    FolderBase: FolderBaseSchema,
    FolderMini: FolderMiniSchema,
    Metadata: MetadataSchema,
    MetadataBase: MetadataBaseSchema,
    MetadataFull: MetadataFullSchema,
    Resource: ResourceSchema,
    ResourceScope: ResourceScopeSchema,
    SharedLinkOtpAllowlistEntry: SharedLinkOtpAllowlistEntrySchema,
    UserBase: UserBaseSchema,
    UserMini: UserMiniSchema,
  })
  .get('/shared_items', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: SharedItemsModel.get_shared_itemsQuery,
    headers: SharedItemsModel.get_shared_itemsHeaders,
    response: { 200: 'FileFull', 304: t.Void(), default: 'ClientError' },
    detail: {
      tags: ['Shared links (Files)'],
      summary: 'Find file for shared link',
      description:
        'Returns the file represented by a shared link.\n\nA shared file can be represented by a shared link,\nwhich can originate within the current enterprise or within another.\n\nThis endpoint allows an application to retrieve information about a\nshared file when only given a shared link.\n\nThe `shared_link_permission_options` array field can be returned\nby requesting it in the `fields` query parameter.',
      operationId: 'get_shared_items',
    },
  })
