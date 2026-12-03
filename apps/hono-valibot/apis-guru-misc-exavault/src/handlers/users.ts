import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { UserPermissionsSchema } from '../components'

export const usersHandler = new Hono()
  .get(
    '/users',
    sValidator(
      'query',
      v.partial(
        v.object({
          username: v.string(),
          homeResource: v.string(),
          nickname: v.string(),
          email: v.pipe(v.string(), v.metadata({ examples: ['*@example.co'] })),
          role: v.pipe(v.string(), v.metadata({ examples: ['use'] })),
          status: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          search: v.string(),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          sort: v.pipe(v.string(), v.metadata({ examples: ['homeDir,-modified'] })),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          include: v.string(),
        }),
      ),
    ),
    sValidator('header', v.object({ 'ev-api-key': v.string(), 'ev-access-token': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users',
    sValidator('header', v.object({ 'ev-api-key': v.string(), 'ev-access-token': v.string() })),
    sValidator(
      'json',
      v.object({
        email: v.pipe(
          v.pipe(v.string(), v.email()),
          v.description('Email address for the user'),
          v.metadata({ examples: ['testuser@example.com'] }),
        ),
        expiration: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional timestamp when the user should expire, formatted in date-time.',
            ),
            v.metadata({ examples: ['2011-03-21 00:18:56'] }),
          ),
        ),
        homeResource: v.pipe(
          v.string(),
          v.description(
            "Resource identifier for the user's home folder. See details on [how to specify resources](#section/Identifying-Resources) above.\n\nThe user will be locked to this directory and unable to move 'up' in the account. If the folder does not exist in the account, it will be created when the user is created. \n\nUsers with the `role` **admin** should have their homeResource set to '/'",
          ),
          v.metadata({ examples: ['/'] }),
        ),
        locked: v.optional(
          v.pipe(
            v.boolean(),
            v.description('If true, the user will not be able to log in'),
            v.metadata({ examples: [true] }),
          ),
        ),
        nickname: v.optional(
          v.pipe(
            v.string(),
            v.description("An optional nickname (e.g. 'David from Sales')."),
            v.metadata({ examples: ['testnickname'] }),
          ),
        ),
        onboarding: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Set this to **true** to enable extra help popups in the web file manager for this user.',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        password: v.pipe(v.string(), v.description('Password for the user')),
        permissions: v.pipe(
          v.partial(
            v.object({
              changePassword: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
              delete: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
              deleteFormData: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
              download: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
              list: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
              modify: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
              notification: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
              share: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
              upload: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
              viewFormData: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
            }),
          ),
          v.description(
            'An object containing name/value pairs for each permission. Any permission that is not passed will be set to `false` by default. Note that users will be unable to see any files in the account unless you include `list` permission.\nWhen creating a user with the `role` **admin**, you should set all of the permissions to `true`',
          ),
        ),
        role: v.pipe(
          v.picklist(['user', 'admin']),
          v.description('The type of user to create, either **user** or **admin**.'),
          v.metadata({ examples: ['user'] }),
        ),
        timeZone: v.pipe(
          v.string(),
          v.description(
            "Time zone, used for accurate time display within the application. See <a href='https://php.net/manual/en/timezones.php' target='blank'>this page</a> for allowed values.\n",
          ),
          v.metadata({ examples: ['America/Los_Angeles'] }),
        ),
        username: v.pipe(
          v.string(),
          v.description(
            'Username of the user to create. This should follow standard username conventions - spaces are not allowed, etc. We do allow email addresses as usernames.\n\n**Note** Usernames must be unique across all ExaVault accounts.',
          ),
          v.metadata({ examples: ['testuser'] }),
        ),
        welcomeEmail: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If **true**, send this new user a welcome email upon creation. The content of the welcome email can be configured with the [PATCH /accounts](#operation/updateAccount) method.',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.metadata({ examples: [2224] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          include: v.pipe(v.string(), v.metadata({ examples: ['homeResource,ownerAccount'] })),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'ev-api-key': v.pipe(
          v.string(),
          v.metadata({ examples: ['exampleaccount-zwSuWUZ8S38h33qPS8v0s'] }),
        ),
        'ev-access-token': v.pipe(
          v.string(),
          v.metadata({
            examples: ['19853ef63a0bc348024a9e4cfd4a92520d2dfd04e88d8679fb1ed6bc551593d1'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.metadata({ examples: [2224] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'ev-api-key': v.string(),
        'ev-access-token': v.pipe(
          v.string(),
          v.metadata({
            examples: ['19853ef63a0bc348024a9e4cfd4a92520d2dfd04e88d8679fb1ed6bc551593d1'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.metadata({ examples: [2224] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'ev-api-key': v.pipe(
          v.string(),
          v.metadata({ examples: ['exampleaccount-zwSuWUZ8S38h33qPS8v0s'] }),
        ),
        'ev-access-token': v.pipe(
          v.string(),
          v.metadata({
            examples: ['19853ef63a0bc348024a9e4cfd4a92520d2dfd04e88d8679fb1ed6bc551593d1'],
          }),
        ),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          email: v.pipe(
            v.pipe(v.string(), v.email()),
            v.description('Email address for the user'),
            v.metadata({ examples: ['testuser@example.com'] }),
          ),
          expiration: v.pipe(
            v.string(),
            v.description('Optional timestamp when the user should expire.'),
            v.metadata({ examples: ['2011-03-21 00:18:56'] }),
          ),
          homeResource: v.pipe(
            v.string(),
            v.description(
              "Resource identifier for the user's home folder. See details on [how to specify resources](#section/Identifying-Resources) above.\n\nThe user will be locked to this directory and unable to move 'up' in the account. If the folder does not exist in the account, it will be created when the user logs in.\n\nThis setting is ignored for users with the `role` **admin**.",
            ),
            v.metadata({ examples: ['/'] }),
          ),
          locked: v.pipe(
            v.boolean(),
            v.description('If true, the user will be prevented from logging in'),
            v.metadata({ examples: [true] }),
          ),
          nickname: v.pipe(
            v.string(),
            v.description("An optional nickname (e.g. 'David from Sales')."),
            v.metadata({ examples: ['testnickname'] }),
          ),
          onboarding: v.pipe(
            v.boolean(),
            v.description(
              'Set this to **true** to enable extra help popups in the web file manager for this user.',
            ),
            v.metadata({ examples: [true] }),
          ),
          password: v.pipe(v.string(), v.description('New password for the user')),
          permissions: UserPermissionsSchema,
          role: v.pipe(
            v.picklist(['user', 'admin']),
            v.description(
              'The type of user (**admin** or **user**). Note that admin users cannot have a `homeResource` other than \'/\', and will have full permissions, but you must provide at least "download,upload,list,delete" in the `permissions` parameter.',
            ),
            v.metadata({ examples: ['user'] }),
          ),
          timeZone: v.pipe(
            v.string(),
            v.description(
              "Time zone, used for accurate time display within the application. See <a href='https://php.net/manual/en/timezones.php' target='blank'>this page</a> for allowed values.\n",
            ),
            v.metadata({ examples: ['America/Los_Angeles'] }),
          ),
          username: v.pipe(
            v.string(),
            v.description(
              'New username for the user. This should follow standard username conventions - spaces are not allowed, etc. We do allow email addresses as usernames.\n\n**Note** Usernames must be unique across all ExaVault accounts.',
            ),
            v.metadata({ examples: ['testuser'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
