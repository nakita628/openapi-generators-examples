import { Hono } from 'hono'
import {
  getIndexPhpSTokenPreviewHandler,
  getIndexPhpAppsFilesSharingPublicpreviewTokenHandler,
  postIndexPhpAppsFilesSharingShareinfoHandler,
} from '../routes'

export const indexPhpHandler = new Hono()
  .get(
    '/index.php/s/:token/preview',
    getIndexPhpSTokenPreviewHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/index.php/apps/files_sharing/publicpreview/:token',
    getIndexPhpAppsFilesSharingPublicpreviewTokenHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/index.php/apps/files_sharing/shareinfo',
    postIndexPhpAppsFilesSharingShareinfoHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
