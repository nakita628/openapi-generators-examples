import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const apiHandler = new Hono()
  .get(
    '/api/v1/permissions.listAll',
    sValidator('query', type({ 'updatedSince?': 'string' })),
    sValidator('header', type({ 'x-user-id': 'string', 'x-auth-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/permissions.update',
    sValidator('header', type({ 'x-user-id': 'string', 'x-auth-token': 'string' })),
    sValidator(
      'json',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/permissions.addRole',
    sValidator('header', type({ 'x-user-id': 'string', 'x-auth-token': 'string' })),
    sValidator(
      'json',
      type({
        permissionId: type('string').describe('The permission ID.'),
        role: type('string').describe(
          'The role to grant the permission to. For default Rocket.Chat roles, enter the role name, such as `admin` or `user`. For custom roles, enter the role ID.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/permissions.removeRole',
    sValidator('header', type({ 'x-user-id': 'string', 'x-auth-token': 'string' })),
    sValidator(
      'json',
      type({
        permissionId: type('string').describe('The permission ID.'),
        role: type('string').describe(
          'The role to revoke the permission from. For default Rocket.Chat roles, enter the role name, such as `admin` or `user`. For custom roles, enter the role ID.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/roles.create',
    sValidator('header', type({ 'x-user-id': 'string', 'x-auth-token': 'string' })),
    sValidator(
      'json',
      type({
        name: type('string').describe("Enter the new role's name."),
        'scope?': type('string').describe(
          "The new role's scope. The scope can either be Users (user level) or Subscriptions (room level). The default value is `Users`.",
        ),
        'description?': type('string').describe('Enter a description for the new role.'),
        'mandatory2fa?': type('boolean').describe(
          'Whether the role should have a mandatory 2FA. The default value is `false`. If set to true, users assigned to this role are prompted to enter a 2FA code for certain activities.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/roles.update',
    sValidator('header', type({ 'x-user-id': 'string', 'x-auth-token': 'string' })),
    sValidator(
      'json',
      type({
        roleId: type('string').describe('The role ID that you want to update.'),
        name: type('string').describe('The updated name of the role.'),
        'scope?': type('string').describe(
          'The updated  scope of the role. The scope can either be Users (user level) or Subscriptions (room level). The default value is `Users`.',
        ),
        'description?': type('string').describe('Updated description for the role.'),
        'mandatory2fa?': type('boolean').describe(
          'Whether the role should have a mandatory 2FA. The default value is `false`. If set to true, users assigned to this role are prompted to enter a 2FA code for certain activities.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/roles.addUserToRole',
    sValidator('header', type({ 'x-user-id': 'string', 'x-auth-token': 'string' })),
    sValidator(
      'json',
      type({
        'roleId?': type('string').describe('The ID of an existing role.'),
        username: type('string').describe('The user name.'),
        'roomId?': type('string').describe(
          'The ID of the room where the user should be assigned a role, if it is a room role.',
        ),
        roleName: 'unknown',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/roles.getUsersInRole',
    sValidator(
      'query',
      type({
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
      }),
    ),
    sValidator('header', type({ 'x-user-id': 'string', 'x-auth-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/roles.list',
    sValidator('header', type({ 'x-user-id': 'string', 'x-auth-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/roles.sync',
    sValidator(
      'query',
      type({
        'updatedSince?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
    sValidator('header', type({ 'x-user-id': 'string', 'x-auth-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/roles.delete',
    sValidator('header', type({ 'x-user-id': 'string', 'x-auth-token': 'string' })),
    sValidator('json', type({ roleId: type('string').describe('The ID of an existing role.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/roles.removeUserFromRole',
    sValidator('header', type({ 'x-user-id': 'string', 'x-auth-token': 'string' })),
    sValidator(
      'json',
      type({
        roleId: type('string').describe('The ID of an existing role.'),
        username: type('string').describe('The username for which you want to remove the role.'),
        'scope?': type('string').describe(
          'Optionally, you can also provide the role scope. The options are `Users` and `Subscriptions`.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/roles.getUsersInPublicRoles',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.create',
    sValidator('header', type({ 'x-user-id': 'string', 'x-auth-token': 'string' })),
    sValidator(
      'json',
      type({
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
          "Should the user's email address be verified when created? It is set to `false` by default.",
        ),
        'customFields?': type({}).describe(
          'A valid JSON object of key-value pairs consisting of additional fields to be\nadded during user registration. By default, the value is `undefined`.\nTo save custom fields, you must first define them in the [workspace admin settings](https://docs.rocket.chat/use-rocket.chat/workspace-administration/settings/accounts/custom-fields).\nFor information on how to view the custom fields, see the [Get Users List](https://developer.rocket.chat/reference/api/rest-api/endpoints/user-management/users-endpoints/get-users-list) endpoint.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.register',
    sValidator(
      'json',
      type({
        username: type('string').describe('The username for the user.'),
        email: type('string').describe('The email for the user.'),
        pass: type('string').describe('The password for the user.'),
        name: type('string').describe(
          'The name of the user. \nThe value can be an empty string if `Require Name For Signup` is disabled in [account registration](https://docs.rocket.chat/use-rocket.chat/workspace-administration/settings/accounts#registration).',
        ),
        'secretURL?': type('string').describe(
          'You may have been provided with a secret URL. It includes a string appended to the registration URL. For example, `https://workspacedomain.com/register/my-secret-code`. For this parameter, enter the additional string at the end of the URL.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.update',
    sValidator(
      'header',
      type({
        'x-user-id': 'string',
        'x-auth-token': 'string',
        'x-2fa-code': 'string',
        'x-2fa-method': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.updateOwnBasicInfo',
    sValidator(
      'header',
      type({
        'x-user-id': 'string',
        'x-auth-token': 'string',
        'x-2fa-code?': 'string',
        'x-2fa-method?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users.info',
    sValidator(
      'query',
      type({
        'userId?': 'string',
        'username?': 'string',
        'importId?': 'string',
        'includeUserRooms?': 'string',
        'email?': 'string',
        'sipExtension?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users.list',
    sValidator(
      'query',
      type({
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
        'includeCustomFields?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.setAvatar',
    sValidator('header', type({ 'x-user-id': 'string', 'x-auth-token': 'string' })),
    sValidator(
      'json',
      type({
        avatarUrl: type('string').describe(
          'Enter the image URL you want to set as the user avatar.',
        ),
        'userId?': type('string').describe(
          'The ID or username of the user. If not provided, the avatar of the user who is sending the request is updated. Alternatively, you can enter the `username` parameter.',
        ),
      }),
    ),
    sValidator(
      'form',
      type({
        image: type('File').describe('The image file to upload as the new avatar.'),
        'service?': type('string').describe(
          'Optional. The name of the OAuth/external service the avatar originates from (e.g. `google`, `github`, `url`). Stored as `avatarOrigin`. ',
        ),
        'userId?': type('string').describe(
          'The ID or username of the user. If not provided, the avatar of the user who is sending the request is updated.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users.getAvatar',
    sValidator('query', type({ userId: 'string' })),
    sValidator('header', type({ 'x-user-id': 'string', 'x-auth-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.resetAvatar',
    sValidator('header', type({ 'x-user-id': 'string', 'x-auth-token': 'string' })),
    sValidator(
      'json',
      type({
        userId: type('string').describe(
          'The user ID. Alternatively, you can enter the `username` parameter.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.setStatus',
    sValidator('header', type({ 'x-user-id': 'string', 'x-auth-token': 'string' })),
    sValidator(
      'json',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/users.getStatus', sValidator('query', type({ 'userId?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/users.setActiveStatus',
    sValidator('header', type({ 'x-user-id': 'string', 'x-auth-token': 'string' })),
    sValidator(
      'json',
      type({
        activeStatus: type('boolean').describe('The value of the active status.'),
        userId: type('string').describe('The user ID whose status value is to be changed.'),
        'confirmRelinquish?': type('boolean').describe(
          'Only used when `activeStatus` is `false`. Set to `true` to deactivate the user even if they are the last owner of a room, or the only member of a private room. If omitted or `false` and the user is the last owner of any room, the request fails with `user-last-owner`.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.deactivateIdle',
    sValidator('header', type({ 'x-user-id': 'string', 'x-auth-token': 'string' })),
    sValidator(
      'json',
      type({
        daysIdle: type('number.integer').describe('The number of days that the user is idle.'),
        'role?': type('string').describe('The user role.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users.getPresence',
    sValidator('query', type({ 'userId?': 'string' })),
    sValidator('header', type({ 'x-user-id': 'string', 'x-auth-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users.presence',
    sValidator('query', type({ 'from?': 'string', 'ids?': 'string' })),
    sValidator('header', type({ 'x-user-id': 'string', 'x-auth-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.delete',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({
        userId: type('string').describe(
          'The `userId` of the user. Alternatively, you can use the `username` property and value.',
        ),
        'confirmRelinquish?': type('boolean').describe(
          'Deletes the user, even if they are the last owner of a room. By default, it is set to `false`.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.deleteOwnAccount',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({
        password: type('string').describe('The password of user (encrypted in SHA256).'),
        'confirmRelinquish?': type('boolean').describe(
          'Deletes own account even if user is the last owner of a room.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.createToken',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({
        userId: type('string').describe('The ID of the user you want to generate a token for.'),
        secret: type('string').describe(
          'The secret defined in the `CREATE_TOKENS_FOR_USERS_SECRET` <a href="https://docs.rocket.chat/docs/deployment-environment-variables" target="_blank">environment variable</a>. Without the valid secret, you can\'t access this endpoint.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users.getPreferences',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.setPreferences',
    sValidator('header', type({ 'x-user-id': 'string', 'x-auth-token': 'string' })),
    sValidator(
      'json',
      type({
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
                .narrow(
                  (data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'),
                )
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.forgotPassword',
    sValidator(
      'json',
      type({ email: type('string').describe('The email to send password reset link.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users.getUsernameSuggestion',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users.getAvatarSuggestion',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users.checkUsernameAvailability',
    sValidator('query', type({ username: 'string' })),
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.generatePersonalAccessToken',
    sValidator(
      'header',
      type({
        'x-auth-token': 'string',
        'x-user-id': 'string',
        'x-2fa-code?': 'string',
        'x-2fa-method?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        tokenName: type('string').describe('The name of the token.'),
        'bypassTwoFactor?': type('boolean').describe(
          'If 2FA requirement should be ignored when using this token.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.regeneratePersonalAccessToken',
    sValidator(
      'header',
      type({
        'x-auth-token': 'string',
        'x-user-id': 'string',
        'x-2fa-code?': 'string',
        'x-2fa-method?': 'string',
      }),
    ),
    sValidator('json', type({ tokenName: type('string').describe('The name of the token.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users.getPersonalAccessTokens',
    sValidator('header', type({ 'x-user-id': 'string', 'x-auth-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.removePersonalAccessToken',
    sValidator(
      'header',
      type({
        'x-auth-token': 'string',
        'x-user-id': 'string',
        'x-2fa-code?': 'string',
        'x-2fa-method?': 'string',
      }),
    ),
    sValidator('json', type({ tokenName: type('string').describe('The name of the token.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users.requestDataDownload',
    sValidator(
      'query',
      type({
        'fullExport?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.logoutOtherClients',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users.autocomplete',
    sValidator('query', type({ selector: type({}) })),
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.removeOtherTokens',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.resetE2EKey',
    sValidator(
      'header',
      type({
        'x-auth-token': 'string',
        'x-user-id': 'string',
        'x-2fa-code?': 'string',
        'x-2fa-method?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        'userId?': type('string').describe(
          "The `userId` of the user whose e2e key you want to reset. You can also use the `username` parameter. If you don't enter a value, the sender's E2E value is reset.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.resetTOTP',
    sValidator(
      'header',
      type({
        'x-auth-token': 'string',
        'x-user-id': 'string',
        'x-2fa-code?': 'string',
        'x-2fa-method?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        'userId?': type('string').describe(
          "The `userId` of the user whose TOTP you want to reset. You can also use the username. If you do not enter a value, the sender's TOTP is reset.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users.listTeams',
    sValidator('query', type({ userId: 'string' })),
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/moderation.reportUser',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({
        userId: type('string').describe('The ID of the user to be reported.'),
        description: type('string').describe('The reason for reporting the user.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.logout',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({ 'userId?': type('string').describe('Enter the user ID to be logged out.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/ldap.syncNow',
    sValidator(
      'header',
      type({
        'x-auth-token': 'string',
        'x-user-id': 'string',
        'x-2fa-code?': 'string',
        'x-2fa-method?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/ldap.testConnection',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/ldap.testSearch',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({ username: type('string').describe('The username that you want to search.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/avatar/:subject',
    sValidator('param', type({ subject: 'string' })),
    sValidator(
      'query',
      type({
        'format?': 'string',
        'size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'rc_uid?': 'string',
        'rc_token?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.sendWelcomeEmail',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({
        email: type('string').describe(
          "The user's email address to which you want to send the welcome email.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sendInvitationEmail',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({
        emails: type('string[]').describe(
          'Enter the list of emails to which you want to send the invitation.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.sendConfirmationEmail',
    sValidator(
      'json',
      type({
        email: type('string').describe('Enter the email address that needs to be verified.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.verifyEmail',
    sValidator(
      'json',
      type({
        token: type('string').describe('The email verification token the user received by email.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users.listByStatus',
    sValidator(
      'query',
      type({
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
      }),
    ),
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/saml.parseMetadata',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({
        url: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('The URL of the SAML IdP metadata document.'),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
