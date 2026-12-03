import { Hono } from 'hono'
import {
  getOcsV2PhpCloudAppsHandler,
  getOcsV2PhpCloudAppsAppHandler,
  postOcsV2PhpCloudAppsAppHandler,
  deleteOcsV2PhpCloudAppsAppHandler,
  getOcsV2PhpCloudGroupsGroupIdSubadminsHandler,
  getOcsV2PhpCloudGroupsHandler,
  postOcsV2PhpCloudGroupsHandler,
  getOcsV2PhpCloudGroupsGroupIdHandler,
  putOcsV2PhpCloudGroupsGroupIdHandler,
  deleteOcsV2PhpCloudGroupsGroupIdHandler,
  getOcsV2PhpCloudUsersRecentHandler,
  getOcsV2PhpCloudUsersUserIdSubadminsHandler,
  postOcsV2PhpCloudUsersUserIdSubadminsHandler,
  deleteOcsV2PhpCloudUsersUserIdSubadminsHandler,
  getOcsV2PhpAppsProvisioningApiApiV1ConfigAppsHandler,
  getOcsV2PhpAppsProvisioningApiApiV1ConfigAppsAppHandler,
  getOcsV2PhpAppsProvisioningApiApiV1ConfigAppsAppKeyHandler,
  postOcsV2PhpAppsProvisioningApiApiV1ConfigAppsAppKeyHandler,
  deleteOcsV2PhpAppsProvisioningApiApiV1ConfigAppsAppKeyHandler,
  getOcsV2PhpCloudGroupsDetailsHandler,
  getOcsV2PhpCloudGroupsGroupIdUsersHandler,
  getOcsV2PhpCloudGroupsGroupIdUsersDetailsHandler,
  getOcsV2PhpCloudUsersHandler,
  postOcsV2PhpCloudUsersHandler,
  getOcsV2PhpCloudUsersDetailsHandler,
  getOcsV2PhpCloudUsersDisabledHandler,
  postOcsV2PhpCloudUsersSearchByPhoneHandler,
  getOcsV2PhpCloudUsersUserIdHandler,
  putOcsV2PhpCloudUsersUserIdHandler,
  deleteOcsV2PhpCloudUsersUserIdHandler,
  patchOcsV2PhpCloudUsersUserIdHandler,
  getOcsV2PhpCloudUserHandler,
  getOcsV2PhpCloudUserFieldsHandler,
  getOcsV2PhpCloudUserFieldsUserIdHandler,
  getOcsV2PhpCloudUserAppsHandler,
  putOcsV2PhpCloudUsersUserIdCollectionNameHandler,
  postOcsV2PhpCloudUsersUserIdWipeHandler,
  putOcsV2PhpCloudUsersUserIdEnableHandler,
  putOcsV2PhpCloudUsersUserIdDisableHandler,
  getOcsV2PhpCloudUsersUserIdGroupsHandler,
  postOcsV2PhpCloudUsersUserIdGroupsHandler,
  deleteOcsV2PhpCloudUsersUserIdGroupsHandler,
  getOcsV2PhpCloudUsersUserIdGroupsDetailsHandler,
  getOcsV2PhpCloudUsersUserIdSubadminsDetailsHandler,
  postOcsV2PhpCloudUsersUserIdWelcomeHandler,
  postOcsV2PhpAppsProvisioningApiApiV1ConfigUsersAppIdConfigKeyHandler,
  deleteOcsV2PhpAppsProvisioningApiApiV1ConfigUsersAppIdConfigKeyHandler,
  postOcsV2PhpAppsProvisioningApiApiV1ConfigUsersAppIdHandler,
  deleteOcsV2PhpAppsProvisioningApiApiV1ConfigUsersAppIdHandler,
} from '../routes'

export const ocsHandler = new Hono()
  .get(
    '/ocs/v2.php/cloud/apps',
    getOcsV2PhpCloudAppsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/cloud/apps/:app',
    getOcsV2PhpCloudAppsAppHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocs/v2.php/cloud/apps/:app',
    postOcsV2PhpCloudAppsAppHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ocs/v2.php/cloud/apps/:app',
    deleteOcsV2PhpCloudAppsAppHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/cloud/groups/:groupId/subadmins',
    getOcsV2PhpCloudGroupsGroupIdSubadminsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/cloud/groups',
    getOcsV2PhpCloudGroupsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocs/v2.php/cloud/groups',
    postOcsV2PhpCloudGroupsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/cloud/groups/:groupId',
    getOcsV2PhpCloudGroupsGroupIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/ocs/v2.php/cloud/groups/:groupId',
    putOcsV2PhpCloudGroupsGroupIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ocs/v2.php/cloud/groups/:groupId',
    deleteOcsV2PhpCloudGroupsGroupIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/cloud/users/recent',
    getOcsV2PhpCloudUsersRecentHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/cloud/users/:userId/subadmins',
    getOcsV2PhpCloudUsersUserIdSubadminsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocs/v2.php/cloud/users/:userId/subadmins',
    postOcsV2PhpCloudUsersUserIdSubadminsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ocs/v2.php/cloud/users/:userId/subadmins',
    deleteOcsV2PhpCloudUsersUserIdSubadminsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/apps/provisioning_api/api/v1/config/apps',
    getOcsV2PhpAppsProvisioningApiApiV1ConfigAppsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/apps/provisioning_api/api/v1/config/apps/:app',
    getOcsV2PhpAppsProvisioningApiApiV1ConfigAppsAppHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/apps/provisioning_api/api/v1/config/apps/:app/:key',
    getOcsV2PhpAppsProvisioningApiApiV1ConfigAppsAppKeyHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/ocs/v2.php/apps/provisioning_api/api/v1/config/apps/:app/:key',
    postOcsV2PhpAppsProvisioningApiApiV1ConfigAppsAppKeyHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/ocs/v2.php/apps/provisioning_api/api/v1/config/apps/:app/:key',
    deleteOcsV2PhpAppsProvisioningApiApiV1ConfigAppsAppKeyHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/ocs/v2.php/cloud/groups/details',
    getOcsV2PhpCloudGroupsDetailsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/cloud/groups/:groupId/users',
    getOcsV2PhpCloudGroupsGroupIdUsersHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/cloud/groups/:groupId/users/details',
    getOcsV2PhpCloudGroupsGroupIdUsersDetailsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/cloud/users',
    getOcsV2PhpCloudUsersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocs/v2.php/cloud/users',
    postOcsV2PhpCloudUsersHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/cloud/users/details',
    getOcsV2PhpCloudUsersDetailsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/cloud/users/disabled',
    getOcsV2PhpCloudUsersDisabledHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocs/v2.php/cloud/users/search/by-phone',
    postOcsV2PhpCloudUsersSearchByPhoneHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/cloud/users/:userId',
    getOcsV2PhpCloudUsersUserIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/ocs/v2.php/cloud/users/:userId',
    putOcsV2PhpCloudUsersUserIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ocs/v2.php/cloud/users/:userId',
    deleteOcsV2PhpCloudUsersUserIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/ocs/v2.php/cloud/users/:userId',
    patchOcsV2PhpCloudUsersUserIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/cloud/user',
    getOcsV2PhpCloudUserHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/cloud/user/fields',
    getOcsV2PhpCloudUserFieldsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/cloud/user/fields/:userId',
    getOcsV2PhpCloudUserFieldsUserIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/cloud/user/apps',
    getOcsV2PhpCloudUserAppsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/ocs/v2.php/cloud/users/:userId/:collectionName',
    putOcsV2PhpCloudUsersUserIdCollectionNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocs/v2.php/cloud/users/:userId/wipe',
    postOcsV2PhpCloudUsersUserIdWipeHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/ocs/v2.php/cloud/users/:userId/enable',
    putOcsV2PhpCloudUsersUserIdEnableHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/ocs/v2.php/cloud/users/:userId/disable',
    putOcsV2PhpCloudUsersUserIdDisableHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/cloud/users/:userId/groups',
    getOcsV2PhpCloudUsersUserIdGroupsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocs/v2.php/cloud/users/:userId/groups',
    postOcsV2PhpCloudUsersUserIdGroupsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ocs/v2.php/cloud/users/:userId/groups',
    deleteOcsV2PhpCloudUsersUserIdGroupsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/cloud/users/:userId/groups/details',
    getOcsV2PhpCloudUsersUserIdGroupsDetailsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/cloud/users/:userId/subadmins/details',
    getOcsV2PhpCloudUsersUserIdSubadminsDetailsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocs/v2.php/cloud/users/:userId/welcome',
    postOcsV2PhpCloudUsersUserIdWelcomeHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocs/v2.php/apps/provisioning_api/api/v1/config/users/:appId/:configKey',
    postOcsV2PhpAppsProvisioningApiApiV1ConfigUsersAppIdConfigKeyHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/ocs/v2.php/apps/provisioning_api/api/v1/config/users/:appId/:configKey',
    deleteOcsV2PhpAppsProvisioningApiApiV1ConfigUsersAppIdConfigKeyHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/ocs/v2.php/apps/provisioning_api/api/v1/config/users/:appId',
    postOcsV2PhpAppsProvisioningApiApiV1ConfigUsersAppIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/ocs/v2.php/apps/provisioning_api/api/v1/config/users/:appId',
    deleteOcsV2PhpAppsProvisioningApiApiV1ConfigUsersAppIdHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
