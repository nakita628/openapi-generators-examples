import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
              z
                .strictObject({
                  items: z.array(z.any()),
                  ok: DefsOkTrueSchema,
                  paging: ObjsPagingSchema.exactOptional(),
                  response_metadata: ObjsResponseMetadataSchema.exactOptional(),
                })
                .meta({ description: 'Schema for successful response from reactions.list method' }),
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
              z
                .strictObject({
                  callstack: z
                    .string()
                    .meta({ description: 'Note: PHP callstack is only visible in dev/qa' })
                    .exactOptional(),
                  error: z.enum([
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
                })
                .meta({ description: 'Schema for error response from reactions.list method' }),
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
    z.object({
      token: z.string(),
      user: z.string().exactOptional(),
      full: z.stringbool().exactOptional(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      cursor: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
