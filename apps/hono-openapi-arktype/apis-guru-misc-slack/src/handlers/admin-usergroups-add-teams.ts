import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
              type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
                'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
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
              type({ ok: DefsOkFalseSchema, '+': 'delete' }).describe(
                'This method either only returns a brief _not OK_ response or a verbose schema is not available for this method.',
              ),
            ),
          },
        },
        description: 'Typical error response',
      },
    },
    security: [{ slackAuth: ['admin.teams:write'] }],
    tags: ['admin.usergroups', 'admin'],
  }),
  validator('header', type({ token: 'string' })),
  validator(
    'form',
    type({
      'auto_provision?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'When `true`, this method automatically creates new workspace accounts for the IDP group members.',
        ),
      team_ids: type('string').describe(
        'A comma separated list of encoded team (workspace) IDs. Each workspace *MUST* belong to the organization associated with the token.',
      ),
      usergroup_id: type('string').describe('An encoded usergroup (IDP Group) ID.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
