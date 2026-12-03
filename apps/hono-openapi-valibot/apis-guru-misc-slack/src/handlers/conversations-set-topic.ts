import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { DefsOkFalseSchema, DefsOkTrueSchema, ObjsConversationSchema } from '../components'

export const conversationsSetTopicHandler = new Hono().post(
  '/conversations.setTopic',
  describeRoute({
    description: 'Sets the topic for a conversation.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/conversations.setTopic',
    },
    operationId: 'conversations_setTopic',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: { response: { value: { ok: true } } },
            schema: resolver(
              v.pipe(
                v.strictObject({ channel: ObjsConversationSchema, ok: DefsOkTrueSchema }),
                v.description('Schema for successful response from conversations.setTopic method'),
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
                    'channel_not_found',
                    'not_in_channel',
                    'is_archived',
                    'too_long',
                    'user_is_restricted',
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
                  ]),
                  needed: v.optional(v.string()),
                  ok: DefsOkFalseSchema,
                  provided: v.optional(v.string()),
                }),
                v.description('Schema for error response from conversations.setTopic method'),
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
        channel: v.pipe(v.string(), v.description('Conversation to set the topic of')),
        topic: v.pipe(
          v.string(),
          v.description('The new topic string. Does not support formatting or linkification.'),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
