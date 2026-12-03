import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const adminUsergroupsAddTeamsHandler = new Hono().post(
  '/admin.usergroups.addTeams',
  sValidator('header', type({ token: 'string' })),
  sValidator(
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
