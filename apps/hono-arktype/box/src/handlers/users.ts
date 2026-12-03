import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { TrackingCodeSchema } from '../components'

export const usersHandler = new Hono()
  .get(
    '/users',
    sValidator(
      'query',
      type({
        'filter_term?': 'string',
        'user_type?': "'all' | 'managed' | 'external'",
        'external_app_user_id?': 'string',
        'fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
        'usemarker?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'marker?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users',
    sValidator(
      'query',
      type({
        'fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    sValidator(
      'json',
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('The name of the user.'),
        'login?': type('string').describe(
          'The email address the user uses to log in\n\nRequired, unless `is_platform_access_only`\nis set to `true`.',
        ),
        'is_platform_access_only?': type('boolean').describe(
          'Specifies that the user is an app user.',
        ),
        'role?': type("'coadmin' | 'user'").describe('The user’s enterprise role.'),
        'language?': type('string').describe(
          'The language of the user, formatted in modified version of the\n[ISO 639-1](https://developer.box.com/guides/api-calls/language-codes) format.',
        ),
        'is_sync_enabled?': type('boolean').describe('Whether the user can use Box Sync.'),
        'job_title?': type('string')
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('The user’s job title.'),
        'phone?': type('string')
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('The user’s phone number.'),
        'address?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The user’s address.'),
        'space_amount?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The user’s total available space in bytes. Set this to `-1` to\nindicate unlimited storage.',
          ),
        'tracking_codes?': type(TrackingCodeSchema)
          .array()
          .describe(
            'Tracking codes allow an admin to generate reports from the\nadmin console and assign an attribute to a specific group\nof users. This setting must be enabled for an enterprise before it\ncan be used.',
          ),
        'can_see_managed_users?': type('boolean').describe(
          'Whether the user can see other enterprise users in their\ncontact list.',
        ),
        'timezone?': type('string').describe("The user's timezone."),
        'is_external_collab_restricted?': type('boolean').describe(
          'Whether the user is allowed to collaborate with users outside\ntheir enterprise.',
        ),
        'is_exempt_from_device_limits?': type('boolean').describe(
          'Whether to exempt the user from enterprise device limits.',
        ),
        'is_exempt_from_login_verification?': type('boolean').describe(
          'Whether the user must use two-factor authentication.',
        ),
        'status?': type(
          "'active' | 'inactive' | 'cannot_delete_edit' | 'cannot_delete_edit_upload'",
        ).describe("The user's account status."),
        'external_app_user_id?': type('string').describe(
          'An external identifier for an app user, which can be used to look\nup the user. This can be used to tie user IDs from external\nidentity providers to Box users.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/me',
    sValidator(
      'query',
      type({
        'fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/terminate_sessions',
    sValidator(
      'json',
      type({
        user_ids: type('string[]').describe('A list of user IDs.'),
        user_logins: type('string[]').describe('A list of user logins.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id',
    sValidator('param', type({ user_id: 'string' })),
    sValidator(
      'query',
      type({
        'fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:user_id',
    sValidator('param', type({ user_id: 'string' })),
    sValidator(
      'query',
      type({
        'fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    sValidator(
      'json',
      type({
        'enterprise?': type('string | null').describe(
          'Set this to `null` to roll the user out of the enterprise\nand make them a free user.',
        ),
        'notify?': type('boolean').describe(
          'Whether the user should receive an email when they\nare rolled out of an enterprise.',
        ),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('The name of the user.'),
        'login?': type('string').describe(
          "The email address the user uses to log in\n\nNote: If the target user's email is not confirmed, then the\nprimary login address cannot be changed.",
        ),
        'role?': type("'coadmin' | 'user'").describe('The user’s enterprise role.'),
        'language?': type('string').describe(
          'The language of the user, formatted in modified version of the\n[ISO 639-1](https://developer.box.com/guides/api-calls/language-codes) format.',
        ),
        'is_sync_enabled?': type('boolean').describe('Whether the user can use Box Sync.'),
        'job_title?': type('string')
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('The user’s job title.'),
        'phone?': type('string')
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('The user’s phone number.'),
        'address?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The user’s address.'),
        'tracking_codes?': type(TrackingCodeSchema)
          .array()
          .describe(
            'Tracking codes allow an admin to generate reports from the\nadmin console and assign an attribute to a specific group\nof users. This setting must be enabled for an enterprise before it\ncan be used.',
          ),
        'can_see_managed_users?': type('boolean').describe(
          'Whether the user can see other enterprise users in their\ncontact list.',
        ),
        'timezone?': type('string').describe("The user's timezone."),
        'is_external_collab_restricted?': type('boolean').describe(
          'Whether the user is allowed to collaborate with users outside\ntheir enterprise.',
        ),
        'is_exempt_from_device_limits?': type('boolean').describe(
          'Whether to exempt the user from enterprise device limits.',
        ),
        'is_exempt_from_login_verification?': type('boolean').describe(
          'Whether the user must use two-factor authentication.',
        ),
        'is_password_reset_required?': type('boolean').describe(
          'Whether the user is required to reset their password.',
        ),
        'is_collaborated_content_available_when_owner_inactive?': type('boolean').describe(
          'Whether collaborators can access content owned by the user when\nthe user is inactive. This setting preserves existing\ncollaborator access and does not grant new permissions.',
        ),
        'status?': type(
          "'active' | 'inactive' | 'cannot_delete_edit' | 'cannot_delete_edit_upload'",
        ).describe("The user's account status."),
        'space_amount?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The user’s total available space in bytes. Set this to `-1` to\nindicate unlimited storage.',
          ),
        'notification_email?': type(
          type({
            'email?': type('string').describe('The email address to send the notifications to.'),
          }),
        )
          .or('null')
          .describe(
            "An alternate notification email address to which email\nnotifications are sent. When it's confirmed, this will be\nthe email address to which notifications are sent instead of\nto the primary email address.\n\nSet this value to `null` to remove the notification email.",
          ),
        'external_app_user_id?': type('string').describe(
          'An external identifier for an app user, which can be used to look\nup the user. This can be used to tie user IDs from external\nidentity providers to Box users.\n\nNote: In order to update this field, you need to request a token\nusing the application that created the app user.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:user_id',
    sValidator('param', type({ user_id: 'string' })),
    sValidator(
      'query',
      type({
        'notify?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/users/:user_id/avatar', sValidator('param', type({ user_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/users/:user_id/avatar',
    sValidator('param', type({ user_id: 'string' })),
    sValidator(
      'form',
      type({
        pic: type('File').describe(
          'The image file to be uploaded to Box.\nAccepted file extensions are `.jpg` or `.png`.\nThe maximum file size is 1MB.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/users/:user_id/avatar', sValidator('param', type({ user_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/users/:user_id/folders/0',
    sValidator('param', type({ user_id: 'string' })),
    sValidator(
      'query',
      type({
        'fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'notify?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'json',
      type({
        owned_by: type({
          id: type('string').describe('The ID of the user who the folder will be\ntransferred to.'),
        }).describe('The user who the folder will be transferred to.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/users/:user_id/email_aliases', sValidator('param', type({ user_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/users/:user_id/email_aliases',
    sValidator('param', type({ user_id: 'string' })),
    sValidator(
      'json',
      type({
        email: type('string').describe(
          'The email address to add to the account as an alias.\n\nNote: The domain of the email alias needs to be registered\n to your enterprise.\nSee the [domain verification guide](\n  https://support.box.com/hc/en-us/articles/4408619650579-Domain-Verification\n  ) for steps to add a new domain.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:user_id/email_aliases/:email_alias_id',
    sValidator('param', type({ user_id: 'string', email_alias_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/memberships',
    sValidator('param', type({ user_id: 'string' })),
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
