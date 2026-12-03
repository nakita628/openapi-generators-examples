import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import { UserPermissionsSchema } from '../components'

export const usersHandler = new Hono()
  .get(
    '/users',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.optionalKey(Schema.String),
          homeResource: Schema.optionalKey(Schema.String),
          nickname: Schema.optionalKey(Schema.String),
          email: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['*@example.co'] }),
          ),
          role: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['use'] })),
          status: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
          search: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          sort: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['homeDir,-modified'] }),
          ),
          limit: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          include: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'ev-api-key': Schema.String, 'ev-access-token': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'ev-api-key': Schema.String, 'ev-access-token': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
          ).annotate({
            description: 'Email address for the user',
            jsonSchemaExamples: ['testuser@example.com'],
          }),
          expiration: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional timestamp when the user should expire, formatted in date-time.',
              jsonSchemaExamples: ['2011-03-21 00:18:56'],
            }),
          ),
          homeResource: Schema.String.annotate({
            description:
              "Resource identifier for the user's home folder. See details on [how to specify resources](#section/Identifying-Resources) above.\n\nThe user will be locked to this directory and unable to move 'up' in the account. If the folder does not exist in the account, it will be created when the user is created. \n\nUsers with the `role` **admin** should have their homeResource set to '/'",
            jsonSchemaExamples: ['/'],
          }),
          locked: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'If true, the user will not be able to log in',
              jsonSchemaExamples: [true],
            }),
          ),
          nickname: Schema.optionalKey(
            Schema.String.annotate({
              description: "An optional nickname (e.g. 'David from Sales').",
              jsonSchemaExamples: ['testnickname'],
            }),
          ),
          onboarding: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Set this to **true** to enable extra help popups in the web file manager for this user.',
              jsonSchemaExamples: [true],
            }),
          ),
          password: Schema.String.annotate({ description: 'Password for the user' }),
          permissions: Schema.Struct({
            changePassword: Schema.optionalKey(
              Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
            ),
            delete: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
            deleteFormData: Schema.optionalKey(
              Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
            ),
            download: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
            list: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
            modify: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
            notification: Schema.optionalKey(
              Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
            ),
            share: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
            upload: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
            viewFormData: Schema.optionalKey(
              Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
            ),
          }).annotate({
            description:
              'An object containing name/value pairs for each permission. Any permission that is not passed will be set to `false` by default. Note that users will be unable to see any files in the account unless you include `list` permission.\nWhen creating a user with the `role` **admin**, you should set all of the permissions to `true`',
          }),
          role: Schema.Literals(['user', 'admin']).annotate({
            description: 'The type of user to create, either **user** or **admin**.',
            jsonSchemaExamples: ['user'],
          }),
          timeZone: Schema.String.annotate({
            description:
              "Time zone, used for accurate time display within the application. See <a href='https://php.net/manual/en/timezones.php' target='blank'>this page</a> for allowed values.\n",
            jsonSchemaExamples: ['America/Los_Angeles'],
          }),
          username: Schema.String.annotate({
            description:
              'Username of the user to create. This should follow standard username conventions - spaces are not allowed, etc. We do allow email addresses as usernames.\n\n**Note** Usernames must be unique across all ExaVault accounts.',
            jsonSchemaExamples: ['testuser'],
          }),
          welcomeEmail: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If **true**, send this new user a welcome email upon creation. The content of the welcome email can be configured with the [PATCH /accounts](#operation/updateAccount) method.',
              jsonSchemaExamples: [true],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({ jsonSchemaExamples: [2224] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['homeResource,ownerAccount'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'ev-api-key': Schema.String.annotate({
            jsonSchemaExamples: ['exampleaccount-zwSuWUZ8S38h33qPS8v0s'],
          }),
          'ev-access-token': Schema.String.annotate({
            jsonSchemaExamples: [
              '19853ef63a0bc348024a9e4cfd4a92520d2dfd04e88d8679fb1ed6bc551593d1',
            ],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({ jsonSchemaExamples: [2224] }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'ev-api-key': Schema.String,
          'ev-access-token': Schema.String.annotate({
            jsonSchemaExamples: [
              '19853ef63a0bc348024a9e4cfd4a92520d2dfd04e88d8679fb1ed6bc551593d1',
            ],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({ jsonSchemaExamples: [2224] }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'ev-api-key': Schema.String.annotate({
            jsonSchemaExamples: ['exampleaccount-zwSuWUZ8S38h33qPS8v0s'],
          }),
          'ev-access-token': Schema.String.annotate({
            jsonSchemaExamples: [
              '19853ef63a0bc348024a9e4cfd4a92520d2dfd04e88d8679fb1ed6bc551593d1',
            ],
          }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ).annotate({
              description: 'Email address for the user',
              jsonSchemaExamples: ['testuser@example.com'],
            }),
          ),
          expiration: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Optional timestamp when the user should expire.',
              jsonSchemaExamples: ['2011-03-21 00:18:56'],
            }),
          ),
          homeResource: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Resource identifier for the user's home folder. See details on [how to specify resources](#section/Identifying-Resources) above.\n\nThe user will be locked to this directory and unable to move 'up' in the account. If the folder does not exist in the account, it will be created when the user logs in.\n\nThis setting is ignored for users with the `role` **admin**.",
              jsonSchemaExamples: ['/'],
            }),
          ),
          locked: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'If true, the user will be prevented from logging in',
              jsonSchemaExamples: [true],
            }),
          ),
          nickname: Schema.optionalKey(
            Schema.String.annotate({
              description: "An optional nickname (e.g. 'David from Sales').",
              jsonSchemaExamples: ['testnickname'],
            }),
          ),
          onboarding: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Set this to **true** to enable extra help popups in the web file manager for this user.',
              jsonSchemaExamples: [true],
            }),
          ),
          password: Schema.optionalKey(
            Schema.String.annotate({ description: 'New password for the user' }),
          ),
          permissions: Schema.optionalKey(UserPermissionsSchema),
          role: Schema.optionalKey(
            Schema.Literals(['user', 'admin']).annotate({
              description:
                'The type of user (**admin** or **user**). Note that admin users cannot have a `homeResource` other than \'/\', and will have full permissions, but you must provide at least "download,upload,list,delete" in the `permissions` parameter.',
              jsonSchemaExamples: ['user'],
            }),
          ),
          timeZone: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Time zone, used for accurate time display within the application. See <a href='https://php.net/manual/en/timezones.php' target='blank'>this page</a> for allowed values.\n",
              jsonSchemaExamples: ['America/Los_Angeles'],
            }),
          ),
          username: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'New username for the user. This should follow standard username conventions - spaces are not allowed, etc. We do allow email addresses as usernames.\n\n**Note** Usernames must be unique across all ExaVault accounts.',
              jsonSchemaExamples: ['testuser'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
