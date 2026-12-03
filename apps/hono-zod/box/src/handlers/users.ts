import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { TrackingCodeSchema } from '../components'

export const usersHandler = new Hono()
  .get(
    '/users',
    sValidator(
      'query',
      z.object({
        filter_term: z.string().exactOptional(),
        user_type: z.enum(['all', 'managed', 'external']).exactOptional(),
        external_app_user_id: z.string().exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
        usemarker: z.stringbool().exactOptional(),
        marker: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users',
    sValidator(
      'query',
      z.object({
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        name: z
          .string()
          .max(50)
          .meta({ description: 'The name of the user.', examples: ['Aaron Levie'] }),
        login: z
          .string()
          .meta({
            description:
              'The email address the user uses to log in\n\nRequired, unless `is_platform_access_only`\nis set to `true`.',
            examples: ['boss@box.com'],
          })
          .exactOptional(),
        is_platform_access_only: z
          .boolean()
          .meta({ description: 'Specifies that the user is an app user.', examples: [true] })
          .exactOptional(),
        role: z
          .enum(['coadmin', 'user'])
          .meta({ description: 'The user’s enterprise role.', examples: ['user'] })
          .exactOptional(),
        language: z
          .string()
          .meta({
            description:
              'The language of the user, formatted in modified version of the\n[ISO 639-1](https://developer.box.com/guides/api-calls/language-codes) format.',
            examples: ['en'],
          })
          .exactOptional(),
        is_sync_enabled: z
          .boolean()
          .meta({ description: 'Whether the user can use Box Sync.', examples: [true] })
          .exactOptional(),
        job_title: z
          .string()
          .max(100)
          .meta({ description: 'The user’s job title.', examples: ['CEO'] })
          .exactOptional(),
        phone: z
          .string()
          .max(100)
          .meta({ description: 'The user’s phone number.', examples: ['6509241374'] })
          .exactOptional(),
        address: z
          .string()
          .max(255)
          .meta({
            description: 'The user’s address.',
            examples: ['900 Jefferson Ave, Redwood City, CA 94063'],
          })
          .exactOptional(),
        space_amount: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The user’s total available space in bytes. Set this to `-1` to\nindicate unlimited storage.',
            examples: [11345156112],
          })
          .exactOptional(),
        tracking_codes: z
          .array(TrackingCodeSchema)
          .meta({
            description:
              'Tracking codes allow an admin to generate reports from the\nadmin console and assign an attribute to a specific group\nof users. This setting must be enabled for an enterprise before it\ncan be used.',
          })
          .exactOptional(),
        can_see_managed_users: z
          .boolean()
          .meta({
            description: 'Whether the user can see other enterprise users in their\ncontact list.',
            examples: [true],
          })
          .exactOptional(),
        timezone: z
          .string()
          .meta({ description: "The user's timezone.", examples: ['Africa/Bujumbura'] })
          .exactOptional(),
        is_external_collab_restricted: z
          .boolean()
          .meta({
            description:
              'Whether the user is allowed to collaborate with users outside\ntheir enterprise.',
            examples: [true],
          })
          .exactOptional(),
        is_exempt_from_device_limits: z
          .boolean()
          .meta({
            description: 'Whether to exempt the user from enterprise device limits.',
            examples: [true],
          })
          .exactOptional(),
        is_exempt_from_login_verification: z
          .boolean()
          .meta({
            description: 'Whether the user must use two-factor authentication.',
            examples: [true],
          })
          .exactOptional(),
        status: z
          .enum(['active', 'inactive', 'cannot_delete_edit', 'cannot_delete_edit_upload'])
          .meta({ description: "The user's account status.", examples: ['active'] })
          .exactOptional(),
        external_app_user_id: z
          .string()
          .meta({
            description:
              'An external identifier for an app user, which can be used to look\nup the user. This can be used to tie user IDs from external\nidentity providers to Box users.',
            examples: ['my-user-1234'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/me',
    sValidator(
      'query',
      z.object({
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/terminate_sessions',
    sValidator(
      'json',
      z.object({
        user_ids: z
          .array(z.string())
          .meta({ description: 'A list of user IDs.', examples: [['123456', '456789']] }),
        user_logins: z
          .array(z.string())
          .meta({
            description: 'A list of user logins.',
            examples: [['user@sample.com', 'user2@sample.com']],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id',
    sValidator('param', z.object({ user_id: z.string() })),
    sValidator(
      'query',
      z.object({
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:user_id',
    sValidator('param', z.object({ user_id: z.string() })),
    sValidator(
      'query',
      z.object({
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        enterprise: z
          .string()
          .nullable()
          .meta({
            description:
              'Set this to `null` to roll the user out of the enterprise\nand make them a free user.',
            examples: [null],
          })
          .exactOptional(),
        notify: z
          .boolean()
          .meta({
            description:
              'Whether the user should receive an email when they\nare rolled out of an enterprise.',
            examples: [true],
          })
          .exactOptional(),
        name: z
          .string()
          .max(50)
          .meta({ description: 'The name of the user.', examples: ['Aaron Levie'] })
          .exactOptional(),
        login: z
          .string()
          .meta({
            description:
              "The email address the user uses to log in\n\nNote: If the target user's email is not confirmed, then the\nprimary login address cannot be changed.",
            examples: ['somename@box.com'],
          })
          .exactOptional(),
        role: z
          .enum(['coadmin', 'user'])
          .meta({ description: 'The user’s enterprise role.', examples: ['user'] })
          .exactOptional(),
        language: z
          .string()
          .meta({
            description:
              'The language of the user, formatted in modified version of the\n[ISO 639-1](https://developer.box.com/guides/api-calls/language-codes) format.',
            examples: ['en'],
          })
          .exactOptional(),
        is_sync_enabled: z
          .boolean()
          .meta({ description: 'Whether the user can use Box Sync.', examples: [true] })
          .exactOptional(),
        job_title: z
          .string()
          .max(100)
          .meta({ description: 'The user’s job title.', examples: ['CEO'] })
          .exactOptional(),
        phone: z
          .string()
          .max(100)
          .meta({ description: 'The user’s phone number.', examples: ['6509241374'] })
          .exactOptional(),
        address: z
          .string()
          .max(255)
          .meta({
            description: 'The user’s address.',
            examples: ['900 Jefferson Ave, Redwood City, CA 94063'],
          })
          .exactOptional(),
        tracking_codes: z
          .array(TrackingCodeSchema)
          .meta({
            description:
              'Tracking codes allow an admin to generate reports from the\nadmin console and assign an attribute to a specific group\nof users. This setting must be enabled for an enterprise before it\ncan be used.',
          })
          .exactOptional(),
        can_see_managed_users: z
          .boolean()
          .meta({
            description: 'Whether the user can see other enterprise users in their\ncontact list.',
            examples: [true],
          })
          .exactOptional(),
        timezone: z
          .string()
          .meta({ description: "The user's timezone.", examples: ['Africa/Bujumbura'] })
          .exactOptional(),
        is_external_collab_restricted: z
          .boolean()
          .meta({
            description:
              'Whether the user is allowed to collaborate with users outside\ntheir enterprise.',
            examples: [true],
          })
          .exactOptional(),
        is_exempt_from_device_limits: z
          .boolean()
          .meta({
            description: 'Whether to exempt the user from enterprise device limits.',
            examples: [true],
          })
          .exactOptional(),
        is_exempt_from_login_verification: z
          .boolean()
          .meta({
            description: 'Whether the user must use two-factor authentication.',
            examples: [true],
          })
          .exactOptional(),
        is_password_reset_required: z
          .boolean()
          .meta({
            description: 'Whether the user is required to reset their password.',
            examples: [true],
          })
          .exactOptional(),
        is_collaborated_content_available_when_owner_inactive: z
          .boolean()
          .meta({
            description:
              'Whether collaborators can access content owned by the user when\nthe user is inactive. This setting preserves existing\ncollaborator access and does not grant new permissions.',
            examples: [true],
          })
          .exactOptional(),
        status: z
          .enum(['active', 'inactive', 'cannot_delete_edit', 'cannot_delete_edit_upload'])
          .meta({ description: "The user's account status.", examples: ['active'] })
          .exactOptional(),
        space_amount: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The user’s total available space in bytes. Set this to `-1` to\nindicate unlimited storage.',
            examples: [11345156112],
          })
          .exactOptional(),
        notification_email: z
          .object({
            email: z
              .string()
              .meta({
                description: 'The email address to send the notifications to.',
                examples: ['notifications@example.com'],
              })
              .exactOptional(),
          })
          .nullable()
          .meta({
            description:
              "An alternate notification email address to which email\nnotifications are sent. When it's confirmed, this will be\nthe email address to which notifications are sent instead of\nto the primary email address.\n\nSet this value to `null` to remove the notification email.",
          })
          .exactOptional(),
        external_app_user_id: z
          .string()
          .meta({
            description:
              'An external identifier for an app user, which can be used to look\nup the user. This can be used to tie user IDs from external\nidentity providers to Box users.\n\nNote: In order to update this field, you need to request a token\nusing the application that created the app user.',
            examples: ['my-user-1234'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:user_id',
    sValidator('param', z.object({ user_id: z.string() })),
    sValidator(
      'query',
      z.object({ notify: z.stringbool().exactOptional(), force: z.stringbool().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/users/:user_id/avatar', sValidator('param', z.object({ user_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/users/:user_id/avatar',
    sValidator('param', z.object({ user_id: z.string() })),
    sValidator(
      'form',
      z.object({
        pic: z
          .file()
          .meta({
            description:
              'The image file to be uploaded to Box.\nAccepted file extensions are `.jpg` or `.png`.\nThe maximum file size is 1MB.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:user_id/avatar',
    sValidator('param', z.object({ user_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:user_id/folders/0',
    sValidator('param', z.object({ user_id: z.string() })),
    sValidator(
      'query',
      z.object({
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        notify: z.stringbool().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        owned_by: z
          .object({
            id: z
              .string()
              .meta({
                description: 'The ID of the user who the folder will be\ntransferred to.',
                examples: ['1232234'],
              }),
          })
          .meta({ description: 'The user who the folder will be transferred to.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/email_aliases',
    sValidator('param', z.object({ user_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:user_id/email_aliases',
    sValidator('param', z.object({ user_id: z.string() })),
    sValidator(
      'json',
      z.object({
        email: z
          .string()
          .meta({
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
    sValidator('param', z.object({ user_id: z.string(), email_alias_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/memberships',
    sValidator('param', z.object({ user_id: z.string() })),
    sValidator(
      'query',
      z.object({
        limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
