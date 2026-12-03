import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { TrackingCodeSchema } from '../components'

export const usersHandler = new Hono()
  .get(
    '/users',
    tbValidator(
      'query',
      Type.Object({
        filter_term: Type.Optional(Type.String()),
        user_type: Type.Optional(
          Type.Union([Type.Literal('all'), Type.Literal('managed'), Type.Literal('external')]),
        ),
        external_app_user_id: Type.Optional(Type.String()),
        fields: Type.Optional(Type.Array(Type.String())),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        usemarker: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        marker: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users',
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.Array(Type.String())) })),
    tbValidator(
      'json',
      Type.Object({
        name: Type.String({
          maxLength: 50,
          description: 'The name of the user.',
          examples: ['Aaron Levie'],
        }),
        login: Type.Optional(
          Type.String({
            description:
              'The email address the user uses to log in\n\nRequired, unless `is_platform_access_only`\nis set to `true`.',
            examples: ['boss@box.com'],
          }),
        ),
        is_platform_access_only: Type.Optional(
          Type.Boolean({
            description: 'Specifies that the user is an app user.',
            examples: [true],
          }),
        ),
        role: Type.Optional(
          Type.Union([Type.Literal('coadmin'), Type.Literal('user')], {
            description: 'The user’s enterprise role.',
            examples: ['user'],
          }),
        ),
        language: Type.Optional(
          Type.String({
            description:
              'The language of the user, formatted in modified version of the\n[ISO 639-1](https://developer.box.com/guides/api-calls/language-codes) format.',
            examples: ['en'],
          }),
        ),
        is_sync_enabled: Type.Optional(
          Type.Boolean({ description: 'Whether the user can use Box Sync.', examples: [true] }),
        ),
        job_title: Type.Optional(
          Type.String({ maxLength: 100, description: 'The user’s job title.', examples: ['CEO'] }),
        ),
        phone: Type.Optional(
          Type.String({
            maxLength: 100,
            description: 'The user’s phone number.',
            examples: ['6509241374'],
          }),
        ),
        address: Type.Optional(
          Type.String({
            maxLength: 255,
            description: 'The user’s address.',
            examples: ['900 Jefferson Ave, Redwood City, CA 94063'],
          }),
        ),
        space_amount: Type.Optional(
          Type.Integer({
            description:
              'The user’s total available space in bytes. Set this to `-1` to\nindicate unlimited storage.',
            examples: [11345156112],
          }),
        ),
        tracking_codes: Type.Optional(
          Type.Array(TrackingCodeSchema, {
            description:
              'Tracking codes allow an admin to generate reports from the\nadmin console and assign an attribute to a specific group\nof users. This setting must be enabled for an enterprise before it\ncan be used.',
          }),
        ),
        can_see_managed_users: Type.Optional(
          Type.Boolean({
            description: 'Whether the user can see other enterprise users in their\ncontact list.',
            examples: [true],
          }),
        ),
        timezone: Type.Optional(
          Type.String({ description: "The user's timezone.", examples: ['Africa/Bujumbura'] }),
        ),
        is_external_collab_restricted: Type.Optional(
          Type.Boolean({
            description:
              'Whether the user is allowed to collaborate with users outside\ntheir enterprise.',
            examples: [true],
          }),
        ),
        is_exempt_from_device_limits: Type.Optional(
          Type.Boolean({
            description: 'Whether to exempt the user from enterprise device limits.',
            examples: [true],
          }),
        ),
        is_exempt_from_login_verification: Type.Optional(
          Type.Boolean({
            description: 'Whether the user must use two-factor authentication.',
            examples: [true],
          }),
        ),
        status: Type.Optional(
          Type.Union(
            [
              Type.Literal('active'),
              Type.Literal('inactive'),
              Type.Literal('cannot_delete_edit'),
              Type.Literal('cannot_delete_edit_upload'),
            ],
            { description: "The user's account status.", examples: ['active'] },
          ),
        ),
        external_app_user_id: Type.Optional(
          Type.String({
            description:
              'An external identifier for an app user, which can be used to look\nup the user. This can be used to tie user IDs from external\nidentity providers to Box users.',
            examples: ['my-user-1234'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/me',
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.Array(Type.String())) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/terminate_sessions',
    tbValidator(
      'json',
      Type.Object({
        user_ids: Type.Array(Type.String(), {
          description: 'A list of user IDs.',
          examples: [['123456', '456789']],
        }),
        user_logins: Type.Array(Type.String(), {
          description: 'A list of user logins.',
          examples: [['user@sample.com', 'user2@sample.com']],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id',
    tbValidator('param', Type.Object({ user_id: Type.String() })),
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.Array(Type.String())) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:user_id',
    tbValidator('param', Type.Object({ user_id: Type.String() })),
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.Array(Type.String())) })),
    tbValidator(
      'json',
      Type.Object({
        enterprise: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'Set this to `null` to roll the user out of the enterprise\nand make them a free user.',
              examples: [null],
            }),
            Type.Null(),
          ]),
        ),
        notify: Type.Optional(
          Type.Boolean({
            description:
              'Whether the user should receive an email when they\nare rolled out of an enterprise.',
            examples: [true],
          }),
        ),
        name: Type.Optional(
          Type.String({
            maxLength: 50,
            description: 'The name of the user.',
            examples: ['Aaron Levie'],
          }),
        ),
        login: Type.Optional(
          Type.String({
            description:
              "The email address the user uses to log in\n\nNote: If the target user's email is not confirmed, then the\nprimary login address cannot be changed.",
            examples: ['somename@box.com'],
          }),
        ),
        role: Type.Optional(
          Type.Union([Type.Literal('coadmin'), Type.Literal('user')], {
            description: 'The user’s enterprise role.',
            examples: ['user'],
          }),
        ),
        language: Type.Optional(
          Type.String({
            description:
              'The language of the user, formatted in modified version of the\n[ISO 639-1](https://developer.box.com/guides/api-calls/language-codes) format.',
            examples: ['en'],
          }),
        ),
        is_sync_enabled: Type.Optional(
          Type.Boolean({ description: 'Whether the user can use Box Sync.', examples: [true] }),
        ),
        job_title: Type.Optional(
          Type.String({ maxLength: 100, description: 'The user’s job title.', examples: ['CEO'] }),
        ),
        phone: Type.Optional(
          Type.String({
            maxLength: 100,
            description: 'The user’s phone number.',
            examples: ['6509241374'],
          }),
        ),
        address: Type.Optional(
          Type.String({
            maxLength: 255,
            description: 'The user’s address.',
            examples: ['900 Jefferson Ave, Redwood City, CA 94063'],
          }),
        ),
        tracking_codes: Type.Optional(
          Type.Array(TrackingCodeSchema, {
            description:
              'Tracking codes allow an admin to generate reports from the\nadmin console and assign an attribute to a specific group\nof users. This setting must be enabled for an enterprise before it\ncan be used.',
          }),
        ),
        can_see_managed_users: Type.Optional(
          Type.Boolean({
            description: 'Whether the user can see other enterprise users in their\ncontact list.',
            examples: [true],
          }),
        ),
        timezone: Type.Optional(
          Type.String({ description: "The user's timezone.", examples: ['Africa/Bujumbura'] }),
        ),
        is_external_collab_restricted: Type.Optional(
          Type.Boolean({
            description:
              'Whether the user is allowed to collaborate with users outside\ntheir enterprise.',
            examples: [true],
          }),
        ),
        is_exempt_from_device_limits: Type.Optional(
          Type.Boolean({
            description: 'Whether to exempt the user from enterprise device limits.',
            examples: [true],
          }),
        ),
        is_exempt_from_login_verification: Type.Optional(
          Type.Boolean({
            description: 'Whether the user must use two-factor authentication.',
            examples: [true],
          }),
        ),
        is_password_reset_required: Type.Optional(
          Type.Boolean({
            description: 'Whether the user is required to reset their password.',
            examples: [true],
          }),
        ),
        is_collaborated_content_available_when_owner_inactive: Type.Optional(
          Type.Boolean({
            description:
              'Whether collaborators can access content owned by the user when\nthe user is inactive. This setting preserves existing\ncollaborator access and does not grant new permissions.',
            examples: [true],
          }),
        ),
        status: Type.Optional(
          Type.Union(
            [
              Type.Literal('active'),
              Type.Literal('inactive'),
              Type.Literal('cannot_delete_edit'),
              Type.Literal('cannot_delete_edit_upload'),
            ],
            { description: "The user's account status.", examples: ['active'] },
          ),
        ),
        space_amount: Type.Optional(
          Type.Integer({
            description:
              'The user’s total available space in bytes. Set this to `-1` to\nindicate unlimited storage.',
            examples: [11345156112],
          }),
        ),
        notification_email: Type.Optional(
          Type.Union([
            Type.Object(
              {
                email: Type.Optional(
                  Type.String({
                    description: 'The email address to send the notifications to.',
                    examples: ['notifications@example.com'],
                  }),
                ),
              },
              {
                description:
                  "An alternate notification email address to which email\nnotifications are sent. When it's confirmed, this will be\nthe email address to which notifications are sent instead of\nto the primary email address.\n\nSet this value to `null` to remove the notification email.",
              },
            ),
            Type.Null(),
          ]),
        ),
        external_app_user_id: Type.Optional(
          Type.String({
            description:
              'An external identifier for an app user, which can be used to look\nup the user. This can be used to tie user IDs from external\nidentity providers to Box users.\n\nNote: In order to update this field, you need to request a token\nusing the application that created the app user.',
            examples: ['my-user-1234'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:user_id',
    tbValidator('param', Type.Object({ user_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        notify: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        force: Type.Optional(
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/avatar',
    tbValidator('param', Type.Object({ user_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:user_id/avatar',
    tbValidator('param', Type.Object({ user_id: Type.String() })),
    tbValidator(
      'form',
      Type.Object({
        pic: Type.String({
          description:
            'The image file to be uploaded to Box.\nAccepted file extensions are `.jpg` or `.png`.\nThe maximum file size is 1MB.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:user_id/avatar',
    tbValidator('param', Type.Object({ user_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:user_id/folders/0',
    tbValidator('param', Type.Object({ user_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        fields: Type.Optional(Type.Array(Type.String())),
        notify: Type.Optional(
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
      'json',
      Type.Object({
        owned_by: Type.Object(
          {
            id: Type.String({
              description: 'The ID of the user who the folder will be\ntransferred to.',
              examples: ['1232234'],
            }),
          },
          { description: 'The user who the folder will be transferred to.' },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/email_aliases',
    tbValidator('param', Type.Object({ user_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:user_id/email_aliases',
    tbValidator('param', Type.Object({ user_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        email: Type.String({
          description:
            'The email address to add to the account as an alias.\n\nNote: The domain of the email alias needs to be registered\n to your enterprise.\nSee the [domain verification guide](\n  https://support.box.com/hc/en-us/articles/4408619650579-Domain-Verification\n  ) for steps to add a new domain.',
          examples: ['alias@example.com'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:user_id/email_aliases/:email_alias_id',
    tbValidator('param', Type.Object({ user_id: Type.String(), email_alias_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/memberships',
    tbValidator('param', Type.Object({ user_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
