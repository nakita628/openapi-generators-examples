import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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

export const rolesHandler = new Hono()
  .get(
    '/roles',
    describeRoute({
      description:
        'List [roles](https://support.zoom.us/hc/en-us/articles/115001078646-Role-Based-Access-Control) on your account\n\n**Scopes:** `role:read:admin`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`<br>\n**Prerequisites** :\n*  Pro or higher plan. \n*  For setting the initial role, you must be the Account Owner. \n*  For subsequent role management, you must be the Account Owner or user with role management permissions.',
      operationId: 'roles',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    roles: [
                      {
                        description:
                          'Account owner has full privileges to access and manage a Zoom account.',
                        id: '0',
                        name: 'Owner',
                        total_members: 1,
                      },
                      {
                        description:
                          'Admins have wide range privileges to access and manage a Zoom account.',
                        id: '1',
                        name: 'Admin',
                        total_members: 0,
                      },
                      {
                        description:
                          'Members have access to basic Zoom video meeting functions but no account management privileges.',
                        id: '2',
                        name: 'Member',
                        total_members: 1,
                      },
                    ],
                    total_records: 3,
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    roles: Type.Optional(
                      Type.Array(
                        Type.Object({
                          description: Type.Optional(
                            Type.String({ description: 'Role Description' }),
                          ),
                          id: Type.Optional(Type.String({ description: 'Role Id' })),
                          name: Type.Optional(Type.String({ description: 'Role Name' })),
                          total_members: Type.Optional(
                            Type.Integer({ description: 'Total members in this role' }),
                          ),
                        }),
                        { description: 'List of Roles objects' },
                      ),
                    ),
                    total_records: Type.Optional(
                      Type.Integer({
                        description: 'The number of all records available across pages',
                      }),
                    ),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    roles: Type.Optional(
                      Type.Array(
                        Type.Object({
                          description: Type.Optional(
                            Type.String({ description: 'Role Description' }),
                          ),
                          id: Type.Optional(Type.String({ description: 'Role Id' })),
                          name: Type.Optional(Type.String({ description: 'Role Name' })),
                          total_members: Type.Optional(
                            Type.Integer({ description: 'Total members in this role' }),
                          ),
                        }),
                        { description: 'List of Roles objects' },
                      ),
                    ),
                    total_records: Type.Optional(
                      Type.Integer({
                        description: 'The number of all records available across pages',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '**HTTP Status Code:** `200`<br>\nList of roles returned.',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400`<br>\nBad request<br>**Error Code:** `4700`<br>Invalid access token, does not contain role:read:admin scope.',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'List roles',
      tags: ['Roles'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/roles',
    describeRoute({
      description:
        'Each Zoom user automatically has a role which can either be owner, administrator, or a member. \n\n**Pre-requisite:**<br>\n* Pro or higher plan.\n* For setting the initial role, you must be the Account Owner.<br>\n* For subsequent role management, you must be the Account Owner or user with role management permissions.<br>\n**Scopes:** `role:write:admin`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
      operationId: 'createRole',
      responses: {
        '200': {
          content: { 'application/json': { schema: {} }, 'application/xml': { schema: {} } },
          description:
            '**Status Code:** `200`<br>\nYou do not have the permission to create a role.',
        },
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    description: Type.Optional(
                      Type.String({ description: 'Description of the role.' }),
                    ),
                    id: Type.Optional(Type.String({ description: 'Role Id' })),
                    name: Type.Optional(Type.String({ description: 'Name of the role.' })),
                    privileges: Type.Optional(
                      Type.Array(Type.String(), {
                        description:
                          '[Privileges](https://marketplace.zoom.us/docs/api-reference/other-references/privileges) provided to the role.',
                      }),
                    ),
                    total_members: Type.Optional(
                      Type.Integer({ description: 'Total members assigned to the role.' }),
                    ),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    description: Type.Optional(
                      Type.String({ description: 'Description of the role.' }),
                    ),
                    id: Type.Optional(Type.String({ description: 'Role Id' })),
                    name: Type.Optional(Type.String({ description: 'Name of the role.' })),
                    privileges: Type.Optional(
                      Type.Array(Type.String(), {
                        description:
                          '[Privileges](https://marketplace.zoom.us/docs/api-reference/other-references/privileges) provided to the role.',
                      }),
                    ),
                    total_members: Type.Optional(
                      Type.Integer({ description: 'Total members assigned to the role.' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '**Status Code:** `201`<br>\nRole created.',
        },
        '300': { description: '**Error Code:** `300`<br>\nThe name field cannot be empty.' },
      },
      security: [{ OAuth: [] }],
      summary: 'Create a role',
      tags: ['Roles'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          description: Type.Optional(Type.String({ description: 'Description of the role.' })),
          name: Type.Optional(Type.String({ description: 'Name of the role.' })),
          privileges: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'Privileges assigned to the role. Can be one or a combination of [these permissions](https://marketplace.zoom.us/docs/api-reference/other-references/privileges).',
            }),
          ),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          description: Type.Optional(Type.String({ description: 'Description of the role.' })),
          name: Type.Optional(Type.String({ description: 'Name of the role.' })),
          privileges: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'Privileges assigned to the role. Can be one or a combination of [these permissions](https://marketplace.zoom.us/docs/api-reference/other-references/privileges).',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/roles/:roleId',
    describeRoute({
      description:
        'Each Zoom user automatically has a role which can either be owner, administrator, or a member. Account Owners and users with edit privileges for Role management can add customized roles with a list of privileges.\n\nUse this API to get information including specific privileges assigned to a [role](https://support.zoom.us/hc/en-us/articles/115001078646-Role-Based-Access-Control).<br>\n**Pre-requisite:**<br>\n* A Pro or higher plan.<br>\n* For role management and updates, you must be the Account Owner or user with role management permissions.\n\n**Scopes:** `role:read:admin`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
      operationId: 'getRoleInformation',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    description: Type.Optional(
                      Type.String({ description: 'Description of the role.' }),
                    ),
                    id: Type.Optional(Type.String({ description: 'Role Id.' })),
                    name: Type.Optional(Type.String({ description: 'Name of the role.' })),
                    privileges: Type.Optional(
                      Type.Array(Type.String(), {
                        description:
                          'Privileges assigned to the role. Can be one or a combination of [these permissions](https://marketplace.zoom.us/docs/api-reference/other-references/privileges).\n',
                      }),
                    ),
                    sub_account_privileges: Type.Optional(
                      Type.Object(
                        {
                          second_level: Type.Optional(
                            Type.Integer({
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
                    total_members: Type.Optional(
                      Type.Integer({ description: 'Total members assigned to that role.' }),
                    ),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    description: Type.Optional(
                      Type.String({ description: 'Description of the role.' }),
                    ),
                    id: Type.Optional(Type.String({ description: 'Role Id.' })),
                    name: Type.Optional(Type.String({ description: 'Name of the role.' })),
                    privileges: Type.Optional(
                      Type.Array(Type.String(), {
                        description:
                          'Privileges assigned to the role. Can be one or a combination of [these permissions](https://marketplace.zoom.us/docs/api-reference/other-references/privileges).\n',
                      }),
                    ),
                    sub_account_privileges: Type.Optional(
                      Type.Object(
                        {
                          second_level: Type.Optional(
                            Type.Integer({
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
                    total_members: Type.Optional(
                      Type.Integer({ description: 'Total members assigned to that role.' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            '**Status Code:** `200`<br>\nInformation about a specific role returned.\n\n**Error Code:** `200`<br>\nYou do not have the permission to retrieve role information.\n',
        },
        '300': { description: '**Error Code:** `300`<br>\nRole not found.' },
      },
      security: [{ OAuth: [] }],
      summary: 'Get role information',
      tags: ['Roles'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ roleId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/roles/:roleId',
    describeRoute({
      description:
        'Each Zoom user automatically has a role which can either be owner, administrator, or a member. Account Owners and users with edit privileges for Role management can add customized roles with a list.\n\nUse this API to delete a role.<br>\n**Pre-requisite:**<br>\n* A Pro or higher plan.<br>\n* For role management and updates, you must be the Account Owner or user with role management permissions.\n\n**Scopes:** `role:write:admin`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
      operationId: 'deleteRole',
      responses: {
        '200': { description: '**Error Code:** `200`<br>\nRole not found.' },
        '204': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: '**Status Code:** `204`<br>\nRole deleted.',
        },
        '300': { description: '**Error Code:** `300`<br>\nRole not found.' },
      },
      security: [{ OAuth: [] }],
      summary: 'Delete a role',
      tags: ['Roles'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ roleId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/roles/:roleId',
    describeRoute({
      description:
        'Each Zoom user automatically has a [role](https://support.zoom.us/hc/en-us/articles/115001078646-Role-Based-Access-Control) which can either be owner, administrator, or a member. Account Owners and users with edit privileges for Role management can add customized roles with a list.\n\nUse this API to change the privileges, name and description of a specific role.<br>\n**Pre-requisite:**<br>\n* A Pro or higher plan.<br>\n* For role management and updates, you must be the Account Owner or user with role management permissions.<br>**Scopes:** `role:write:admin`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
      operationId: 'updateRole',
      responses: {
        '200': {
          content: { 'application/json': { schema: {} }, 'application/xml': { schema: {} } },
          description:
            '**Error Code:** `200`<br>\nThe account must be a paid account to update the role.',
        },
        '204': { description: '**Status Code:** `400`<br>\nRole updated.' },
        '300': { description: '**Error Code:** `300`\nThis role cannot be updated.' },
      },
      security: [{ OAuth: [] }],
      summary: 'Update role information',
      tags: ['Roles'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ roleId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          description: Type.Optional(Type.String({ description: 'Description of the role.' })),
          id: Type.Optional(Type.String({ description: 'Role Id.' })),
          name: Type.Optional(Type.String({ description: 'Name of the role.' })),
          privileges: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'Privileges assigned to the role. Can be one or a combination of [these permissions](https://marketplace.zoom.us/docs/api-reference/other-references/privileges).\n',
            }),
          ),
          sub_account_privileges: Type.Optional(
            Type.Object(
              {
                second_level: Type.Optional(
                  Type.Integer({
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
          total_members: Type.Optional(
            Type.Integer({ description: 'Total members assigned to that role.' }),
          ),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          description: Type.Optional(Type.String({ description: 'Description of the role.' })),
          id: Type.Optional(Type.String({ description: 'Role Id.' })),
          name: Type.Optional(Type.String({ description: 'Name of the role.' })),
          privileges: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'Privileges assigned to the role. Can be one or a combination of [these permissions](https://marketplace.zoom.us/docs/api-reference/other-references/privileges).\n',
            }),
          ),
          sub_account_privileges: Type.Optional(
            Type.Object(
              {
                second_level: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
              },
              {
                description:
                  'This field will only be displayed to accounts that are enrolled in the partner plan and follow master accounts and sub accounts structure.',
              },
            ),
          ),
          total_members: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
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
    '/roles/:roleId/members',
    describeRoute({
      description:
        'User [roles](https://support.zoom.us/hc/en-us/articles/115001078646-Role-Based-Access-Control) can have a set of permissions that allows access only to the pages a user needs to view or edit. Use this API to list all the members that are assigned a specific role.\n\n**Scope:** `role:read:admin`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`<br>**Prerequisites:**<br>\n* A Pro or a higher plan.',
      operationId: 'roleMembers',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    members: [
                      {
                        department: 'Chemistry',
                        email: 'someemail.email.com',
                        first_name: 'Taylor',
                        id: 'zadksadjBBBBBBB8uQ',
                        last_name: 'Gomez',
                        type: 2,
                      },
                    ],
                    page_count: 1,
                    page_number: 1,
                    page_size: 30,
                    total_records: 1,
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      members: Type.Optional(
                        Type.Array(
                          Type.Object({
                            department: Type.Optional(
                              Type.String({ description: 'Member Department' }),
                            ),
                            email: Type.Optional(Type.String({ description: 'Member Email' })),
                            first_name: Type.Optional(
                              Type.String({ description: 'Member First Name' }),
                            ),
                            id: Type.Optional(Type.String({ description: 'Member ID' })),
                            last_name: Type.Optional(
                              Type.String({ description: 'Member Last Name' }),
                            ),
                            type: Type.Optional(Type.Integer({ description: 'Member Type' })),
                          }),
                          { description: 'List of a Role Members' },
                        ),
                      ),
                      next_page_token: Type.Optional(
                        Type.String({
                          description:
                            'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                        }),
                      ),
                      page_count: Type.Optional(
                        Type.Integer({
                          description: 'The number of pages returned for the request made.',
                        }),
                      ),
                      page_number: Type.Optional(
                        Type.Integer({
                          description: 'The page number of the current results.',
                          default: 1,
                        }),
                      ),
                      page_size: Type.Optional(
                        Type.Integer({
                          maximum: 300,
                          description: 'The number of records returned within a single API call.',
                          default: 30,
                        }),
                      ),
                      total_records: Type.Optional(
                        Type.Integer({
                          description:
                            'The total number of all the records available across pages.',
                        }),
                      ),
                    },
                    { description: 'List of a Role Members' },
                  ),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      members: Type.Optional(
                        Type.Array(
                          Type.Object({
                            department: Type.Optional(
                              Type.String({ description: 'Member Department' }),
                            ),
                            email: Type.Optional(Type.String({ description: 'Member Email' })),
                            first_name: Type.Optional(
                              Type.String({ description: 'Member First Name' }),
                            ),
                            id: Type.Optional(Type.String({ description: 'Member ID' })),
                            last_name: Type.Optional(
                              Type.String({ description: 'Member Last Name' }),
                            ),
                            type: Type.Optional(Type.Integer({ description: 'Member Type' })),
                          }),
                          { description: 'List of a Role Members' },
                        ),
                      ),
                      next_page_token: Type.Optional(
                        Type.String({
                          description:
                            'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                        }),
                      ),
                      page_count: Type.Optional(
                        Type.Integer({
                          description: 'The number of pages returned for the request made.',
                        }),
                      ),
                      page_number: Type.Optional(
                        Type.Integer({
                          description: 'The page number of the current results.',
                          default: 1,
                        }),
                      ),
                      page_size: Type.Optional(
                        Type.Integer({
                          maximum: 300,
                          description: 'The number of records returned within a single API call.',
                          default: 30,
                        }),
                      ),
                      total_records: Type.Optional(
                        Type.Integer({
                          description:
                            'The total number of all the records available across pages.',
                        }),
                      ),
                    },
                    { description: 'List of a Role Members' },
                  ),
                ),
              ),
            },
          },
          description: '**HTTP Status Code:** `200`<br>\nSuccess',
        },
        '404': { description: '**HTTP Status Code:** `404`<br>Role not found' },
      },
      security: [{ OAuth: [] }],
      summary: 'List members in a role',
      tags: ['Roles'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ roleId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page_count: Type.Optional(Type.String()),
          page_number: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          next_page_token: Type.Optional(Type.String()),
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '30' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 300,
                () => 'must be <= 300',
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
  .post(
    '/roles/:roleId/members',
    describeRoute({
      description:
        'User [roles](https://support.zoom.us/hc/en-us/articles/115001078646-Role-Based-Access-Control) can have a set of permissions that allows access only to the pages a user needs to view or edit. Use this API to [assign a role](https://support.zoom.us/hc/en-us/articles/115001078646-Role-Based-Access-Control#h_748b6fd8-5057-4cf4-bbfd-787909c09db0) to members.\n\n**Scopes:** `role:write:admin`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`<br>\n**Prerequisites:**<br>\n* A Pro or a higher plan.',
      operationId: 'AddRoleMembers',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    add_at: Type.Optional(
                      Type.String({
                        format: 'date-time',
                        description: 'Date and time at which the members are assigned to the role.',
                      }),
                    ),
                    ids: Type.Optional(Type.String({ description: 'User ID' })),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    add_at: Type.Optional(
                      Type.String({
                        format: 'date-time',
                        description: 'Date and time at which the members are assigned to the role.',
                      }),
                    ),
                    ids: Type.Optional(Type.String({ description: 'User ID' })),
                  }),
                ),
              ),
            },
          },
          description: '**HTTP Status Code:** `201`<br>Members Added',
          headers: {
            'Content-Location': {
              description: 'Location of created members',
              schema: { type: 'string' },
            },
          },
        },
        '400': {
          description:
            '**HTTP Status Code:** `400`<br>\n\n**Error Code:** `1034`\nRole does not exist.<br><br>\n**Error Code:** `300`<br>\nRoleId required.<br>\nCan’t delete or add members for Normal/Owner roles.<br><br>',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Assign a role',
      tags: ['Roles'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ roleId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          members: Type.Optional(
            Type.Array(
              Type.Object({
                email: Type.Optional(
                  Type.String({
                    format: 'email',
                    description:
                      'Email address of the user to whom you would like to assign the role. Provide either the userId in the ID field or the email address in the email field. If both fields are provided, only userId is used.',
                  }),
                ),
                id: Type.Optional(
                  Type.String({
                    description: 'User ID of the user to whom you would like to assign the role. ',
                  }),
                ),
              }),
              {
                maxItems: 30,
                description:
                  'Array of userId/user email of users to whom you would like to assign this role. Upto 30 users can be assigned a role at once.',
              },
            ),
          ),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          members: Type.Optional(
            Type.Array(
              Type.Object({
                email: Type.Optional(
                  Type.String({
                    format: 'email',
                    description:
                      'Email address of the user to whom you would like to assign the role. Provide either the userId in the ID field or the email address in the email field. If both fields are provided, only userId is used.',
                  }),
                ),
                id: Type.Optional(
                  Type.String({
                    description: 'User ID of the user to whom you would like to assign the role. ',
                  }),
                ),
              }),
              {
                maxItems: 30,
                description:
                  'Array of userId/user email of users to whom you would like to assign this role. Upto 30 users can be assigned a role at once.',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/roles/:roleId/members/:memberId',
    describeRoute({
      description:
        "User [roles](https://support.zoom.us/hc/en-us/articles/115001078646-Role-Based-Access-Control) can have a set of permissions that allows access only to the pages a user needs to view or edit. Use this API to unassign a user's role.\n\n**Scope:** `role:write:admin`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n**Prerequisites:**<br>\n* A Pro or a higher plan.",
      operationId: 'roleMemberDelete',
      responses: {
        '204': { description: '**HTTP Status Code:** `204`<br>\nRole withdrawn from user.' },
        '404': { description: '**HTTP Status Code:** `404`<br>Role or Member not found' },
      },
      security: [{ OAuth: [] }],
      summary: 'Unassign a role',
      tags: ['Roles'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ roleId: Type.String(), memberId: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
