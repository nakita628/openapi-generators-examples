import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

export const conversationsArchiveHandler = new Hono().post(
  '/conversations.archive',
  describeRoute({
    description: 'Archives a conversation.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/conversations.archive',
    },
    operationId: 'conversations_archive',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: { response: { value: { ok: true } } },
            schema: resolver(
              v.pipe(
                v.strictObject({ ok: DefsOkTrueSchema }),
                v.description('Schema for successful response conversations.archive method'),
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
                    'missing_scope',
                    'not_supported',
                    'channel_not_found',
                    'already_archived',
                    'cant_archive_general',
                    'restricted_action',
                    'not_authed',
                    'invalid_auth',
                    'account_inactive',
                    'user_is_bot',
                    'user_is_restricted',
                    'user_is_ultra_restricted',
                    'invalid_arg_name',
                    'invalid_array_arg',
                    'invalid_charset',
                    'invalid_form_data',
                    'invalid_post_type',
                    'missing_post_type',
                    'invalid_json',
                    'json_not_object',
                    'request_timeout',
                    'upgrade_required',
                    'team_added_to_org',
                    'missing_charset',
                    'superfluous_charset',
                  ]),
                  needed: v.optional(v.string()),
                  ok: DefsOkFalseSchema,
                  provided: v.optional(v.string()),
                }),
                v.description('Schema for error response from conversations.archive method'),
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
      v.object({ channel: v.pipe(v.string(), v.description('ID of conversation to archive')) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
