import { Hono } from 'hono'
import {
  getOcsV2PhpAppsFilesRemindersApiVVersionFileIdHandler,
  putOcsV2PhpAppsFilesRemindersApiVVersionFileIdHandler,
  deleteOcsV2PhpAppsFilesRemindersApiVVersionFileIdHandler,
} from '../routes'

export const ocsHandler = new Hono()
  .get(
    '/ocs/v2.php/apps/files_reminders/api/v:version/:fileId',
    getOcsV2PhpAppsFilesRemindersApiVVersionFileIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/ocs/v2.php/apps/files_reminders/api/v:version/:fileId',
    putOcsV2PhpAppsFilesRemindersApiVVersionFileIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ocs/v2.php/apps/files_reminders/api/v:version/:fileId',
    deleteOcsV2PhpAppsFilesRemindersApiVVersionFileIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
