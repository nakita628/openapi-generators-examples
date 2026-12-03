import { Hono } from 'hono'
import {
  getBackupsHandler,
  postBackupsHandler,
  getBackupsFilenameHandler,
  deleteBackupsFilenameHandler,
  postBackupsUploadHandler,
  getBackupsSettingsHandler,
  patchBackupsSettingsHandler,
} from '../routes'

export const backupsHandler = new Hono()
  .get(
    '/backups',
    getBackupsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/backups',
    postBackupsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/backups/:filename',
    getBackupsFilenameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/backups/:filename',
    deleteBackupsFilenameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/backups/upload',
    postBackupsUploadHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/backups/settings',
    getBackupsSettingsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/backups/settings',
    patchBackupsSettingsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
