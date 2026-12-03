import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { DefsOkFalseSchema, DefsOkTrueSchema, ObjsConversationSchema } from '../components'

export const conversationsListHandler = new Hono().get(
  '/conversations.list',
  describeRoute({
    description: 'Lists all channels in a Slack team.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/conversations.list',
    },
    operationId: 'conversations_list',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  channels: [
                    {
                      created: 1449252889,
                      creator: 'U012A3CDE',
                      id: 'C012AB3CD',
                      is_archived: false,
                      is_channel: true,
                      is_ext_shared: false,
                      is_general: true,
                      is_group: false,
                      is_im: false,
                      is_member: true,
                      is_mpim: false,
                      is_org_shared: false,
                      is_pending_ext_shared: false,
                      is_private: false,
                      is_shared: false,
                      name: 'general',
                      name_normalized: 'general',
                      num_members: 4,
                      pending_shared: [],
                      previous_names: [],
                      purpose: {
                        creator: '',
                        last_set: 0,
                        value:
                          'This channel is for team-wide communication and announcements. All team members are in this channel.',
                      },
                      topic: {
                        creator: '',
                        last_set: 0,
                        value: 'Company-wide announcements and work-based matters',
                      },
                      unlinked: 0,
                    },
                    {
                      created: 1449252889,
                      creator: 'U061F7AUR',
                      id: 'C061EG9T2',
                      is_archived: false,
                      is_channel: true,
                      is_ext_shared: false,
                      is_general: false,
                      is_group: false,
                      is_im: false,
                      is_member: true,
                      is_mpim: false,
                      is_org_shared: false,
                      is_pending_ext_shared: false,
                      is_private: false,
                      is_shared: false,
                      name: 'random',
                      name_normalized: 'random',
                      num_members: 4,
                      pending_shared: [],
                      previous_names: [],
                      purpose: {
                        creator: '',
                        last_set: 0,
                        value:
                          "A place for non-work-related flimflam, faffing, hodge-podge or jibber-jabber you'd prefer to keep out of more focused work-related channels.",
                      },
                      topic: {
                        creator: '',
                        last_set: 0,
                        value: 'Non-work banter and water cooler conversation',
                      },
                      unlinked: 0,
                    },
                  ],
                  ok: true,
                  response_metadata: { next_cursor: 'dGVhbTpDMDYxRkE1UEI=' },
                },
              },
            },
            schema: resolver(
              z
                .strictObject({
                  channels: z
                    .array(ObjsConversationSchema)
                    .refine((val) => new Set(val).size === val.length),
                  ok: DefsOkTrueSchema,
                  response_metadata: z.strictObject({ next_cursor: z.string() }).exactOptional(),
                })
                .meta({
                  description: 'Schema for successful response from conversations.list method',
                }),
            ),
          },
        },
        description: 'Typical success response with only public channels',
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
                    'missing_scope',
                    'not_authed',
                    'invalid_auth',
                    'account_inactive',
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
                  ]),
                  needed: z.string().exactOptional(),
                  ok: DefsOkFalseSchema,
                  provided: z.string().exactOptional(),
                })
                .meta({ description: 'Schema for error response from conversations.list method' }),
            ),
          },
        },
        description: 'Typical error response',
      },
    },
    security: [{ slackAuth: ['channels:read', 'groups:read', 'im:read', 'mpim:read'] }],
    tags: ['conversations'],
  }),
  validator(
    'query',
    z.object({
      token: z.string().exactOptional(),
      exclude_archived: z.stringbool().exactOptional(),
      types: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      cursor: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
