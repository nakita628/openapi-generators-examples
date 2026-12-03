import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  DefsOkFalseSchema,
  DefsOkTrueSchema,
  ObjsPagingSchema,
  ObjsResponseMetadataSchema,
} from '../components'

export const reactionsListHandler = new Hono().get(
  '/reactions.list',
  describeRoute({
    description: 'Lists reactions made by a user.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/reactions.list',
    },
    operationId: 'reactions_list',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  items: [
                    {
                      channel: 'C3UKJTQAC',
                      message: {
                        bot_id: 'B4VLRLMKJ',
                        reactions: [{ count: 1, name: 'robot_face', users: ['U2U85N1RV'] }],
                        subtype: 'bot_message',
                        text: 'Hello from Python! :tada:',
                        ts: '1507849573.000090',
                        username: 'Shipit Notifications',
                      },
                      type: 'message',
                    },
                    {
                      comment: {
                        comment: 'This is a file comment',
                        created: 1508286096,
                        id: 'Fc7LP08P1U',
                        reactions: [{ count: 1, name: 'white_check_mark', users: ['U2U85N1RV'] }],
                        timestamp: 1508286096,
                        type: 'file_comment',
                        user: 'U2U85N1RV',
                      },
                      file: {
                        channels: ['C2U7V2YA2'],
                        comments_count: 1,
                        created: 1507850315,
                        reactions: [
                          { count: 1, name: 'stuck_out_tongue_winking_eye', users: ['U2U85N1RV'] },
                        ],
                        title: 'computer.gif',
                        user: 'U2U85N1RV',
                        username: '',
                      },
                    },
                    {
                      file: {
                        channels: ['C2U7V2YA2'],
                        comments_count: 1,
                        created: 1507850315,
                        id: 'F7H0D7ZA4',
                        name: 'computer.gif',
                        reactions: [
                          { count: 1, name: 'stuck_out_tongue_winking_eye', users: ['U2U85N1RV'] },
                        ],
                        size: 1639034,
                        title: 'computer.gif',
                        user: 'U2U85N1RV',
                        username: '',
                      },
                      type: 'file',
                    },
                  ],
                  ok: true,
                  response_metadata: { next_cursor: 'dGVhbTpDMUg5UkVTR0w=' },
                },
              },
            },
            schema: resolver(
              v.pipe(
                v.strictObject({
                  items: v.array(v.any()),
                  ok: DefsOkTrueSchema,
                  paging: v.optional(ObjsPagingSchema),
                  response_metadata: v.optional(ObjsResponseMetadataSchema),
                }),
                v.description('Schema for successful response from reactions.list method'),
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
                    'user_not_found',
                    'not_authed',
                    'invalid_auth',
                    'account_inactiv',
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
                v.description('Schema for error response from reactions.list method'),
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
      user: v.optional(v.string()),
      full: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      cursor: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
