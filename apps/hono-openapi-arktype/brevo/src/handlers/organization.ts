import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  CustomRoleRequestSchema,
  InviteuserSchema,
  ErrorModelResponse,
  CustomRoleErrorResponse,
} from '../components'

export const organizationHandler = new Hono()
  .get(
    '/organization/activities',
    describeRoute({
      summary: 'Get user activity logs',
      operationId: 'getAccountActivity',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    logs: [
                      {
                        action: 'login-success',
                        date: '2023-03-16T16:49:23+05:30',
                        user_agent: 'Mozilla/5.0 (iPad; U; CPU OS 3_2_1 like Mac OS X; en-us)',
                        user_email: 'test@mycompany.com',
                        user_ip: '192.158.1.34',
                      },
                      {
                        action: 'update-profile',
                        count: 2,
                        date: '2023-03-15T16:49:23+05:30',
                        user_agent: 'Mozilla/5.0 (iPad; U; CPU OS 3_2_1 like Mac OS X; en-us)',
                        user_email: 'test@myexample.com',
                        user_ip: '192.158.1.38',
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                type({
                  'logs?': type(
                    type({
                      action: type('string').describe('Type of activity in the account.'),
                      date: type('string').describe('Time of the activity.'),
                      user_agent: type('string').describe(
                        'Browser details of the user who performed the activity.',
                      ),
                      user_email: type('string').describe(
                        'Email address of the user who performed activity in the\naccount.',
                      ),
                      user_ip: type('string').describe(
                        'IP address of the user who performed activity in the\naccount.',
                      ),
                    }),
                  )
                    .array()
                    .describe('Get user activity logs'),
                }),
              ),
            },
          },
          description: 'list of user activity logs',
        },
        '400': ErrorModelResponse,
      },
      description:
        'Retrieves user activity logs from your organization for security monitoring and audit compliance.\n\nUse this to:\n- Monitor user login activities and access patterns\n- Track account modifications and configuration changes\n- Generate security audit reports and compliance documentation\n- Investigate suspicious activities and unauthorized access\n- Monitor team member actions and account usage\n\nKey information returned:\n- Complete user activity details and timestamps\n- User identification (email, IP address, browser)\n- Action types and activity descriptions\n- Security-relevant events and access logs\n- Historical activity data for audit trails\n\nNote: Requires Enterprise plan for access to organization activity logs.',
      tags: ['Account', 'Master account'],
    }),
    validator(
      'query',
      type({
        'startDate?': 'string',
        'endDate?': 'string',
        'email?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100')),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/invited/users',
    describeRoute({
      operationId: 'getInvitedUsersList',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    users: [
                      {
                        email: 'owner@company.com',
                        feature_access: {
                          conversations: 'owner',
                          crm: 'owner',
                          marketing: 'owner',
                        },
                        is_owner: true,
                        status: 'active',
                      },
                      {
                        email: 'pendingInvitedUser@company.com',
                        feature_access: { conversations: 'none', crm: 'full', marketing: 'custom' },
                        is_owner: false,
                        status: 'pending',
                      },
                      {
                        email: 'connectedInvitedUser@company.com',
                        feature_access: { conversations: 'full', crm: 'none', marketing: 'none' },
                        is_owner: false,
                        status: 'active',
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                type({
                  'users?': type(
                    type({
                      email: type('string').describe('Email address of the user.'),
                      feature_access: type({
                        'conversations?': type('string').describe(
                          'Conversations features accessiblity.',
                        ),
                        'crm?': type('string').describe('CRM features accessiblity.'),
                        'marketing?': type('string').describe('Marketing features accessiblity.'),
                      }).describe('Feature accessiblity given to the user.'),
                      is_owner: type('string').describe(
                        'Flag for indicating is user owner of the organization.',
                      ),
                      status: type('string').describe('Status of the invited user.'),
                    }),
                  )
                    .array()
                    .describe('Get invited users list'),
                }),
              ),
            },
          },
          description: 'list of all your users',
        },
        '400': ErrorModelResponse,
      },
      summary: 'Get the list of all your users',
      description:
        'Retrieves the list of all users associated with your organization, including both active and pending invited users. Each user entry includes their email address, owner status, current invitation status, and feature access levels for marketing, CRM, and conversations.',
      tags: ['User'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/roles',
    describeRoute({
      operationId: 'getCustomRoles',
      summary: 'Get custom roles',
      description:
        'Returns the custom roles of the organization. Available for enterprise sub-accounts only.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  count: type('number.integer').describe('Total number of roles.'),
                  current_page: 'number.integer',
                  total_pages: 'number.integer',
                  roles: type(
                    type({
                      id: 'string',
                      name: 'string',
                      users_count: type('number.integer').describe(
                        'Number of users assigned to the role.',
                      ),
                      'vertical_access?': type({ '[string]': 'string' }).describe(
                        'Access level per product area (for example `marketing`, `crm`, `conversation`).',
                      ),
                    }),
                  ).array(),
                }),
              ),
            },
          },
          description: 'Custom roles',
        },
        '400': CustomRoleErrorResponse,
        '403': CustomRoleErrorResponse,
      },
      tags: ['User'],
    }),
    validator(
      'query',
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'search?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/roles',
    describeRoute({
      operationId: 'createCustomRole',
      summary: 'Create a custom role',
      description:
        'Creates a custom role. Available for enterprise sub-accounts only. Permissions on product areas the organization cannot use are rejected with `invalid_privileges`.',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(type({ id: type('string').describe('ID of the created role.') })),
            },
          },
          description: 'Role created',
        },
        '400': CustomRoleErrorResponse,
        '403': CustomRoleErrorResponse,
        '409': CustomRoleErrorResponse,
      },
      tags: ['User'],
    }),
    validator('json', CustomRoleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/roles/:roleId',
    describeRoute({
      operationId: 'getCustomRole',
      summary: 'Get a custom role',
      description:
        'Returns a custom role and its permissions. Available for enterprise sub-accounts only.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  id: 'string',
                  name: 'string',
                  users_count: 'number.integer',
                  privileges: type(type({ feature: 'string', permissions: 'string[]' })).array(),
                }),
              ),
            },
          },
          description: 'Custom role',
        },
        '400': CustomRoleErrorResponse,
        '403': CustomRoleErrorResponse,
        '404': CustomRoleErrorResponse,
      },
      tags: ['User'],
    }),
    validator('param', type({ roleId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organization/roles/:roleId',
    describeRoute({
      operationId: 'updateCustomRole',
      summary: 'Update a custom role',
      description:
        'Replaces the name and permissions of a custom role. Available for enterprise sub-accounts only. Permissions on product areas the organization cannot use are rejected with `invalid_privileges`.',
      responses: {
        '204': { description: 'Role updated' },
        '400': CustomRoleErrorResponse,
        '403': CustomRoleErrorResponse,
        '404': CustomRoleErrorResponse,
        '409': CustomRoleErrorResponse,
      },
      tags: ['User'],
    }),
    validator('param', type({ roleId: 'string' })),
    validator('json', CustomRoleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/roles/:roleId',
    describeRoute({
      operationId: 'deleteCustomRole',
      summary: 'Delete a custom role',
      description:
        'Deletes a custom role. A role assigned to users or pending invitations cannot be deleted. Available for enterprise sub-accounts only.',
      responses: {
        '204': { description: 'Role deleted' },
        '400': CustomRoleErrorResponse,
        '403': CustomRoleErrorResponse,
        '404': CustomRoleErrorResponse,
        '409': CustomRoleErrorResponse,
      },
      tags: ['User'],
    }),
    validator('param', type({ roleId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organization/user/invitation/revoke/:email',
    describeRoute({
      operationId: 'putRevokeUserPermission',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'credit_notes?': type('string[]').describe('Credit note'),
                  status: type('string').describe('Status of the API operation.'),
                }),
              ),
            },
          },
          description: 'Credit note exists',
        },
        '403': ErrorModelResponse,
      },
      summary: 'Revoke user permission',
      description:
        "Revokes all permissions for an invited user in the organization, effectively removing their access to the platform. If the user''s plan change generated credit notes, they are returned in the response for billing reconciliation.",
      tags: ['User'],
    }),
    validator('param', type({ email: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/user/invitation/send',
    describeRoute({
      description:
        '`Feature` - A Feature represents a specific functionality like Email\ncampaign, Deals, Calls, Automations, etc. on Brevo. While inviting a user,\ndetermine which feature you want to manage access to. You must specify the\nfeature accurately to avoid errors. `Permission` - A Permission defines the\nlevel of access or control a user has over a specific feature. While\ninviting user, decide on the permission level required for the selected\nfeature. Make sure the chosen permission is related to the selected feature.\nFeatures and their respective permissions are as below: - `email_campaigns`:\n  - "create_edit_delete"\n  - "send_schedule_suspend"\n- `sms_campaigns`:\n  - "create_edit_delete"\n  - "send_schedule_suspend"\n- `contacts`:\n  - "view"\n  - "create_edit_delete"\n  - "import"\n  - "export"\n  - "list_and_attributes"\n  - "forms"\n- `templates`:\n  - "create_edit_delete"\n  - "activate_deactivate"\n- `workflows`:\n  - "create_edit_delete"\n  - "activate_deactivate_pause"\n  - "settings"\n- `landing_pages`:\n  - "all"\n- `transactional_emails`:\n  - "settings"\n  - "logs"\n- `smtp_api`:\n  - "smtp"\n  - "api_keys"\n  - "authorized_ips"\n- `user_management`:\n  - "all"\n- `sales_platform`:\n  - "create_edit_deals"\n  - "delete_deals"\n  - "manage_others_deals_tasks"\n  - "reports"\n  - "settings"\n- `phone`:\n  - "all"\n- `conversations`:\n  - "access"\n  - "assign"\n  - "configure"\n- `senders_domains_dedicated_ips`:\n  - "senders_management"\n  - "domains_management"\n  - "dedicated_ips_management"\n- `push_notifications`:\n  - "view"\n  - "create_edit_delete"\n  - "send"\n  - "settings"\n- `companies`:\n  - "manage_owned_companies"\n  - "manage_other_companies"\n  - "settings"\n**Note**: - If `all_features_access: false` then only privileges are\nrequired otherwise if `true` then it\'s assumed that all permissions will be\nthere for the invited user. - The availability of feature and its permission\ndepends on your current plan. Please select the features and permissions\naccordingly.',
      operationId: 'inviteuser',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'invoice_id?': type('string').describe('Invoice id'),
                  status: type('string').describe('Status of the API operation.'),
                }),
              ),
            },
          },
          description: 'Success',
        },
        '400': ErrorModelResponse,
      },
      summary: 'Send invitation to user',
      tags: ['User'],
    }),
    validator('json', InviteuserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organization/user/invitation/:action/:email',
    describeRoute({
      operationId: 'putresendcancelinvitation',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'credit_notes?': type('string[]').describe('Credit note'),
                  status: type('string').describe('Status of the API operation.'),
                }),
              ),
            },
          },
          description: 'Success',
        },
        '403': ErrorModelResponse,
      },
      summary: 'Resend / Cancel invitation',
      description:
        "Resends or cancels a pending invitation for a user in the organization, depending on the action path parameter. Use `resend` to send a new invitation email to the user, or `cancel` to revoke the pending invitation entirely and remove the user''s pending access.",
      tags: ['User'],
    }),
    validator('param', type({ action: "'resend' | 'cancel'", email: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/user/update/permissions',
    describeRoute({
      description:
        '`Feature` - A Feature represents a specific functionality like Email\ncampaign, Deals, Calls, Automations, etc. on Brevo. While inviting a user,\ndetermine which feature you want to manage access to. You must specify the\nfeature accurately to avoid errors. `Permission` - A Permission defines the\nlevel of access or control a user has over a specific feature. While\ninviting user, decide on the permission level required for the selected\nfeature. Make sure the chosen permission is related to the selected feature.\nFeatures and their respective permissions are as below: - `email_campaigns`:\n  - "create_edit_delete"\n  - "send_schedule_suspend"\n- `sms_campaigns`:\n  - "create_edit_delete"\n  - "send_schedule_suspend"\n- `contacts`:\n  - "view"\n  - "create_edit_delete"\n  - "import"\n  - "export"\n  - "list_and_attributes"\n  - "forms"\n- `templates`:\n  - "create_edit_delete"\n  - "activate_deactivate"\n- `workflows`:\n  - "create_edit_delete"\n  - "activate_deactivate_pause"\n  - "settings"\n- `landing_pages`:\n  - "all"\n- `transactional_emails`:\n  - "settings"\n  - "logs"\n- `smtp_api`:\n  - "smtp"\n  - "api_keys"\n  - "authorized_ips"\n- `user_management`:\n  - "all"\n- `sales_platform`:\n  - "create_edit_deals"\n  - "delete_deals"\n  - "manage_others_deals_tasks"\n  - "reports"\n  - "settings"\n- `phone`:\n  - "all"\n- `conversations`:\n  - "access"\n  - "assign"\n  - "configure"\n- `senders_domains_dedicated_ips`:\n  - "senders_management"\n  - "domains_management"\n  - "dedicated_ips_management"\n- `push_notifications`:\n  - "view"\n  - "create_edit_delete"\n  - "send"\n  - "settings"\n- `companies`:\n  - "manage_owned_companies"\n  - "manage_other_companies"\n  - "settings"\n**Note**: - The privileges array remains the same as in the send invitation;\nthe user simply needs to provide the permissions that need to be updated. -\nThe availability of feature and its permission depends on your current plan.\nPlease select the features and permissions accordingly.',
      operationId: 'EditUserPermission',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'credit_notes?': type('string[]').describe('Credit note'),
                  'invoice_id?': type('string').describe('Invoice id'),
                  status: type('string').describe('Status of the API operation.'),
                }),
              ),
            },
          },
          description: 'Success',
        },
        '400': ErrorModelResponse,
      },
      summary: 'Update permission for a user',
      tags: ['User'],
    }),
    validator('json', InviteuserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/user/:email/permissions',
    describeRoute({
      operationId: 'getUserPermission',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    email: 'invitedUser@company.com',
                    privileges: [
                      {
                        feature: 'Email campaign',
                        permissions: ['Create / edit / delete', 'Send / schedule / suspend'],
                      },
                      {
                        feature: 'Templates',
                        permissions: ['Create / edit / delete', 'Activate / deactivate'],
                      },
                      {
                        feature: 'SMS campaign',
                        permissions: ['Create / edit / delete', 'Send / schedule / suspend'],
                      },
                      { feature: 'Facebook Ads', permissions: ['Schedule / pause'] },
                      { feature: 'Landing pages', permissions: ['All'] },
                      {
                        feature: 'Workflows',
                        permissions: ['Create / edit / delete', 'Activate / deactivate / Pause'],
                      },
                      { feature: 'Contacts', permissions: ['View', 'Contact forms'] },
                      {
                        feature: 'SMTP & API',
                        permissions: ['SMTP', 'API Keys', 'Authorized IPs'],
                      },
                      { feature: 'User management', permissions: ['None'] },
                      {
                        feature: 'Sales Platform',
                        permissions: [
                          'Create / edit / delete owned deals and tasks',
                          'Manage deals and tasks from other users',
                          'Reports',
                          'Settings',
                        ],
                      },
                      { feature: 'Conversations', permissions: ['None'] },
                      {
                        feature: 'Senders, Domains & Dedicated IPs',
                        permissions: [
                          'Senders management',
                          'Domains management',
                          'Dedicated IPs management',
                        ],
                      },
                      {
                        feature: 'Push',
                        permissions: ['View', 'Create / edit / delete', 'Send', 'Settings'],
                      },
                      {
                        feature: 'Companies',
                        permissions: [
                          'Create / edit / delete owned companies',
                          'Manage companies from other users',
                          'Settings',
                        ],
                      },
                    ],
                    status: 'active',
                  },
                },
              },
              schema: resolver(
                type({
                  email: type('string').describe('Email address of the user.'),
                  privileges: type(type({ feature: 'string', permissions: 'string[]' }))
                    .array()
                    .describe('Granular feature permissions given to the user.'),
                  status: type('string').describe('Status of the invited user.'),
                }).describe('Check user permission'),
              ),
            },
          },
          description: "list of all the user's permissions",
        },
        '400': ErrorModelResponse,
      },
      summary: 'Check user permission',
      description:
        "Retrieves the granular feature-level permissions assigned to a specific user in the organization, identified by their email address. The response includes the user''s current status (active or pending) and a detailed list of privileges specifying which features and permission levels are granted.",
      tags: ['User'],
    }),
    validator('param', type({ email: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
