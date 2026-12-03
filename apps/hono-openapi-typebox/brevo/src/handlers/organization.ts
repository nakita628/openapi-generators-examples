import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { InviteuserSchema, ErrorModelResponse } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
                toStandardSchemaV1(
                  Type.Object({
                    logs: Type.Optional(
                      Type.Array(
                        Type.Object({
                          action: Type.String({
                            description: 'Type of activity in the account.',
                            examples: ['login-success'],
                          }),
                          date: Type.String({
                            description: 'Time of the activity.',
                            examples: ['2023-03-27T16:30:00Z'],
                          }),
                          user_agent: Type.String({
                            description: 'Browser details of the user who performed the activity.',
                            examples: ['Mozilla/5.0 (iPad; U; CPU OS 3_2_1 like Mac OS X; en-us)'],
                          }),
                          user_email: Type.String({
                            description:
                              'Email address of the user who performed activity in the\naccount.',
                            examples: ['test@mycompany.com'],
                          }),
                          user_ip: Type.String({
                            description:
                              'IP address of the user who performed activity in the\naccount.',
                            examples: ['192.158.1.38'],
                          }),
                        }),
                        { description: 'Get user activity logs' },
                      ),
                    ),
                  }),
                ),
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
      toStandardSchemaV1(
        Type.Object({
          startDate: Type.Optional(Type.String()),
          endDate: Type.Optional(Type.String()),
          email: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    users: Type.Optional(
                      Type.Array(
                        Type.Object({
                          email: Type.String({
                            description: 'Email address of the user.',
                            examples: ['pendingInvitedUser@company.com'],
                          }),
                          feature_access: Type.Object(
                            {
                              conversations: Type.Optional(
                                Type.String({
                                  description: 'Conversations features accessiblity.',
                                  examples: ['none'],
                                }),
                              ),
                              crm: Type.Optional(
                                Type.String({
                                  description: 'CRM features accessiblity.',
                                  examples: ['full'],
                                }),
                              ),
                              marketing: Type.Optional(
                                Type.String({
                                  description: 'Marketing features accessiblity.',
                                  examples: ['custom'],
                                }),
                              ),
                            },
                            { description: 'Feature accessiblity given to the user.' },
                          ),
                          is_owner: Type.String({
                            description: 'Flag for indicating is user owner of the organization.',
                            examples: [true],
                          }),
                          status: Type.String({
                            description: 'Status of the invited user.',
                            examples: ['active'],
                          }),
                        }),
                        { description: 'Get invited users list' },
                      ),
                    ),
                  }),
                ),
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
                toStandardSchemaV1(
                  Type.Object({
                    credit_notes: Type.Optional(
                      Type.Array(Type.String({ examples: ['TEST-123'] }), {
                        description: 'Credit note',
                      }),
                    ),
                    status: Type.String({
                      description: 'Status of the API operation.',
                      examples: ['OK'],
                    }),
                  }),
                ),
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
    validator('param', toStandardSchemaV1(Type.Object({ email: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    invoice_id: Type.Optional(Type.String({ description: 'Invoice id' })),
                    status: Type.String({
                      description: 'Status of the API operation.',
                      examples: ['OK'],
                    }),
                  }),
                ),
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
    validator('json', toStandardSchemaV1(InviteuserSchema)),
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
                toStandardSchemaV1(
                  Type.Object({
                    credit_notes: Type.Optional(
                      Type.Array(Type.String({ examples: ['TEST-123'] }), {
                        description: 'Credit note',
                      }),
                    ),
                    status: Type.String({
                      description: 'Status of the API operation.',
                      examples: ['OK'],
                    }),
                  }),
                ),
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
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          action: Type.Union([Type.Literal('resend'), Type.Literal('cancel')]),
          email: Type.String(),
        }),
      ),
    ),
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
                toStandardSchemaV1(
                  Type.Object({
                    credit_notes: Type.Optional(
                      Type.Array(Type.String({ examples: ['TEST-123'] }), {
                        description: 'Credit note',
                      }),
                    ),
                    invoice_id: Type.Optional(Type.String({ description: 'Invoice id' })),
                    status: Type.String({
                      description: 'Status of the API operation.',
                      examples: ['OK'],
                    }),
                  }),
                ),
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
    validator('json', toStandardSchemaV1(InviteuserSchema)),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      email: Type.String({
                        description: 'Email address of the user.',
                        examples: ['invitedUser@company.com'],
                      }),
                      privileges: Type.Array(
                        Type.Object({
                          feature: Type.String({ examples: ['Email campaign'] }),
                          permissions: Type.Array(
                            Type.String({ examples: ['Create / edit / delete'] }),
                          ),
                        }),
                        { description: 'Granular feature permissions given to the user.' },
                      ),
                      status: Type.String({
                        description: 'Status of the invited user.',
                        examples: ['active'],
                      }),
                    },
                    { description: 'Check user permission' },
                  ),
                ),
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
    validator('param', toStandardSchemaV1(Type.Object({ email: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
