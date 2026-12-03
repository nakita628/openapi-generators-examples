import { t, type UnwrapSchema } from 'elysia'

export const OrganizationModel = {
  getAccountActivityQuery: t.Object({
    startDate: t.Optional(t.String()),
    endDate: t.Optional(t.String()),
    email: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 100, default: 10 })),
    offset: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
  }),
  getAccountActivityResponse200: t.Object({
    logs: t.Optional(
      t.Array(
        t.Object({
          action: t.String({
            example: 'login-success',
            description: 'Type of activity in the account.',
          }),
          date: t.String({ example: '2023-03-27T16:30:00Z', description: 'Time of the activity.' }),
          user_agent: t.String({
            example: 'Mozilla/5.0 (iPad; U; CPU OS 3_2_1 like Mac OS X; en-us)',
            description: 'Browser details of the user who performed the activity.',
          }),
          user_email: t.String({
            example: 'test@mycompany.com',
            description: 'Email address of the user who performed activity in the\naccount.',
          }),
          user_ip: t.String({
            example: '192.158.1.38',
            description: 'IP address of the user who performed activity in the\naccount.',
          }),
        }),
        { description: 'Get user activity logs' },
      ),
    ),
  }),
  getAccountActivityResponse400: t.Object({
    code: t.UnionEnum(
      [
        'invalid_parameter',
        'missing_parameter',
        'out_of_range',
        'campaign_processing',
        'campaign_sent',
        'document_not_found',
        'not_enough_credits',
        'permission_denied',
        'duplicate_parameter',
        'duplicate_request',
        'method_not_allowed',
        'unauthorized',
        'account_under_validation',
        'not_acceptable',
        'bad_request',
        'unprocessable_entity',
        'Domain does not exist',
        'Contact email not found',
        'Attribute not found',
        'Category id not found',
        'Invalid parameters passed',
        'Record(s) for identifier not found',
        'Returned when query params are invalid',
        'Returned when invalid data posted',
        'Feed not found',
        'Campaign ID not found',
        'api-key not found',
        'DMARC policy requires domain authentication',
        'DNS records not properly configured',
        'Invalid OTP code provided',
        'OTP code has expired',
        'Domain already exists in your account',
        'The sum of all IP weights must equal 100',
        'Authentication failed',
        'Insufficient credits',
        'Request already processed',
      ],
      {
        example: 'method_not_allowed',
        description: 'Error code displayed in case of a failure',
        default: undefined,
      },
    ),
    message: t.String({
      example: 'POST Method is not allowed on this path',
      description: 'Readable message associated to the failure',
    }),
  }),
  getInvitedUsersListResponse200: t.Object({
    users: t.Optional(
      t.Array(
        t.Object({
          email: t.String({
            example: 'pendingInvitedUser@company.com',
            description: 'Email address of the user.',
          }),
          feature_access: t.Object(
            {
              conversations: t.Optional(
                t.String({ example: 'none', description: 'Conversations features accessiblity.' }),
              ),
              crm: t.Optional(
                t.String({ example: 'full', description: 'CRM features accessiblity.' }),
              ),
              marketing: t.Optional(
                t.String({ example: 'custom', description: 'Marketing features accessiblity.' }),
              ),
            },
            { description: 'Feature accessiblity given to the user.' },
          ),
          is_owner: t.String({
            example: true,
            description: 'Flag for indicating is user owner of the organization.',
          }),
          status: t.String({ example: 'active', description: 'Status of the invited user.' }),
        }),
        { description: 'Get invited users list' },
      ),
    ),
  }),
  getInvitedUsersListResponse400: t.Object({
    code: t.UnionEnum(
      [
        'invalid_parameter',
        'missing_parameter',
        'out_of_range',
        'campaign_processing',
        'campaign_sent',
        'document_not_found',
        'not_enough_credits',
        'permission_denied',
        'duplicate_parameter',
        'duplicate_request',
        'method_not_allowed',
        'unauthorized',
        'account_under_validation',
        'not_acceptable',
        'bad_request',
        'unprocessable_entity',
        'Domain does not exist',
        'Contact email not found',
        'Attribute not found',
        'Category id not found',
        'Invalid parameters passed',
        'Record(s) for identifier not found',
        'Returned when query params are invalid',
        'Returned when invalid data posted',
        'Feed not found',
        'Campaign ID not found',
        'api-key not found',
        'DMARC policy requires domain authentication',
        'DNS records not properly configured',
        'Invalid OTP code provided',
        'OTP code has expired',
        'Domain already exists in your account',
        'The sum of all IP weights must equal 100',
        'Authentication failed',
        'Insufficient credits',
        'Request already processed',
      ],
      {
        example: 'method_not_allowed',
        description: 'Error code displayed in case of a failure',
        default: undefined,
      },
    ),
    message: t.String({
      example: 'POST Method is not allowed on this path',
      description: 'Readable message associated to the failure',
    }),
  }),
  getCustomRolesQuery: t.Object({
    page: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 1 })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 10 })),
    search: t.Optional(t.String()),
  }),
  getCustomRolesResponse200: t.Object({
    count: t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'Total number of roles.',
    }),
    current_page: t.Integer({ maximum: 9007199254740991, example: 1 }),
    total_pages: t.Integer({ maximum: 9007199254740991, example: 1 }),
    roles: t.Array(
      t.Object({
        id: t.String({ example: '6650f2a1c2b3d4e5f6a7b8c9' }),
        name: t.String({ example: 'Campaign manager' }),
        users_count: t.Integer({
          maximum: 9007199254740991,
          example: 3,
          description: 'Number of users assigned to the role.',
        }),
        vertical_access: t.Optional(
          t.Record(t.String(), t.String(), {
            description:
              'Access level per product area (for example `marketing`, `crm`, `conversation`).',
          }),
        ),
      }),
    ),
  }),
  getCustomRolesResponse400: t.Object({
    code: t.String({ example: 'forbidden', description: 'Error code.' }),
    message: t.String({
      example: 'custom roles are only available for enterprise sub-accounts',
      description: 'Readable message associated to the failure.',
    }),
    role_id: t.Optional(
      t.String({
        example: '6650f2a1c2b3d4e5f6a7b8c9',
        description: 'Existing role with the same permissions (`role_duplicate_privileges` only).',
      }),
    ),
  }),
  getCustomRolesResponse403: t.Object({
    code: t.String({ example: 'forbidden', description: 'Error code.' }),
    message: t.String({
      example: 'custom roles are only available for enterprise sub-accounts',
      description: 'Readable message associated to the failure.',
    }),
    role_id: t.Optional(
      t.String({
        example: '6650f2a1c2b3d4e5f6a7b8c9',
        description: 'Existing role with the same permissions (`role_duplicate_privileges` only).',
      }),
    ),
  }),
  createCustomRoleResponse201: t.Object({
    id: t.String({ example: '6650f2a1c2b3d4e5f6a7b8c9', description: 'ID of the created role.' }),
  }),
  createCustomRoleResponse400: t.Object({
    code: t.String({ example: 'forbidden', description: 'Error code.' }),
    message: t.String({
      example: 'custom roles are only available for enterprise sub-accounts',
      description: 'Readable message associated to the failure.',
    }),
    role_id: t.Optional(
      t.String({
        example: '6650f2a1c2b3d4e5f6a7b8c9',
        description: 'Existing role with the same permissions (`role_duplicate_privileges` only).',
      }),
    ),
  }),
  createCustomRoleResponse403: t.Object({
    code: t.String({ example: 'forbidden', description: 'Error code.' }),
    message: t.String({
      example: 'custom roles are only available for enterprise sub-accounts',
      description: 'Readable message associated to the failure.',
    }),
    role_id: t.Optional(
      t.String({
        example: '6650f2a1c2b3d4e5f6a7b8c9',
        description: 'Existing role with the same permissions (`role_duplicate_privileges` only).',
      }),
    ),
  }),
  createCustomRoleResponse409: t.Object({
    code: t.String({ example: 'forbidden', description: 'Error code.' }),
    message: t.String({
      example: 'custom roles are only available for enterprise sub-accounts',
      description: 'Readable message associated to the failure.',
    }),
    role_id: t.Optional(
      t.String({
        example: '6650f2a1c2b3d4e5f6a7b8c9',
        description: 'Existing role with the same permissions (`role_duplicate_privileges` only).',
      }),
    ),
  }),
  getCustomRoleParams: t.Object({ roleId: t.String() }),
  getCustomRoleResponse200: t.Object({
    id: t.String({ example: '6650f2a1c2b3d4e5f6a7b8c9' }),
    name: t.String({ example: 'Campaign manager' }),
    users_count: t.Integer({ maximum: 9007199254740991, example: 3 }),
    privileges: t.Array(
      t.Object({
        feature: t.String({ example: 'Email campaign' }),
        permissions: t.Array(t.String({ example: 'Create / edit / delete' })),
      }),
    ),
  }),
  getCustomRoleResponse400: t.Object({
    code: t.String({ example: 'forbidden', description: 'Error code.' }),
    message: t.String({
      example: 'custom roles are only available for enterprise sub-accounts',
      description: 'Readable message associated to the failure.',
    }),
    role_id: t.Optional(
      t.String({
        example: '6650f2a1c2b3d4e5f6a7b8c9',
        description: 'Existing role with the same permissions (`role_duplicate_privileges` only).',
      }),
    ),
  }),
  getCustomRoleResponse403: t.Object({
    code: t.String({ example: 'forbidden', description: 'Error code.' }),
    message: t.String({
      example: 'custom roles are only available for enterprise sub-accounts',
      description: 'Readable message associated to the failure.',
    }),
    role_id: t.Optional(
      t.String({
        example: '6650f2a1c2b3d4e5f6a7b8c9',
        description: 'Existing role with the same permissions (`role_duplicate_privileges` only).',
      }),
    ),
  }),
  getCustomRoleResponse404: t.Object({
    code: t.String({ example: 'forbidden', description: 'Error code.' }),
    message: t.String({
      example: 'custom roles are only available for enterprise sub-accounts',
      description: 'Readable message associated to the failure.',
    }),
    role_id: t.Optional(
      t.String({
        example: '6650f2a1c2b3d4e5f6a7b8c9',
        description: 'Existing role with the same permissions (`role_duplicate_privileges` only).',
      }),
    ),
  }),
  updateCustomRoleParams: t.Object({ roleId: t.String() }),
  updateCustomRoleResponse400: t.Object({
    code: t.String({ example: 'forbidden', description: 'Error code.' }),
    message: t.String({
      example: 'custom roles are only available for enterprise sub-accounts',
      description: 'Readable message associated to the failure.',
    }),
    role_id: t.Optional(
      t.String({
        example: '6650f2a1c2b3d4e5f6a7b8c9',
        description: 'Existing role with the same permissions (`role_duplicate_privileges` only).',
      }),
    ),
  }),
  updateCustomRoleResponse403: t.Object({
    code: t.String({ example: 'forbidden', description: 'Error code.' }),
    message: t.String({
      example: 'custom roles are only available for enterprise sub-accounts',
      description: 'Readable message associated to the failure.',
    }),
    role_id: t.Optional(
      t.String({
        example: '6650f2a1c2b3d4e5f6a7b8c9',
        description: 'Existing role with the same permissions (`role_duplicate_privileges` only).',
      }),
    ),
  }),
  updateCustomRoleResponse404: t.Object({
    code: t.String({ example: 'forbidden', description: 'Error code.' }),
    message: t.String({
      example: 'custom roles are only available for enterprise sub-accounts',
      description: 'Readable message associated to the failure.',
    }),
    role_id: t.Optional(
      t.String({
        example: '6650f2a1c2b3d4e5f6a7b8c9',
        description: 'Existing role with the same permissions (`role_duplicate_privileges` only).',
      }),
    ),
  }),
  updateCustomRoleResponse409: t.Object({
    code: t.String({ example: 'forbidden', description: 'Error code.' }),
    message: t.String({
      example: 'custom roles are only available for enterprise sub-accounts',
      description: 'Readable message associated to the failure.',
    }),
    role_id: t.Optional(
      t.String({
        example: '6650f2a1c2b3d4e5f6a7b8c9',
        description: 'Existing role with the same permissions (`role_duplicate_privileges` only).',
      }),
    ),
  }),
  deleteCustomRoleParams: t.Object({ roleId: t.String() }),
  deleteCustomRoleResponse400: t.Object({
    code: t.String({ example: 'forbidden', description: 'Error code.' }),
    message: t.String({
      example: 'custom roles are only available for enterprise sub-accounts',
      description: 'Readable message associated to the failure.',
    }),
    role_id: t.Optional(
      t.String({
        example: '6650f2a1c2b3d4e5f6a7b8c9',
        description: 'Existing role with the same permissions (`role_duplicate_privileges` only).',
      }),
    ),
  }),
  deleteCustomRoleResponse403: t.Object({
    code: t.String({ example: 'forbidden', description: 'Error code.' }),
    message: t.String({
      example: 'custom roles are only available for enterprise sub-accounts',
      description: 'Readable message associated to the failure.',
    }),
    role_id: t.Optional(
      t.String({
        example: '6650f2a1c2b3d4e5f6a7b8c9',
        description: 'Existing role with the same permissions (`role_duplicate_privileges` only).',
      }),
    ),
  }),
  deleteCustomRoleResponse404: t.Object({
    code: t.String({ example: 'forbidden', description: 'Error code.' }),
    message: t.String({
      example: 'custom roles are only available for enterprise sub-accounts',
      description: 'Readable message associated to the failure.',
    }),
    role_id: t.Optional(
      t.String({
        example: '6650f2a1c2b3d4e5f6a7b8c9',
        description: 'Existing role with the same permissions (`role_duplicate_privileges` only).',
      }),
    ),
  }),
  deleteCustomRoleResponse409: t.Object({
    code: t.String({ example: 'forbidden', description: 'Error code.' }),
    message: t.String({
      example: 'custom roles are only available for enterprise sub-accounts',
      description: 'Readable message associated to the failure.',
    }),
    role_id: t.Optional(
      t.String({
        example: '6650f2a1c2b3d4e5f6a7b8c9',
        description: 'Existing role with the same permissions (`role_duplicate_privileges` only).',
      }),
    ),
  }),
  putRevokeUserPermissionParams: t.Object({ email: t.String() }),
  putRevokeUserPermissionResponse200: t.Object({
    credit_notes: t.Optional(
      t.Array(t.String({ example: 'TEST-123' }), { description: 'Credit note' }),
    ),
    status: t.String({ example: 'OK', description: 'Status of the API operation.' }),
  }),
  putRevokeUserPermissionResponse403: t.Object({
    code: t.UnionEnum(
      [
        'invalid_parameter',
        'missing_parameter',
        'out_of_range',
        'campaign_processing',
        'campaign_sent',
        'document_not_found',
        'not_enough_credits',
        'permission_denied',
        'duplicate_parameter',
        'duplicate_request',
        'method_not_allowed',
        'unauthorized',
        'account_under_validation',
        'not_acceptable',
        'bad_request',
        'unprocessable_entity',
        'Domain does not exist',
        'Contact email not found',
        'Attribute not found',
        'Category id not found',
        'Invalid parameters passed',
        'Record(s) for identifier not found',
        'Returned when query params are invalid',
        'Returned when invalid data posted',
        'Feed not found',
        'Campaign ID not found',
        'api-key not found',
        'DMARC policy requires domain authentication',
        'DNS records not properly configured',
        'Invalid OTP code provided',
        'OTP code has expired',
        'Domain already exists in your account',
        'The sum of all IP weights must equal 100',
        'Authentication failed',
        'Insufficient credits',
        'Request already processed',
      ],
      {
        example: 'method_not_allowed',
        description: 'Error code displayed in case of a failure',
        default: undefined,
      },
    ),
    message: t.String({
      example: 'POST Method is not allowed on this path',
      description: 'Readable message associated to the failure',
    }),
  }),
  inviteuserResponse200: t.Object({
    invoice_id: t.Optional(t.String({ description: 'Invoice id' })),
    status: t.String({ example: 'OK', description: 'Status of the API operation.' }),
  }),
  inviteuserResponse400: t.Object({
    code: t.UnionEnum(
      [
        'invalid_parameter',
        'missing_parameter',
        'out_of_range',
        'campaign_processing',
        'campaign_sent',
        'document_not_found',
        'not_enough_credits',
        'permission_denied',
        'duplicate_parameter',
        'duplicate_request',
        'method_not_allowed',
        'unauthorized',
        'account_under_validation',
        'not_acceptable',
        'bad_request',
        'unprocessable_entity',
        'Domain does not exist',
        'Contact email not found',
        'Attribute not found',
        'Category id not found',
        'Invalid parameters passed',
        'Record(s) for identifier not found',
        'Returned when query params are invalid',
        'Returned when invalid data posted',
        'Feed not found',
        'Campaign ID not found',
        'api-key not found',
        'DMARC policy requires domain authentication',
        'DNS records not properly configured',
        'Invalid OTP code provided',
        'OTP code has expired',
        'Domain already exists in your account',
        'The sum of all IP weights must equal 100',
        'Authentication failed',
        'Insufficient credits',
        'Request already processed',
      ],
      {
        example: 'method_not_allowed',
        description: 'Error code displayed in case of a failure',
        default: undefined,
      },
    ),
    message: t.String({
      example: 'POST Method is not allowed on this path',
      description: 'Readable message associated to the failure',
    }),
  }),
  putresendcancelinvitationParams: t.Object({
    action: t.UnionEnum(['resend', 'cancel'], { default: undefined }),
    email: t.String(),
  }),
  putresendcancelinvitationResponse200: t.Object({
    credit_notes: t.Optional(
      t.Array(t.String({ example: 'TEST-123' }), { description: 'Credit note' }),
    ),
    status: t.String({ example: 'OK', description: 'Status of the API operation.' }),
  }),
  putresendcancelinvitationResponse403: t.Object({
    code: t.UnionEnum(
      [
        'invalid_parameter',
        'missing_parameter',
        'out_of_range',
        'campaign_processing',
        'campaign_sent',
        'document_not_found',
        'not_enough_credits',
        'permission_denied',
        'duplicate_parameter',
        'duplicate_request',
        'method_not_allowed',
        'unauthorized',
        'account_under_validation',
        'not_acceptable',
        'bad_request',
        'unprocessable_entity',
        'Domain does not exist',
        'Contact email not found',
        'Attribute not found',
        'Category id not found',
        'Invalid parameters passed',
        'Record(s) for identifier not found',
        'Returned when query params are invalid',
        'Returned when invalid data posted',
        'Feed not found',
        'Campaign ID not found',
        'api-key not found',
        'DMARC policy requires domain authentication',
        'DNS records not properly configured',
        'Invalid OTP code provided',
        'OTP code has expired',
        'Domain already exists in your account',
        'The sum of all IP weights must equal 100',
        'Authentication failed',
        'Insufficient credits',
        'Request already processed',
      ],
      {
        example: 'method_not_allowed',
        description: 'Error code displayed in case of a failure',
        default: undefined,
      },
    ),
    message: t.String({
      example: 'POST Method is not allowed on this path',
      description: 'Readable message associated to the failure',
    }),
  }),
  EditUserPermissionResponse200: t.Object({
    credit_notes: t.Optional(
      t.Array(t.String({ example: 'TEST-123' }), { description: 'Credit note' }),
    ),
    invoice_id: t.Optional(t.String({ description: 'Invoice id' })),
    status: t.String({ example: 'OK', description: 'Status of the API operation.' }),
  }),
  EditUserPermissionResponse400: t.Object({
    code: t.UnionEnum(
      [
        'invalid_parameter',
        'missing_parameter',
        'out_of_range',
        'campaign_processing',
        'campaign_sent',
        'document_not_found',
        'not_enough_credits',
        'permission_denied',
        'duplicate_parameter',
        'duplicate_request',
        'method_not_allowed',
        'unauthorized',
        'account_under_validation',
        'not_acceptable',
        'bad_request',
        'unprocessable_entity',
        'Domain does not exist',
        'Contact email not found',
        'Attribute not found',
        'Category id not found',
        'Invalid parameters passed',
        'Record(s) for identifier not found',
        'Returned when query params are invalid',
        'Returned when invalid data posted',
        'Feed not found',
        'Campaign ID not found',
        'api-key not found',
        'DMARC policy requires domain authentication',
        'DNS records not properly configured',
        'Invalid OTP code provided',
        'OTP code has expired',
        'Domain already exists in your account',
        'The sum of all IP weights must equal 100',
        'Authentication failed',
        'Insufficient credits',
        'Request already processed',
      ],
      {
        example: 'method_not_allowed',
        description: 'Error code displayed in case of a failure',
        default: undefined,
      },
    ),
    message: t.String({
      example: 'POST Method is not allowed on this path',
      description: 'Readable message associated to the failure',
    }),
  }),
  getUserPermissionParams: t.Object({ email: t.String() }),
  getUserPermissionResponse200: t.Object(
    {
      email: t.String({
        example: 'invitedUser@company.com',
        description: 'Email address of the user.',
      }),
      privileges: t.Array(
        t.Object({
          feature: t.String({ example: 'Email campaign' }),
          permissions: t.Array(t.String({ example: 'Create / edit / delete' })),
        }),
        { description: 'Granular feature permissions given to the user.' },
      ),
      status: t.String({ example: 'active', description: 'Status of the invited user.' }),
    },
    { description: 'Check user permission' },
  ),
  getUserPermissionResponse400: t.Object({
    code: t.UnionEnum(
      [
        'invalid_parameter',
        'missing_parameter',
        'out_of_range',
        'campaign_processing',
        'campaign_sent',
        'document_not_found',
        'not_enough_credits',
        'permission_denied',
        'duplicate_parameter',
        'duplicate_request',
        'method_not_allowed',
        'unauthorized',
        'account_under_validation',
        'not_acceptable',
        'bad_request',
        'unprocessable_entity',
        'Domain does not exist',
        'Contact email not found',
        'Attribute not found',
        'Category id not found',
        'Invalid parameters passed',
        'Record(s) for identifier not found',
        'Returned when query params are invalid',
        'Returned when invalid data posted',
        'Feed not found',
        'Campaign ID not found',
        'api-key not found',
        'DMARC policy requires domain authentication',
        'DNS records not properly configured',
        'Invalid OTP code provided',
        'OTP code has expired',
        'Domain already exists in your account',
        'The sum of all IP weights must equal 100',
        'Authentication failed',
        'Insufficient credits',
        'Request already processed',
      ],
      {
        example: 'method_not_allowed',
        description: 'Error code displayed in case of a failure',
        default: undefined,
      },
    ),
    message: t.String({
      example: 'POST Method is not allowed on this path',
      description: 'Readable message associated to the failure',
    }),
  }),
} as const

export type OrganizationModel = {
  [k in keyof typeof OrganizationModel]: UnwrapSchema<(typeof OrganizationModel)[k]>
}
