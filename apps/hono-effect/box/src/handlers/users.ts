import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { TrackingCodeSchema } from '../components'

export const usersHandler = new Hono()
  .get(
    '/users',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String }))),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String }))),
    sValidator(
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
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String }))),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:user_id/avatar',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String }))),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:user_id/folders/0',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String }))),
    sValidator(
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
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:user_id/email_aliases',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String }))),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ user_id: Schema.String, email_alias_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/memberships',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String }))),
    sValidator(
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
