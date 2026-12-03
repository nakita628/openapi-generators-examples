import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { TrackingCodeSchema } from '../components'

export const usersHandler = new Hono()
  .get(
    '/users',
    sValidator(
      'query',
      v.object({
        filter_term: v.optional(v.string()),
        user_type: v.optional(v.picklist(['all', 'managed', 'external'])),
        external_app_user_id: v.optional(v.string()),
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
        usemarker: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        marker: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users',
    sValidator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(50)),
          v.description('The name of the user.'),
          v.metadata({ examples: ['Aaron Levie'] }),
        ),
        login: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The email address the user uses to log in\n\nRequired, unless `is_platform_access_only`\nis set to `true`.',
            ),
            v.metadata({ examples: ['boss@box.com'] }),
          ),
        ),
        is_platform_access_only: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Specifies that the user is an app user.'),
            v.metadata({ examples: [true] }),
          ),
        ),
        role: v.optional(
          v.pipe(
            v.picklist(['coadmin', 'user']),
            v.description('The user’s enterprise role.'),
            v.metadata({ examples: ['user'] }),
          ),
        ),
        language: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The language of the user, formatted in modified version of the\n[ISO 639-1](https://developer.box.com/guides/api-calls/language-codes) format.',
            ),
            v.metadata({ examples: ['en'] }),
          ),
        ),
        is_sync_enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the user can use Box Sync.'),
            v.metadata({ examples: [true] }),
          ),
        ),
        job_title: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(100)),
            v.description('The user’s job title.'),
            v.metadata({ examples: ['CEO'] }),
          ),
        ),
        phone: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(100)),
            v.description('The user’s phone number.'),
            v.metadata({ examples: ['6509241374'] }),
          ),
        ),
        address: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('The user’s address.'),
            v.metadata({ examples: ['900 Jefferson Ave, Redwood City, CA 94063'] }),
          ),
        ),
        space_amount: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The user’s total available space in bytes. Set this to `-1` to\nindicate unlimited storage.',
            ),
            v.metadata({ examples: [11345156112] }),
          ),
        ),
        tracking_codes: v.optional(
          v.pipe(
            v.array(TrackingCodeSchema),
            v.description(
              'Tracking codes allow an admin to generate reports from the\nadmin console and assign an attribute to a specific group\nof users. This setting must be enabled for an enterprise before it\ncan be used.',
            ),
          ),
        ),
        can_see_managed_users: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the user can see other enterprise users in their\ncontact list.',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        timezone: v.optional(
          v.pipe(
            v.string(),
            v.description("The user's timezone."),
            v.metadata({ examples: ['Africa/Bujumbura'] }),
          ),
        ),
        is_external_collab_restricted: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the user is allowed to collaborate with users outside\ntheir enterprise.',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        is_exempt_from_device_limits: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether to exempt the user from enterprise device limits.'),
            v.metadata({ examples: [true] }),
          ),
        ),
        is_exempt_from_login_verification: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the user must use two-factor authentication.'),
            v.metadata({ examples: [true] }),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.picklist(['active', 'inactive', 'cannot_delete_edit', 'cannot_delete_edit_upload']),
            v.description("The user's account status."),
            v.metadata({ examples: ['active'] }),
          ),
        ),
        external_app_user_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An external identifier for an app user, which can be used to look\nup the user. This can be used to tie user IDs from external\nidentity providers to Box users.',
            ),
            v.metadata({ examples: ['my-user-1234'] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/me',
    sValidator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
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
      v.object({
        user_ids: v.pipe(
          v.array(v.string()),
          v.description('A list of user IDs.'),
          v.metadata({ examples: [['123456', '456789']] }),
        ),
        user_logins: v.pipe(
          v.array(v.string()),
          v.description('A list of user logins.'),
          v.metadata({ examples: [['user@sample.com', 'user2@sample.com']] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id',
    sValidator('param', v.object({ user_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:user_id',
    sValidator('param', v.object({ user_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          enterprise: v.pipe(
            v.nullable(v.string()),
            v.description(
              'Set this to `null` to roll the user out of the enterprise\nand make them a free user.',
            ),
            v.metadata({ examples: [null] }),
          ),
          notify: v.pipe(
            v.boolean(),
            v.description(
              'Whether the user should receive an email when they\nare rolled out of an enterprise.',
            ),
            v.metadata({ examples: [true] }),
          ),
          name: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(50)),
            v.description('The name of the user.'),
            v.metadata({ examples: ['Aaron Levie'] }),
          ),
          login: v.pipe(
            v.string(),
            v.description(
              "The email address the user uses to log in\n\nNote: If the target user's email is not confirmed, then the\nprimary login address cannot be changed.",
            ),
            v.metadata({ examples: ['somename@box.com'] }),
          ),
          role: v.pipe(
            v.picklist(['coadmin', 'user']),
            v.description('The user’s enterprise role.'),
            v.metadata({ examples: ['user'] }),
          ),
          language: v.pipe(
            v.string(),
            v.description(
              'The language of the user, formatted in modified version of the\n[ISO 639-1](https://developer.box.com/guides/api-calls/language-codes) format.',
            ),
            v.metadata({ examples: ['en'] }),
          ),
          is_sync_enabled: v.pipe(
            v.boolean(),
            v.description('Whether the user can use Box Sync.'),
            v.metadata({ examples: [true] }),
          ),
          job_title: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(100)),
            v.description('The user’s job title.'),
            v.metadata({ examples: ['CEO'] }),
          ),
          phone: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(100)),
            v.description('The user’s phone number.'),
            v.metadata({ examples: ['6509241374'] }),
          ),
          address: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('The user’s address.'),
            v.metadata({ examples: ['900 Jefferson Ave, Redwood City, CA 94063'] }),
          ),
          tracking_codes: v.pipe(
            v.array(TrackingCodeSchema),
            v.description(
              'Tracking codes allow an admin to generate reports from the\nadmin console and assign an attribute to a specific group\nof users. This setting must be enabled for an enterprise before it\ncan be used.',
            ),
          ),
          can_see_managed_users: v.pipe(
            v.boolean(),
            v.description(
              'Whether the user can see other enterprise users in their\ncontact list.',
            ),
            v.metadata({ examples: [true] }),
          ),
          timezone: v.pipe(
            v.string(),
            v.description("The user's timezone."),
            v.metadata({ examples: ['Africa/Bujumbura'] }),
          ),
          is_external_collab_restricted: v.pipe(
            v.boolean(),
            v.description(
              'Whether the user is allowed to collaborate with users outside\ntheir enterprise.',
            ),
            v.metadata({ examples: [true] }),
          ),
          is_exempt_from_device_limits: v.pipe(
            v.boolean(),
            v.description('Whether to exempt the user from enterprise device limits.'),
            v.metadata({ examples: [true] }),
          ),
          is_exempt_from_login_verification: v.pipe(
            v.boolean(),
            v.description('Whether the user must use two-factor authentication.'),
            v.metadata({ examples: [true] }),
          ),
          is_password_reset_required: v.pipe(
            v.boolean(),
            v.description('Whether the user is required to reset their password.'),
            v.metadata({ examples: [true] }),
          ),
          is_collaborated_content_available_when_owner_inactive: v.pipe(
            v.boolean(),
            v.description(
              'Whether collaborators can access content owned by the user when\nthe user is inactive. This setting preserves existing\ncollaborator access and does not grant new permissions.',
            ),
            v.metadata({ examples: [true] }),
          ),
          status: v.pipe(
            v.picklist(['active', 'inactive', 'cannot_delete_edit', 'cannot_delete_edit_upload']),
            v.description("The user's account status."),
            v.metadata({ examples: ['active'] }),
          ),
          space_amount: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The user’s total available space in bytes. Set this to `-1` to\nindicate unlimited storage.',
            ),
            v.metadata({ examples: [11345156112] }),
          ),
          notification_email: v.pipe(
            v.nullable(
              v.partial(
                v.object({
                  email: v.pipe(
                    v.string(),
                    v.description('The email address to send the notifications to.'),
                    v.metadata({ examples: ['notifications@example.com'] }),
                  ),
                }),
              ),
            ),
            v.description(
              "An alternate notification email address to which email\nnotifications are sent. When it's confirmed, this will be\nthe email address to which notifications are sent instead of\nto the primary email address.\n\nSet this value to `null` to remove the notification email.",
            ),
          ),
          external_app_user_id: v.pipe(
            v.string(),
            v.description(
              'An external identifier for an app user, which can be used to look\nup the user. This can be used to tie user IDs from external\nidentity providers to Box users.\n\nNote: In order to update this field, you need to request a token\nusing the application that created the app user.',
            ),
            v.metadata({ examples: ['my-user-1234'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:user_id',
    sValidator('param', v.object({ user_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          notify: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          force: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/users/:user_id/avatar', sValidator('param', v.object({ user_id: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/users/:user_id/avatar',
    sValidator('param', v.object({ user_id: v.string() })),
    sValidator(
      'form',
      v.object({
        pic: v.pipe(
          v.file(),
          v.description(
            'The image file to be uploaded to Box.\nAccepted file extensions are `.jpg` or `.png`.\nThe maximum file size is 1MB.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:user_id/avatar',
    sValidator('param', v.object({ user_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:user_id/folders/0',
    sValidator('param', v.object({ user_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          notify: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        owned_by: v.pipe(
          v.object({
            id: v.pipe(
              v.string(),
              v.description('The ID of the user who the folder will be\ntransferred to.'),
              v.metadata({ examples: ['1232234'] }),
            ),
          }),
          v.description('The user who the folder will be transferred to.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/email_aliases',
    sValidator('param', v.object({ user_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:user_id/email_aliases',
    sValidator('param', v.object({ user_id: v.string() })),
    sValidator(
      'json',
      v.object({
        email: v.pipe(
          v.string(),
          v.description(
            'The email address to add to the account as an alias.\n\nNote: The domain of the email alias needs to be registered\n to your enterprise.\nSee the [domain verification guide](\n  https://support.box.com/hc/en-us/articles/4408619650579-Domain-Verification\n  ) for steps to add a new domain.',
          ),
          v.metadata({ examples: ['alias@example.com'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:user_id/email_aliases/:email_alias_id',
    sValidator('param', v.object({ user_id: v.string(), email_alias_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/memberships',
    sValidator('param', v.object({ user_id: v.string() })),
    sValidator(
      'query',
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
