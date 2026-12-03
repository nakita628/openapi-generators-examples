import { Hono } from 'hono'
import {
  getOcsV2PhpAppsFilesSharingApiV1SharesHandler,
  postOcsV2PhpAppsFilesSharingApiV1SharesHandler,
  getOcsV2PhpAppsFilesSharingApiV1SharesInheritedHandler,
  getOcsV2PhpAppsFilesSharingApiV1SharesPendingHandler,
  getOcsV2PhpAppsFilesSharingApiV1SharesIdHandler,
  putOcsV2PhpAppsFilesSharingApiV1SharesIdHandler,
  deleteOcsV2PhpAppsFilesSharingApiV1SharesIdHandler,
  postOcsV2PhpAppsFilesSharingApiV1SharesIdSendEmailHandler,
  postOcsV2PhpAppsFilesSharingApiV1SharesPendingIdHandler,
  getOcsV2PhpAppsFilesSharingApiV1DeletedsharesHandler,
  postOcsV2PhpAppsFilesSharingApiV1DeletedsharesIdHandler,
  getOcsV2PhpAppsFilesSharingApiV1ShareesHandler,
  getOcsV2PhpAppsFilesSharingApiV1ShareesRecommendedHandler,
  getOcsV2PhpAppsFilesSharingApiV1RemoteSharesHandler,
  getOcsV2PhpAppsFilesSharingApiV1RemoteSharesPendingHandler,
  postOcsV2PhpAppsFilesSharingApiV1RemoteSharesPendingIdHandler,
  deleteOcsV2PhpAppsFilesSharingApiV1RemoteSharesPendingIdHandler,
  getOcsV2PhpAppsFilesSharingApiV1RemoteSharesIdHandler,
  deleteOcsV2PhpAppsFilesSharingApiV1RemoteSharesIdHandler,
  getOcsV2PhpAppsFilesSharingApiV1TokenHandler,
} from '../routes'

export const ocsHandler = new Hono()
  .get(
    '/ocs/v2.php/apps/files_sharing/api/v1/shares',
    getOcsV2PhpAppsFilesSharingApiV1SharesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocs/v2.php/apps/files_sharing/api/v1/shares',
    postOcsV2PhpAppsFilesSharingApiV1SharesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/apps/files_sharing/api/v1/shares/inherited',
    getOcsV2PhpAppsFilesSharingApiV1SharesInheritedHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/apps/files_sharing/api/v1/shares/pending',
    getOcsV2PhpAppsFilesSharingApiV1SharesPendingHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/apps/files_sharing/api/v1/shares/:id',
    getOcsV2PhpAppsFilesSharingApiV1SharesIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/ocs/v2.php/apps/files_sharing/api/v1/shares/:id',
    putOcsV2PhpAppsFilesSharingApiV1SharesIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ocs/v2.php/apps/files_sharing/api/v1/shares/:id',
    deleteOcsV2PhpAppsFilesSharingApiV1SharesIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocs/v2.php/apps/files_sharing/api/v1/shares/:id/send-email',
    postOcsV2PhpAppsFilesSharingApiV1SharesIdSendEmailHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/ocs/v2.php/apps/files_sharing/api/v1/shares/pending/:id',
    postOcsV2PhpAppsFilesSharingApiV1SharesPendingIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/apps/files_sharing/api/v1/deletedshares',
    getOcsV2PhpAppsFilesSharingApiV1DeletedsharesHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocs/v2.php/apps/files_sharing/api/v1/deletedshares/:id',
    postOcsV2PhpAppsFilesSharingApiV1DeletedsharesIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/apps/files_sharing/api/v1/sharees',
    getOcsV2PhpAppsFilesSharingApiV1ShareesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/apps/files_sharing/api/v1/sharees_recommended',
    getOcsV2PhpAppsFilesSharingApiV1ShareesRecommendedHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/apps/files_sharing/api/v1/remote_shares',
    getOcsV2PhpAppsFilesSharingApiV1RemoteSharesHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/apps/files_sharing/api/v1/remote_shares/pending',
    getOcsV2PhpAppsFilesSharingApiV1RemoteSharesPendingHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocs/v2.php/apps/files_sharing/api/v1/remote_shares/pending/:id',
    postOcsV2PhpAppsFilesSharingApiV1RemoteSharesPendingIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/ocs/v2.php/apps/files_sharing/api/v1/remote_shares/pending/:id',
    deleteOcsV2PhpAppsFilesSharingApiV1RemoteSharesPendingIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/ocs/v2.php/apps/files_sharing/api/v1/remote_shares/:id',
    getOcsV2PhpAppsFilesSharingApiV1RemoteSharesIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ocs/v2.php/apps/files_sharing/api/v1/remote_shares/:id',
    deleteOcsV2PhpAppsFilesSharingApiV1RemoteSharesIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/apps/files_sharing/api/v1/token',
    getOcsV2PhpAppsFilesSharingApiV1TokenHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
