import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  ClientErrorSchema,
  EmailAliasSchema,
  EmailAliasesSchema,
  FolderFullSchema,
  GroupMembershipsSchema,
  SessionTerminationMessageSchema,
  TrackingCodeSchema,
  UserFullSchema,
  UserAvatarSchema,
  UsersSchema,
} from '../components'

export const usersHandler = new Hono()
  .get(
    '/users',
    describeRoute({
      operationId: 'get_users',
      summary: 'List enterprise users',
      description:
        'Returns a list of all users for the Enterprise along with their `user_id`,\n`public_name`, and `login`.\n\nThe application and the authenticated user need to\nhave the permission to look up users in the entire\nenterprise.',
      responses: {
        '200': {
          description: 'Returns all of the users in the enterprise.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UsersSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Users'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter_term: Schema.optionalKey(Schema.String),
          user_type: Schema.optionalKey(Schema.Literals(['all', 'managed', 'external'])),
          external_app_user_id: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(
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
            ),
          ),
          offset: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
          limit: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isLessThanOrEqualToBigInt(1000n),
            ),
          ),
          usemarker: Schema.optionalKey(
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
          marker: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users',
    describeRoute({
      operationId: 'post_users',
      summary: 'Create user',
      description:
        'Creates a new managed user in an enterprise. This endpoint\nis only available to users and applications with the right\nadmin permissions.',
      responses: {
        '201': {
          description: 'Returns a user object for the newly created user.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserFullSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Users'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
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
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ).annotate({ description: 'The name of the user.', jsonSchemaExamples: ['Aaron Levie'] }),
          login: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The email address the user uses to log in\n\nRequired, unless `is_platform_access_only`\nis set to `true`.',
              jsonSchemaExamples: ['boss@box.com'],
            }),
          ),
          is_platform_access_only: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Specifies that the user is an app user.',
              jsonSchemaExamples: [true],
            }),
          ),
          role: Schema.optionalKey(
            Schema.Literals(['coadmin', 'user']).annotate({
              description: 'The user’s enterprise role.',
              jsonSchemaExamples: ['user'],
            }),
          ),
          language: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The language of the user, formatted in modified version of the\n[ISO 639-1](https://developer.box.com/guides/api-calls/language-codes) format.',
              jsonSchemaExamples: ['en'],
            }),
          ),
          is_sync_enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the user can use Box Sync.',
              jsonSchemaExamples: [true],
            }),
          ),
          job_title: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ).annotate({ description: 'The user’s job title.', jsonSchemaExamples: ['CEO'] }),
          ),
          phone: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ).annotate({
              description: 'The user’s phone number.',
              jsonSchemaExamples: ['6509241374'],
            }),
          ),
          address: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({
              description: 'The user’s address.',
              jsonSchemaExamples: ['900 Jefferson Ave, Redwood City, CA 94063'],
            }),
          ),
          space_amount: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'The user’s total available space in bytes. Set this to `-1` to\nindicate unlimited storage.',
                jsonSchemaExamples: [11345156112],
              }),
          ),
          tracking_codes: Schema.optionalKey(
            Schema.Array(TrackingCodeSchema).annotate({
              description:
                'Tracking codes allow an admin to generate reports from the\nadmin console and assign an attribute to a specific group\nof users. This setting must be enabled for an enterprise before it\ncan be used.',
            }),
          ),
          can_see_managed_users: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the user can see other enterprise users in their\ncontact list.',
              jsonSchemaExamples: [true],
            }),
          ),
          timezone: Schema.optionalKey(
            Schema.String.annotate({
              description: "The user's timezone.",
              jsonSchemaExamples: ['Africa/Bujumbura'],
            }),
          ),
          is_external_collab_restricted: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the user is allowed to collaborate with users outside\ntheir enterprise.',
              jsonSchemaExamples: [true],
            }),
          ),
          is_exempt_from_device_limits: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether to exempt the user from enterprise device limits.',
              jsonSchemaExamples: [true],
            }),
          ),
          is_exempt_from_login_verification: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the user must use two-factor authentication.',
              jsonSchemaExamples: [true],
            }),
          ),
          status: Schema.optionalKey(
            Schema.Literals([
              'active',
              'inactive',
              'cannot_delete_edit',
              'cannot_delete_edit_upload',
            ]).annotate({
              description: "The user's account status.",
              jsonSchemaExamples: ['active'],
            }),
          ),
          external_app_user_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An external identifier for an app user, which can be used to look\nup the user. This can be used to tie user IDs from external\nidentity providers to Box users.',
              jsonSchemaExamples: ['my-user-1234'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/me',
    describeRoute({
      operationId: 'get_users_me',
      summary: 'Get current user',
      description:
        'Retrieves information about the user who is currently authenticated.\n\nIn the case of a client-side authenticated OAuth 2.0 application\nthis will be the user who authorized the app.\n\nIn the case of a JWT, server-side authenticated application\nthis will be the service account that belongs to the application\nby default.\n\nUse the `As-User` header to change who this API call is made on behalf of.',
      responses: {
        '200': {
          description: 'Returns a single user object.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserFullSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Users'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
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
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/terminate_sessions',
    describeRoute({
      operationId: 'post_users_terminate_sessions',
      summary: 'Create jobs to terminate users session',
      description:
        "Validates the roles and permissions of the user,\nand creates asynchronous jobs\nto terminate the user's sessions.\nReturns the status for the POST request.",
      responses: {
        '202': {
          description: 'Returns a message about the request status.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SessionTerminationMessageSchema)),
            },
          },
        },
        '400': {
          description:
            'Returns an error if some of the parameters are\n not valid.\n\n * `Users can not be NULL or EMPTY` when no value is provided.\n * `User id format is string` when the provided user id format\n is incorrect.\n * `Supported payload format is JSON` when the provided payload\n format is incorrect.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '403': {
          description: 'Returns an error if there are insufficient permissions.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '404': {
          description: 'Returns an error if the resource could not be found.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '429': {
          description: 'Returns an error if the rate limit is exceeded.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '500': {
          description: 'Returns an error if there is an internal server issue.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '503': {
          description: 'Returns an error if the request timed out.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Session termination'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_ids: Schema.Array(Schema.String).annotate({
            description: 'A list of user IDs.',
            jsonSchemaExamples: [['123456', '456789']],
          }),
          user_logins: Schema.Array(Schema.String).annotate({
            description: 'A list of user logins.',
            jsonSchemaExamples: [['user@sample.com', 'user2@sample.com']],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id',
    describeRoute({
      operationId: 'get_users_id',
      summary: 'Get user',
      description:
        'Retrieves information about a user in the enterprise.\n\nThe application and the authenticated user need to\nhave the permission to look up users in the entire\nenterprise.\n\nThis endpoint also returns a limited set of information\nfor external users who are collaborated on content\nowned by the enterprise for authenticated users with the\nright scopes. In this case, disallowed fields will return\nnull instead.',
      responses: {
        '200': {
          description:
            'Returns a single user object.\n\nNot all available fields are returned by default. Use the\n[fields](#parameter-fields) query parameter to explicitly request\nany specific fields using the [fields](#parameter-fields)\nparameter.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserFullSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Users'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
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
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:user_id',
    describeRoute({
      operationId: 'put_users_id',
      summary: 'Update user',
      description:
        'Updates a managed or app user in an enterprise. This endpoint\nis only available to users and applications with the right\nadmin permissions.',
      responses: {
        '200': {
          description: 'Returns the updated user object.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserFullSchema)) },
          },
        },
        '400': {
          description:
            "Returns an error if some of the parameters are missing or\nnot valid.\n\n* `invalid_parameter` when a parameter is formatted incorrectly,\n  for example when the `notification_email` has an incorrectly formatted\n  email address.\n* `user_must_not_have_retained_content` when rolling the user out of the enterprise is blocked\n  because they own content and the enterprise has a retention policy or legal hold. Transfer the user's content to\n  another user first. For the steps for resolution, see\n  [User cannot be deleted due to retention policies](https://support.box.com/hc/en-us/articles/33282413279635-API-Content-User-cannot-be-deleted-due-to-retention-policies-Please-transfer-user-content-first).",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '403': {
          description:
            'Returns an error if the user is not allowed to make the changes.\n\n* `access_denied_insufficient_permissions` when the user does not have\n  the right permissions, for example when updating the notification email\n  is turned off for the enterprise.\n* `denied_by_policy` when the user does not have the right permissions\n  due to the information barrier restrictions.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Users'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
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
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          enterprise: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Set this to `null` to roll the user out of the enterprise\nand make them a free user.',
              jsonSchemaExamples: [null],
            }),
          ),
          notify: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the user should receive an email when they\nare rolled out of an enterprise.',
              jsonSchemaExamples: [true],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({
              description: 'The name of the user.',
              jsonSchemaExamples: ['Aaron Levie'],
            }),
          ),
          login: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The email address the user uses to log in\n\nNote: If the target user's email is not confirmed, then the\nprimary login address cannot be changed.",
              jsonSchemaExamples: ['somename@box.com'],
            }),
          ),
          role: Schema.optionalKey(
            Schema.Literals(['coadmin', 'user']).annotate({
              description: 'The user’s enterprise role.',
              jsonSchemaExamples: ['user'],
            }),
          ),
          language: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The language of the user, formatted in modified version of the\n[ISO 639-1](https://developer.box.com/guides/api-calls/language-codes) format.',
              jsonSchemaExamples: ['en'],
            }),
          ),
          is_sync_enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the user can use Box Sync.',
              jsonSchemaExamples: [true],
            }),
          ),
          job_title: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ).annotate({ description: 'The user’s job title.', jsonSchemaExamples: ['CEO'] }),
          ),
          phone: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ).annotate({
              description: 'The user’s phone number.',
              jsonSchemaExamples: ['6509241374'],
            }),
          ),
          address: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({
              description: 'The user’s address.',
              jsonSchemaExamples: ['900 Jefferson Ave, Redwood City, CA 94063'],
            }),
          ),
          tracking_codes: Schema.optionalKey(
            Schema.Array(TrackingCodeSchema).annotate({
              description:
                'Tracking codes allow an admin to generate reports from the\nadmin console and assign an attribute to a specific group\nof users. This setting must be enabled for an enterprise before it\ncan be used.',
            }),
          ),
          can_see_managed_users: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the user can see other enterprise users in their\ncontact list.',
              jsonSchemaExamples: [true],
            }),
          ),
          timezone: Schema.optionalKey(
            Schema.String.annotate({
              description: "The user's timezone.",
              jsonSchemaExamples: ['Africa/Bujumbura'],
            }),
          ),
          is_external_collab_restricted: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the user is allowed to collaborate with users outside\ntheir enterprise.',
              jsonSchemaExamples: [true],
            }),
          ),
          is_exempt_from_device_limits: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether to exempt the user from enterprise device limits.',
              jsonSchemaExamples: [true],
            }),
          ),
          is_exempt_from_login_verification: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the user must use two-factor authentication.',
              jsonSchemaExamples: [true],
            }),
          ),
          is_password_reset_required: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the user is required to reset their password.',
              jsonSchemaExamples: [true],
            }),
          ),
          is_collaborated_content_available_when_owner_inactive: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether collaborators can access content owned by the user when\nthe user is inactive. This setting preserves existing\ncollaborator access and does not grant new permissions.',
              jsonSchemaExamples: [true],
            }),
          ),
          status: Schema.optionalKey(
            Schema.Literals([
              'active',
              'inactive',
              'cannot_delete_edit',
              'cannot_delete_edit_upload',
            ]).annotate({
              description: "The user's account status.",
              jsonSchemaExamples: ['active'],
            }),
          ),
          space_amount: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'The user’s total available space in bytes. Set this to `-1` to\nindicate unlimited storage.',
                jsonSchemaExamples: [11345156112],
              }),
          ),
          notification_email: Schema.optionalKey(
            Schema.NullOr(
              Schema.Struct({
                email: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The email address to send the notifications to.',
                    jsonSchemaExamples: ['notifications@example.com'],
                  }),
                ),
              }),
            ).annotate({
              description:
                "An alternate notification email address to which email\nnotifications are sent. When it's confirmed, this will be\nthe email address to which notifications are sent instead of\nto the primary email address.\n\nSet this value to `null` to remove the notification email.",
            }),
          ),
          external_app_user_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An external identifier for an app user, which can be used to look\nup the user. This can be used to tie user IDs from external\nidentity providers to Box users.\n\nNote: In order to update this field, you need to request a token\nusing the application that created the app user.',
              jsonSchemaExamples: ['my-user-1234'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:user_id',
    describeRoute({
      operationId: 'delete_users_id',
      summary: 'Delete user',
      description:
        "Deletes a user. By default, this operation fails if the user\nstill owns any content. \nTo proceed, move their owned content first, or use the `force` parameter to delete\nthe user and their files.\n\nIf the enterprise has a retention policy, including a retired one, or a\nlegal hold that is not fully released, you can't delete a user who owns\ncontent, even with `force`. Transfer the user's content first by using the\n[Transfer owned folders](https://developer.box.com/reference/put-users-id-folders-0)\nendpoint.",
      responses: {
        '204': { description: 'Removes the user and returns an empty response.' },
        '403': {
          description:
            "Returns an error if the user can't be deleted.\n\n* `forbidden` with the message\n  `User cannot be deleted due to retention policies. Please transfer user content first`\n  when the user owns content and the enterprise has a retention policy,\n  including a retired one, or a legal hold that is not fully released. This applies\n  even if none of the policies apply to the user's content, and even\n  when `force` is set to `true`. Transfer the user's content by using the\n  [Transfer owned folders](https://developer.box.com/reference/put-users-id-folders-0)\n  endpoint, then try again.",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Users'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          notify: Schema.optionalKey(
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
          force: Schema.optionalKey(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/avatar',
    describeRoute({
      operationId: 'get_users_id_avatar',
      summary: 'Get user avatar',
      description: "Retrieves an image of a the user's avatar.",
      responses: {
        '200': {
          description:
            'When an avatar can be found for the user the\nimage data will be returned in the body of the\nresponse.',
          content: {
            'image/jpg': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.instanceOf(File).annotate({ description: 'The avatar.' }),
                ),
              ),
            },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['User avatars'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:user_id/avatar',
    describeRoute({
      operationId: 'post_users_id_avatar',
      summary: 'Add or update user avatar',
      description: 'Adds or updates a user avatar.',
      responses: {
        '200': {
          description:
            '`ok`: Returns the `pic_urls` object with URLs to existing\nuser avatars that were updated.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserAvatarSchema)) },
          },
        },
        '201': {
          description:
            '`created`: Returns the `pic_urls` object with URLS to user avatars\nuploaded to Box with the request.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserAvatarSchema)) },
          },
        },
        '400': {
          description:
            '`bad_request`: Returns an error when:\n  * An image is not included in the request\n  * The uploaded file is empty\n  * The image size exceeds 1024 * 1024 pixels or 1MB\n  * The file extension is other than `.jpg` or `.png`.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '403': {
          description:
            '`forbidden`: Returns an error if the user does not have permissions\nnecessary to upload an avatar or is not activated.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '404': {
          description:
            '`not_found`: Returns an error if the user\ndoes not exist or cannot be found.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['User avatars'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String }))),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pic: Schema.instanceOf(File).annotate({
            description:
              'The image file to be uploaded to Box.\nAccepted file extensions are `.jpg` or `.png`.\nThe maximum file size is 1MB.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:user_id/avatar',
    describeRoute({
      operationId: 'delete_users_id_avatar',
      summary: 'Delete user avatar',
      description: 'Removes an existing user avatar.\nYou cannot reverse this operation.',
      responses: {
        '204': { description: '`no_content`: Removes the avatar and returns an empty response.' },
        '403': {
          description:
            '`forbidden`: Returned if the user does not have necessary permissions\n or is not activated.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '404': {
          description:
            '`not_found`: Returned if the user or user avatar does not exist\n or cannot be found.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['User avatars'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:user_id/folders/0',
    describeRoute({
      operationId: 'put_users_id_folders_0',
      summary: 'Transfer owned folders',
      description:
        "Move all of the items (files, folders and workflows) owned by a user into\nanother user's account.\n\nOnly the root folder (`0`) can be transferred.\n\nFolders can only be moved across users by users with administrative\npermissions.\n\nAll existing shared links and folder-level collaborations are transferred\nduring the operation. Please note that while collaborations at the individual\nfile-level are transferred during the operation, the collaborations are\ndeleted when the original user is deleted.\n\nIf the user has a large number of items across all folders, the call will\nbe run asynchronously. If the operation is not completed within 10 minutes,\nthe user will receive a 200 OK response, and the operation will continue running.\n\nIf the destination path has a metadata cascade policy attached to any of\nthe parent folders, a metadata cascade operation will be kicked off\nasynchronously.\n\nThere is currently no way to check for when this operation is finished.\n\nThe destination folder's name will be in the format `{User}'s Files and\nFolders`, where `{User}` is the display name of the user.\n\nTo make this API call your application will need to have the \"Read and write\nall files and folders stored in Box\" scope enabled.\n\nPlease make sure the destination user has access to `Relay` or `Relay Lite`,\nand has access to the files and folders involved in the workflows being\ntransferred.\n\nAdmins will receive an email when the operation is completed.",
      responses: {
        '200': {
          description: 'Returns the information for the newly created\ndestination folder.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(FolderFullSchema)) },
          },
        },
        '403': {
          description:
            'Returns an error when folder ownership cannot be\ntransferred to another user.\n\n* `forbidden_by_policy`: Returned if ownership transfer\n is forbidden due to information barrier restrictions.\n* `Cannot transfer files from/to higher privileged accounts`: You can only transfer content to or from managed users or your own account,\n not other co-admins or admins. Admins can transfer content between any users, including co-admins and managed users.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Transfer folders'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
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
            ),
          ),
          notify: Schema.optionalKey(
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
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owned_by: Schema.Struct({
            id: Schema.String.annotate({
              description: 'The ID of the user who the folder will be\ntransferred to.',
              jsonSchemaExamples: ['1232234'],
            }),
          }).annotate({ description: 'The user who the folder will be transferred to.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/email_aliases',
    describeRoute({
      operationId: 'get_users_id_email_aliases',
      summary: "List user's email aliases",
      description:
        'Retrieves all email aliases for a user. The collection\ndoes not include the primary login for the user.',
      responses: {
        '200': {
          description: 'Returns a collection of email aliases.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(EmailAliasesSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Email aliases'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:user_id/email_aliases',
    describeRoute({
      operationId: 'post_users_id_email_aliases',
      summary: 'Create email alias',
      description: 'Adds a new email alias to a user account..',
      responses: {
        '201': {
          description: 'Returns the newly created email alias object.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(EmailAliasSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Email aliases'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.String.annotate({
            description:
              'The email address to add to the account as an alias.\n\nNote: The domain of the email alias needs to be registered\n to your enterprise.\nSee the [domain verification guide](\n  https://support.box.com/hc/en-us/articles/4408619650579-Domain-Verification\n  ) for steps to add a new domain.',
            jsonSchemaExamples: ['alias@example.com'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:user_id/email_aliases/:email_alias_id',
    describeRoute({
      operationId: 'delete_users_id_email_aliases_id',
      summary: 'Remove email alias',
      description: 'Removes an email alias from a user.',
      responses: {
        '204': { description: 'Removes the alias and returns an empty response.' },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Email aliases'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ user_id: Schema.String, email_alias_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/memberships',
    describeRoute({
      operationId: 'get_users_id_memberships',
      summary: "List user's groups",
      description:
        'Retrieves all the groups for a user. Only members of this\ngroup or users with admin-level permissions will be able to\nuse this API.',
      responses: {
        '200': {
          description:
            'Returns a collection of membership objects. If there are no\nmemberships, an empty collection will be returned.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GroupMembershipsSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Group memberships'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isLessThanOrEqualToBigInt(1000n),
            ),
          ),
          offset: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
