import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
              type({
                channel: DefsChannelSchema,
                ok: DefsOkTrueSchema,
                ts: DefsTsSchema,
                '+': 'reject',
              }).describe('Schema for successful response of chat.delete method'),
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
              type({
                'callstack?': type('string').describe(
                  'Note: PHP callstack is only visible in dev/qa',
                ),
                error: type.enumerated(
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
                ),
                ok: DefsOkFalseSchema,
                '+': 'reject',
              }).describe('Schema for error response from chat.delete method'),
            ),
          },
        },
        description: 'Typical error response',
      },
    },
    security: [{ slackAuth: ['chat:write:user', 'chat:write:bot'] }],
    tags: ['chat'],
  }),
  validator('header', type({ 'token?': 'string' })),
  validator(
    'form',
    type({
      'as_user?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Pass true to delete the message as the authed user with `chat:write:user` scope. [Bot users](/bot-users) in this context are considered authed users. If unused or false, the message will be deleted with `chat:write:bot` scope.',
        ),
      'channel?': type('string').describe('Channel containing the message to be deleted.'),
      'ts?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('Timestamp of the message to be deleted.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
