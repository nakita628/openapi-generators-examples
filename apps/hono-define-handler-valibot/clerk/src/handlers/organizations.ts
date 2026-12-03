import { Hono } from 'hono'
import {
  getOrganizationsHandler,
  postOrganizationsHandler,
  getOrganizationsOrganizationIdHandler,
  deleteOrganizationsOrganizationIdHandler,
  patchOrganizationsOrganizationIdHandler,
  putOrganizationsOrganizationIdMetadataHandler,
  patchOrganizationsOrganizationIdMetadataHandler,
  putOrganizationsOrganizationIdLogoHandler,
  deleteOrganizationsOrganizationIdLogoHandler,
  getOrganizationsOrganizationIdBillingSubscriptionHandler,
  getOrganizationsOrganizationIdBillingCreditsHandler,
  postOrganizationsOrganizationIdBillingCreditsHandler,
  getOrganizationsOrganizationIdInvitationsHandler,
  postOrganizationsOrganizationIdInvitationsHandler,
  postOrganizationsOrganizationIdInvitationsBulkHandler,
  getOrganizationsOrganizationIdInvitationsPendingHandler,
  getOrganizationsOrganizationIdInvitationsInvitationIdHandler,
  postOrganizationsOrganizationIdInvitationsInvitationIdRevokeHandler,
  getOrganizationsOrganizationIdMembershipsHandler,
  postOrganizationsOrganizationIdMembershipsHandler,
  deleteOrganizationsOrganizationIdMembershipsUserIdHandler,
  patchOrganizationsOrganizationIdMembershipsUserIdHandler,
  patchOrganizationsOrganizationIdMembershipsUserIdMetadataHandler,
  getOrganizationsOrganizationIdDomainsHandler,
  postOrganizationsOrganizationIdDomainsHandler,
  deleteOrganizationsOrganizationIdDomainsDomainIdHandler,
  patchOrganizationsOrganizationIdDomainsDomainIdHandler,
  postOrganizationsOrganizationIdDomainsDomainIdVerifyOwnershipHandler,
} from '../routes'

export const organizationsHandler = new Hono()
  .get(
    '/organizations',
    getOrganizationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organizations',
    postOrganizationsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:organization_id',
    getOrganizationsOrganizationIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/organizations/:organization_id',
    deleteOrganizationsOrganizationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/organizations/:organization_id',
    patchOrganizationsOrganizationIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/organizations/:organization_id/metadata',
    putOrganizationsOrganizationIdMetadataHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/organizations/:organization_id/metadata',
    patchOrganizationsOrganizationIdMetadataHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/organizations/:organization_id/logo',
    putOrganizationsOrganizationIdLogoHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/organizations/:organization_id/logo',
    deleteOrganizationsOrganizationIdLogoHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:organization_id/billing/subscription',
    getOrganizationsOrganizationIdBillingSubscriptionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:organization_id/billing/credits',
    getOrganizationsOrganizationIdBillingCreditsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organizations/:organization_id/billing/credits',
    postOrganizationsOrganizationIdBillingCreditsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:organization_id/invitations',
    getOrganizationsOrganizationIdInvitationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organizations/:organization_id/invitations',
    postOrganizationsOrganizationIdInvitationsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organizations/:organization_id/invitations/bulk',
    postOrganizationsOrganizationIdInvitationsBulkHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:organization_id/invitations/pending',
    getOrganizationsOrganizationIdInvitationsPendingHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:organization_id/invitations/:invitation_id',
    getOrganizationsOrganizationIdInvitationsInvitationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organizations/:organization_id/invitations/:invitation_id/revoke',
    postOrganizationsOrganizationIdInvitationsInvitationIdRevokeHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organizations/:organization_id/memberships',
    getOrganizationsOrganizationIdMembershipsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organizations/:organization_id/memberships',
    postOrganizationsOrganizationIdMembershipsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/organizations/:organization_id/memberships/:user_id',
    deleteOrganizationsOrganizationIdMembershipsUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/organizations/:organization_id/memberships/:user_id',
    patchOrganizationsOrganizationIdMembershipsUserIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/organizations/:organization_id/memberships/:user_id/metadata',
    patchOrganizationsOrganizationIdMembershipsUserIdMetadataHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organizations/:organization_id/domains',
    getOrganizationsOrganizationIdDomainsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organizations/:organization_id/domains',
    postOrganizationsOrganizationIdDomainsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/organizations/:organization_id/domains/:domain_id',
    deleteOrganizationsOrganizationIdDomainsDomainIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/organizations/:organization_id/domains/:domain_id',
    patchOrganizationsOrganizationIdDomainsDomainIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organizations/:organization_id/domains/:domain_id/verify_ownership',
    postOrganizationsOrganizationIdDomainsDomainIdVerifyOwnershipHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
