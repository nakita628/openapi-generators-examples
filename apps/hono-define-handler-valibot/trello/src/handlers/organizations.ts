import { Hono } from 'hono'
import {
  postOrganizationsHandler,
  getOrganizationsIdHandler,
  putOrganizationsIdHandler,
  deleteOrganizationsIdHandler,
  getOrganizationsIdFieldHandler,
  getOrganizationsIdActionsHandler,
  getOrganizationsIdBoardsHandler,
  getOrganizationsIdExportsHandler,
  postOrganizationsIdExportsHandler,
  getOrganizationsIdMembersHandler,
  putOrganizationsIdMembersHandler,
  getOrganizationsIdMembershipsHandler,
  getOrganizationsIdMembershipsIdMembershipHandler,
  getOrganizationsIdPluginDataHandler,
  getOrganizationsIdTagsHandler,
  postOrganizationsIdTagsHandler,
  putOrganizationsIdMembersIdMemberHandler,
  deleteOrganizationsIdMembersIdMemberHandler,
  putOrganizationsIdMembersIdMemberDeactivatedHandler,
  postOrganizationsIdLogoHandler,
  deleteOrganizationsIdLogoHandler,
  deleteOrganizationsIdMembersIdMemberAllHandler,
  deleteOrganizationsIdPrefsAssociatedDomainHandler,
  deleteOrganizationsIdPrefsOrgInviteRestrictHandler,
  deleteOrganizationsIdTagsIdTagHandler,
  getOrganizationsIdNewBillableGuestsIdBoardHandler,
} from '../routes'

export const organizationsHandler = new Hono()
  .post(
    '/organizations',
    postOrganizationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:id',
    getOrganizationsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/organizations/:id',
    putOrganizationsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/organizations/:id',
    deleteOrganizationsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:id/:field',
    getOrganizationsIdFieldHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:id/actions',
    getOrganizationsIdActionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:id/boards',
    getOrganizationsIdBoardsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:id/exports',
    getOrganizationsIdExportsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organizations/:id/exports',
    postOrganizationsIdExportsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:id/members',
    getOrganizationsIdMembersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/organizations/:id/members',
    putOrganizationsIdMembersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:id/memberships',
    getOrganizationsIdMembershipsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:id/memberships/:idMembership',
    getOrganizationsIdMembershipsIdMembershipHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:id/pluginData',
    getOrganizationsIdPluginDataHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:id/tags',
    getOrganizationsIdTagsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organizations/:id/tags',
    postOrganizationsIdTagsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/organizations/:id/members/:idMember',
    putOrganizationsIdMembersIdMemberHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/organizations/:id/members/:idMember',
    deleteOrganizationsIdMembersIdMemberHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/organizations/:id/members/:idMember/deactivated',
    putOrganizationsIdMembersIdMemberDeactivatedHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organizations/:id/logo',
    postOrganizationsIdLogoHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/organizations/:id/logo',
    deleteOrganizationsIdLogoHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/organizations/:id/members/:idMember/all',
    deleteOrganizationsIdMembersIdMemberAllHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/organizations/:id/prefs/associatedDomain',
    deleteOrganizationsIdPrefsAssociatedDomainHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/organizations/:id/prefs/orgInviteRestrict',
    deleteOrganizationsIdPrefsOrgInviteRestrictHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/organizations/:id/tags/:idTag',
    deleteOrganizationsIdTagsIdTagHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:id/newBillableGuests/:idBoard',
    getOrganizationsIdNewBillableGuestsIdBoardHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
