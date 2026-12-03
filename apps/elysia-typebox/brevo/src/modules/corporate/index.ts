import { Elysia, t } from 'elysia'
import { ErrorModelSchema, GetSsoTokenSchema } from '../../components/schemas'
import { CorporateModel } from './model'

export const corporate = new Elysia()
  .model({ ErrorModel: ErrorModelSchema, GetSsoToken: GetSsoTokenSchema })
  .post('/corporate/group', ({ body }) => { throw new Error('Not implemented') }, {
    body: CorporateModel.postCorporateGroupBody,
    response: { 201: CorporateModel.postCorporateGroupResponse201, 400: 'ErrorModel' },
    detail: {
      tags: ['Master account'],
      summary: 'Create a new group of sub-accounts',
      description: 'This endpoint allows to create a group of sub-accounts',
      operationId: 'postCorporateGroup',
    },
  })
  .put('/corporate/group/unlink/:groupId/subAccounts', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CorporateModel.putCorporateGroupUnlinkByGroupIdSubAccountsParams,
    body: CorporateModel.putCorporateGroupUnlinkByGroupIdSubAccountsBody,
    response: { 204: t.Void(), 400: 'ErrorModel' },
    detail: {
      tags: ['Master account'],
      summary: 'Delete sub-account from group',
      description: 'This endpoint allows you to remove a sub-organization from a group.',
      operationId: 'putCorporateGroupUnlinkByGroupIdSubAccounts',
    },
  })
  .get('/corporate/group/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CorporateModel.getCorporateGroupByIdParams,
    response: { 200: CorporateModel.getCorporateGroupByIdResponse200, 400: 'ErrorModel' },
    detail: {
      tags: ['Master account'],
      summary: 'GET a group details',
      description:
        'This endpoint allows you to retrieve a specific group’s information such as\nthe list of sub-organizations and the user associated with the group.',
      operationId: 'getCorporateGroupById',
    },
  })
  .put('/corporate/group/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CorporateModel.putCorporateGroupByIdParams,
    body: CorporateModel.putCorporateGroupByIdBody,
    response: { 204: t.Void(), 400: 'ErrorModel' },
    detail: {
      tags: ['Master account'],
      summary: 'Update a group of sub-accounts',
      description: 'This endpoint allows to update a group of sub-accounts',
      operationId: 'putCorporateGroupById',
    },
  })
  .delete('/corporate/group/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CorporateModel.deleteCorporateGroupByIdParams,
    response: { 204: t.Void(), 400: 'ErrorModel' },
    detail: {
      tags: ['Master account'],
      summary: 'Delete a group',
      description:
        'This endpoint allows you to delete a group of sub-organizations. When a\ngroup is deleted, the sub-organizations are no longer part of this group.\nThe users associated with the group are no longer associated with the group\nonce deleted.',
      operationId: 'deleteCorporateGroupById',
    },
  })
  .get('/corporate/groups', () => { throw new Error('Not implemented') }, {
    response: { 200: CorporateModel.getSubAccountGroupsResponse200, 400: 'ErrorModel' },
    detail: {
      tags: ['Master account'],
      summary: 'Get the list of groups',
      description: 'This endpoint allows you to list all groups created on your Admin account.',
      operationId: 'getSubAccountGroups',
    },
  })
  .get('/corporate/invited/users', ({ query }) => { throw new Error('Not implemented') }, {
    query: CorporateModel.getCorporateInvitedUsersListQuery,
    response: { 200: CorporateModel.getCorporateInvitedUsersListResponse200, 400: 'ErrorModel' },
    detail: {
      tags: ['Master account'],
      summary: 'Get the list of all admin users',
      description:
        'This endpoint allows you to list all Admin users of your Admin account. You\ncan filter users by type (active or pending) and paginate results using\noffset and limit.',
      operationId: 'getCorporateInvitedUsersList',
    },
  })
  .get('/corporate/ip', () => { throw new Error('Not implemented') }, {
    response: { 200: CorporateModel.getCorporateIpResponse200, 400: 'ErrorModel' },
    detail: {
      tags: ['Master account'],
      summary: 'List of all IPs',
      description:
        'This endpoint allows you to retrieve the list of active IPs on your Admin\naccount',
      operationId: 'getCorporateIp',
    },
  })
  .get('/corporate/masterAccount', () => { throw new Error('Not implemented') }, {
    response: {
      200: CorporateModel.getCorporateMasterAccountResponse200,
      400: CorporateModel.getCorporateMasterAccountResponse400,
    },
    detail: {
      tags: ['Master account'],
      summary: 'Get the details of requested master account',
      description: 'This endpoint will provide the details of the master account.',
      operationId: 'getCorporateMasterAccount',
    },
  })
  .post('/corporate/ssoToken', ({ body }) => { throw new Error('Not implemented') }, {
    body: CorporateModel.postCorporateSsoTokenBody,
    response: { 200: 'GetSsoToken', 400: 'ErrorModel', 403: 'ErrorModel' },
    detail: {
      tags: ['Master account'],
      summary: 'Generate SSO token to access admin account',
      description:
        'This endpoint generates an SSO token to authenticate and access the admin\naccount using the endpoint\nhttps://account-app.brevo.com/account/login/corporate/sso/[token], where\n[token] will be replaced by the actual token.',
      operationId: 'postCorporateSsoToken',
    },
  })
  .get('/corporate/subAccount', ({ query }) => { throw new Error('Not implemented') }, {
    query: CorporateModel.getCorporateSubAccountQuery,
    response: {
      200: CorporateModel.getCorporateSubAccountResponse200,
      400: CorporateModel.getCorporateSubAccountResponse400,
    },
    detail: {
      tags: ['Master account'],
      summary: 'Get the list of all the sub-accounts of the master account.',
      description:
        'This endpoint will provide the list all the sub-accounts of the master\naccount.',
      operationId: 'getCorporateSubAccount',
    },
  })
  .post('/corporate/subAccount', ({ body }) => { throw new Error('Not implemented') }, {
    body: CorporateModel.postCorporateSubAccountBody,
    response: { 201: CorporateModel.postCorporateSubAccountResponse201, 400: 'ErrorModel' },
    detail: {
      tags: ['Master account'],
      summary: 'Create a new sub-account under a master account.',
      description: 'This endpoint will create a new sub-account under a master account',
      operationId: 'postCorporateSubAccount',
    },
  })
  .post('/corporate/subAccount/ip/associate', ({ body }) => { throw new Error('Not implemented') }, {
    body: CorporateModel.postCorporateSubAccountIpAssociateBody,
    response: {
      201: CorporateModel.postCorporateSubAccountIpAssociateResponse201,
      400: 'ErrorModel',
    },
    detail: {
      tags: ['Master account'],
      summary: 'Associate an IP to sub-accounts',
      description: 'This endpoint allows to associate an IP to sub-accounts',
      operationId: 'postCorporateSubAccountIpAssociate',
    },
  })
  .put('/corporate/subAccount/ip/dissociate', ({ body }) => { throw new Error('Not implemented') }, {
    body: CorporateModel.putCorporateSubAccountIpDissociateBody,
    response: { 204: t.Void(), 400: 'ErrorModel' },
    detail: {
      tags: ['Master account'],
      summary: 'Dissociate an IP to sub-accounts',
      description: 'This endpoint allows to dissociate an IP from sub-accounts',
      operationId: 'putCorporateSubAccountIpDissociate',
    },
  })
  .post('/corporate/subAccount/key', ({ body }) => { throw new Error('Not implemented') }, {
    body: CorporateModel.postCorporateSubAccountKeyBody,
    response: { 201: CorporateModel.postCorporateSubAccountKeyResponse201, 400: 'ErrorModel' },
    detail: {
      tags: ['Master account'],
      summary: 'Create an API key for a sub-account',
      description: 'This endpoint will generate an API v3 key for a sub-account',
      operationId: 'postCorporateSubAccountKey',
    },
  })
  .post('/corporate/subAccount/ssoToken', ({ body }) => { throw new Error('Not implemented') }, {
    body: CorporateModel.postCorporateSubAccountSsoTokenBody,
    response: { 200: 'GetSsoToken', 400: 'ErrorModel', 403: 'ErrorModel' },
    detail: {
      tags: ['Master account'],
      summary: 'Generate SSO token to access sub-account',
      description:
        'This endpoint generates an sso token to authenticate and access a\nsub-account of the master using the account endpoint\nhttps://account-app.brevo.com/account/login/sub-account/sso/[token], where\n[token] will be replaced by the actual token.',
      operationId: 'postCorporateSubAccountSsoToken',
    },
  })
  .get('/corporate/subAccount/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CorporateModel.getCorporateSubAccountByIdParams,
    response: {
      200: CorporateModel.getCorporateSubAccountByIdResponse200,
      400: CorporateModel.getCorporateSubAccountByIdResponse400,
    },
    detail: {
      tags: ['Master account'],
      summary: 'Get sub-account details',
      description: 'This endpoint will provide the details for the specified sub-account company',
      operationId: 'getCorporateSubAccountById',
    },
  })
  .delete('/corporate/subAccount/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CorporateModel.deleteCorporateSubAccountByIdParams,
    response: { 204: t.Void(), 400: 'ErrorModel', 404: 'ErrorModel' },
    detail: {
      tags: ['Master account'],
      summary: 'Delete a sub-account',
      description:
        'Permanently deletes a sub-account from the corporate master account. Once deleted, all data associated with the sub-account organization is removed and cannot be recovered, so ensure the sub-account is no longer needed before proceeding.',
      operationId: 'deleteCorporateSubAccountById',
    },
  })
  .put('/corporate/subAccount/:id/applications/toggle', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CorporateModel.putCorporateSubAccountByIdApplicationsToggleParams,
    body: CorporateModel.putCorporateSubAccountByIdApplicationsToggleBody,
    response: {
      204: t.Void(),
      400: CorporateModel.putCorporateSubAccountByIdApplicationsToggleResponse400,
      403: 'ErrorModel',
    },
    detail: {
      tags: ['Master account'],
      summary: 'Enable/disable sub-account application(s)',
      description:
        'API endpoint for the Corporate owner to enable/disable applications on the\nsub-account',
      operationId: 'putCorporateSubAccountByIdApplicationsToggle',
    },
  })
  .put('/corporate/subAccount/:id/plan', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CorporateModel.putCorporateSubAccountByIdPlanParams,
    body: CorporateModel.putCorporateSubAccountByIdPlanBody,
    response: {
      204: t.Void(),
      400: CorporateModel.putCorporateSubAccountByIdPlanResponse400,
      403: 'ErrorModel',
    },
    detail: {
      tags: ['Master account'],
      summary: 'Update sub-account plan',
      description:
        'This endpoint will update the sub-account plan. On the Corporate solution\nnew version v2, you can set an unlimited number of credits in your\nsub-organization. Please pass the value “-1" to set the consumable in\nunlimited mode.',
      operationId: 'putCorporateSubAccountByIdPlan',
    },
  })
  .put('/corporate/subAccounts/plan', ({ body }) => { throw new Error('Not implemented') }, {
    body: CorporateModel.putCorporateSubAccountsPlanBody,
    response: {
      202: t.Void(),
      400: CorporateModel.putCorporateSubAccountsPlanResponse400,
      403: 'ErrorModel',
    },
    detail: {
      tags: ['Master account'],
      summary: 'Update sub-accounts plan',
      description:
        'This endpoint will update multiple sub-accounts plan. On the Corporate\nsolution new version v2, you can set an unlimited number of credits in your\nsub-organization. Please pass the value “-1" to set the consumable in\nunlimited mode.',
      operationId: 'putCorporateSubAccountsPlan',
    },
  })
  .post('/corporate/user/invitation/send', ({ body }) => { throw new Error('Not implemented') }, {
    body: CorporateModel.inviteAdminUserBody,
    response: {
      201: CorporateModel.inviteAdminUserResponse201,
      400: CorporateModel.inviteAdminUserResponse400,
    },
    detail: {
      tags: ['Master account'],
      summary: 'Send invitation to an admin user',
      description:
        '`This endpoint allows you to invite a member to manage the Admin account\nFeatures and their respective permissions are as below: - `my_plan`:\n  - "all"\n- `api`:\n  - "none"\n- `user_management`:\n  - "all"\n- `app_management` | Not available in ENTv2:\n  - "all"\n- `sub_organization_groups`\n  - "create"\n  - "edit_delete"\n- `create_sub_organizations`\n  - "all"\n- `manage_sub_organizations`\n  - "all"\n- `analytics`\n  - "download_data"\n  - "create_alerts"\n  - "my_looks"\n  - "explore_create"\n- `security`\n  - "all"\n**Note**: - If `all_features_access: false` then only privileges are\nrequired otherwise if `true` then it\'s assumed that all permissions will be\nthere for the invited admin user.',
      operationId: 'inviteAdminUser',
    },
  })
  .put('/corporate/user/invitation/:action/:email', ({ params }) => { throw new Error('Not implemented') }, {
    params: CorporateModel.putCorporateUserInvitationByActionByEmailParams,
    response: {
      200: CorporateModel.putCorporateUserInvitationByActionByEmailResponse200,
      400: 'ErrorModel',
    },
    detail: {
      tags: ['Master account'],
      summary: 'Resend / cancel admin user invitation',
      description:
        'This endpoint will allow the user to:\n- Resend an admin user invitation\n- Cancel an admin user invitation\n',
      operationId: 'putCorporateUserInvitationByActionByEmail',
    },
  })
  .delete('/corporate/user/revoke/:email', ({ params }) => { throw new Error('Not implemented') }, {
    params: CorporateModel.deleteCorporateUserRevokeByEmailParams,
    response: { 204: t.Void(), 400: 'ErrorModel' },
    detail: {
      tags: ['Master account'],
      summary: 'Revoke an admin user',
      description: 'This endpoint allows to revoke/remove an invited member of your Admin\naccount',
      operationId: 'deleteCorporateUserRevokeByEmail',
    },
  })
  .get('/corporate/user/:email/permissions', ({ params }) => { throw new Error('Not implemented') }, {
    params: CorporateModel.getCorporateUserPermissionParams,
    response: {
      200: CorporateModel.getCorporateUserPermissionResponse200,
      400: CorporateModel.getCorporateUserPermissionResponse400,
    },
    detail: {
      tags: ['Master account'],
      summary: 'Check admin user permissions',
      description: 'This endpoint will provide the list of admin user permissions',
      operationId: 'getCorporateUserPermission',
    },
  })
  .put('/corporate/user/:email/permissions', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CorporateModel.putCorporateUserByEmailPermissionsParams,
    body: CorporateModel.putCorporateUserByEmailPermissionsBody,
    response: { 204: t.Void(), 400: 'ErrorModel' },
    detail: {
      tags: ['Master account'],
      summary: 'Change admin user permissions',
      description:
        'This endpoint will allow you to change the permissions of Admin users of\nyour Admin account',
      operationId: 'putCorporateUserByEmailPermissions',
    },
  })
