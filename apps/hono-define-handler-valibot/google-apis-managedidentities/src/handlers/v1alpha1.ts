import { Hono } from 'hono'
import {
  postV1alpha1DomainCheckMigrationPermissionHandler,
  postV1alpha1DomainDisableMigrationHandler,
  postV1alpha1DomainDomainJoinMachineHandler,
  postV1alpha1DomainEnableMigrationHandler,
  postV1alpha1DomainExtendSchemaHandler,
  getV1alpha1NameHandler,
  deleteV1alpha1NameHandler,
  patchV1alpha1NameHandler,
  getV1alpha1NameLdapssettingsHandler,
  patchV1alpha1NameLdapssettingsHandler,
  getV1alpha1NameLocationsHandler,
  getV1alpha1NameOperationsHandler,
  postV1alpha1NameAttachTrustHandler,
  postV1alpha1NameCancelHandler,
  postV1alpha1NameDetachTrustHandler,
  postV1alpha1NameReconfigureTrustHandler,
  postV1alpha1NameResetAdminPasswordHandler,
  postV1alpha1NameRestoreHandler,
  postV1alpha1NameValidateTrustHandler,
  getV1alpha1ParentBackupsHandler,
  postV1alpha1ParentBackupsHandler,
  getV1alpha1ParentDomainsHandler,
  postV1alpha1ParentDomainsHandler,
  getV1alpha1ParentPeeringsHandler,
  postV1alpha1ParentPeeringsHandler,
  getV1alpha1ParentSqlIntegrationsHandler,
  getV1alpha1ResourceGetIamPolicyHandler,
  postV1alpha1ResourceSetIamPolicyHandler,
  postV1alpha1ResourceTestIamPermissionsHandler,
} from '../routes'

export const v1alpha1Handler = new Hono()
  .post(
    '/v1alpha1/:domain:checkMigrationPermission',
    postV1alpha1DomainCheckMigrationPermissionHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1alpha1/:domain:disableMigration',
    postV1alpha1DomainDisableMigrationHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1alpha1/:domain:domainJoinMachine',
    postV1alpha1DomainDomainJoinMachineHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1alpha1/:domain:enableMigration',
    postV1alpha1DomainEnableMigrationHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1alpha1/:domain:extendSchema',
    postV1alpha1DomainExtendSchemaHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1alpha1/:name',
    getV1alpha1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1alpha1/:name',
    deleteV1alpha1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1alpha1/:name',
    patchV1alpha1NameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1alpha1/:name/ldapssettings',
    getV1alpha1NameLdapssettingsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1alpha1/:name/ldapssettings',
    patchV1alpha1NameLdapssettingsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1alpha1/:name/locations',
    getV1alpha1NameLocationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1alpha1/:name/operations',
    getV1alpha1NameOperationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1alpha1/:name:attachTrust',
    postV1alpha1NameAttachTrustHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1alpha1/:name:cancel',
    postV1alpha1NameCancelHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1alpha1/:name:detachTrust',
    postV1alpha1NameDetachTrustHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1alpha1/:name:reconfigureTrust',
    postV1alpha1NameReconfigureTrustHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1alpha1/:name:resetAdminPassword',
    postV1alpha1NameResetAdminPasswordHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1alpha1/:name:restore',
    postV1alpha1NameRestoreHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1alpha1/:name:validateTrust',
    postV1alpha1NameValidateTrustHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1alpha1/:parent/backups',
    getV1alpha1ParentBackupsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1alpha1/:parent/backups',
    postV1alpha1ParentBackupsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1alpha1/:parent/domains',
    getV1alpha1ParentDomainsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1alpha1/:parent/domains',
    postV1alpha1ParentDomainsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1alpha1/:parent/peerings',
    getV1alpha1ParentPeeringsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1alpha1/:parent/peerings',
    postV1alpha1ParentPeeringsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1alpha1/:parent/sqlIntegrations',
    getV1alpha1ParentSqlIntegrationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1alpha1/:resource:getIamPolicy',
    getV1alpha1ResourceGetIamPolicyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1alpha1/:resource:setIamPolicy',
    postV1alpha1ResourceSetIamPolicyHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1alpha1/:resource:testIamPermissions',
    postV1alpha1ResourceTestIamPermissionsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
