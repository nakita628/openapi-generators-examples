import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

export const conversationsOpenHandler = new Hono().post(
  '/conversations.open',
  describeRoute({
    description: 'Opens or resumes a direct message or multi-person direct message.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/conversations.open',
    },
    operationId: 'conversations_open',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: { response: { value: { channel: { id: 'D069C7QFK' }, ok: true } } },
            schema: resolver(
              v.pipe(
                v.strictObject({
                  already_open: v.optional(v.boolean()),
                  channel: v.any(),
                  no_op: v.optional(v.boolean()),
                  ok: DefsOkTrueSchema,
                }),
                v.description(
                  'Schema for successful response from conversations.open method when opening channels, ims, mpims',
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
            examples: { response: { value: { error: 'channel_not_found', ok: false } } },
            schema: resolver(
              v.pipe(
                v.strictObject({
                  callstack: v.optional(
                    v.pipe(
                      v.string(),
                      v.description('Note: PHP callstack is only visible in dev/qa'),
                    ),
                  ),
                  error: v.picklist([
                    'method_not_supported_for_channel_type',
                    'user_not_found',
                    'user_not_visible',
                    'user_disabled',
                    'users_list_not_supplied',
                    'not_enough_users',
                    'too_many_users',
                    'invalid_user_combination',
                    'not_authed',
                    'invalid_auth',
                    'account_inactive',
                    'invalid_arg_name',
                    'invalid_array_arg',
                    'invalid_charset',
                    'invalid_form_data',
                    'invalid_post_type',
                    'missing_post_type',
                    'team_added_to_org',
                    'invalid_json',
                    'json_not_object',
                    'request_timeout',
                    'upgrade_required',
                    'channel_not_found',
                  ]),
                  ok: DefsOkFalseSchema,
                }),
                v.description('Schema for error response from conversations.open method'),
              ),
            ),
          },
        },
        description: 'Typical error response',
      },
    },
    security: [{ slackAuth: ['channels:write', 'groups:write', 'im:write', 'mpim:write'] }],
    tags: ['conversations'],
  }),
  validator('header', v.partial(v.object({ token: v.string() }))),
  validator(
    'form',
    v.partial(
      v.object({
        channel: v.pipe(
          v.string(),
          v.description(
            "Resume a conversation by supplying an `im` or `mpim`'s ID. Or provide the `users` field instead.",
          ),
        ),
        return_im: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description(
            'Boolean, indicates you want the full IM channel definition in the response.',
          ),
        ),
        users: v.pipe(
          v.string(),
          v.description(
            'Comma separated lists of users. If only one user is included, this creates a 1:1 DM.  The ordering of the users is preserved whenever a multi-person direct message is returned. Supply a `channel` when not supplying `users`.',
          ),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
