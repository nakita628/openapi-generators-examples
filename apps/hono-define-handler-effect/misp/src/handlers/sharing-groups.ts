import { Hono } from 'hono'
import {
  postSharingGroupsAddHandler,
  postSharingGroupsEditSharingGroupIdHandler,
  deleteSharingGroupsDeleteSharingGroupIdHandler,
  getSharingGroupsHandler,
  getSharingGroupsViewSharingGroupIdHandler,
  postSharingGroupsAddOrgSharingGroupIdOrganisationIdHandler,
  postSharingGroupsRemoveOrgSharingGroupIdOrganisationIdHandler,
  postSharingGroupsAddServerSharingGroupIdServerIdHandler,
  postSharingGroupsRemoveServerSharingGroupServerIdServerIdHandler,
} from '../routes'

export const sharingGroupsHandler = new Hono()
  .post(
    '/sharing_groups/add',
    postSharingGroupsAddHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sharing_groups/edit/:sharingGroupId',
    postSharingGroupsEditSharingGroupIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sharing_groups/delete/:sharingGroupId',
    deleteSharingGroupsDeleteSharingGroupIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sharing_groups',
    getSharingGroupsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sharing_groups/view/:sharingGroupId',
    getSharingGroupsViewSharingGroupIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sharing_groups/addOrg/:sharingGroupId/:organisationId',
    postSharingGroupsAddOrgSharingGroupIdOrganisationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sharing_groups/removeOrg/:sharingGroupId/:organisationId',
    postSharingGroupsRemoveOrgSharingGroupIdOrganisationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sharing_groups/addServer/:sharingGroupId/:serverId',
    postSharingGroupsAddServerSharingGroupIdServerIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sharing_groups/removeServer/:sharingGroupServerId/:serverId',
    postSharingGroupsRemoveServerSharingGroupServerIdServerIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
