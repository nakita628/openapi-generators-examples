import { Hono } from 'hono'
import {
  postBusinessAccessBusinessHierarchyBusinessHierarchyIdBrandAccountsHandler,
  patchBusinessAccessBusinessHierarchyBusinessHierarchyIdBrandAccountsBrandAccountIdHandler,
  postBusinessAccessBusinessRmnInvitesBusinessRelationshipInviteIdAuthProcessActionHandler,
} from '../routes'

export const businessAccessHandler = new Hono()
  .post(
    '/business_access/business_hierarchy/:business_hierarchy_id/brand_accounts',
    postBusinessAccessBusinessHierarchyBusinessHierarchyIdBrandAccountsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/business_access/business_hierarchy/:business_hierarchy_id/brand_accounts/:brand_account_id',
    patchBusinessAccessBusinessHierarchyBusinessHierarchyIdBrandAccountsBrandAccountIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/business_access/business_rmn_invites/:business_relationship_invite_id/auth_process_action',
    postBusinessAccessBusinessRmnInvitesBusinessRelationshipInviteIdAuthProcessActionHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
