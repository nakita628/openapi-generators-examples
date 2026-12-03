import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { DefsOkFalseSchema, DefsOkTrueSchema, ObjsSubteamSchema } from '../components'

export const usergroupsListHandler = new Hono().get(
  '/usergroups.list',
  describeRoute({
    description: 'List all User Groups for a team',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/usergroups.list',
    },
    operationId: 'usergroups_list',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  ok: true,
                  usergroups: [
                    {
                      auto_type: 'admin',
                      created_by: 'USLACKBOT',
                      date_create: 1446598059,
                      date_delete: 0,
                      date_update: 1446670362,
                      deleted_by: null,
                      description: 'A group of all Administrators on your team.',
                      handle: 'admins',
                      id: 'S0614TZR7',
                      is_external: false,
                      is_usergroup: true,
                      name: 'Team Admins',
                      prefs: { channels: [], groups: [] },
                      team_id: 'T060RNRCH',
                      updated_by: 'U060RNRCZ',
                      user_count: '2',
                    },
                    {
                      auto_type: 'owner',
                      created_by: 'USLACKBOT',
                      date_create: 1446678371,
                      date_delete: 0,
                      date_update: 1446678371,
                      deleted_by: null,
                      description: 'A group of all Owners on your team.',
                      handle: 'owners',
                      id: 'S06158AV7',
                      is_external: false,
                      is_usergroup: true,
                      name: 'Team Owners',
                      prefs: { channels: [], groups: [] },
                      team_id: 'T060RNRCH',
                      updated_by: 'USLACKBOT',
                      user_count: '1',
                    },
                    {
                      auto_type: null,
                      created_by: 'U060RNRCZ',
                      date_create: 1446746793,
                      date_delete: 1446748865,
                      date_update: 1446747767,
                      deleted_by: null,
                      description: 'Marketing gurus, PR experts and product advocates.',
                      handle: 'marketing-team',
                      id: 'S0615G0KT',
                      is_external: false,
                      is_usergroup: true,
                      name: 'Marketing Team',
                      prefs: { channels: [], groups: [] },
                      team_id: 'T060RNRCH',
                      updated_by: 'U060RNRCZ',
                      user_count: '0',
                    },
                  ],
                },
              },
            },
            schema: resolver(
              z
                .strictObject({ ok: DefsOkTrueSchema, usergroups: z.array(ObjsSubteamSchema) })
                .meta({
                  description: 'Schema for successful response from usergroups.list method',
                }),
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
                    'not_authed',
                    'invalid_auth',
                    'account_inactive',
                    'token_revoked',
                    'no_permission',
                    'org_login_required',
                    'user_is_bot',
                    'user_is_restricted',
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
                    'upgrade_require',
                    'fatal_error',
                    'missing_charset',
                    'superfluous_charset',
                  ]),
                  ok: DefsOkFalseSchema,
                })
                .meta({ description: 'Schema for error response from usergroups.list method' }),
            ),
          },
        },
        description: 'Typical error response',
      },
    },
    security: [{ slackAuth: ['usergroups:read'] }],
    tags: ['usergroups'],
  }),
  validator(
    'query',
    z.object({
      include_users: z.stringbool().exactOptional(),
      token: z.string(),
      include_count: z.stringbool().exactOptional(),
      include_disabled: z.stringbool().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
