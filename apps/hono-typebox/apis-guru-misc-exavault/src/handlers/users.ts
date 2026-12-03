import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { UserPermissionsSchema } from '../components'

export const usersHandler = new Hono()
  .get(
    '/users',
    tbValidator(
      'query',
      Type.Object({
        username: Type.Optional(Type.String()),
        homeResource: Type.Optional(Type.String()),
        nickname: Type.Optional(Type.String()),
        email: Type.Optional(Type.String({ examples: ['*@example.co'] })),
        role: Type.Optional(Type.String({ examples: ['use'] })),
        status: Type.Optional(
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
        search: Type.Optional(Type.String()),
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
        sort: Type.Optional(Type.String({ examples: ['homeDir,-modified'] })),
        limit: Type.Optional(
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
        include: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'ev-api-key': Type.String(), 'ev-access-token': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users',
    tbValidator(
      'header',
      Type.Object({ 'ev-api-key': Type.String(), 'ev-access-token': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        email: Type.String({
          format: 'email',
          description: 'Email address for the user',
          examples: ['testuser@example.com'],
        }),
        expiration: Type.Optional(
          Type.String({
            description: 'Optional timestamp when the user should expire, formatted in date-time.',
            examples: ['2011-03-21 00:18:56'],
          }),
        ),
        homeResource: Type.String({
          description:
            "Resource identifier for the user's home folder. See details on [how to specify resources](#section/Identifying-Resources) above.\n\nThe user will be locked to this directory and unable to move 'up' in the account. If the folder does not exist in the account, it will be created when the user is created. \n\nUsers with the `role` **admin** should have their homeResource set to '/'",
          examples: ['/'],
        }),
        locked: Type.Optional(
          Type.Boolean({
            description: 'If true, the user will not be able to log in',
            examples: [true],
          }),
        ),
        nickname: Type.Optional(
          Type.String({
            description: "An optional nickname (e.g. 'David from Sales').",
            examples: ['testnickname'],
          }),
        ),
        onboarding: Type.Optional(
          Type.Boolean({
            description:
              'Set this to **true** to enable extra help popups in the web file manager for this user.',
            examples: [true],
          }),
        ),
        password: Type.String({ description: 'Password for the user' }),
        permissions: Type.Object(
          {
            changePassword: Type.Optional(Type.Boolean({ examples: [true] })),
            delete: Type.Optional(Type.Boolean({ examples: [true] })),
            deleteFormData: Type.Optional(Type.Boolean({ examples: [true] })),
            download: Type.Optional(Type.Boolean({ examples: [true] })),
            list: Type.Optional(Type.Boolean({ examples: [true] })),
            modify: Type.Optional(Type.Boolean({ examples: [true] })),
            notification: Type.Optional(Type.Boolean({ examples: [true] })),
            share: Type.Optional(Type.Boolean({ examples: [true] })),
            upload: Type.Optional(Type.Boolean({ examples: [true] })),
            viewFormData: Type.Optional(Type.Boolean({ examples: [true] })),
          },
          {
            description:
              'An object containing name/value pairs for each permission. Any permission that is not passed will be set to `false` by default. Note that users will be unable to see any files in the account unless you include `list` permission.\nWhen creating a user with the `role` **admin**, you should set all of the permissions to `true`',
          },
        ),
        role: Type.Union([Type.Literal('user'), Type.Literal('admin')], {
          description: 'The type of user to create, either **user** or **admin**.',
          examples: ['user'],
        }),
        timeZone: Type.String({
          description:
            "Time zone, used for accurate time display within the application. See <a href='https://php.net/manual/en/timezones.php' target='blank'>this page</a> for allowed values.\n",
          examples: ['America/Los_Angeles'],
        }),
        username: Type.String({
          description:
            'Username of the user to create. This should follow standard username conventions - spaces are not allowed, etc. We do allow email addresses as usernames.\n\n**Note** Usernames must be unique across all ExaVault accounts.',
          examples: ['testuser'],
        }),
        welcomeEmail: Type.Optional(
          Type.Boolean({
            description:
              'If **true**, send this new user a welcome email upon creation. The content of the welcome email can be configured with the [PATCH /accounts](#operation/updateAccount) method.',
            examples: [true],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        include: Type.Optional(Type.String({ examples: ['homeResource,ownerAccount'] })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'ev-api-key': Type.String({ examples: ['exampleaccount-zwSuWUZ8S38h33qPS8v0s'] }),
        'ev-access-token': Type.String({
          examples: ['19853ef63a0bc348024a9e4cfd4a92520d2dfd04e88d8679fb1ed6bc551593d1'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'ev-api-key': Type.String(),
        'ev-access-token': Type.String({
          examples: ['19853ef63a0bc348024a9e4cfd4a92520d2dfd04e88d8679fb1ed6bc551593d1'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'ev-api-key': Type.String({ examples: ['exampleaccount-zwSuWUZ8S38h33qPS8v0s'] }),
        'ev-access-token': Type.String({
          examples: ['19853ef63a0bc348024a9e4cfd4a92520d2dfd04e88d8679fb1ed6bc551593d1'],
        }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        email: Type.Optional(
          Type.String({
            format: 'email',
            description: 'Email address for the user',
            examples: ['testuser@example.com'],
          }),
        ),
        expiration: Type.Optional(
          Type.String({
            description: 'Optional timestamp when the user should expire.',
            examples: ['2011-03-21 00:18:56'],
          }),
        ),
        homeResource: Type.Optional(
          Type.String({
            description:
              "Resource identifier for the user's home folder. See details on [how to specify resources](#section/Identifying-Resources) above.\n\nThe user will be locked to this directory and unable to move 'up' in the account. If the folder does not exist in the account, it will be created when the user logs in.\n\nThis setting is ignored for users with the `role` **admin**.",
            examples: ['/'],
          }),
        ),
        locked: Type.Optional(
          Type.Boolean({
            description: 'If true, the user will be prevented from logging in',
            examples: [true],
          }),
        ),
        nickname: Type.Optional(
          Type.String({
            description: "An optional nickname (e.g. 'David from Sales').",
            examples: ['testnickname'],
          }),
        ),
        onboarding: Type.Optional(
          Type.Boolean({
            description:
              'Set this to **true** to enable extra help popups in the web file manager for this user.',
            examples: [true],
          }),
        ),
        password: Type.Optional(Type.String({ description: 'New password for the user' })),
        permissions: Type.Optional(UserPermissionsSchema),
        role: Type.Optional(
          Type.Union([Type.Literal('user'), Type.Literal('admin')], {
            description:
              'The type of user (**admin** or **user**). Note that admin users cannot have a `homeResource` other than \'/\', and will have full permissions, but you must provide at least "download,upload,list,delete" in the `permissions` parameter.',
            examples: ['user'],
          }),
        ),
        timeZone: Type.Optional(
          Type.String({
            description:
              "Time zone, used for accurate time display within the application. See <a href='https://php.net/manual/en/timezones.php' target='blank'>this page</a> for allowed values.\n",
            examples: ['America/Los_Angeles'],
          }),
        ),
        username: Type.Optional(
          Type.String({
            description:
              'New username for the user. This should follow standard username conventions - spaces are not allowed, etc. We do allow email addresses as usernames.\n\n**Note** Usernames must be unique across all ExaVault accounts.',
            examples: ['testuser'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
