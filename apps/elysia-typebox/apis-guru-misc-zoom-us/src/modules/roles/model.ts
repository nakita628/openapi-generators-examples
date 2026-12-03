import { t, type UnwrapSchema } from 'elysia'

export const RolesModel = {
  rolesResponse200: t.Object({
    roles: t.Optional(
      t.Array(
        t.Object({
          description: t.Optional(t.String({ description: 'Role Description' })),
          id: t.Optional(t.String({ description: 'Role Id' })),
          name: t.Optional(t.String({ description: 'Role Name' })),
          total_members: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'Total members in this role' }),
          ),
        }),
        { description: 'List of Roles objects' },
      ),
    ),
    total_records: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The number of all records available across pages',
      }),
    ),
  }),
  createRoleBody: t.Object({
    description: t.Optional(t.String({ description: 'Description of the role.' })),
    name: t.Optional(t.String({ description: 'Name of the role.' })),
    privileges: t.Optional(
      t.Array(t.String(), {
        description:
          'Privileges assigned to the role. Can be one or a combination of [these permissions](https://marketplace.zoom.us/docs/api-reference/other-references/privileges).',
      }),
    ),
  }),
  createRoleResponse200: t.Unknown(),
  createRoleResponse201: t.Object({
    description: t.Optional(t.String({ description: 'Description of the role.' })),
    id: t.Optional(t.String({ description: 'Role Id' })),
    name: t.Optional(t.String({ description: 'Name of the role.' })),
    privileges: t.Optional(
      t.Array(t.String(), {
        description:
          '[Privileges](https://marketplace.zoom.us/docs/api-reference/other-references/privileges) provided to the role.',
      }),
    ),
    total_members: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Total members assigned to the role.' }),
    ),
  }),
  getRoleInformationParams: t.Object({ roleId: t.String() }),
  getRoleInformationResponse200: t.Object({
    description: t.Optional(t.String({ description: 'Description of the role.' })),
    id: t.Optional(t.String({ description: 'Role Id.' })),
    name: t.Optional(t.String({ description: 'Name of the role.' })),
    privileges: t.Optional(
      t.Array(t.String(), {
        description:
          'Privileges assigned to the role. Can be one or a combination of [these permissions](https://marketplace.zoom.us/docs/api-reference/other-references/privileges).\n',
      }),
    ),
    sub_account_privileges: t.Optional(
      t.Object(
        {
          second_level: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description:
                'Indicates how the account can manage sub accounts. The value can be one of the following:<br>\n`1`: Manage the sub account as an owner of the account.<br>\n`2`: Manage the sub account with the same privileges as the current account.<br>\n`3`: Manage the sub account with specified privileges.',
            }),
          ),
        },
        {
          description:
            'This field will only be displayed to accounts that are enrolled in a partner plan and follow the master accounts and sub accounts structure.',
        },
      ),
    ),
    total_members: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Total members assigned to that role.' }),
    ),
  }),
  deleteRoleParams: t.Object({ roleId: t.String() }),
  deleteRoleResponse204: t.Object({}),
  updateRoleParams: t.Object({ roleId: t.String() }),
  updateRoleBody: t.Object({
    description: t.Optional(t.String({ description: 'Description of the role.' })),
    id: t.Optional(t.String({ description: 'Role Id.' })),
    name: t.Optional(t.String({ description: 'Name of the role.' })),
    privileges: t.Optional(
      t.Array(t.String(), {
        description:
          'Privileges assigned to the role. Can be one or a combination of [these permissions](https://marketplace.zoom.us/docs/api-reference/other-references/privileges).\n',
      }),
    ),
    sub_account_privileges: t.Optional(
      t.Object(
        {
          second_level: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description:
                'Indicates how the account can manage sub accounts. The value can be one of the following:<br>\n`1`: Manage the sub account as an owner of the account.<br>\n`2`: Manage the sub account with the same privileges as the current account.<br>\n`3`: Manage the sub account with specified privileges.',
            }),
          ),
        },
        {
          description:
            'This field will only be displayed to accounts that are enrolled in the partner plan and follow master accounts and sub accounts structure.',
        },
      ),
    ),
    total_members: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Total members assigned to that role.' }),
    ),
  }),
  updateRoleResponse200: t.Unknown(),
  roleMembersParams: t.Object({ roleId: t.String() }),
  roleMembersQuery: t.Object({
    page_count: t.Optional(t.String()),
    page_number: t.Optional(t.Integer({ maximum: 9007199254740991, default: 1 })),
    next_page_token: t.Optional(t.String()),
    page_size: t.Optional(t.Integer({ maximum: 300, default: 30 })),
  }),
  roleMembersResponse200: t.Object(
    {
      members: t.Optional(
        t.Array(
          t.Object({
            department: t.Optional(t.String({ description: 'Member Department' })),
            email: t.Optional(t.String({ description: 'Member Email' })),
            first_name: t.Optional(t.String({ description: 'Member First Name' })),
            id: t.Optional(t.String({ description: 'Member ID' })),
            last_name: t.Optional(t.String({ description: 'Member Last Name' })),
            type: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Member Type' })),
          }),
          { description: 'List of a Role Members' },
        ),
      ),
      next_page_token: t.Optional(
        t.String({
          description:
            'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
        }),
      ),
      page_count: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'The number of pages returned for the request made.',
        }),
      ),
      page_number: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'The page number of the current results.',
          default: 1,
        }),
      ),
      page_size: t.Optional(
        t.Integer({
          maximum: 300,
          description: 'The number of records returned within a single API call.',
          default: 30,
        }),
      ),
      total_records: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'The total number of all the records available across pages.',
        }),
      ),
    },
    { title: 'Role Members List', description: 'List of a Role Members' },
  ),
  AddRoleMembersParams: t.Object({ roleId: t.String() }),
  AddRoleMembersBody: t.Object({
    members: t.Optional(
      t.Array(
        t.Object({
          email: t.Optional(
            t.String({
              format: 'email',
              description:
                'Email address of the user to whom you would like to assign the role. Provide either the userId in the ID field or the email address in the email field. If both fields are provided, only userId is used.',
            }),
          ),
          id: t.Optional(
            t.String({
              description: 'User ID of the user to whom you would like to assign the role. ',
            }),
          ),
        }),
        {
          maxItems: 30,
          uniqueItems: false,
          description:
            'Array of userId/user email of users to whom you would like to assign this role. Upto 30 users can be assigned a role at once.',
        },
      ),
    ),
  }),
  AddRoleMembersResponse201: t.Object({
    add_at: t.Optional(
      t.Date({ description: 'Date and time at which the members are assigned to the role.' }),
    ),
    ids: t.Optional(t.String({ description: 'User ID' })),
  }),
  roleMemberDeleteParams: t.Object({ roleId: t.String(), memberId: t.String() }),
} as const

export type RolesModel = { [k in keyof typeof RolesModel]: UnwrapSchema<(typeof RolesModel)[k]> }
