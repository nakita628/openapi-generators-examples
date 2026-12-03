import { Hono } from 'hono'
import {
  putOcsV2PhpAppsUserStatusApiV1HeartbeatHandler,
  getOcsV2PhpAppsUserStatusApiV1PredefinedStatusesHandler,
  getOcsV2PhpAppsUserStatusApiV1StatusesHandler,
  getOcsV2PhpAppsUserStatusApiV1StatusesUserIdHandler,
  getOcsV2PhpAppsUserStatusApiV1UserStatusHandler,
  putOcsV2PhpAppsUserStatusApiV1UserStatusStatusHandler,
  putOcsV2PhpAppsUserStatusApiV1UserStatusMessagePredefinedHandler,
  putOcsV2PhpAppsUserStatusApiV1UserStatusMessageCustomHandler,
  deleteOcsV2PhpAppsUserStatusApiV1UserStatusMessageHandler,
  deleteOcsV2PhpAppsUserStatusApiV1UserStatusRevertMessageIdHandler,
} from '../routes'

export const ocsHandler = new Hono()
  .put(
    '/ocs/v2.php/apps/user_status/api/v1/heartbeat',
    putOcsV2PhpAppsUserStatusApiV1HeartbeatHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/apps/user_status/api/v1/predefined_statuses',
    getOcsV2PhpAppsUserStatusApiV1PredefinedStatusesHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/apps/user_status/api/v1/statuses',
    getOcsV2PhpAppsUserStatusApiV1StatusesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/apps/user_status/api/v1/statuses/:userId',
    getOcsV2PhpAppsUserStatusApiV1StatusesUserIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/apps/user_status/api/v1/user_status',
    getOcsV2PhpAppsUserStatusApiV1UserStatusHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/ocs/v2.php/apps/user_status/api/v1/user_status/status',
    putOcsV2PhpAppsUserStatusApiV1UserStatusStatusHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/ocs/v2.php/apps/user_status/api/v1/user_status/message/predefined',
    putOcsV2PhpAppsUserStatusApiV1UserStatusMessagePredefinedHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/ocs/v2.php/apps/user_status/api/v1/user_status/message/custom',
    putOcsV2PhpAppsUserStatusApiV1UserStatusMessageCustomHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ocs/v2.php/apps/user_status/api/v1/user_status/message',
    deleteOcsV2PhpAppsUserStatusApiV1UserStatusMessageHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ocs/v2.php/apps/user_status/api/v1/user_status/revert/:messageId',
    deleteOcsV2PhpAppsUserStatusApiV1UserStatusRevertMessageIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
