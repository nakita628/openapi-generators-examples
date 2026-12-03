import { t, type UnwrapSchema } from 'elysia'

export const ApiModel = {
  getPermissionsListAllQuery: t.Object({ updatedSince: t.Optional(t.String()) }),
  getPermissionsListAllHeaders: t.Object({ 'x-user-id': t.String(), 'x-auth-token': t.String() }),
  getPermissionsListAllResponse200: t.Object({
    update: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          _updatedAt: t.Optional(t.String()),
          roles: t.Optional(t.Array(t.String())),
        }),
      ),
    ),
    remove: t.Optional(t.Array(t.Object({}))),
    success: t.Optional(t.Boolean()),
  }),
  getPermissionsListAllResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1PermissionsUpdateHeaders: t.Object({
    'x-user-id': t.String(),
    'x-auth-token': t.String(),
  }),
  postApiV1PermissionsUpdateBody: t.Object({
    permissions: t.Array(
      t.Object({
        _id: t.Optional(
          t.String({ example: 'access-permissions', description: 'Enter the permission ID.' }),
        ),
        roles: t.Optional(
          t.Array(
            t.String({
              example: 'admin',
              description:
                "For default Rocket.Chat roles, you can enter the role names such as `admin`, `user`, `owner`, etc. If you are updating the permissions for a custom role, enter the custom role ID instead of the role name. Use the <a href='https://developer.rocket.chat/apidocs/get-roles' target='_blank'>Get Roles</a> endpoint to get the list of roles with IDs in your workspace.",
            }),
          ),
        ),
      }),
      { description: 'The array of roles to overwrite.' },
    ),
  }),
  postApiV1PermissionsUpdateResponse200: t.Object({
    permissions: t.Optional(
      t.Array(t.Object({ _id: t.Optional(t.String()), roles: t.Optional(t.Array(t.String())) })),
    ),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1PermissionsUpdateResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1PermissionsUpdateResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1PermissionsAddRoleHeaders: t.Object({
    'x-user-id': t.String(),
    'x-auth-token': t.String(),
  }),
  postApiV1PermissionsAddRoleBody: t.Object({
    permissionId: t.String({ example: 'create-team-channel', description: 'The permission ID.' }),
    role: t.String({
      example: 'user',
      description:
        'The role to grant the permission to. For default Rocket.Chat roles, enter the role name, such as `admin` or `user`. For custom roles, enter the role ID.',
    }),
  }),
  postApiV1PermissionsAddRoleResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1PermissionsAddRoleResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
    details: t.Optional(
      t.Object({ method: t.Optional(t.String()), action: t.Optional(t.String()) }),
    ),
  }),
  postApiV1PermissionsAddRoleResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1PermissionsAddRoleResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1PermissionsRemoveRoleHeaders: t.Object({
    'x-user-id': t.String(),
    'x-auth-token': t.String(),
  }),
  postApiV1PermissionsRemoveRoleBody: t.Object({
    permissionId: t.String({ example: 'create-team-channel', description: 'The permission ID.' }),
    role: t.String({
      example: 'user',
      description:
        'The role to revoke the permission from. For default Rocket.Chat roles, enter the role name, such as `admin` or `user`. For custom roles, enter the role ID.',
    }),
  }),
  postApiV1PermissionsRemoveRoleResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1PermissionsRemoveRoleResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
    details: t.Optional(t.Object({ method: t.Optional(t.String()) })),
  }),
  postApiV1PermissionsRemoveRoleResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1PermissionsRemoveRoleResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1RolesCreateHeaders: t.Object({ 'x-user-id': t.String(), 'x-auth-token': t.String() }),
  postApiV1RolesCreateBody: t.Object({
    name: t.String({ example: 'newRole', description: "Enter the new role's name." }),
    scope: t.Optional(
      t.String({
        example: 'Subscriptions',
        description:
          "The new role's scope. The scope can either be Users (user level) or Subscriptions (room level). The default value is `Users`.",
      }),
    ),
    description: t.Optional(
      t.String({
        example: 'Role description',
        description: 'Enter a description for the new role.',
      }),
    ),
    mandatory2fa: t.Optional(
      t.Boolean({
        description:
          'Whether the role should have a mandatory 2FA. The default value is `false`. If set to true, users assigned to this role are prompted to enter a 2FA code for certain activities.',
        default: false,
      }),
    ),
  }),
  postApiV1RolesCreateResponse200: t.Object({
    role: t.Optional(
      t.Object({
        _id: t.Optional(t.String()),
        name: t.Optional(t.String()),
        scope: t.Optional(t.String()),
        description: t.Optional(t.String()),
        protected: t.Optional(t.Boolean()),
        mandatory2fa: t.Optional(t.Boolean()),
        _updatedAt: t.Optional(t.String()),
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1RolesCreateResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1RolesCreateResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1RolesUpdateHeaders: t.Object({ 'x-user-id': t.String(), 'x-auth-token': t.String() }),
  postApiV1RolesUpdateBody: t.Object({
    roleId: t.String({
      example: '646c431fa8c3a3ba32d0e1c4',
      description: 'The role ID that you want to update.',
    }),
    name: t.String({ example: 'newRole', description: 'The updated name of the role.' }),
    scope: t.Optional(
      t.String({
        example: 'Subscriptions',
        description:
          'The updated  scope of the role. The scope can either be Users (user level) or Subscriptions (room level). The default value is `Users`.',
      }),
    ),
    description: t.Optional(
      t.String({ example: 'Role description', description: 'Updated description for the role.' }),
    ),
    mandatory2fa: t.Optional(
      t.Boolean({
        description:
          'Whether the role should have a mandatory 2FA. The default value is `false`. If set to true, users assigned to this role are prompted to enter a 2FA code for certain activities.',
        default: false,
      }),
    ),
  }),
  postApiV1RolesUpdateResponse200: t.Object({
    role: t.Optional(
      t.Object({
        _id: t.Optional(t.String()),
        name: t.Optional(t.String()),
        scope: t.Optional(t.String()),
        description: t.Optional(t.String()),
        protected: t.Optional(t.Boolean()),
        mandatory2fa: t.Optional(t.Boolean()),
        _updatedAt: t.Optional(t.String()),
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1RolesUpdateResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1RolesUpdateResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1RolesAddUserToRoleHeaders: t.Object({
    'x-user-id': t.String(),
    'x-auth-token': t.String(),
  }),
  postApiV1RolesAddUserToRoleBody: t.Object({
    roleId: t.Optional(
      t.String({ example: '6579adcf2dd9f9d9514f6', description: 'The ID of an existing role.' }),
    ),
    username: t.String({ example: 'test.fun', description: 'The user name.' }),
    roomId: t.Optional(
      t.String({
        example: '4adb09baa5ad42',
        description:
          'The ID of the room where the user should be assigned a role, if it is a room role.',
      }),
    ),
  }),
  postApiV1RolesAddUserToRoleResponse200: t.Object({
    role: t.Optional(
      t.Object({
        _id: t.Optional(t.String()),
        scope: t.Optional(t.String()),
        description: t.Optional(t.String()),
        mandatory2fa: t.Optional(t.Boolean()),
        name: t.Optional(t.String()),
        protected: t.Optional(t.Boolean()),
        _updatedAt: t.Optional(t.String()),
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1RolesAddUserToRoleResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1RolesAddUserToRoleResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1RolesGetUsersInRoleQuery: t.Object({
    role: t.String({ example: '653ec9873c7460e18e6f' }),
    roomId: t.Optional(t.String()),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getApiV1RolesGetUsersInRoleHeaders: t.Object({
    'x-user-id': t.String(),
    'x-auth-token': t.String(),
  }),
  getApiV1RolesGetUsersInRoleResponse200: t.Object({
    users: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          username: t.Optional(t.String()),
          type: t.Optional(t.String()),
          status: t.Optional(t.String()),
          active: t.Optional(t.Boolean()),
          name: t.Optional(t.String()),
        }),
      ),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1RolesGetUsersInRoleResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1RolesGetUsersInRoleResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1RolesListHeaders: t.Object({ 'x-user-id': t.String(), 'x-auth-token': t.String() }),
  getApiV1RolesListResponse200: t.Object({
    roles: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          description: t.Optional(t.String()),
          mandatory2fa: t.Optional(t.Boolean()),
          protected: t.Optional(t.Boolean()),
          scope: t.Optional(t.String()),
          name: t.Optional(t.String()),
        }),
      ),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1RolesListResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1RolesSyncQuery: t.Object({ updatedSince: t.Optional(t.Date()) }),
  getApiV1RolesSyncHeaders: t.Object({ 'x-user-id': t.String(), 'x-auth-token': t.String() }),
  getApiV1RolesSyncResponse200: t.Object({
    roles: t.Optional(
      t.Object({
        update: t.Optional(
          t.Array(
            t.Object({
              _id: t.Optional(
                t.String({
                  description:
                    'The role ID. For default roles, this is the same as the role name. For custom roles, this is a generated ID.',
                }),
              ),
              name: t.Optional(t.String({ description: 'The role name.' })),
              scope: t.Optional(
                t.UnionEnum(['Users', 'Subscriptions'], {
                  description:
                    'Whether the role applies to the whole workspace (`Users`) or to rooms (`Subscriptions`).',
                  default: undefined,
                }),
              ),
              description: t.Optional(
                t.String({ description: 'The role description. Can be an empty string.' }),
              ),
              mandatory2fa: t.Optional(
                t.Boolean({
                  description:
                    'Whether users with this role must use two-factor authentication. This field is optional and can be missing from older roles.',
                }),
              ),
              protected: t.Optional(
                t.Boolean({
                  description:
                    "Whether the role is a protected default role that can't be deleted.",
                }),
              ),
              _updatedAt: t.Optional(
                t.Date({ description: 'The date the role was last updated.' }),
              ),
            }),
            { description: 'Roles created or updated at or after the `updatedSince` date.' },
          ),
        ),
        remove: t.Optional(
          t.Array(
            t.Object({
              _id: t.Optional(t.String({ description: 'The role ID.' })),
              name: t.Optional(t.String({ description: 'The role name.' })),
              scope: t.Optional(t.UnionEnum(['Users', 'Subscriptions'], { default: undefined })),
              description: t.Optional(t.String()),
              mandatory2fa: t.Optional(t.Boolean()),
              protected: t.Optional(t.Boolean()),
              __collection__: t.Optional(
                t.String({
                  description: 'The collection the role was deleted from. Always `roles`.',
                }),
              ),
              _deletedAt: t.Optional(t.Date({ description: 'The date the role was deleted.' })),
              _updatedAt: t.Optional(
                t.Date({
                  description: 'The date the role was last updated before it was deleted.',
                }),
              ),
            }),
            { description: 'Roles deleted after the `updatedSince` date.' },
          ),
        ),
      }),
    ),
    success: t.Optional(t.Literal(true)),
  }),
  getApiV1RolesSyncResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1RolesSyncResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1RolesDeleteHeaders: t.Object({ 'x-user-id': t.String(), 'x-auth-token': t.String() }),
  postApiV1RolesDeleteBody: t.Object({
    roleId: t.String({
      example: '6579adcf2dd9f9d9514f6',
      description: 'The ID of an existing role.',
    }),
  }),
  postApiV1RolesDeleteResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1RolesDeleteResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1RolesDeleteResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1RolesRemoveUserFromRoleHeaders: t.Object({
    'x-user-id': t.String(),
    'x-auth-token': t.String(),
  }),
  postApiV1RolesRemoveUserFromRoleBody: t.Object({
    roleId: t.String({
      example: '6579adcf2dd9f9d9514f6',
      description: 'The ID of an existing role.',
    }),
    username: t.String({
      example: 'user08',
      description: 'The username for which you want to remove the role.',
    }),
    scope: t.Optional(
      t.String({
        description:
          'Optionally, you can also provide the role scope. The options are `Users` and `Subscriptions`.',
      }),
    ),
  }),
  postApiV1RolesRemoveUserFromRoleResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1RolesRemoveUserFromRoleResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1RolesRemoveUserFromRoleResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1RolesGetUsersInPublicRolesHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1RolesGetUsersInPublicRolesResponse200: t.Object({
    users: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          username: t.Optional(t.String()),
          roles: t.Optional(t.Array(t.String())),
        }),
      ),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1RolesGetUsersInPublicRolesResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1UsersCreateHeaders: t.Object({ 'x-user-id': t.String(), 'x-auth-token': t.String() }),
  postApiV1UsersCreateBody: t.Object({
    name: t.String({ example: 'Test User', description: 'The display name of the user.' }),
    email: t.String({ example: 'email@user.tld1', description: 'The email address for the user.' }),
    password: t.String({ example: 'anypassyouwant', description: 'The password for the user.' }),
    username: t.String({ example: 'uniqueusername1', description: 'The username for the user.' }),
    active: t.Optional(
      t.Boolean({
        example: true,
        description:
          "Set the users' active status.  If the user is deactivated, they can not login. By default, the user is active.",
        default: true,
      }),
    ),
    nickname: t.Optional(
      t.String({ example: 'testusername', description: 'The nickname for the user. ' }),
    ),
    bio: t.Optional(
      t.String({ example: 'All about the user', description: 'The bio for the user.' }),
    ),
    joinDefaultChannels: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Select whether users should automatically join default channels once they are created. By default, it is set to `true`.',
        default: true,
      }),
    ),
    statusText: t.Optional(
      t.String({ example: 'On a vacation', description: 'The status text of the user.' }),
    ),
    roles: t.Optional(
      t.Array(t.String({ example: 'bot' }), {
        description:
          'The roles to be assigned to this user. If it is not specified, the `user` role is assigned by default.\n**Note:**\n* For default roles, the role name and ID are the same. For custom roles, the name and ID are different. \n* If you are setting a custom role for a user, make sure to enter the custom role ID, and not the role name.\nRefer to [Roles](https://docs.rocket.chat/use-rocket.chat/workspace-administration/permissions#roles) for more information.',
      }),
    ),
    requirePasswordChange: t.Optional(
      t.Boolean({
        example: false,
        description:
          'Should the user be required to change their password when they login? It is set to `false` by default',
        default: false,
      }),
    ),
    setRandomPassword: t.Optional(
      t.Boolean({
        example: false,
        description:
          'Should the user be assigned a random password once they are created? It is set to `false` by defualt.',
        default: false,
      }),
    ),
    sendWelcomeEmail: t.Optional(
      t.Boolean({
        example: false,
        description: 'Should the user get a welcome email? It is set to `true` by default.',
        default: false,
      }),
    ),
    sipExtension: t.Optional(
      t.String({ description: "The user's SIP extension (formerly `freeSwitchExtension`)." }),
    ),
    phones: t.Optional(
      t.Array(
        t.Object({
          number: t.String({ description: 'The phone number. Spaces are removed.' }),
          label: t.Optional(
            t.String({ maxLength: 50, description: 'A label for the number, for example `Work`.' }),
          ),
        }),
        {
          maxItems: 10,
          description: "The user's phone numbers. Up to 10 numbers, each with an optional label.",
        },
      ),
    ),
    verified: t.Optional(
      t.Boolean({
        example: false,
        description:
          "Should the user's email address be verified when created? It is set to `false` by default.",
        default: false,
      }),
    ),
    customFields: t.Optional(
      t.Object(
        {},
        {
          example: { clearance: 'High', team: 'Queen' },
          description:
            'A valid JSON object of key-value pairs consisting of additional fields to be\nadded during user registration. By default, the value is `undefined`.\nTo save custom fields, you must first define them in the [workspace admin settings](https://docs.rocket.chat/use-rocket.chat/workspace-administration/settings/accounts/custom-fields).\nFor information on how to view the custom fields, see the [Get Users List](https://developer.rocket.chat/reference/api/rest-api/endpoints/user-management/users-endpoints/get-users-list) endpoint.',
        },
      ),
    ),
  }),
  postApiV1UsersCreateResponse200: t.Object({
    user: t.Optional(
      t.Object({
        _id: t.Optional(t.String()),
        createdAt: t.Optional(t.String()),
        username: t.Optional(t.String()),
        emails: t.Optional(
          t.Array(t.Object({ address: t.Optional(t.String()), verified: t.Optional(t.Boolean()) })),
        ),
        type: t.Optional(t.String()),
        roles: t.Optional(t.Array(t.String())),
        status: t.Optional(t.String()),
        active: t.Optional(t.Boolean()),
        _updatedAt: t.Optional(t.String()),
        bio: t.Optional(t.String()),
        name: t.Optional(t.String()),
        nickname: t.Optional(t.String()),
        requirePasswordChange: t.Optional(t.Boolean()),
        settings: t.Optional(t.Object({})),
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1UsersCreateResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
    details: t.Optional(
      t.Object({ method: t.Optional(t.String()), action: t.Optional(t.String()) }),
    ),
  }),
  postApiV1UsersCreateResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1UsersRegisterBody: t.Object({
    username: t.String({ example: 'rogersmith', description: 'The username for the user.' }),
    email: t.String({ example: 'roger@example.com', description: 'The email for the user.' }),
    pass: t.String({ example: 'passw0rd', description: 'The password for the user.' }),
    name: t.String({
      example: 'Roger Smith',
      description:
        'The name of the user. \nThe value can be an empty string if `Require Name For Signup` is disabled in [account registration](https://docs.rocket.chat/use-rocket.chat/workspace-administration/settings/accounts#registration).',
    }),
    secretURL: t.Optional(
      t.String({
        example: 'Jjwjg6gouWLXhMGKW',
        description:
          'You may have been provided with a secret URL. It includes a string appended to the registration URL. For example, `https://workspacedomain.com/register/my-secret-code`. For this parameter, enter the additional string at the end of the URL.',
      }),
    ),
  }),
  postApiV1UsersRegisterResponse200: t.Object({
    user: t.Optional(
      t.Object({
        _id: t.Optional(t.String()),
        type: t.Optional(t.String()),
        status: t.Optional(t.String()),
        active: t.Optional(t.Boolean()),
        name: t.Optional(t.String()),
        utcOffset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        username: t.Optional(t.String()),
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1UsersRegisterResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1UsersUpdateHeaders: t.Object({
    'x-user-id': t.String(),
    'x-auth-token': t.String(),
    'x-2fa-code': t.String(),
    'x-2fa-method': t.String(),
  }),
  postApiV1UsersUpdateBody: t.Object({
    userId: t.String({
      example: 'PMGoujw82oETsaw9828rQh2oXM',
      description: 'The user ID to update. This value must not be empty.',
    }),
    data: t.Object(
      {
        name: t.Optional(
          t.String({ example: 'Agent 2 Updated', description: 'The name of the user.' }),
        ),
        email: t.Optional(
          t.String({ example: 'agent2@agent.com', description: 'The email ID of the user.' }),
        ),
        password: t.Optional(
          t.String({ example: 'passw0rd', description: 'The password for the user.' }),
        ),
        username: t.Optional(
          t.String({ example: 'example', description: 'The username for the user.' }),
        ),
        active: t.Optional(
          t.Boolean({
            description:
              'Whether the user is active, which determines if they can log in. Setting this to `false` deactivates the user. If the user is the last owner of any room, or the only member of a private room, the request fails with `user-last-owner` unless `confirmRelinquish` is also `true`. See `confirmRelinquish`.',
            default: true,
          }),
        ),
        roles: t.Optional(
          t.Array(t.String(), { description: 'The roles the user has been assigned.' }),
        ),
        requirePasswordChange: t.Optional(
          t.Boolean({
            description:
              'Whether the user should be required to change their password when they login.',
            default: false,
          }),
        ),
        sendWelcomeEmail: t.Optional(
          t.Boolean({
            description: 'Whether the user should get a welcome email.',
            default: false,
          }),
        ),
        sipExtension: t.Optional(
          t.String({ description: "The user's SIP extension (formerly `freeSwitchExtension`)." }),
        ),
        phones: t.Optional(
          t.Array(
            t.Object({
              number: t.String({ description: 'The phone number. Spaces are removed.' }),
              label: t.Optional(
                t.String({
                  maxLength: 50,
                  description: 'A label for the number, for example `Work`.',
                }),
              ),
            }),
            {
              maxItems: 10,
              description:
                "The user's phone numbers. Up to 10 numbers, each with an optional label.",
            },
          ),
        ),
        verified: t.Optional(
          t.Boolean({
            description: "Whether the user's email address should be verified.",
            default: true,
          }),
        ),
        customFields: t.Optional(
          t.Object(
            {},
            {
              example: { clearance: 'High', team: 'Queen' },
              description:
                'Any custom fields the user should have on their account.\nTo save custom fields, you must first define the custom fields in the admin panel (Manage > Workspace > Settings > Accounts > Registration > Custom Fields). For details on how to configure this field, see [Custom Fields](https://docs.rocket.chat/use-rocket.chat/workspace-administration/settings/accounts/custom-fields).\nFor information on how to view the custom fields, see the [Get Users List](https://developer.rocket.chat/reference/api/rest-api/endpoints/user-management/users-endpoints/get-users-list) endpoint.',
            },
          ),
        ),
      },
      {
        description:
          'The object that includes the user information to update with the following parameters. Note: If you provide an empty object, the user details are returned.',
      },
    ),
    confirmRelinquish: t.Optional(
      t.Boolean({
        description:
          "Top-level body parameter (not inside `data`). Only used when `data.active` is `false`. Set to `true` to deactivate the user even if they are the last owner of a room, or the only member of a private room.\nIf the room has other active members, the member who joined earliest becomes the new owner. If the user is the only member of a private room, or no other active member can take ownership, that room is deleted, together with every discussion that belongs to it. Public channels are not deleted.\nIf omitted or `false` and the user is the last owner of any room, the request fails with `user-last-owner` and the user's active status is not changed.",
        default: false,
      }),
    ),
  }),
  postApiV1UsersUpdateResponse200: t.Object({
    user: t.Optional(
      t.Object({
        _id: t.Optional(t.String()),
        createdAt: t.Optional(t.String()),
        username: t.Optional(t.String()),
        emails: t.Optional(
          t.Array(t.Object({ address: t.Optional(t.String()), verified: t.Optional(t.Boolean()) })),
        ),
        type: t.Optional(t.String()),
        roles: t.Optional(t.Array(t.String())),
        status: t.Optional(t.String()),
        active: t.Optional(t.Boolean()),
        inactiveReason: t.Optional(t.String()),
        name: t.Optional(t.String()),
        _updatedAt: t.Optional(t.String()),
        __rooms: t.Optional(t.Array(t.String())),
        requirePasswordChange: t.Optional(t.Boolean()),
        settings: t.Optional(t.Object({})),
        statusText: t.Optional(t.String()),
        livechatStatusSystemModified: t.Optional(t.Boolean()),
        statusLivechat: t.Optional(t.String()),
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1UsersUpdateResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
    details: t.Optional(
      t.Object({
        method: t.Optional(t.String()),
        action: t.Optional(t.String()),
        shouldBeRemoved: t.Optional(t.Array(t.String())),
        shouldChangeOwner: t.Optional(t.Array(t.String())),
      }),
    ),
  }),
  postApiV1UsersUpdateResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1UsersUpdateOwnBasicInfoHeaders: t.Object({
    'x-user-id': t.String(),
    'x-auth-token': t.String(),
    'x-2fa-code': t.Optional(t.String()),
    'x-2fa-method': t.Optional(t.String()),
  }),
  postApiV1UsersUpdateOwnBasicInfoBody: t.Object({
    data: t.Object(
      {
        email: t.Optional(
          t.String({ example: 'example@example.com', description: 'Email ID of the user.' }),
        ),
        newPassword: t.Optional(
          t.String({
            maxLength: 256,
            example: 'passw0rd',
            description: 'The new password of the user. Up to 256 characters.',
          }),
        ),
        currentPassword: t.Optional(
          t.String({
            example: '5994471abb01112afcc18159f6cc74b4f511b99806da59b3caf5a9c173cacfc5',
            description: 'The password for the user encrypted in SHA256.',
          }),
        ),
        nickname: t.Optional(
          t.String({ example: 'cake', description: 'The nickname of the user.' }),
        ),
        bio: t.Optional(t.String({ example: 'Engineer', description: 'The bio of the user.' })),
        username: t.Optional(
          t.String({ example: 'example', description: 'The username of the user.' }),
        ),
        name: t.Optional(t.String({ example: 'Example User', description: 'Name of the user.' })),
        statusType: t.Optional(
          t.String({
            example: 'offline',
            description:
              'The status type of the user. It can be `online`, `busy`, `away`, or `offline`.',
          }),
        ),
        statusText: t.Optional(
          t.String({ example: 'On a vacation', description: 'The status text of the user.' }),
        ),
        phones: t.Optional(
          t.Array(
            t.Object({
              number: t.String({ description: 'The phone number. Spaces are removed.' }),
              label: t.Optional(
                t.String({
                  maxLength: 50,
                  description: 'A label for the number, for example `Work`.',
                }),
              ),
            }),
            {
              maxItems: 10,
              description:
                "The user's phone numbers. Up to 10 numbers, each with an optional label.",
            },
          ),
        ),
      },
      {
        description:
          'An object of user data to be updated with the following parameters. If you enter an empty string, the user details are returned.',
      },
    ),
    customFields: t.Optional(
      t.Object(
        {},
        {
          description:
            'Any custom fields the user should have on their account. You must define the custom fields in the workspace settings.',
        },
      ),
    ),
  }),
  postApiV1UsersUpdateOwnBasicInfoResponse200: t.Object({
    user: t.Optional(
      t.Object({
        _id: t.Optional(t.String()),
        createdAt: t.Optional(t.String()),
        services: t.Optional(
          t.Object({
            password: t.Optional(t.Object({ bcrypt: t.Optional(t.String()) })),
            email2fa: t.Optional(
              t.Object({ enabled: t.Optional(t.Boolean()), changedAt: t.Optional(t.String()) }),
            ),
            resume: t.Optional(
              t.Object({
                loginTokens: t.Optional(
                  t.Array(
                    t.Object({
                      when: t.Optional(t.String()),
                      hashedToken: t.Optional(t.String()),
                      twoFactorAuthorizedHash: t.Optional(t.String()),
                      twoFactorAuthorizedUntil: t.Optional(t.String()),
                    }),
                  ),
                ),
              }),
            ),
            email: t.Optional(
              t.Object({
                verificationTokens: t.Optional(
                  t.Array(
                    t.Object({
                      token: t.Optional(t.String()),
                      address: t.Optional(t.String()),
                      when: t.Optional(t.String()),
                    }),
                  ),
                ),
              }),
            ),
            totp: t.Optional(t.Object({ enabled: t.Optional(t.Boolean()) })),
            passwordHistory: t.Optional(t.Array(t.String())),
          }),
        ),
        username: t.Optional(t.String()),
        emails: t.Optional(
          t.Array(t.Object({ address: t.Optional(t.String()), verified: t.Optional(t.Boolean()) })),
        ),
        type: t.Optional(t.String()),
        status: t.Optional(t.String()),
        active: t.Optional(t.Boolean()),
        _updatedAt: t.Optional(t.String()),
        __rooms: t.Optional(t.Array(t.String())),
        roles: t.Optional(t.Array(t.String())),
        name: t.Optional(t.String()),
        settings: t.Optional(
          t.Object({
            preferences: t.Optional(t.Object({ themeAppearence: t.Optional(t.String()) })),
            profile: t.Optional(t.Object({})),
          }),
        ),
        lastLogin: t.Optional(t.String()),
        statusConnection: t.Optional(t.String()),
        utcOffset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        banners: t.Optional(
          t.Object({
            'versionUpdate-6_0_0': t.Optional(
              t.Object({
                id: t.Optional(t.String()),
                priority: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                title: t.Optional(t.String()),
                text: t.Optional(t.String()),
                textArguments: t.Optional(t.Array(t.String())),
                link: t.Optional(t.String()),
                modifiers: t.Optional(t.Array(t.Object({}))),
                read: t.Optional(t.Boolean()),
              }),
            ),
            'versionUpdate-6_2_8': t.Optional(
              t.Object({
                id: t.Optional(t.String()),
                priority: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                title: t.Optional(t.String()),
                text: t.Optional(t.String()),
                textArguments: t.Optional(t.Array(t.String())),
                link: t.Optional(t.String()),
                modifiers: t.Optional(t.Array(t.Object({}))),
              }),
            ),
          }),
        ),
        statusDefault: t.Optional(t.String()),
        statusText: t.Optional(t.String()),
        operator: t.Optional(t.Boolean()),
        livechatStatusSystemModified: t.Optional(t.Boolean()),
        statusLivechat: t.Optional(t.String()),
        livechatCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        livechat: t.Optional(t.Object({ maxNumberSimultaneousChat: t.Optional(t.String()) })),
        bio: t.Optional(t.String()),
        nickname: t.Optional(t.String()),
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1UsersUpdateOwnBasicInfoResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1UsersUpdateOwnBasicInfoResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1UsersInfoQuery: t.Object({
    userId: t.Optional(t.String()),
    username: t.Optional(t.String()),
    importId: t.Optional(t.String()),
    includeUserRooms: t.Optional(t.String()),
    email: t.Optional(t.String()),
    sipExtension: t.Optional(t.String()),
  }),
  getApiV1UsersInfoHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  getApiV1UsersInfoResponse200: t.Object({
    user: t.Optional(
      t.Object({
        _id: t.Optional(t.String()),
        createdAt: t.Optional(t.String()),
        username: t.Optional(t.String()),
        emails: t.Optional(
          t.Array(t.Object({ address: t.Optional(t.String()), verified: t.Optional(t.Boolean()) })),
        ),
        type: t.Optional(t.String()),
        status: t.Optional(t.String()),
        active: t.Optional(t.Boolean()),
        roles: t.Optional(t.Array(t.String())),
        name: t.Optional(t.String()),
        requirePasswordChange: t.Optional(t.Boolean()),
        lastLogin: t.Optional(t.String()),
        statusConnection: t.Optional(t.String()),
        utcOffset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        sipExtension: t.Optional(
          t.String({ description: "The user's SIP extension (formerly `freeSwitchExtension`)." }),
        ),
        phones: t.Optional(
          t.Array(
            t.Object({
              number: t.String({ description: 'The phone number. Spaces are removed.' }),
              label: t.Optional(
                t.String({
                  maxLength: 50,
                  description: 'A label for the number, for example `Work`.',
                }),
              ),
            }),
            {
              maxItems: 10,
              description:
                "The user's phone numbers. Up to 10 numbers, each with an optional label. Phones are returned only when the caller can see the user's full profile, for example their own user.",
            },
          ),
        ),
        canViewAllInfo: t.Optional(t.Boolean()),
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1UsersInfoResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1UsersInfoResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1UsersListQuery: t.Object({
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    sort: t.Optional(t.String()),
    email: t.Optional(t.Union([t.String({ minLength: 1 }), t.Null()])),
    username: t.Optional(t.Union([t.String({ minLength: 1 }), t.Null()])),
    customFields: t.Optional(t.Record(t.String(), t.String())),
    includeCustomFields: t.Optional(t.Boolean()),
  }),
  getApiV1UsersListHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  getApiV1UsersListResponse200: t.Object({
    users: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          username: t.Optional(t.String()),
          emails: t.Optional(
            t.Array(
              t.Object({ address: t.Optional(t.String()), verified: t.Optional(t.Boolean()) }),
            ),
          ),
          type: t.Optional(t.String()),
          status: t.Optional(t.String()),
          active: t.Optional(t.Boolean()),
          roles: t.Optional(t.Array(t.String())),
          name: t.Optional(t.String()),
          lastLogin: t.Optional(
            t.String({ description: 'Returned only for users who have logged in.' }),
          ),
          nameInsensitive: t.Optional(t.String()),
          avatarETag: t.Optional(t.String()),
          customFields: t.Optional(
            t.Object(
              {},
              {
                description:
                  'Returned only when `includeCustomFields` is `true` and the user has custom fields.',
              },
            ),
          ),
        }),
      ),
    ),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1UsersListResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1UsersListResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1UsersListResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1UsersSetAvatarHeaders: t.Object({ 'x-user-id': t.String(), 'x-auth-token': t.String() }),
  postApiV1UsersSetAvatarBody: t.Object({
    avatarUrl: t.String({
      example: 'http://domain.tld/to/my/own/avatar.jpg',
      description: 'Enter the image URL you want to set as the user avatar.',
    }),
    userId: t.Optional(
      t.String({
        description:
          'The ID or username of the user. If not provided, the avatar of the user who is sending the request is updated. Alternatively, you can enter the `username` parameter.',
      }),
    ),
  }),
  postApiV1UsersSetAvatarResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1UsersSetAvatarResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1UsersSetAvatarResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1UsersGetAvatarQuery: t.Object({ userId: t.String() }),
  getApiV1UsersGetAvatarHeaders: t.Object({ 'x-user-id': t.String(), 'x-auth-token': t.String() }),
  getApiV1UsersGetAvatarResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1UsersResetAvatarHeaders: t.Object({
    'x-user-id': t.String(),
    'x-auth-token': t.String(),
  }),
  postApiV1UsersResetAvatarBody: t.Object({
    userId: t.String({
      example: 'BsNr28znDkG8aeo7W',
      description: 'The user ID. Alternatively, you can enter the `username` parameter.',
    }),
  }),
  postApiV1UsersResetAvatarResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1UsersResetAvatarResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1UsersResetAvatarResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1UsersResetAvatarResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1UsersSetStatusHeaders: t.Object({ 'x-user-id': t.String(), 'x-auth-token': t.String() }),
  postApiV1UsersSetStatusBody: t.Object({
    message: t.Optional(
      t.String({
        example: 'My status update',
        description:
          "The user's status message. At least one of the `message` or `status` parameters is required.",
      }),
    ),
    status: t.Optional(
      t.String({
        example: 'online',
        description:
          "The user's status like `online`, `away`, `busy`, or `offline`. At least one of the `message` or `status` parameters is required.",
      }),
    ),
    expiresAt: t.Optional(
      t.String({
        example: '2026-06-22T18:00:00.000Z',
        description:
          "Date as an ISO 8601 string. Sets an expiration time for the status. When this time passes, the presence engine restores the user's previous status. Must be a future date. Omit this parameter to keep the status until it is changed again.",
      }),
    ),
    userId: t.Optional(
      t.String({
        example: 'zXuq7SvPKYbzYmfpo',
        description:
          "The user ID for which you want to set the status. You don't need to add this if you are setting the status for yourself. Alternatively, you can use the `username` parameter and enter the username for which you want to set the status.",
      }),
    ),
  }),
  postApiV1UsersSetStatusResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1UsersSetStatusResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1UsersSetStatusResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1UsersGetStatusQuery: t.Object({ userId: t.Optional(t.String()) }),
  getApiV1UsersGetStatusResponse200: t.Object({
    _id: t.Optional(t.String({ description: 'The user ID.' })),
    connectionStatus: t.Optional(
      t.String({
        description:
          "The connection status. Returned when requesting the authenticated user's own status.",
      }),
    ),
    status: t.Optional(t.String()),
    statusSource: t.Optional(
      t.String({
        description:
          'The claim that set the current status. One of `internal`, `manual`, or `external`. Omitted when the user has no recorded status source.',
      }),
    ),
    statusExpiresAt: t.Optional(
      t.String({
        description:
          'Date as an ISO 8601 string indicating when the current status expires. Omitted when the status has no expiration.',
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1UsersGetStatusResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1UsersSetActiveStatusHeaders: t.Object({
    'x-user-id': t.String(),
    'x-auth-token': t.String(),
  }),
  postApiV1UsersSetActiveStatusBody: t.Object({
    activeStatus: t.Boolean({ description: 'The value of the active status.', default: true }),
    userId: t.String({
      example: '5HmCfpoB7jp2uibTC',
      description: 'The user ID whose status value is to be changed.',
    }),
    confirmRelinquish: t.Optional(
      t.Boolean({
        description:
          'Only used when `activeStatus` is `false`. Set to `true` to deactivate the user even if they are the last owner of a room, or the only member of a private room. If omitted or `false` and the user is the last owner of any room, the request fails with `user-last-owner`.',
        default: false,
      }),
    ),
  }),
  postApiV1UsersSetActiveStatusResponse200: t.Object({
    user: t.Optional(t.Object({ _id: t.Optional(t.String()), active: t.Optional(t.Boolean()) })),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1UsersSetActiveStatusResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
    details: t.Optional(
      t.Object({
        shouldBeRemoved: t.Optional(t.Array(t.String())),
        shouldChangeOwner: t.Optional(t.Array(t.String())),
      }),
    ),
  }),
  postApiV1UsersSetActiveStatusResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1UsersDeactivateIdleHeaders: t.Object({
    'x-user-id': t.String(),
    'x-auth-token': t.String(),
  }),
  postApiV1UsersDeactivateIdleBody: t.Object({
    daysIdle: t.Integer({
      maximum: 9007199254740991,
      example: 2,
      description: 'The number of days that the user is idle.',
    }),
    role: t.Optional(
      t.String({ example: 'admin', description: 'The user role.', default: 'user' }),
    ),
  }),
  postApiV1UsersDeactivateIdleResponse200: t.Object({
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1UsersDeactivateIdleResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1UsersDeactivateIdleResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1UsersDeactivateIdleResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1UsersGetPresenceQuery: t.Object({ userId: t.Optional(t.String()) }),
  getApiV1UsersGetPresenceHeaders: t.Object({
    'x-user-id': t.String(),
    'x-auth-token': t.String(),
  }),
  getApiV1UsersGetPresenceResponse200: t.Object({
    presence: t.Optional(t.String()),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1UsersGetPresenceResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1UsersPresenceQuery: t.Object({
    from: t.Optional(t.String()),
    ids: t.Optional(t.String()),
  }),
  getApiV1UsersPresenceHeaders: t.Object({ 'x-user-id': t.String(), 'x-auth-token': t.String() }),
  getApiV1UsersPresenceResponse200: t.Object({
    users: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          name: t.Optional(t.String()),
          username: t.Optional(t.String()),
          status: t.Optional(t.String()),
          utcOffset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          statusText: t.Optional(t.String({ description: "The user's status message." })),
          statusSource: t.Optional(
            t.String({
              description:
                "The claim that set the user's current status. One of `internal`, `manual`, or `external` (priority order: `internal` > `manual` > `external`). Omitted when the user has no recorded status source.",
            }),
          ),
          statusExpiresAt: t.Optional(
            t.String({
              description:
                "Date as an ISO 8601 string indicating when the user's current status expires. Omitted when the status has no expiration.",
            }),
          ),
          avatarETag: t.Optional(t.String()),
        }),
      ),
    ),
    full: t.Optional(t.Boolean()),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1UsersPresenceResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1UsersDeleteHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  postApiV1UsersDeleteBody: t.Object({
    userId: t.String({
      example: 'BsNr28znDkG8aeo7W',
      description:
        'The `userId` of the user. Alternatively, you can use the `username` property and value.',
    }),
    confirmRelinquish: t.Optional(
      t.Boolean({
        description:
          'Deletes the user, even if they are the last owner of a room. By default, it is set to `false`.',
        default: false,
      }),
    ),
  }),
  postApiV1UsersDeleteResponse200: t.Object({
    success: t.Optional(t.Boolean()),
    deletedRooms: t.Optional(
      t.Array(t.Object({}), {
        description: 'The rooms deleted as part of the user deletion process.',
      }),
    ),
  }),
  postApiV1UsersDeleteResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1UsersDeleteResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1UsersDeleteResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1UsersDeleteOwnAccountHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1UsersDeleteOwnAccountBody: t.Object({
    password: t.String({
      example: '8f0e2f76e22b43e2855189877e7dc1e1e7d98c226c95db247cd1d547928334a9',
      description: 'The password of user (encrypted in SHA256).',
    }),
    confirmRelinquish: t.Optional(
      t.Boolean({
        description: 'Deletes own account even if user is the last owner of a room.',
        default: false,
      }),
    ),
  }),
  postApiV1UsersDeleteOwnAccountResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1UsersDeleteOwnAccountResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1UsersDeleteOwnAccountResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1UsersCreateTokenHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1UsersCreateTokenBody: t.Object({
    userId: t.String({
      example: 'BsNr28znDkG8aeo7W',
      description: 'The ID of the user you want to generate a token for.',
    }),
    secret: t.String({
      example: 'pass123',
      description:
        'The secret defined in the `CREATE_TOKENS_FOR_USERS_SECRET` <a href="https://docs.rocket.chat/docs/deployment-environment-variables" target="_blank">environment variable</a>. Without the valid secret, you can\'t access this endpoint.',
    }),
  }),
  postApiV1UsersCreateTokenResponse200: t.Object({
    data: t.Optional(
      t.Object({ userId: t.Optional(t.String()), authToken: t.Optional(t.String()) }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1UsersCreateTokenResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1UsersCreateTokenResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1UsersCreateTokenResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1UsersGetPreferencesHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1UsersGetPreferencesResponse200: t.Object({
    preferences: t.Optional(
      t.Object({
        newRoomNotification: t.Optional(t.String()),
        newMessageNotification: t.Optional(t.String()),
        muteFocusedConversations: t.Optional(t.Boolean()),
        useEmojis: t.Optional(t.Boolean()),
        convertAsciiEmoji: t.Optional(t.Boolean()),
        saveMobileBandwidth: t.Optional(t.Boolean()),
        collapseMediaByDefault: t.Optional(t.Boolean()),
        autoImageLoad: t.Optional(t.Boolean()),
        emailNotificationMode: t.Optional(t.String()),
        roomsListExhibitionMode: t.Optional(t.String()),
        unreadAlert: t.Optional(t.Boolean()),
        notificationsSoundVolume: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        desktopNotifications: t.Optional(t.String()),
        mobileNotifications: t.Optional(t.String()),
        enableAutoAway: t.Optional(t.Boolean()),
        highlights: t.Optional(t.Array(t.Object({}))),
        desktopNotificationDuration: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        viewMode: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        hideUsernames: t.Optional(t.Boolean()),
        hideRoles: t.Optional(t.Boolean()),
        hideAvatars: t.Optional(t.Boolean()),
        hideFlexTab: t.Optional(t.Boolean()),
        sendOnEnter: t.Optional(t.String()),
        roomCounterSidebar: t.Optional(t.Boolean()),
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1UsersGetPreferencesResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1UsersSetPreferencesHeaders: t.Object({
    'x-user-id': t.String(),
    'x-auth-token': t.String(),
  }),
  postApiV1UsersSetPreferencesBody: t.Object({
    userId: t.Optional(
      t.String({
        description:
          'The user ID whose preferences you want to change. If an ID is not provided, the preferences will be set for the user who is sending the request.',
      }),
    ),
    data: t.Object(
      {
        language: t.Optional(
          t.String({ example: 'en', description: 'The preferred language for the user.' }),
        ),
        newRoomNotification: t.Optional(
          t.String({
            example: 'chime',
            description:
              'Set the sound for new room notifications. The notification sounds are customizable, you can check the preferences in your workspace account for the list of options available.',
            default: 'door',
          }),
        ),
        newMessageNotification: t.Optional(
          t.String({
            example: 'chime',
            description:
              'New message notification sound. The notification sounds are customizable, you can check the preferences in your workspace account for the list of options available.',
            default: 'chime',
          }),
        ),
        muteFocusedConversations: t.Optional(
          t.Boolean({
            description:
              'When set to true, open and active rooms will not create notification sounds.',
          }),
        ),
        clockMode: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description:
              'The valid display formats for the clock. You can enter the values 0, 1, or 2.\n* `0`: System default\n* `1`: 12-hour clock\n* `2`: 24-hour clock',
          }),
        ),
        useEmojis: t.Optional(
          t.Boolean({
            description:
              'A boolean value that indicates whether the user has enabled the option to use emojis.',
          }),
        ),
        convertAsciiEmoji: t.Optional(
          t.Boolean({
            description:
              'A boolean value that indicates whether the user has enabled the option to convert ASCII emojis.',
          }),
        ),
        saveMobileBandwidth: t.Optional(
          t.Boolean({
            description:
              'A boolean value that indicates whether the user has enabled the option to save mobile bandwidth.',
          }),
        ),
        collapseMediaByDefault: t.Optional(
          t.Boolean({
            description:
              'A boolean value that indicates whether the user has enabled the option to collapse media by default.',
          }),
        ),
        autoImageLoad: t.Optional(
          t.Boolean({
            description:
              'A boolean value indicates whether the user has enabled the option to load images automatically.',
          }),
        ),
        emailNotificationMode: t.Optional(
          t.String({
            example: 'mentions',
            description:
              'The preferred mode for email notifications. The options are:\n  * `all`: Get desktop notifications for all messages.\n  * `mentions`: Get the notifications only for mentions.\n  * `nothing`: Get no desktop notifications.',
          }),
        ),
        unreadAlert: t.Optional(
          t.Boolean({
            description: 'A boolean value indicates whether the user has enabled the option.',
          }),
        ),
        notificationsSoundVolume: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'The sound volume for notifications.',
          }),
        ),
        desktopNotifications: t.Optional(
          t.String({
            example: 'mentions',
            description:
              'The type of desktop notifications.\n* `all`: Get desktop notifications for all messages.\n* `mentions`: Get the notifications only for mentions.\n* `nothing`: Get no desktop notifications.',
          }),
        ),
        pushNotifications: t.Optional(
          t.String({
            example: 'mentions',
            description:
              'The type of push notifications.\n* `all`: Get push notifications for all messages.\n* `mentions`: Get the notifications only for mentions.\n* `nothing`: Get no push notifications.',
          }),
        ),
        enableAutoAway: t.Optional(
          t.Boolean({
            description:
              'A boolean value that indicates whether the user has enabled the option to update the status as away after a certain amount of idle time.',
          }),
        ),
        highlights: t.Optional(
          t.Array(t.String({ example: '["deploy", "docker"]' }), {
            description:
              'The message highlights section. You will be notified when someone mentions a word or phrase that you add here. Highlight words are not case-sensitive.',
          }),
        ),
        messageViewMode: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description:
              'The preferred view mode for the messages i. The available options are:\n  * `0` - Normal\n  * `1` - Cozy\n  * `2` - Compact',
          }),
        ),
        hideUsernames: t.Optional(
          t.Boolean({
            description:
              'A boolean value that indicates whether the user has enabled the option to hide usernames.',
          }),
        ),
        hideRoles: t.Optional(
          t.Boolean({
            description:
              'A boolean value that indicates whether the user has enabled the option to hide roles.',
          }),
        ),
        displayAvatars: t.Optional(
          t.Boolean({
            description:
              'A boolean value that indicates whether the user has enabled the option to display user avatars.',
          }),
        ),
        hideFlexTab: t.Optional(
          t.Boolean({
            description:
              'A boolean value that indicates whether the user has enabled the option to automatically close the right sidebar in rooms when you click outside them.',
          }),
        ),
        sendOnEnter: t.Optional(
          t.String({
            description:
              'Set how you want the **Enter** key to behave when sending messages.\n\n* `normal` - Send messages with the **Enter** key.\n* `alternative` - Send messages with **Enter** + **Ctrl/Alt/Shift/Cmd**.\n* `desktop` - Send messages with **Enter** only on the desktop.',
          }),
        ),
        idleTimeLimit: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 300,
            description:
              'The time limit that is to be considered as idle time. After this time, the user status changes to `away`.',
          }),
        ),
        sidebarShowFavorites: t.Optional(
          t.Boolean({
            description:
              'A boolean value that indicates whether the user has enabled the option to show favorites on the sidebar.',
          }),
        ),
        sidebarShowUnread: t.Optional(
          t.Boolean({
            description:
              'A boolean value that indicates whether the user has enabled the option to show unread messages in the sidebar.',
          }),
        ),
        statusVisibilityDenied: t.Optional(
          t.Array(t.String(), {
            description:
              'The usernames of users who cannot see your presence and status message. Send an empty array to clear the list.',
          }),
        ),
        sidebarSortby: t.Optional(
          t.String({
            description:
              'To sort the messages in the sidebar alphabetically or by activity. The values can be:\n  * `activity`\n  * `alphabetical`',
          }),
        ),
        sidebarViewMode: t.Optional(
          t.String({
            description:
              'The view mode of the sidebar. The values can be:\n  * `extended`\n  * `medium`\n  * `condensed`',
          }),
        ),
        sidebarDisplayAvatar: t.Optional(
          t.Boolean({
            description:
              'A boolean value that indicates whether the user has enabled the option to display avatars in the sidebar.',
          }),
        ),
        sidebarGroupByType: t.Optional(
          t.Boolean({
            description:
              'A boolean value that indicates whether the user has enabled the option to show the grouped values in the sidebar.',
          }),
        ),
        sidebarCategories: t.Optional(
          t.Array(
            t.Object(
              {
                _id: t.String({
                  description:
                    'The category ID. For system groups, this is the group key, for example `Favorites`, `Channels`, `Direct_Messages`, `Discussions`, or `Teams`.',
                }),
                name: t.String({ minLength: 1, maxLength: 30, description: 'The category name.' }),
                default: t.Optional(
                  t.Boolean({
                    description:
                      'Whether the entry is a system group rather than a custom category.',
                  }),
                ),
                showUnreads: t.Optional(
                  t.Boolean({ description: 'Whether to show unread rooms in the category.' }),
                ),
                keepUnreadsOnTop: t.Optional(
                  t.Boolean({
                    description: 'Whether to keep unread rooms at the top of the category.',
                  }),
                ),
              },
              { additionalProperties: false },
            ),
            {
              example: [
                { _id: 'Favorites', name: 'Favorites', default: true },
                {
                  _id: 'qT7bXk2mZ9wLpR4sD',
                  name: 'Project Apollo',
                  showUnreads: true,
                  keepUnreadsOnTop: false,
                },
                { _id: 'Channels', name: 'Channels', default: true },
              ],
              description:
                'The full, ordered list of sidebar categories for the user. The array replaces the stored list, so include every category you want to keep. Each entry is either a system group (such as `Favorites` or `Channels`) marked with `default: true`, or a custom category created by the user.\n\nCustom category names are trimmed and must contain 1 to 30 characters, and `_id` values must be unique in the array. Otherwise, the request fails with `error-invalid-param`. Custom categories are available in Commercial, Government, and Defense plans.',
            },
          ),
        ),
        dontAskAgainList: t.Optional(
          t.Array(t.Object({ action: t.Optional(t.String()), label: t.Optional(t.String()) }), {
            description:
              'This field stores all the "warnings" a user opted not to be displayed again. An example where this works is when hiding a room.\n"dontAskAgainList\\":[{\\"action\\":\\"hideRoom\\",\\"label\\":\\"Hide\\"}]"',
          }),
        ),
        notifyCalendarEvents: t.Optional(
          t.Boolean({
            description:
              'If you are using Outlook Calendar in your workspace, you can enable or disable calendar event notifications using this parameter.',
            default: false,
          }),
        ),
        themeAppearence: t.Optional(
          t.String({
            example: 'light',
            description:
              'Set your preferrred workspace theme. The options are:\r\n* `light`\r\n* `dark`\r\n* `auto`\r\n* `high-contrast`',
            default: 'auto',
          }),
        ),
        masterVolume: t.Optional(
          t.Number({
            description: 'Control the volume for all sounds coming from your workspace.',
          }),
        ),
        alsoSendThreadToChannel: t.Optional(
          t.String({
            description:
              'When replying to a thread, select how your replies should be sent to the room:\r\n* `never`: Thread replies are not sent to the channel.\r\n* `always`: Thread replies are sent to the channel.\r\n* `default`: Defaults to the workspace settings set by the admin.',
          }),
        ),
        desktopNotificationRequireInteraction: t.Optional(
          t.Boolean({
            description:
              'When set to true, notifications will remain in the notification panel until they are visited or closed.',
          }),
        ),
        showThreadsInMainChannel: t.Optional(
          t.Boolean({
            description:
              "When set to true, all replies under a thread will also be displayed directly in the main room. When disabled, they're displayed based on the sender's choice.",
          }),
        ),
        fontSize: t.Optional(
          t.String({
            description:
              'Set the font size. The options are:\r\n* `small`\r\n* `medium`\r\n* `large`',
          }),
        ),
        receiveLoginDetectionEmail: t.Optional(
          t.Boolean({
            description:
              'Set this option to true to get an email notification whenever a login is made to your account.',
          }),
        ),
        omnichannelTranscriptPDF: t.Optional(
          t.Boolean({
            description:
              'Set to true to always export the transcript as PDF at the end of Omnichannel conversations.',
          }),
        ),
        omnichannelTranscriptEmail: t.Optional(
          t.Boolean({
            description:
              'Set to true to always send the transcript to contacts at the end of conversations.',
          }),
        ),
        omnichannelHideConversationAfterClosing: t.Optional(
          t.Boolean({
            description:
              'Set to true to redirect agents to the home page after closing a conversation.',
          }),
        ),
        enableMobileRinging: t.Optional(
          t.Boolean({
            description:
              'If you are using the Rocket.Chat Voice feature, you can set this parameter to true for mobile call notifications.',
          }),
        ),
        utcOffset: t.Optional(
          t.Number({
            example: -3,
            description:
              "The user's UTC offset in hours. Used to localize times such as notification schedules.",
          }),
        ),
      },
      { description: 'The object with the following preference details.' },
    ),
  }),
  postApiV1UsersSetPreferencesResponse200: t.Object({
    user: t.Optional(
      t.Object({
        _id: t.Optional(t.String()),
        settings: t.Optional(
          t.Object({
            preferences: t.Optional(
              t.Object({
                enableAutoAway: t.Optional(t.Boolean()),
                idleTimeLimit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                desktopNotificationRequireInteraction: t.Optional(t.Boolean()),
                desktopNotifications: t.Optional(t.String()),
                pushNotifications: t.Optional(t.String()),
                unreadAlert: t.Optional(t.Boolean()),
                useEmojis: t.Optional(t.Boolean()),
                convertAsciiEmoji: t.Optional(t.Boolean()),
                autoImageLoad: t.Optional(t.Boolean()),
                saveMobileBandwidth: t.Optional(t.Boolean()),
                collapseMediaByDefault: t.Optional(t.Boolean()),
                hideUsernames: t.Optional(t.Boolean()),
                hideRoles: t.Optional(t.Boolean()),
                hideFlexTab: t.Optional(t.Boolean()),
                displayAvatars: t.Optional(t.Boolean()),
                sidebarGroupByType: t.Optional(t.Boolean()),
                sidebarCategories: t.Optional(
                  t.Array(
                    t.Object({
                      _id: t.Optional(t.String()),
                      name: t.Optional(t.String()),
                      default: t.Optional(t.Boolean()),
                      showUnreads: t.Optional(t.Boolean()),
                      keepUnreadsOnTop: t.Optional(t.Boolean()),
                    }),
                    {
                      description:
                        'The sidebar categories saved for the user, including system groups and custom categories, in display order.',
                    },
                  ),
                ),
                sidebarViewMode: t.Optional(t.String()),
                sidebarDisplayAvatar: t.Optional(t.Boolean()),
                sidebarShowUnread: t.Optional(t.Boolean()),
                sidebarSortby: t.Optional(t.String()),
                statusVisibilityDenied: t.Optional(
                  t.Array(t.String(), {
                    description:
                      "The usernames of users who cannot see the authenticated user's presence and status message. Returned only to the authenticated user when the feature is enabled and the list is not empty.",
                  }),
                ),
                showMessageInMainThread: t.Optional(t.Boolean()),
                sidebarShowFavorites: t.Optional(t.Boolean()),
                sendOnEnter: t.Optional(t.String()),
                messageViewMode: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                emailNotificationMode: t.Optional(t.String()),
                newRoomNotification: t.Optional(t.String()),
                newMessageNotification: t.Optional(t.String()),
                muteFocusedConversations: t.Optional(t.Boolean()),
                notificationsSoundVolume: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                enableMessageParserEarlyAdoption: t.Optional(t.Boolean()),
                mobileNotifications: t.Optional(t.String()),
                desktopNotificationDuration: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                dontAskAgainList: t.Optional(t.Array(t.Object({}))),
                highlights: t.Optional(t.Array(t.Object({}))),
                language: t.Optional(t.String()),
              }),
            ),
          }),
        ),
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1UsersSetPreferencesResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1UsersSetPreferencesResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1UsersForgotPasswordBody: t.Object({
    email: t.String({
      example: 'email@rocket.cat',
      description: 'The email to send password reset link.',
    }),
  }),
  postApiV1UsersForgotPasswordResponse200: t.Object({ status: t.Optional(t.String()) }),
  postApiV1UsersForgotPasswordResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1UsersGetUsernameSuggestionHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1UsersGetUsernameSuggestionResponse200: t.Object({
    result: t.Optional(t.String()),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1UsersGetUsernameSuggestionResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1UsersGetAvatarSuggestionHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1UsersGetAvatarSuggestionResponse200: t.Object({
    suggestions: t.Optional(
      t.Object({
        google: t.Optional(
          t.Object({
            service: t.Optional(t.String()),
            url: t.Optional(t.String()),
            blob: t.Optional(t.String()),
            contentType: t.Optional(t.String()),
          }),
        ),
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1UsersGetAvatarSuggestionResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1UsersCheckUsernameAvailabilityQuery: t.Object({
    username: t.String({ example: 'johnDoe' }),
  }),
  getApiV1UsersCheckUsernameAvailabilityHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1UsersCheckUsernameAvailabilityResponse200: t.Object({
    result: t.Optional(t.Boolean()),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1UsersCheckUsernameAvailabilityResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
    details: t.Optional(
      t.Object({ method: t.Optional(t.String()), field: t.Optional(t.String()) }),
    ),
  }),
  getApiV1UsersCheckUsernameAvailabilityResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1UsersGeneratePersonalAccessTokenHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
    'x-2fa-code': t.Optional(t.String()),
    'x-2fa-method': t.Optional(t.String()),
  }),
  postApiV1UsersGeneratePersonalAccessTokenBody: t.Object({
    tokenName: t.String({ description: 'The name of the token.' }),
    bypassTwoFactor: t.Optional(
      t.Boolean({
        description: 'If 2FA requirement should be ignored when using this token.',
        default: false,
      }),
    ),
  }),
  postApiV1UsersGeneratePersonalAccessTokenResponse200: t.Object({
    token: t.Optional(t.String()),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1UsersGeneratePersonalAccessTokenResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
    details: t.Optional(
      t.Object({
        method: t.Optional(t.String()),
        codeGenerated: t.Optional(t.Boolean()),
        availableMethods: t.Optional(t.Array(t.Object({}))),
      }),
    ),
  }),
  postApiV1UsersGeneratePersonalAccessTokenResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1UsersGeneratePersonalAccessTokenResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1UsersRegeneratePersonalAccessTokenHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
    'x-2fa-code': t.Optional(t.String()),
    'x-2fa-method': t.Optional(t.String()),
  }),
  postApiV1UsersRegeneratePersonalAccessTokenBody: t.Object({
    tokenName: t.String({ description: 'The name of the token.' }),
  }),
  postApiV1UsersRegeneratePersonalAccessTokenResponse200: t.Object({
    token: t.Optional(t.String()),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1UsersRegeneratePersonalAccessTokenResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
    details: t.Optional(
      t.Object({
        method: t.Optional(t.String()),
        codeGenerated: t.Optional(t.Boolean()),
        availableMethods: t.Optional(t.Array(t.Object({}))),
      }),
    ),
  }),
  postApiV1UsersRegeneratePersonalAccessTokenResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1UsersRegeneratePersonalAccessTokenResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1UsersGetPersonalAccessTokensHeaders: t.Object({
    'x-user-id': t.String(),
    'x-auth-token': t.String(),
  }),
  getApiV1UsersGetPersonalAccessTokensResponse200: t.Object({
    tokens: t.Optional(
      t.Array(
        t.Object({
          name: t.Optional(t.String()),
          createdAt: t.Optional(t.String()),
          lastTokenPart: t.Optional(t.String()),
        }),
      ),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1UsersGetPersonalAccessTokensResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1UsersGetPersonalAccessTokensResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1UsersRemovePersonalAccessTokenHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
    'x-2fa-code': t.Optional(t.String()),
    'x-2fa-method': t.Optional(t.String()),
  }),
  postApiV1UsersRemovePersonalAccessTokenBody: t.Object({
    tokenName: t.String({ description: 'The name of the token.' }),
  }),
  postApiV1UsersRemovePersonalAccessTokenResponse200: t.Object({
    success: t.Optional(t.Boolean()),
  }),
  postApiV1UsersRemovePersonalAccessTokenResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
    details: t.Optional(
      t.Object({
        method: t.Optional(t.String()),
        codeGenerated: t.Optional(t.Boolean()),
        availableMethods: t.Optional(t.Array(t.Object({}))),
      }),
    ),
  }),
  postApiV1UsersRemovePersonalAccessTokenResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1UsersRequestDataDownloadQuery: t.Object({
    fullExport: t.Optional(t.Boolean({ default: false })),
  }),
  getApiV1UsersRequestDataDownloadHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1UsersRequestDataDownloadResponse200: t.Object({
    requested: t.Optional(t.Boolean()),
    exportOperation: t.Optional(
      t.Object({
        _id: t.Optional(t.String()),
        createdAt: t.Optional(t.String()),
        userId: t.Optional(t.String()),
        roomList: t.Optional(
          t.Array(
            t.Object({
              roomId: t.Optional(t.String()),
              roomName: t.Optional(t.String()),
              userId: t.Optional(t.Union([t.String(), t.Null()])),
              exportedCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              status: t.Optional(t.String()),
              targetFile: t.Optional(t.String()),
              type: t.Optional(t.String()),
            }),
          ),
        ),
        status: t.Optional(t.String()),
        exportPath: t.Optional(t.String()),
        assetsPath: t.Optional(t.String()),
        fileList: t.Optional(t.Array(t.Object({}))),
        generatedFile: t.Optional(t.String()),
        fullExport: t.Optional(t.Boolean()),
        _updatedAt: t.Optional(t.String()),
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1UsersRequestDataDownloadResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1UsersLogoutOtherClientsHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1UsersLogoutOtherClientsResponse200: t.Object({
    token: t.Optional(t.String()),
    tokenExpires: t.Optional(t.String()),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1UsersLogoutOtherClientsResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1UsersAutocompleteQuery: t.Object({ selector: t.ObjectString({}) }),
  getApiV1UsersAutocompleteHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1UsersAutocompleteResponse200: t.Object({
    items: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          username: t.Optional(t.String()),
          status: t.Optional(t.String()),
          name: t.Optional(t.String()),
          nickname: t.Optional(t.String()),
        }),
      ),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1UsersAutocompleteResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1UsersAutocompleteResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1UsersRemoveOtherTokensHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1UsersRemoveOtherTokensResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1UsersRemoveOtherTokensResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1UsersResetE2EKeyHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
    'x-2fa-code': t.Optional(t.String()),
    'x-2fa-method': t.Optional(t.String()),
  }),
  postApiV1UsersResetE2EKeyBody: t.Object({
    userId: t.Optional(
      t.String({
        description:
          "The `userId` of the user whose e2e key you want to reset. You can also use the `username` parameter. If you don't enter a value, the sender's E2E value is reset.",
      }),
    ),
  }),
  postApiV1UsersResetE2EKeyResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1UsersResetE2EKeyResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
    details: t.Optional(
      t.Object({
        method: t.Optional(t.String()),
        codeGenerated: t.Optional(t.Boolean()),
        availableMethods: t.Optional(t.Array(t.Object({}))),
      }),
    ),
  }),
  postApiV1UsersResetE2EKeyResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1UsersResetE2EKeyResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1UsersResetTOTPHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
    'x-2fa-code': t.Optional(t.String()),
    'x-2fa-method': t.Optional(t.String()),
  }),
  postApiV1UsersResetTOTPBody: t.Object({
    userId: t.Optional(
      t.String({
        description:
          "The `userId` of the user whose TOTP you want to reset. You can also use the username. If you do not enter a value, the sender's TOTP is reset.",
      }),
    ),
  }),
  postApiV1UsersResetTOTPResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1UsersResetTOTPResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
    details: t.Optional(
      t.Object({
        method: t.Optional(t.String()),
        codeGenerated: t.Optional(t.Boolean()),
        availableMethods: t.Optional(t.Array(t.Object({}))),
      }),
    ),
  }),
  postApiV1UsersResetTOTPResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1UsersResetTOTPResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1UsersListTeamsQuery: t.Object({ userId: t.String() }),
  getApiV1UsersListTeamsHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  getApiV1UsersListTeamsResponse200: t.Object({
    teams: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          name: t.Optional(t.String()),
          type: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          createdAt: t.Optional(t.String()),
          createdBy: t.Optional(
            t.Object({ _id: t.Optional(t.String()), username: t.Optional(t.String()) }),
          ),
          _updatedAt: t.Optional(t.String()),
          roomId: t.Optional(t.String()),
          isOwner: t.Optional(t.Boolean()),
        }),
      ),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1UsersListTeamsResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1UsersListTeamsResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1ModerationReportUserHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1ModerationReportUserBody: t.Object({
    userId: t.String({
      example: 'ByehQjC44FwMeiLbX',
      description: 'The ID of the user to be reported.',
    }),
    description: t.String({ example: 'test', description: 'The reason for reporting the user.' }),
  }),
  postApiV1ModerationReportUserResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1ModerationReportUserResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1ModerationReportUserResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1UsersLogoutHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  postApiV1UsersLogoutBody: t.Object({
    userId: t.Optional(
      t.String({
        example: 'BsNr28znDkG8aeo7W',
        description: 'Enter the user ID to be logged out.',
      }),
    ),
  }),
  postApiV1UsersLogoutResponse200: t.Object({
    message: t.Optional(t.String()),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1UsersLogoutResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1LdapSyncNowHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
    'x-2fa-code': t.Optional(t.String()),
    'x-2fa-method': t.Optional(t.String()),
  }),
  postApiV1LdapSyncNowResponse200: t.Object({
    message: t.Optional(t.String()),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1LdapSyncNowResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
    details: t.Optional(
      t.Object({
        method: t.Optional(t.String()),
        codeGenerated: t.Optional(t.Boolean()),
        availableMethods: t.Optional(t.Array(t.String())),
        error: t.Optional(
          t.String({
            description: 'The error that stopped the sync. Returned with `LDAP_Sync_failed`.',
          }),
        ),
      }),
    ),
  }),
  postApiV1LdapSyncNowResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1LdapTestConnectionHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1LdapTestConnectionResponse200: t.Object({
    message: t.Optional(t.String()),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1LdapTestConnectionResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
    details: t.Optional(
      t.Object({
        error: t.Optional(
          t.String({ description: "The LDAP server's error. Returned with `LDAP_Bind_failed`." }),
        ),
        reason: t.Optional(
          t.String({
            description: 'The connection error. Returned with `LDAP_Connection_failed_reason`.',
          }),
        ),
      }),
    ),
  }),
  postApiV1LdapTestConnectionResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1LdapTestConnectionResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1LdapTestSearchHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  postApiV1LdapTestSearchBody: t.Object({
    username: t.String({ example: 'bob', description: 'The username that you want to search.' }),
  }),
  postApiV1LdapTestSearchResponse200: t.Object({
    message: t.Optional(t.String()),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1LdapTestSearchResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
    details: t.Optional(
      t.Object({
        error: t.Optional(
          t.String({ description: "The LDAP server's error. Returned with `LDAP_Bind_failed`." }),
        ),
        total: t.Optional(
          t.String({
            description: 'The number of matching users. Returned with `LDAP_Multiple_users_found`.',
          }),
        ),
      }),
    ),
  }),
  postApiV1LdapTestSearchResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1LdapTestSearchResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1AvatarSubjectParams: t.Object({ subject: t.String() }),
  getApiV1AvatarSubjectQuery: t.Object({
    format: t.Optional(t.String()),
    size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    rc_uid: t.Optional(t.String()),
    rc_token: t.Optional(t.String()),
  }),
  getApiV1UsersSendWelcomeEmailHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1UsersSendWelcomeEmailBody: t.Object({
    email: t.String({
      description: "The user's email address to which you want to send the welcome email.",
    }),
  }),
  getApiV1UsersSendWelcomeEmailResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  getApiV1UsersSendWelcomeEmailResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
    details: t.Optional(t.Object({ method: t.Optional(t.String()) })),
  }),
  getApiV1UsersSendWelcomeEmailResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1SendInvitationEmailHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1SendInvitationEmailBody: t.Object({
    emails: t.Array(t.String({ example: 'example@example.com' }), {
      description: 'Enter the list of emails to which you want to send the invitation.',
    }),
  }),
  postApiV1SendInvitationEmailResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1SendInvitationEmailResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1SendInvitationEmailResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1UsersSendConfirmationEmailBody: t.Object({
    email: t.String({
      example: 'example@example.com',
      description: 'Enter the email address that needs to be verified.',
    }),
  }),
  postApiV1UsersSendConfirmationEmailResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1UsersSendConfirmationEmailResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1UsersVerifyEmailBody: t.Object({
    token: t.String({
      example: 'hf5Wf4Kj9R3mR7cQ2xkPd',
      description: 'The email verification token the user received by email.',
    }),
  }),
  postApiV1UsersVerifyEmailResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1UsersVerifyEmailResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1UsersListByStatusQuery: t.Object({
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    sort: t.Optional(t.Unknown()),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    status: t.Optional(t.String({ example: 'active' })),
    hasLoggedIn: t.Optional(t.Boolean({ example: true })),
    type: t.Optional(t.String({ example: 'user' })),
    'roles[]': t.Optional(t.String({ example: 'bot' })),
    searchTerm: t.Optional(t.String({ example: 'test' })),
    'inactiveReason[]': t.Optional(t.String({ example: 'deactivated' })),
  }),
  getApiV1UsersListByStatusHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1UsersListByStatusResponse200: t.Object({
    users: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          username: t.Optional(t.String()),
          emails: t.Optional(
            t.Array(
              t.Object({ address: t.Optional(t.String()), verified: t.Optional(t.Boolean()) }),
            ),
          ),
          type: t.Optional(t.String()),
          roles: t.Optional(t.Array(t.String())),
          status: t.Optional(t.String()),
          active: t.Optional(t.Boolean()),
          name: t.Optional(t.String()),
          lastLogin: t.Optional(t.String()),
          avatarETag: t.Optional(t.String()),
        }),
      ),
    ),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1UsersListByStatusResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1SamlParseMetadataHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1SamlParseMetadataBody: t.Object(
    {
      url: t.String({
        minLength: 1,
        example: 'https://idp.example.com/metadata',
        description: 'The URL of the SAML IdP metadata document.',
      }),
    },
    { additionalProperties: false },
  ),
  postApiV1SamlParseMetadataResponse200: t.Object(
    {
      entryPoint: t.Optional(
        t.String({ description: 'The IdP URL where Rocket.Chat sends SAML sign-in requests.' }),
      ),
      idpSLORedirectURL: t.Optional(
        t.String({ description: 'The IdP URL where Rocket.Chat sends SAML sign-out requests.' }),
      ),
      cert: t.Optional(t.String({ description: 'The IdP signing certificate in PEM format.' })),
      identifierFormat: t.Optional(
        t.String({
          description:
            'The first SAML NameID format found in the metadata. The SAML settings page applies this value when the Enterprise-only Identifier Format setting is available.',
        }),
      ),
      warnings: t.Array(t.String(), {
        description: 'Warnings about missing or multiple usable values in the metadata.',
      }),
      success: t.Literal(true),
    },
    { additionalProperties: false },
  ),
  postApiV1SamlParseMetadataResponse400: t.Object({
    success: t.Literal(false),
    error: t.String(),
    errorType: t.Optional(t.String()),
  }),
  postApiV1SamlParseMetadataResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1SamlParseMetadataResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
