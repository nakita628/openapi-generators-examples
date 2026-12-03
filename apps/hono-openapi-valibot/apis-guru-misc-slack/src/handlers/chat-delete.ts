import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { DefsChannelSchema, DefsOkFalseSchema, DefsOkTrueSchema, DefsTsSchema } from '../components'

export const chatDeleteHandler = new Hono().post(
  '/chat.delete',
  describeRoute({
    description: 'Deletes a message.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/chat.delete',
    },
    operationId: 'chat_delete',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: { value: { channel: 'C024BE91L', ok: true, ts: '1401383885.000061' } },
            },
            schema: resolver(
              v.pipe(
                v.strictObject({
                  channel: DefsChannelSchema,
                  ok: DefsOkTrueSchema,
                  ts: DefsTsSchema,
                }),
                v.description('Schema for successful response of chat.delete method'),
              ),
            ),
          },
        },
        description: 'Typical success response',
      },
      default: {
        content: {
          'application/json': {
            examples: { response: { value: { error: 'message_not_found', ok: false } } },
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
                    'message_not_found',
                    'channel_not_found',
                    'cant_delete_message',
                    'compliance_exports_prevent_deletion',
                    'not_authed',
                    'invalid_auth',
                    'account_inactive',
                    'token_revoked',
                    'no_permission',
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
                v.description('Schema for error response from chat.delete method'),
              ),
            ),
          },
        },
        description: 'Typical error response',
      },
    },
    security: [{ slackAuth: ['chat:write:user', 'chat:write:bot'] }],
    tags: ['chat'],
  }),
  validator('header', v.partial(v.object({ token: v.string() }))),
  validator(
    'form',
    v.partial(
      v.object({
        as_user: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description(
            'Pass true to delete the message as the authed user with `chat:write:user` scope. [Bot users](/bot-users) in this context are considered authed users. If unused or false, the message will be deleted with `chat:write:bot` scope.',
          ),
        ),
        channel: v.pipe(v.string(), v.description('Channel containing the message to be deleted.')),
        ts: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.description('Timestamp of the message to be deleted.'),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
