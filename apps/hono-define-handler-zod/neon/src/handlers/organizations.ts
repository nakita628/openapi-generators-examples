import { Hono } from 'hono'
import {
  getOrganizationsOrgIdHandler,
  getOrganizationsOrgIdApiKeysHandler,
  postOrganizationsOrgIdApiKeysHandler,
  deleteOrganizationsOrgIdApiKeysKeyIdHandler,
  getOrganizationsOrgIdMembersHandler,
  getOrganizationsOrgIdMembersMemberIdHandler,
  deleteOrganizationsOrgIdMembersMemberIdHandler,
  patchOrganizationsOrgIdMembersMemberIdHandler,
  getOrganizationsOrgIdInvitationsHandler,
  postOrganizationsOrgIdInvitationsHandler,
  getOrganizationsOrgIdVpcRegionRegionIdVpcEndpointsHandler,
  getOrganizationsOrgIdVpcRegionRegionIdVpcEndpointsVpcEndpointIdHandler,
  postOrganizationsOrgIdVpcRegionRegionIdVpcEndpointsVpcEndpointIdHandler,
  deleteOrganizationsOrgIdVpcRegionRegionIdVpcEndpointsVpcEndpointIdHandler,
} from '../routes'

export const organizationsHandler = new Hono()
  .get(
    '/organizations/:org_id',
    getOrganizationsOrgIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:org_id/api_keys',
    getOrganizationsOrgIdApiKeysHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organizations/:org_id/api_keys',
    postOrganizationsOrgIdApiKeysHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/organizations/:org_id/api_keys/:key_id',
    deleteOrganizationsOrgIdApiKeysKeyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:org_id/members',
    getOrganizationsOrgIdMembersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:org_id/members/:member_id',
    getOrganizationsOrgIdMembersMemberIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/organizations/:org_id/members/:member_id',
    deleteOrganizationsOrgIdMembersMemberIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/organizations/:org_id/members/:member_id',
    patchOrganizationsOrgIdMembersMemberIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:org_id/invitations',
    getOrganizationsOrgIdInvitationsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organizations/:org_id/invitations',
    postOrganizationsOrgIdInvitationsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:org_id/vpc/region/:region_id/vpc_endpoints',
    getOrganizationsOrgIdVpcRegionRegionIdVpcEndpointsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:org_id/vpc/region/:region_id/vpc_endpoints/:vpc_endpoint_id',
    getOrganizationsOrgIdVpcRegionRegionIdVpcEndpointsVpcEndpointIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/organizations/:org_id/vpc/region/:region_id/vpc_endpoints/:vpc_endpoint_id',
    postOrganizationsOrgIdVpcRegionRegionIdVpcEndpointsVpcEndpointIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/organizations/:org_id/vpc/region/:region_id/vpc_endpoints/:vpc_endpoint_id',
    deleteOrganizationsOrgIdVpcRegionRegionIdVpcEndpointsVpcEndpointIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
