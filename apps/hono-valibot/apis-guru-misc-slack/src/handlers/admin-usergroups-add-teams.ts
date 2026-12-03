import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const adminUsergroupsAddTeamsHandler = new Hono().post(
  '/admin.usergroups.addTeams',
  sValidator('header', v.object({ token: v.string() })),
  sValidator(
    'form',
    v.object({
      auto_provision: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description(
            'When `true`, this method automatically creates new workspace accounts for the IDP group members.',
          ),
        ),
      ),
      team_ids: v.pipe(
        v.string(),
        v.description(
          'A comma separated list of encoded team (workspace) IDs. Each workspace *MUST* belong to the organization associated with the token.',
        ),
      ),
      usergroup_id: v.pipe(v.string(), v.description('An encoded usergroup (IDP Group) ID.')),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
