import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

export const pinsAddHandler = new Hono().post(
  '/pins.add',
  describeRoute({
    description: 'Pins an item to a channel.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/pins.add',
    },
    operationId: 'pins_add',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: { response: { value: { ok: true } } },
            schema: resolver(
              v.pipe(
                v.strictObject({ ok: DefsOkTrueSchema }),
                v.description('Schema for successful response from pins.add method'),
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
                    'bad_timestamp',
                    'message_not_found',
                    'channel_not_found',
                    'no_item_specified',
                    'already_pinned',
                    'permission_denied',
                    'file_not_shared',
                    'not_pinnable',
                    'not_authed',
                    'invalid_auth',
                    'account_inactive',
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
                  ]),
                  ok: DefsOkFalseSchema,
                }),
                v.description('Schema for error response from pins.add method'),
              ),
            ),
          },
        },
        description: 'Typical error response',
      },
    },
    security: [{ slackAuth: ['pins:write'] }],
    tags: ['pins'],
  }),
  validator('header', v.object({ token: v.string() })),
  validator(
    'form',
    v.object({
      channel: v.pipe(v.string(), v.description('Channel to pin the item in.')),
      timestamp: v.optional(v.pipe(v.string(), v.description('Timestamp of the message to pin.'))),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
