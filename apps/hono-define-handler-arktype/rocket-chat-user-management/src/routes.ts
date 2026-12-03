import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AuthTokenParamsSchema = type('string')
export const UserIdParamsSchema = type('string')
export const X2faCodeParamsSchema = type('string')
export const X2faMethodParamsSchema = type('string')
export const OffsetParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const SortParamsSchema = type('unknown')
export const CountParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})

export const AuthorizationErrorResponse = {
  description: 'Unauthorized',
  content: {
    'application/json': {
      schema: type({ 'success?': 'boolean', 'error?': 'string' }),
      examples: {
        'Authorization Error': {
          value: { success: false, error: 'You must be logged in to do this.' },
        },
      },
    },
  },
}
export const TrueSuccessResponse = {
  description: 'OK',
  content: {
    'application/json': {
      schema: type({ 'success?': 'boolean' }),
      examples: { Success: { value: { success: true } } },
    },
  },
}

export const getApiV1PermissionsListAllHandler = defineHandler({
  query: { '~standard': type({ 'updatedSince?': 'string' })['~standard'] },
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'update?': type(
        type({ '_id?': 'string', '_updatedAt?': 'string', 'roles?': 'string[]' }),
      ).array(),
      'remove?': type(type({})).array(),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1PermissionsUpdateHandler = defineHandler({
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  json: {
    '~standard': type({
      permissions: type(
        type({
          '_id?': type('string').describe('Enter the permission ID.'),
          'roles?': type(
            type('string').describe(
              "For default Rocket.Chat roles, you can enter the role names such as `admin`, `user`, `owner`, etc. If you are updating the permissions for a custom role, enter the custom role ID instead of the role name. Use the <a href='https://developer.rocket.chat/apidocs/get-roles' target='_blank'>Get Roles</a> endpoint to get the list of roles with IDs in your workspace.",
            ),
          ).array(),
        }),
      )
        .array()
        .describe('The array of roles to overwrite.'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'permissions?': type(type({ '_id?': 'string', 'roles?': 'string[]' })).array(),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1PermissionsAddRoleHandler = defineHandler({
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  json: {
    '~standard': type({
      permissionId: type('string').describe('The permission ID.'),
      role: type('string').describe(
        'The role to grant the permission to. For default Rocket.Chat roles, enter the role name, such as `admin` or `user`. For custom roles, enter the role ID.',
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postApiV1PermissionsRemoveRoleHandler = defineHandler({
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  json: {
    '~standard': type({
      permissionId: type('string').describe('The permission ID.'),
      role: type('string').describe(
        'The role to revoke the permission from. For default Rocket.Chat roles, enter the role name, such as `admin` or `user`. For custom roles, enter the role ID.',
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postApiV1RolesCreateHandler = defineHandler({
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  json: {
    '~standard': type({
      name: type('string').describe("Enter the new role's name."),
      'scope?': type('string').describe(
        "The new role's scope. The scope can either be Users (user level) or Subscriptions (room level). The default value is `Users`.",
      ),
      'description?': type('string').describe('Enter a description for the new role.'),
      'mandatory2fa?': type('boolean').describe(
        'Whether the role should have a mandatory 2FA. The default value is `false`. If set to true, users assigned to this role are prompted to enter a 2FA code for certain activities.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'role?': type({
        '_id?': 'string',
        'name?': 'string',
        'scope?': 'string',
        'description?': 'string',
        'protected?': 'boolean',
        'mandatory2fa?': 'boolean',
        '_updatedAt?': 'string',
      }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1RolesUpdateHandler = defineHandler({
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  json: {
    '~standard': type({
      roleId: type('string').describe('The role ID that you want to update.'),
      name: type('string').describe('The updated name of the role.'),
      'scope?': type('string').describe(
        'The updated  scope of the role. The scope can either be Users (user level) or Subscriptions (room level). The default value is `Users`.',
      ),
      'description?': type('string').describe('Updated description for the role.'),
      'mandatory2fa?': type('boolean').describe(
        'Whether the role should have a mandatory 2FA. The default value is `false`. If set to true, users assigned to this role are prompted to enter a 2FA code for certain activities.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'role?': type({
        '_id?': 'string',
        'name?': 'string',
        'scope?': 'string',
        'description?': 'string',
        'protected?': 'boolean',
        'mandatory2fa?': 'boolean',
        '_updatedAt?': 'string',
      }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1RolesAddUserToRoleHandler = defineHandler({
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  json: {
    '~standard': type({
      'roleId?': type('string').describe('The ID of an existing role.'),
      username: type('string').describe('The user name.'),
      'roomId?': type('string').describe(
        'The ID of the room where the user should be assigned a role, if it is a room role.',
      ),
      roleName: 'unknown',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'role?': type({
        '_id?': 'string',
        'scope?': 'string',
        'description?': 'string',
        'mandatory2fa?': 'boolean',
        'name?': 'string',
        'protected?': 'boolean',
        '_updatedAt?': 'string',
      }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1RolesGetUsersInRoleHandler = defineHandler({
  query: {
    '~standard': type({
      role: 'string',
      'roomId?': 'string',
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'users?': type(
        type({
          '_id?': 'string',
          'username?': 'string',
          'type?': 'string',
          'status?': 'string',
          'active?': 'boolean',
          'name?': 'string',
        }),
      ).array(),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1RolesListHandler = defineHandler({
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'roles?': type(
        type({
          '_id?': 'string',
          'description?': 'string',
          'mandatory2fa?': 'boolean',
          'protected?': 'boolean',
          'scope?': 'string',
          'name?': 'string',
        }),
      ).array(),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1RolesSyncHandler = defineHandler({
  query: {
    '~standard': type({
      'updatedSince?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'roles?': type({
        'update?': type(
          type({
            '_id?': type('string').describe(
              'The role ID. For default roles, this is the same as the role name. For custom roles, this is a generated ID.',
            ),
            'name?': type('string').describe('The role name.'),
            'scope?': type("'Users' | 'Subscriptions'").describe(
              'Whether the role applies to the whole workspace (`Users`) or to rooms (`Subscriptions`).',
            ),
            'description?': type('string').describe(
              'The role description. Can be an empty string.',
            ),
            'mandatory2fa?': type('boolean').describe(
              'Whether users with this role must use two-factor authentication. This field is optional and can be missing from older roles.',
            ),
            'protected?': type('boolean').describe(
              "Whether the role is a protected default role that can't be deleted.",
            ),
            '_updatedAt?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('The date the role was last updated.'),
          }),
        )
          .array()
          .describe('Roles created or updated at or after the `updatedSince` date.'),
        'remove?': type(
          type({
            '_id?': type('string').describe('The role ID.'),
            'name?': type('string').describe('The role name.'),
            'scope?': "'Users' | 'Subscriptions'",
            'description?': 'string',
            'mandatory2fa?': 'boolean',
            'protected?': 'boolean',
            '__collection__?': type('string').describe(
              'The collection the role was deleted from. Always `roles`.',
            ),
            '_deletedAt?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('The date the role was deleted.'),
            '_updatedAt?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('The date the role was last updated before it was deleted.'),
          }),
        )
          .array()
          .describe('Roles deleted after the `updatedSince` date.'),
      }),
      'success?': 'true',
    })['~standard'],
  },
})

export const postApiV1RolesDeleteHandler = defineHandler({
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  json: {
    '~standard': type({ roleId: type('string').describe('The ID of an existing role.') })[
      '~standard'
    ],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postApiV1RolesRemoveUserFromRoleHandler = defineHandler({
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  json: {
    '~standard': type({
      roleId: type('string').describe('The ID of an existing role.'),
      username: type('string').describe('The username for which you want to remove the role.'),
      'scope?': type('string').describe(
        'Optionally, you can also provide the role scope. The options are `Users` and `Subscriptions`.',
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const getApiV1RolesGetUsersInPublicRolesHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'users?': type(
        type({ '_id?': 'string', 'username?': 'string', 'roles?': 'string[]' }),
      ).array(),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1UsersCreateHandler = defineHandler({
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  json: {
    '~standard': type({
      name: type('string').describe('The display name of the user.'),
      email: type('string').describe('The email address for the user.'),
      password: type('string').describe('The password for the user.'),
      username: type('string').describe('The username for the user.'),
      'active?': type('boolean').describe(
        "Set the users' active status.  If the user is deactivated, they can not login. By default, the user is active.",
      ),
      'nickname?': type('string').describe('The nickname for the user. '),
      'bio?': type('string').describe('The bio for the user.'),
      'joinDefaultChannels?': type('boolean').describe(
        'Select whether users should automatically join default channels once they are created. By default, it is set to `true`.',
      ),
      'statusText?': type('string').describe('The status text of the user.'),
      'roles?': type('string[]').describe(
        'The roles to be assigned to this user. If it is not specified, the `user` role is assigned by default.\n**Note:**\n* For default roles, the role name and ID are the same. For custom roles, the name and ID are different. \n* If you are setting a custom role for a user, make sure to enter the custom role ID, and not the role name.\nRefer to [Roles](https://docs.rocket.chat/use-rocket.chat/workspace-administration/permissions#roles) for more information.',
      ),
      'requirePasswordChange?': type('boolean').describe(
        'Should the user be required to change their password when they login? It is set to `false` by default',
      ),
      'setRandomPassword?': type('boolean').describe(
        'Should the user be assigned a random password once they are created? It is set to `false` by defualt.',
      ),
      'sendWelcomeEmail?': type('boolean').describe(
        'Should the user get a welcome email? It is set to `true` by default.',
      ),
      'sipExtension?': type('string').describe(
        "The user's SIP extension (formerly `freeSwitchExtension`).",
      ),
      'phones?': type(
        type(
          type({
            number: type('string').describe('The phone number. Spaces are removed.'),
            'label?': type('string')
              .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
              .describe('A label for the number, for example `Work`.'),
          }),
        ).array(),
      )
        .and(type('unknown[] <= 10'))
        .describe("The user's phone numbers. Up to 10 numbers, each with an optional label."),
      'verified?': type('boolean').describe(
        "Should the user's email address be verified when created? It is set to `false` by default.",
      ),
      'customFields?': type({}).describe(
        'A valid JSON object of key-value pairs consisting of additional fields to be\nadded during user registration. By default, the value is `undefined`.\nTo save custom fields, you must first define them in the [workspace admin settings](https://docs.rocket.chat/use-rocket.chat/workspace-administration/settings/accounts/custom-fields).\nFor information on how to view the custom fields, see the [Get Users List](https://developer.rocket.chat/reference/api/rest-api/endpoints/user-management/users-endpoints/get-users-list) endpoint.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'user?': type({
        '_id?': 'string',
        'createdAt?': 'string',
        'username?': 'string',
        'emails?': type(type({ 'address?': 'string', 'verified?': 'boolean' })).array(),
        'type?': 'string',
        'roles?': 'string[]',
        'status?': 'string',
        'active?': 'boolean',
        '_updatedAt?': 'string',
        'bio?': 'string',
        'name?': 'string',
        'nickname?': 'string',
        'requirePasswordChange?': 'boolean',
        'settings?': type({}),
      }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1UsersRegisterHandler = defineHandler({
  json: {
    '~standard': type({
      username: type('string').describe('The username for the user.'),
      email: type('string').describe('The email for the user.'),
      pass: type('string').describe('The password for the user.'),
      name: type('string').describe(
        'The name of the user. \nThe value can be an empty string if `Require Name For Signup` is disabled in [account registration](https://docs.rocket.chat/use-rocket.chat/workspace-administration/settings/accounts#registration).',
      ),
      'secretURL?': type('string').describe(
        'You may have been provided with a secret URL. It includes a string appended to the registration URL. For example, `https://workspacedomain.com/register/my-secret-code`. For this parameter, enter the additional string at the end of the URL.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'user?': type({
        '_id?': 'string',
        'type?': 'string',
        'status?': 'string',
        'active?': 'boolean',
        'name?': 'string',
        'utcOffset?': 'number.integer',
        'username?': 'string',
      }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1UsersUpdateHandler = defineHandler({
  header: {
    '~standard': type({
      'x-user-id': 'string',
      'x-auth-token': 'string',
      'x-2fa-code': 'string',
      'x-2fa-method': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      userId: type('string').describe('The user ID to update. This value must not be empty.'),
      data: type({
        'name?': type('string').describe('The name of the user.'),
        'email?': type('string').describe('The email ID of the user.'),
        'password?': type('string').describe('The password for the user.'),
        'username?': type('string').describe('The username for the user.'),
        'active?': type('boolean').describe(
          'Whether the user is active, which determines if they can log in. Setting this to `false` deactivates the user. If the user is the last owner of any room, or the only member of a private room, the request fails with `user-last-owner` unless `confirmRelinquish` is also `true`. See `confirmRelinquish`.',
        ),
        'roles?': type('string[]').describe('The roles the user has been assigned.'),
        'requirePasswordChange?': type('boolean').describe(
          'Whether the user should be required to change their password when they login.',
        ),
        'sendWelcomeEmail?': type('boolean').describe(
          'Whether the user should get a welcome email.',
        ),
        'sipExtension?': type('string').describe(
          "The user's SIP extension (formerly `freeSwitchExtension`).",
        ),
        'phones?': type(
          type(
            type({
              number: type('string').describe('The phone number. Spaces are removed.'),
              'label?': type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                )
                .describe('A label for the number, for example `Work`.'),
            }),
          ).array(),
        )
          .and(type('unknown[] <= 10'))
          .describe("The user's phone numbers. Up to 10 numbers, each with an optional label."),
        'verified?': type('boolean').describe(
          "Whether the user's email address should be verified.",
        ),
        'customFields?': type({}).describe(
          'Any custom fields the user should have on their account.\nTo save custom fields, you must first define the custom fields in the admin panel (Manage > Workspace > Settings > Accounts > Registration > Custom Fields). For details on how to configure this field, see [Custom Fields](https://docs.rocket.chat/use-rocket.chat/workspace-administration/settings/accounts/custom-fields).\nFor information on how to view the custom fields, see the [Get Users List](https://developer.rocket.chat/reference/api/rest-api/endpoints/user-management/users-endpoints/get-users-list) endpoint.',
        ),
      }).describe(
        'The object that includes the user information to update with the following parameters. Note: If you provide an empty object, the user details are returned.',
      ),
      'confirmRelinquish?': type('boolean').describe(
        "Top-level body parameter (not inside `data`). Only used when `data.active` is `false`. Set to `true` to deactivate the user even if they are the last owner of a room, or the only member of a private room.\nIf the room has other active members, the member who joined earliest becomes the new owner. If the user is the only member of a private room, or no other active member can take ownership, that room is deleted, together with every discussion that belongs to it. Public channels are not deleted.\nIf omitted or `false` and the user is the last owner of any room, the request fails with `user-last-owner` and the user's active status is not changed.",
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'user?': type({
        '_id?': 'string',
        'createdAt?': 'string',
        'username?': 'string',
        'emails?': type(type({ 'address?': 'string', 'verified?': 'boolean' })).array(),
        'type?': 'string',
        'roles?': 'string[]',
        'status?': 'string',
        'active?': 'boolean',
        'inactiveReason?': 'string',
        'name?': 'string',
        '_updatedAt?': 'string',
        '__rooms?': 'string[]',
        'requirePasswordChange?': 'boolean',
        'settings?': type({}),
        'statusText?': 'string',
        'livechatStatusSystemModified?': 'boolean',
        'statusLivechat?': 'string',
      }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1UsersUpdateOwnBasicInfoHandler = defineHandler({
  header: {
    '~standard': type({
      'x-user-id': 'string',
      'x-auth-token': 'string',
      'x-2fa-code?': 'string',
      'x-2fa-method?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      data: type({
        'email?': type('string').describe('Email ID of the user.'),
        'newPassword?': type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The new password of the user. Up to 256 characters.'),
        'currentPassword?': type('string').describe(
          'The password for the user encrypted in SHA256.',
        ),
        'nickname?': type('string').describe('The nickname of the user.'),
        'bio?': type('string').describe('The bio of the user.'),
        'username?': type('string').describe('The username of the user.'),
        'name?': type('string').describe('Name of the user.'),
        'statusType?': type('string').describe(
          'The status type of the user. It can be `online`, `busy`, `away`, or `offline`.',
        ),
        'statusText?': type('string').describe('The status text of the user.'),
        'phones?': type(
          type(
            type({
              number: type('string').describe('The phone number. Spaces are removed.'),
              'label?': type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                )
                .describe('A label for the number, for example `Work`.'),
            }),
          ).array(),
        )
          .and(type('unknown[] <= 10'))
          .describe("The user's phone numbers. Up to 10 numbers, each with an optional label."),
      }).describe(
        'An object of user data to be updated with the following parameters. If you enter an empty string, the user details are returned.',
      ),
      'customFields?': type({}).describe(
        'Any custom fields the user should have on their account. You must define the custom fields in the workspace settings.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'user?': type({
        '_id?': 'string',
        'createdAt?': 'string',
        'services?': type({
          'password?': type({ 'bcrypt?': 'string' }),
          'email2fa?': type({ 'enabled?': 'boolean', 'changedAt?': 'string' }),
          'resume?': type({
            'loginTokens?': type(
              type({
                'when?': 'string',
                'hashedToken?': 'string',
                'twoFactorAuthorizedHash?': 'string',
                'twoFactorAuthorizedUntil?': 'string',
              }),
            ).array(),
          }),
          'email?': type({
            'verificationTokens?': type(
              type({ 'token?': 'string', 'address?': 'string', 'when?': 'string' }),
            ).array(),
          }),
          'totp?': type({ 'enabled?': 'boolean' }),
          'passwordHistory?': 'string[]',
        }),
        'username?': 'string',
        'emails?': type(type({ 'address?': 'string', 'verified?': 'boolean' })).array(),
        'type?': 'string',
        'status?': 'string',
        'active?': 'boolean',
        '_updatedAt?': 'string',
        '__rooms?': 'string[]',
        'roles?': 'string[]',
        'name?': 'string',
        'settings?': type({
          'preferences?': type({ 'themeAppearence?': 'string' }),
          'profile?': type({}),
        }),
        'lastLogin?': 'string',
        'statusConnection?': 'string',
        'utcOffset?': 'number.integer',
        'banners?': type({
          'versionUpdate-6_0_0?': type({
            'id?': 'string',
            'priority?': 'number.integer',
            'title?': 'string',
            'text?': 'string',
            'textArguments?': 'string[]',
            'link?': 'string',
            'modifiers?': type(type({})).array(),
            'read?': 'boolean',
          }),
          'versionUpdate-6_2_8?': type({
            'id?': 'string',
            'priority?': 'number.integer',
            'title?': 'string',
            'text?': 'string',
            'textArguments?': 'string[]',
            'link?': 'string',
            'modifiers?': type(type({})).array(),
          }),
        }),
        'statusDefault?': 'string',
        'statusText?': 'string',
        'operator?': 'boolean',
        'livechatStatusSystemModified?': 'boolean',
        'statusLivechat?': 'string',
        'livechatCount?': 'number.integer',
        'livechat?': type({ 'maxNumberSimultaneousChat?': 'string' }),
        'bio?': 'string',
        'nickname?': 'string',
      }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1UsersInfoHandler = defineHandler({
  query: {
    '~standard': type({
      'userId?': 'string',
      'username?': 'string',
      'importId?': 'string',
      'includeUserRooms?': 'string',
      'email?': 'string',
      'sipExtension?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'user?': type({
        '_id?': 'string',
        'createdAt?': 'string',
        'username?': 'string',
        'emails?': type(type({ 'address?': 'string', 'verified?': 'boolean' })).array(),
        'type?': 'string',
        'status?': 'string',
        'active?': 'boolean',
        'roles?': 'string[]',
        'name?': 'string',
        'requirePasswordChange?': 'boolean',
        'lastLogin?': 'string',
        'statusConnection?': 'string',
        'utcOffset?': 'number.integer',
        'sipExtension?': type('string').describe(
          "The user's SIP extension (formerly `freeSwitchExtension`).",
        ),
        'phones?': type(
          type(
            type({
              number: type('string').describe('The phone number. Spaces are removed.'),
              'label?': type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                )
                .describe('A label for the number, for example `Work`.'),
            }),
          ).array(),
        )
          .and(type('unknown[] <= 10'))
          .describe(
            "The user's phone numbers. Up to 10 numbers, each with an optional label. Phones are returned only when the caller can see the user's full profile, for example their own user.",
          ),
        'canViewAllInfo?': 'boolean',
      }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1UsersListHandler = defineHandler({
  query: {
    '~standard': type({
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': 'string',
      'email?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      ).or('null'),
      'username?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      ).or('null'),
      'customFields?': type({ '[string]': 'string' }),
      'includeCustomFields?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'users?': type(
        type({
          '_id?': 'string',
          'username?': 'string',
          'emails?': type(type({ 'address?': 'string', 'verified?': 'boolean' })).array(),
          'type?': 'string',
          'status?': 'string',
          'active?': 'boolean',
          'roles?': 'string[]',
          'name?': 'string',
          'lastLogin?': type('string').describe('Returned only for users who have logged in.'),
          'nameInsensitive?': 'string',
          'avatarETag?': 'string',
          'customFields?': type({}).describe(
            'Returned only when `includeCustomFields` is `true` and the user has custom fields.',
          ),
        }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1UsersSetAvatarHandler = defineHandler({
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  form: {
    '~standard': type({
      image: type('File').describe('The image file to upload as the new avatar.'),
      'service?': type('string').describe(
        'Optional. The name of the OAuth/external service the avatar originates from (e.g. `google`, `github`, `url`). Stored as `avatarOrigin`. ',
      ),
      'userId?': type('string').describe(
        'The ID or username of the user. If not provided, the avatar of the user who is sending the request is updated.',
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      avatarUrl: type('string').describe('Enter the image URL you want to set as the user avatar.'),
      'userId?': type('string').describe(
        'The ID or username of the user. If not provided, the avatar of the user who is sending the request is updated. Alternatively, you can enter the `username` parameter.',
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const getApiV1UsersGetAvatarHandler = defineHandler({
  query: { '~standard': type({ userId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
})

export const postApiV1UsersResetAvatarHandler = defineHandler({
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  json: {
    '~standard': type({
      userId: type('string').describe(
        'The user ID. Alternatively, you can enter the `username` parameter.',
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postApiV1UsersSetStatusHandler = defineHandler({
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  json: {
    '~standard': type({
      'message?': type('string').describe(
        "The user's status message. At least one of the `message` or `status` parameters is required.",
      ),
      'status?': type('string').describe(
        "The user's status like `online`, `away`, `busy`, or `offline`. At least one of the `message` or `status` parameters is required.",
      ),
      'expiresAt?': type('string').describe(
        "Date as an ISO 8601 string. Sets an expiration time for the status. When this time passes, the presence engine restores the user's previous status. Must be a future date. Omit this parameter to keep the status until it is changed again.",
      ),
      'userId?': type('string').describe(
        "The user ID for which you want to set the status. You don't need to add this if you are setting the status for yourself. Alternatively, you can use the `username` parameter and enter the username for which you want to set the status.",
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const getApiV1UsersGetStatusHandler = defineHandler({
  query: { '~standard': type({ 'userId?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      '_id?': type('string').describe('The user ID.'),
      'connectionStatus?': type('string').describe(
        "The connection status. Returned when requesting the authenticated user's own status.",
      ),
      'status?': 'string',
      'statusSource?': type('string').describe(
        'The claim that set the current status. One of `internal`, `manual`, or `external`. Omitted when the user has no recorded status source.',
      ),
      'statusExpiresAt?': type('string').describe(
        'Date as an ISO 8601 string indicating when the current status expires. Omitted when the status has no expiration.',
      ),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1UsersSetActiveStatusHandler = defineHandler({
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  json: {
    '~standard': type({
      activeStatus: type('boolean').describe('The value of the active status.'),
      userId: type('string').describe('The user ID whose status value is to be changed.'),
      'confirmRelinquish?': type('boolean').describe(
        'Only used when `activeStatus` is `false`. Set to `true` to deactivate the user even if they are the last owner of a room, or the only member of a private room. If omitted or `false` and the user is the last owner of any room, the request fails with `user-last-owner`.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'user?': type({ '_id?': 'string', 'active?': 'boolean' }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1UsersDeactivateIdleHandler = defineHandler({
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  json: {
    '~standard': type({
      daysIdle: type('number.integer').describe('The number of days that the user is idle.'),
      'role?': type('string').describe('The user role.'),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'count?': 'number.integer', 'success?': 'boolean' })['~standard'],
  },
})

export const getApiV1UsersGetPresenceHandler = defineHandler({
  query: { '~standard': type({ 'userId?': 'string' })['~standard'] },
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  response: { '~standard': type({ 'presence?': 'string', 'success?': 'boolean' })['~standard'] },
})

export const getApiV1UsersPresenceHandler = defineHandler({
  query: { '~standard': type({ 'from?': 'string', 'ids?': 'string' })['~standard'] },
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'users?': type(
        type({
          '_id?': 'string',
          'name?': 'string',
          'username?': 'string',
          'status?': 'string',
          'utcOffset?': 'number.integer',
          'statusText?': type('string').describe("The user's status message."),
          'statusSource?': type('string').describe(
            "The claim that set the user's current status. One of `internal`, `manual`, or `external` (priority order: `internal` > `manual` > `external`). Omitted when the user has no recorded status source.",
          ),
          'statusExpiresAt?': type('string').describe(
            "Date as an ISO 8601 string indicating when the user's current status expires. Omitted when the status has no expiration.",
          ),
          'avatarETag?': 'string',
        }),
      ).array(),
      'full?': 'boolean',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1UsersDeleteHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      userId: type('string').describe(
        'The `userId` of the user. Alternatively, you can use the `username` property and value.',
      ),
      'confirmRelinquish?': type('boolean').describe(
        'Deletes the user, even if they are the last owner of a room. By default, it is set to `false`.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'success?': 'boolean',
      'deletedRooms?': type(type({}))
        .array()
        .describe('The rooms deleted as part of the user deletion process.'),
    })['~standard'],
  },
})

export const postApiV1UsersDeleteOwnAccountHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      password: type('string').describe('The password of user (encrypted in SHA256).'),
      'confirmRelinquish?': type('boolean').describe(
        'Deletes own account even if user is the last owner of a room.',
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postApiV1UsersCreateTokenHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      userId: type('string').describe('The ID of the user you want to generate a token for.'),
      secret: type('string').describe(
        'The secret defined in the `CREATE_TOKENS_FOR_USERS_SECRET` <a href="https://docs.rocket.chat/docs/deployment-environment-variables" target="_blank">environment variable</a>. Without the valid secret, you can\'t access this endpoint.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type({ 'userId?': 'string', 'authToken?': 'string' }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1UsersGetPreferencesHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'preferences?': type({
        'newRoomNotification?': 'string',
        'newMessageNotification?': 'string',
        'muteFocusedConversations?': 'boolean',
        'useEmojis?': 'boolean',
        'convertAsciiEmoji?': 'boolean',
        'saveMobileBandwidth?': 'boolean',
        'collapseMediaByDefault?': 'boolean',
        'autoImageLoad?': 'boolean',
        'emailNotificationMode?': 'string',
        'roomsListExhibitionMode?': 'string',
        'unreadAlert?': 'boolean',
        'notificationsSoundVolume?': 'number.integer',
        'desktopNotifications?': 'string',
        'mobileNotifications?': 'string',
        'enableAutoAway?': 'boolean',
        'highlights?': type(type({})).array(),
        'desktopNotificationDuration?': 'number.integer',
        'viewMode?': 'number.integer',
        'hideUsernames?': 'boolean',
        'hideRoles?': 'boolean',
        'hideAvatars?': 'boolean',
        'hideFlexTab?': 'boolean',
        'sendOnEnter?': 'string',
        'roomCounterSidebar?': 'boolean',
      }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1UsersSetPreferencesHandler = defineHandler({
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  json: {
    '~standard': type({
      'userId?': type('string').describe(
        'The user ID whose preferences you want to change. If an ID is not provided, the preferences will be set for the user who is sending the request.',
      ),
      data: type({
        'language?': type('string').describe('The preferred language for the user.'),
        'newRoomNotification?': type('string').describe(
          'Set the sound for new room notifications. The notification sounds are customizable, you can check the preferences in your workspace account for the list of options available.',
        ),
        'newMessageNotification?': type('string').describe(
          'New message notification sound. The notification sounds are customizable, you can check the preferences in your workspace account for the list of options available.',
        ),
        'muteFocusedConversations?': type('boolean').describe(
          'When set to true, open and active rooms will not create notification sounds.',
        ),
        'clockMode?': type('number.integer').describe(
          'The valid display formats for the clock. You can enter the values 0, 1, or 2.\n* `0`: System default\n* `1`: 12-hour clock\n* `2`: 24-hour clock',
        ),
        'useEmojis?': type('boolean').describe(
          'A boolean value that indicates whether the user has enabled the option to use emojis.',
        ),
        'convertAsciiEmoji?': type('boolean').describe(
          'A boolean value that indicates whether the user has enabled the option to convert ASCII emojis.',
        ),
        'saveMobileBandwidth?': type('boolean').describe(
          'A boolean value that indicates whether the user has enabled the option to save mobile bandwidth.',
        ),
        'collapseMediaByDefault?': type('boolean').describe(
          'A boolean value that indicates whether the user has enabled the option to collapse media by default.',
        ),
        'autoImageLoad?': type('boolean').describe(
          'A boolean value indicates whether the user has enabled the option to load images automatically.',
        ),
        'emailNotificationMode?': type('string').describe(
          'The preferred mode for email notifications. The options are:\n  * `all`: Get desktop notifications for all messages.\n  * `mentions`: Get the notifications only for mentions.\n  * `nothing`: Get no desktop notifications.',
        ),
        'unreadAlert?': type('boolean').describe(
          'A boolean value indicates whether the user has enabled the option.',
        ),
        'notificationsSoundVolume?': type('number.integer').describe(
          'The sound volume for notifications.',
        ),
        'desktopNotifications?': type('string').describe(
          'The type of desktop notifications.\n* `all`: Get desktop notifications for all messages.\n* `mentions`: Get the notifications only for mentions.\n* `nothing`: Get no desktop notifications.',
        ),
        'pushNotifications?': type('string').describe(
          'The type of push notifications.\n* `all`: Get push notifications for all messages.\n* `mentions`: Get the notifications only for mentions.\n* `nothing`: Get no push notifications.',
        ),
        'enableAutoAway?': type('boolean').describe(
          'A boolean value that indicates whether the user has enabled the option to update the status as away after a certain amount of idle time.',
        ),
        'highlights?': type('string[]').describe(
          'The message highlights section. You will be notified when someone mentions a word or phrase that you add here. Highlight words are not case-sensitive.',
        ),
        'messageViewMode?': type('number.integer').describe(
          'The preferred view mode for the messages i. The available options are:\n  * `0` - Normal\n  * `1` - Cozy\n  * `2` - Compact',
        ),
        'hideUsernames?': type('boolean').describe(
          'A boolean value that indicates whether the user has enabled the option to hide usernames.',
        ),
        'hideRoles?': type('boolean').describe(
          'A boolean value that indicates whether the user has enabled the option to hide roles.',
        ),
        'displayAvatars?': type('boolean').describe(
          'A boolean value that indicates whether the user has enabled the option to display user avatars.',
        ),
        'hideFlexTab?': type('boolean').describe(
          'A boolean value that indicates whether the user has enabled the option to automatically close the right sidebar in rooms when you click outside them.',
        ),
        'sendOnEnter?': type('string').describe(
          'Set how you want the **Enter** key to behave when sending messages.\n\n* `normal` - Send messages with the **Enter** key.\n* `alternative` - Send messages with **Enter** + **Ctrl/Alt/Shift/Cmd**.\n* `desktop` - Send messages with **Enter** only on the desktop.',
        ),
        'idleTimeLimit?': type('number.integer').describe(
          'The time limit that is to be considered as idle time. After this time, the user status changes to `away`.',
        ),
        'sidebarShowFavorites?': type('boolean').describe(
          'A boolean value that indicates whether the user has enabled the option to show favorites on the sidebar.',
        ),
        'sidebarShowUnread?': type('boolean').describe(
          'A boolean value that indicates whether the user has enabled the option to show unread messages in the sidebar.',
        ),
        'statusVisibilityDenied?': type('string[]').describe(
          'The usernames of users who cannot see your presence and status message. Send an empty array to clear the list.',
        ),
        'sidebarSortby?': type('string').describe(
          'To sort the messages in the sidebar alphabetically or by activity. The values can be:\n  * `activity`\n  * `alphabetical`',
        ),
        'sidebarViewMode?': type('string').describe(
          'The view mode of the sidebar. The values can be:\n  * `extended`\n  * `medium`\n  * `condensed`',
        ),
        'sidebarDisplayAvatar?': type('boolean').describe(
          'A boolean value that indicates whether the user has enabled the option to display avatars in the sidebar.',
        ),
        'sidebarGroupByType?': type('boolean').describe(
          'A boolean value that indicates whether the user has enabled the option to show the grouped values in the sidebar.',
        ),
        'sidebarCategories?': type(
          type({
            _id: type('string').describe(
              'The category ID. For system groups, this is the group key, for example `Favorites`, `Channels`, `Direct_Messages`, `Discussions`, or `Teams`.',
            ),
            name: type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
              .describe('The category name.'),
            'default?': type('boolean').describe(
              'Whether the entry is a system group rather than a custom category.',
            ),
            'showUnreads?': type('boolean').describe(
              'Whether to show unread rooms in the category.',
            ),
            'keepUnreadsOnTop?': type('boolean').describe(
              'Whether to keep unread rooms at the top of the category.',
            ),
            '+': 'reject',
          }),
        )
          .array()
          .describe(
            'The full, ordered list of sidebar categories for the user. The array replaces the stored list, so include every category you want to keep. Each entry is either a system group (such as `Favorites` or `Channels`) marked with `default: true`, or a custom category created by the user.\n\nCustom category names are trimmed and must contain 1 to 30 characters, and `_id` values must be unique in the array. Otherwise, the request fails with `error-invalid-param`. Custom categories are available in Commercial, Government, and Defense plans.',
          ),
        'dontAskAgainList?': type(type({ 'action?': 'string', 'label?': 'string' }))
          .array()
          .describe(
            'This field stores all the "warnings" a user opted not to be displayed again. An example where this works is when hiding a room.\n"dontAskAgainList\\":[{\\"action\\":\\"hideRoom\\",\\"label\\":\\"Hide\\"}]"',
          ),
        'notifyCalendarEvents?': type('boolean').describe(
          'If you are using Outlook Calendar in your workspace, you can enable or disable calendar event notifications using this parameter.',
        ),
        'themeAppearence?': type('string').describe(
          'Set your preferrred workspace theme. The options are:\r\n* `light`\r\n* `dark`\r\n* `auto`\r\n* `high-contrast`',
        ),
        'masterVolume?': type('number').describe(
          'Control the volume for all sounds coming from your workspace.',
        ),
        'alsoSendThreadToChannel?': type('string').describe(
          'When replying to a thread, select how your replies should be sent to the room:\r\n* `never`: Thread replies are not sent to the channel.\r\n* `always`: Thread replies are sent to the channel.\r\n* `default`: Defaults to the workspace settings set by the admin.',
        ),
        'desktopNotificationRequireInteraction?': type('boolean').describe(
          'When set to true, notifications will remain in the notification panel until they are visited or closed.',
        ),
        'showThreadsInMainChannel?': type('boolean').describe(
          "When set to true, all replies under a thread will also be displayed directly in the main room. When disabled, they're displayed based on the sender's choice.",
        ),
        'fontSize?': type('string').describe(
          'Set the font size. The options are:\r\n* `small`\r\n* `medium`\r\n* `large`',
        ),
        'receiveLoginDetectionEmail?': type('boolean').describe(
          'Set this option to true to get an email notification whenever a login is made to your account.',
        ),
        'omnichannelTranscriptPDF?': type('boolean').describe(
          'Set to true to always export the transcript as PDF at the end of Omnichannel conversations.',
        ),
        'omnichannelTranscriptEmail?': type('boolean').describe(
          'Set to true to always send the transcript to contacts at the end of conversations.',
        ),
        'omnichannelHideConversationAfterClosing?': type('boolean').describe(
          'Set to true to redirect agents to the home page after closing a conversation.',
        ),
        'enableMobileRinging?': type('boolean').describe(
          'If you are using the Rocket.Chat Voice feature, you can set this parameter to true for mobile call notifications.',
        ),
        'utcOffset?': type('number').describe(
          "The user's UTC offset in hours. Used to localize times such as notification schedules.",
        ),
      }).describe('The object with the following preference details.'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'user?': type({
        '_id?': 'string',
        'settings?': type({
          'preferences?': type({
            'enableAutoAway?': 'boolean',
            'idleTimeLimit?': 'number.integer',
            'desktopNotificationRequireInteraction?': 'boolean',
            'desktopNotifications?': 'string',
            'pushNotifications?': 'string',
            'unreadAlert?': 'boolean',
            'useEmojis?': 'boolean',
            'convertAsciiEmoji?': 'boolean',
            'autoImageLoad?': 'boolean',
            'saveMobileBandwidth?': 'boolean',
            'collapseMediaByDefault?': 'boolean',
            'hideUsernames?': 'boolean',
            'hideRoles?': 'boolean',
            'hideFlexTab?': 'boolean',
            'displayAvatars?': 'boolean',
            'sidebarGroupByType?': 'boolean',
            'sidebarCategories?': type(
              type({
                '_id?': 'string',
                'name?': 'string',
                'default?': 'boolean',
                'showUnreads?': 'boolean',
                'keepUnreadsOnTop?': 'boolean',
              }),
            )
              .array()
              .describe(
                'The sidebar categories saved for the user, including system groups and custom categories, in display order.',
              ),
            'sidebarViewMode?': 'string',
            'sidebarDisplayAvatar?': 'boolean',
            'sidebarShowUnread?': 'boolean',
            'sidebarSortby?': 'string',
            'statusVisibilityDenied?': type('string[]').describe(
              "The usernames of users who cannot see the authenticated user's presence and status message. Returned only to the authenticated user when the feature is enabled and the list is not empty.",
            ),
            'showMessageInMainThread?': 'boolean',
            'sidebarShowFavorites?': 'boolean',
            'sendOnEnter?': 'string',
            'messageViewMode?': 'number.integer',
            'emailNotificationMode?': 'string',
            'newRoomNotification?': 'string',
            'newMessageNotification?': 'string',
            'muteFocusedConversations?': 'boolean',
            'notificationsSoundVolume?': 'number.integer',
            'enableMessageParserEarlyAdoption?': 'boolean',
            'mobileNotifications?': 'string',
            'desktopNotificationDuration?': 'number.integer',
            'dontAskAgainList?': type(type({})).array(),
            'highlights?': type(type({})).array(),
            'language?': 'string',
          }),
        }),
      }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1UsersForgotPasswordHandler = defineHandler({
  json: {
    '~standard': type({ email: type('string').describe('The email to send password reset link.') })[
      '~standard'
    ],
  },
  response: { '~standard': type({ 'status?': 'string' })['~standard'] },
})

export const getApiV1UsersGetUsernameSuggestionHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: { '~standard': type({ 'result?': 'string', 'success?': 'boolean' })['~standard'] },
})

export const getApiV1UsersGetAvatarSuggestionHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'suggestions?': type({
        'google?': type({
          'service?': 'string',
          'url?': 'string',
          'blob?': 'string',
          'contentType?': 'string',
        }),
      }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1UsersCheckUsernameAvailabilityHandler = defineHandler({
  query: { '~standard': type({ username: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: { '~standard': type({ 'result?': 'boolean', 'success?': 'boolean' })['~standard'] },
})

export const postApiV1UsersGeneratePersonalAccessTokenHandler = defineHandler({
  header: {
    '~standard': type({
      'x-auth-token': 'string',
      'x-user-id': 'string',
      'x-2fa-code?': 'string',
      'x-2fa-method?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      tokenName: type('string').describe('The name of the token.'),
      'bypassTwoFactor?': type('boolean').describe(
        'If 2FA requirement should be ignored when using this token.',
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'token?': 'string', 'success?': 'boolean' })['~standard'] },
})

export const postApiV1UsersRegeneratePersonalAccessTokenHandler = defineHandler({
  header: {
    '~standard': type({
      'x-auth-token': 'string',
      'x-user-id': 'string',
      'x-2fa-code?': 'string',
      'x-2fa-method?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({ tokenName: type('string').describe('The name of the token.') })[
      '~standard'
    ],
  },
  response: { '~standard': type({ 'token?': 'string', 'success?': 'boolean' })['~standard'] },
})

export const getApiV1UsersGetPersonalAccessTokensHandler = defineHandler({
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'tokens?': type(
        type({ 'name?': 'string', 'createdAt?': 'string', 'lastTokenPart?': 'string' }),
      ).array(),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1UsersRemovePersonalAccessTokenHandler = defineHandler({
  header: {
    '~standard': type({
      'x-auth-token': 'string',
      'x-user-id': 'string',
      'x-2fa-code?': 'string',
      'x-2fa-method?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({ tokenName: type('string').describe('The name of the token.') })[
      '~standard'
    ],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const getApiV1UsersRequestDataDownloadHandler = defineHandler({
  query: {
    '~standard': type({
      'fullExport?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'requested?': 'boolean',
      'exportOperation?': type({
        '_id?': 'string',
        'createdAt?': 'string',
        'userId?': 'string',
        'roomList?': type(
          type({
            'roomId?': 'string',
            'roomName?': 'string',
            'userId?': 'string | null',
            'exportedCount?': 'number.integer',
            'status?': 'string',
            'targetFile?': 'string',
            'type?': 'string',
          }),
        ).array(),
        'status?': 'string',
        'exportPath?': 'string',
        'assetsPath?': 'string',
        'fileList?': type(type({})).array(),
        'generatedFile?': 'string',
        'fullExport?': 'boolean',
        '_updatedAt?': 'string',
      }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1UsersLogoutOtherClientsHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({ 'token?': 'string', 'tokenExpires?': 'string', 'success?': 'boolean' })[
      '~standard'
    ],
  },
})

export const getApiV1UsersAutocompleteHandler = defineHandler({
  query: { '~standard': type({ selector: type({}) })['~standard'] },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'items?': type(
        type({
          '_id?': 'string',
          'username?': 'string',
          'status?': 'string',
          'name?': 'string',
          'nickname?': 'string',
        }),
      ).array(),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1UsersRemoveOtherTokensHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postApiV1UsersResetE2EKeyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-auth-token': 'string',
      'x-user-id': 'string',
      'x-2fa-code?': 'string',
      'x-2fa-method?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'userId?': type('string').describe(
        "The `userId` of the user whose e2e key you want to reset. You can also use the `username` parameter. If you don't enter a value, the sender's E2E value is reset.",
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postApiV1UsersResetTOTPHandler = defineHandler({
  header: {
    '~standard': type({
      'x-auth-token': 'string',
      'x-user-id': 'string',
      'x-2fa-code?': 'string',
      'x-2fa-method?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'userId?': type('string').describe(
        "The `userId` of the user whose TOTP you want to reset. You can also use the username. If you do not enter a value, the sender's TOTP is reset.",
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const getApiV1UsersListTeamsHandler = defineHandler({
  query: { '~standard': type({ userId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'teams?': type(
        type({
          '_id?': 'string',
          'name?': 'string',
          'type?': 'number.integer',
          'createdAt?': 'string',
          'createdBy?': type({ '_id?': 'string', 'username?': 'string' }),
          '_updatedAt?': 'string',
          'roomId?': 'string',
          'isOwner?': 'boolean',
        }),
      ).array(),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1ModerationReportUserHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      userId: type('string').describe('The ID of the user to be reported.'),
      description: type('string').describe('The reason for reporting the user.'),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postApiV1UsersLogoutHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      'userId?': type('string').describe('Enter the user ID to be logged out.'),
    })['~standard'],
  },
  response: { '~standard': type({ 'message?': 'string', 'success?': 'boolean' })['~standard'] },
})

export const postApiV1LdapSyncNowHandler = defineHandler({
  header: {
    '~standard': type({
      'x-auth-token': 'string',
      'x-user-id': 'string',
      'x-2fa-code?': 'string',
      'x-2fa-method?': 'string',
    })['~standard'],
  },
  response: { '~standard': type({ 'message?': 'string', 'success?': 'boolean' })['~standard'] },
})

export const postApiV1LdapTestConnectionHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: { '~standard': type({ 'message?': 'string', 'success?': 'boolean' })['~standard'] },
})

export const postApiV1LdapTestSearchHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      username: type('string').describe('The username that you want to search.'),
    })['~standard'],
  },
  response: { '~standard': type({ 'message?': 'string', 'success?': 'boolean' })['~standard'] },
})

export const getApiV1AvatarSubjectHandler = defineHandler({
  param: { '~standard': type({ subject: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'format?': 'string',
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'rc_uid?': 'string',
      'rc_token?': 'string',
    })['~standard'],
  },
})

export const postApiV1UsersSendWelcomeEmailHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      email: type('string').describe(
        "The user's email address to which you want to send the welcome email.",
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postApiV1SendInvitationEmailHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      emails: type('string[]').describe(
        'Enter the list of emails to which you want to send the invitation.',
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postApiV1UsersSendConfirmationEmailHandler = defineHandler({
  json: {
    '~standard': type({
      email: type('string').describe('Enter the email address that needs to be verified.'),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postApiV1UsersVerifyEmailHandler = defineHandler({
  json: {
    '~standard': type({
      token: type('string').describe('The email verification token the user received by email.'),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const getApiV1UsersListByStatusHandler = defineHandler({
  query: {
    '~standard': type({
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': 'unknown',
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'status?': 'string',
      'hasLoggedIn?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'type?': 'string',
      'roles[]?': 'string',
      'searchTerm?': 'string',
      'inactiveReason[]?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'users?': type(
        type({
          '_id?': 'string',
          'username?': 'string',
          'emails?': type(type({ 'address?': 'string', 'verified?': 'boolean' })).array(),
          'type?': 'string',
          'roles?': 'string[]',
          'status?': 'string',
          'active?': 'boolean',
          'name?': 'string',
          'lastLogin?': 'string',
          'avatarETag?': 'string',
        }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1SamlParseMetadataHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      url: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('The URL of the SAML IdP metadata document.'),
      '+': 'reject',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'entryPoint?': type('string').describe(
        'The IdP URL where Rocket.Chat sends SAML sign-in requests.',
      ),
      'idpSLORedirectURL?': type('string').describe(
        'The IdP URL where Rocket.Chat sends SAML sign-out requests.',
      ),
      'cert?': type('string').describe('The IdP signing certificate in PEM format.'),
      'identifierFormat?': type('string').describe(
        'The first SAML NameID format found in the metadata. The SAML settings page applies this value when the Enterprise-only Identifier Format setting is available.',
      ),
      warnings: type('string[]').describe(
        'Warnings about missing or multiple usable values in the metadata.',
      ),
      success: 'true',
      '+': 'reject',
    })['~standard'],
  },
})
