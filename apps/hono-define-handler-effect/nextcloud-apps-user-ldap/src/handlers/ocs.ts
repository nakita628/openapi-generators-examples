import { Hono } from 'hono'
import {
  postOcsV2PhpAppsUserLdapApiV1ConfigHandler,
  getOcsV2PhpAppsUserLdapApiV1ConfigConfigIDHandler,
  putOcsV2PhpAppsUserLdapApiV1ConfigConfigIDHandler,
  deleteOcsV2PhpAppsUserLdapApiV1ConfigConfigIDHandler,
  postOcsV2PhpAppsUserLdapApiV1ConfigConfigIDTestHandler,
  postOcsV2PhpAppsUserLdapApiV1ConfigConfigIDCopyHandler,
  postOcsV2PhpAppsUserLdapApiV1WizardConfigIDWizardActionHandler,
  postOcsV2PhpAppsUserLdapApiV1WizardClearMappingsHandler,
} from '../routes'

export const ocsHandler = new Hono()
  .post(
    '/ocs/v2.php/apps/user_ldap/api/v1/config',
    postOcsV2PhpAppsUserLdapApiV1ConfigHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/apps/user_ldap/api/v1/config/:configID',
    getOcsV2PhpAppsUserLdapApiV1ConfigConfigIDHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/ocs/v2.php/apps/user_ldap/api/v1/config/:configID',
    putOcsV2PhpAppsUserLdapApiV1ConfigConfigIDHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ocs/v2.php/apps/user_ldap/api/v1/config/:configID',
    deleteOcsV2PhpAppsUserLdapApiV1ConfigConfigIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocs/v2.php/apps/user_ldap/api/v1/config/:configID/test',
    postOcsV2PhpAppsUserLdapApiV1ConfigConfigIDTestHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocs/v2.php/apps/user_ldap/api/v1/config/:configID/copy',
    postOcsV2PhpAppsUserLdapApiV1ConfigConfigIDCopyHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocs/v2.php/apps/user_ldap/api/v1/wizard/:configID/:wizardAction',
    postOcsV2PhpAppsUserLdapApiV1WizardConfigIDWizardActionHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/ocs/v2.php/apps/user_ldap/api/v1/wizard/clearMappings',
    postOcsV2PhpAppsUserLdapApiV1WizardClearMappingsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
