import { Hono } from 'hono'
import {
  getUserTokenHandler,
  getUserLogoutHandler,
  putUserChangepwdHandler,
  getUserProfileHandler,
  putUserProfileHandler,
  getUser2faRecoverycodesHandler,
  postUser2faRecoverycodesHandler,
  getUserTotpConfigsHandler,
  postUserTotpGenerateHandler,
  postUserTotpValidateHandler,
  postUserTotpSaveHandler,
  getUserSharesHandler,
  postUserSharesHandler,
  getUserSharesIdHandler,
  putUserSharesIdHandler,
  deleteUserSharesIdHandler,
  postUserFileActionsCopyHandler,
  postUserFileActionsMoveHandler,
  getUserDirsHandler,
  postUserDirsHandler,
  deleteUserDirsHandler,
  patchUserDirsHandler,
  getUserFilesHandler,
  postUserFilesHandler,
  deleteUserFilesHandler,
  patchUserFilesHandler,
  postUserFilesUploadHandler,
  patchUserFilesMetadataHandler,
  postUserStreamzipHandler,
} from '../routes'

export const userHandler = new Hono()
  .get(
    '/user/token',
    getUserTokenHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/logout',
    getUserLogoutHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/user/changepwd',
    putUserChangepwdHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/profile',
    getUserProfileHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/user/profile',
    putUserProfileHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/2fa/recoverycodes',
    getUser2faRecoverycodesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user/2fa/recoverycodes',
    postUser2faRecoverycodesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/totp/configs',
    getUserTotpConfigsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user/totp/generate',
    postUserTotpGenerateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user/totp/validate',
    postUserTotpValidateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user/totp/save',
    postUserTotpSaveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/shares',
    getUserSharesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user/shares',
    postUserSharesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/shares/:id',
    getUserSharesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/user/shares/:id',
    putUserSharesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/user/shares/:id',
    deleteUserSharesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user/file-actions/copy',
    postUserFileActionsCopyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user/file-actions/move',
    postUserFileActionsMoveHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/dirs',
    getUserDirsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user/dirs',
    postUserDirsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/user/dirs',
    deleteUserDirsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/user/dirs',
    patchUserDirsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/files',
    getUserFilesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user/files',
    postUserFilesHandler(async (c, { query, form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/user/files',
    deleteUserFilesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/user/files',
    patchUserFilesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user/files/upload',
    postUserFilesUploadHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/user/files/metadata',
    patchUserFilesMetadataHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user/streamzip',
    postUserStreamzipHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
