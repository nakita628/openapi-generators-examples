import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const adminUsergroupsAddTeamsHandler = new Hono().post(
  '/admin.usergroups.addTeams',
  sValidator('header', z.object({ token: z.string() })),
  sValidator(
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
