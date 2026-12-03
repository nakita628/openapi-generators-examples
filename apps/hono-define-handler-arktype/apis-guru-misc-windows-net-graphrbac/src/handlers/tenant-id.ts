import { Hono } from 'hono'
import {
  getTenantIDApplicationsHandler,
  postTenantIDApplicationsHandler,
  getTenantIDApplicationsApplicationObjectIdHandler,
  deleteTenantIDApplicationsApplicationObjectIdHandler,
  patchTenantIDApplicationsApplicationObjectIdHandler,
  postTenantIDApplicationsApplicationObjectIdLinksOwnersHandler,
  deleteTenantIDApplicationsApplicationObjectIdLinksOwnersOwnerObjectIdHandler,
  getTenantIDApplicationsApplicationObjectIdKeyCredentialsHandler,
  patchTenantIDApplicationsApplicationObjectIdKeyCredentialsHandler,
  getTenantIDApplicationsApplicationObjectIdOwnersHandler,
  getTenantIDApplicationsApplicationObjectIdPasswordCredentialsHandler,
  patchTenantIDApplicationsApplicationObjectIdPasswordCredentialsHandler,
  getTenantIDDeletedApplicationsHandler,
  deleteTenantIDDeletedApplicationsApplicationObjectIdHandler,
  postTenantIDDeletedApplicationsObjectIdRestoreHandler,
  getTenantIDDomainsHandler,
  getTenantIDDomainsDomainNameHandler,
  postTenantIDGetObjectsByObjectIdsHandler,
  getTenantIDGroupsHandler,
  postTenantIDGroupsHandler,
  postTenantIDGroupsGroupObjectIdLinksMembersHandler,
  deleteTenantIDGroupsGroupObjectIdLinksMembersMemberObjectIdHandler,
  getTenantIDGroupsObjectIdHandler,
  deleteTenantIDGroupsObjectIdHandler,
  postTenantIDGroupsObjectIdLinksOwnersHandler,
  deleteTenantIDGroupsObjectIdLinksOwnersOwnerObjectIdHandler,
  postTenantIDGroupsObjectIdGetMemberGroupsHandler,
  getTenantIDGroupsObjectIdMembersHandler,
  getTenantIDGroupsObjectIdOwnersHandler,
  postTenantIDIsMemberOfHandler,
  getTenantIDMeHandler,
  getTenantIDMeOwnedObjectsHandler,
  getTenantIDOauth2PermissionGrantsHandler,
  postTenantIDOauth2PermissionGrantsHandler,
  deleteTenantIDOauth2PermissionGrantsObjectIdHandler,
  getTenantIDServicePrincipalsHandler,
  postTenantIDServicePrincipalsHandler,
  getTenantIDServicePrincipalsObjectIdHandler,
  deleteTenantIDServicePrincipalsObjectIdHandler,
  patchTenantIDServicePrincipalsObjectIdHandler,
  postTenantIDServicePrincipalsObjectIdLinksOwnersHandler,
  deleteTenantIDServicePrincipalsObjectIdLinksOwnersOwnerObjectIdHandler,
  getTenantIDServicePrincipalsObjectIdAppRoleAssignedToHandler,
  getTenantIDServicePrincipalsObjectIdAppRoleAssignmentsHandler,
  getTenantIDServicePrincipalsObjectIdKeyCredentialsHandler,
  patchTenantIDServicePrincipalsObjectIdKeyCredentialsHandler,
  getTenantIDServicePrincipalsObjectIdOwnersHandler,
  getTenantIDServicePrincipalsObjectIdPasswordCredentialsHandler,
  patchTenantIDServicePrincipalsObjectIdPasswordCredentialsHandler,
  getTenantIDServicePrincipalsByAppIdApplicationIDObjectIdHandler,
  getTenantIDUsersHandler,
  postTenantIDUsersHandler,
  postTenantIDUsersObjectIdGetMemberGroupsHandler,
  getTenantIDUsersUpnOrObjectIdHandler,
  deleteTenantIDUsersUpnOrObjectIdHandler,
  patchTenantIDUsersUpnOrObjectIdHandler,
} from '../routes'

export const tenantIdHandler = new Hono()
  .get(
    '/:tenantID/applications',
    getTenantIDApplicationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:tenantID/applications',
    postTenantIDApplicationsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:tenantID/applications/:applicationObjectId',
    getTenantIDApplicationsApplicationObjectIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:tenantID/applications/:applicationObjectId',
    deleteTenantIDApplicationsApplicationObjectIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/:tenantID/applications/:applicationObjectId',
    patchTenantIDApplicationsApplicationObjectIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:tenantID/applications/:applicationObjectId/$links/owners',
    postTenantIDApplicationsApplicationObjectIdLinksOwnersHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/:tenantID/applications/:applicationObjectId/$links/owners/:ownerObjectId',
    deleteTenantIDApplicationsApplicationObjectIdLinksOwnersOwnerObjectIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/:tenantID/applications/:applicationObjectId/keyCredentials',
    getTenantIDApplicationsApplicationObjectIdKeyCredentialsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/:tenantID/applications/:applicationObjectId/keyCredentials',
    patchTenantIDApplicationsApplicationObjectIdKeyCredentialsHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/:tenantID/applications/:applicationObjectId/owners',
    getTenantIDApplicationsApplicationObjectIdOwnersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:tenantID/applications/:applicationObjectId/passwordCredentials',
    getTenantIDApplicationsApplicationObjectIdPasswordCredentialsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/:tenantID/applications/:applicationObjectId/passwordCredentials',
    patchTenantIDApplicationsApplicationObjectIdPasswordCredentialsHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/:tenantID/deletedApplications',
    getTenantIDDeletedApplicationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:tenantID/deletedApplications/:applicationObjectId',
    deleteTenantIDDeletedApplicationsApplicationObjectIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:tenantID/deletedApplications/:objectId/restore',
    postTenantIDDeletedApplicationsObjectIdRestoreHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:tenantID/domains',
    getTenantIDDomainsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:tenantID/domains/:domainName',
    getTenantIDDomainsDomainNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:tenantID/getObjectsByObjectIds',
    postTenantIDGetObjectsByObjectIdsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:tenantID/groups',
    getTenantIDGroupsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:tenantID/groups',
    postTenantIDGroupsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:tenantID/groups/:groupObjectId/$links/members',
    postTenantIDGroupsGroupObjectIdLinksMembersHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:tenantID/groups/:groupObjectId/$links/members/:memberObjectId',
    deleteTenantIDGroupsGroupObjectIdLinksMembersMemberObjectIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/:tenantID/groups/:objectId',
    getTenantIDGroupsObjectIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:tenantID/groups/:objectId',
    deleteTenantIDGroupsObjectIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:tenantID/groups/:objectId/$links/owners',
    postTenantIDGroupsObjectIdLinksOwnersHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:tenantID/groups/:objectId/$links/owners/:ownerObjectId',
    deleteTenantIDGroupsObjectIdLinksOwnersOwnerObjectIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:tenantID/groups/:objectId/getMemberGroups',
    postTenantIDGroupsObjectIdGetMemberGroupsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:tenantID/groups/:objectId/members',
    getTenantIDGroupsObjectIdMembersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:tenantID/groups/:objectId/owners',
    getTenantIDGroupsObjectIdOwnersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:tenantID/isMemberOf',
    postTenantIDIsMemberOfHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:tenantID/me',
    getTenantIDMeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:tenantID/me/ownedObjects',
    getTenantIDMeOwnedObjectsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:tenantID/oauth2PermissionGrants',
    getTenantIDOauth2PermissionGrantsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:tenantID/oauth2PermissionGrants',
    postTenantIDOauth2PermissionGrantsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:tenantID/oauth2PermissionGrants/:objectId',
    deleteTenantIDOauth2PermissionGrantsObjectIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:tenantID/servicePrincipals',
    getTenantIDServicePrincipalsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:tenantID/servicePrincipals',
    postTenantIDServicePrincipalsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:tenantID/servicePrincipals/:objectId',
    getTenantIDServicePrincipalsObjectIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:tenantID/servicePrincipals/:objectId',
    deleteTenantIDServicePrincipalsObjectIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/:tenantID/servicePrincipals/:objectId',
    patchTenantIDServicePrincipalsObjectIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:tenantID/servicePrincipals/:objectId/$links/owners',
    postTenantIDServicePrincipalsObjectIdLinksOwnersHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/:tenantID/servicePrincipals/:objectId/$links/owners/:ownerObjectId',
    deleteTenantIDServicePrincipalsObjectIdLinksOwnersOwnerObjectIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/:tenantID/servicePrincipals/:objectId/appRoleAssignedTo',
    getTenantIDServicePrincipalsObjectIdAppRoleAssignedToHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:tenantID/servicePrincipals/:objectId/appRoleAssignments',
    getTenantIDServicePrincipalsObjectIdAppRoleAssignmentsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/:tenantID/servicePrincipals/:objectId/keyCredentials',
    getTenantIDServicePrincipalsObjectIdKeyCredentialsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/:tenantID/servicePrincipals/:objectId/keyCredentials',
    patchTenantIDServicePrincipalsObjectIdKeyCredentialsHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/:tenantID/servicePrincipals/:objectId/owners',
    getTenantIDServicePrincipalsObjectIdOwnersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:tenantID/servicePrincipals/:objectId/passwordCredentials',
    getTenantIDServicePrincipalsObjectIdPasswordCredentialsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/:tenantID/servicePrincipals/:objectId/passwordCredentials',
    patchTenantIDServicePrincipalsObjectIdPasswordCredentialsHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/:tenantID/servicePrincipalsByAppId/:applicationID/objectId',
    getTenantIDServicePrincipalsByAppIdApplicationIDObjectIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/:tenantID/users',
    getTenantIDUsersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:tenantID/users',
    postTenantIDUsersHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:tenantID/users/:objectId/getMemberGroups',
    postTenantIDUsersObjectIdGetMemberGroupsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:tenantID/users/:upnOrObjectId',
    getTenantIDUsersUpnOrObjectIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:tenantID/users/:upnOrObjectId',
    deleteTenantIDUsersUpnOrObjectIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/:tenantID/users/:upnOrObjectId',
    patchTenantIDUsersUpnOrObjectIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
