import { Elysia } from 'elysia'
import {
  AccountAttachPaymentMethodResponseSchema,
  AccountAuthenticationMethodCreateRequestBodySchema,
  AccountAuthenticationMethodCreateResponseSchema,
  AccountAuthenticationMethodDeleteResponseSchema,
  AccountAuthenticationMethodGetResponseSchema,
  AccountAuthenticationMethodUpdateRequestBodySchema,
  AccountAuthenticationMethodUpdateResponseSchema,
  AccountAuthenticationMethodsListResponseSchema,
  AccountBillingGroupListResponseSchema,
  AccountCreateRequestBodySchema,
  AccountCreateResponseSchema,
  AccountDeleteResponseSchema,
  AccountEventListResponseSchema,
  AccountGetResponseSchema,
  AccountListResponseSchema,
  AccountMoveRequestBodySchema,
  AccountMoveResponseSchema,
  AccountPaymentMethodDeleteResponseSchema,
  AccountPaymentMethodsListResponseSchema,
  AccountProjectsListResponseSchema,
  AccountProjectsTeamsListResponseSchema,
  AccountTeamCreateResponseSchema,
  AccountTeamDeleteResponseSchema,
  AccountTeamGetResponseSchema,
  AccountTeamInvitesListResponseSchema,
  AccountTeamListResponseSchema,
  AccountTeamMemberCancelInviteResponseSchema,
  AccountTeamMemberVerifyInviteResponseSchema,
  AccountTeamMembersDeleteResponseSchema,
  AccountTeamMembersInviteResponseSchema,
  AccountTeamMembersListResponseSchema,
  AccountTeamProjectAssociateRequestBodySchema,
  AccountTeamProjectAssociateResponseSchema,
  AccountTeamProjectAssociationUpdateRequestBodySchema,
  AccountTeamProjectAssociationUpdateResponseSchema,
  AccountTeamProjectDisassociateResponseSchema,
  AccountTeamProjectListResponseSchema,
  AccountTeamUpdateRequestBodySchema,
  AccountTeamUpdateResponseSchema,
  AccountUpdateRequestBodySchema,
  AccountUpdateResponseSchema,
  AccountUserProjectsListResponseSchema,
  AccountUserTeamsListResponseSchema,
  AccountUsersSearchRequestBodySchema,
  AccountUsersSearchResponseSchema,
  MySQLAccountQueryOptimizeRequestBodySchema,
  MySQLAccountQueryOptimizeResponseSchema,
  PGAccountQueryOptimizeRequestBodySchema,
  PGAccountQueryOptimizeResponseSchema,
} from '../../components/schemas'
import { AccountModel } from './model'

export const account = new Elysia()
  .model({
    AccountAttachPaymentMethodResponse: AccountAttachPaymentMethodResponseSchema,
    AccountAuthenticationMethodCreateRequestBody:
      AccountAuthenticationMethodCreateRequestBodySchema,
    AccountAuthenticationMethodCreateResponse: AccountAuthenticationMethodCreateResponseSchema,
    AccountAuthenticationMethodDeleteResponse: AccountAuthenticationMethodDeleteResponseSchema,
    AccountAuthenticationMethodGetResponse: AccountAuthenticationMethodGetResponseSchema,
    AccountAuthenticationMethodUpdateRequestBody:
      AccountAuthenticationMethodUpdateRequestBodySchema,
    AccountAuthenticationMethodUpdateResponse: AccountAuthenticationMethodUpdateResponseSchema,
    AccountAuthenticationMethodsListResponse: AccountAuthenticationMethodsListResponseSchema,
    AccountBillingGroupListResponse: AccountBillingGroupListResponseSchema,
    AccountCreateRequestBody: AccountCreateRequestBodySchema,
    AccountCreateResponse: AccountCreateResponseSchema,
    AccountDeleteResponse: AccountDeleteResponseSchema,
    AccountEventListResponse: AccountEventListResponseSchema,
    AccountGetResponse: AccountGetResponseSchema,
    AccountListResponse: AccountListResponseSchema,
    AccountMoveRequestBody: AccountMoveRequestBodySchema,
    AccountMoveResponse: AccountMoveResponseSchema,
    AccountPaymentMethodDeleteResponse: AccountPaymentMethodDeleteResponseSchema,
    AccountPaymentMethodsListResponse: AccountPaymentMethodsListResponseSchema,
    AccountProjectsListResponse: AccountProjectsListResponseSchema,
    AccountProjectsTeamsListResponse: AccountProjectsTeamsListResponseSchema,
    AccountTeamCreateResponse: AccountTeamCreateResponseSchema,
    AccountTeamDeleteResponse: AccountTeamDeleteResponseSchema,
    AccountTeamGetResponse: AccountTeamGetResponseSchema,
    AccountTeamInvitesListResponse: AccountTeamInvitesListResponseSchema,
    AccountTeamListResponse: AccountTeamListResponseSchema,
    AccountTeamMemberCancelInviteResponse: AccountTeamMemberCancelInviteResponseSchema,
    AccountTeamMemberVerifyInviteResponse: AccountTeamMemberVerifyInviteResponseSchema,
    AccountTeamMembersDeleteResponse: AccountTeamMembersDeleteResponseSchema,
    AccountTeamMembersInviteResponse: AccountTeamMembersInviteResponseSchema,
    AccountTeamMembersListResponse: AccountTeamMembersListResponseSchema,
    AccountTeamProjectAssociateRequestBody: AccountTeamProjectAssociateRequestBodySchema,
    AccountTeamProjectAssociateResponse: AccountTeamProjectAssociateResponseSchema,
    AccountTeamProjectAssociationUpdateRequestBody:
      AccountTeamProjectAssociationUpdateRequestBodySchema,
    AccountTeamProjectAssociationUpdateResponse: AccountTeamProjectAssociationUpdateResponseSchema,
    AccountTeamProjectDisassociateResponse: AccountTeamProjectDisassociateResponseSchema,
    AccountTeamProjectListResponse: AccountTeamProjectListResponseSchema,
    AccountTeamUpdateRequestBody: AccountTeamUpdateRequestBodySchema,
    AccountTeamUpdateResponse: AccountTeamUpdateResponseSchema,
    AccountUpdateRequestBody: AccountUpdateRequestBodySchema,
    AccountUpdateResponse: AccountUpdateResponseSchema,
    AccountUserProjectsListResponse: AccountUserProjectsListResponseSchema,
    AccountUserTeamsListResponse: AccountUserTeamsListResponseSchema,
    AccountUsersSearchRequestBody: AccountUsersSearchRequestBodySchema,
    AccountUsersSearchResponse: AccountUsersSearchResponseSchema,
    MySQLAccountQueryOptimizeRequestBody: MySQLAccountQueryOptimizeRequestBodySchema,
    MySQLAccountQueryOptimizeResponse: MySQLAccountQueryOptimizeResponseSchema,
    PGAccountQueryOptimizeRequestBody: PGAccountQueryOptimizeRequestBodySchema,
    PGAccountQueryOptimizeResponse: PGAccountQueryOptimizeResponseSchema,
  })
  .get('/account/:account_id/payment_methods', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountModel.AccountPaymentMethodsListParams,
    response: { 200: 'AccountPaymentMethodsListResponse' },
    detail: {
      tags: ['Account'],
      summary: 'List credit cards attached as a payment method to the account',
      description:
        '<p>The API endpoint /v1/account/{account_id}/payment_methods is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/payment-method/credit-cards instead. It will be removed on 2026-07-17.</p>',
      operationId: 'AccountPaymentMethodsList',
      security: [{ tokenAuth: [], oauth2: ['accounts:read', 'payments:read'] }],
    },
  })
  .post('/account/:account_id/payment_methods', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountModel.AccountAttachPaymentMethodParams,
    response: { 200: 'AccountAttachPaymentMethodResponse' },
    detail: {
      tags: ['Account'],
      summary: 'Attach payment method for account',
      description:
        '<p>The API endpoint /v1/account/{account_id}/payment_methods is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/payment-method/credit-cards instead. It will be removed on 2026-07-17.</p>',
      operationId: 'AccountAttachPaymentMethod',
      security: [{ tokenAuth: [], oauth2: ['accounts:write', 'payments:write'] }],
    },
  })
  .get('/account/:account_id/authentication', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountModel.AccountAuthenticationMethodsListParams,
    response: { 200: 'AccountAuthenticationMethodsListResponse' },
    detail: {
      tags: ['Account'],
      summary: 'List authentication methods',
      operationId: 'AccountAuthenticationMethodsList',
      security: [{ tokenAuth: [], oauth2: ['accounts:read', 'authentication:read'] }],
    },
  })
  .post('/account/:account_id/authentication', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AccountModel.AccountAuthenticationMethodCreateParams,
    body: 'AccountAuthenticationMethodCreateRequestBody',
    response: { 200: 'AccountAuthenticationMethodCreateResponse' },
    detail: {
      tags: ['Account'],
      summary: 'Create a new authentication method',
      operationId: 'AccountAuthenticationMethodCreate',
      security: [{ tokenAuth: [], oauth2: ['accounts:write', 'authentication:write'] }],
    },
  })
  .get(
    '/account/:account_id/authentication/:account_authentication_method_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: AccountModel.AccountAuthenticationMethodGetParams,
      response: { 200: 'AccountAuthenticationMethodGetResponse' },
      detail: {
        tags: ['Account'],
        summary: 'Get details of a single authentication method',
        operationId: 'AccountAuthenticationMethodGet',
        security: [{ tokenAuth: [], oauth2: ['accounts:read', 'authentication:read'] }],
      },
    },
  )
  .put(
    '/account/:account_id/authentication/:account_authentication_method_id',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: AccountModel.AccountAuthenticationMethodUpdateParams,
      body: 'AccountAuthenticationMethodUpdateRequestBody',
      response: { 200: 'AccountAuthenticationMethodUpdateResponse' },
      detail: {
        tags: ['Account'],
        summary: 'Update authentication method',
        operationId: 'AccountAuthenticationMethodUpdate',
        security: [{ tokenAuth: [], oauth2: ['accounts:write', 'authentication:write'] }],
      },
    },
  )
  .delete(
    '/account/:account_id/authentication/:account_authentication_method_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: AccountModel.AccountAuthenticationMethodDeleteParams,
      response: { 200: 'AccountAuthenticationMethodDeleteResponse' },
      detail: {
        tags: ['Account'],
        summary: 'Delete authentication method',
        operationId: 'AccountAuthenticationMethodDelete',
        security: [{ tokenAuth: [], oauth2: ['accounts:write', 'authentication:write'] }],
      },
    },
  )
  .get('/account/:account_id/billing-group', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountModel.AccountBillingGroupListParams,
    response: { 200: 'AccountBillingGroupListResponse' },
    detail: {
      tags: ['Account'],
      summary: 'List account billing groups',
      description:
        '<p>The API endpoint /v1/account/{account_id}/billing-group is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/billing-groups instead. It will be removed on 2026-09-22.</p>',
      operationId: 'AccountBillingGroupList',
      security: [{ tokenAuth: [], oauth2: ['accounts:read', 'billing:read'] }],
    },
  })
  .get('/account', () => { throw new Error('Not implemented') }, {
    response: { 200: 'AccountListResponse' },
    detail: {
      tags: ['Account'],
      summary: 'List accounts you have access to',
      operationId: 'AccountList',
      security: [{ tokenAuth: [], oauth2: ['accounts:read'] }],
    },
  })
  .post('/account', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AccountCreateRequestBody',
    response: {
      200: 'AccountCreateResponse',
      400: AccountModel.AccountCreateResponse400,
      403: AccountModel.AccountCreateResponse403,
    },
    detail: {
      tags: ['Account'],
      summary: 'Create a new account',
      operationId: 'AccountCreate',
      security: [{ tokenAuth: [], oauth2: ['accounts:write'] }],
    },
  })
  .get('/account/:account_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountModel.AccountGetParams,
    response: { 200: 'AccountGetResponse' },
    detail: {
      tags: ['Account'],
      summary: 'Get account details',
      operationId: 'AccountGet',
      security: [{ tokenAuth: [], oauth2: ['accounts:read'] }],
    },
  })
  .put('/account/:account_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AccountModel.AccountUpdateParams,
    body: 'AccountUpdateRequestBody',
    response: { 200: 'AccountUpdateResponse' },
    detail: {
      tags: ['Account'],
      summary: 'Update existing account',
      operationId: 'AccountUpdate',
      security: [{ tokenAuth: [], oauth2: ['accounts:write'] }],
    },
  })
  .delete('/account/:account_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountModel.AccountDeleteParams,
    response: { 200: 'AccountDeleteResponse' },
    detail: {
      tags: ['Account'],
      summary: 'Delete empty account',
      operationId: 'AccountDelete',
      security: [{ tokenAuth: [], oauth2: ['accounts:write'] }],
    },
  })
  .get('/account/:account_id/events', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountModel.AccountEventListParams,
    response: { 200: 'AccountEventListResponse' },
    detail: {
      tags: ['Account'],
      summary: 'List account events',
      operationId: 'AccountEventList',
      security: [{ tokenAuth: [], oauth2: ['accounts:read'] }],
    },
  })
  .put('/account/:account_id/parent_account', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AccountModel.AccountMoveParams,
    body: 'AccountMoveRequestBody',
    response: { 200: 'AccountMoveResponse' },
    detail: {
      tags: ['Account'],
      summary: 'Move an existing organization unit',
      operationId: 'AccountMove',
      security: [{ tokenAuth: [], oauth2: ['accounts:write'] }],
    },
  })
  .delete('/account/:account_id/payment_method/:card_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountModel.AccountPaymentMethodDeleteParams,
    response: { 200: 'AccountPaymentMethodDeleteResponse' },
    detail: {
      tags: ['Account'],
      summary: 'Delete credit card attached to the account as a payment method',
      description:
        '<p>The API endpoint /v1/account/{account_id}/payment_method/{card_id} is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/payment-method/credit-card/{payment_method_id} instead. It will be removed on 2026-07-17.</p>',
      operationId: 'AccountPaymentMethodDelete',
      security: [{ tokenAuth: [], oauth2: ['accounts:write', 'payments:write'] }],
    },
  })
  .get('/account/:account_id/projects', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountModel.AccountProjectsListParams,
    response: { 200: 'AccountProjectsListResponse' },
    detail: {
      tags: ['Account'],
      summary: 'List projects belonging to account',
      description:
        '<p>The API endpoint /v1/account/{account_id}/projects is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/projects instead. It will be removed on 2027-01-31.</p>',
      operationId: 'AccountProjectsList',
      security: [{ tokenAuth: [], oauth2: ['accounts:read', 'projects:read'] }],
    },
  })
  .get('/account/:account_id/project/:project_name/teams', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountModel.AccountProjectsTeamsListParams,
    response: { 200: 'AccountProjectsTeamsListResponse' },
    detail: {
      tags: ['Account'],
      summary: 'List account teams associated to a project',
      description:
        '<p>Teams have been replaced by groups. To make the transition to groups smoother, migrate your teams to groups. Members of the Account Owners team are automatically made super admin. You can change their access level by revoking super admin privileges, or by granting other roles and permissions.</p><p>The API endpoint /v1/account/{account_id}/project/{project_name}/teams is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/permissions/project/{project_id} instead. It will be removed on 2026-06-15.</p>',
      operationId: 'AccountProjectsTeamsList',
      security: [{ tokenAuth: [], oauth2: ['accounts:read', 'projects:read'] }],
    },
  })
  .get('/account/:account_id/teams', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountModel.AccountTeamListParams,
    response: { 200: 'AccountTeamListResponse' },
    detail: {
      tags: ['Account'],
      summary: 'List teams belonging to an account',
      description:
        '<p>Teams have been replaced by groups. To make the transition to groups smoother, migrate your teams to groups. Members of the Account Owners team are automatically made super admin. You can change their access level by revoking super admin privileges, or by granting other roles and permissions.</p><p>The API endpoint /v1/account/{account_id}/teams is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/user-groups instead. It will be removed on 2026-06-15.</p>',
      operationId: 'AccountTeamList',
      security: [{ tokenAuth: [], oauth2: ['accounts:read'] }],
    },
  })
  .post('/account/:account_id/teams', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountModel.AccountTeamCreateParams,
    response: {
      200: 'AccountTeamCreateResponse',
      400: AccountModel.AccountTeamCreateResponse400,
      403: AccountModel.AccountTeamCreateResponse403,
      404: AccountModel.AccountTeamCreateResponse404,
    },
    detail: {
      tags: ['Account'],
      summary: 'Create a new team',
      description:
        '<p>Teams have been replaced by groups. To make the transition to groups smoother, migrate your teams to groups. Members of the Account Owners team are automatically made super admin. You can change their access level by revoking super admin privileges, or by granting other roles and permissions.</p><p>The API endpoint /v1/account/{account_id}/teams is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/user-groups instead. It will be removed on 2026-03-11.</p>',
      operationId: 'AccountTeamCreate',
      security: [{ tokenAuth: [], oauth2: ['accounts:write'] }],
    },
  })
  .get('/account/:account_id/team/:team_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountModel.AccountTeamGetParams,
    response: { 200: 'AccountTeamGetResponse' },
    detail: {
      tags: ['Account'],
      summary: 'Get details for a single team',
      description:
        '<p>Teams have been replaced by groups. To make the transition to groups smoother, migrate your teams to groups. Members of the Account Owners team are automatically made super admin. You can change their access level by revoking super admin privileges, or by granting other roles and permissions.</p><p>The API endpoint /v1/account/{account_id}/team/{team_id} is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/user-groups instead. It will be removed on 2026-06-15.</p>',
      operationId: 'AccountTeamGet',
      security: [{ tokenAuth: [], oauth2: ['accounts:read'] }],
    },
  })
  .put('/account/:account_id/team/:team_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AccountModel.AccountTeamUpdateParams,
    body: 'AccountTeamUpdateRequestBody',
    response: { 200: 'AccountTeamUpdateResponse' },
    detail: {
      tags: ['Account'],
      summary: 'Update team details',
      description:
        '<p>Teams have been replaced by groups. To make the transition to groups smoother, migrate your teams to groups. Members of the Account Owners team are automatically made super admin. You can change their access level by revoking super admin privileges, or by granting other roles and permissions.</p><p>The API endpoint /v1/account/{account_id}/team/{team_id} is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/user-groups instead. It will be removed on 2026-06-15.</p>',
      operationId: 'AccountTeamUpdate',
      security: [{ tokenAuth: [], oauth2: ['accounts:write'] }],
    },
  })
  .delete('/account/:account_id/team/:team_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountModel.AccountTeamDeleteParams,
    response: { 200: 'AccountTeamDeleteResponse' },
    detail: {
      tags: ['Account'],
      summary: 'Delete a team',
      description:
        '<p>Teams have been replaced by groups. To make the transition to groups smoother, migrate your teams to groups. Members of the Account Owners team are automatically made super admin. You can change their access level by revoking super admin privileges, or by granting other roles and permissions.</p><p>The API endpoint /v1/account/{account_id}/team/{team_id} is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/user-groups instead. It will be removed on 2026-06-15.</p>',
      operationId: 'AccountTeamDelete',
      security: [{ tokenAuth: [], oauth2: ['accounts:write'] }],
    },
  })
  .get('/account/:account_id/team/:team_id/invites', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountModel.AccountTeamInvitesListParams,
    response: { 200: 'AccountTeamInvitesListResponse' },
    detail: {
      tags: ['Account'],
      summary: 'List pending invites',
      description:
        '<p>Teams have been replaced by groups. To make the transition to groups smoother, migrate your teams to groups. Members of the Account Owners team are automatically made super admin. You can change their access level by revoking super admin privileges, or by granting other roles and permissions.</p><p>The API endpoint /v1/account/{account_id}/team/{team_id}/invites is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/invitation instead. It will be removed on 2026-05-21.</p>',
      operationId: 'AccountTeamInvitesList',
      security: [{ tokenAuth: [], oauth2: ['accounts:read'] }],
    },
  })
  .delete('/account/:account_id/team/:team_id/invites/:user_email', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountModel.AccountTeamMemberCancelInviteParams,
    response: { 200: 'AccountTeamMemberCancelInviteResponse' },
    detail: {
      tags: ['Account'],
      summary: 'Cancel pending user invite',
      description:
        '<p>Teams have been replaced by groups. To make the transition to groups smoother, migrate your teams to groups. Members of the Account Owners team are automatically made super admin. You can change their access level by revoking super admin privileges, or by granting other roles and permissions.</p><p>The API endpoint /v1/account/{account_id}/team/{team_id}/invites/{user_email} is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/invitation/{user_email} instead. It will be removed on 2026-05-21.</p>',
      operationId: 'AccountTeamMemberCancelInvite',
      security: [{ tokenAuth: [], oauth2: ['accounts:write'] }],
    },
  })
  .post('/account/:account_id/invite/:invite_verification_code', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountModel.AccountTeamMemberVerifyInviteParams,
    response: { 200: 'AccountTeamMemberVerifyInviteResponse' },
    detail: {
      tags: ['Account'],
      summary: 'Confirm account team invite',
      description:
        '<p>The API endpoint /v1/account/{account_id}/invite/{invite_verification_code} is deprecated and will be removed on 2026-03-23.</p>',
      operationId: 'AccountTeamMemberVerifyInvite',
    },
  })
  .delete('/account/:account_id/team/:team_id/member/:user_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountModel.AccountTeamMembersDeleteParams,
    response: { 200: 'AccountTeamMembersDeleteResponse' },
    detail: {
      tags: ['Account'],
      summary: 'Remove a member from the team',
      description:
        '<p>Teams have been replaced by groups. To make the transition to groups smoother, migrate your teams to groups. Members of the Account Owners team are automatically made super admin. You can change their access level by revoking super admin privileges, or by granting other roles and permissions.</p><p>The API endpoint /v1/account/{account_id}/team/{team_id}/member/{user_id} is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/user-groups/{user_group_id}/members instead. It will be removed on 2026-06-15.</p>',
      operationId: 'AccountTeamMembersDelete',
      security: [{ tokenAuth: [], oauth2: ['accounts:write'] }],
    },
  })
  .get('/account/:account_id/team/:team_id/members', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountModel.AccountTeamMembersListParams,
    response: { 200: 'AccountTeamMembersListResponse' },
    detail: {
      tags: ['Account'],
      summary: 'List members of a single team',
      description:
        '<p>Teams have been replaced by groups. To make the transition to groups smoother, migrate your teams to groups. Members of the Account Owners team are automatically made super admin. You can change their access level by revoking super admin privileges, or by granting other roles and permissions.</p><p>The API endpoint /v1/account/{account_id}/team/{team_id}/members is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/user-groups/{user_group_id}/members instead. It will be removed on 2026-06-15.</p>',
      operationId: 'AccountTeamMembersList',
      security: [{ tokenAuth: [], oauth2: ['accounts:read'] }],
    },
  })
  .post('/account/:account_id/team/:team_id/members', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountModel.AccountTeamMembersInviteParams,
    response: { 200: 'AccountTeamMembersInviteResponse' },
    detail: {
      tags: ['Account'],
      summary: 'Invite a new member to join the team',
      description:
        '<p>Teams have been replaced by groups. To make the transition to groups smoother, migrate your teams to groups. Members of the Account Owners team are automatically made super admin. You can change their access level by revoking super admin privileges, or by granting other roles and permissions.</p><p>The API endpoint /v1/account/{account_id}/team/{team_id}/members is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/user-groups/{user_group_id} instead. It will be removed on 2026-03-23.</p>',
      operationId: 'AccountTeamMembersInvite',
      security: [{ tokenAuth: [], oauth2: ['accounts:write'] }],
    },
  })
  .put('/account/:account_id/team/:team_id/project/:project', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AccountModel.AccountTeamProjectAssociationUpdateParams,
    body: 'AccountTeamProjectAssociationUpdateRequestBody',
    response: { 200: 'AccountTeamProjectAssociationUpdateResponse' },
    detail: {
      tags: ['Account'],
      summary: 'Update team-project association',
      description:
        '<p>Teams have been replaced by groups. To make the transition to groups smoother, migrate your teams to groups. Members of the Account Owners team are automatically made super admin. You can change their access level by revoking super admin privileges, or by granting other roles and permissions.</p><p>The API endpoint /v1/account/{account_id}/team/{team_id}/project/{project} is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/permissions/project/{project_id} instead. It will be removed on 2026-06-15.</p>',
      operationId: 'AccountTeamProjectAssociationUpdate',
      security: [{ tokenAuth: [], oauth2: ['accounts:write', 'projects:read'] }],
    },
  })
  .post('/account/:account_id/team/:team_id/project/:project', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AccountModel.AccountTeamProjectAssociateParams,
    body: 'AccountTeamProjectAssociateRequestBody',
    response: { 200: 'AccountTeamProjectAssociateResponse' },
    detail: {
      tags: ['Account'],
      summary: 'Associate team to a project',
      description:
        '<p>Teams have been replaced by groups. To make the transition to groups smoother, migrate your teams to groups. Members of the Account Owners team are automatically made super admin. You can change their access level by revoking super admin privileges, or by granting other roles and permissions.</p><p>The API endpoint /v1/account/{account_id}/team/{team_id}/project/{project} is deprecated. Use https://api.aiven.io/organization/{organization_id}/permissions/project/{project_id} instead. It will be removed on 2026-03-23.</p>',
      operationId: 'AccountTeamProjectAssociate',
      security: [{ tokenAuth: [], oauth2: ['accounts:write', 'projects:read'] }],
    },
  })
  .delete('/account/:account_id/team/:team_id/project/:project', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountModel.AccountTeamProjectDisassociateParams,
    response: { 200: 'AccountTeamProjectDisassociateResponse' },
    detail: {
      tags: ['Account'],
      summary: 'Disassociate team from a project',
      description:
        '<p>Teams have been replaced by groups. To make the transition to groups smoother, migrate your teams to groups. Members of the Account Owners team are automatically made super admin. You can change their access level by revoking super admin privileges, or by granting other roles and permissions.</p><p>The API endpoint /v1/account/{account_id}/team/{team_id}/project/{project} is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/permissions/project/{project_id} instead. It will be removed on 2026-06-15.</p>',
      operationId: 'AccountTeamProjectDisassociate',
      security: [{ tokenAuth: [], oauth2: ['accounts:write', 'projects:read'] }],
    },
  })
  .get('/account/:account_id/team/:team_id/projects', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountModel.AccountTeamProjectListParams,
    response: { 200: 'AccountTeamProjectListResponse' },
    detail: {
      tags: ['Account'],
      summary: 'List projects associated to a team',
      description:
        '<p>Teams have been replaced by groups. To make the transition to groups smoother, migrate your teams to groups. Members of the Account Owners team are automatically made super admin. You can change their access level by revoking super admin privileges, or by granting other roles and permissions.</p><p>The API endpoint /v1/account/{account_id}/team/{team_id}/projects is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/permissions/project/{project_id} instead. It will be removed on 2026-06-15.</p>',
      operationId: 'AccountTeamProjectList',
      security: [{ tokenAuth: [], oauth2: ['accounts:read', 'projects:read'] }],
    },
  })
  .get('/account/:account_id/user/:user_id/projects', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountModel.AccountUserProjectsListParams,
    response: { 200: 'AccountUserProjectsListResponse' },
    detail: {
      tags: ['Account'],
      summary: 'List projects associated with this account that user has access to',
      operationId: 'AccountUserProjectsList',
      security: [{ tokenAuth: [], oauth2: ['accounts:read', 'projects:read'] }],
    },
  })
  .get('/account/:account_id/user/:user_id/teams', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountModel.AccountUserTeamsListParams,
    response: { 200: 'AccountUserTeamsListResponse' },
    detail: {
      tags: ['Account'],
      summary: 'List all teams for user',
      description:
        '<p>Teams have been replaced by groups. To make the transition to groups smoother, migrate your teams to groups. Members of the Account Owners team are automatically made super admin. You can change their access level by revoking super admin privileges, or by granting other roles and permissions.</p><p>The API endpoint /v1/account/{account_id}/user/{user_id}/teams is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/user/{member_user_id}/user-groups instead. It will be removed on 2026-06-15.</p>',
      operationId: 'AccountUserTeamsList',
      security: [{ tokenAuth: [], oauth2: ['accounts:read'] }],
    },
  })
  .post('/account/:account_id/users/search', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AccountModel.AccountUsersSearchParams,
    body: 'AccountUsersSearchRequestBody',
    response: { 200: 'AccountUsersSearchResponse' },
    detail: {
      tags: ['Account'],
      summary: 'List/search users who are members of any team on this account',
      description:
        '<p>The API endpoint /v1/account/{account_id}/users/search is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/user instead. It will be removed on 2026-10-03.</p>',
      operationId: 'AccountUsersSearch',
      security: [{ tokenAuth: [], oauth2: ['accounts:read'] }],
    },
  })
  .post('/account/:account_id/mysql/query/optimize', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AccountModel.MySQLAccountQueryOptimizeParams,
    body: 'MySQLAccountQueryOptimizeRequestBody',
    response: {
      200: 'MySQLAccountQueryOptimizeResponse',
      400: AccountModel.MySQLAccountQueryOptimizeResponse400,
      404: AccountModel.MySQLAccountQueryOptimizeResponse404,
    },
    detail: {
      tags: ['Service:_MySQL'],
      summary: 'Get optimization recommendations for a query',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
      operationId: 'MySQLAccountQueryOptimize',
      security: [{ tokenAuth: [], oauth2: ['accounts:read'] }],
    },
  })
  .post('/account/:account_id/pg/query/optimize', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AccountModel.PGAccountQueryOptimizeParams,
    body: 'PGAccountQueryOptimizeRequestBody',
    response: {
      200: 'PGAccountQueryOptimizeResponse',
      400: AccountModel.PGAccountQueryOptimizeResponse400,
      404: AccountModel.PGAccountQueryOptimizeResponse404,
    },
    detail: {
      tags: ['Service:_PostgreSQL'],
      summary: 'Get query optimization recommendations for a query',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
      operationId: 'PGAccountQueryOptimize',
      security: [{ tokenAuth: [], oauth2: ['accounts:read'] }],
    },
  })
