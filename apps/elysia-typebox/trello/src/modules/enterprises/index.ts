import { Elysia, t } from 'elysia'
import {
  ClaimableOrganizationsSchema,
  EnterpriseSchema,
  EnterpriseAdminSchema,
  EnterpriseAuditLogSchema,
  ErrorSchema,
  LimitsObjectSchema,
  MemberSchema,
  MemberPrefsSchema,
  MembershipSchema,
  OrganizationSchema,
  OrganizationPrefsSchema,
  PendingOrganizationsSchema,
  TransferrableOrganizationSchema,
  TrelloIDSchema,
} from '../../components/schemas'
import { EnterprisesModel } from './model'

export const enterprises = new Elysia()
  .model({
    ClaimableOrganizations: ClaimableOrganizationsSchema,
    Enterprise: EnterpriseSchema,
    EnterpriseAdmin: EnterpriseAdminSchema,
    EnterpriseAuditLog: EnterpriseAuditLogSchema,
    Error: ErrorSchema,
    LimitsObject: LimitsObjectSchema,
    Member: MemberSchema,
    MemberPrefs: MemberPrefsSchema,
    Membership: MembershipSchema,
    Organization: OrganizationSchema,
    OrganizationPrefs: OrganizationPrefsSchema,
    PendingOrganizations: PendingOrganizationsSchema,
    TransferrableOrganization: TransferrableOrganizationSchema,
    TrelloID: TrelloIDSchema,
  })
  .get('/enterprises/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EnterprisesModel.getEnterprisesIdParams,
    query: EnterprisesModel.getEnterprisesIdQuery,
    response: { 200: 'Enterprise' },
    detail: {
      tags: [],
      summary: 'Get an Enterprise',
      description: 'Get an enterprise by its ID.',
      operationId: 'get-enterprises-id',
      security: [{ OAuth2: ['read:enterprise:trello'] }],
    },
  })
  .get('/enterprises/:id/auditlog', ({ params }) => { throw new Error('Not implemented') }, {
    params: EnterprisesModel.getEnterprisesIdAuditlogParams,
    response: { 200: EnterprisesModel.getEnterprisesIdAuditlogResponse200 },
    detail: {
      tags: [],
      summary: 'Get auditlog data for an Enterprise',
      description:
        "Returns an array of Actions related to the Enterprise object. Used for populating data sent to Google Sheets from an Enterprise's audit log page: https://trello.com/e/{enterprise_name}/admin/auditlog. An Enterprise admin token is required for this route. \n\n NOTE: For enterprises that have opted in to user management via AdminHub, the auditlog will will contain actions taken in AdminHub, but may not contain the source for those actions.",
      operationId: 'get-enterprises-id-auditlog',
      security: [{ OAuth2: ['write:enterprise:trello'] }],
    },
  })
  .get('/enterprises/:id/admins', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EnterprisesModel.getEnterprisesIdAdminsParams,
    query: EnterprisesModel.getEnterprisesIdAdminsQuery,
    response: { 200: 'EnterpriseAdmin', 401: 'Error', 404: 'Error', default: 'Error' },
    detail: {
      tags: [],
      summary: 'Get Enterprise admin Members',
      description: "Get an enterprise's admin members.",
      operationId: 'get-enterprises-id-admins',
      security: [{ OAuth2: ['read:enterprise:trello'] }],
    },
  })
  .get('/enterprises/:id/signupUrl', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EnterprisesModel.getEnterprisesIdSignupurlParams,
    query: EnterprisesModel.getEnterprisesIdSignupurlQuery,
    response: { 200: EnterprisesModel.getEnterprisesIdSignupurlResponse200 },
    detail: {
      tags: [],
      summary: 'Get signupUrl for Enterprise',
      description: 'Get the signup URL for an enterprise.',
      operationId: 'get-enterprises-id-signupurl',
      security: [{ OAuth2: [] }],
    },
  })
  .get('/enterprises/:id/members/query', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EnterprisesModel.getUsersIdParams,
    query: EnterprisesModel.getUsersIdQuery,
    response: { 200: EnterprisesModel.getUsersIdResponse200 },
    detail: {
      tags: [],
      summary: 'Get Users of an Enterprise',
      description:
        "Get an enterprise's users. You can choose to retrieve licensed members, board guests, etc. The response is paginated and will return 100 users at a time.",
      operationId: 'get-users-id',
      security: [{ OAuth2: [] }],
    },
  })
  .get('/enterprises/:id/members', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EnterprisesModel.getEnterprisesIdMembersParams,
    query: EnterprisesModel.getEnterprisesIdMembersQuery,
    response: { 200: EnterprisesModel.getEnterprisesIdMembersResponse200 },
    detail: {
      tags: [],
      summary: 'Get Members of Enterprise',
      description: 'Get the members of an enterprise.',
      operationId: 'get-enterprises-id-members',
      security: [{ OAuth2: ['read:enterprise:trello'] }],
    },
  })
  .get('/enterprises/:id/members/:idMember', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EnterprisesModel.getEnterprisesIdMembersIdmemberParams,
    query: EnterprisesModel.getEnterprisesIdMembersIdmemberQuery,
    response: { 200: 'Member', 401: 'Error', 404: 'Error', default: 'Error' },
    detail: {
      tags: [],
      summary: 'Get a Member of Enterprise',
      description: 'Get a specific member of an enterprise by ID.',
      operationId: 'get-enterprises-id-members-idmember',
      security: [{ OAuth2: ['read:enterprise:trello'] }],
    },
  })
  .get('/enterprises/:id/transferrable/organization/:idOrganization', ({ params }) => { throw new Error('Not implemented') }, {
    params: EnterprisesModel.getEnterprisesIdTransferrableOrganizationIdOrganizationParams,
    response: { 200: 'TransferrableOrganization', 401: 'Error', 404: 'Error', default: 'Error' },
    detail: {
      tags: [],
      summary: 'Get whether an organization can be transferred to an enterprise.',
      description: 'Get whether an organization can be transferred to an enterprise.',
      operationId: 'get-enterprises-id-transferrable-organization-idOrganization',
      security: [{ OAuth2: ['write:enterprise:trello'] }],
    },
  })
  .get('/enterprises/:id/transferrable/bulk/:idOrganizations', ({ params }) => { throw new Error('Not implemented') }, {
    params: EnterprisesModel.getEnterprisesIdTransferrableBulkIdOrganizationsParams,
    response: {
      200: EnterprisesModel.getEnterprisesIdTransferrableBulkIdOrganizationsResponse200,
      401: 'Error',
      404: 'Error',
      default: 'Error',
    },
    detail: {
      tags: [],
      summary: 'Get a bulk list of organizations that can be transferred to an enterprise.',
      description:
        'Get a list of organizations that can be transferred to an enterprise when given a bulk list of organizations.',
      operationId: 'get-enterprises-id-transferrable-bulk-idOrganizations',
      security: [{ OAuth2: ['write:enterprise:trello'] }],
    },
  })
  .put('/enterprises/$:id/enterpriseJoinRequest/bulk', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EnterprisesModel.putEnterprisesIdEnterpriseJoinRequestBulkParams,
    query: EnterprisesModel.putEnterprisesIdEnterpriseJoinRequestBulkQuery,
    response: { 200: t.Void(), 401: 'Error', 404: 'Error', default: 'Error' },
    detail: {
      tags: [],
      summary:
        'Decline enterpriseJoinRequests from one organization or a bulk list of organizations.',
      description:
        'Decline enterpriseJoinRequests from one organization or bulk amount of organizations',
      operationId: 'put-enterprises-id-enterpriseJoinRequest-bulk',
      security: [{ OAuth2: ['write:enterprise:trello'] }],
    },
  })
  .get('/enterprises/:id/claimableOrganizations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EnterprisesModel.getEnterprisesIdClaimableOrganizationsParams,
    query: EnterprisesModel.getEnterprisesIdClaimableOrganizationsQuery,
    response: { 200: 'ClaimableOrganizations', 401: 'Error', 404: 'Error', default: 'Error' },
    detail: {
      tags: [],
      summary: 'Get ClaimableOrganizations of an Enterprise',
      description:
        'Get the Workspaces that are claimable by the enterprise by ID. Can optionally query for workspaces based on activeness/ inactiveness.',
      operationId: 'get-enterprises-id-claimableOrganizations',
      security: [{ OAuth2: ['write:enterprise:trello'] }],
    },
  })
  .get('/enterprises/:id/pendingOrganizations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EnterprisesModel.getEnterprisesIdPendingOrganizationsParams,
    query: EnterprisesModel.getEnterprisesIdPendingOrganizationsQuery,
    response: {
      200: EnterprisesModel.getEnterprisesIdPendingOrganizationsResponse200,
      401: 'Error',
      404: 'Error',
      default: 'Error',
    },
    detail: {
      tags: [],
      summary: 'Get PendingOrganizations of an Enterprise',
      description: 'Get the Workspaces that are pending for the enterprise by ID.',
      operationId: 'get-enterprises-id-pendingOrganizations',
      security: [{ OAuth2: ['read:enterprise:trello'] }],
    },
  })
  .post('/enterprises/:id/tokens', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EnterprisesModel.postEnterprisesIdTokensParams,
    query: EnterprisesModel.postEnterprisesIdTokensQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Create an auth Token for an Enterprise.',
      description: 'Create an auth Token for an Enterprise.',
      operationId: 'post-enterprises-id-tokens',
    },
  })
  .get('/enterprises/:id/organizations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EnterprisesModel.getEnterprisesIdOrganizationsParams,
    query: EnterprisesModel.getEnterprisesIdOrganizationsQuery,
    response: {
      200: EnterprisesModel.getEnterprisesIdOrganizationsResponse200,
      401: 'Error',
      404: 'Error',
      default: 'Error',
    },
    detail: {
      tags: [],
      summary: 'Get Organizations of an Enterprise',
      description: 'Get the organizations of an enterprise.',
      operationId: 'get-enterprises-id-organizations',
      security: [{ OAuth2: ['read:enterprise:trello'] }],
    },
  })
  .put('/enterprises/:id/organizations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EnterprisesModel.putEnterprisesIdOrganizationsParams,
    query: EnterprisesModel.putEnterprisesIdOrganizationsQuery,
    response: {
      200: EnterprisesModel.putEnterprisesIdOrganizationsResponse200,
      401: 'Error',
      404: 'Error',
      default: 'Error',
    },
    detail: {
      tags: [],
      summary: 'Transfer an Organization to an Enterprise.',
      description:
        'Transfer an organization to an enterprise.\n\n NOTE: For enterprises that have opted in to user management via AdminHub, this endpoint will result in the organization being added to the enterprise asynchronously. A 200 response only indicates receipt of the request, it does not indicate successful addition to the enterprise.',
      operationId: 'put-enterprises-id-organizations',
      security: [{ OAuth2: ['write:enterprise:trello'] }],
    },
  })
  .put('/enterprises/:id/members/:idMember/licensed', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EnterprisesModel.putEnterprisesIdMembersIdmemberLicensedParams,
    query: EnterprisesModel.putEnterprisesIdMembersIdmemberLicensedQuery,
    response: { 200: 'Member', 401: 'Error', 404: 'Error', default: 'Error' },
    detail: {
      tags: [],
      summary: "Update a Member's licensed status",
      description:
        "This endpoint is used to update whether the provided Member should use one of the Enterprise's available licenses or not. Revoking a license will deactivate a Member of an Enterprise. \n\n NOTE: Revoking of licenses is not possible for enterprises that have opted in to user management via AdminHub.",
      operationId: 'put-enterprises-id-members-idmember-licensed',
      security: [{ OAuth2: ['write:enterprise:trello'] }],
    },
  })
  .put('/enterprises/:id/members/:idMember/deactivated', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EnterprisesModel.enterprisesIdMembersIdMemberDeactivatedParams,
    query: EnterprisesModel.enterprisesIdMembersIdMemberDeactivatedQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Deactivate a Member of an Enterprise.',
      description:
        'Deactivate a Member of an Enterprise.\n\n NOTE: Deactivation is not possible for enterprises that have opted in to user management via AdminHub.',
      operationId: 'enterprises-id-members-idMember-deactivated',
      security: [{ OAuth2: ['write:enterprise:trello'] }],
    },
  })
  .put('/enterprises/:id/admins/:idMember', ({ params }) => { throw new Error('Not implemented') }, {
    params: EnterprisesModel.putEnterprisesIdAdminsIdmemberParams,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Update Member to be admin of Enterprise',
      description:
        'Make Member an admin of Enterprise.\n\n NOTE: This endpoint is not available to enterprises that have opted in to user management via AdminHub.',
      operationId: 'put-enterprises-id-admins-idmember',
    },
  })
  .delete('/enterprises/:id/admins/:idMember', ({ params }) => { throw new Error('Not implemented') }, {
    params: EnterprisesModel.enterprisesIdOrganizationsIdmemberParams,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Remove a Member as admin from Enterprise.',
      description:
        'Remove a member as admin from an enterprise.\n\n NOTE: This endpoint is not available to enterprises that have opted in to user management via AdminHub.',
      operationId: 'enterprises-id-organizations-idmember',
    },
  })
  .delete('/enterprises/:id/organizations/:idOrg', ({ params }) => { throw new Error('Not implemented') }, {
    params: EnterprisesModel.deleteEnterprisesIdOrganizationsIdorgParams,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Delete an Organization from an Enterprise.',
      description: 'Remove an organization from an enterprise.',
      operationId: 'delete-enterprises-id-organizations-idorg',
    },
  })
  .get('/enterprises/:id/organizations/bulk/:idOrganizations', ({ params }) => { throw new Error('Not implemented') }, {
    params: EnterprisesModel.getEnterprisesIdOrganizationsBulkIdOrganizationsParams,
    response: { 200: t.Void(), 401: 'Error', 404: 'Error', default: 'Error' },
    detail: {
      tags: [],
      summary: 'Bulk accept a set of organizations to an Enterprise.',
      description:
        'Accept an array of organizations to an enterprise.\n\n NOTE: For enterprises that have opted in to user management via AdminHub, this endpoint will result in organizations being added to the enterprise asynchronously. A 200 response only indicates receipt of the request, it does not indicate successful addition to the enterprise.',
      operationId: 'get-enterprises-id-organizations-bulk-idOrganizations',
    },
  })
