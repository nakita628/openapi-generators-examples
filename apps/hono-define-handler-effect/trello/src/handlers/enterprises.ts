import { Hono } from 'hono'
import {
  getEnterprisesIdHandler,
  getEnterprisesIdAuditlogHandler,
  getEnterprisesIdAdminsHandler,
  getEnterprisesIdSignupUrlHandler,
  getEnterprisesIdMembersQueryHandler,
  getEnterprisesIdMembersHandler,
  getEnterprisesIdMembersIdMemberHandler,
  getEnterprisesIdTransferrableOrganizationIdOrganizationHandler,
  getEnterprisesIdTransferrableBulkIdOrganizationsHandler,
  putEnterprisesIdEnterpriseJoinRequestBulkHandler,
  getEnterprisesIdClaimableOrganizationsHandler,
  getEnterprisesIdPendingOrganizationsHandler,
  postEnterprisesIdTokensHandler,
  getEnterprisesIdOrganizationsHandler,
  putEnterprisesIdOrganizationsHandler,
  putEnterprisesIdMembersIdMemberLicensedHandler,
  putEnterprisesIdMembersIdMemberDeactivatedHandler,
  putEnterprisesIdAdminsIdMemberHandler,
  deleteEnterprisesIdAdminsIdMemberHandler,
  deleteEnterprisesIdOrganizationsIdOrgHandler,
  getEnterprisesIdOrganizationsBulkIdOrganizationsHandler,
} from '../routes'

export const enterprisesHandler = new Hono()
  .get(
    '/enterprises/:id',
    getEnterprisesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/enterprises/:id/auditlog',
    getEnterprisesIdAuditlogHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/enterprises/:id/admins',
    getEnterprisesIdAdminsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/enterprises/:id/signupUrl',
    getEnterprisesIdSignupUrlHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/enterprises/:id/members/query',
    getEnterprisesIdMembersQueryHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/enterprises/:id/members',
    getEnterprisesIdMembersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/enterprises/:id/members/:idMember',
    getEnterprisesIdMembersIdMemberHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/enterprises/:id/transferrable/organization/:idOrganization',
    getEnterprisesIdTransferrableOrganizationIdOrganizationHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/enterprises/:id/transferrable/bulk/:idOrganizations',
    getEnterprisesIdTransferrableBulkIdOrganizationsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/enterprises/$:id/enterpriseJoinRequest/bulk',
    putEnterprisesIdEnterpriseJoinRequestBulkHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/enterprises/:id/claimableOrganizations',
    getEnterprisesIdClaimableOrganizationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/enterprises/:id/pendingOrganizations',
    getEnterprisesIdPendingOrganizationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/enterprises/:id/tokens',
    postEnterprisesIdTokensHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/enterprises/:id/organizations',
    getEnterprisesIdOrganizationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/enterprises/:id/organizations',
    putEnterprisesIdOrganizationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/enterprises/:id/members/:idMember/licensed',
    putEnterprisesIdMembersIdMemberLicensedHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/enterprises/:id/members/:idMember/deactivated',
    putEnterprisesIdMembersIdMemberDeactivatedHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/enterprises/:id/admins/:idMember',
    putEnterprisesIdAdminsIdMemberHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/enterprises/:id/admins/:idMember',
    deleteEnterprisesIdAdminsIdMemberHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/enterprises/:id/organizations/:idOrg',
    deleteEnterprisesIdOrganizationsIdOrgHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/enterprises/:id/organizations/bulk/:idOrganizations',
    getEnterprisesIdOrganizationsBulkIdOrganizationsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
