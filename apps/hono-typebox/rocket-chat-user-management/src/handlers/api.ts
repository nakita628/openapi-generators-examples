import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const apiHandler = new Hono()
  .get(
    '/api/v1/permissions.listAll',
    tbValidator('query', Type.Object({ updatedSince: Type.Optional(Type.String()) })),
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/permissions.update',
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        permissions: Type.Array(
          Type.Object({
            _id: Type.Optional(
              Type.String({
                description: 'Enter the permission ID.',
                examples: ['access-permissions'],
              }),
            ),
            roles: Type.Optional(
              Type.Array(
                Type.String({
                  description:
                    "For default Rocket.Chat roles, you can enter the role names such as `admin`, `user`, `owner`, etc. If you are updating the permissions for a custom role, enter the custom role ID instead of the role name. Use the <a href='https://developer.rocket.chat/apidocs/get-roles' target='_blank'>Get Roles</a> endpoint to get the list of roles with IDs in your workspace.",
                  examples: ['admin'],
                }),
              ),
            ),
          }),
          { description: 'The array of roles to overwrite.' },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/permissions.addRole',
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        permissionId: Type.String({
          description: 'The permission ID.',
          examples: ['create-team-channel'],
        }),
        role: Type.String({
          description:
            'The role to grant the permission to. For default Rocket.Chat roles, enter the role name, such as `admin` or `user`. For custom roles, enter the role ID.',
          examples: ['user'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/permissions.removeRole',
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        permissionId: Type.String({
          description: 'The permission ID.',
          examples: ['create-team-channel'],
        }),
        role: Type.String({
          description:
            'The role to revoke the permission from. For default Rocket.Chat roles, enter the role name, such as `admin` or `user`. For custom roles, enter the role ID.',
          examples: ['user'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/roles.create',
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        name: Type.String({ description: "Enter the new role's name.", examples: ['newRole'] }),
        scope: Type.Optional(
          Type.String({
            description:
              "The new role's scope. The scope can either be Users (user level) or Subscriptions (room level). The default value is `Users`.",
            examples: ['Subscriptions'],
          }),
        ),
        description: Type.Optional(
          Type.String({
            description: 'Enter a description for the new role.',
            examples: ['Role description'],
          }),
        ),
        mandatory2fa: Type.Optional(
          Type.Boolean({
            description:
              'Whether the role should have a mandatory 2FA. The default value is `false`. If set to true, users assigned to this role are prompted to enter a 2FA code for certain activities.',
            default: false,
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/roles.update',
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        roleId: Type.String({
          description: 'The role ID that you want to update.',
          examples: ['646c431fa8c3a3ba32d0e1c4'],
        }),
        name: Type.String({ description: 'The updated name of the role.', examples: ['newRole'] }),
        scope: Type.Optional(
          Type.String({
            description:
              'The updated  scope of the role. The scope can either be Users (user level) or Subscriptions (room level). The default value is `Users`.',
            examples: ['Subscriptions'],
          }),
        ),
        description: Type.Optional(
          Type.String({
            description: 'Updated description for the role.',
            examples: ['Role description'],
          }),
        ),
        mandatory2fa: Type.Optional(
          Type.Boolean({
            description:
              'Whether the role should have a mandatory 2FA. The default value is `false`. If set to true, users assigned to this role are prompted to enter a 2FA code for certain activities.',
            default: false,
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/roles.addUserToRole',
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        roleId: Type.Optional(
          Type.String({
            description: 'The ID of an existing role.',
            examples: ['6579adcf2dd9f9d9514f6'],
          }),
        ),
        username: Type.String({ description: 'The user name.', examples: ['test.fun'] }),
        roomId: Type.Optional(
          Type.String({
            description:
              'The ID of the room where the user should be assigned a role, if it is a room role.',
            examples: ['4adb09baa5ad42'],
          }),
        ),
        roleName: Type.Unknown(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/roles.getUsersInRole',
    tbValidator(
      'query',
      Type.Object({
        role: Type.String({ examples: ['653ec9873c7460e18e6f'] }),
        roomId: Type.Optional(Type.String()),
        offset: Type.Optional(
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
        count: Type.Optional(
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
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/roles.list',
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/roles.sync',
    tbValidator(
      'query',
      Type.Object({ updatedSince: Type.Optional(Type.String({ format: 'date-time' })) }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/roles.delete',
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        roleId: Type.String({
          description: 'The ID of an existing role.',
          examples: ['6579adcf2dd9f9d9514f6'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/roles.removeUserFromRole',
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        roleId: Type.String({
          description: 'The ID of an existing role.',
          examples: ['6579adcf2dd9f9d9514f6'],
        }),
        username: Type.String({
          description: 'The username for which you want to remove the role.',
          examples: ['user08'],
        }),
        scope: Type.Optional(
          Type.String({
            description:
              'Optionally, you can also provide the role scope. The options are `Users` and `Subscriptions`.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/roles.getUsersInPublicRoles',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.create',
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        name: Type.String({
          description: 'The display name of the user.',
          examples: ['Test User'],
        }),
        email: Type.String({
          description: 'The email address for the user.',
          examples: ['email@user.tld1'],
        }),
        password: Type.String({
          description: 'The password for the user.',
          examples: ['anypassyouwant'],
        }),
        username: Type.String({
          description: 'The username for the user.',
          examples: ['uniqueusername1'],
        }),
        active: Type.Optional(
          Type.Boolean({
            description:
              "Set the users' active status.  If the user is deactivated, they can not login. By default, the user is active.",
            examples: [true],
            default: true,
          }),
        ),
        nickname: Type.Optional(
          Type.String({ description: 'The nickname for the user. ', examples: ['testusername'] }),
        ),
        bio: Type.Optional(
          Type.String({ description: 'The bio for the user.', examples: ['All about the user'] }),
        ),
        joinDefaultChannels: Type.Optional(
          Type.Boolean({
            description:
              'Select whether users should automatically join default channels once they are created. By default, it is set to `true`.',
            examples: [true],
            default: true,
          }),
        ),
        statusText: Type.Optional(
          Type.String({ description: 'The status text of the user.', examples: ['On a vacation'] }),
        ),
        roles: Type.Optional(
          Type.Array(Type.String({ examples: ['bot'] }), {
            description:
              'The roles to be assigned to this user. If it is not specified, the `user` role is assigned by default.\n**Note:**\n* For default roles, the role name and ID are the same. For custom roles, the name and ID are different. \n* If you are setting a custom role for a user, make sure to enter the custom role ID, and not the role name.\nRefer to [Roles](https://docs.rocket.chat/use-rocket.chat/workspace-administration/permissions#roles) for more information.',
          }),
        ),
        requirePasswordChange: Type.Optional(
          Type.Boolean({
            description:
              'Should the user be required to change their password when they login? It is set to `false` by default',
            examples: [false],
            default: false,
          }),
        ),
        setRandomPassword: Type.Optional(
          Type.Boolean({
            description:
              'Should the user be assigned a random password once they are created? It is set to `false` by defualt.',
            examples: [false],
            default: false,
          }),
        ),
        sendWelcomeEmail: Type.Optional(
          Type.Boolean({
            description: 'Should the user get a welcome email? It is set to `true` by default.',
            examples: [false],
            default: false,
          }),
        ),
        sipExtension: Type.Optional(
          Type.String({
            description: "The user's SIP extension (formerly `freeSwitchExtension`).",
          }),
        ),
        phones: Type.Optional(
          Type.Array(
            Type.Object({
              number: Type.String({ description: 'The phone number. Spaces are removed.' }),
              label: Type.Optional(
                Type.String({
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
        verified: Type.Optional(
          Type.Boolean({
            description:
              "Should the user's email address be verified when created? It is set to `false` by default.",
            examples: [false],
            default: false,
          }),
        ),
        customFields: Type.Optional(
          Type.Object(
            {},
            {
              description:
                'A valid JSON object of key-value pairs consisting of additional fields to be\nadded during user registration. By default, the value is `undefined`.\nTo save custom fields, you must first define them in the [workspace admin settings](https://docs.rocket.chat/use-rocket.chat/workspace-administration/settings/accounts/custom-fields).\nFor information on how to view the custom fields, see the [Get Users List](https://developer.rocket.chat/reference/api/rest-api/endpoints/user-management/users-endpoints/get-users-list) endpoint.',
              examples: [{ clearance: 'High', team: 'Queen' }],
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.register',
    tbValidator(
      'json',
      Type.Object({
        username: Type.String({
          description: 'The username for the user.',
          examples: ['rogersmith'],
        }),
        email: Type.String({
          description: 'The email for the user.',
          examples: ['roger@example.com'],
        }),
        pass: Type.String({ description: 'The password for the user.', examples: ['passw0rd'] }),
        name: Type.String({
          description:
            'The name of the user. \nThe value can be an empty string if `Require Name For Signup` is disabled in [account registration](https://docs.rocket.chat/use-rocket.chat/workspace-administration/settings/accounts#registration).',
          examples: ['Roger Smith'],
        }),
        secretURL: Type.Optional(
          Type.String({
            description:
              'You may have been provided with a secret URL. It includes a string appended to the registration URL. For example, `https://workspacedomain.com/register/my-secret-code`. For this parameter, enter the additional string at the end of the URL.',
            examples: ['Jjwjg6gouWLXhMGKW'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.update',
    tbValidator(
      'header',
      Type.Object({
        'x-user-id': Type.String(),
        'x-auth-token': Type.String(),
        'x-2fa-code': Type.String(),
        'x-2fa-method': Type.String(),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        userId: Type.String({
          description: 'The user ID to update. This value must not be empty.',
          examples: ['PMGoujw82oETsaw9828rQh2oXM'],
        }),
        data: Type.Object(
          {
            name: Type.Optional(
              Type.String({ description: 'The name of the user.', examples: ['Agent 2 Updated'] }),
            ),
            email: Type.Optional(
              Type.String({
                description: 'The email ID of the user.',
                examples: ['agent2@agent.com'],
              }),
            ),
            password: Type.Optional(
              Type.String({ description: 'The password for the user.', examples: ['passw0rd'] }),
            ),
            username: Type.Optional(
              Type.String({ description: 'The username for the user.', examples: ['example'] }),
            ),
            active: Type.Optional(
              Type.Boolean({
                description:
                  'Whether the user is active, which determines if they can log in. Setting this to `false` deactivates the user. If the user is the last owner of any room, or the only member of a private room, the request fails with `user-last-owner` unless `confirmRelinquish` is also `true`. See `confirmRelinquish`.',
                default: true,
              }),
            ),
            roles: Type.Optional(
              Type.Array(Type.String(), { description: 'The roles the user has been assigned.' }),
            ),
            requirePasswordChange: Type.Optional(
              Type.Boolean({
                description:
                  'Whether the user should be required to change their password when they login.',
                default: false,
              }),
            ),
            sendWelcomeEmail: Type.Optional(
              Type.Boolean({
                description: 'Whether the user should get a welcome email.',
                default: false,
              }),
            ),
            sipExtension: Type.Optional(
              Type.String({
                description: "The user's SIP extension (formerly `freeSwitchExtension`).",
              }),
            ),
            phones: Type.Optional(
              Type.Array(
                Type.Object({
                  number: Type.String({ description: 'The phone number. Spaces are removed.' }),
                  label: Type.Optional(
                    Type.String({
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
            verified: Type.Optional(
              Type.Boolean({
                description: "Whether the user's email address should be verified.",
                default: true,
              }),
            ),
            customFields: Type.Optional(
              Type.Object(
                {},
                {
                  description:
                    'Any custom fields the user should have on their account.\nTo save custom fields, you must first define the custom fields in the admin panel (Manage > Workspace > Settings > Accounts > Registration > Custom Fields). For details on how to configure this field, see [Custom Fields](https://docs.rocket.chat/use-rocket.chat/workspace-administration/settings/accounts/custom-fields).\nFor information on how to view the custom fields, see the [Get Users List](https://developer.rocket.chat/reference/api/rest-api/endpoints/user-management/users-endpoints/get-users-list) endpoint.',
                  examples: [{ clearance: 'High', team: 'Queen' }],
                },
              ),
            ),
          },
          {
            description:
              'The object that includes the user information to update with the following parameters. Note: If you provide an empty object, the user details are returned.',
          },
        ),
        confirmRelinquish: Type.Optional(
          Type.Boolean({
            description:
              "Top-level body parameter (not inside `data`). Only used when `data.active` is `false`. Set to `true` to deactivate the user even if they are the last owner of a room, or the only member of a private room.\nIf the room has other active members, the member who joined earliest becomes the new owner. If the user is the only member of a private room, or no other active member can take ownership, that room is deleted, together with every discussion that belongs to it. Public channels are not deleted.\nIf omitted or `false` and the user is the last owner of any room, the request fails with `user-last-owner` and the user's active status is not changed.",
            default: false,
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.updateOwnBasicInfo',
    tbValidator(
      'header',
      Type.Object({
        'x-user-id': Type.String(),
        'x-auth-token': Type.String(),
        'x-2fa-code': Type.Optional(Type.String()),
        'x-2fa-method': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        data: Type.Object(
          {
            email: Type.Optional(
              Type.String({
                description: 'Email ID of the user.',
                examples: ['example@example.com'],
              }),
            ),
            newPassword: Type.Optional(
              Type.String({
                maxLength: 256,
                description: 'The new password of the user. Up to 256 characters.',
                examples: ['passw0rd'],
              }),
            ),
            currentPassword: Type.Optional(
              Type.String({
                description: 'The password for the user encrypted in SHA256.',
                examples: ['5994471abb01112afcc18159f6cc74b4f511b99806da59b3caf5a9c173cacfc5'],
              }),
            ),
            nickname: Type.Optional(
              Type.String({ description: 'The nickname of the user.', examples: ['cake'] }),
            ),
            bio: Type.Optional(
              Type.String({ description: 'The bio of the user.', examples: ['Engineer'] }),
            ),
            username: Type.Optional(
              Type.String({ description: 'The username of the user.', examples: ['example'] }),
            ),
            name: Type.Optional(
              Type.String({ description: 'Name of the user.', examples: ['Example User'] }),
            ),
            statusType: Type.Optional(
              Type.String({
                description:
                  'The status type of the user. It can be `online`, `busy`, `away`, or `offline`.',
                examples: ['offline'],
              }),
            ),
            statusText: Type.Optional(
              Type.String({
                description: 'The status text of the user.',
                examples: ['On a vacation'],
              }),
            ),
            phones: Type.Optional(
              Type.Array(
                Type.Object({
                  number: Type.String({ description: 'The phone number. Spaces are removed.' }),
                  label: Type.Optional(
                    Type.String({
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
        customFields: Type.Optional(
          Type.Object(
            {},
            {
              description:
                'Any custom fields the user should have on their account. You must define the custom fields in the workspace settings.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users.info',
    tbValidator(
      'query',
      Type.Object({
        userId: Type.Optional(Type.String()),
        username: Type.Optional(Type.String()),
        importId: Type.Optional(Type.String()),
        includeUserRooms: Type.Optional(Type.String()),
        email: Type.Optional(Type.String()),
        sipExtension: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users.list',
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(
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
        count: Type.Optional(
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
        sort: Type.Optional(Type.String()),
        email: Type.Optional(Type.Union([Type.String({ minLength: 1 }), Type.Null()])),
        username: Type.Optional(Type.Union([Type.String({ minLength: 1 }), Type.Null()])),
        customFields: Type.Optional(Type.Record(Type.String(), Type.String())),
        includeCustomFields: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.setAvatar',
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        avatarUrl: Type.String({
          description: 'Enter the image URL you want to set as the user avatar.',
          examples: ['http://domain.tld/to/my/own/avatar.jpg'],
        }),
        userId: Type.Optional(
          Type.String({
            description:
              'The ID or username of the user. If not provided, the avatar of the user who is sending the request is updated. Alternatively, you can enter the `username` parameter.',
          }),
        ),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        image: Type.String({ description: 'The image file to upload as the new avatar.' }),
        service: Type.Optional(
          Type.String({
            description:
              'Optional. The name of the OAuth/external service the avatar originates from (e.g. `google`, `github`, `url`). Stored as `avatarOrigin`. ',
            examples: ['google'],
          }),
        ),
        userId: Type.Optional(
          Type.String({
            description:
              'The ID or username of the user. If not provided, the avatar of the user who is sending the request is updated.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users.getAvatar',
    tbValidator('query', Type.Object({ userId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.resetAvatar',
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        userId: Type.String({
          description: 'The user ID. Alternatively, you can enter the `username` parameter.',
          examples: ['BsNr28znDkG8aeo7W'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.setStatus',
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        message: Type.Optional(
          Type.String({
            description:
              "The user's status message. At least one of the `message` or `status` parameters is required.",
            examples: ['My status update'],
          }),
        ),
        status: Type.Optional(
          Type.String({
            description:
              "The user's status like `online`, `away`, `busy`, or `offline`. At least one of the `message` or `status` parameters is required.",
            examples: ['online'],
          }),
        ),
        expiresAt: Type.Optional(
          Type.String({
            description:
              "Date as an ISO 8601 string. Sets an expiration time for the status. When this time passes, the presence engine restores the user's previous status. Must be a future date. Omit this parameter to keep the status until it is changed again.",
            examples: ['2026-06-22T18:00:00.000Z'],
          }),
        ),
        userId: Type.Optional(
          Type.String({
            description:
              "The user ID for which you want to set the status. You don't need to add this if you are setting the status for yourself. Alternatively, you can use the `username` parameter and enter the username for which you want to set the status.",
            examples: ['zXuq7SvPKYbzYmfpo'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users.getStatus',
    tbValidator('query', Type.Object({ userId: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.setActiveStatus',
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        activeStatus: Type.Optional(
          Type.Boolean({ description: 'The value of the active status.', default: true }),
        ),
        userId: Type.String({
          description: 'The user ID whose status value is to be changed.',
          examples: ['5HmCfpoB7jp2uibTC'],
        }),
        confirmRelinquish: Type.Optional(
          Type.Boolean({
            description:
              'Only used when `activeStatus` is `false`. Set to `true` to deactivate the user even if they are the last owner of a room, or the only member of a private room. If omitted or `false` and the user is the last owner of any room, the request fails with `user-last-owner`.',
            default: false,
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.deactivateIdle',
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        daysIdle: Type.Integer({
          description: 'The number of days that the user is idle.',
          examples: [2],
        }),
        role: Type.Optional(
          Type.String({ description: 'The user role.', examples: ['admin'], default: 'user' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users.getPresence',
    tbValidator('query', Type.Object({ userId: Type.Optional(Type.String()) })),
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users.presence',
    tbValidator(
      'query',
      Type.Object({ from: Type.Optional(Type.String()), ids: Type.Optional(Type.String()) }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.delete',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        userId: Type.String({
          description:
            'The `userId` of the user. Alternatively, you can use the `username` property and value.',
          examples: ['BsNr28znDkG8aeo7W'],
        }),
        confirmRelinquish: Type.Optional(
          Type.Boolean({
            description:
              'Deletes the user, even if they are the last owner of a room. By default, it is set to `false`.',
            default: false,
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.deleteOwnAccount',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        password: Type.String({
          description: 'The password of user (encrypted in SHA256).',
          examples: ['8f0e2f76e22b43e2855189877e7dc1e1e7d98c226c95db247cd1d547928334a9'],
        }),
        confirmRelinquish: Type.Optional(
          Type.Boolean({
            description: 'Deletes own account even if user is the last owner of a room.',
            default: false,
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.createToken',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        userId: Type.String({
          description: 'The ID of the user you want to generate a token for.',
          examples: ['BsNr28znDkG8aeo7W'],
        }),
        secret: Type.String({
          description:
            'The secret defined in the `CREATE_TOKENS_FOR_USERS_SECRET` <a href="https://docs.rocket.chat/docs/deployment-environment-variables" target="_blank">environment variable</a>. Without the valid secret, you can\'t access this endpoint.',
          examples: ['pass123'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users.getPreferences',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.setPreferences',
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        userId: Type.Optional(
          Type.String({
            description:
              'The user ID whose preferences you want to change. If an ID is not provided, the preferences will be set for the user who is sending the request.',
          }),
        ),
        data: Type.Object(
          {
            language: Type.Optional(
              Type.String({
                description: 'The preferred language for the user.',
                examples: ['en'],
              }),
            ),
            newRoomNotification: Type.Optional(
              Type.String({
                description:
                  'Set the sound for new room notifications. The notification sounds are customizable, you can check the preferences in your workspace account for the list of options available.',
                examples: ['chime'],
                default: 'door',
              }),
            ),
            newMessageNotification: Type.Optional(
              Type.String({
                description:
                  'New message notification sound. The notification sounds are customizable, you can check the preferences in your workspace account for the list of options available.',
                examples: ['chime'],
                default: 'chime',
              }),
            ),
            muteFocusedConversations: Type.Optional(
              Type.Boolean({
                description:
                  'When set to true, open and active rooms will not create notification sounds.',
              }),
            ),
            clockMode: Type.Optional(
              Type.Integer({
                description:
                  'The valid display formats for the clock. You can enter the values 0, 1, or 2.\n* `0`: System default\n* `1`: 12-hour clock\n* `2`: 24-hour clock',
              }),
            ),
            useEmojis: Type.Optional(
              Type.Boolean({
                description:
                  'A boolean value that indicates whether the user has enabled the option to use emojis.',
              }),
            ),
            convertAsciiEmoji: Type.Optional(
              Type.Boolean({
                description:
                  'A boolean value that indicates whether the user has enabled the option to convert ASCII emojis.',
              }),
            ),
            saveMobileBandwidth: Type.Optional(
              Type.Boolean({
                description:
                  'A boolean value that indicates whether the user has enabled the option to save mobile bandwidth.',
              }),
            ),
            collapseMediaByDefault: Type.Optional(
              Type.Boolean({
                description:
                  'A boolean value that indicates whether the user has enabled the option to collapse media by default.',
              }),
            ),
            autoImageLoad: Type.Optional(
              Type.Boolean({
                description:
                  'A boolean value indicates whether the user has enabled the option to load images automatically.',
              }),
            ),
            emailNotificationMode: Type.Optional(
              Type.String({
                description:
                  'The preferred mode for email notifications. The options are:\n  * `all`: Get desktop notifications for all messages.\n  * `mentions`: Get the notifications only for mentions.\n  * `nothing`: Get no desktop notifications.',
                examples: ['mentions'],
              }),
            ),
            unreadAlert: Type.Optional(
              Type.Boolean({
                description: 'A boolean value indicates whether the user has enabled the option.',
              }),
            ),
            notificationsSoundVolume: Type.Optional(
              Type.Integer({ description: 'The sound volume for notifications.' }),
            ),
            desktopNotifications: Type.Optional(
              Type.String({
                description:
                  'The type of desktop notifications.\n* `all`: Get desktop notifications for all messages.\n* `mentions`: Get the notifications only for mentions.\n* `nothing`: Get no desktop notifications.',
                examples: ['mentions'],
              }),
            ),
            pushNotifications: Type.Optional(
              Type.String({
                description:
                  'The type of push notifications.\n* `all`: Get push notifications for all messages.\n* `mentions`: Get the notifications only for mentions.\n* `nothing`: Get no push notifications.',
                examples: ['mentions'],
              }),
            ),
            enableAutoAway: Type.Optional(
              Type.Boolean({
                description:
                  'A boolean value that indicates whether the user has enabled the option to update the status as away after a certain amount of idle time.',
              }),
            ),
            highlights: Type.Optional(
              Type.Array(Type.String({ examples: ['["deploy", "docker"]'] }), {
                description:
                  'The message highlights section. You will be notified when someone mentions a word or phrase that you add here. Highlight words are not case-sensitive.',
              }),
            ),
            messageViewMode: Type.Optional(
              Type.Integer({
                description:
                  'The preferred view mode for the messages i. The available options are:\n  * `0` - Normal\n  * `1` - Cozy\n  * `2` - Compact',
              }),
            ),
            hideUsernames: Type.Optional(
              Type.Boolean({
                description:
                  'A boolean value that indicates whether the user has enabled the option to hide usernames.',
              }),
            ),
            hideRoles: Type.Optional(
              Type.Boolean({
                description:
                  'A boolean value that indicates whether the user has enabled the option to hide roles.',
              }),
            ),
            displayAvatars: Type.Optional(
              Type.Boolean({
                description:
                  'A boolean value that indicates whether the user has enabled the option to display user avatars.',
              }),
            ),
            hideFlexTab: Type.Optional(
              Type.Boolean({
                description:
                  'A boolean value that indicates whether the user has enabled the option to automatically close the right sidebar in rooms when you click outside them.',
              }),
            ),
            sendOnEnter: Type.Optional(
              Type.String({
                description:
                  'Set how you want the **Enter** key to behave when sending messages.\n\n* `normal` - Send messages with the **Enter** key.\n* `alternative` - Send messages with **Enter** + **Ctrl/Alt/Shift/Cmd**.\n* `desktop` - Send messages with **Enter** only on the desktop.',
              }),
            ),
            idleTimeLimit: Type.Optional(
              Type.Integer({
                description:
                  'The time limit that is to be considered as idle time. After this time, the user status changes to `away`.',
                examples: [300],
              }),
            ),
            sidebarShowFavorites: Type.Optional(
              Type.Boolean({
                description:
                  'A boolean value that indicates whether the user has enabled the option to show favorites on the sidebar.',
              }),
            ),
            sidebarShowUnread: Type.Optional(
              Type.Boolean({
                description:
                  'A boolean value that indicates whether the user has enabled the option to show unread messages in the sidebar.',
              }),
            ),
            statusVisibilityDenied: Type.Optional(
              Type.Array(Type.String(), {
                description:
                  'The usernames of users who cannot see your presence and status message. Send an empty array to clear the list.',
              }),
            ),
            sidebarSortby: Type.Optional(
              Type.String({
                description:
                  'To sort the messages in the sidebar alphabetically or by activity. The values can be:\n  * `activity`\n  * `alphabetical`',
              }),
            ),
            sidebarViewMode: Type.Optional(
              Type.String({
                description:
                  'The view mode of the sidebar. The values can be:\n  * `extended`\n  * `medium`\n  * `condensed`',
              }),
            ),
            sidebarDisplayAvatar: Type.Optional(
              Type.Boolean({
                description:
                  'A boolean value that indicates whether the user has enabled the option to display avatars in the sidebar.',
              }),
            ),
            sidebarGroupByType: Type.Optional(
              Type.Boolean({
                description:
                  'A boolean value that indicates whether the user has enabled the option to show the grouped values in the sidebar.',
              }),
            ),
            sidebarCategories: Type.Optional(
              Type.Array(
                Type.Object(
                  {
                    _id: Type.String({
                      description:
                        'The category ID. For system groups, this is the group key, for example `Favorites`, `Channels`, `Direct_Messages`, `Discussions`, or `Teams`.',
                    }),
                    name: Type.String({
                      minLength: 1,
                      maxLength: 30,
                      description: 'The category name.',
                    }),
                    default: Type.Optional(
                      Type.Boolean({
                        description:
                          'Whether the entry is a system group rather than a custom category.',
                      }),
                    ),
                    showUnreads: Type.Optional(
                      Type.Boolean({
                        description: 'Whether to show unread rooms in the category.',
                      }),
                    ),
                    keepUnreadsOnTop: Type.Optional(
                      Type.Boolean({
                        description: 'Whether to keep unread rooms at the top of the category.',
                      }),
                    ),
                  },
                  { additionalProperties: false },
                ),
                {
                  description:
                    'The full, ordered list of sidebar categories for the user. The array replaces the stored list, so include every category you want to keep. Each entry is either a system group (such as `Favorites` or `Channels`) marked with `default: true`, or a custom category created by the user.\n\nCustom category names are trimmed and must contain 1 to 30 characters, and `_id` values must be unique in the array. Otherwise, the request fails with `error-invalid-param`. Custom categories are available in Commercial, Government, and Defense plans.',
                  examples: [
                    [
                      { _id: 'Favorites', name: 'Favorites', default: true },
                      {
                        _id: 'qT7bXk2mZ9wLpR4sD',
                        name: 'Project Apollo',
                        showUnreads: true,
                        keepUnreadsOnTop: false,
                      },
                      { _id: 'Channels', name: 'Channels', default: true },
                    ],
                  ],
                },
              ),
            ),
            dontAskAgainList: Type.Optional(
              Type.Array(
                Type.Object({
                  action: Type.Optional(Type.String()),
                  label: Type.Optional(Type.String()),
                }),
                {
                  description:
                    'This field stores all the "warnings" a user opted not to be displayed again. An example where this works is when hiding a room.\n"dontAskAgainList\\":[{\\"action\\":\\"hideRoom\\",\\"label\\":\\"Hide\\"}]"',
                },
              ),
            ),
            notifyCalendarEvents: Type.Optional(
              Type.Boolean({
                description:
                  'If you are using Outlook Calendar in your workspace, you can enable or disable calendar event notifications using this parameter.',
                default: false,
              }),
            ),
            themeAppearence: Type.Optional(
              Type.String({
                description:
                  'Set your preferrred workspace theme. The options are:\r\n* `light`\r\n* `dark`\r\n* `auto`\r\n* `high-contrast`',
                examples: ['light'],
                default: 'auto',
              }),
            ),
            masterVolume: Type.Optional(
              Type.Number({
                description: 'Control the volume for all sounds coming from your workspace.',
              }),
            ),
            alsoSendThreadToChannel: Type.Optional(
              Type.String({
                description:
                  'When replying to a thread, select how your replies should be sent to the room:\r\n* `never`: Thread replies are not sent to the channel.\r\n* `always`: Thread replies are sent to the channel.\r\n* `default`: Defaults to the workspace settings set by the admin.',
              }),
            ),
            desktopNotificationRequireInteraction: Type.Optional(
              Type.Boolean({
                description:
                  'When set to true, notifications will remain in the notification panel until they are visited or closed.',
              }),
            ),
            showThreadsInMainChannel: Type.Optional(
              Type.Boolean({
                description:
                  "When set to true, all replies under a thread will also be displayed directly in the main room. When disabled, they're displayed based on the sender's choice.",
              }),
            ),
            fontSize: Type.Optional(
              Type.String({
                description:
                  'Set the font size. The options are:\r\n* `small`\r\n* `medium`\r\n* `large`',
              }),
            ),
            receiveLoginDetectionEmail: Type.Optional(
              Type.Boolean({
                description:
                  'Set this option to true to get an email notification whenever a login is made to your account.',
              }),
            ),
            omnichannelTranscriptPDF: Type.Optional(
              Type.Boolean({
                description:
                  'Set to true to always export the transcript as PDF at the end of Omnichannel conversations.',
              }),
            ),
            omnichannelTranscriptEmail: Type.Optional(
              Type.Boolean({
                description:
                  'Set to true to always send the transcript to contacts at the end of conversations.',
              }),
            ),
            omnichannelHideConversationAfterClosing: Type.Optional(
              Type.Boolean({
                description:
                  'Set to true to redirect agents to the home page after closing a conversation.',
              }),
            ),
            enableMobileRinging: Type.Optional(
              Type.Boolean({
                description:
                  'If you are using the Rocket.Chat Voice feature, you can set this parameter to true for mobile call notifications.',
              }),
            ),
            utcOffset: Type.Optional(
              Type.Number({
                description:
                  "The user's UTC offset in hours. Used to localize times such as notification schedules.",
                examples: [-3],
              }),
            ),
          },
          { description: 'The object with the following preference details.' },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.forgotPassword',
    tbValidator(
      'json',
      Type.Object({
        email: Type.String({
          description: 'The email to send password reset link.',
          examples: ['email@rocket.cat'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users.getUsernameSuggestion',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users.getAvatarSuggestion',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users.checkUsernameAvailability',
    tbValidator('query', Type.Object({ username: Type.String({ examples: ['johnDoe'] }) })),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.generatePersonalAccessToken',
    tbValidator(
      'header',
      Type.Object({
        'x-auth-token': Type.String(),
        'x-user-id': Type.String(),
        'x-2fa-code': Type.Optional(Type.String()),
        'x-2fa-method': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        tokenName: Type.String({ description: 'The name of the token.' }),
        bypassTwoFactor: Type.Optional(
          Type.Boolean({
            description: 'If 2FA requirement should be ignored when using this token.',
            default: false,
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.regeneratePersonalAccessToken',
    tbValidator(
      'header',
      Type.Object({
        'x-auth-token': Type.String(),
        'x-user-id': Type.String(),
        'x-2fa-code': Type.Optional(Type.String()),
        'x-2fa-method': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({ tokenName: Type.String({ description: 'The name of the token.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users.getPersonalAccessTokens',
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.removePersonalAccessToken',
    tbValidator(
      'header',
      Type.Object({
        'x-auth-token': Type.String(),
        'x-user-id': Type.String(),
        'x-2fa-code': Type.Optional(Type.String()),
        'x-2fa-method': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({ tokenName: Type.String({ description: 'The name of the token.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users.requestDataDownload',
    tbValidator(
      'query',
      Type.Object({
        fullExport: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.logoutOtherClients',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users.autocomplete',
    tbValidator('query', Type.Object({ selector: Type.Object({}) })),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.removeOtherTokens',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.resetE2EKey',
    tbValidator(
      'header',
      Type.Object({
        'x-auth-token': Type.String(),
        'x-user-id': Type.String(),
        'x-2fa-code': Type.Optional(Type.String()),
        'x-2fa-method': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        userId: Type.Optional(
          Type.String({
            description:
              "The `userId` of the user whose e2e key you want to reset. You can also use the `username` parameter. If you don't enter a value, the sender's E2E value is reset.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.resetTOTP',
    tbValidator(
      'header',
      Type.Object({
        'x-auth-token': Type.String(),
        'x-user-id': Type.String(),
        'x-2fa-code': Type.Optional(Type.String()),
        'x-2fa-method': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        userId: Type.Optional(
          Type.String({
            description:
              "The `userId` of the user whose TOTP you want to reset. You can also use the username. If you do not enter a value, the sender's TOTP is reset.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users.listTeams',
    tbValidator('query', Type.Object({ userId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/moderation.reportUser',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        userId: Type.String({
          description: 'The ID of the user to be reported.',
          examples: ['ByehQjC44FwMeiLbX'],
        }),
        description: Type.String({
          description: 'The reason for reporting the user.',
          examples: ['test'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.logout',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        userId: Type.Optional(
          Type.String({
            description: 'Enter the user ID to be logged out.',
            examples: ['BsNr28znDkG8aeo7W'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/ldap.syncNow',
    tbValidator(
      'header',
      Type.Object({
        'x-auth-token': Type.String(),
        'x-user-id': Type.String(),
        'x-2fa-code': Type.Optional(Type.String()),
        'x-2fa-method': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/ldap.testConnection',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/ldap.testSearch',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        username: Type.String({
          description: 'The username that you want to search.',
          examples: ['bob'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/avatar/:subject',
    tbValidator('param', Type.Object({ subject: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(Type.String()),
        size: Type.Optional(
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
        rc_uid: Type.Optional(Type.String()),
        rc_token: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.sendWelcomeEmail',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        email: Type.String({
          description: "The user's email address to which you want to send the welcome email.",
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sendInvitationEmail',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        emails: Type.Array(Type.String({ examples: ['example@example.com'] }), {
          description: 'Enter the list of emails to which you want to send the invitation.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.sendConfirmationEmail',
    tbValidator(
      'json',
      Type.Object({
        email: Type.String({
          description: 'Enter the email address that needs to be verified.',
          examples: ['example@example.com'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.verifyEmail',
    tbValidator(
      'json',
      Type.Object({
        token: Type.String({
          description: 'The email verification token the user received by email.',
          examples: ['hf5Wf4Kj9R3mR7cQ2xkPd'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users.listByStatus',
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(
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
        sort: Type.Optional(Type.Any()),
        count: Type.Optional(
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
        status: Type.Optional(Type.String({ examples: ['active'] })),
        hasLoggedIn: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        type: Type.Optional(Type.String({ examples: ['user'] })),
        'roles[]': Type.Optional(Type.String({ examples: ['bot'] })),
        searchTerm: Type.Optional(Type.String({ examples: ['test'] })),
        'inactiveReason[]': Type.Optional(Type.String({ examples: ['deactivated'] })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/saml.parseMetadata',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          url: Type.String({
            minLength: 1,
            description: 'The URL of the SAML IdP metadata document.',
            examples: ['https://idp.example.com/metadata'],
          }),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
