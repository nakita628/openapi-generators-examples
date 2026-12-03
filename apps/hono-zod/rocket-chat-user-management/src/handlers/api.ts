import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const apiHandler = new Hono()
  .get(
    '/api/v1/permissions.listAll',
    sValidator('query', z.object({ updatedSince: z.string().exactOptional() })),
    sValidator('header', z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/permissions.update',
    sValidator('header', z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() })),
    sValidator(
      'json',
      z.object({
        permissions: z
          .array(
            z.object({
              _id: z
                .string()
                .meta({ description: 'Enter the permission ID.', examples: ['access-permissions'] })
                .exactOptional(),
              roles: z
                .array(
                  z
                    .string()
                    .meta({
                      description:
                        "For default Rocket.Chat roles, you can enter the role names such as `admin`, `user`, `owner`, etc. If you are updating the permissions for a custom role, enter the custom role ID instead of the role name. Use the <a href='https://developer.rocket.chat/apidocs/get-roles' target='_blank'>Get Roles</a> endpoint to get the list of roles with IDs in your workspace.",
                      examples: ['admin'],
                    }),
                )
                .exactOptional(),
            }),
          )
          .meta({ description: 'The array of roles to overwrite.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/permissions.addRole',
    sValidator('header', z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() })),
    sValidator(
      'json',
      z.object({
        permissionId: z
          .string()
          .meta({ description: 'The permission ID.', examples: ['create-team-channel'] }),
        role: z
          .string()
          .meta({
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
    sValidator('header', z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() })),
    sValidator(
      'json',
      z.object({
        permissionId: z
          .string()
          .meta({ description: 'The permission ID.', examples: ['create-team-channel'] }),
        role: z
          .string()
          .meta({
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
    sValidator('header', z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() })),
    sValidator(
      'json',
      z.object({
        name: z.string().meta({ description: "Enter the new role's name.", examples: ['newRole'] }),
        scope: z
          .string()
          .meta({
            description:
              "The new role's scope. The scope can either be Users (user level) or Subscriptions (room level). The default value is `Users`.",
            examples: ['Subscriptions'],
          })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description: 'Enter a description for the new role.',
            examples: ['Role description'],
          })
          .exactOptional(),
        mandatory2fa: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Whether the role should have a mandatory 2FA. The default value is `false`. If set to true, users assigned to this role are prompted to enter a 2FA code for certain activities.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/roles.update',
    sValidator('header', z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() })),
    sValidator(
      'json',
      z.object({
        roleId: z
          .string()
          .meta({
            description: 'The role ID that you want to update.',
            examples: ['646c431fa8c3a3ba32d0e1c4'],
          }),
        name: z
          .string()
          .meta({ description: 'The updated name of the role.', examples: ['newRole'] }),
        scope: z
          .string()
          .meta({
            description:
              'The updated  scope of the role. The scope can either be Users (user level) or Subscriptions (room level). The default value is `Users`.',
            examples: ['Subscriptions'],
          })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description: 'Updated description for the role.',
            examples: ['Role description'],
          })
          .exactOptional(),
        mandatory2fa: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Whether the role should have a mandatory 2FA. The default value is `false`. If set to true, users assigned to this role are prompted to enter a 2FA code for certain activities.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/roles.addUserToRole',
    sValidator('header', z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() })),
    sValidator(
      'json',
      z
        .looseObject({
          roleId: z
            .string()
            .meta({
              description: 'The ID of an existing role.',
              examples: ['6579adcf2dd9f9d9514f6'],
            })
            .exactOptional(),
          username: z.string().meta({ description: 'The user name.', examples: ['test.fun'] }),
          roomId: z
            .string()
            .meta({
              description:
                'The ID of the room where the user should be assigned a role, if it is a room role.',
              examples: ['4adb09baa5ad42'],
            })
            .exactOptional(),
        })
        .refine((val) => ['roleName'].every((key) => key in val)),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/roles.getUsersInRole',
    sValidator(
      'query',
      z.object({
        role: z.string().meta({ examples: ['653ec9873c7460e18e6f'] }),
        roomId: z.string().exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/roles.list',
    sValidator('header', z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/roles.sync',
    sValidator(
      'query',
      z.object({ updatedSince: z.iso.datetime({ offset: true }).exactOptional() }),
    ),
    sValidator('header', z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/roles.delete',
    sValidator('header', z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() })),
    sValidator(
      'json',
      z.object({
        roleId: z
          .string()
          .meta({
            description: 'The ID of an existing role.',
            examples: ['6579adcf2dd9f9d9514f6'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/roles.removeUserFromRole',
    sValidator('header', z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() })),
    sValidator(
      'json',
      z.object({
        roleId: z
          .string()
          .meta({
            description: 'The ID of an existing role.',
            examples: ['6579adcf2dd9f9d9514f6'],
          }),
        username: z
          .string()
          .meta({
            description: 'The username for which you want to remove the role.',
            examples: ['user08'],
          }),
        scope: z
          .string()
          .meta({
            description:
              'Optionally, you can also provide the role scope. The options are `Users` and `Subscriptions`.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/roles.getUsersInPublicRoles',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.create',
    sValidator('header', z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() })),
    sValidator(
      'json',
      z.object({
        name: z
          .string()
          .meta({ description: 'The display name of the user.', examples: ['Test User'] }),
        email: z
          .string()
          .meta({ description: 'The email address for the user.', examples: ['email@user.tld1'] }),
        password: z
          .string()
          .meta({ description: 'The password for the user.', examples: ['anypassyouwant'] }),
        username: z
          .string()
          .meta({ description: 'The username for the user.', examples: ['uniqueusername1'] }),
        active: z
          .boolean()
          .default(true)
          .meta({
            description:
              "Set the users' active status.  If the user is deactivated, they can not login. By default, the user is active.",
            examples: [true],
          })
          .exactOptional(),
        nickname: z
          .string()
          .meta({ description: 'The nickname for the user. ', examples: ['testusername'] })
          .exactOptional(),
        bio: z
          .string()
          .meta({ description: 'The bio for the user.', examples: ['All about the user'] })
          .exactOptional(),
        joinDefaultChannels: z
          .boolean()
          .default(true)
          .meta({
            description:
              'Select whether users should automatically join default channels once they are created. By default, it is set to `true`.',
            examples: [true],
          })
          .exactOptional(),
        statusText: z
          .string()
          .meta({ description: 'The status text of the user.', examples: ['On a vacation'] })
          .exactOptional(),
        roles: z
          .array(z.string().meta({ examples: ['bot'] }))
          .meta({
            description:
              'The roles to be assigned to this user. If it is not specified, the `user` role is assigned by default.\n**Note:**\n* For default roles, the role name and ID are the same. For custom roles, the name and ID are different. \n* If you are setting a custom role for a user, make sure to enter the custom role ID, and not the role name.\nRefer to [Roles](https://docs.rocket.chat/use-rocket.chat/workspace-administration/permissions#roles) for more information.',
          })
          .exactOptional(),
        requirePasswordChange: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Should the user be required to change their password when they login? It is set to `false` by default',
            examples: [false],
          })
          .exactOptional(),
        setRandomPassword: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Should the user be assigned a random password once they are created? It is set to `false` by defualt.',
            examples: [false],
          })
          .exactOptional(),
        sendWelcomeEmail: z
          .boolean()
          .default(false)
          .meta({
            description: 'Should the user get a welcome email? It is set to `true` by default.',
            examples: [false],
          })
          .exactOptional(),
        sipExtension: z
          .string()
          .meta({ description: "The user's SIP extension (formerly `freeSwitchExtension`)." })
          .exactOptional(),
        phones: z
          .array(
            z.object({
              number: z.string().meta({ description: 'The phone number. Spaces are removed.' }),
              label: z
                .string()
                .max(50)
                .meta({ description: 'A label for the number, for example `Work`.' })
                .exactOptional(),
            }),
          )
          .max(10)
          .meta({
            description: "The user's phone numbers. Up to 10 numbers, each with an optional label.",
          })
          .exactOptional(),
        verified: z
          .boolean()
          .default(false)
          .meta({
            description:
              "Should the user's email address be verified when created? It is set to `false` by default.",
            examples: [false],
          })
          .exactOptional(),
        customFields: z
          .object({})
          .meta({
            description:
              'A valid JSON object of key-value pairs consisting of additional fields to be\nadded during user registration. By default, the value is `undefined`.\nTo save custom fields, you must first define them in the [workspace admin settings](https://docs.rocket.chat/use-rocket.chat/workspace-administration/settings/accounts/custom-fields).\nFor information on how to view the custom fields, see the [Get Users List](https://developer.rocket.chat/reference/api/rest-api/endpoints/user-management/users-endpoints/get-users-list) endpoint.',
            examples: [{ clearance: 'High', team: 'Queen' }],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.register',
    sValidator(
      'json',
      z.object({
        username: z
          .string()
          .meta({ description: 'The username for the user.', examples: ['rogersmith'] }),
        email: z
          .string()
          .meta({ description: 'The email for the user.', examples: ['roger@example.com'] }),
        pass: z
          .string()
          .meta({ description: 'The password for the user.', examples: ['passw0rd'] }),
        name: z
          .string()
          .meta({
            description:
              'The name of the user. \nThe value can be an empty string if `Require Name For Signup` is disabled in [account registration](https://docs.rocket.chat/use-rocket.chat/workspace-administration/settings/accounts#registration).',
            examples: ['Roger Smith'],
          }),
        secretURL: z
          .string()
          .meta({
            description:
              'You may have been provided with a secret URL. It includes a string appended to the registration URL. For example, `https://workspacedomain.com/register/my-secret-code`. For this parameter, enter the additional string at the end of the URL.',
            examples: ['Jjwjg6gouWLXhMGKW'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.update',
    sValidator(
      'header',
      z.object({
        'x-user-id': z.string(),
        'x-auth-token': z.string(),
        'x-2fa-code': z.string(),
        'x-2fa-method': z.string(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        userId: z
          .string()
          .meta({
            description: 'The user ID to update. This value must not be empty.',
            examples: ['PMGoujw82oETsaw9828rQh2oXM'],
          }),
        data: z
          .object({
            name: z
              .string()
              .meta({ description: 'The name of the user.', examples: ['Agent 2 Updated'] })
              .exactOptional(),
            email: z
              .string()
              .meta({ description: 'The email ID of the user.', examples: ['agent2@agent.com'] })
              .exactOptional(),
            password: z
              .string()
              .meta({ description: 'The password for the user.', examples: ['passw0rd'] })
              .exactOptional(),
            username: z
              .string()
              .meta({ description: 'The username for the user.', examples: ['example'] })
              .exactOptional(),
            active: z
              .boolean()
              .default(true)
              .meta({
                description:
                  'Whether the user is active, which determines if they can log in. Setting this to `false` deactivates the user. If the user is the last owner of any room, or the only member of a private room, the request fails with `user-last-owner` unless `confirmRelinquish` is also `true`. See `confirmRelinquish`.',
              })
              .exactOptional(),
            roles: z
              .array(z.string())
              .meta({ description: 'The roles the user has been assigned.' })
              .exactOptional(),
            requirePasswordChange: z
              .boolean()
              .default(false)
              .meta({
                description:
                  'Whether the user should be required to change their password when they login.',
              })
              .exactOptional(),
            sendWelcomeEmail: z
              .boolean()
              .default(false)
              .meta({ description: 'Whether the user should get a welcome email.' })
              .exactOptional(),
            sipExtension: z
              .string()
              .meta({ description: "The user's SIP extension (formerly `freeSwitchExtension`)." })
              .exactOptional(),
            phones: z
              .array(
                z.object({
                  number: z.string().meta({ description: 'The phone number. Spaces are removed.' }),
                  label: z
                    .string()
                    .max(50)
                    .meta({ description: 'A label for the number, for example `Work`.' })
                    .exactOptional(),
                }),
              )
              .max(10)
              .meta({
                description:
                  "The user's phone numbers. Up to 10 numbers, each with an optional label.",
              })
              .exactOptional(),
            verified: z
              .boolean()
              .default(true)
              .meta({ description: "Whether the user's email address should be verified." })
              .exactOptional(),
            customFields: z
              .object({})
              .meta({
                description:
                  'Any custom fields the user should have on their account.\nTo save custom fields, you must first define the custom fields in the admin panel (Manage > Workspace > Settings > Accounts > Registration > Custom Fields). For details on how to configure this field, see [Custom Fields](https://docs.rocket.chat/use-rocket.chat/workspace-administration/settings/accounts/custom-fields).\nFor information on how to view the custom fields, see the [Get Users List](https://developer.rocket.chat/reference/api/rest-api/endpoints/user-management/users-endpoints/get-users-list) endpoint.',
                examples: [{ clearance: 'High', team: 'Queen' }],
              })
              .exactOptional(),
          })
          .meta({
            description:
              'The object that includes the user information to update with the following parameters. Note: If you provide an empty object, the user details are returned.',
          }),
        confirmRelinquish: z
          .boolean()
          .default(false)
          .meta({
            description:
              "Top-level body parameter (not inside `data`). Only used when `data.active` is `false`. Set to `true` to deactivate the user even if they are the last owner of a room, or the only member of a private room.\nIf the room has other active members, the member who joined earliest becomes the new owner. If the user is the only member of a private room, or no other active member can take ownership, that room is deleted, together with every discussion that belongs to it. Public channels are not deleted.\nIf omitted or `false` and the user is the last owner of any room, the request fails with `user-last-owner` and the user's active status is not changed.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.updateOwnBasicInfo',
    sValidator(
      'header',
      z.object({
        'x-user-id': z.string(),
        'x-auth-token': z.string(),
        'x-2fa-code': z.string().exactOptional(),
        'x-2fa-method': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        data: z
          .object({
            email: z
              .string()
              .meta({ description: 'Email ID of the user.', examples: ['example@example.com'] })
              .exactOptional(),
            newPassword: z
              .string()
              .max(256)
              .meta({
                description: 'The new password of the user. Up to 256 characters.',
                examples: ['passw0rd'],
              })
              .exactOptional(),
            currentPassword: z
              .string()
              .meta({
                description: 'The password for the user encrypted in SHA256.',
                examples: ['5994471abb01112afcc18159f6cc74b4f511b99806da59b3caf5a9c173cacfc5'],
              })
              .exactOptional(),
            nickname: z
              .string()
              .meta({ description: 'The nickname of the user.', examples: ['cake'] })
              .exactOptional(),
            bio: z
              .string()
              .meta({ description: 'The bio of the user.', examples: ['Engineer'] })
              .exactOptional(),
            username: z
              .string()
              .meta({ description: 'The username of the user.', examples: ['example'] })
              .exactOptional(),
            name: z
              .string()
              .meta({ description: 'Name of the user.', examples: ['Example User'] })
              .exactOptional(),
            statusType: z
              .string()
              .meta({
                description:
                  'The status type of the user. It can be `online`, `busy`, `away`, or `offline`.',
                examples: ['offline'],
              })
              .exactOptional(),
            statusText: z
              .string()
              .meta({ description: 'The status text of the user.', examples: ['On a vacation'] })
              .exactOptional(),
            phones: z
              .array(
                z.object({
                  number: z.string().meta({ description: 'The phone number. Spaces are removed.' }),
                  label: z
                    .string()
                    .max(50)
                    .meta({ description: 'A label for the number, for example `Work`.' })
                    .exactOptional(),
                }),
              )
              .max(10)
              .meta({
                description:
                  "The user's phone numbers. Up to 10 numbers, each with an optional label.",
              })
              .exactOptional(),
          })
          .meta({
            description:
              'An object of user data to be updated with the following parameters. If you enter an empty string, the user details are returned.',
          }),
        customFields: z
          .object({})
          .meta({
            description:
              'Any custom fields the user should have on their account. You must define the custom fields in the workspace settings.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users.info',
    sValidator(
      'query',
      z.object({
        userId: z.string().exactOptional(),
        username: z.string().exactOptional(),
        importId: z.string().exactOptional(),
        includeUserRooms: z.string().exactOptional(),
        email: z.string().exactOptional(),
        sipExtension: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users.list',
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
        email: z.string().min(1).nullable().exactOptional(),
        username: z.string().min(1).nullable().exactOptional(),
        customFields: z.record(z.string(), z.string()).exactOptional(),
        includeCustomFields: z.stringbool().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.setAvatar',
    sValidator('header', z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() })),
    sValidator(
      'json',
      z.object({
        avatarUrl: z
          .string()
          .meta({
            description: 'Enter the image URL you want to set as the user avatar.',
            examples: ['http://domain.tld/to/my/own/avatar.jpg'],
          }),
        userId: z
          .string()
          .meta({
            description:
              'The ID or username of the user. If not provided, the avatar of the user who is sending the request is updated. Alternatively, you can enter the `username` parameter.',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        image: z.file().meta({ description: 'The image file to upload as the new avatar.' }),
        service: z
          .string()
          .meta({
            description:
              'Optional. The name of the OAuth/external service the avatar originates from (e.g. `google`, `github`, `url`). Stored as `avatarOrigin`. ',
            examples: ['google'],
          })
          .exactOptional(),
        userId: z
          .string()
          .meta({
            description:
              'The ID or username of the user. If not provided, the avatar of the user who is sending the request is updated.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users.getAvatar',
    sValidator('query', z.object({ userId: z.string() })),
    sValidator('header', z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.resetAvatar',
    sValidator('header', z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() })),
    sValidator(
      'json',
      z.object({
        userId: z
          .string()
          .meta({
            description: 'The user ID. Alternatively, you can enter the `username` parameter.',
            examples: ['BsNr28znDkG8aeo7W'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.setStatus',
    sValidator('header', z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() })),
    sValidator(
      'json',
      z.object({
        message: z
          .string()
          .meta({
            description:
              "The user's status message. At least one of the `message` or `status` parameters is required.",
            examples: ['My status update'],
          })
          .exactOptional(),
        status: z
          .string()
          .meta({
            description:
              "The user's status like `online`, `away`, `busy`, or `offline`. At least one of the `message` or `status` parameters is required.",
            examples: ['online'],
          })
          .exactOptional(),
        expiresAt: z
          .string()
          .meta({
            description:
              "Date as an ISO 8601 string. Sets an expiration time for the status. When this time passes, the presence engine restores the user's previous status. Must be a future date. Omit this parameter to keep the status until it is changed again.",
            examples: ['2026-06-22T18:00:00.000Z'],
          })
          .exactOptional(),
        userId: z
          .string()
          .meta({
            description:
              "The user ID for which you want to set the status. You don't need to add this if you are setting the status for yourself. Alternatively, you can use the `username` parameter and enter the username for which you want to set the status.",
            examples: ['zXuq7SvPKYbzYmfpo'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users.getStatus',
    sValidator('query', z.object({ userId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.setActiveStatus',
    sValidator('header', z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() })),
    sValidator(
      'json',
      z.object({
        activeStatus: z
          .boolean()
          .default(true)
          .meta({ description: 'The value of the active status.' }),
        userId: z
          .string()
          .meta({
            description: 'The user ID whose status value is to be changed.',
            examples: ['5HmCfpoB7jp2uibTC'],
          }),
        confirmRelinquish: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Only used when `activeStatus` is `false`. Set to `true` to deactivate the user even if they are the last owner of a room, or the only member of a private room. If omitted or `false` and the user is the last owner of any room, the request fails with `user-last-owner`.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.deactivateIdle',
    sValidator('header', z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() })),
    sValidator(
      'json',
      z.object({
        daysIdle: z
          .int()
          .meta({ description: 'The number of days that the user is idle.', examples: [2] }),
        role: z
          .string()
          .default('user')
          .meta({ description: 'The user role.', examples: ['admin'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users.getPresence',
    sValidator('query', z.object({ userId: z.string().exactOptional() })),
    sValidator('header', z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users.presence',
    sValidator(
      'query',
      z.object({ from: z.string().exactOptional(), ids: z.string().exactOptional() }),
    ),
    sValidator('header', z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.delete',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        userId: z
          .string()
          .meta({
            description:
              'The `userId` of the user. Alternatively, you can use the `username` property and value.',
            examples: ['BsNr28znDkG8aeo7W'],
          }),
        confirmRelinquish: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Deletes the user, even if they are the last owner of a room. By default, it is set to `false`.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.deleteOwnAccount',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        password: z
          .string()
          .meta({
            description: 'The password of user (encrypted in SHA256).',
            examples: ['8f0e2f76e22b43e2855189877e7dc1e1e7d98c226c95db247cd1d547928334a9'],
          }),
        confirmRelinquish: z
          .boolean()
          .default(false)
          .meta({ description: 'Deletes own account even if user is the last owner of a room.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.createToken',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        userId: z
          .string()
          .meta({
            description: 'The ID of the user you want to generate a token for.',
            examples: ['BsNr28znDkG8aeo7W'],
          }),
        secret: z
          .string()
          .meta({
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
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.setPreferences',
    sValidator('header', z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() })),
    sValidator(
      'json',
      z.object({
        userId: z
          .string()
          .meta({
            description:
              'The user ID whose preferences you want to change. If an ID is not provided, the preferences will be set for the user who is sending the request.',
          })
          .exactOptional(),
        data: z
          .object({
            language: z
              .string()
              .meta({ description: 'The preferred language for the user.', examples: ['en'] })
              .exactOptional(),
            newRoomNotification: z
              .string()
              .default('door')
              .meta({
                description:
                  'Set the sound for new room notifications. The notification sounds are customizable, you can check the preferences in your workspace account for the list of options available.',
                examples: ['chime'],
              })
              .exactOptional(),
            newMessageNotification: z
              .string()
              .default('chime')
              .meta({
                description:
                  'New message notification sound. The notification sounds are customizable, you can check the preferences in your workspace account for the list of options available.',
                examples: ['chime'],
              })
              .exactOptional(),
            muteFocusedConversations: z
              .boolean()
              .meta({
                description:
                  'When set to true, open and active rooms will not create notification sounds.',
              })
              .exactOptional(),
            clockMode: z
              .int()
              .meta({
                description:
                  'The valid display formats for the clock. You can enter the values 0, 1, or 2.\n* `0`: System default\n* `1`: 12-hour clock\n* `2`: 24-hour clock',
              })
              .exactOptional(),
            useEmojis: z
              .boolean()
              .meta({
                description:
                  'A boolean value that indicates whether the user has enabled the option to use emojis.',
              })
              .exactOptional(),
            convertAsciiEmoji: z
              .boolean()
              .meta({
                description:
                  'A boolean value that indicates whether the user has enabled the option to convert ASCII emojis.',
              })
              .exactOptional(),
            saveMobileBandwidth: z
              .boolean()
              .meta({
                description:
                  'A boolean value that indicates whether the user has enabled the option to save mobile bandwidth.',
              })
              .exactOptional(),
            collapseMediaByDefault: z
              .boolean()
              .meta({
                description:
                  'A boolean value that indicates whether the user has enabled the option to collapse media by default.',
              })
              .exactOptional(),
            autoImageLoad: z
              .boolean()
              .meta({
                description:
                  'A boolean value indicates whether the user has enabled the option to load images automatically.',
              })
              .exactOptional(),
            emailNotificationMode: z
              .string()
              .meta({
                description:
                  'The preferred mode for email notifications. The options are:\n  * `all`: Get desktop notifications for all messages.\n  * `mentions`: Get the notifications only for mentions.\n  * `nothing`: Get no desktop notifications.',
                examples: ['mentions'],
              })
              .exactOptional(),
            unreadAlert: z
              .boolean()
              .meta({
                description: 'A boolean value indicates whether the user has enabled the option.',
              })
              .exactOptional(),
            notificationsSoundVolume: z
              .int()
              .meta({ description: 'The sound volume for notifications.' })
              .exactOptional(),
            desktopNotifications: z
              .string()
              .meta({
                description:
                  'The type of desktop notifications.\n* `all`: Get desktop notifications for all messages.\n* `mentions`: Get the notifications only for mentions.\n* `nothing`: Get no desktop notifications.',
                examples: ['mentions'],
              })
              .exactOptional(),
            pushNotifications: z
              .string()
              .meta({
                description:
                  'The type of push notifications.\n* `all`: Get push notifications for all messages.\n* `mentions`: Get the notifications only for mentions.\n* `nothing`: Get no push notifications.',
                examples: ['mentions'],
              })
              .exactOptional(),
            enableAutoAway: z
              .boolean()
              .meta({
                description:
                  'A boolean value that indicates whether the user has enabled the option to update the status as away after a certain amount of idle time.',
              })
              .exactOptional(),
            highlights: z
              .array(z.string().meta({ examples: ['["deploy", "docker"]'] }))
              .meta({
                description:
                  'The message highlights section. You will be notified when someone mentions a word or phrase that you add here. Highlight words are not case-sensitive.',
              })
              .exactOptional(),
            messageViewMode: z
              .int()
              .meta({
                description:
                  'The preferred view mode for the messages i. The available options are:\n  * `0` - Normal\n  * `1` - Cozy\n  * `2` - Compact',
              })
              .exactOptional(),
            hideUsernames: z
              .boolean()
              .meta({
                description:
                  'A boolean value that indicates whether the user has enabled the option to hide usernames.',
              })
              .exactOptional(),
            hideRoles: z
              .boolean()
              .meta({
                description:
                  'A boolean value that indicates whether the user has enabled the option to hide roles.',
              })
              .exactOptional(),
            displayAvatars: z
              .boolean()
              .meta({
                description:
                  'A boolean value that indicates whether the user has enabled the option to display user avatars.',
              })
              .exactOptional(),
            hideFlexTab: z
              .boolean()
              .meta({
                description:
                  'A boolean value that indicates whether the user has enabled the option to automatically close the right sidebar in rooms when you click outside them.',
              })
              .exactOptional(),
            sendOnEnter: z
              .string()
              .meta({
                description:
                  'Set how you want the **Enter** key to behave when sending messages.\n\n* `normal` - Send messages with the **Enter** key.\n* `alternative` - Send messages with **Enter** + **Ctrl/Alt/Shift/Cmd**.\n* `desktop` - Send messages with **Enter** only on the desktop.',
              })
              .exactOptional(),
            idleTimeLimit: z
              .int()
              .meta({
                description:
                  'The time limit that is to be considered as idle time. After this time, the user status changes to `away`.',
                examples: [300],
              })
              .exactOptional(),
            sidebarShowFavorites: z
              .boolean()
              .meta({
                description:
                  'A boolean value that indicates whether the user has enabled the option to show favorites on the sidebar.',
              })
              .exactOptional(),
            sidebarShowUnread: z
              .boolean()
              .meta({
                description:
                  'A boolean value that indicates whether the user has enabled the option to show unread messages in the sidebar.',
              })
              .exactOptional(),
            statusVisibilityDenied: z
              .array(z.string())
              .meta({
                description:
                  'The usernames of users who cannot see your presence and status message. Send an empty array to clear the list.',
              })
              .exactOptional(),
            sidebarSortby: z
              .string()
              .meta({
                description:
                  'To sort the messages in the sidebar alphabetically or by activity. The values can be:\n  * `activity`\n  * `alphabetical`',
              })
              .exactOptional(),
            sidebarViewMode: z
              .string()
              .meta({
                description:
                  'The view mode of the sidebar. The values can be:\n  * `extended`\n  * `medium`\n  * `condensed`',
              })
              .exactOptional(),
            sidebarDisplayAvatar: z
              .boolean()
              .meta({
                description:
                  'A boolean value that indicates whether the user has enabled the option to display avatars in the sidebar.',
              })
              .exactOptional(),
            sidebarGroupByType: z
              .boolean()
              .meta({
                description:
                  'A boolean value that indicates whether the user has enabled the option to show the grouped values in the sidebar.',
              })
              .exactOptional(),
            sidebarCategories: z
              .array(
                z.strictObject({
                  _id: z
                    .string()
                    .meta({
                      description:
                        'The category ID. For system groups, this is the group key, for example `Favorites`, `Channels`, `Direct_Messages`, `Discussions`, or `Teams`.',
                    }),
                  name: z.string().min(1).max(30).meta({ description: 'The category name.' }),
                  default: z
                    .boolean()
                    .meta({
                      description:
                        'Whether the entry is a system group rather than a custom category.',
                    })
                    .exactOptional(),
                  showUnreads: z
                    .boolean()
                    .meta({ description: 'Whether to show unread rooms in the category.' })
                    .exactOptional(),
                  keepUnreadsOnTop: z
                    .boolean()
                    .meta({
                      description: 'Whether to keep unread rooms at the top of the category.',
                    })
                    .exactOptional(),
                }),
              )
              .meta({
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
              })
              .exactOptional(),
            dontAskAgainList: z
              .array(
                z.object({ action: z.string().exactOptional(), label: z.string().exactOptional() }),
              )
              .meta({
                description:
                  'This field stores all the "warnings" a user opted not to be displayed again. An example where this works is when hiding a room.\n"dontAskAgainList\\":[{\\"action\\":\\"hideRoom\\",\\"label\\":\\"Hide\\"}]"',
              })
              .exactOptional(),
            notifyCalendarEvents: z
              .boolean()
              .default(false)
              .meta({
                description:
                  'If you are using Outlook Calendar in your workspace, you can enable or disable calendar event notifications using this parameter.',
              })
              .exactOptional(),
            themeAppearence: z
              .string()
              .default('auto')
              .meta({
                description:
                  'Set your preferrred workspace theme. The options are:\r\n* `light`\r\n* `dark`\r\n* `auto`\r\n* `high-contrast`',
                examples: ['light'],
              })
              .exactOptional(),
            masterVolume: z
              .number()
              .meta({
                description: 'Control the volume for all sounds coming from your workspace.',
              })
              .exactOptional(),
            alsoSendThreadToChannel: z
              .string()
              .meta({
                description:
                  'When replying to a thread, select how your replies should be sent to the room:\r\n* `never`: Thread replies are not sent to the channel.\r\n* `always`: Thread replies are sent to the channel.\r\n* `default`: Defaults to the workspace settings set by the admin.',
              })
              .exactOptional(),
            desktopNotificationRequireInteraction: z
              .boolean()
              .meta({
                description:
                  'When set to true, notifications will remain in the notification panel until they are visited or closed.',
              })
              .exactOptional(),
            showThreadsInMainChannel: z
              .boolean()
              .meta({
                description:
                  "When set to true, all replies under a thread will also be displayed directly in the main room. When disabled, they're displayed based on the sender's choice.",
              })
              .exactOptional(),
            fontSize: z
              .string()
              .meta({
                description:
                  'Set the font size. The options are:\r\n* `small`\r\n* `medium`\r\n* `large`',
              })
              .exactOptional(),
            receiveLoginDetectionEmail: z
              .boolean()
              .meta({
                description:
                  'Set this option to true to get an email notification whenever a login is made to your account.',
              })
              .exactOptional(),
            omnichannelTranscriptPDF: z
              .boolean()
              .meta({
                description:
                  'Set to true to always export the transcript as PDF at the end of Omnichannel conversations.',
              })
              .exactOptional(),
            omnichannelTranscriptEmail: z
              .boolean()
              .meta({
                description:
                  'Set to true to always send the transcript to contacts at the end of conversations.',
              })
              .exactOptional(),
            omnichannelHideConversationAfterClosing: z
              .boolean()
              .meta({
                description:
                  'Set to true to redirect agents to the home page after closing a conversation.',
              })
              .exactOptional(),
            enableMobileRinging: z
              .boolean()
              .meta({
                description:
                  'If you are using the Rocket.Chat Voice feature, you can set this parameter to true for mobile call notifications.',
              })
              .exactOptional(),
            utcOffset: z
              .number()
              .meta({
                description:
                  "The user's UTC offset in hours. Used to localize times such as notification schedules.",
                examples: [-3],
              })
              .exactOptional(),
          })
          .meta({ description: 'The object with the following preference details.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.forgotPassword',
    sValidator(
      'json',
      z.object({
        email: z
          .string()
          .meta({
            description: 'The email to send password reset link.',
            examples: ['email@rocket.cat'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users.getUsernameSuggestion',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users.getAvatarSuggestion',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users.checkUsernameAvailability',
    sValidator('query', z.object({ username: z.string().meta({ examples: ['johnDoe'] }) })),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.generatePersonalAccessToken',
    sValidator(
      'header',
      z.object({
        'x-auth-token': z.string(),
        'x-user-id': z.string(),
        'x-2fa-code': z.string().exactOptional(),
        'x-2fa-method': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        tokenName: z.string().meta({ description: 'The name of the token.' }),
        bypassTwoFactor: z
          .boolean()
          .default(false)
          .meta({ description: 'If 2FA requirement should be ignored when using this token.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.regeneratePersonalAccessToken',
    sValidator(
      'header',
      z.object({
        'x-auth-token': z.string(),
        'x-user-id': z.string(),
        'x-2fa-code': z.string().exactOptional(),
        'x-2fa-method': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({ tokenName: z.string().meta({ description: 'The name of the token.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users.getPersonalAccessTokens',
    sValidator('header', z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.removePersonalAccessToken',
    sValidator(
      'header',
      z.object({
        'x-auth-token': z.string(),
        'x-user-id': z.string(),
        'x-2fa-code': z.string().exactOptional(),
        'x-2fa-method': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({ tokenName: z.string().meta({ description: 'The name of the token.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users.requestDataDownload',
    sValidator('query', z.object({ fullExport: z.stringbool().default(false).exactOptional() })),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.logoutOtherClients',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users.autocomplete',
    sValidator('query', z.object({ selector: z.object({}) })),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.removeOtherTokens',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.resetE2EKey',
    sValidator(
      'header',
      z.object({
        'x-auth-token': z.string(),
        'x-user-id': z.string(),
        'x-2fa-code': z.string().exactOptional(),
        'x-2fa-method': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        userId: z
          .string()
          .meta({
            description:
              "The `userId` of the user whose e2e key you want to reset. You can also use the `username` parameter. If you don't enter a value, the sender's E2E value is reset.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.resetTOTP',
    sValidator(
      'header',
      z.object({
        'x-auth-token': z.string(),
        'x-user-id': z.string(),
        'x-2fa-code': z.string().exactOptional(),
        'x-2fa-method': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        userId: z
          .string()
          .meta({
            description:
              "The `userId` of the user whose TOTP you want to reset. You can also use the username. If you do not enter a value, the sender's TOTP is reset.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users.listTeams',
    sValidator('query', z.object({ userId: z.string() })),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/moderation.reportUser',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        userId: z
          .string()
          .meta({
            description: 'The ID of the user to be reported.',
            examples: ['ByehQjC44FwMeiLbX'],
          }),
        description: z
          .string()
          .meta({ description: 'The reason for reporting the user.', examples: ['test'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.logout',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        userId: z
          .string()
          .meta({
            description: 'Enter the user ID to be logged out.',
            examples: ['BsNr28znDkG8aeo7W'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/ldap.syncNow',
    sValidator(
      'header',
      z.object({
        'x-auth-token': z.string(),
        'x-user-id': z.string(),
        'x-2fa-code': z.string().exactOptional(),
        'x-2fa-method': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/ldap.testConnection',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/ldap.testSearch',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        username: z
          .string()
          .meta({ description: 'The username that you want to search.', examples: ['bob'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/avatar/:subject',
    sValidator('param', z.object({ subject: z.string() })),
    sValidator(
      'query',
      z.object({
        format: z.string().exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        rc_uid: z.string().exactOptional(),
        rc_token: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.sendWelcomeEmail',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        email: z
          .string()
          .meta({
            description: "The user's email address to which you want to send the welcome email.",
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sendInvitationEmail',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        emails: z
          .array(z.string().meta({ examples: ['example@example.com'] }))
          .meta({
            description: 'Enter the list of emails to which you want to send the invitation.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.sendConfirmationEmail',
    sValidator(
      'json',
      z.object({
        email: z
          .string()
          .meta({
            description: 'Enter the email address that needs to be verified.',
            examples: ['example@example.com'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.verifyEmail',
    sValidator(
      'json',
      z.object({
        token: z
          .string()
          .meta({
            description: 'The email verification token the user received by email.',
            examples: ['hf5Wf4Kj9R3mR7cQ2xkPd'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users.listByStatus',
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.any().exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        status: z
          .string()
          .meta({ examples: ['active'] })
          .exactOptional(),
        hasLoggedIn: z
          .stringbool()
          .meta({ examples: [true] })
          .exactOptional(),
        type: z
          .string()
          .meta({ examples: ['user'] })
          .exactOptional(),
        'roles[]': z
          .string()
          .meta({ examples: ['bot'] })
          .exactOptional(),
        searchTerm: z
          .string()
          .meta({ examples: ['test'] })
          .exactOptional(),
        'inactiveReason[]': z
          .string()
          .meta({ examples: ['deactivated'] })
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/saml.parseMetadata',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.strictObject({
        url: z
          .string()
          .min(1)
          .meta({
            description: 'The URL of the SAML IdP metadata document.',
            examples: ['https://idp.example.com/metadata'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
