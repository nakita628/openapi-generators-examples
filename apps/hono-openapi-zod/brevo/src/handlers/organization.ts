import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { InviteuserSchema, ErrorModelResponse } from '../components'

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
                z.object({
                  logs: z
                    .array(
                      z.object({
                        action: z
                          .string()
                          .meta({
                            description: 'Type of activity in the account.',
                            examples: ['login-success'],
                          }),
                        date: z
                          .string()
                          .meta({
                            description: 'Time of the activity.',
                            examples: ['2023-03-27T16:30:00Z'],
                          }),
                        user_agent: z
                          .string()
                          .meta({
                            description: 'Browser details of the user who performed the activity.',
                            examples: ['Mozilla/5.0 (iPad; U; CPU OS 3_2_1 like Mac OS X; en-us)'],
                          }),
                        user_email: z
                          .string()
                          .meta({
                            description:
                              'Email address of the user who performed activity in the\naccount.',
                            examples: ['test@mycompany.com'],
                          }),
                        user_ip: z
                          .string()
                          .meta({
                            description:
                              'IP address of the user who performed activity in the\naccount.',
                            examples: ['192.158.1.38'],
                          }),
                      }),
                    )
                    .meta({ description: 'Get user activity logs' })
                    .exactOptional(),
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
      z.object({
        startDate: z.string().exactOptional(),
        endDate: z.string().exactOptional(),
        email: z.string().exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().min(1n).max(100n)).default(10n).exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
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
                z.object({
                  users: z
                    .array(
                      z.object({
                        email: z
                          .string()
                          .meta({
                            description: 'Email address of the user.',
                            examples: ['pendingInvitedUser@company.com'],
                          }),
                        feature_access: z
                          .object({
                            conversations: z
                              .string()
                              .meta({
                                description: 'Conversations features accessiblity.',
                                examples: ['none'],
                              })
                              .exactOptional(),
                            crm: z
                              .string()
                              .meta({
                                description: 'CRM features accessiblity.',
                                examples: ['full'],
                              })
                              .exactOptional(),
                            marketing: z
                              .string()
                              .meta({
                                description: 'Marketing features accessiblity.',
                                examples: ['custom'],
                              })
                              .exactOptional(),
                          })
                          .meta({ description: 'Feature accessiblity given to the user.' }),
                        is_owner: z
                          .string()
                          .meta({
                            description: 'Flag for indicating is user owner of the organization.',
                            examples: [true],
                          }),
                        status: z
                          .string()
                          .meta({
                            description: 'Status of the invited user.',
                            examples: ['active'],
                          }),
                      }),
                    )
                    .meta({ description: 'Get invited users list' })
                    .exactOptional(),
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
  .put(
    '/organization/user/invitation/revoke/:email',
    describeRoute({
      operationId: 'putRevokeUserPermission',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  credit_notes: z
                    .array(z.string().meta({ examples: ['TEST-123'] }))
                    .meta({ description: 'Credit note' })
                    .exactOptional(),
                  status: z
                    .string()
                    .meta({ description: 'Status of the API operation.', examples: ['OK'] }),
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
    validator('param', z.object({ email: z.string() })),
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
                z.object({
                  invoice_id: z.string().meta({ description: 'Invoice id' }).exactOptional(),
                  status: z
                    .string()
                    .meta({ description: 'Status of the API operation.', examples: ['OK'] }),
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
                z.object({
                  credit_notes: z
                    .array(z.string().meta({ examples: ['TEST-123'] }))
                    .meta({ description: 'Credit note' })
                    .exactOptional(),
                  status: z
                    .string()
                    .meta({ description: 'Status of the API operation.', examples: ['OK'] }),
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
    validator('param', z.object({ action: z.enum(['resend', 'cancel']), email: z.string() })),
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
                z.object({
                  credit_notes: z
                    .array(z.string().meta({ examples: ['TEST-123'] }))
                    .meta({ description: 'Credit note' })
                    .exactOptional(),
                  invoice_id: z.string().meta({ description: 'Invoice id' }).exactOptional(),
                  status: z
                    .string()
                    .meta({ description: 'Status of the API operation.', examples: ['OK'] }),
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
                z
                  .object({
                    email: z
                      .string()
                      .meta({
                        description: 'Email address of the user.',
                        examples: ['invitedUser@company.com'],
                      }),
                    privileges: z
                      .array(
                        z.object({
                          feature: z.string().meta({ examples: ['Email campaign'] }),
                          permissions: z.array(
                            z.string().meta({ examples: ['Create / edit / delete'] }),
                          ),
                        }),
                      )
                      .meta({ description: 'Granular feature permissions given to the user.' }),
                    status: z
                      .string()
                      .meta({ description: 'Status of the invited user.', examples: ['active'] }),
                  })
                  .meta({ description: 'Check user permission' }),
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
    validator('param', z.object({ email: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
