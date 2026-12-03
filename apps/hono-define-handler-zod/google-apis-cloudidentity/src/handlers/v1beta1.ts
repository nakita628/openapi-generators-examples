import { Hono } from 'hono'
import {
  getV1beta1DevicesHandler,
  postV1beta1DevicesHandler,
  getV1beta1GroupsHandler,
  postV1beta1GroupsHandler,
  getV1beta1GroupsLookupHandler,
  getV1beta1GroupsSearchHandler,
  getV1beta1InboundSamlSsoProfilesHandler,
  postV1beta1InboundSamlSsoProfilesHandler,
  getV1beta1InboundSsoAssignmentsHandler,
  postV1beta1InboundSsoAssignmentsHandler,
  getV1beta1NameHandler,
  deleteV1beta1NameHandler,
  patchV1beta1NameHandler,
  postV1beta1NameApproveHandler,
  postV1beta1NameBlockHandler,
  postV1beta1NameCancelHandler,
  postV1beta1NameCancelWipeHandler,
  getV1beta1NameIsInvitableUserHandler,
  postV1beta1NameModifyMembershipRolesHandler,
  postV1beta1NameMoveHandler,
  postV1beta1NameSendHandler,
  postV1beta1NameWipeHandler,
  getV1beta1ParentDeviceUsersHandler,
  getV1beta1ParentIdpCredentialsHandler,
  postV1beta1ParentIdpCredentialsAddHandler,
  getV1beta1ParentMembershipsHandler,
  postV1beta1ParentMembershipsHandler,
  getV1beta1ParentMembershipsCheckTransitiveMembershipHandler,
  getV1beta1ParentMembershipsGetMembershipGraphHandler,
  getV1beta1ParentMembershipsLookupHandler,
  getV1beta1ParentMembershipsSearchDirectGroupsHandler,
  getV1beta1ParentMembershipsSearchTransitiveGroupsHandler,
  getV1beta1ParentMembershipsSearchTransitiveMembershipsHandler,
  getV1beta1ParentUserinvitationsHandler,
  getV1beta1ParentLookupHandler,
} from '../routes'

export const v1beta1Handler = new Hono()
  .get(
    '/v1beta1/devices',
    getV1beta1DevicesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/devices',
    postV1beta1DevicesHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/groups',
    getV1beta1GroupsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/groups',
    postV1beta1GroupsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/groups:lookup',
    getV1beta1GroupsLookupHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/groups:search',
    getV1beta1GroupsSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/inboundSamlSsoProfiles',
    getV1beta1InboundSamlSsoProfilesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/inboundSamlSsoProfiles',
    postV1beta1InboundSamlSsoProfilesHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/inboundSsoAssignments',
    getV1beta1InboundSsoAssignmentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/inboundSsoAssignments',
    postV1beta1InboundSsoAssignmentsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:name',
    getV1beta1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1beta1/:name',
    deleteV1beta1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1beta1/:name',
    patchV1beta1NameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:name:approve',
    postV1beta1NameApproveHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:name:block',
    postV1beta1NameBlockHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:name:cancel',
    postV1beta1NameCancelHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:name:cancelWipe',
    postV1beta1NameCancelWipeHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:name:isInvitableUser',
    getV1beta1NameIsInvitableUserHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:name:modifyMembershipRoles',
    postV1beta1NameModifyMembershipRolesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:name:move',
    postV1beta1NameMoveHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:name:send',
    postV1beta1NameSendHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:name:wipe',
    postV1beta1NameWipeHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/deviceUsers',
    getV1beta1ParentDeviceUsersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/idpCredentials',
    getV1beta1ParentIdpCredentialsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:parent/idpCredentials:add',
    postV1beta1ParentIdpCredentialsAddHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/memberships',
    getV1beta1ParentMembershipsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:parent/memberships',
    postV1beta1ParentMembershipsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/memberships:checkTransitiveMembership',
    getV1beta1ParentMembershipsCheckTransitiveMembershipHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/memberships:getMembershipGraph',
    getV1beta1ParentMembershipsGetMembershipGraphHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/memberships:lookup',
    getV1beta1ParentMembershipsLookupHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/memberships:searchDirectGroups',
    getV1beta1ParentMembershipsSearchDirectGroupsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/memberships:searchTransitiveGroups',
    getV1beta1ParentMembershipsSearchTransitiveGroupsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/memberships:searchTransitiveMemberships',
    getV1beta1ParentMembershipsSearchTransitiveMembershipsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1beta1/:parent/userinvitations',
    getV1beta1ParentUserinvitationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent:lookup',
    getV1beta1ParentLookupHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
