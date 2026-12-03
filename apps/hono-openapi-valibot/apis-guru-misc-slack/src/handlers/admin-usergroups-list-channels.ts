import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

export const adminUsergroupsListChannelsHandler = new Hono().get(
  '/admin.usergroups.listChannels',
  describeRoute({
    description: 'List the channels linked to an org-level IDP group (user group).',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/admin.usergroups.listChannels',
    },
    operationId: 'admin_usergroups_listChannels',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  channels: [
                    { id: 'C024BE91L', name: 'fun', num_members: 34, team_id: 'T024BE911' },
                    { id: 'C024BE91K', name: 'more fun', team_id: 'T024BE912' },
                    {
                      id: 'C024BE91M',
                      is_redacted: true,
                      name: 'public-channel',
                      num_members: 34,
                      team_id: 'T024BE911',
                    },
                    { id: 'C024BE91N', name: 'some more fun', team_id: 'T024BE921' },
                  ],
                  ok: true,
                },
              },
            },
            schema: resolver(
              v.pipe(
                v.looseObject({ ok: DefsOkTrueSchema }),
                v.description(
                  'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
                ),
              ),
            ),
          },
        },
        description: 'Typical success response',
      },
      default: {
        content: {
          'application/json': {
            examples: { response: { value: { error: 'not_an_admin', ok: false } } },
            schema: resolver(
              v.pipe(
                v.looseObject({ ok: DefsOkFalseSchema }),
                v.description(
                  'This method either only returns a brief _not OK_ response or a verbose schema is not available for this method.',
                ),
              ),
            ),
          },
        },
        description:
          'Typical error response if the token provided is not associated with an Org Admin or Owner',
      },
    },
    security: [{ slackAuth: ['admin.usergroups:read'] }],
    tags: ['admin.usergroups', 'admin'],
  }),
  validator(
    'query',
    v.object({
      usergroup_id: v.string(),
      team_id: v.optional(v.string()),
      include_num_members: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  ),
  validator('header', v.object({ token: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
