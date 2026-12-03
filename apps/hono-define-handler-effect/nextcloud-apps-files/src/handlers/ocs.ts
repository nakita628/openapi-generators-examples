import { Hono } from 'hono'
import {
  getOcsV2PhpAppsFilesApiV1DirectEditingHandler,
  getOcsV2PhpAppsFilesApiV1DirectEditingTemplatesEditorIdCreatorIdHandler,
  postOcsV2PhpAppsFilesApiV1DirectEditingOpenHandler,
  postOcsV2PhpAppsFilesApiV1DirectEditingCreateHandler,
  getOcsV2PhpAppsFilesApiV1TemplatesHandler,
  getOcsV2PhpAppsFilesApiV1TemplatesFieldsFileIdHandler,
  postOcsV2PhpAppsFilesApiV1TemplatesCreateHandler,
  postOcsV2PhpAppsFilesApiV1TemplatesPathHandler,
  postOcsV2PhpAppsFilesApiV1TransferownershipHandler,
  postOcsV2PhpAppsFilesApiV1TransferownershipIdHandler,
  deleteOcsV2PhpAppsFilesApiV1TransferownershipIdHandler,
  postOcsV2PhpAppsFilesApiV1OpenlocaleditorHandler,
  postOcsV2PhpAppsFilesApiV1OpenlocaleditorTokenHandler,
  getOcsV2PhpAppsFilesApiV1FolderTreeHandler,
  postOcsV2PhpAppsFilesApiV1ConvertHandler,
  postOcsV2PhpAppsFilesApiV1OpenedHandler,
} from '../routes'

export const ocsHandler = new Hono()
  .get(
    '/ocs/v2.php/apps/files/api/v1/directEditing',
    getOcsV2PhpAppsFilesApiV1DirectEditingHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/apps/files/api/v1/directEditing/templates/:editorId/:creatorId',
    getOcsV2PhpAppsFilesApiV1DirectEditingTemplatesEditorIdCreatorIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/ocs/v2.php/apps/files/api/v1/directEditing/open',
    postOcsV2PhpAppsFilesApiV1DirectEditingOpenHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocs/v2.php/apps/files/api/v1/directEditing/create',
    postOcsV2PhpAppsFilesApiV1DirectEditingCreateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/apps/files/api/v1/templates',
    getOcsV2PhpAppsFilesApiV1TemplatesHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/apps/files/api/v1/templates/fields/:fileId',
    getOcsV2PhpAppsFilesApiV1TemplatesFieldsFileIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocs/v2.php/apps/files/api/v1/templates/create',
    postOcsV2PhpAppsFilesApiV1TemplatesCreateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocs/v2.php/apps/files/api/v1/templates/path',
    postOcsV2PhpAppsFilesApiV1TemplatesPathHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocs/v2.php/apps/files/api/v1/transferownership',
    postOcsV2PhpAppsFilesApiV1TransferownershipHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocs/v2.php/apps/files/api/v1/transferownership/:id',
    postOcsV2PhpAppsFilesApiV1TransferownershipIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ocs/v2.php/apps/files/api/v1/transferownership/:id',
    deleteOcsV2PhpAppsFilesApiV1TransferownershipIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocs/v2.php/apps/files/api/v1/openlocaleditor',
    postOcsV2PhpAppsFilesApiV1OpenlocaleditorHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocs/v2.php/apps/files/api/v1/openlocaleditor/:token',
    postOcsV2PhpAppsFilesApiV1OpenlocaleditorTokenHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/apps/files/api/v1/folder-tree',
    getOcsV2PhpAppsFilesApiV1FolderTreeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocs/v2.php/apps/files/api/v1/convert',
    postOcsV2PhpAppsFilesApiV1ConvertHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocs/v2.php/apps/files/api/v1/opened',
    postOcsV2PhpAppsFilesApiV1OpenedHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
