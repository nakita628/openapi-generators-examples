import { Hono } from 'hono'
import {
  getFileStorageDriveGroupsHandler,
  postFileStorageDriveGroupsHandler,
  getFileStorageDriveGroupsIdHandler,
  deleteFileStorageDriveGroupsIdHandler,
  patchFileStorageDriveGroupsIdHandler,
  getFileStorageDrivesHandler,
  postFileStorageDrivesHandler,
  getFileStorageDrivesIdHandler,
  deleteFileStorageDrivesIdHandler,
  patchFileStorageDrivesIdHandler,
  getFileStorageFilesHandler,
  postFileStorageFilesHandler,
  postFileStorageFilesSearchHandler,
  getFileStorageFilesIdHandler,
  deleteFileStorageFilesIdHandler,
  patchFileStorageFilesIdHandler,
  getFileStorageFilesIdDownloadHandler,
  postFileStorageFoldersHandler,
  getFileStorageFoldersIdHandler,
  deleteFileStorageFoldersIdHandler,
  patchFileStorageFoldersIdHandler,
  postFileStorageFoldersIdCopyHandler,
  getFileStorageSharedLinksHandler,
  postFileStorageSharedLinksHandler,
  getFileStorageSharedLinksIdHandler,
  deleteFileStorageSharedLinksIdHandler,
  patchFileStorageSharedLinksIdHandler,
  postFileStorageUploadSessionsHandler,
  getFileStorageUploadSessionsIdHandler,
  putFileStorageUploadSessionsIdHandler,
  deleteFileStorageUploadSessionsIdHandler,
  postFileStorageUploadSessionsIdFinishHandler,
} from '../routes'

export const fileStorageHandler = new Hono()
  .get(
    '/file-storage/drive-groups',
    getFileStorageDriveGroupsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/file-storage/drive-groups',
    postFileStorageDriveGroupsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/file-storage/drive-groups/:id',
    getFileStorageDriveGroupsIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/file-storage/drive-groups/:id',
    deleteFileStorageDriveGroupsIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/file-storage/drive-groups/:id',
    patchFileStorageDriveGroupsIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/file-storage/drives',
    getFileStorageDrivesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/file-storage/drives',
    postFileStorageDrivesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/file-storage/drives/:id',
    getFileStorageDrivesIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/file-storage/drives/:id',
    deleteFileStorageDrivesIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/file-storage/drives/:id',
    patchFileStorageDrivesIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/file-storage/files',
    getFileStorageFilesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/file-storage/files',
    postFileStorageFilesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/file-storage/files/search',
    postFileStorageFilesSearchHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/file-storage/files/:id',
    getFileStorageFilesIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/file-storage/files/:id',
    deleteFileStorageFilesIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/file-storage/files/:id',
    patchFileStorageFilesIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/file-storage/files/:id/download',
    getFileStorageFilesIdDownloadHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/file-storage/folders',
    postFileStorageFoldersHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/file-storage/folders/:id',
    getFileStorageFoldersIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/file-storage/folders/:id',
    deleteFileStorageFoldersIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/file-storage/folders/:id',
    patchFileStorageFoldersIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/file-storage/folders/:id/copy',
    postFileStorageFoldersIdCopyHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/file-storage/shared-links',
    getFileStorageSharedLinksHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/file-storage/shared-links',
    postFileStorageSharedLinksHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/file-storage/shared-links/:id',
    getFileStorageSharedLinksIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/file-storage/shared-links/:id',
    deleteFileStorageSharedLinksIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/file-storage/shared-links/:id',
    patchFileStorageSharedLinksIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/file-storage/upload-sessions',
    postFileStorageUploadSessionsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/file-storage/upload-sessions/:id',
    getFileStorageUploadSessionsIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/file-storage/upload-sessions/:id',
    putFileStorageUploadSessionsIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/file-storage/upload-sessions/:id',
    deleteFileStorageUploadSessionsIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/file-storage/upload-sessions/:id/finish',
    postFileStorageUploadSessionsIdFinishHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
