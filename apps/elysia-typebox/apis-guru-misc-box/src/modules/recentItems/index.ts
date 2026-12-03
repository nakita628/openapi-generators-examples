import { Elysia } from 'elysia'
import {
  ClientErrorSchema,
  FileSchema,
  FileBaseSchema,
  FileMiniSchema,
  FileVersionBaseSchema,
  FileVersionMiniSchema,
  FolderSchema,
  FolderBaseSchema,
  FolderMiniSchema,
  ItemsSchema,
  RecentItemSchema,
  RecentItemsSchema,
  UserBaseSchema,
  UserMiniSchema,
  WebLinkSchema,
  WebLinkBaseSchema,
  WebLinkMiniSchema,
} from '../../components/schemas'
import { RecentItemsModel } from './model'

export const recentItems = new Elysia()
  .model({
    ClientError: ClientErrorSchema,
    File: FileSchema,
    FileBase: FileBaseSchema,
    FileMini: FileMiniSchema,
    FileVersionBase: FileVersionBaseSchema,
    FileVersionMini: FileVersionMiniSchema,
    Folder: FolderSchema,
    FolderBase: FolderBaseSchema,
    FolderMini: FolderMiniSchema,
    Items: ItemsSchema,
    RecentItem: RecentItemSchema,
    RecentItems: RecentItemsSchema,
    UserBase: UserBaseSchema,
    UserMini: UserMiniSchema,
    WebLink: WebLinkSchema,
    WebLinkBase: WebLinkBaseSchema,
    WebLinkMini: WebLinkMiniSchema,
  })
  .get('/recent_items', ({ query }) => { throw new Error('Not implemented') }, {
    query: RecentItemsModel.get_recent_itemsQuery,
    response: { 200: 'RecentItems', default: 'ClientError' },
    detail: {
      tags: ['Recent items'],
      summary: 'List recently accessed items',
      description:
        'Returns information about the recent items accessed\nby a user, either in the last 90 days or up to the last\n1000 items accessed.',
      operationId: 'get_recent_items',
    },
  })
