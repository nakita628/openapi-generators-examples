import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { DefsOkFalseSchema, ObjsChannelSchema } from '../components'

export const adminConversationsSearchHandler = new Hono().get(
  '/admin.conversations.search',
  describeRoute({
    description: 'Search for public or private channels in an Enterprise organization.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/admin.conversations.search',
    },
    operationId: 'admin_conversations_search',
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
                  ],
                  ok: true,
                  response_metadata: { next_cursor: 'dGVhbTpDMDYxRkE1UEI=' },
                },
              },
            },
            schema: resolver(
              v.pipe(
                v.strictObject({ channels: v.array(ObjsChannelSchema), next_cursor: v.string() }),
                v.description('Schema for successful response of admin.conversations.search'),
              ),
            ),
          },
        },
        description: 'Typical success response',
      },
      default: {
        content: {
          'application/json': {
            examples: { response: { value: { error: 'not_an_enterprise', ok: false } } },
            schema: resolver(
              v.pipe(
                v.strictObject({
                  error: v.picklist([
                    'feature_not_enabled',
                    'not_an_admin',
                    'not_an_enterprise',
                    'team_not_found',
                    'not_allowed',
                    'invalid_auth',
                    'invalid_cursor',
                    'invalid_search_channel_type',
                    'invalid_sort',
                    'invalid_sort_dir',
                  ]),
                  ok: DefsOkFalseSchema,
                }),
                v.description('Schema for error response from admin.conversations.search'),
              ),
            ),
          },
        },
        description: 'Typical error response',
      },
    },
    security: [{ slackAuth: ['admin.conversations:read'] }],
    tags: ['admin.conversations', 'admin'],
  }),
  validator(
    'query',
    v.partial(
      v.object({
        team_ids: v.string(),
        query: v.string(),
        limit: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        cursor: v.string(),
        search_channel_types: v.string(),
        sort: v.string(),
        sort_dir: v.string(),
      }),
    ),
  ),
  validator('header', v.object({ token: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
