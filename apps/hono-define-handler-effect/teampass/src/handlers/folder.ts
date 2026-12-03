import { Hono } from 'hono'
import {
  getFolderListFoldersHandler,
  getFolderWritableFoldersHandler,
  postFolderCreateHandler,
  putFolderUpdateHandler,
  deleteFolderDeleteHandler,
} from '../routes'

export const folderHandler = new Hono()
  .get(
    '/folder/listFolders',
    getFolderListFoldersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/folder/writableFolders',
    getFolderWritableFoldersHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/folder/create',
    postFolderCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/folder/update',
    putFolderUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/folder/delete',
    deleteFolderDeleteHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
