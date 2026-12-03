import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    roles: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          description: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Role Description' }),
                          ),
                          id: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Role Id' }),
                          ),
                          name: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Role Name' }),
                          ),
                          total_members: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'Total members in this role',
                            }),
                          ),
                        }),
                      ).annotate({ description: 'List of Roles objects' }),
                    ),
                    total_records: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The number of all records available across pages',
                      }),
                    ),
                  }).annotate({ description: 'List of Roles' }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    roles: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          description: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Role Description' }),
                          ),
                          id: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Role Id' }),
                          ),
                          name: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Role Name' }),
                          ),
                          total_members: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'Total members in this role',
                            }),
                          ),
                        }),
                      ).annotate({ description: 'List of Roles objects' }),
                    ),
                    total_records: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The number of all records available across pages',
                      }),
                    ),
                  }).annotate({ description: 'List of Roles' }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    description: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Description of the role.' }),
                    ),
                    id: Schema.optionalKey(Schema.String.annotate({ description: 'Role Id' })),
                    name: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Name of the role.' }),
                    ),
                    privileges: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description:
                          '[Privileges](https://marketplace.zoom.us/docs/api-reference/other-references/privileges) provided to the role.',
                      }),
                    ),
                    total_members: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Total members assigned to the role.',
                      }),
                    ),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    description: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Description of the role.' }),
                    ),
                    id: Schema.optionalKey(Schema.String.annotate({ description: 'Role Id' })),
                    name: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Name of the role.' }),
                    ),
                    privileges: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description:
                          '[Privileges](https://marketplace.zoom.us/docs/api-reference/other-references/privileges) provided to the role.',
                      }),
                    ),
                    total_members: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Total members assigned to the role.',
                      }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Description of the role.' }),
          ),
          name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the role.' })),
          privileges: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Privileges assigned to the role. Can be one or a combination of [these permissions](https://marketplace.zoom.us/docs/api-reference/other-references/privileges).',
            }),
          ),
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Description of the role.' }),
          ),
          name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the role.' })),
          privileges: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ).annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    description: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Description of the role.' }),
                    ),
                    id: Schema.optionalKey(Schema.String.annotate({ description: 'Role Id.' })),
                    name: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Name of the role.' }),
                    ),
                    privileges: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description:
                          'Privileges assigned to the role. Can be one or a combination of [these permissions](https://marketplace.zoom.us/docs/api-reference/other-references/privileges).\n',
                      }),
                    ),
                    sub_account_privileges: Schema.optionalKey(
                      Schema.Struct({
                        second_level: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description:
                              'Indicates how the account can manage sub accounts. The value can be one of the following:<br>\n`1`: Manage the sub account as an owner of the account.<br>\n`2`: Manage the sub account with the same privileges as the current account.<br>\n`3`: Manage the sub account with specified privileges.',
                          }),
                        ),
                      }).annotate({
                        description:
                          'This field will only be displayed to accounts that are enrolled in a partner plan and follow the master accounts and sub accounts structure.',
                      }),
                    ),
                    total_members: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Total members assigned to that role.',
                      }),
                    ),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    description: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Description of the role.' }),
                    ),
                    id: Schema.optionalKey(Schema.String.annotate({ description: 'Role Id.' })),
                    name: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Name of the role.' }),
                    ),
                    privileges: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description:
                          'Privileges assigned to the role. Can be one or a combination of [these permissions](https://marketplace.zoom.us/docs/api-reference/other-references/privileges).\n',
                      }),
                    ),
                    sub_account_privileges: Schema.optionalKey(
                      Schema.Struct({
                        second_level: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description:
                              'Indicates how the account can manage sub accounts. The value can be one of the following:<br>\n`1`: Manage the sub account as an owner of the account.<br>\n`2`: Manage the sub account with the same privileges as the current account.<br>\n`3`: Manage the sub account with specified privileges.',
                          }),
                        ),
                      }).annotate({
                        description:
                          'This field will only be displayed to accounts that are enrolled in a partner plan and follow the master accounts and sub accounts structure.',
                      }),
                    ),
                    total_members: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Total members assigned to that role.',
                      }),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ roleId: Schema.String }))),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
          },
          description: '**Status Code:** `204`<br>\nRole deleted.',
        },
        '300': { description: '**Error Code:** `300`<br>\nRole not found.' },
      },
      security: [{ OAuth: [] }],
      summary: 'Delete a role',
      tags: ['Roles'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ roleId: Schema.String }))),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ roleId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Description of the role.' }),
          ),
          id: Schema.optionalKey(Schema.String.annotate({ description: 'Role Id.' })),
          name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the role.' })),
          privileges: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Privileges assigned to the role. Can be one or a combination of [these permissions](https://marketplace.zoom.us/docs/api-reference/other-references/privileges).\n',
            }),
          ),
          sub_account_privileges: Schema.optionalKey(
            Schema.Struct({
              second_level: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'Indicates how the account can manage sub accounts. The value can be one of the following:<br>\n`1`: Manage the sub account as an owner of the account.<br>\n`2`: Manage the sub account with the same privileges as the current account.<br>\n`3`: Manage the sub account with specified privileges.',
                }),
              ),
            }).annotate({
              description:
                'This field will only be displayed to accounts that are enrolled in the partner plan and follow master accounts and sub accounts structure.',
            }),
          ),
          total_members: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Total members assigned to that role.',
            }),
          ),
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Description of the role.' }),
          ),
          id: Schema.optionalKey(Schema.String.annotate({ description: 'Role Id.' })),
          name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the role.' })),
          privileges: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ).annotate({
              description:
                'Privileges assigned to the role. Can be one or a combination of [these permissions](https://marketplace.zoom.us/docs/api-reference/other-references/privileges).\n',
            }),
          ),
          sub_account_privileges: Schema.optionalKey(
            Schema.Struct({
              second_level: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt())
                  .annotate({
                    description:
                      'Indicates how the account can manage sub accounts. The value can be one of the following:<br>\n`1`: Manage the sub account as an owner of the account.<br>\n`2`: Manage the sub account with the same privileges as the current account.<br>\n`3`: Manage the sub account with specified privileges.',
                  }),
              ),
            }).annotate({
              description:
                'This field will only be displayed to accounts that are enrolled in the partner plan and follow master accounts and sub accounts structure.',
            }),
          ),
          total_members: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ description: 'Total members assigned to that role.' }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    members: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          department: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Member Department' }),
                          ),
                          email: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Member Email' }),
                          ),
                          first_name: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Member First Name' }),
                          ),
                          id: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Member ID' }),
                          ),
                          last_name: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Member Last Name' }),
                          ),
                          type: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'Member Type',
                            }),
                          ),
                        }),
                      ).annotate({ description: 'List of a Role Members' }),
                    ),
                    next_page_token: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                      }),
                    ),
                    page_count: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The number of pages returned for the request made.',
                      }),
                    ),
                    page_number: Schema.Number.check(Schema.isInt())
                      .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
                      .annotate({ description: 'The page number of the current results.' }),
                    page_size: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(300))
                      .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
                      .annotate({
                        description: 'The number of records returned within a single API call.',
                      }),
                    total_records: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The total number of all the records available across pages.',
                      }),
                    ),
                  }).annotate({ description: 'List of a Role Members' }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    members: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          department: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Member Department' }),
                          ),
                          email: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Member Email' }),
                          ),
                          first_name: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Member First Name' }),
                          ),
                          id: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Member ID' }),
                          ),
                          last_name: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Member Last Name' }),
                          ),
                          type: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'Member Type',
                            }),
                          ),
                        }),
                      ).annotate({ description: 'List of a Role Members' }),
                    ),
                    next_page_token: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                      }),
                    ),
                    page_count: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The number of pages returned for the request made.',
                      }),
                    ),
                    page_number: Schema.Number.check(Schema.isInt())
                      .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
                      .annotate({ description: 'The page number of the current results.' }),
                    page_size: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(300))
                      .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
                      .annotate({
                        description: 'The number of records returned within a single API call.',
                      }),
                    total_records: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The total number of all the records available across pages.',
                      }),
                    ),
                  }).annotate({ description: 'List of a Role Members' }),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ roleId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page_count: Schema.optionalKey(Schema.String),
          page_number: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          next_page_token: Schema.optionalKey(Schema.String),
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isLessThanOrEqualTo(300))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(30))),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    add_at: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({
                        description: 'Date and time at which the members are assigned to the role.',
                      }),
                    ),
                    ids: Schema.optionalKey(Schema.String.annotate({ description: 'User ID' })),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    add_at: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({
                        description: 'Date and time at which the members are assigned to the role.',
                      }),
                    ),
                    ids: Schema.optionalKey(Schema.String.annotate({ description: 'User ID' })),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ roleId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          members: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                email: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                  ).annotate({
                    description:
                      'Email address of the user to whom you would like to assign the role. Provide either the userId in the ID field or the email address in the email field. If both fields are provided, only userId is used.',
                  }),
                ),
                id: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'User ID of the user to whom you would like to assign the role. ',
                  }),
                ),
              }),
            )
              .check(Schema.isMaxLength(30))
              .annotate({
                description:
                  'Array of userId/user email of users to whom you would like to assign this role. Upto 30 users can be assigned a role at once.',
              }),
          ),
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          members: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Struct({
                    email: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                      ).annotate({
                        description:
                          'Email address of the user to whom you would like to assign the role. Provide either the userId in the ID field or the email address in the email field. If both fields are provided, only userId is used.',
                      }),
                    ),
                    id: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'User ID of the user to whom you would like to assign the role. ',
                      }),
                    ),
                  }),
                ).check(Schema.isMaxLength(30)),
              ),
            ).annotate({
              description:
                'Array of userId/user email of users to whom you would like to assign this role. Upto 30 users can be assigned a role at once.',
            }),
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
      Schema.toStandardSchemaV1(Schema.Struct({ roleId: Schema.String, memberId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
