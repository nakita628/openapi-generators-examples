import { Hono } from 'hono'
import {
  getBusinessesEmployersHandler,
  patchBusinessesInvitesHandler,
  getBusinessesBusinessIdAdAccountRequestsHandler,
  postBusinessesBusinessIdAdAccountRequestsAcceptHandler,
  postBusinessesBusinessIdAdAccountRequestsRejectHandler,
  getBusinessesBusinessIdAnalyticsHandler,
  getBusinessesBusinessIdAnalyticsAggregatedTimelineHandler,
  postBusinessesBusinessIdAssetGroupsHandler,
  deleteBusinessesBusinessIdAssetGroupsHandler,
  patchBusinessesBusinessIdAssetGroupsHandler,
  getBusinessesBusinessIdAssetsHandler,
  getBusinessesBusinessIdAssetsAssetIdMembersHandler,
  getBusinessesBusinessIdAssetsAssetIdPartnersHandler,
  getBusinessesBusinessIdAudiencesHandler,
  patchBusinessesBusinessIdAudiencesAdAccountsSharedHandler,
  patchBusinessesBusinessIdAudiencesBusinessesSharedHandler,
  getBusinessesBusinessIdAudiencesSharedAccountsHandler,
  getBusinessesBusinessIdInvitesHandler,
  postBusinessesBusinessIdInvitesHandler,
  deleteBusinessesBusinessIdInvitesHandler,
  postBusinessesBusinessIdInvitesAssetsAccessHandler,
  getBusinessesBusinessIdMembersHandler,
  deleteBusinessesBusinessIdMembersHandler,
  patchBusinessesBusinessIdMembersHandler,
  deleteBusinessesBusinessIdMembersAssetsAccessHandler,
  patchBusinessesBusinessIdMembersAssetsAccessHandler,
  getBusinessesBusinessIdMembersMemberIdAssetsHandler,
  getBusinessesBusinessIdPartnersHandler,
  deleteBusinessesBusinessIdPartnersHandler,
  deleteBusinessesBusinessIdPartnersAssetsHandler,
  patchBusinessesBusinessIdPartnersAssetsHandler,
  postBusinessesBusinessIdPartnersPartnerIdAdAccountRequestHandler,
  deleteBusinessesBusinessIdPartnersPartnerIdAdAccountRequestsAgencyOwnedAdAccountRequestIdHandler,
  patchBusinessesBusinessIdPartnersPartnerIdAdAccountRequestsAgencyOwnedAdAccountRequestIdHandler,
  getBusinessesBusinessIdPartnersPartnerIdAssetsHandler,
  postBusinessesBusinessIdRequestsAssetsAccessHandler,
  getBusinessesBusinessIdRmnContractsContractIdHandler,
  patchBusinessesBusinessIdRmnContractsContractIdProcessHandler,
  getBusinessesBusinessIdRmnPartnersPartnerIdAllowedDomainsHandler,
  getBusinessesBusinessIdRmnPartnersPartnerIdContractsHistoryHandler,
  postBusinessesBusinessIdRmnPartnersPartnerIdInviteHandler,
  patchBusinessesBusinessIdSystemUsersSystemUserIdHandler,
} from '../routes'

export const businessesHandler = new Hono()
  .get(
    '/businesses/employers',
    getBusinessesEmployersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/businesses/invites',
    patchBusinessesInvitesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/businesses/:business_id/ad_account_requests',
    getBusinessesBusinessIdAdAccountRequestsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/businesses/:business_id/ad_account_requests/accept',
    postBusinessesBusinessIdAdAccountRequestsAcceptHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/businesses/:business_id/ad_account_requests/reject',
    postBusinessesBusinessIdAdAccountRequestsRejectHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/businesses/:business_id/analytics',
    getBusinessesBusinessIdAnalyticsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/businesses/:business_id/analytics/aggregated_timeline',
    getBusinessesBusinessIdAnalyticsAggregatedTimelineHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/businesses/:business_id/asset_groups',
    postBusinessesBusinessIdAssetGroupsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/businesses/:business_id/asset_groups',
    deleteBusinessesBusinessIdAssetGroupsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/businesses/:business_id/asset_groups',
    patchBusinessesBusinessIdAssetGroupsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/businesses/:business_id/assets',
    getBusinessesBusinessIdAssetsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/businesses/:business_id/assets/:asset_id/members',
    getBusinessesBusinessIdAssetsAssetIdMembersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/businesses/:business_id/assets/:asset_id/partners',
    getBusinessesBusinessIdAssetsAssetIdPartnersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/businesses/:business_id/audiences',
    getBusinessesBusinessIdAudiencesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/businesses/:business_id/audiences/ad_accounts/shared',
    patchBusinessesBusinessIdAudiencesAdAccountsSharedHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/businesses/:business_id/audiences/businesses/shared',
    patchBusinessesBusinessIdAudiencesBusinessesSharedHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/businesses/:business_id/audiences/shared/accounts',
    getBusinessesBusinessIdAudiencesSharedAccountsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/businesses/:business_id/invites',
    getBusinessesBusinessIdInvitesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/businesses/:business_id/invites',
    postBusinessesBusinessIdInvitesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/businesses/:business_id/invites',
    deleteBusinessesBusinessIdInvitesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/businesses/:business_id/invites/assets/access',
    postBusinessesBusinessIdInvitesAssetsAccessHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/businesses/:business_id/members',
    getBusinessesBusinessIdMembersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/businesses/:business_id/members',
    deleteBusinessesBusinessIdMembersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/businesses/:business_id/members',
    patchBusinessesBusinessIdMembersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/businesses/:business_id/members/assets/access',
    deleteBusinessesBusinessIdMembersAssetsAccessHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/businesses/:business_id/members/assets/access',
    patchBusinessesBusinessIdMembersAssetsAccessHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/businesses/:business_id/members/:member_id/assets',
    getBusinessesBusinessIdMembersMemberIdAssetsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/businesses/:business_id/partners',
    getBusinessesBusinessIdPartnersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/businesses/:business_id/partners',
    deleteBusinessesBusinessIdPartnersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/businesses/:business_id/partners/assets',
    deleteBusinessesBusinessIdPartnersAssetsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/businesses/:business_id/partners/assets',
    patchBusinessesBusinessIdPartnersAssetsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/businesses/:business_id/partners/:partner_id/ad_account_request',
    postBusinessesBusinessIdPartnersPartnerIdAdAccountRequestHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/businesses/:business_id/partners/:partner_id/ad_account_requests/:agency_owned_ad_account_request_id',
    deleteBusinessesBusinessIdPartnersPartnerIdAdAccountRequestsAgencyOwnedAdAccountRequestIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/businesses/:business_id/partners/:partner_id/ad_account_requests/:agency_owned_ad_account_request_id',
    patchBusinessesBusinessIdPartnersPartnerIdAdAccountRequestsAgencyOwnedAdAccountRequestIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/businesses/:business_id/partners/:partner_id/assets',
    getBusinessesBusinessIdPartnersPartnerIdAssetsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/businesses/:business_id/requests/assets/access',
    postBusinessesBusinessIdRequestsAssetsAccessHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/businesses/:business_id/rmn/contracts/:contract_id',
    getBusinessesBusinessIdRmnContractsContractIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/businesses/:business_id/rmn/contracts/:contract_id/process',
    patchBusinessesBusinessIdRmnContractsContractIdProcessHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/businesses/:business_id/rmn/partners/:partner_id/allowed_domains',
    getBusinessesBusinessIdRmnPartnersPartnerIdAllowedDomainsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/businesses/:business_id/rmn/partners/:partner_id/contracts/history',
    getBusinessesBusinessIdRmnPartnersPartnerIdContractsHistoryHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/businesses/:business_id/rmn/partners/:partner_id/invite',
    postBusinessesBusinessIdRmnPartnersPartnerIdInviteHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/businesses/:business_id/system_users/:system_user_id',
    patchBusinessesBusinessIdSystemUsersSystemUserIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
