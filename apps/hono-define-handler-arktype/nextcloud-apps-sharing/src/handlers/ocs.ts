import { Hono } from 'hono'
import {
  getOcsV2PhpAppsSharingApiV1RecipientsHandler,
  getOcsV2PhpAppsSharingApiV1SecretHandler,
  postOcsV2PhpAppsSharingApiV1ShareHandler,
  putOcsV2PhpAppsSharingApiV1ShareIdStateHandler,
  putOcsV2PhpAppsSharingApiV1ShareIdUserStatusHandler,
  postOcsV2PhpAppsSharingApiV1ShareIdSourceHandler,
  deleteOcsV2PhpAppsSharingApiV1ShareIdSourceHandler,
  postOcsV2PhpAppsSharingApiV1ShareIdRecipientHandler,
  deleteOcsV2PhpAppsSharingApiV1ShareIdRecipientHandler,
  putOcsV2PhpAppsSharingApiV1ShareIdRecipientSecretHandler,
  putOcsV2PhpAppsSharingApiV1ShareIdPropertyHandler,
  putOcsV2PhpAppsSharingApiV1ShareIdPermissionHandler,
  putOcsV2PhpAppsSharingApiV1ShareIdRecipientPermissionHandler,
  putOcsV2PhpAppsSharingApiV1ShareIdPermissionPresetHandler,
  postOcsV2PhpAppsSharingApiV1ShareIdHandler,
  deleteOcsV2PhpAppsSharingApiV1ShareIdHandler,
  getOcsV2PhpAppsSharingApiV1SharesHandler,
} from '../routes'

export const ocsHandler = new Hono()
  .get(
    '/ocs/v2.php/apps/sharing/api/v1/recipients',
    getOcsV2PhpAppsSharingApiV1RecipientsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/apps/sharing/api/v1/secret',
    getOcsV2PhpAppsSharingApiV1SecretHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocs/v2.php/apps/sharing/api/v1/share',
    postOcsV2PhpAppsSharingApiV1ShareHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/ocs/v2.php/apps/sharing/api/v1/share/:id/state',
    putOcsV2PhpAppsSharingApiV1ShareIdStateHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/ocs/v2.php/apps/sharing/api/v1/share/:id/user-status',
    putOcsV2PhpAppsSharingApiV1ShareIdUserStatusHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocs/v2.php/apps/sharing/api/v1/share/:id/source',
    postOcsV2PhpAppsSharingApiV1ShareIdSourceHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ocs/v2.php/apps/sharing/api/v1/share/:id/source',
    deleteOcsV2PhpAppsSharingApiV1ShareIdSourceHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocs/v2.php/apps/sharing/api/v1/share/:id/recipient',
    postOcsV2PhpAppsSharingApiV1ShareIdRecipientHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ocs/v2.php/apps/sharing/api/v1/share/:id/recipient',
    deleteOcsV2PhpAppsSharingApiV1ShareIdRecipientHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/ocs/v2.php/apps/sharing/api/v1/share/:id/recipient/secret',
    putOcsV2PhpAppsSharingApiV1ShareIdRecipientSecretHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/ocs/v2.php/apps/sharing/api/v1/share/:id/property',
    putOcsV2PhpAppsSharingApiV1ShareIdPropertyHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/ocs/v2.php/apps/sharing/api/v1/share/:id/permission',
    putOcsV2PhpAppsSharingApiV1ShareIdPermissionHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/ocs/v2.php/apps/sharing/api/v1/share/:id/recipient/permission',
    putOcsV2PhpAppsSharingApiV1ShareIdRecipientPermissionHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/ocs/v2.php/apps/sharing/api/v1/share/:id/permission/preset',
    putOcsV2PhpAppsSharingApiV1ShareIdPermissionPresetHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/ocs/v2.php/apps/sharing/api/v1/share/:id',
    postOcsV2PhpAppsSharingApiV1ShareIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ocs/v2.php/apps/sharing/api/v1/share/:id',
    deleteOcsV2PhpAppsSharingApiV1ShareIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/apps/sharing/api/v1/shares',
    getOcsV2PhpAppsSharingApiV1SharesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
