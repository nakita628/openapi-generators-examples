import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

export const adminUsersInviteHandler = new Hono().post(
  '/admin.users.invite',
  describeRoute({
    description: 'Invite a user to a workspace.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/admin.users.invite',
    },
    operationId: 'admin_users_invite',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: { response: { value: { ok: true } } },
            schema: resolver(
              v.pipe(
                v.looseObject({ ok: DefsOkTrueSchema }),
                v.description(
                  'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
                ),
              ),
            ),
          },
        },
        description: 'Typical success response',
      },
      default: {
        content: {
          'application/json': {
            examples: { response: { value: { error: 'invalid_auth', ok: false } } },
            schema: resolver(
              v.pipe(
                v.looseObject({ ok: DefsOkFalseSchema }),
                v.description(
                  'This method either only returns a brief _not OK_ response or a verbose schema is not available for this method.',
                ),
              ),
            ),
          },
        },
        description: 'Typical error response',
      },
    },
    security: [{ slackAuth: ['admin.users:write'] }],
    tags: ['admin.users', 'admin'],
  }),
  validator('header', v.object({ token: v.string() })),
  validator(
    'form',
    v.object({
      channel_ids: v.pipe(
        v.string(),
        v.description(
          'A comma-separated list of `channel_id`s for this user to join. At least one channel is required.',
        ),
      ),
      custom_message: v.optional(
        v.pipe(
          v.string(),
          v.description('An optional message to send to the user in the invite email.'),
        ),
      ),
      email: v.pipe(v.string(), v.description('The email address of the person to invite.')),
      guest_expiration_ts: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Timestamp when guest account should be disabled. Only include this timestamp if you are inviting a guest user and you want their account to expire on a certain date.',
          ),
        ),
      ),
      is_restricted: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description('Is this user a multi-channel guest user? (default: false)'),
        ),
      ),
      is_ultra_restricted: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description('Is this user a single channel guest user? (default: false)'),
        ),
      ),
      real_name: v.optional(v.pipe(v.string(), v.description('Full name of the user.'))),
      resend: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description(
            'Allow this invite to be resent in the future if a user has not signed up yet. (default: false)',
          ),
        ),
      ),
      team_id: v.pipe(v.string(), v.description('The ID (`T1234`) of the workspace.')),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
