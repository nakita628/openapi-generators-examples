import { Elysia, t } from 'elysia'
import {
  ClientErrorSchema,
  FileBaseSchema,
  FileMiniSchema,
  FileVersionBaseSchema,
  FileVersionMiniSchema,
  FolderSchema,
  FolderBaseSchema,
  FolderMiniSchema,
  ItemsSchema,
  UserBaseSchema,
  UserMiniSchema,
  WebLinkBaseSchema,
  WebLinkMiniSchema,
} from '../../components/schemas'
import { SharedItemsFoldersModel } from './model'

export const sharedItemsFolders = new Elysia()
  .model({
    ClientError: ClientErrorSchema,
    FileBase: FileBaseSchema,
    FileMini: FileMiniSchema,
    FileVersionBase: FileVersionBaseSchema,
    FileVersionMini: FileVersionMiniSchema,
    Folder: FolderSchema,
    FolderBase: FolderBaseSchema,
    FolderMini: FolderMiniSchema,
    Items: ItemsSchema,
    UserBase: UserBaseSchema,
    UserMini: UserMiniSchema,
    WebLinkBase: WebLinkBaseSchema,
    WebLinkMini: WebLinkMiniSchema,
  })
  .get('/shared_items#folders', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: SharedItemsFoldersModel.getSharedItemsFoldersQuery,
    headers: SharedItemsFoldersModel.getSharedItemsFoldersHeaders,
    response: { 200: 'Folder', 304: t.Void(), default: 'ClientError' },
    detail: {
      tags: ['Shared links (Folders)'],
      summary: 'Find folder for shared link',
      description:
        'Return the folder represented by a shared link.\n\nA shared folder can be represented by a shared link,\nwhich can originate within the current enterprise or within another.\n\nThis endpoint allows an application to retrieve information about a\nshared folder when only given a shared link.',
      operationId: 'get_shared_items#folders',
    },
  })
