import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

export const chatUnfurlHandler = new Hono().post(
  '/chat.unfurl',
  describeRoute({
    description: 'Provide custom unfurl behavior for user-posted URLs',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/chat.unfurl',
    },
    operationId: 'chat_unfurl',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: { response: { value: { ok: true } } },
            schema: resolver(
              v.pipe(
                v.strictObject({ ok: DefsOkTrueSchema }),
                v.description('Schema for successful response from chat.unfurl method'),
              ),
            ),
          },
        },
        description: 'Typical, minimal success response',
      },
      default: {
        content: {
          'application/json': {
            examples: { response: { value: { error: 'cannot_unfurl_url', ok: false } } },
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
                    'cannot_unfurl_url',
                    'cannot_find_service',
                    'missing_unfurls',
                    'cannot_prompt',
                    'not_authed',
                    'invalid_auth',
                    'account_inactive',
                    'token_revoked',
                    'no_permission',
                    'org_login_required',
                    'user_is_bot',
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
                    'fatal_error',
                  ]),
                  ok: DefsOkFalseSchema,
                }),
                v.description('Schema for error response from chat.unfurl method'),
              ),
            ),
          },
        },
        description: 'Typical error response',
      },
    },
    security: [{ slackAuth: ['links:write'] }],
    tags: ['chat'],
  }),
  validator('header', v.object({ token: v.string() })),
  validator(
    'form',
    v.object({
      channel: v.pipe(v.string(), v.description('Channel ID of the message')),
      ts: v.pipe(v.string(), v.description('Timestamp of the message to add unfurl behavior to.')),
      unfurls: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'URL-encoded JSON map with keys set to URLs featured in the the message, pointing to their unfurl blocks or message attachments.',
          ),
        ),
      ),
      user_auth_message: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Provide a simply-formatted string to send as an ephemeral message to the user as invitation to authenticate further and enable full unfurling behavior',
          ),
        ),
      ),
      user_auth_required: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description(
            'Set to `true` or `1` to indicate the user must install your Slack app to trigger unfurls for this domain',
          ),
        ),
      ),
      user_auth_url: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Send users to this custom URL where they will complete authentication in your app to fully trigger unfurling. Value should be properly URL-encoded.',
          ),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
