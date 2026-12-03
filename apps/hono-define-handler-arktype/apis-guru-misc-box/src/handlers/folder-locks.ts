import { Hono } from 'hono'
import {
  getFolderLocksHandler,
  postFolderLocksHandler,
  deleteFolderLocksFolderLockIdHandler,
} from '../routes'

export const folderLocksHandler = new Hono()
  .get(
    '/folder_locks',
    getFolderLocksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/folder_locks',
    postFolderLocksHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/folder_locks/:folder_lock_id',
    deleteFolderLocksFolderLockIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
