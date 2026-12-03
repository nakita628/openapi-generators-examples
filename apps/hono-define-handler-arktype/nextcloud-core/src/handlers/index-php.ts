import { Hono } from 'hono'
import {
  getIndexPhpAvatarUserIdSizeDarkHandler,
  getIndexPhpAvatarUserIdSizeHandler,
  getIndexPhpCsrftokenHandler,
  postIndexPhpLoginV2PollHandler,
  postIndexPhpLoginV2Handler,
  getIndexPhpAvatarGuestGuestNameSizeHandler,
  getIndexPhpAvatarGuestGuestNameSizeDarkHandler,
  postIndexPhpLoginConfirmHandler,
  getIndexPhpOcmProviderHandler,
  getIndexPhpCorePreviewPngHandler,
  getIndexPhpCorePreviewHandler,
  getIndexPhpCoreMimeiconHandler,
  getIndexPhpCoreReferencesPreviewReferenceIdHandler,
  postIndexPhpCoreWipeCheckHandler,
  postIndexPhpCoreWipeSuccessHandler,
} from '../routes'

export const indexPhpHandler = new Hono()
  .get(
    '/index.php/avatar/:userId/:size/dark',
    getIndexPhpAvatarUserIdSizeDarkHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/index.php/avatar/:userId/:size',
    getIndexPhpAvatarUserIdSizeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/index.php/csrftoken',
    getIndexPhpCsrftokenHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/index.php/login/v2/poll',
    postIndexPhpLoginV2PollHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/index.php/login/v2',
    postIndexPhpLoginV2Handler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/index.php/avatar/guest/:guestName/:size',
    getIndexPhpAvatarGuestGuestNameSizeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/index.php/avatar/guest/:guestName/:size/dark',
    getIndexPhpAvatarGuestGuestNameSizeDarkHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/index.php/login/confirm',
    postIndexPhpLoginConfirmHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/index.php/ocm-provider',
    getIndexPhpOcmProviderHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/index.php/core/preview.png',
    getIndexPhpCorePreviewPngHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/index.php/core/preview',
    getIndexPhpCorePreviewHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/index.php/core/mimeicon',
    getIndexPhpCoreMimeiconHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/index.php/core/references/preview/:referenceId',
    getIndexPhpCoreReferencesPreviewReferenceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/index.php/core/wipe/check',
    postIndexPhpCoreWipeCheckHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/index.php/core/wipe/success',
    postIndexPhpCoreWipeSuccessHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
