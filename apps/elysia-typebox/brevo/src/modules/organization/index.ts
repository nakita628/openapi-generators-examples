import { Elysia, t } from 'elysia'
import { CustomRoleRequestSchema, InviteuserSchema } from '../../components/schemas'
import { OrganizationModel } from './model'

export const organization = new Elysia()
  .model({ CustomRoleRequest: CustomRoleRequestSchema, Inviteuser: InviteuserSchema })
  .get('/organization/activities', ({ query }) => { throw new Error('Not implemented') }, {
    query: OrganizationModel.getAccountActivityQuery,
    response: {
      200: OrganizationModel.getAccountActivityResponse200,
      400: OrganizationModel.getAccountActivityResponse400,
    },
    detail: {
      tags: ['Account', 'Master account'],
      summary: 'Get user activity logs',
      description:
        'Retrieves user activity logs from your organization for security monitoring and audit compliance.\n\nUse this to:\n- Monitor user login activities and access patterns\n- Track account modifications and configuration changes\n- Generate security audit reports and compliance documentation\n- Investigate suspicious activities and unauthorized access\n- Monitor team member actions and account usage\n\nKey information returned:\n- Complete user activity details and timestamps\n- User identification (email, IP address, browser)\n- Action types and activity descriptions\n- Security-relevant events and access logs\n- Historical activity data for audit trails\n\nNote: Requires Enterprise plan for access to organization activity logs.',
      operationId: 'getAccountActivity',
    },
  })
  .get('/organization/invited/users', () => { throw new Error('Not implemented') }, {
    response: {
      200: OrganizationModel.getInvitedUsersListResponse200,
      400: OrganizationModel.getInvitedUsersListResponse400,
    },
    detail: {
      tags: ['User'],
      summary: 'Get the list of all your users',
      description:
        'Retrieves the list of all users associated with your organization, including both active and pending invited users. Each user entry includes their email address, owner status, current invitation status, and feature access levels for marketing, CRM, and conversations.',
      operationId: 'getInvitedUsersList',
    },
  })
  .get('/organization/roles', ({ query }) => { throw new Error('Not implemented') }, {
    query: OrganizationModel.getCustomRolesQuery,
    response: {
      200: OrganizationModel.getCustomRolesResponse200,
      400: OrganizationModel.getCustomRolesResponse400,
      403: OrganizationModel.getCustomRolesResponse403,
    },
    detail: {
      tags: ['User'],
      summary: 'Get custom roles',
      description:
        'Returns the custom roles of the organization. Available for enterprise sub-accounts only.',
      operationId: 'getCustomRoles',
    },
  })
  .post('/organization/roles', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CustomRoleRequest',
    response: {
      201: OrganizationModel.createCustomRoleResponse201,
      400: OrganizationModel.createCustomRoleResponse400,
      403: OrganizationModel.createCustomRoleResponse403,
      409: OrganizationModel.createCustomRoleResponse409,
    },
    detail: {
      tags: ['User'],
      summary: 'Create a custom role',
      description:
        'Creates a custom role. Available for enterprise sub-accounts only. Permissions on product areas the organization cannot use are rejected with `invalid_privileges`.',
      operationId: 'createCustomRole',
    },
  })
  .get('/organization/roles/:roleId', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationModel.getCustomRoleParams,
    response: {
      200: OrganizationModel.getCustomRoleResponse200,
      400: OrganizationModel.getCustomRoleResponse400,
      403: OrganizationModel.getCustomRoleResponse403,
      404: OrganizationModel.getCustomRoleResponse404,
    },
    detail: {
      tags: ['User'],
      summary: 'Get a custom role',
      description:
        'Returns a custom role and its permissions. Available for enterprise sub-accounts only.',
      operationId: 'getCustomRole',
    },
  })
  .put('/organization/roles/:roleId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationModel.updateCustomRoleParams,
    body: 'CustomRoleRequest',
    response: {
      204: t.Void(),
      400: OrganizationModel.updateCustomRoleResponse400,
      403: OrganizationModel.updateCustomRoleResponse403,
      404: OrganizationModel.updateCustomRoleResponse404,
      409: OrganizationModel.updateCustomRoleResponse409,
    },
    detail: {
      tags: ['User'],
      summary: 'Update a custom role',
      description:
        'Replaces the name and permissions of a custom role. Available for enterprise sub-accounts only. Permissions on product areas the organization cannot use are rejected with `invalid_privileges`.',
      operationId: 'updateCustomRole',
    },
  })
  .delete('/organization/roles/:roleId', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationModel.deleteCustomRoleParams,
    response: {
      204: t.Void(),
      400: OrganizationModel.deleteCustomRoleResponse400,
      403: OrganizationModel.deleteCustomRoleResponse403,
      404: OrganizationModel.deleteCustomRoleResponse404,
      409: OrganizationModel.deleteCustomRoleResponse409,
    },
    detail: {
      tags: ['User'],
      summary: 'Delete a custom role',
      description:
        'Deletes a custom role. A role assigned to users or pending invitations cannot be deleted. Available for enterprise sub-accounts only.',
      operationId: 'deleteCustomRole',
    },
  })
  .put('/organization/user/invitation/revoke/:email', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationModel.putRevokeUserPermissionParams,
    response: {
      200: OrganizationModel.putRevokeUserPermissionResponse200,
      403: OrganizationModel.putRevokeUserPermissionResponse403,
    },
    detail: {
      tags: ['User'],
      summary: 'Revoke user permission',
      description:
        "Revokes all permissions for an invited user in the organization, effectively removing their access to the platform. If the user''s plan change generated credit notes, they are returned in the response for billing reconciliation.",
      operationId: 'putRevokeUserPermission',
    },
  })
  .post('/organization/user/invitation/send', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Inviteuser',
    response: {
      200: OrganizationModel.inviteuserResponse200,
      400: OrganizationModel.inviteuserResponse400,
    },
    detail: {
      tags: ['User'],
      summary: 'Send invitation to user',
      description:
        '`Feature` - A Feature represents a specific functionality like Email\ncampaign, Deals, Calls, Automations, etc. on Brevo. While inviting a user,\ndetermine which feature you want to manage access to. You must specify the\nfeature accurately to avoid errors. `Permission` - A Permission defines the\nlevel of access or control a user has over a specific feature. While\ninviting user, decide on the permission level required for the selected\nfeature. Make sure the chosen permission is related to the selected feature.\nFeatures and their respective permissions are as below: - `email_campaigns`:\n  - "create_edit_delete"\n  - "send_schedule_suspend"\n- `sms_campaigns`:\n  - "create_edit_delete"\n  - "send_schedule_suspend"\n- `contacts`:\n  - "view"\n  - "create_edit_delete"\n  - "import"\n  - "export"\n  - "list_and_attributes"\n  - "forms"\n- `templates`:\n  - "create_edit_delete"\n  - "activate_deactivate"\n- `workflows`:\n  - "create_edit_delete"\n  - "activate_deactivate_pause"\n  - "settings"\n- `landing_pages`:\n  - "all"\n- `transactional_emails`:\n  - "settings"\n  - "logs"\n- `smtp_api`:\n  - "smtp"\n  - "api_keys"\n  - "authorized_ips"\n- `user_management`:\n  - "all"\n- `sales_platform`:\n  - "create_edit_deals"\n  - "delete_deals"\n  - "manage_others_deals_tasks"\n  - "reports"\n  - "settings"\n- `phone`:\n  - "all"\n- `conversations`:\n  - "access"\n  - "assign"\n  - "configure"\n- `senders_domains_dedicated_ips`:\n  - "senders_management"\n  - "domains_management"\n  - "dedicated_ips_management"\n- `push_notifications`:\n  - "view"\n  - "create_edit_delete"\n  - "send"\n  - "settings"\n- `companies`:\n  - "manage_owned_companies"\n  - "manage_other_companies"\n  - "settings"\n**Note**: - If `all_features_access: false` then only privileges are\nrequired otherwise if `true` then it\'s assumed that all permissions will be\nthere for the invited user. - The availability of feature and its permission\ndepends on your current plan. Please select the features and permissions\naccordingly.',
      operationId: 'inviteuser',
    },
  })
  .put('/organization/user/invitation/:action/:email', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationModel.putresendcancelinvitationParams,
    response: {
      200: OrganizationModel.putresendcancelinvitationResponse200,
      403: OrganizationModel.putresendcancelinvitationResponse403,
    },
    detail: {
      tags: ['User'],
      summary: 'Resend / Cancel invitation',
      description:
        "Resends or cancels a pending invitation for a user in the organization, depending on the action path parameter. Use `resend` to send a new invitation email to the user, or `cancel` to revoke the pending invitation entirely and remove the user''s pending access.",
      operationId: 'putresendcancelinvitation',
    },
  })
  .post('/organization/user/update/permissions', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Inviteuser',
    response: {
      200: OrganizationModel.EditUserPermissionResponse200,
      400: OrganizationModel.EditUserPermissionResponse400,
    },
    detail: {
      tags: ['User'],
      summary: 'Update permission for a user',
      description:
        '`Feature` - A Feature represents a specific functionality like Email\ncampaign, Deals, Calls, Automations, etc. on Brevo. While inviting a user,\ndetermine which feature you want to manage access to. You must specify the\nfeature accurately to avoid errors. `Permission` - A Permission defines the\nlevel of access or control a user has over a specific feature. While\ninviting user, decide on the permission level required for the selected\nfeature. Make sure the chosen permission is related to the selected feature.\nFeatures and their respective permissions are as below: - `email_campaigns`:\n  - "create_edit_delete"\n  - "send_schedule_suspend"\n- `sms_campaigns`:\n  - "create_edit_delete"\n  - "send_schedule_suspend"\n- `contacts`:\n  - "view"\n  - "create_edit_delete"\n  - "import"\n  - "export"\n  - "list_and_attributes"\n  - "forms"\n- `templates`:\n  - "create_edit_delete"\n  - "activate_deactivate"\n- `workflows`:\n  - "create_edit_delete"\n  - "activate_deactivate_pause"\n  - "settings"\n- `landing_pages`:\n  - "all"\n- `transactional_emails`:\n  - "settings"\n  - "logs"\n- `smtp_api`:\n  - "smtp"\n  - "api_keys"\n  - "authorized_ips"\n- `user_management`:\n  - "all"\n- `sales_platform`:\n  - "create_edit_deals"\n  - "delete_deals"\n  - "manage_others_deals_tasks"\n  - "reports"\n  - "settings"\n- `phone`:\n  - "all"\n- `conversations`:\n  - "access"\n  - "assign"\n  - "configure"\n- `senders_domains_dedicated_ips`:\n  - "senders_management"\n  - "domains_management"\n  - "dedicated_ips_management"\n- `push_notifications`:\n  - "view"\n  - "create_edit_delete"\n  - "send"\n  - "settings"\n- `companies`:\n  - "manage_owned_companies"\n  - "manage_other_companies"\n  - "settings"\n**Note**: - The privileges array remains the same as in the send invitation;\nthe user simply needs to provide the permissions that need to be updated. -\nThe availability of feature and its permission depends on your current plan.\nPlease select the features and permissions accordingly.',
      operationId: 'EditUserPermission',
    },
  })
  .get('/organization/user/:email/permissions', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationModel.getUserPermissionParams,
    response: {
      200: OrganizationModel.getUserPermissionResponse200,
      400: OrganizationModel.getUserPermissionResponse400,
    },
    detail: {
      tags: ['User'],
      summary: 'Check user permission',
      description:
        "Retrieves the granular feature-level permissions assigned to a specific user in the organization, identified by their email address. The response includes the user''s current status (active or pending) and a detailed list of privileges specifying which features and permission levels are granted.",
      operationId: 'getUserPermission',
    },
  })
