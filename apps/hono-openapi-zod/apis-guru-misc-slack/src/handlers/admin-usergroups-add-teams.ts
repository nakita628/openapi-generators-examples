import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

export const adminUsergroupsAddTeamsHandler = new Hono().post(
  '/admin.usergroups.addTeams',
  describeRoute({
    description: 'Associate one or more default workspaces with an organization-wide IDP group.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/admin.usergroups.addTeams',
    },
    operationId: 'admin_usergroups_addTeams',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: { response: { value: { ok: true } } },
            schema: resolver(
              z
                .looseObject({ ok: DefsOkTrueSchema })
                .meta({
                  description:
                    'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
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
                .looseObject({ ok: DefsOkFalseSchema })
                .meta({
                  description:
                    'This method either only returns a brief _not OK_ response or a verbose schema is not available for this method.',
                }),
            ),
          },
        },
        description: 'Typical error response',
      },
    },
    security: [{ slackAuth: ['admin.teams:write'] }],
    tags: ['admin.usergroups', 'admin'],
  }),
  validator('header', z.object({ token: z.string() })),
  validator(
    'form',
    z.object({
      auto_provision: z
        .stringbool()
        .meta({
          description:
            'When `true`, this method automatically creates new workspace accounts for the IDP group members.',
        })
        .exactOptional(),
      team_ids: z
        .string()
        .meta({
          description:
            'A comma separated list of encoded team (workspace) IDs. Each workspace *MUST* belong to the organization associated with the token.',
        }),
      usergroup_id: z.string().meta({ description: 'An encoded usergroup (IDP Group) ID.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
