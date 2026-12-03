import { Hono } from 'hono'
import {
  postOrganizationsHandler,
  getOrganizationsIdOrgHandler,
  putOrganizationsIdOrgHandler,
  deleteOrganizationsIdOrgHandler,
  getOrganizationsIdOrgActionsHandler,
  getOrganizationsIdOrgBoardsHandler,
  getOrganizationsIdOrgBoardsFilterHandler,
  getOrganizationsIdOrgDeltasHandler,
  putOrganizationsIdOrgDescHandler,
  putOrganizationsIdOrgDisplayNameHandler,
  postOrganizationsIdOrgLogoHandler,
  deleteOrganizationsIdOrgLogoHandler,
  getOrganizationsIdOrgMembersHandler,
  putOrganizationsIdOrgMembersHandler,
  getOrganizationsIdOrgMembersFilterHandler,
  putOrganizationsIdOrgMembersIdMemberHandler,
  deleteOrganizationsIdOrgMembersIdMemberHandler,
  deleteOrganizationsIdOrgMembersIdMemberAllHandler,
  getOrganizationsIdOrgMembersIdMemberCardsHandler,
  putOrganizationsIdOrgMembersIdMemberDeactivatedHandler,
  getOrganizationsIdOrgMembersInvitedHandler,
  getOrganizationsIdOrgMembersInvitedFieldHandler,
  getOrganizationsIdOrgMembershipsHandler,
  getOrganizationsIdOrgMembershipsIdMembershipHandler,
  putOrganizationsIdOrgMembershipsIdMembershipHandler,
  putOrganizationsIdOrgNameHandler,
  putOrganizationsIdOrgPrefsAssociatedDomainHandler,
  deleteOrganizationsIdOrgPrefsAssociatedDomainHandler,
  putOrganizationsIdOrgPrefsBoardVisibilityRestrictOrgHandler,
  putOrganizationsIdOrgPrefsBoardVisibilityRestrictPrivateHandler,
  putOrganizationsIdOrgPrefsBoardVisibilityRestrictPublicHandler,
  putOrganizationsIdOrgPrefsExternalMembersDisabledHandler,
  putOrganizationsIdOrgPrefsGoogleAppsVersionHandler,
  putOrganizationsIdOrgPrefsOrgInviteRestrictHandler,
  deleteOrganizationsIdOrgPrefsOrgInviteRestrictHandler,
  putOrganizationsIdOrgPrefsPermissionLevelHandler,
  putOrganizationsIdOrgWebsiteHandler,
  getOrganizationsIdOrgFieldHandler,
} from '../routes'

export const organizationsHandler = new Hono()
  .post(
    '/organizations',
    postOrganizationsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:idOrg',
    getOrganizationsIdOrgHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/organizations/:idOrg',
    putOrganizationsIdOrgHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/organizations/:idOrg',
    deleteOrganizationsIdOrgHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:idOrg/actions',
    getOrganizationsIdOrgActionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:idOrg/boards',
    getOrganizationsIdOrgBoardsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:idOrg/boards/:filter',
    getOrganizationsIdOrgBoardsFilterHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:idOrg/deltas',
    getOrganizationsIdOrgDeltasHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/organizations/:idOrg/desc',
    putOrganizationsIdOrgDescHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/organizations/:idOrg/displayName',
    putOrganizationsIdOrgDisplayNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organizations/:idOrg/logo',
    postOrganizationsIdOrgLogoHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/organizations/:idOrg/logo',
    deleteOrganizationsIdOrgLogoHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:idOrg/members',
    getOrganizationsIdOrgMembersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/organizations/:idOrg/members',
    putOrganizationsIdOrgMembersHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:idOrg/members/:filter',
    getOrganizationsIdOrgMembersFilterHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/organizations/:idOrg/members/:idMember',
    putOrganizationsIdOrgMembersIdMemberHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/organizations/:idOrg/members/:idMember',
    deleteOrganizationsIdOrgMembersIdMemberHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/organizations/:idOrg/members/:idMember/all',
    deleteOrganizationsIdOrgMembersIdMemberAllHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:idOrg/members/:idMember/cards',
    getOrganizationsIdOrgMembersIdMemberCardsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/organizations/:idOrg/members/:idMember/deactivated',
    putOrganizationsIdOrgMembersIdMemberDeactivatedHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:idOrg/membersInvited',
    getOrganizationsIdOrgMembersInvitedHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:idOrg/membersInvited/:field',
    getOrganizationsIdOrgMembersInvitedFieldHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:idOrg/memberships',
    getOrganizationsIdOrgMembershipsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:idOrg/memberships/:idMembership',
    getOrganizationsIdOrgMembershipsIdMembershipHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/organizations/:idOrg/memberships/:idMembership',
    putOrganizationsIdOrgMembershipsIdMembershipHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/organizations/:idOrg/name',
    putOrganizationsIdOrgNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/organizations/:idOrg/prefs/associatedDomain',
    putOrganizationsIdOrgPrefsAssociatedDomainHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/organizations/:idOrg/prefs/associatedDomain',
    deleteOrganizationsIdOrgPrefsAssociatedDomainHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/organizations/:idOrg/prefs/boardVisibilityRestrict/org',
    putOrganizationsIdOrgPrefsBoardVisibilityRestrictOrgHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/organizations/:idOrg/prefs/boardVisibilityRestrict/private',
    putOrganizationsIdOrgPrefsBoardVisibilityRestrictPrivateHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/organizations/:idOrg/prefs/boardVisibilityRestrict/public',
    putOrganizationsIdOrgPrefsBoardVisibilityRestrictPublicHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/organizations/:idOrg/prefs/externalMembersDisabled',
    putOrganizationsIdOrgPrefsExternalMembersDisabledHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/organizations/:idOrg/prefs/googleAppsVersion',
    putOrganizationsIdOrgPrefsGoogleAppsVersionHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/organizations/:idOrg/prefs/orgInviteRestrict',
    putOrganizationsIdOrgPrefsOrgInviteRestrictHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/organizations/:idOrg/prefs/orgInviteRestrict',
    deleteOrganizationsIdOrgPrefsOrgInviteRestrictHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/organizations/:idOrg/prefs/permissionLevel',
    putOrganizationsIdOrgPrefsPermissionLevelHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/organizations/:idOrg/website',
    putOrganizationsIdOrgWebsiteHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:idOrg/:field',
    getOrganizationsIdOrgFieldHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
