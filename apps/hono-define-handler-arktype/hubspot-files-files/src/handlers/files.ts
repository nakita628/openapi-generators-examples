import { Hono } from 'hono'
import {
  postFiles202609FilesHandler,
  postFiles202609FilesImportFromUrlAsyncHandler,
  getFiles202609FilesImportFromUrlAsyncTasksTaskIdStatusHandler,
  getFiles202609FilesSearchHandler,
  getFiles202609FilesStatPathHandler,
  getFiles202609FilesFileIdHandler,
  putFiles202609FilesFileIdHandler,
  deleteFiles202609FilesFileIdHandler,
  patchFiles202609FilesFileIdHandler,
  getFiles202609FilesFileIdDownloadHandler,
  deleteFiles202609FilesFileIdGdprDeleteHandler,
  getFiles202609FilesFileIdSignedUrlHandler,
  postFiles202609FoldersHandler,
  getFiles202609FoldersSearchHandler,
  getFiles202609FoldersFolderIdHandler,
  deleteFiles202609FoldersFolderIdHandler,
  patchFiles202609FoldersFolderIdHandler,
  getFiles202609FoldersFolderPathHandler,
  deleteFiles202609FoldersFolderPathHandler,
} from '../routes'

export const filesHandler = new Hono()
  .post(
    '/files/2026-09/files',
    postFiles202609FilesHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/files/2026-09/files/import-from-url/async',
    postFiles202609FilesImportFromUrlAsyncHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/files/2026-09/files/import-from-url/async/tasks/:taskId/status',
    getFiles202609FilesImportFromUrlAsyncTasksTaskIdStatusHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/files/2026-09/files/search',
    getFiles202609FilesSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/files/2026-09/files/stat/:path',
    getFiles202609FilesStatPathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/files/2026-09/files/:fileId',
    getFiles202609FilesFileIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/files/2026-09/files/:fileId',
    putFiles202609FilesFileIdHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/files/2026-09/files/:fileId',
    deleteFiles202609FilesFileIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/files/2026-09/files/:fileId',
    patchFiles202609FilesFileIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/files/2026-09/files/:fileId/download',
    getFiles202609FilesFileIdDownloadHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/files/2026-09/files/:fileId/gdpr-delete',
    deleteFiles202609FilesFileIdGdprDeleteHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/files/2026-09/files/:fileId/signed-url',
    getFiles202609FilesFileIdSignedUrlHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/files/2026-09/folders',
    postFiles202609FoldersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/files/2026-09/folders/search',
    getFiles202609FoldersSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/files/2026-09/folders/:folderId',
    getFiles202609FoldersFolderIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/files/2026-09/folders/:folderId',
    deleteFiles202609FoldersFolderIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/files/2026-09/folders/:folderId',
    patchFiles202609FoldersFolderIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/files/2026-09/folders/:folderPath',
    getFiles202609FoldersFolderPathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/files/2026-09/folders/:folderPath',
    deleteFiles202609FoldersFolderPathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
