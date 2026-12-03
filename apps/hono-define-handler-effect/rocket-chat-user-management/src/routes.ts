import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const AuthTokenParamsSchema = Schema.String
export const UserIdParamsSchema = Schema.String
export const X2faCodeParamsSchema = Schema.String
export const X2faMethodParamsSchema = Schema.String
export const OffsetParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
export const SortParamsSchema = Schema.Unknown
export const CountParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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

export const AuthorizationErrorResponse = {
  description: 'Unauthorized',
  content: {
    'application/json': {
      schema: Schema.Struct({
        success: Schema.optionalKey(Schema.Boolean),
        error: Schema.optionalKey(Schema.String),
      }),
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
      schema: Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
      examples: { Success: { value: { success: true } } },
    },
  },
}

export const getApiV1PermissionsListAllHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ updatedSince: Schema.optionalKey(Schema.String) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      update: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            _updatedAt: Schema.optionalKey(Schema.String),
            roles: Schema.optionalKey(Schema.Array(Schema.String)),
          }),
        ),
      ),
      remove: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1PermissionsUpdateHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      permissions: Schema.Array(
        Schema.Struct({
          _id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Enter the permission ID.',
              jsonSchemaExamples: ['access-permissions'],
            }),
          ),
          roles: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({
                description:
                  "For default Rocket.Chat roles, you can enter the role names such as `admin`, `user`, `owner`, etc. If you are updating the permissions for a custom role, enter the custom role ID instead of the role name. Use the <a href='https://developer.rocket.chat/apidocs/get-roles' target='_blank'>Get Roles</a> endpoint to get the list of roles with IDs in your workspace.",
                jsonSchemaExamples: ['admin'],
              }),
            ),
          ),
        }),
      ).annotate({ description: 'The array of roles to overwrite.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      permissions: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            roles: Schema.optionalKey(Schema.Array(Schema.String)),
          }),
        ),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1PermissionsAddRoleHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      permissionId: Schema.String.annotate({
        description: 'The permission ID.',
        jsonSchemaExamples: ['create-team-channel'],
      }),
      role: Schema.String.annotate({
        description:
          'The role to grant the permission to. For default Rocket.Chat roles, enter the role name, such as `admin` or `user`. For custom roles, enter the role ID.',
        jsonSchemaExamples: ['user'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const postApiV1PermissionsRemoveRoleHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      permissionId: Schema.String.annotate({
        description: 'The permission ID.',
        jsonSchemaExamples: ['create-team-channel'],
      }),
      role: Schema.String.annotate({
        description:
          'The role to revoke the permission from. For default Rocket.Chat roles, enter the role name, such as `admin` or `user`. For custom roles, enter the role ID.',
        jsonSchemaExamples: ['user'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const postApiV1RolesCreateHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.annotate({
        description: "Enter the new role's name.",
        jsonSchemaExamples: ['newRole'],
      }),
      scope: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The new role's scope. The scope can either be Users (user level) or Subscriptions (room level). The default value is `Users`.",
          jsonSchemaExamples: ['Subscriptions'],
        }),
      ),
      description: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Enter a description for the new role.',
          jsonSchemaExamples: ['Role description'],
        }),
      ),
      mandatory2fa: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
        {
          description:
            'Whether the role should have a mandatory 2FA. The default value is `false`. If set to true, users assigned to this role are prompted to enter a 2FA code for certain activities.',
        },
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      role: Schema.optionalKey(
        Schema.Struct({
          _id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          scope: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          protected: Schema.optionalKey(Schema.Boolean),
          mandatory2fa: Schema.optionalKey(Schema.Boolean),
          _updatedAt: Schema.optionalKey(Schema.String),
        }),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1RolesUpdateHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      roleId: Schema.String.annotate({
        description: 'The role ID that you want to update.',
        jsonSchemaExamples: ['646c431fa8c3a3ba32d0e1c4'],
      }),
      name: Schema.String.annotate({
        description: 'The updated name of the role.',
        jsonSchemaExamples: ['newRole'],
      }),
      scope: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The updated  scope of the role. The scope can either be Users (user level) or Subscriptions (room level). The default value is `Users`.',
          jsonSchemaExamples: ['Subscriptions'],
        }),
      ),
      description: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Updated description for the role.',
          jsonSchemaExamples: ['Role description'],
        }),
      ),
      mandatory2fa: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
        {
          description:
            'Whether the role should have a mandatory 2FA. The default value is `false`. If set to true, users assigned to this role are prompted to enter a 2FA code for certain activities.',
        },
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      role: Schema.optionalKey(
        Schema.Struct({
          _id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          scope: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          protected: Schema.optionalKey(Schema.Boolean),
          mandatory2fa: Schema.optionalKey(Schema.Boolean),
          _updatedAt: Schema.optionalKey(Schema.String),
        }),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1RolesAddUserToRoleHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        roleId: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The ID of an existing role.',
            jsonSchemaExamples: ['6579adcf2dd9f9d9514f6'],
          }),
        ),
        username: Schema.String.annotate({
          description: 'The user name.',
          jsonSchemaExamples: ['test.fun'],
        }),
        roomId: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The ID of the room where the user should be assigned a role, if it is a room role.',
            jsonSchemaExamples: ['4adb09baa5ad42'],
          }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(Schema.makeFilter((input) => ['roleName'].every((key) => key in input))),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      role: Schema.optionalKey(
        Schema.Struct({
          _id: Schema.optionalKey(Schema.String),
          scope: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          mandatory2fa: Schema.optionalKey(Schema.Boolean),
          name: Schema.optionalKey(Schema.String),
          protected: Schema.optionalKey(Schema.Boolean),
          _updatedAt: Schema.optionalKey(Schema.String),
        }),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1RolesGetUsersInRoleHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      role: Schema.String.annotate({ jsonSchemaExamples: ['653ec9873c7460e18e6f'] }),
      roomId: Schema.optionalKey(Schema.String),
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
          .check(Schema.isInt()),
      ),
      count: Schema.optionalKey(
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
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      users: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            username: Schema.optionalKey(Schema.String),
            type: Schema.optionalKey(Schema.String),
            status: Schema.optionalKey(Schema.String),
            active: Schema.optionalKey(Schema.Boolean),
            name: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1RolesListHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      roles: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            description: Schema.optionalKey(Schema.String),
            mandatory2fa: Schema.optionalKey(Schema.Boolean),
            protected: Schema.optionalKey(Schema.Boolean),
            scope: Schema.optionalKey(Schema.String),
            name: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1RolesSyncHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      updatedSince: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      roles: Schema.optionalKey(
        Schema.Struct({
          update: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                _id: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The role ID. For default roles, this is the same as the role name. For custom roles, this is a generated ID.',
                  }),
                ),
                name: Schema.optionalKey(Schema.String.annotate({ description: 'The role name.' })),
                scope: Schema.optionalKey(
                  Schema.Literals(['Users', 'Subscriptions']).annotate({
                    description:
                      'Whether the role applies to the whole workspace (`Users`) or to rooms (`Subscriptions`).',
                  }),
                ),
                description: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The role description. Can be an empty string.',
                  }),
                ),
                mandatory2fa: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Whether users with this role must use two-factor authentication. This field is optional and can be missing from older roles.',
                  }),
                ),
                protected: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      "Whether the role is a protected default role that can't be deleted.",
                  }),
                ),
                _updatedAt: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({ description: 'The date the role was last updated.' }),
                ),
              }),
            ).annotate({
              description: 'Roles created or updated at or after the `updatedSince` date.',
            }),
          ),
          remove: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                _id: Schema.optionalKey(Schema.String.annotate({ description: 'The role ID.' })),
                name: Schema.optionalKey(Schema.String.annotate({ description: 'The role name.' })),
                scope: Schema.optionalKey(Schema.Literals(['Users', 'Subscriptions'])),
                description: Schema.optionalKey(Schema.String),
                mandatory2fa: Schema.optionalKey(Schema.Boolean),
                protected: Schema.optionalKey(Schema.Boolean),
                __collection__: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The collection the role was deleted from. Always `roles`.',
                  }),
                ),
                _deletedAt: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({ description: 'The date the role was deleted.' }),
                ),
                _updatedAt: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({
                    description: 'The date the role was last updated before it was deleted.',
                  }),
                ),
              }),
            ).annotate({ description: 'Roles deleted after the `updatedSince` date.' }),
          ),
        }),
      ),
      success: Schema.optionalKey(Schema.Literal(true)),
    }),
  ),
})

export const postApiV1RolesDeleteHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      roleId: Schema.String.annotate({
        description: 'The ID of an existing role.',
        jsonSchemaExamples: ['6579adcf2dd9f9d9514f6'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const postApiV1RolesRemoveUserFromRoleHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      roleId: Schema.String.annotate({
        description: 'The ID of an existing role.',
        jsonSchemaExamples: ['6579adcf2dd9f9d9514f6'],
      }),
      username: Schema.String.annotate({
        description: 'The username for which you want to remove the role.',
        jsonSchemaExamples: ['user08'],
      }),
      scope: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Optionally, you can also provide the role scope. The options are `Users` and `Subscriptions`.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const getApiV1RolesGetUsersInPublicRolesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      users: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            username: Schema.optionalKey(Schema.String),
            roles: Schema.optionalKey(Schema.Array(Schema.String)),
          }),
        ),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1UsersCreateHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.annotate({
        description: 'The display name of the user.',
        jsonSchemaExamples: ['Test User'],
      }),
      email: Schema.String.annotate({
        description: 'The email address for the user.',
        jsonSchemaExamples: ['email@user.tld1'],
      }),
      password: Schema.String.annotate({
        description: 'The password for the user.',
        jsonSchemaExamples: ['anypassyouwant'],
      }),
      username: Schema.String.annotate({
        description: 'The username for the user.',
        jsonSchemaExamples: ['uniqueusername1'],
      }),
      active: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
        description:
          "Set the users' active status.  If the user is deactivated, they can not login. By default, the user is active.",
        jsonSchemaExamples: [true],
      }),
      nickname: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The nickname for the user. ',
          jsonSchemaExamples: ['testusername'],
        }),
      ),
      bio: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The bio for the user.',
          jsonSchemaExamples: ['All about the user'],
        }),
      ),
      joinDefaultChannels: Schema.Boolean.pipe(
        Schema.withDecodingDefault(Effect.succeed(true)),
      ).annotate({
        description:
          'Select whether users should automatically join default channels once they are created. By default, it is set to `true`.',
        jsonSchemaExamples: [true],
      }),
      statusText: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The status text of the user.',
          jsonSchemaExamples: ['On a vacation'],
        }),
      ),
      roles: Schema.optionalKey(
        Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['bot'] })).annotate({
          description:
            'The roles to be assigned to this user. If it is not specified, the `user` role is assigned by default.\n**Note:**\n* For default roles, the role name and ID are the same. For custom roles, the name and ID are different. \n* If you are setting a custom role for a user, make sure to enter the custom role ID, and not the role name.\nRefer to [Roles](https://docs.rocket.chat/use-rocket.chat/workspace-administration/permissions#roles) for more information.',
        }),
      ),
      requirePasswordChange: Schema.Boolean.pipe(
        Schema.withDecodingDefault(Effect.succeed(false)),
      ).annotate({
        description:
          'Should the user be required to change their password when they login? It is set to `false` by default',
        jsonSchemaExamples: [false],
      }),
      setRandomPassword: Schema.Boolean.pipe(
        Schema.withDecodingDefault(Effect.succeed(false)),
      ).annotate({
        description:
          'Should the user be assigned a random password once they are created? It is set to `false` by defualt.',
        jsonSchemaExamples: [false],
      }),
      sendWelcomeEmail: Schema.Boolean.pipe(
        Schema.withDecodingDefault(Effect.succeed(false)),
      ).annotate({
        description: 'Should the user get a welcome email? It is set to `true` by default.',
        jsonSchemaExamples: [false],
      }),
      sipExtension: Schema.optionalKey(
        Schema.String.annotate({
          description: "The user's SIP extension (formerly `freeSwitchExtension`).",
        }),
      ),
      phones: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            number: Schema.String.annotate({
              description: 'The phone number. Spaces are removed.',
            }),
            label: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ).annotate({ description: 'A label for the number, for example `Work`.' }),
            ),
          }),
        )
          .check(Schema.isMaxLength(10))
          .annotate({
            description: "The user's phone numbers. Up to 10 numbers, each with an optional label.",
          }),
      ),
      verified: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
        description:
          "Should the user's email address be verified when created? It is set to `false` by default.",
        jsonSchemaExamples: [false],
      }),
      customFields: Schema.optionalKey(
        Schema.Struct({}).annotate({
          description:
            'A valid JSON object of key-value pairs consisting of additional fields to be\nadded during user registration. By default, the value is `undefined`.\nTo save custom fields, you must first define them in the [workspace admin settings](https://docs.rocket.chat/use-rocket.chat/workspace-administration/settings/accounts/custom-fields).\nFor information on how to view the custom fields, see the [Get Users List](https://developer.rocket.chat/reference/api/rest-api/endpoints/user-management/users-endpoints/get-users-list) endpoint.',
          jsonSchemaExamples: [{ clearance: 'High', team: 'Queen' }],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      user: Schema.optionalKey(
        Schema.Struct({
          _id: Schema.optionalKey(Schema.String),
          createdAt: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
          emails: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                address: Schema.optionalKey(Schema.String),
                verified: Schema.optionalKey(Schema.Boolean),
              }),
            ),
          ),
          type: Schema.optionalKey(Schema.String),
          roles: Schema.optionalKey(Schema.Array(Schema.String)),
          status: Schema.optionalKey(Schema.String),
          active: Schema.optionalKey(Schema.Boolean),
          _updatedAt: Schema.optionalKey(Schema.String),
          bio: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          nickname: Schema.optionalKey(Schema.String),
          requirePasswordChange: Schema.optionalKey(Schema.Boolean),
          settings: Schema.optionalKey(Schema.Struct({})),
        }),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1UsersRegisterHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      username: Schema.String.annotate({
        description: 'The username for the user.',
        jsonSchemaExamples: ['rogersmith'],
      }),
      email: Schema.String.annotate({
        description: 'The email for the user.',
        jsonSchemaExamples: ['roger@example.com'],
      }),
      pass: Schema.String.annotate({
        description: 'The password for the user.',
        jsonSchemaExamples: ['passw0rd'],
      }),
      name: Schema.String.annotate({
        description:
          'The name of the user. \nThe value can be an empty string if `Require Name For Signup` is disabled in [account registration](https://docs.rocket.chat/use-rocket.chat/workspace-administration/settings/accounts#registration).',
        jsonSchemaExamples: ['Roger Smith'],
      }),
      secretURL: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'You may have been provided with a secret URL. It includes a string appended to the registration URL. For example, `https://workspacedomain.com/register/my-secret-code`. For this parameter, enter the additional string at the end of the URL.',
          jsonSchemaExamples: ['Jjwjg6gouWLXhMGKW'],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      user: Schema.optionalKey(
        Schema.Struct({
          _id: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.String),
          active: Schema.optionalKey(Schema.Boolean),
          name: Schema.optionalKey(Schema.String),
          utcOffset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          username: Schema.optionalKey(Schema.String),
        }),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1UsersUpdateHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-user-id': Schema.String,
      'x-auth-token': Schema.String,
      'x-2fa-code': Schema.String,
      'x-2fa-method': Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.String.annotate({
        description: 'The user ID to update. This value must not be empty.',
        jsonSchemaExamples: ['PMGoujw82oETsaw9828rQh2oXM'],
      }),
      data: Schema.Struct({
        name: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The name of the user.',
            jsonSchemaExamples: ['Agent 2 Updated'],
          }),
        ),
        email: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The email ID of the user.',
            jsonSchemaExamples: ['agent2@agent.com'],
          }),
        ),
        password: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The password for the user.',
            jsonSchemaExamples: ['passw0rd'],
          }),
        ),
        username: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The username for the user.',
            jsonSchemaExamples: ['example'],
          }),
        ),
        active: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
          description:
            'Whether the user is active, which determines if they can log in. Setting this to `false` deactivates the user. If the user is the last owner of any room, or the only member of a private room, the request fails with `user-last-owner` unless `confirmRelinquish` is also `true`. See `confirmRelinquish`.',
        }),
        roles: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({
            description: 'The roles the user has been assigned.',
          }),
        ),
        requirePasswordChange: Schema.Boolean.pipe(
          Schema.withDecodingDefault(Effect.succeed(false)),
        ).annotate({
          description:
            'Whether the user should be required to change their password when they login.',
        }),
        sendWelcomeEmail: Schema.Boolean.pipe(
          Schema.withDecodingDefault(Effect.succeed(false)),
        ).annotate({ description: 'Whether the user should get a welcome email.' }),
        sipExtension: Schema.optionalKey(
          Schema.String.annotate({
            description: "The user's SIP extension (formerly `freeSwitchExtension`).",
          }),
        ),
        phones: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              number: Schema.String.annotate({
                description: 'The phone number. Spaces are removed.',
              }),
              label: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 50, {
                    expected: 'a string of at most 50 characters',
                  }),
                ).annotate({ description: 'A label for the number, for example `Work`.' }),
              ),
            }),
          )
            .check(Schema.isMaxLength(10))
            .annotate({
              description:
                "The user's phone numbers. Up to 10 numbers, each with an optional label.",
            }),
        ),
        verified: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
          description: "Whether the user's email address should be verified.",
        }),
        customFields: Schema.optionalKey(
          Schema.Struct({}).annotate({
            description:
              'Any custom fields the user should have on their account.\nTo save custom fields, you must first define the custom fields in the admin panel (Manage > Workspace > Settings > Accounts > Registration > Custom Fields). For details on how to configure this field, see [Custom Fields](https://docs.rocket.chat/use-rocket.chat/workspace-administration/settings/accounts/custom-fields).\nFor information on how to view the custom fields, see the [Get Users List](https://developer.rocket.chat/reference/api/rest-api/endpoints/user-management/users-endpoints/get-users-list) endpoint.',
            jsonSchemaExamples: [{ clearance: 'High', team: 'Queen' }],
          }),
        ),
      }).annotate({
        description:
          'The object that includes the user information to update with the following parameters. Note: If you provide an empty object, the user details are returned.',
      }),
      confirmRelinquish: Schema.Boolean.pipe(
        Schema.withDecodingDefault(Effect.succeed(false)),
      ).annotate({
        description:
          "Top-level body parameter (not inside `data`). Only used when `data.active` is `false`. Set to `true` to deactivate the user even if they are the last owner of a room, or the only member of a private room.\nIf the room has other active members, the member who joined earliest becomes the new owner. If the user is the only member of a private room, or no other active member can take ownership, that room is deleted, together with every discussion that belongs to it. Public channels are not deleted.\nIf omitted or `false` and the user is the last owner of any room, the request fails with `user-last-owner` and the user's active status is not changed.",
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      user: Schema.optionalKey(
        Schema.Struct({
          _id: Schema.optionalKey(Schema.String),
          createdAt: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
          emails: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                address: Schema.optionalKey(Schema.String),
                verified: Schema.optionalKey(Schema.Boolean),
              }),
            ),
          ),
          type: Schema.optionalKey(Schema.String),
          roles: Schema.optionalKey(Schema.Array(Schema.String)),
          status: Schema.optionalKey(Schema.String),
          active: Schema.optionalKey(Schema.Boolean),
          inactiveReason: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          _updatedAt: Schema.optionalKey(Schema.String),
          __rooms: Schema.optionalKey(Schema.Array(Schema.String)),
          requirePasswordChange: Schema.optionalKey(Schema.Boolean),
          settings: Schema.optionalKey(Schema.Struct({})),
          statusText: Schema.optionalKey(Schema.String),
          livechatStatusSystemModified: Schema.optionalKey(Schema.Boolean),
          statusLivechat: Schema.optionalKey(Schema.String),
        }),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1UsersUpdateOwnBasicInfoHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-user-id': Schema.String,
      'x-auth-token': Schema.String,
      'x-2fa-code': Schema.optionalKey(Schema.String),
      'x-2fa-method': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.Struct({
        email: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Email ID of the user.',
            jsonSchemaExamples: ['example@example.com'],
          }),
        ),
        newPassword: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({
            description: 'The new password of the user. Up to 256 characters.',
            jsonSchemaExamples: ['passw0rd'],
          }),
        ),
        currentPassword: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The password for the user encrypted in SHA256.',
            jsonSchemaExamples: [
              '5994471abb01112afcc18159f6cc74b4f511b99806da59b3caf5a9c173cacfc5',
            ],
          }),
        ),
        nickname: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The nickname of the user.',
            jsonSchemaExamples: ['cake'],
          }),
        ),
        bio: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The bio of the user.',
            jsonSchemaExamples: ['Engineer'],
          }),
        ),
        username: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The username of the user.',
            jsonSchemaExamples: ['example'],
          }),
        ),
        name: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Name of the user.',
            jsonSchemaExamples: ['Example User'],
          }),
        ),
        statusType: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The status type of the user. It can be `online`, `busy`, `away`, or `offline`.',
            jsonSchemaExamples: ['offline'],
          }),
        ),
        statusText: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The status text of the user.',
            jsonSchemaExamples: ['On a vacation'],
          }),
        ),
        phones: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              number: Schema.String.annotate({
                description: 'The phone number. Spaces are removed.',
              }),
              label: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 50, {
                    expected: 'a string of at most 50 characters',
                  }),
                ).annotate({ description: 'A label for the number, for example `Work`.' }),
              ),
            }),
          )
            .check(Schema.isMaxLength(10))
            .annotate({
              description:
                "The user's phone numbers. Up to 10 numbers, each with an optional label.",
            }),
        ),
      }).annotate({
        description:
          'An object of user data to be updated with the following parameters. If you enter an empty string, the user details are returned.',
      }),
      customFields: Schema.optionalKey(
        Schema.Struct({}).annotate({
          description:
            'Any custom fields the user should have on their account. You must define the custom fields in the workspace settings.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      user: Schema.optionalKey(
        Schema.Struct({
          _id: Schema.optionalKey(Schema.String),
          createdAt: Schema.optionalKey(Schema.String),
          services: Schema.optionalKey(
            Schema.Struct({
              password: Schema.optionalKey(
                Schema.Struct({ bcrypt: Schema.optionalKey(Schema.String) }),
              ),
              email2fa: Schema.optionalKey(
                Schema.Struct({
                  enabled: Schema.optionalKey(Schema.Boolean),
                  changedAt: Schema.optionalKey(Schema.String),
                }),
              ),
              resume: Schema.optionalKey(
                Schema.Struct({
                  loginTokens: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        when: Schema.optionalKey(Schema.String),
                        hashedToken: Schema.optionalKey(Schema.String),
                        twoFactorAuthorizedHash: Schema.optionalKey(Schema.String),
                        twoFactorAuthorizedUntil: Schema.optionalKey(Schema.String),
                      }),
                    ),
                  ),
                }),
              ),
              email: Schema.optionalKey(
                Schema.Struct({
                  verificationTokens: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        token: Schema.optionalKey(Schema.String),
                        address: Schema.optionalKey(Schema.String),
                        when: Schema.optionalKey(Schema.String),
                      }),
                    ),
                  ),
                }),
              ),
              totp: Schema.optionalKey(
                Schema.Struct({ enabled: Schema.optionalKey(Schema.Boolean) }),
              ),
              passwordHistory: Schema.optionalKey(Schema.Array(Schema.String)),
            }),
          ),
          username: Schema.optionalKey(Schema.String),
          emails: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                address: Schema.optionalKey(Schema.String),
                verified: Schema.optionalKey(Schema.Boolean),
              }),
            ),
          ),
          type: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.String),
          active: Schema.optionalKey(Schema.Boolean),
          _updatedAt: Schema.optionalKey(Schema.String),
          __rooms: Schema.optionalKey(Schema.Array(Schema.String)),
          roles: Schema.optionalKey(Schema.Array(Schema.String)),
          name: Schema.optionalKey(Schema.String),
          settings: Schema.optionalKey(
            Schema.Struct({
              preferences: Schema.optionalKey(
                Schema.Struct({ themeAppearence: Schema.optionalKey(Schema.String) }),
              ),
              profile: Schema.optionalKey(Schema.Struct({})),
            }),
          ),
          lastLogin: Schema.optionalKey(Schema.String),
          statusConnection: Schema.optionalKey(Schema.String),
          utcOffset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          banners: Schema.optionalKey(
            Schema.Struct({
              'versionUpdate-6_0_0': Schema.optionalKey(
                Schema.Struct({
                  id: Schema.optionalKey(Schema.String),
                  priority: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  title: Schema.optionalKey(Schema.String),
                  text: Schema.optionalKey(Schema.String),
                  textArguments: Schema.optionalKey(Schema.Array(Schema.String)),
                  link: Schema.optionalKey(Schema.String),
                  modifiers: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                  read: Schema.optionalKey(Schema.Boolean),
                }),
              ),
              'versionUpdate-6_2_8': Schema.optionalKey(
                Schema.Struct({
                  id: Schema.optionalKey(Schema.String),
                  priority: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  title: Schema.optionalKey(Schema.String),
                  text: Schema.optionalKey(Schema.String),
                  textArguments: Schema.optionalKey(Schema.Array(Schema.String)),
                  link: Schema.optionalKey(Schema.String),
                  modifiers: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                }),
              ),
            }),
          ),
          statusDefault: Schema.optionalKey(Schema.String),
          statusText: Schema.optionalKey(Schema.String),
          operator: Schema.optionalKey(Schema.Boolean),
          livechatStatusSystemModified: Schema.optionalKey(Schema.Boolean),
          statusLivechat: Schema.optionalKey(Schema.String),
          livechatCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          livechat: Schema.optionalKey(
            Schema.Struct({ maxNumberSimultaneousChat: Schema.optionalKey(Schema.String) }),
          ),
          bio: Schema.optionalKey(Schema.String),
          nickname: Schema.optionalKey(Schema.String),
        }),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1UsersInfoHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.optionalKey(Schema.String),
      username: Schema.optionalKey(Schema.String),
      importId: Schema.optionalKey(Schema.String),
      includeUserRooms: Schema.optionalKey(Schema.String),
      email: Schema.optionalKey(Schema.String),
      sipExtension: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      user: Schema.optionalKey(
        Schema.Struct({
          _id: Schema.optionalKey(Schema.String),
          createdAt: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
          emails: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                address: Schema.optionalKey(Schema.String),
                verified: Schema.optionalKey(Schema.Boolean),
              }),
            ),
          ),
          type: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.String),
          active: Schema.optionalKey(Schema.Boolean),
          roles: Schema.optionalKey(Schema.Array(Schema.String)),
          name: Schema.optionalKey(Schema.String),
          requirePasswordChange: Schema.optionalKey(Schema.Boolean),
          lastLogin: Schema.optionalKey(Schema.String),
          statusConnection: Schema.optionalKey(Schema.String),
          utcOffset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sipExtension: Schema.optionalKey(
            Schema.String.annotate({
              description: "The user's SIP extension (formerly `freeSwitchExtension`).",
            }),
          ),
          phones: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                number: Schema.String.annotate({
                  description: 'The phone number. Spaces are removed.',
                }),
                label: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 50, {
                      expected: 'a string of at most 50 characters',
                    }),
                  ).annotate({ description: 'A label for the number, for example `Work`.' }),
                ),
              }),
            )
              .check(Schema.isMaxLength(10))
              .annotate({
                description:
                  "The user's phone numbers. Up to 10 numbers, each with an optional label. Phones are returned only when the caller can see the user's full profile, for example their own user.",
              }),
          ),
          canViewAllInfo: Schema.optionalKey(Schema.Boolean),
        }),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1UsersListHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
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
          .check(Schema.isInt()),
      ),
      count: Schema.optionalKey(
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
      sort: Schema.optionalKey(Schema.String),
      email: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        ),
      ),
      username: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        ),
      ),
      customFields: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
      includeCustomFields: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      users: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            username: Schema.optionalKey(Schema.String),
            emails: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  address: Schema.optionalKey(Schema.String),
                  verified: Schema.optionalKey(Schema.Boolean),
                }),
              ),
            ),
            type: Schema.optionalKey(Schema.String),
            status: Schema.optionalKey(Schema.String),
            active: Schema.optionalKey(Schema.Boolean),
            roles: Schema.optionalKey(Schema.Array(Schema.String)),
            name: Schema.optionalKey(Schema.String),
            lastLogin: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Returned only for users who have logged in.',
              }),
            ),
            nameInsensitive: Schema.optionalKey(Schema.String),
            avatarETag: Schema.optionalKey(Schema.String),
            customFields: Schema.optionalKey(
              Schema.Struct({}).annotate({
                description:
                  'Returned only when `includeCustomFields` is `true` and the user has custom fields.',
              }),
            ),
          }),
        ),
      ),
      count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1UsersSetAvatarHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      image: Schema.instanceOf(File).annotate({
        description: 'The image file to upload as the new avatar.',
      }),
      service: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Optional. The name of the OAuth/external service the avatar originates from (e.g. `google`, `github`, `url`). Stored as `avatarOrigin`. ',
          jsonSchemaExamples: ['google'],
        }),
      ),
      userId: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The ID or username of the user. If not provided, the avatar of the user who is sending the request is updated.',
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      avatarUrl: Schema.String.annotate({
        description: 'Enter the image URL you want to set as the user avatar.',
        jsonSchemaExamples: ['http://domain.tld/to/my/own/avatar.jpg'],
      }),
      userId: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The ID or username of the user. If not provided, the avatar of the user who is sending the request is updated. Alternatively, you can enter the `username` parameter.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const getApiV1UsersGetAvatarHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
  ),
})

export const postApiV1UsersResetAvatarHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.String.annotate({
        description: 'The user ID. Alternatively, you can enter the `username` parameter.',
        jsonSchemaExamples: ['BsNr28znDkG8aeo7W'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const postApiV1UsersSetStatusHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      message: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The user's status message. At least one of the `message` or `status` parameters is required.",
          jsonSchemaExamples: ['My status update'],
        }),
      ),
      status: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The user's status like `online`, `away`, `busy`, or `offline`. At least one of the `message` or `status` parameters is required.",
          jsonSchemaExamples: ['online'],
        }),
      ),
      expiresAt: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Date as an ISO 8601 string. Sets an expiration time for the status. When this time passes, the presence engine restores the user's previous status. Must be a future date. Omit this parameter to keep the status until it is changed again.",
          jsonSchemaExamples: ['2026-06-22T18:00:00.000Z'],
        }),
      ),
      userId: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The user ID for which you want to set the status. You don't need to add this if you are setting the status for yourself. Alternatively, you can use the `username` parameter and enter the username for which you want to set the status.",
          jsonSchemaExamples: ['zXuq7SvPKYbzYmfpo'],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const getApiV1UsersGetStatusHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      _id: Schema.optionalKey(Schema.String.annotate({ description: 'The user ID.' })),
      connectionStatus: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The connection status. Returned when requesting the authenticated user's own status.",
        }),
      ),
      status: Schema.optionalKey(Schema.String),
      statusSource: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The claim that set the current status. One of `internal`, `manual`, or `external`. Omitted when the user has no recorded status source.',
        }),
      ),
      statusExpiresAt: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Date as an ISO 8601 string indicating when the current status expires. Omitted when the status has no expiration.',
        }),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1UsersSetActiveStatusHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      activeStatus: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
        description: 'The value of the active status.',
      }),
      userId: Schema.String.annotate({
        description: 'The user ID whose status value is to be changed.',
        jsonSchemaExamples: ['5HmCfpoB7jp2uibTC'],
      }),
      confirmRelinquish: Schema.Boolean.pipe(
        Schema.withDecodingDefault(Effect.succeed(false)),
      ).annotate({
        description:
          'Only used when `activeStatus` is `false`. Set to `true` to deactivate the user even if they are the last owner of a room, or the only member of a private room. If omitted or `false` and the user is the last owner of any room, the request fails with `user-last-owner`.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      user: Schema.optionalKey(
        Schema.Struct({
          _id: Schema.optionalKey(Schema.String),
          active: Schema.optionalKey(Schema.Boolean),
        }),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1UsersDeactivateIdleHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      daysIdle: Schema.Number.check(Schema.isInt()).annotate({
        description: 'The number of days that the user is idle.',
        jsonSchemaExamples: [2],
      }),
      role: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('user'))).annotate({
        description: 'The user role.',
        jsonSchemaExamples: ['admin'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1UsersGetPresenceHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.optionalKey(Schema.String) })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      presence: Schema.optionalKey(Schema.String),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1UsersPresenceHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      from: Schema.optionalKey(Schema.String),
      ids: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      users: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            name: Schema.optionalKey(Schema.String),
            username: Schema.optionalKey(Schema.String),
            status: Schema.optionalKey(Schema.String),
            utcOffset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            statusText: Schema.optionalKey(
              Schema.String.annotate({ description: "The user's status message." }),
            ),
            statusSource: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "The claim that set the user's current status. One of `internal`, `manual`, or `external` (priority order: `internal` > `manual` > `external`). Omitted when the user has no recorded status source.",
              }),
            ),
            statusExpiresAt: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "Date as an ISO 8601 string indicating when the user's current status expires. Omitted when the status has no expiration.",
              }),
            ),
            avatarETag: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      full: Schema.optionalKey(Schema.Boolean),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1UsersDeleteHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.String.annotate({
        description:
          'The `userId` of the user. Alternatively, you can use the `username` property and value.',
        jsonSchemaExamples: ['BsNr28znDkG8aeo7W'],
      }),
      confirmRelinquish: Schema.Boolean.pipe(
        Schema.withDecodingDefault(Effect.succeed(false)),
      ).annotate({
        description:
          'Deletes the user, even if they are the last owner of a room. By default, it is set to `false`.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      success: Schema.optionalKey(Schema.Boolean),
      deletedRooms: Schema.optionalKey(
        Schema.Array(Schema.Struct({})).annotate({
          description: 'The rooms deleted as part of the user deletion process.',
        }),
      ),
    }),
  ),
})

export const postApiV1UsersDeleteOwnAccountHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      password: Schema.String.annotate({
        description: 'The password of user (encrypted in SHA256).',
        jsonSchemaExamples: ['8f0e2f76e22b43e2855189877e7dc1e1e7d98c226c95db247cd1d547928334a9'],
      }),
      confirmRelinquish: Schema.Boolean.pipe(
        Schema.withDecodingDefault(Effect.succeed(false)),
      ).annotate({ description: 'Deletes own account even if user is the last owner of a room.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const postApiV1UsersCreateTokenHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.String.annotate({
        description: 'The ID of the user you want to generate a token for.',
        jsonSchemaExamples: ['BsNr28znDkG8aeo7W'],
      }),
      secret: Schema.String.annotate({
        description:
          'The secret defined in the `CREATE_TOKENS_FOR_USERS_SECRET` <a href="https://docs.rocket.chat/docs/deployment-environment-variables" target="_blank">environment variable</a>. Without the valid secret, you can\'t access this endpoint.',
        jsonSchemaExamples: ['pass123'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Struct({
          userId: Schema.optionalKey(Schema.String),
          authToken: Schema.optionalKey(Schema.String),
        }),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1UsersGetPreferencesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      preferences: Schema.optionalKey(
        Schema.Struct({
          newRoomNotification: Schema.optionalKey(Schema.String),
          newMessageNotification: Schema.optionalKey(Schema.String),
          muteFocusedConversations: Schema.optionalKey(Schema.Boolean),
          useEmojis: Schema.optionalKey(Schema.Boolean),
          convertAsciiEmoji: Schema.optionalKey(Schema.Boolean),
          saveMobileBandwidth: Schema.optionalKey(Schema.Boolean),
          collapseMediaByDefault: Schema.optionalKey(Schema.Boolean),
          autoImageLoad: Schema.optionalKey(Schema.Boolean),
          emailNotificationMode: Schema.optionalKey(Schema.String),
          roomsListExhibitionMode: Schema.optionalKey(Schema.String),
          unreadAlert: Schema.optionalKey(Schema.Boolean),
          notificationsSoundVolume: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          desktopNotifications: Schema.optionalKey(Schema.String),
          mobileNotifications: Schema.optionalKey(Schema.String),
          enableAutoAway: Schema.optionalKey(Schema.Boolean),
          highlights: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
          desktopNotificationDuration: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          viewMode: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          hideUsernames: Schema.optionalKey(Schema.Boolean),
          hideRoles: Schema.optionalKey(Schema.Boolean),
          hideAvatars: Schema.optionalKey(Schema.Boolean),
          hideFlexTab: Schema.optionalKey(Schema.Boolean),
          sendOnEnter: Schema.optionalKey(Schema.String),
          roomCounterSidebar: Schema.optionalKey(Schema.Boolean),
        }),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1UsersSetPreferencesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The user ID whose preferences you want to change. If an ID is not provided, the preferences will be set for the user who is sending the request.',
        }),
      ),
      data: Schema.Struct({
        language: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The preferred language for the user.',
            jsonSchemaExamples: ['en'],
          }),
        ),
        newRoomNotification: Schema.String.pipe(
          Schema.withDecodingDefault(Effect.succeed('door')),
        ).annotate({
          description:
            'Set the sound for new room notifications. The notification sounds are customizable, you can check the preferences in your workspace account for the list of options available.',
          jsonSchemaExamples: ['chime'],
        }),
        newMessageNotification: Schema.String.pipe(
          Schema.withDecodingDefault(Effect.succeed('chime')),
        ).annotate({
          description:
            'New message notification sound. The notification sounds are customizable, you can check the preferences in your workspace account for the list of options available.',
          jsonSchemaExamples: ['chime'],
        }),
        muteFocusedConversations: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'When set to true, open and active rooms will not create notification sounds.',
          }),
        ),
        clockMode: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description:
              'The valid display formats for the clock. You can enter the values 0, 1, or 2.\n* `0`: System default\n* `1`: 12-hour clock\n* `2`: 24-hour clock',
          }),
        ),
        useEmojis: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'A boolean value that indicates whether the user has enabled the option to use emojis.',
          }),
        ),
        convertAsciiEmoji: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'A boolean value that indicates whether the user has enabled the option to convert ASCII emojis.',
          }),
        ),
        saveMobileBandwidth: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'A boolean value that indicates whether the user has enabled the option to save mobile bandwidth.',
          }),
        ),
        collapseMediaByDefault: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'A boolean value that indicates whether the user has enabled the option to collapse media by default.',
          }),
        ),
        autoImageLoad: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'A boolean value indicates whether the user has enabled the option to load images automatically.',
          }),
        ),
        emailNotificationMode: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The preferred mode for email notifications. The options are:\n  * `all`: Get desktop notifications for all messages.\n  * `mentions`: Get the notifications only for mentions.\n  * `nothing`: Get no desktop notifications.',
            jsonSchemaExamples: ['mentions'],
          }),
        ),
        unreadAlert: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'A boolean value indicates whether the user has enabled the option.',
          }),
        ),
        notificationsSoundVolume: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'The sound volume for notifications.',
          }),
        ),
        desktopNotifications: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The type of desktop notifications.\n* `all`: Get desktop notifications for all messages.\n* `mentions`: Get the notifications only for mentions.\n* `nothing`: Get no desktop notifications.',
            jsonSchemaExamples: ['mentions'],
          }),
        ),
        pushNotifications: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The type of push notifications.\n* `all`: Get push notifications for all messages.\n* `mentions`: Get the notifications only for mentions.\n* `nothing`: Get no push notifications.',
            jsonSchemaExamples: ['mentions'],
          }),
        ),
        enableAutoAway: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'A boolean value that indicates whether the user has enabled the option to update the status as away after a certain amount of idle time.',
          }),
        ),
        highlights: Schema.optionalKey(
          Schema.Array(
            Schema.String.annotate({ jsonSchemaExamples: ['["deploy", "docker"]'] }),
          ).annotate({
            description:
              'The message highlights section. You will be notified when someone mentions a word or phrase that you add here. Highlight words are not case-sensitive.',
          }),
        ),
        messageViewMode: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description:
              'The preferred view mode for the messages i. The available options are:\n  * `0` - Normal\n  * `1` - Cozy\n  * `2` - Compact',
          }),
        ),
        hideUsernames: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'A boolean value that indicates whether the user has enabled the option to hide usernames.',
          }),
        ),
        hideRoles: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'A boolean value that indicates whether the user has enabled the option to hide roles.',
          }),
        ),
        displayAvatars: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'A boolean value that indicates whether the user has enabled the option to display user avatars.',
          }),
        ),
        hideFlexTab: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'A boolean value that indicates whether the user has enabled the option to automatically close the right sidebar in rooms when you click outside them.',
          }),
        ),
        sendOnEnter: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Set how you want the **Enter** key to behave when sending messages.\n\n* `normal` - Send messages with the **Enter** key.\n* `alternative` - Send messages with **Enter** + **Ctrl/Alt/Shift/Cmd**.\n* `desktop` - Send messages with **Enter** only on the desktop.',
          }),
        ),
        idleTimeLimit: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description:
              'The time limit that is to be considered as idle time. After this time, the user status changes to `away`.',
            jsonSchemaExamples: [300],
          }),
        ),
        sidebarShowFavorites: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'A boolean value that indicates whether the user has enabled the option to show favorites on the sidebar.',
          }),
        ),
        sidebarShowUnread: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'A boolean value that indicates whether the user has enabled the option to show unread messages in the sidebar.',
          }),
        ),
        statusVisibilityDenied: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({
            description:
              'The usernames of users who cannot see your presence and status message. Send an empty array to clear the list.',
          }),
        ),
        sidebarSortby: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'To sort the messages in the sidebar alphabetically or by activity. The values can be:\n  * `activity`\n  * `alphabetical`',
          }),
        ),
        sidebarViewMode: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The view mode of the sidebar. The values can be:\n  * `extended`\n  * `medium`\n  * `condensed`',
          }),
        ),
        sidebarDisplayAvatar: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'A boolean value that indicates whether the user has enabled the option to display avatars in the sidebar.',
          }),
        ),
        sidebarGroupByType: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'A boolean value that indicates whether the user has enabled the option to show the grouped values in the sidebar.',
          }),
        ),
        sidebarCategories: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                _id: Schema.String.annotate({
                  description:
                    'The category ID. For system groups, this is the group key, for example `Favorites`, `Channels`, `Direct_Messages`, `Discussions`, or `Teams`.',
                }),
                name: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 30, {
                    expected: 'a string of at most 30 characters',
                  }),
                ).annotate({ description: 'The category name.' }),
                default: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Whether the entry is a system group rather than a custom category.',
                  }),
                ),
                showUnreads: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Whether to show unread rooms in the category.',
                  }),
                ),
                keepUnreadsOnTop: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Whether to keep unread rooms at the top of the category.',
                  }),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['_id', 'name', 'default', 'showUnreads', 'keepUnreadsOnTop'].includes(key),
                ),
              ),
            ),
          ).annotate({
            description:
              'The full, ordered list of sidebar categories for the user. The array replaces the stored list, so include every category you want to keep. Each entry is either a system group (such as `Favorites` or `Channels`) marked with `default: true`, or a custom category created by the user.\n\nCustom category names are trimmed and must contain 1 to 30 characters, and `_id` values must be unique in the array. Otherwise, the request fails with `error-invalid-param`. Custom categories are available in Commercial, Government, and Defense plans.',
            jsonSchemaExamples: [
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
          }),
        ),
        dontAskAgainList: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              action: Schema.optionalKey(Schema.String),
              label: Schema.optionalKey(Schema.String),
            }),
          ).annotate({
            description:
              'This field stores all the "warnings" a user opted not to be displayed again. An example where this works is when hiding a room.\n"dontAskAgainList\\":[{\\"action\\":\\"hideRoom\\",\\"label\\":\\"Hide\\"}]"',
          }),
        ),
        notifyCalendarEvents: Schema.Boolean.pipe(
          Schema.withDecodingDefault(Effect.succeed(false)),
        ).annotate({
          description:
            'If you are using Outlook Calendar in your workspace, you can enable or disable calendar event notifications using this parameter.',
        }),
        themeAppearence: Schema.String.pipe(
          Schema.withDecodingDefault(Effect.succeed('auto')),
        ).annotate({
          description:
            'Set your preferrred workspace theme. The options are:\r\n* `light`\r\n* `dark`\r\n* `auto`\r\n* `high-contrast`',
          jsonSchemaExamples: ['light'],
        }),
        masterVolume: Schema.optionalKey(
          Schema.Number.annotate({
            description: 'Control the volume for all sounds coming from your workspace.',
          }),
        ),
        alsoSendThreadToChannel: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'When replying to a thread, select how your replies should be sent to the room:\r\n* `never`: Thread replies are not sent to the channel.\r\n* `always`: Thread replies are sent to the channel.\r\n* `default`: Defaults to the workspace settings set by the admin.',
          }),
        ),
        desktopNotificationRequireInteraction: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'When set to true, notifications will remain in the notification panel until they are visited or closed.',
          }),
        ),
        showThreadsInMainChannel: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              "When set to true, all replies under a thread will also be displayed directly in the main room. When disabled, they're displayed based on the sender's choice.",
          }),
        ),
        fontSize: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Set the font size. The options are:\r\n* `small`\r\n* `medium`\r\n* `large`',
          }),
        ),
        receiveLoginDetectionEmail: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Set this option to true to get an email notification whenever a login is made to your account.',
          }),
        ),
        omnichannelTranscriptPDF: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Set to true to always export the transcript as PDF at the end of Omnichannel conversations.',
          }),
        ),
        omnichannelTranscriptEmail: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Set to true to always send the transcript to contacts at the end of conversations.',
          }),
        ),
        omnichannelHideConversationAfterClosing: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Set to true to redirect agents to the home page after closing a conversation.',
          }),
        ),
        enableMobileRinging: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'If you are using the Rocket.Chat Voice feature, you can set this parameter to true for mobile call notifications.',
          }),
        ),
        utcOffset: Schema.optionalKey(
          Schema.Number.annotate({
            description:
              "The user's UTC offset in hours. Used to localize times such as notification schedules.",
            jsonSchemaExamples: [-3],
          }),
        ),
      }).annotate({ description: 'The object with the following preference details.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      user: Schema.optionalKey(
        Schema.Struct({
          _id: Schema.optionalKey(Schema.String),
          settings: Schema.optionalKey(
            Schema.Struct({
              preferences: Schema.optionalKey(
                Schema.Struct({
                  enableAutoAway: Schema.optionalKey(Schema.Boolean),
                  idleTimeLimit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  desktopNotificationRequireInteraction: Schema.optionalKey(Schema.Boolean),
                  desktopNotifications: Schema.optionalKey(Schema.String),
                  pushNotifications: Schema.optionalKey(Schema.String),
                  unreadAlert: Schema.optionalKey(Schema.Boolean),
                  useEmojis: Schema.optionalKey(Schema.Boolean),
                  convertAsciiEmoji: Schema.optionalKey(Schema.Boolean),
                  autoImageLoad: Schema.optionalKey(Schema.Boolean),
                  saveMobileBandwidth: Schema.optionalKey(Schema.Boolean),
                  collapseMediaByDefault: Schema.optionalKey(Schema.Boolean),
                  hideUsernames: Schema.optionalKey(Schema.Boolean),
                  hideRoles: Schema.optionalKey(Schema.Boolean),
                  hideFlexTab: Schema.optionalKey(Schema.Boolean),
                  displayAvatars: Schema.optionalKey(Schema.Boolean),
                  sidebarGroupByType: Schema.optionalKey(Schema.Boolean),
                  sidebarCategories: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        _id: Schema.optionalKey(Schema.String),
                        name: Schema.optionalKey(Schema.String),
                        default: Schema.optionalKey(Schema.Boolean),
                        showUnreads: Schema.optionalKey(Schema.Boolean),
                        keepUnreadsOnTop: Schema.optionalKey(Schema.Boolean),
                      }),
                    ).annotate({
                      description:
                        'The sidebar categories saved for the user, including system groups and custom categories, in display order.',
                    }),
                  ),
                  sidebarViewMode: Schema.optionalKey(Schema.String),
                  sidebarDisplayAvatar: Schema.optionalKey(Schema.Boolean),
                  sidebarShowUnread: Schema.optionalKey(Schema.Boolean),
                  sidebarSortby: Schema.optionalKey(Schema.String),
                  statusVisibilityDenied: Schema.optionalKey(
                    Schema.Array(Schema.String).annotate({
                      description:
                        "The usernames of users who cannot see the authenticated user's presence and status message. Returned only to the authenticated user when the feature is enabled and the list is not empty.",
                    }),
                  ),
                  showMessageInMainThread: Schema.optionalKey(Schema.Boolean),
                  sidebarShowFavorites: Schema.optionalKey(Schema.Boolean),
                  sendOnEnter: Schema.optionalKey(Schema.String),
                  messageViewMode: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  emailNotificationMode: Schema.optionalKey(Schema.String),
                  newRoomNotification: Schema.optionalKey(Schema.String),
                  newMessageNotification: Schema.optionalKey(Schema.String),
                  muteFocusedConversations: Schema.optionalKey(Schema.Boolean),
                  notificationsSoundVolume: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  enableMessageParserEarlyAdoption: Schema.optionalKey(Schema.Boolean),
                  mobileNotifications: Schema.optionalKey(Schema.String),
                  desktopNotificationDuration: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()),
                  ),
                  dontAskAgainList: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                  highlights: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                  language: Schema.optionalKey(Schema.String),
                }),
              ),
            }),
          ),
        }),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1UsersForgotPasswordHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      email: Schema.String.annotate({
        description: 'The email to send password reset link.',
        jsonSchemaExamples: ['email@rocket.cat'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ status: Schema.optionalKey(Schema.String) })),
})

export const getApiV1UsersGetUsernameSuggestionHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(Schema.String),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1UsersGetAvatarSuggestionHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      suggestions: Schema.optionalKey(
        Schema.Struct({
          google: Schema.optionalKey(
            Schema.Struct({
              service: Schema.optionalKey(Schema.String),
              url: Schema.optionalKey(Schema.String),
              blob: Schema.optionalKey(Schema.String),
              contentType: Schema.optionalKey(Schema.String),
            }),
          ),
        }),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1UsersCheckUsernameAvailabilityHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ username: Schema.String.annotate({ jsonSchemaExamples: ['johnDoe'] }) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(Schema.Boolean),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1UsersGeneratePersonalAccessTokenHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-auth-token': Schema.String,
      'x-user-id': Schema.String,
      'x-2fa-code': Schema.optionalKey(Schema.String),
      'x-2fa-method': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      tokenName: Schema.String.annotate({ description: 'The name of the token.' }),
      bypassTwoFactor: Schema.Boolean.pipe(
        Schema.withDecodingDefault(Effect.succeed(false)),
      ).annotate({ description: 'If 2FA requirement should be ignored when using this token.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      token: Schema.optionalKey(Schema.String),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1UsersRegeneratePersonalAccessTokenHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-auth-token': Schema.String,
      'x-user-id': Schema.String,
      'x-2fa-code': Schema.optionalKey(Schema.String),
      'x-2fa-method': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ tokenName: Schema.String.annotate({ description: 'The name of the token.' }) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      token: Schema.optionalKey(Schema.String),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1UsersGetPersonalAccessTokensHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      tokens: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            name: Schema.optionalKey(Schema.String),
            createdAt: Schema.optionalKey(Schema.String),
            lastTokenPart: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1UsersRemovePersonalAccessTokenHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-auth-token': Schema.String,
      'x-user-id': Schema.String,
      'x-2fa-code': Schema.optionalKey(Schema.String),
      'x-2fa-method': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ tokenName: Schema.String.annotate({ description: 'The name of the token.' }) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const getApiV1UsersRequestDataDownloadHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fullExport: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      requested: Schema.optionalKey(Schema.Boolean),
      exportOperation: Schema.optionalKey(
        Schema.Struct({
          _id: Schema.optionalKey(Schema.String),
          createdAt: Schema.optionalKey(Schema.String),
          userId: Schema.optionalKey(Schema.String),
          roomList: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                roomId: Schema.optionalKey(Schema.String),
                roomName: Schema.optionalKey(Schema.String),
                userId: Schema.optionalKey(Schema.NullOr(Schema.String)),
                exportedCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                status: Schema.optionalKey(Schema.String),
                targetFile: Schema.optionalKey(Schema.String),
                type: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
          status: Schema.optionalKey(Schema.String),
          exportPath: Schema.optionalKey(Schema.String),
          assetsPath: Schema.optionalKey(Schema.String),
          fileList: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
          generatedFile: Schema.optionalKey(Schema.String),
          fullExport: Schema.optionalKey(Schema.Boolean),
          _updatedAt: Schema.optionalKey(Schema.String),
        }),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1UsersLogoutOtherClientsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      token: Schema.optionalKey(Schema.String),
      tokenExpires: Schema.optionalKey(Schema.String),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1UsersAutocompleteHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ selector: Schema.Struct({}) })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      items: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            username: Schema.optionalKey(Schema.String),
            status: Schema.optionalKey(Schema.String),
            name: Schema.optionalKey(Schema.String),
            nickname: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1UsersRemoveOtherTokensHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const postApiV1UsersResetE2EKeyHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-auth-token': Schema.String,
      'x-user-id': Schema.String,
      'x-2fa-code': Schema.optionalKey(Schema.String),
      'x-2fa-method': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The `userId` of the user whose e2e key you want to reset. You can also use the `username` parameter. If you don't enter a value, the sender's E2E value is reset.",
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const postApiV1UsersResetTOTPHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-auth-token': Schema.String,
      'x-user-id': Schema.String,
      'x-2fa-code': Schema.optionalKey(Schema.String),
      'x-2fa-method': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The `userId` of the user whose TOTP you want to reset. You can also use the username. If you do not enter a value, the sender's TOTP is reset.",
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const getApiV1UsersListTeamsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      teams: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            name: Schema.optionalKey(Schema.String),
            type: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            createdAt: Schema.optionalKey(Schema.String),
            createdBy: Schema.optionalKey(
              Schema.Struct({
                _id: Schema.optionalKey(Schema.String),
                username: Schema.optionalKey(Schema.String),
              }),
            ),
            _updatedAt: Schema.optionalKey(Schema.String),
            roomId: Schema.optionalKey(Schema.String),
            isOwner: Schema.optionalKey(Schema.Boolean),
          }),
        ),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1ModerationReportUserHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.String.annotate({
        description: 'The ID of the user to be reported.',
        jsonSchemaExamples: ['ByehQjC44FwMeiLbX'],
      }),
      description: Schema.String.annotate({
        description: 'The reason for reporting the user.',
        jsonSchemaExamples: ['test'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const postApiV1UsersLogoutHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Enter the user ID to be logged out.',
          jsonSchemaExamples: ['BsNr28znDkG8aeo7W'],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      message: Schema.optionalKey(Schema.String),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1LdapSyncNowHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-auth-token': Schema.String,
      'x-user-id': Schema.String,
      'x-2fa-code': Schema.optionalKey(Schema.String),
      'x-2fa-method': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      message: Schema.optionalKey(Schema.String),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1LdapTestConnectionHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      message: Schema.optionalKey(Schema.String),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1LdapTestSearchHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      username: Schema.String.annotate({
        description: 'The username that you want to search.',
        jsonSchemaExamples: ['bob'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      message: Schema.optionalKey(Schema.String),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1AvatarSubjectHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ subject: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.optionalKey(Schema.String),
      size: Schema.optionalKey(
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
      rc_uid: Schema.optionalKey(Schema.String),
      rc_token: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postApiV1UsersSendWelcomeEmailHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      email: Schema.String.annotate({
        description: "The user's email address to which you want to send the welcome email.",
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const postApiV1SendInvitationEmailHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      emails: Schema.Array(
        Schema.String.annotate({ jsonSchemaExamples: ['example@example.com'] }),
      ).annotate({
        description: 'Enter the list of emails to which you want to send the invitation.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const postApiV1UsersSendConfirmationEmailHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      email: Schema.String.annotate({
        description: 'Enter the email address that needs to be verified.',
        jsonSchemaExamples: ['example@example.com'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const postApiV1UsersVerifyEmailHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      token: Schema.String.annotate({
        description: 'The email verification token the user received by email.',
        jsonSchemaExamples: ['hf5Wf4Kj9R3mR7cQ2xkPd'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const getApiV1UsersListByStatusHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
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
          .check(Schema.isInt()),
      ),
      sort: Schema.optionalKey(Schema.Unknown),
      count: Schema.optionalKey(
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
      status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['active'] })),
      hasLoggedIn: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [true] }),
      ),
      type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
      'roles[]': Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['bot'] })),
      searchTerm: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['test'] })),
      'inactiveReason[]': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['deactivated'] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      users: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            username: Schema.optionalKey(Schema.String),
            emails: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  address: Schema.optionalKey(Schema.String),
                  verified: Schema.optionalKey(Schema.Boolean),
                }),
              ),
            ),
            type: Schema.optionalKey(Schema.String),
            roles: Schema.optionalKey(Schema.Array(Schema.String)),
            status: Schema.optionalKey(Schema.String),
            active: Schema.optionalKey(Schema.Boolean),
            name: Schema.optionalKey(Schema.String),
            lastLogin: Schema.optionalKey(Schema.String),
            avatarETag: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1SamlParseMetadataHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        url: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ).annotate({
          description: 'The URL of the SAML IdP metadata document.',
          jsonSchemaExamples: ['https://idp.example.com/metadata'],
        }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['url'].includes(key)))),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        entryPoint: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The IdP URL where Rocket.Chat sends SAML sign-in requests.',
          }),
        ),
        idpSLORedirectURL: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The IdP URL where Rocket.Chat sends SAML sign-out requests.',
          }),
        ),
        cert: Schema.optionalKey(
          Schema.String.annotate({ description: 'The IdP signing certificate in PEM format.' }),
        ),
        identifierFormat: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The first SAML NameID format found in the metadata. The SAML settings page applies this value when the Enterprise-only Identifier Format setting is available.',
          }),
        ),
        warnings: Schema.Array(Schema.String).annotate({
          description: 'Warnings about missing or multiple usable values in the metadata.',
        }),
        success: Schema.Literal(true),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'entryPoint',
            'idpSLORedirectURL',
            'cert',
            'identifierFormat',
            'warnings',
            'success',
          ].includes(key),
        ),
      ),
    ),
  ),
})
