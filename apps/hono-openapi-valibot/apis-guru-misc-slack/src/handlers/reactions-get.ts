import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { DefsOkFalseSchema } from '../components'

export const reactionsGetHandler = new Hono().get(
  '/reactions.get',
  describeRoute({
    description: 'Gets reactions for an item.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/reactions.get',
    },
    operationId: 'reactions_get',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  file: {
                    channels: ['C2U7V2YA2'],
                    comments_count: 1,
                    created: 1507850315,
                    groups: [],
                    id: 'F7H0D7ZA4',
                    ims: [],
                    name: 'computer.gif',
                    reactions: [
                      { count: 1, name: 'stuck_out_tongue_winking_eye', users: ['U2U85N1RV'] },
                    ],
                    timestamp: 1507850315,
                    title: 'computer.gif',
                    user: 'U2U85N1RV',
                  },
                  ok: true,
                  type: 'file',
                },
              },
            },
            schema: resolver(
              v.pipe(
                v.object({}),
                v.description('Schema for successful response from reactions.get method'),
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
                    'bad_timestamp',
                    'file_not_found',
                    'file_comment_not_found',
                    'message_not_found',
                    'no_item_specified',
                    'not_authed',
                    'invalid_auth',
                    'account_inactive',
                    'no_permission',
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
                v.description('Schema for error response from reactions.get method'),
              ),
            ),
          },
        },
        description: 'Typical error response',
      },
    },
    security: [{ slackAuth: ['reactions:read'] }],
    tags: ['reactions'],
  }),
  validator(
    'query',
    v.object({
      token: v.string(),
      channel: v.optional(v.string()),
      file: v.optional(v.string()),
      file_comment: v.optional(v.string()),
      full: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      timestamp: v.optional(v.string()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
